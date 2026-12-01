/**
 * @file CanonicalCombatMath.ts
 * @description Canonical Tangent SF RP v6 Combat, Dice, Armor Stacking, Mitigation & Size Math.
 * Single source of truth shared across DamagePipeline, DBMFunctionRegistry, BastionAgent,
 * adeEngineBridge, autoCombatResolver, encounterSimService, rulesAdjudicatorService, and useCombatController.
 * Strictly conforms to docs/game_rules/architect/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md
 * and docs/game_rules/operator/3.00 COMBAT.md.
 */

export const CANONICAL_DEFAULT_DEFENSE_CR = 15;
export const CANONICAL_CRIT_ROLL_BONUS = 10;
export const CANONICAL_FUMBLE_FLAT_ROLL = -10;
export const CANONICAL_CRIT_DAMAGE_MULTIPLIER = 2;

export const DR_BYPASS_DAMAGE_TYPES = new Set<string>([
  'bleed',
  'spectral',
  'phase',
  'sonic',
  'sound',
  'dimensional',
  'mental',
  'psyche',
  'psionic'
]);

export const DR_HALVING_DAMAGE_TYPES = new Set<string>([
  'force',
  'force_pulse',
  'concussive',
  'impact'
]);

export const FULL_MITIGATION_BYPASS_TYPES = new Set<string>([
  'bleed',
  'overchannel_burn'
]);

export interface CanonicalSizeEntry {
  id: string;
  label: string;
  scaleMultiplier: number;
  strikeMod: number;
  modifier: number;
  defenseMod: number;
  baseCR: number;
  rawBaseCR: number;
}

export const CANONICAL_SIZE_TABLE: readonly CanonicalSizeEntry[] = [
  { id: 'miniscule', label: 'Miniscule (< 1in)', scaleMultiplier: 1 / 12, strikeMod: -32, modifier: -32, defenseMod: 32, baseCR: 47, rawBaseCR: 47 },
  { id: 'fine', label: 'Fine (< 6in)', scaleMultiplier: 1 / 6, strikeMod: -16, modifier: -16, defenseMod: 16, baseCR: 31, rawBaseCR: 31 },
  { id: 'diminutive', label: 'Diminutive (< 1ft)', scaleMultiplier: 1 / 3, strikeMod: -8, modifier: -8, defenseMod: 8, baseCR: 23, rawBaseCR: 23 },
  { id: 'tiny', label: 'Tiny (< 2ft)', scaleMultiplier: 0.5, strikeMod: -4, modifier: -4, defenseMod: 4, baseCR: 19, rawBaseCR: 19 },
  { id: 'small', label: 'Small (< 4ft)', scaleMultiplier: 2 / 3, strikeMod: -2, modifier: -2, defenseMod: 2, baseCR: 17, rawBaseCR: 17 },
  { id: 'medium', label: 'Medium (Base < 8ft)', scaleMultiplier: 1, strikeMod: 0, modifier: 0, defenseMod: 0, baseCR: 15, rawBaseCR: 15 },
  { id: 'large', label: 'Large (< 16ft)', scaleMultiplier: 2, strikeMod: 2, modifier: 2, defenseMod: -2, baseCR: 13, rawBaseCR: 13 },
  { id: 'huge', label: 'Huge (< 32ft)', scaleMultiplier: 5, strikeMod: 4, modifier: 4, defenseMod: -4, baseCR: 11, rawBaseCR: 11 },
  { id: 'gargantuan', label: 'Gargantuan (< 64ft)', scaleMultiplier: 10, strikeMod: 8, modifier: 8, defenseMod: -8, baseCR: 7, rawBaseCR: 7 },
  { id: 'colossal', label: 'Colossal (< 128ft)', scaleMultiplier: 20, strikeMod: 16, modifier: 16, defenseMod: -16, baseCR: 5, rawBaseCR: -1 },
  { id: 'enormous', label: 'Enormous (< 256ft)', scaleMultiplier: 40, strikeMod: 32, modifier: 32, defenseMod: -32, baseCR: 5, rawBaseCR: -17 },
  { id: 'titanic', label: 'Titanic (< 512ft)', scaleMultiplier: 80, strikeMod: 64, modifier: 64, defenseMod: -64, baseCR: 5, rawBaseCR: -49 },
  { id: 'super_gargantuan', label: 'SuperGargantuan (Behemoth)', scaleMultiplier: 160, strikeMod: 128, modifier: 128, defenseMod: -128, baseCR: 5, rawBaseCR: -113 },
  { id: 'mega_colossal', label: 'MegaColossal (Titan)', scaleMultiplier: 320, strikeMod: 256, modifier: 256, defenseMod: -256, baseCR: 5, rawBaseCR: -241 }
];

export const CANONICAL_SKILL_ALIASES: Record<string, readonly string[]> = {
  Alertness: ['Alertness', 'Perception', 'Awareness'],
  Computers: ['Computers', 'Slicing', 'Hacking'],
  Ballistic: ['Ballistic', 'Ballistics', 'Firearms', 'Gunner'],
  Melee: ['Melee', 'Kinetics', 'Unarmed'],
  Diplomacy: ['Diplomacy', 'Etiquette', 'Persuasion'],
  Athletics: ['Athletics', 'Endurance', 'Acrobatics'],
  Insight: ['Insight', 'Sense Motive'],
  Metaphysics: ['Metaphysics', 'Arcane', 'Psionics', 'Magic']
};

/**
 * Resolves a skill rank checking the canonical Tangent v6 key first,
 * then backward-compatible legacy keys (e.g. Computers <-> Slicing).
 */
export function resolveSkillRank(
  skillsMap: Record<string, any> | null | undefined,
  canonicalSkill: string
): number | undefined {
  if (!skillsMap || typeof skillsMap !== 'object') return undefined;

  const aliases = CANONICAL_SKILL_ALIASES[canonicalSkill] || [canonicalSkill];
  const reverseGroup = Object.entries(CANONICAL_SKILL_ALIASES).find(([, list]) =>
    list.some((alias) => alias.toLowerCase() === canonicalSkill.toLowerCase())
  );
  const candidates = reverseGroup
    ? Array.from(new Set([canonicalSkill, reverseGroup[0], ...reverseGroup[1]]))
    : Array.from(new Set([canonicalSkill, ...aliases]));

  for (const key of candidates) {
    if (skillsMap[key] !== undefined && skillsMap[key] !== null && skillsMap[key] !== '') {
      const val = Number(skillsMap[key]);
      if (Number.isFinite(val)) return val;
    }
  }

  const lowerCandidates = candidates.map((c) => c.toLowerCase());
  for (const [k, raw] of Object.entries(skillsMap)) {
    if (lowerCandidates.includes(k.toLowerCase()) && raw !== undefined && raw !== null && raw !== '') {
      const val = Number(raw);
      if (Number.isFinite(val)) return val;
    }
  }

  return undefined;
}

export interface DiceRollInput {
  d1?: number | undefined;
  d2?: number | undefined;
  diceOverride?: [number, number] | { d1?: number; d2?: number } | null | undefined;
  modifier?: number | undefined;
  targetCR?: number | undefined;
  isOpposed?: boolean | undefined;
  critRangeSize?: number | undefined;
  fumbleRangeSize?: number | undefined;
}

export interface Tangent2d10Result {
  d1: number;
  d2: number;
  rawDiceSum: number;
  effectiveDiceSum: number;
  modifier: number;
  total: number;
  targetCR: number;
  margin: number;
  isDouble: boolean;
  isCrit: boolean;
  isFumble: boolean;
  isSuccess: boolean;
}

/**
 * Resolves a Tangent SF RP 2d10 check or attack roll.
 * - Critical Triumph (Double 10s by default): +10 added to rolled dice sum (20 -> 30).
 * - Critical Fumble (Double 1s by default): rolled dice replaced with flat -10.
 * - Opposed attacks: Defender Wins All Ties (requires total > targetCR, unless Crit auto-hit / Fumble auto-miss).
 * - Static CR checks: meets or exceeds (total >= targetCR).
 */
export function resolveTangent2d10Check(params: DiceRollInput = {}): Tangent2d10Result {
  let d1 = params.d1;
  let d2 = params.d2;

  if (Array.isArray(params.diceOverride) && params.diceOverride.length >= 2) {
    d1 = params.diceOverride[0];
    d2 = params.diceOverride[1];
  } else if (params.diceOverride && typeof params.diceOverride === 'object' && !Array.isArray(params.diceOverride)) {
    d1 = params.diceOverride.d1 ?? d1;
    d2 = params.diceOverride.d2 ?? d2;
  }

  const rolledD1 = Number.isFinite(Number(d1)) ? Number(d1) : (Math.floor(Math.random() * 10) + 1);
  const rolledD2 = Number.isFinite(Number(d2)) ? Number(d2) : (Math.floor(Math.random() * 10) + 1);

  const rawDiceSum = rolledD1 + rolledD2;
  const isDouble = rolledD1 === rolledD2;
  const critRangeSize = Math.max(1, Math.floor(params.critRangeSize ?? 1));
  const fumbleRangeSize = Math.max(1, Math.floor(params.fumbleRangeSize ?? 1));
  const modifier = Number.isFinite(Number(params.modifier)) ? Number(params.modifier) : 0;
  const targetCR = Number.isFinite(Number(params.targetCR)) ? Number(params.targetCR) : CANONICAL_DEFAULT_DEFENSE_CR;
  const isOpposed = params.isOpposed !== undefined ? Boolean(params.isOpposed) : true;

  const isCrit = rawDiceSum >= (21 - critRangeSize);
  const isFumble = !isCrit && rawDiceSum <= (1 + fumbleRangeSize);

  const effectiveDiceSum = isCrit
    ? rawDiceSum + CANONICAL_CRIT_ROLL_BONUS
    : isFumble
      ? CANONICAL_FUMBLE_FLAT_ROLL
      : rawDiceSum;

  const total = effectiveDiceSum + modifier;
  const margin = total - targetCR;

  const isSuccess = isFumble
    ? false
    : isCrit
      ? true
      : isOpposed
        ? total > targetCR
        : total >= targetCR;

  return {
    d1: rolledD1,
    d2: rolledD2,
    rawDiceSum,
    effectiveDiceSum,
    modifier,
    total,
    targetCR,
    margin,
    isDouble,
    isCrit,
    isFumble,
    isSuccess
  };
}

export interface HitOddsResult {
  hitProbabilityPercent: number;
  strictOpposedWinPercent: number;
  critProbabilityPercent: number;
  fumbleProbabilityPercent: number;
}

/**
 * Exact 100-outcome enumeration over 2d10 using resolveTangent2d10Check.
 */
export function compute2d10HitOdds(
  attackBonus: number,
  targetCR: number,
  options: { isOpposed?: boolean; critRangeSize?: number; fumbleRangeSize?: number } = {}
): HitOddsResult {
  const isOpposed = options.isOpposed !== undefined ? options.isOpposed : true;
  const critRangeSize = options.critRangeSize ?? 1;
  const fumbleRangeSize = options.fumbleRangeSize ?? 1;

  let hits = 0;
  let strictOpposedWins = 0;
  let crits = 0;
  let fumbles = 0;

  for (let d1 = 1; d1 <= 10; d1++) {
    for (let d2 = 1; d2 <= 10; d2++) {
      const check = resolveTangent2d10Check({
        d1,
        d2,
        modifier: attackBonus,
        targetCR,
        isOpposed,
        critRangeSize,
        fumbleRangeSize
      });
      if (check.isSuccess) hits++;
      if (!check.isFumble && (check.isCrit || check.total > targetCR)) strictOpposedWins++;
      if (check.isCrit) crits++;
      if (check.isFumble) fumbles++;
    }
  }

  return {
    hitProbabilityPercent: hits,
    strictOpposedWinPercent: strictOpposedWins,
    critProbabilityPercent: crits,
    fumbleProbabilityPercent: fumbles
  };
}

/**
 * Cross-Domain Armor Stacking (Diminishing Returns):
 * Highest single layer DR + Math.ceil(layerDR / 5) per additional layer.
 */
export function calculateCrossDomainArmorDR(
  layers: readonly number[] = [],
  stackingMode: 'diminishing_returns' | 'single_highest' = 'diminishing_returns'
): number {
  const positiveLayers = (Array.isArray(layers) ? layers : [])
    .map((v) => Math.max(0, Number(v) || 0))
    .filter((v) => v > 0)
    .sort((a, b) => b - a);

  const highest = positiveLayers[0];
  if (highest === undefined) return 0;
  if (stackingMode === 'single_highest') return highest;

  let extra = 0;
  for (let i = 1; i < positiveLayers.length; i++) {
    const val = positiveLayers[i] ?? 0;
    extra += Math.ceil(val / 5);
  }
  return highest + extra;
}

export interface DamageMitigationInput {
  rawDamage: number;
  baseWeaponRaw?: number | undefined;
  sneakAttackBonusRaw?: number | undefined;
  armorLayers?: readonly number[] | undefined;
  penetration?: number | undefined;
  armorPenetration?: number | undefined;
  damageType?: string | undefined;
  isOverchannelBurn?: boolean | undefined;
  staminaToughness?: number | undefined;
  wisdomToughness?: number | undefined;
  isCosmicEntity?: boolean | undefined;
  auraDr?: number | undefined;
  shieldFieldDr?: number | undefined;
  secondaryShieldFieldDr?: number | undefined;
  currentShieldMp?: number | undefined;
  scaleMultiplier?: number | undefined;
  barrierDr?: number | undefined;
  corpusDr?: number | undefined;
  stackingMode?: 'diminishing_returns' | 'single_highest' | undefined;
  defenselessBonusDamage?: number | undefined;
}

export interface DamageMitigationResult {
  rawDamageInput: number;
  effectiveRawDamage: number;
  defenselessBonusDamage: number;
  sneakAttackBonusApplied: number;
  auraSoak: number;
  effectiveFieldDr: number;
  maxShieldMp: number;
  shieldMpAbsorbed: number;
  remainingShieldMp: number;
  ridersBlockedByShield: boolean;
  shieldCollapsedToConcussive: boolean;
  barrierSoak: number;
  effectiveDamageType: string;
  singleHighestDr: number;
  diminishingReturnsDr: number;
  stackedArmorDr: number;
  typeAdjustedDr: number;
  effectiveArmorDr: number;
  corpusSoak: number;
  staminaSoak: number;
  totalMitigation: number;
  netDamage: number;
  bypassesAllMitigation: boolean;
}

const MENTAL_PLANAR_TYPES = new Set(['psyche', 'psionic', 'mental', 'dimensional']);

/**
 * Canonical 6-layer post-hit damage mitigation pipeline (SSOT v6.309 LAW-53):
 * 1) Layer 1 Aura (pre-fields, best single value)
 * 2) Layer 2 Fields (max 1 Tech + 1 Meta Force Field via Diminishing Returns; MP = 5 * Field DR * Scale; Voltic x2 vs MP; Disruptor collapse -> Concussive; 1+ MP blocks pinpoint riders)
 * 3) Layer 3 Barrier (post-fields, pre-armor, best single value)
 * 4) Layer 4 Armor Layers (Cross-Domain Diminishing Returns; damage-type bypass or halving; clamped Weapon Penetration >= 0; Sneak Attack DR gate)
 * 5) Layer 5 Corpus (post-armor, pre-Stamina, best single value)
 * 6) Layer 6 Stamina (current actual STA Attribute Score only, or WIS Metaphysical Toughness for Psyche/Dimensional or Cosmic Entities, down to 0 floor)
 */
export function calculateDamageMitigation(input: DamageMitigationInput): DamageMitigationResult {
  const baseDmgType = String(input.damageType || 'kinetic').trim().toLowerCase();
  const bypassesAllMitigation =
    FULL_MITIGATION_BYPASS_TYPES.has(baseDmgType) || Boolean(input.isOverchannelBurn);

  let effectiveRawDamage = Math.max(0, Number(input.rawDamage) || 0);
  const defenselessBonus = Math.max(0, Number(input.defenselessBonusDamage) || 0);

  // Layer 1: Aura (pre-fields, best single value)
  const auraDr = bypassesAllMitigation ? 0 : Math.max(0, Number(input.auraDr) || 0);
  const auraSoak = Math.min(effectiveRawDamage, auraDr);
  const afterAuraDamage = Math.max(0, effectiveRawDamage - auraSoak);

  // Layer 2: Energy Shields (1 Tech + 1 Meta Force Field stacked via Diminishing Returns; MP = 5 * Field DR * Scale)
  const scaleMult = Math.max(1, Number(input.scaleMultiplier) || 1);
  const primaryFieldDr = Math.max(0, Number(input.shieldFieldDr) || 0);
  const secondaryFieldDr = Math.max(0, Number(input.secondaryShieldFieldDr) || 0);
  const effectiveFieldDr =
    secondaryFieldDr > 0
      ? calculateCrossDomainArmorDR([primaryFieldDr, secondaryFieldDr], 'diminishing_returns')
      : primaryFieldDr;
  const maxShieldMp = effectiveFieldDr > 0 ? 5 * effectiveFieldDr * scaleMult : 0;
  const startingShieldMp = Math.max(
    0,
    input.currentShieldMp !== undefined ? Number(input.currentShieldMp) || 0 : maxShieldMp
  );

  let remainingShieldMp = startingShieldMp;
  let shieldMpAbsorbed = 0;
  let ridersBlockedByShield = false;
  let shieldCollapsedToConcussive = false;
  let effectiveDmgType = baseDmgType;
  let overflowAfterShield = afterAuraDamage;

  if (!bypassesAllMitigation && startingShieldMp > 0) {
    // Active shields (>= 1 MP before hit) disperse Called Shot, Precision Strike, Sneak Attack, and Crit riders
    ridersBlockedByShield = true;

    if (baseDmgType === 'disruptor') {
      shieldMpAbsorbed = Math.min(startingShieldMp, afterAuraDamage);
      remainingShieldMp = 0;
      shieldCollapsedToConcussive = true;
      effectiveDmgType = 'concussive';
      overflowAfterShield = Math.max(0, afterAuraDamage - shieldMpAbsorbed);
    } else if (baseDmgType === 'voltic') {
      const doubled = afterAuraDamage * 2;
      if (doubled <= startingShieldMp) {
        shieldMpAbsorbed = doubled;
        remainingShieldMp = startingShieldMp - doubled;
        overflowAfterShield = 0;
      } else {
        shieldMpAbsorbed = startingShieldMp;
        remainingShieldMp = 0;
        // Convert remaining Voltic energy past shield depletion back to 1x hull/armor damage
        overflowAfterShield = Math.max(0, afterAuraDamage - Math.floor(startingShieldMp / 2));
      }
    } else {
      shieldMpAbsorbed = Math.min(startingShieldMp, afterAuraDamage);
      remainingShieldMp = Math.max(0, startingShieldMp - shieldMpAbsorbed);
      overflowAfterShield = Math.max(0, afterAuraDamage - shieldMpAbsorbed);
    }
  }

  // Layer 3: Barrier (after fields, before armor, best single value)
  const barrierDr = bypassesAllMitigation ? 0 : Math.max(0, Number(input.barrierDr) || 0);
  const barrierSoak = Math.min(overflowAfterShield, barrierDr);
  const overflowAfterBarrier = Math.max(0, overflowAfterShield - barrierSoak);

  const layers = input.armorLayers || [];
  const singleHighestDr = calculateCrossDomainArmorDR(layers, 'single_highest');
  const diminishingReturnsDr = calculateCrossDomainArmorDR(layers, 'diminishing_returns');
  const stackedArmorDr =
    input.stackingMode === 'single_highest' ? singleHighestDr : diminishingReturnsDr;

  let typeAdjustedDr = stackedArmorDr;
  if (bypassesAllMitigation || DR_BYPASS_DAMAGE_TYPES.has(effectiveDmgType)) {
    typeAdjustedDr = 0;
  } else if (DR_HALVING_DAMAGE_TYPES.has(effectiveDmgType)) {
    typeAdjustedDr = Math.floor(stackedArmorDr / 2);
  }

  const rawPen = input.penetration ?? input.armorPenetration ?? 0;
  const clampedPen = Math.max(0, Number.isFinite(Number(rawPen)) ? Number(rawPen) : 0);
  const effectiveArmorDr = bypassesAllMitigation ? 0 : Math.max(0, typeAdjustedDr - clampedPen);

  let sneakAttackBonusApplied = 0;
  let adjustedPostBarrier = overflowAfterBarrier;
  if (input.sneakAttackBonusRaw !== undefined && input.sneakAttackBonusRaw > 0) {
    const sneak = Math.max(0, Number(input.sneakAttackBonusRaw) || 0);
    const baseWeaponRaw =
      input.baseWeaponRaw !== undefined
        ? Math.max(0, Number(input.baseWeaponRaw) || 0)
        : Math.max(0, effectiveRawDamage - sneak);

    if (ridersBlockedByShield) {
      sneakAttackBonusApplied = 0;
      effectiveRawDamage = baseWeaponRaw;
      const basePastAura = Math.max(0, baseWeaponRaw - auraSoak);
      const basePastShield = startingShieldMp > 0 ? Math.max(0, basePastAura - shieldMpAbsorbed) : basePastAura;
      adjustedPostBarrier = Math.max(0, basePastShield - barrierSoak);
    } else if (baseWeaponRaw - effectiveArmorDr >= 1) {
      sneakAttackBonusApplied = sneak;
      effectiveRawDamage = baseWeaponRaw + sneak;
      if (startingShieldMp === 0 && auraSoak === 0 && barrierSoak === 0) {
        adjustedPostBarrier = effectiveRawDamage;
      }
    } else {
      sneakAttackBonusApplied = 0;
      effectiveRawDamage = baseWeaponRaw;
      if (startingShieldMp === 0 && auraSoak === 0 && barrierSoak === 0) {
        adjustedPostBarrier = baseWeaponRaw;
      } else {
        adjustedPostBarrier = Math.max(0, baseWeaponRaw - auraSoak - shieldMpAbsorbed - barrierSoak);
      }
    }
  }

  const totalRawPastBarrier =
    startingShieldMp > 0
      ? adjustedPostBarrier + (remainingShieldMp === 0 ? defenselessBonus : 0)
      : adjustedPostBarrier + defenselessBonus;
  const penetratingArmor = Math.max(0, totalRawPastBarrier - effectiveArmorDr);

  // Layer 5: Corpus (after armor, before Stamina, best single value)
  const corpusDr = bypassesAllMitigation ? 0 : Math.max(0, Number(input.corpusDr) || 0);
  const corpusSoak = Math.min(penetratingArmor, corpusDr);
  const penetratingCorpus = Math.max(0, penetratingArmor - corpusSoak);

  // Layer 6: Stamina Base Toughness (or Wisdom Metaphysical Toughness) down to 0 floor
  const usesWisToughness =
    Boolean(input.isCosmicEntity) || MENTAL_PLANAR_TYPES.has(effectiveDmgType);
  const resolvedToughness = usesWisToughness && input.wisdomToughness !== undefined
    ? Number(input.wisdomToughness) || 0
    : Number(input.staminaToughness) || 0;
  const toughness = bypassesAllMitigation ? 0 : Math.max(0, resolvedToughness);

  let netDamage = 0;
  let staminaSoak = 0;
  if (penetratingCorpus > 0) {
    netDamage = Math.max(0, penetratingCorpus - toughness);
    staminaSoak = penetratingCorpus - netDamage;
  }

  return {
    rawDamageInput: Number(input.rawDamage) || 0,
    effectiveRawDamage,
    defenselessBonusDamage: defenselessBonus,
    sneakAttackBonusApplied,
    auraSoak,
    effectiveFieldDr,
    maxShieldMp,
    shieldMpAbsorbed,
    remainingShieldMp,
    ridersBlockedByShield,
    shieldCollapsedToConcussive,
    barrierSoak,
    effectiveDamageType: effectiveDmgType,
    singleHighestDr,
    diminishingReturnsDr,
    stackedArmorDr,
    typeAdjustedDr,
    effectiveArmorDr,
    corpusSoak,
    staminaSoak,
    totalMitigation: auraSoak + shieldMpAbsorbed + barrierSoak + effectiveArmorDr + corpusSoak + staminaSoak,
    netDamage,
    bypassesAllMitigation
  };
}

export function calculateStabilityPool(
  staminaScore: number,
  options?: { isCosmicEntity?: boolean | undefined; wisdomScore?: number | undefined }
): number {
  if (options?.isCosmicEntity) {
    return Math.max(1, (Number(options.wisdomScore) || 0) + 5);
  }
  return Math.max(1, (Number(staminaScore) || 0) + 5);
}

export interface PoolRoutingInput {
  netDamage: number;
  isSynthetic: boolean;
  isLethal?: boolean | undefined;
  isCritical?: boolean | undefined;
  damageType?: string | undefined;
  isOverchannelBurn?: boolean | undefined;
  directToHealth?: boolean | undefined;
  attemptedReduction?: boolean | undefined;
  hasVitalityPool?: boolean | undefined;
  currentVitality?: number | undefined;
  currentHealth?: number | undefined;
  currentStructure?: number | undefined;
  staminaScore?: number | undefined;
  wisdomScore?: number | undefined;
  isCosmicEntity?: boolean | undefined;
  currentStabilityPoints?: number | undefined;
}

export interface PoolRoutingResult {
  netDamage: number;
  vitalityDamage: number;
  healthDamage: number;
  structureDamage: number;
  remainingVitality: number;
  remainingHealth: number;
  remainingStructure: number;
  entersMortalityState: boolean;
  isDead: boolean;
  stabilityPointsRemaining: number;
  maxStabilityPoints: number;
  syntheticNonLethalImmune: boolean;
}

/**
 * Routes net post-mitigation damage into Synthetic Structure or Organic Health / Vitality -> Mortality State.
 * SSOT v6.309 LAW-06, LAW-10, LAW-18 & LAW-54:
 * - Lethal weapon strikes & lethal Critical Hits route directly to Health (zero Vitality buffering).
 * - Non-lethal strikes (isLethal === false, including non-lethal crits) & Overchannel Burn (isOverchannelBurn) route to Vitality first, overflowing to Health only at 0 Vitality.
 * - Concussive impacts automatically split 50/50 between Vitality and Health on biologicals (odd point to Vitality first, overflowing to Health at 0 Vitality).
 * - Bleed / explicit directToHealth always bypass Vitality directly to Health.
 */
export function routePoolDamage(input: PoolRoutingInput): PoolRoutingResult {
  let netDamage = Math.max(0, Number(input.netDamage) || 0);
  const isSynthetic = Boolean(input.isSynthetic);
  const isLethal = input.isLethal !== false;
  const dmgType = String(input.damageType || 'kinetic').trim().toLowerCase();
  const isOverchannelBurn = Boolean(input.isOverchannelBurn) || dmgType === 'overchannel_burn';
  const bypassesVitality = Boolean(
    Boolean(input.directToHealth) || dmgType === 'bleed'
  );
  const hasVitalityPool = input.hasVitalityPool !== undefined ? Boolean(input.hasVitalityPool) : true;
  const curVit = Math.max(0, Number(input.currentVitality) || 0);
  const curHp = Math.max(0, Number(input.currentHealth ?? 30) || 0);
  const curStruct = Math.max(0, Number(input.currentStructure ?? 60) || 0);
  const staScore = Number(input.staminaScore) || 0;
  const maxStability = calculateStabilityPool(staScore, {
    isCosmicEntity: input.isCosmicEntity,
    wisdomScore: input.wisdomScore
  });

  let vitalityDamage = 0;
  let healthDamage = 0;
  let structureDamage = 0;
  let syntheticNonLethalImmune = false;

  if (isSynthetic) {
    if (isLethal) {
      structureDamage = netDamage;
      healthDamage = netDamage;
    } else {
      netDamage = 0;
      syntheticNonLethalImmune = true;
    }
  } else if ((dmgType === 'concussive' || dmgType === 'impact') && !bypassesVitality && !isOverchannelBurn) {
    if (input.attemptedReduction === false && hasVitalityPool) {
      vitalityDamage = Math.min(curVit, netDamage);
      healthDamage = Math.max(0, netDamage - curVit);
    } else {
      const halfVit = Math.ceil(netDamage / 2);
      const halfHea = netDamage - halfVit;
      if (hasVitalityPool) {
        const vitSpill = Math.max(0, halfVit - curVit);
        vitalityDamage = Math.min(curVit, halfVit);
        healthDamage = halfHea + vitSpill;
      } else {
        vitalityDamage = halfVit;
        healthDamage = halfHea;
      }
    }
  } else if (!bypassesVitality && hasVitalityPool && (!isLethal || isOverchannelBurn)) {
    // Non-lethal strikes (including non-lethal Critical Hits) & Overchannel Burn deplete Vitality first, overflowing to Health at 0 Vitality
    if (netDamage <= curVit) {
      vitalityDamage = netDamage;
      healthDamage = 0;
    } else {
      vitalityDamage = curVit;
      healthDamage = netDamage - curVit;
    }
  } else {
    // Standard lethal strikes, lethal Critical Hits, Bleed & explicit directToHealth target Health directly
    healthDamage = netDamage;
    vitalityDamage = 0;
  }

  const remainingVitality = isSynthetic ? 0 : Math.max(0, curVit - vitalityDamage);
  const remainingStructure = isSynthetic ? Math.max(0, curStruct - structureDamage) : 0;
  const basePoolBefore = isSynthetic ? curStruct : curHp;
  const rawRemainingHp = isSynthetic ? curStruct - structureDamage : curHp - healthDamage;
  const remainingHealth = isSynthetic ? remainingStructure : Math.max(0, rawRemainingHp);

  let entersMortalityState = false;
  let isDead = false;
  let stabilityPointsRemaining =
    input.currentStabilityPoints !== undefined ? Number(input.currentStabilityPoints) : maxStability;

  if (rawRemainingHp <= 0) {
    entersMortalityState = true;
    const excessDamage = Math.abs(rawRemainingHp);
    stabilityPointsRemaining = Math.max(0, stabilityPointsRemaining - excessDamage);
    if (
      stabilityPointsRemaining <= 0 ||
      (!isSynthetic && basePoolBefore <= 0 && netDamage >= maxStability)
    ) {
      isDead = true;
      stabilityPointsRemaining = 0;
    }
  }

  return {
    netDamage,
    vitalityDamage,
    healthDamage,
    structureDamage,
    remainingVitality,
    remainingHealth,
    remainingStructure,
    entersMortalityState,
    isDead,
    stabilityPointsRemaining,
    maxStabilityPoints: maxStability,
    syntheticNonLethalImmune
  };
}
