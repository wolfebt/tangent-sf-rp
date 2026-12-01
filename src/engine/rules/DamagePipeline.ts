/**
 * @file DamagePipeline.ts
 * @description Canonical Tangent SF RP Damage & Trauma Pipeline.
 * Strictly adheres to docs/game_rules/operator/3.00 COMBAT.md:
 * - Total Damage = max(0, Raw Damage - Effective Armor DR - Target STA Mod)
 * - Cross-Domain Armor Stacking (Diminishing Returns): Highest layer DR + ceil(other layer DR / 5) per additional cross-domain layer (+1 DR per stage of 5 DR); same-domain wearables use highest single item
 * - Stamina Base Toughness reduces penetrating damage point-for-point down to a minimum of 0
 * - Sneak Attack DR Gate: Precision/Sneak bonus dice apply ONLY if base weapon damage deals >= 1 pt past Armor DR
 * - Specialized damage types:
 *   - Force / Concussive: ignores 1/2 Armor DR (Concussive splits 50/50 between Vitality and Health)
 *   - Spectral / Phase / Mental / Psyche / Psionic / Sonic: ignores physical Armor DR
 * - Overchannel Burn (LAW-54): bypasses Armor DR and Toughness, dealing 2 unmitigated Vitality damage per Essence past 0 (overflowing to Health at 0 Vitality)
 * - Bleed / explicit directToHealth: bypasses Armor DR, Toughness, and Vitality directly to Health
 * - Direct Lethal vs Non-Lethal Dual-Track Routing (LAW-06 & LAW-10): Lethal weapon strikes & lethal Critical Hits strike Health directly (zero Vitality buffering); non-lethal stun/subdual attacks & crits, fatigue, and Overchannel Burn deplete Vitality first and spill excess into Health at 0 Vitality
 * - Limb damage thresholds: 1/3rd Health = Disabled (Fortitude Save CR 10 + damage), 2/3rds = Destroyed
 * - Synthetic limbs: 50% more damage capacity before Disabled/Destroyed (no Stamina check)
 * - 0 Health: The Mortality State (Unconscious, Incapacitated, Prone, Bleeding Out 1 Stability Dmg/round)
 * - Stability Points = Stamina Score + 5 (or WIS + 5 for Cosmic Entities; Dead ONLY when Stability Points <= 0 or Massive Damage >= Stability)
 */

import type { FusedToken } from '../state/VolatileSharder.ts';
import {
  calculateCrossDomainArmorDR,
  calculateDamageMitigation,
  routePoolDamage
} from './CanonicalCombatMath.ts';

export { calculateCrossDomainArmorDR };

export interface DamagePayload {
  rawDamage: number;
  armorPenetration?: number;
  penetration?: number;
  damageType: string; // 'kinetic' | 'force' | 'energy' | 'concussive' | 'corrosive' | 'spectral' | 'dimensional' | 'mental' | 'sonic' | 'bleed' | etc.
  isCalledShot: boolean;
  targetLocation?: 'head' | 'torso' | 'arm_left' | 'arm_right' | 'leg_left' | 'leg_right' | 'tentacle' | 'wing' | string;
  isSyntheticLimb?: boolean;
  isTargetDefenseless?: boolean;
  attackMargin?: number;
  defenselessBonusDamage?: number;
  isLethal?: boolean; // false for non-lethal attacks (e.g. subdual, stun, pummeling)
  isCritical?: boolean; // LAW-06: Non-lethal crits target Vitality first; lethal crits target Health directly (zero auto Vitality bypass)
  isOverchannelBurn?: boolean; // LAW-54: Overchannel Burn bypasses Armor DR & Toughness into Vitality first (overflows to Health at 0)
  directToHealth?: boolean; // Explicit direct-to-Health flag
  baseWeaponRawDamage?: number; // Base weapon damage before Sneak Attack precision dice (for Sneak Attack DR gate)
  sneakAttackBonusDamage?: number; // Sneak Attack bonus damage (only applies if baseWeaponRawDamage penetrates >= 1 pt past Armor DR)
  attemptedReduction?: boolean; // Whether defender attempted mitigation against Concussive damage
  auraDr?: number; // LAW-53 Layer 1 Aura DR (pre-fields, best single value)
  shieldFieldDr?: number; // Layer 2 Force Field DR (MP = 5 * Field DR * Scale)
  secondaryShieldFieldDr?: number; // LAW-53 Layer 2b second Force Field (1 Tech + 1 Meta stacked via Diminishing Returns)
  currentShieldMp?: number; // Remaining shield Matrix Points before strike
  scaleMultiplier?: number; // Size/Vehicular Scale multiplier for shields
  barrierDr?: number; // LAW-53 Layer 3 Barrier DR (post-fields, pre-armor, best single value)
  corpusDr?: number; // LAW-53 Layer 5 Corpus DR (post-armor, pre-Stamina, best single value)
  wisdomToughness?: number; // Layer 6 WIS Toughness for Psyche/Dimensional or Cosmic Entities
  wisdomScore?: number;
  isCosmicEntity?: boolean;
}

export interface DamageResult {
  rawDamage: number;
  defenselessBonusDamage: number;
  sneakAttackBonusApplied?: number;
  auraSoak?: number;
  shieldMpAbsorbed?: number;
  remainingShieldMp?: number;
  ridersBlockedByShield?: boolean;
  shieldCollapsedToConcussive?: boolean;
  barrierSoak?: number;
  effectiveDR: number;
  corpusSoak?: number;
  conModSoak: number; // Retained for compatibility (Stamina Natural DR soak)
  staminaDRSoak?: number;
  netDamage: number;
  vitalityDamage: number;
  healthDamage: number;
  structureDamage?: number;
  appliedStatuses: string[];
  requiresStaminaCheck: boolean;
  staminaCheckDC: number;
  staminaCheckCR?: number;
  entersMortalityState: boolean;
  isDead: boolean;
  stabilityPointsRemaining?: number;
  limbStatus?: 'normal' | 'disabled' | 'destroyed';
}

export class DamagePipeline {
  private readonly DISABLED_LIMB_THRESHOLD = 1 / 3; // 33.3% of Max Health
  private readonly DESTROYED_LIMB_THRESHOLD = 2 / 3; // 66.7% of Max Health

  /**
   * Resolves an incoming attack payload against a target token per 3.00 COMBAT.md.
   */
  public resolveStrike(
    payload: DamagePayload,
    target: FusedToken,
    activeArmorLayers: number[] = [],
    targetStaminaMod: number = 0,
    targetStaminaScore: number = 0,
    currentStabilityPoints?: number
  ): DamageResult {
    const statuses: string[] = [];

    // 0. Calculate defenseless target extra damage (half of success margin per rules)
    const defenselessBonus = payload.defenselessBonusDamage !== undefined
      ? payload.defenselessBonusDamage
      : ((payload.isTargetDefenseless && payload.attackMargin && payload.attackMargin > 0)
        ? Math.floor(payload.attackMargin / 2)
        : 0);

    // 1-4. Delegate stacking, type bypass/halving (incl. dimensional), Penetration, Sneak Gate & Stamina Toughness
    const resolvedLayers = activeArmorLayers.length > 0
      ? activeArmorLayers
      : ((target.armor_dr || 0) > 0 ? [target.armor_dr] : []);
    const mitigation = calculateDamageMitigation({
      rawDamage: payload.rawDamage,
      baseWeaponRaw: payload.baseWeaponRawDamage,
      sneakAttackBonusRaw: payload.sneakAttackBonusDamage,
      armorLayers: resolvedLayers,
      penetration: payload.penetration ?? payload.armorPenetration ?? 0,
      damageType: payload.damageType,
      isOverchannelBurn: payload.isOverchannelBurn,
      staminaToughness: target.stamina_dr ?? targetStaminaMod,
      wisdomToughness: payload.wisdomToughness ?? (target as any).wisdom_dr ?? payload.wisdomScore,
      isCosmicEntity: payload.isCosmicEntity ?? Boolean((target as any).is_cosmic_entity),
      auraDr: payload.auraDr ?? (target as any).aura_dr,
      shieldFieldDr: payload.shieldFieldDr ?? (target as any).shield_field_dr,
      secondaryShieldFieldDr: payload.secondaryShieldFieldDr ?? (target as any).secondary_shield_field_dr,
      currentShieldMp: payload.currentShieldMp ?? (target as any).current_shield_mp,
      scaleMultiplier: payload.scaleMultiplier ?? (target as any).scale_multiplier,
      barrierDr: payload.barrierDr ?? (target as any).barrier_dr,
      corpusDr: payload.corpusDr ?? (target as any).corpus_dr,
      defenselessBonusDamage: defenselessBonus
    });

    const effectiveDR = mitigation.effectiveArmorDr;
    const staminaNaturalSoak = mitigation.staminaSoak;
    const conModSoak = staminaNaturalSoak;
    const sneakAttackBonusApplied = mitigation.sneakAttackBonusApplied;

    // 5. Vitality vs Health vs Structure Damage Routing & Mortality Evaluation
    const isSynthetic = Boolean(
      target.is_synthetic ||
      target.species?.toLowerCase().includes('synthetic') ||
      target.species?.toLowerCase().includes('automaton') ||
      target.species?.toLowerCase().includes('mecha') ||
      target.species?.toLowerCase().includes('construct')
    );

    const isLethal = payload.isLethal !== false;
    const hasVitalityPool = target.current_vitality !== undefined || target.base_vitality !== undefined || !isLethal;
    const maxHp = target.base_health || target.base_hp || 30;
    const currentHealth = isSynthetic
      ? (target.current_structure ?? target.current_hp ?? 60)
      : (target.current_health ?? target.current_hp ?? maxHp);

    const routing = routePoolDamage({
      netDamage: mitigation.netDamage,
      isSynthetic,
      isLethal,
      isCritical: payload.isCritical,
      damageType: mitigation.effectiveDamageType,
      isOverchannelBurn: payload.isOverchannelBurn,
      directToHealth: payload.directToHealth,
      attemptedReduction: payload.attemptedReduction,
      hasVitalityPool,
      currentVitality: target.current_vitality ?? target.base_vitality ?? 30,
      currentHealth,
      currentStructure: target.current_structure ?? target.current_hp ?? 60,
      staminaScore: targetStaminaScore,
      wisdomScore: payload.wisdomScore ?? (target as any).wisdom,
      isCosmicEntity: payload.isCosmicEntity ?? Boolean((target as any).is_cosmic_entity),
      currentStabilityPoints
    });

    const netDamage = routing.netDamage;
    const vitalityDamage = routing.vitalityDamage;
    const healthDamage = routing.healthDamage;
    const structureDamage = routing.structureDamage;
    if (routing.syntheticNonLethalImmune) {
      statuses.push('status_synthetic_nonlethal_immune');
    }

    // 6. Limb Damage & Trauma Threshold Evaluation (LAW-51: 1+ MP shields block Called Shot limb riders)
    let requiresStaminaCheck = false;
    let staminaCheckDC = 0;
    let limbStatus: 'normal' | 'disabled' | 'destroyed' = 'normal';

    if (payload.isCalledShot && payload.targetLocation && maxHp > 0 && !mitigation.ridersBlockedByShield) {
      const synthMultiplier = payload.isSyntheticLimb || isSynthetic ? 1.5 : 1.0;
      const disabledThreshold = maxHp * this.DISABLED_LIMB_THRESHOLD * synthMultiplier;
      const destroyedThreshold = maxHp * this.DESTROYED_LIMB_THRESHOLD * synthMultiplier;

      if (netDamage >= destroyedThreshold) {
        limbStatus = 'destroyed';
        statuses.push(`status_destroyed_${payload.targetLocation}`);
        if (payload.targetLocation === 'head') {
          statuses.push('status_brain_death_risk');
        }
      } else if (netDamage >= disabledThreshold) {
        limbStatus = 'disabled';
        statuses.push(`status_disabled_${payload.targetLocation}`);

        if (!payload.isSyntheticLimb && !isSynthetic) {
          requiresStaminaCheck = true;
          staminaCheckDC = 10 + netDamage;
        }
      }
    } else {
      const traumaBase = isSynthetic ? (target.base_structure || target.base_hp || 60) * 1.5 : maxHp;
      if (netDamage >= (traumaBase * this.DISABLED_LIMB_THRESHOLD)) {
        statuses.push('status_trauma_internal');
      }
    }

    // 7. Mortality statuses
    if (routing.entersMortalityState) {
      statuses.push('status_unconscious', 'status_incapacitated', 'status_prone', 'status_bleeding_out');
      if (routing.isDead) {
        statuses.push('status_dead');
      }
    }

    return {
      rawDamage: payload.rawDamage,
      defenselessBonusDamage: defenselessBonus,
      sneakAttackBonusApplied,
      auraSoak: mitigation.auraSoak,
      shieldMpAbsorbed: mitigation.shieldMpAbsorbed,
      remainingShieldMp: mitigation.remainingShieldMp,
      ridersBlockedByShield: mitigation.ridersBlockedByShield,
      shieldCollapsedToConcussive: mitigation.shieldCollapsedToConcussive,
      barrierSoak: mitigation.barrierSoak,
      effectiveDR,
      corpusSoak: mitigation.corpusSoak,
      conModSoak,
      staminaDRSoak: staminaNaturalSoak,
      netDamage,
      vitalityDamage,
      healthDamage,
      structureDamage,
      appliedStatuses: Array.from(new Set(statuses)),
      requiresStaminaCheck,
      staminaCheckDC,
      staminaCheckCR: staminaCheckDC,
      entersMortalityState: routing.entersMortalityState,
      isDead: routing.isDead,
      stabilityPointsRemaining: routing.stabilityPointsRemaining,
      limbStatus
    };
  }

  /**
   * Translates the mathematical result into actionable CRDT updates for the network.
   */
  public generateStatePatch(targetId: string, result: DamageResult): Record<string, any> {
    return {
      id: targetId,
      hp_delta: -result.healthDamage,
      vitality_delta: -result.vitalityDamage,
      enters_mortality: result.entersMortalityState,
      stability_points: result.stabilityPointsRemaining,
      is_dead: result.isDead,
      new_conditions: result.appliedStatuses
    };
  }
}
