/**
 * @file adeEngineBridge.ts
 * @description Centralized Game Engine Integration Bridge for the Adventure Development Environment (ADE).
 * Bridges standalone engine services into ADE workflows:
 * - Rules Adjudicator -> Preflight telemetry validation
 * - Encounter Sim -> Monte Carlo survival forecasting for tactical spreads
 * - Session Recap -> CRONICLE living memory synthesis
 * - Scenario Engine -> Automated objective evaluations
 */

import { runMonteCarloEncounterSim } from '../encounterSimService.js';
import { evaluateScenarioProgress, OBJECTIVE_TEMPLATES } from '../scenarioEngineService.js';
import { VttEventBus } from '../../utils/vttEventBus.ts';
import {
  CANONICAL_DEFAULT_DEFENSE_CR,
  calculateDamageMitigation,
  resolveSkillRank,
  resolveTangent2d10Check
} from '../../engine/rules/CanonicalCombatMath.ts';
import type { 
  AdePreflightTelemetry, 
  AdeElementRecord, 
  CronicleDeltaRecord, 
  CronicleActionRequest, 
  CronicleValidationResult 
} from '../../types/ade.ts';
import type { 
  AdeStructuralMandate, 
  SystemIntent, 
  DiceRollSummary, 
  MechanicalOutcomes, 
  NarrativeBounds 
} from '../../types/adeMandate.ts';

export type {
  AdeStructuralMandate,
  SystemIntent,
  DiceRollSummary,
  MechanicalOutcomes,
  NarrativeBounds
};


export interface ActionCheckParams {
  actionText?: string;
  actionDescription?: string;
  actorName?: string;
  operative?: any;
  targetEntity?: any;
  targetDC?: number;
  targetCR?: number;
  difficultyCr?: number;
  skillName?: string;
  skillRank?: number;
  attributeScore?: number;
  subAttrKey?: string;
  activeModifiers?: any[];
  storyFlags?: Record<string, any>;
  diceOverride?: [number, number] | { d1?: number; d2?: number } | null;
  rollOverride?: [number, number] | { d1?: number; d2?: number } | null;
  isOpposed?: boolean;
}

export interface EncounterSimSummary {
  winRate: number;
  avgRounds: number;
  threatTier: string;
  threatColor: string;
  summary: string;
}

/**
 * Validates universe scenarios and element definitions against Tangent rules conventions.
 */
export function validateUniverseRules(
  universeState: any,
  elementsCatalog: AdeElementRecord[] = []
): AdePreflightTelemetry {
  let score = 100;
  const issues: string[] = [];
  const warnings: string[] = [];

  const rawScenarios = universeState?.scenarios || [];
  const scenarios: any[] = [];
  const flattenScenarios = (nodes: any[]) => {
    if (!Array.isArray(nodes)) return;
    nodes.forEach((n) => {
      if (!n || typeof n !== 'object') return;
      scenarios.push(n);
      if (Array.isArray(n.children) && n.children.length > 0) {
        flattenScenarios(n.children);
      }
    });
  };
  flattenScenarios(rawScenarios);
  const maps = universeState?.maps || [];

  if (scenarios.length === 0) {
    score -= 35;
    issues.push('Module contains no scenario nodes.');
  }

  // Check for orphan scenarios or empty text
  scenarios.forEach((sc: any) => {
    if (!sc.title || sc.title.trim() === '') {
      score -= 5;
      warnings.push(`Scenario [${String(sc.id || '').slice(0, 6)}] has no title.`);
    }
    if (!sc.content || sc.content.trim().length < 10) {
      score -= 5;
      warnings.push(`Scenario "${sc.title || 'Untitled'}" has empty narrative content.`);
    }
  });

  // Check encounter and persona stat blocks
  const combatElements = elementsCatalog.filter(
    (e) => e.type === 'Encounter' || e.type === 'Persona'
  );

  combatElements.forEach((e) => {
    const fields = e.fields || {};
    if (e.type === 'Encounter' && !fields.hazardCr && !fields.threatMatrix && !fields.threatLevel) {
      warnings.push(`Encounter element "${e.title}" lacks a defined threat matrix.`);
    }
  });

  if (maps.length === 0 && scenarios.length > 0) {
    score -= 20;
    warnings.push('Tactical grid battlemaps have not been linked to module.');
  }

  const clampedScore = Math.max(0, Math.min(100, score));
  return {
    score: clampedScore,
    issues,
    warnings
  };
}

/**
 * Simulates a scenario encounter against a given or default party token roster.
 */
export function simulateScenarioEncounter(
  scenarioNode: any,
  partyTokens: any[] = []
): EncounterSimSummary {
  const defaultParty = partyTokens.length > 0 ? partyTokens : [
    { id: 'p1', label: 'Operator Vanguard', hp: 35, defense: 14, attackMod: 5, avgDamage: 12 },
    { id: 'p2', label: 'Tech Specialist', hp: 28, defense: 12, attackMod: 4, avgDamage: 10 },
    { id: 'p3', label: 'Biochem Medic', hp: 30, defense: 13, attackMod: 3, avgDamage: 8 }
  ];

  const enemies = scenarioNode?.fields?.adversaries || [
    { id: 'e1', label: 'Hostile Drone', hp: 18, defense: 11, tier: 1 },
    { id: 'e2', label: 'Security Enforcer', hp: 25, defense: 12, tier: 2 }
  ];

  const simResult = runMonteCarloEncounterSim(defaultParty, enemies, 300);

  return {
    winRate: simResult.winRate,
    avgRounds: simResult.avgRounds,
    threatTier: simResult.threatTier,
    threatColor: simResult.threatColor,
    summary: `Forecast: ${simResult.winRate}% party victory rate across ${simResult.avgRounds} estimated rounds (${simResult.threatTier} threat).`
  };
}

/**
 * Synthesizes a Markdown narrative debrief from historical CRONICLE deltas.
 */
export function synthesizeRecapFromCronicle(
  cronicleHistory: any[] = [],
  projectName: string = 'Active Operation'
): string {
  const safeName = String(projectName || 'Active Operation').trim();
  const entries = Array.isArray(cronicleHistory) ? cronicleHistory : [];
  const lines = [
    `# Mission Debrief & Episodic Recap: ${safeName}`,
    '',
    entries.length === 0
      ? '_No tactical events recorded yet._'
      : `Recorded Entries: ${entries.length}`,
    ''
  ];

  entries.forEach((entry: any, idx: number) => {
    const tag = entry?.action === 'state_override' ? 'OVERRIDE' : 'EVENT';
    const actor = entry?.author || 'Operator';
    const target = entry?.target || 'Sector Context';
    const details = entry?.explanation || entry?.title || 'Tactical update recorded.';
    lines.push(`${idx + 1}. **[${tag}]** ${actor} → ${target}: ${details}`);
  });

  return lines.join('\n');
}

/**
 * Evaluates active objectives for a scenario using scenarioEngineService.
 */
export function evaluateObjectivesForScenario(
  objectives: any[] = [],
  tokens: any[] = [],
  currentRound: number = 1
) {
  const activeObjs = objectives.length > 0 ? objectives : [OBJECTIVE_TEMPLATES[0]];
  return evaluateScenarioProgress(activeObjs, tokens, currentRound);
}

/**
 * Creates a normalized structural mandate object representing sealed mechanical authority.
 */
export function createStructuralMandate({
  systemIntent,
  actionName,
  initiatorName = 'Operator',
  targetEntity,
  diceSummary,
  mechanicalOutcomes = {},
  narrativeBounds
}: {
  systemIntent: SystemIntent;
  actionName: string;
  initiatorName?: string;
  targetEntity?: string;
  diceSummary?: DiceRollSummary;
  mechanicalOutcomes?: MechanicalOutcomes;
  narrativeBounds: NarrativeBounds;
}): AdeStructuralMandate {
  const mandate: AdeStructuralMandate = {
    mandateId: `mandate_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
    systemIntent,
    actionName,
    initiatorName,
    ...(targetEntity !== undefined ? { targetEntity } : {}),
    ...(diceSummary !== undefined ? { diceSummary } : {}),
    mechanicalOutcomes,
    narrativeBounds
  };

  // Emit event on VttEventBus so stage and listeners update deterministically
  try {
    if (typeof window !== 'undefined' && VttEventBus && typeof VttEventBus.emit === 'function') {
      VttEventBus.emit('mechanical-mandate-executed', { mandate });
    }
  } catch (e) {
    // Non-blocking in headless/node environments
  }

  return mandate;
}

/**
 * Adjudicates an action check using canonical Tangent SFF RPG 2d10 rules,
 * pre-evaluating tech levels, damage, and status consequences, and subordinating
 * the generative model to a sealed structural mandate.
 */
export function adjudicateActionCheck({
  actionText,
  actionDescription,
  actorName,
  operative = null,
  targetEntity = null,
  targetDC,
  targetCR,
  difficultyCr,
  skillName = '',
  skillRank: explicitSkillRank,
  attributeScore,
  subAttrKey = '',
  activeModifiers = [],
  storyFlags = {},
  diceOverride = null,
  rollOverride = null,
  isOpposed
}: ActionCheckParams): AdeStructuralMandate {
  const effectiveActionText = actionText || actionDescription || 'Tactical Action';
  const initiatorName = actorName || operative?.name || operative?.title || 'Operator';
  const lowerAction = effectiveActionText.toLowerCase();

  // 1. Detect Canonical Skill & Sub-Attribute if not explicitly supplied
  let resolvedSkill = skillName;
  let resolvedSubAttr = subAttrKey;

  if (!resolvedSkill) {
    if (lowerAction.includes('hack') || lowerAction.includes('slice') || lowerAction.includes('terminal') || lowerAction.includes('bypass') || lowerAction.includes('override') || lowerAction.includes('computer')) {
      resolvedSkill = 'Computers';
      resolvedSubAttr = 'attr-logic';
    } else if (lowerAction.includes('shoot') || lowerAction.includes('fire') || lowerAction.includes('rifle') || lowerAction.includes('snipe') || lowerAction.includes('blaster')) {
      resolvedSkill = 'Ballistic';
      resolvedSubAttr = 'attr-reflex';
    } else if (lowerAction.includes('strike') || lowerAction.includes('blade') || lowerAction.includes('punch') || lowerAction.includes('kick') || lowerAction.includes('melee')) {
      resolvedSkill = 'Melee';
      resolvedSubAttr = 'attr-might';
    } else if (lowerAction.includes('stealth') || lowerAction.includes('sneak') || lowerAction.includes('shadow') || lowerAction.includes('infiltrate')) {
      resolvedSkill = 'Stealth';
      resolvedSubAttr = 'attr-reflex';
    } else if (lowerAction.includes('persuade') || lowerAction.includes('intimidate') || lowerAction.includes('interrogate') || lowerAction.includes('negotiate') || lowerAction.includes('bribe')) {
      resolvedSkill = 'Diplomacy';
      resolvedSubAttr = 'attr-etiquette';
    } else if (lowerAction.includes('sense') || lowerAction.includes('detect') || lowerAction.includes('perceive') || lowerAction.includes('search') || lowerAction.includes('scan') || lowerAction.includes('alert')) {
      resolvedSkill = 'Alertness';
      resolvedSubAttr = 'attr-will';
    } else {
      resolvedSkill = 'General Action';
      resolvedSubAttr = 'attr-reflex';
    }
  } else if (!resolvedSubAttr) {
    const skLower = resolvedSkill.toLowerCase();
    if (['computers', 'slicing', 'hacking', 'engineering', 'medicine', 'science', 'electronics', 'mechanics'].some((k) => skLower.includes(k))) {
      resolvedSubAttr = 'attr-logic';
    } else if (['melee', 'kinetics', 'athletics', 'brawling', 'unarmed'].some((k) => skLower.includes(k))) {
      resolvedSubAttr = 'attr-might';
    } else if (['diplomacy', 'etiquette', 'persuasion', 'deception', 'leadership', 'performance'].some((k) => skLower.includes(k))) {
      resolvedSubAttr = 'attr-etiquette';
    } else if (['alertness', 'perception', 'insight', 'awareness', 'survival', 'metaphysics', 'psionics'].some((k) => skLower.includes(k))) {
      resolvedSubAttr = 'attr-will';
    } else if (['endurance', 'resilience', 'fortitude'].some((k) => skLower.includes(k))) {
      resolvedSubAttr = 'attr-fortitude';
    } else {
      resolvedSubAttr = 'attr-reflex';
    }
  }

  // 2. TECH LEVEL (TL 0-5) PRE-CHECK FOR ELECTRONIC / HACKING ACTIONS
  const isHackAction =
    resolvedSkill.toLowerCase().includes('slic') ||
    resolvedSkill.toLowerCase().includes('comput') ||
    resolvedSkill.toLowerCase().includes('hack') ||
    lowerAction.includes('slic') ||
    lowerAction.includes('hack') ||
    lowerAction.includes('cyber');

  if (isHackAction) {
    const opTL = Number(operative?.fields?.['tech-level'] ?? operative?.techLevel ?? 2);
    const targetTL = Number(targetEntity?.fields?.techLevel ?? targetEntity?.techLevel ?? (lowerAction.includes('precursor') ? 5 : (lowerAction.includes('hard-light') ? 4 : 3)));

    if (targetTL > opTL + 1) {
      return createStructuralMandate({
        systemIntent: 'REFUSE_ACTION',
        actionName: effectiveActionText,
        initiatorName,
        targetEntity: targetEntity?.name || targetEntity?.title,
        mechanicalOutcomes: {
          shieldsDelta: -2,
          conditionsApplied: ['Cyberdeck Overheated'],
          flagUpdates: { terminal_security_locked: true }
        },
        narrativeBounds: {
          refusalReason: 'Tech_Level_Low',
          requiredSensoryCues: [
            'biometric cipher mismatch',
            'incompatible photonic waveband',
            'acrid smell of overheated optic buffers'
          ],
          forbiddenOutcomes: [
            'bulkhead opening',
            'access granted',
            'firewall disabled',
            'data downloaded'
          ],
          prescribedOutcome: `The slice attempt fails instantly due to incompatible sophistication. Operator deck is TL-${opTL}, but the target system is TL-${targetTL}. The deck capacitor discharges feedback, inflicting 2 shield strain.`
        }
      });
    }
  }

  // Extract modifiers (supports Canonical v6 subAttributes/attributes, legacy keys, and direct attributeScore)
  const CANONICAL_ATTR_ALIASES: Record<string, string[]> = {
    might: ['strength', 'might', 'attr-strength', 'attr-might'],
    strength: ['strength', 'might', 'attr-strength', 'attr-might'],
    reflex: ['agility', 'reflex', 'attr-agility', 'attr-reflex'],
    agility: ['agility', 'reflex', 'attr-agility', 'attr-reflex'],
    fortitude: ['stamina', 'fortitude', 'attr-stamina', 'attr-fortitude'],
    stamina: ['stamina', 'fortitude', 'attr-stamina', 'attr-fortitude'],
    logic: ['intellect', 'logic', 'attr-intellect', 'attr-logic'],
    intellect: ['intellect', 'logic', 'attr-intellect', 'attr-logic'],
    will: ['wisdom', 'will', 'attr-wisdom', 'attr-will'],
    wisdom: ['wisdom', 'will', 'attr-wisdom', 'attr-will'],
    etiquette: ['charisma', 'etiquette', 'attr-charisma', 'attr-etiquette'],
    charisma: ['charisma', 'etiquette', 'attr-charisma', 'attr-etiquette']
  };
  const baseKey = resolvedSubAttr.replace('attr-', '');
  const candidateKeys = CANONICAL_ATTR_ALIASES[baseKey] || [baseKey, resolvedSubAttr];

  let attrMod: number | undefined = attributeScore !== undefined ? Number(attributeScore) : undefined;
  if (attrMod === undefined || !Number.isFinite(attrMod)) {
    attrMod = 2; // Baseline attribute bonus
    for (const ck of candidateKeys) {
      if (operative?.subAttributes && operative.subAttributes[ck] !== undefined) {
        attrMod = Number(operative.subAttributes[ck] || 0);
        break;
      }
      if (operative?.attributes && operative.attributes[ck] !== undefined) {
        attrMod = Number(operative.attributes[ck] || 0);
        break;
      }
      if (operative?.fields && operative.fields[ck] !== undefined) {
        attrMod = Number(operative.fields[ck] || 0);
        break;
      }
      if (operative && operative[ck] !== undefined) {
        attrMod = Number(operative[ck] || 0);
        break;
      }
    }
  }

  const resolvedRank = explicitSkillRank !== undefined
    ? Number(explicitSkillRank)
    : resolveSkillRank(operative?.skills, resolvedSkill);
  const skillRank = resolvedRank !== undefined && Number.isFinite(resolvedRank) ? resolvedRank : 3;

  let miscMod = 0;
  if (Array.isArray(activeModifiers)) {
    activeModifiers.forEach(m => {
      if (typeof m.value === 'number') miscMod += m.value;
    });
  }

  // Active story flags dynamically modify target CR
  const isFlagEnabled = (flag: any): boolean =>
    Boolean(flag && typeof flag === 'object' && 'value' in flag ? flag.value : flag);

  let effectiveDC = Number(targetCR ?? difficultyCr ?? targetDC ?? CANONICAL_DEFAULT_DEFENSE_CR);
  if (
    isFlagEnabled(storyFlags?.alarm_triggered) ||
    isFlagEnabled(storyFlags?.sector_alert) ||
    isFlagEnabled(storyFlags?.security_lockdown)
  ) {
    effectiveDC += 2;
  }

  // 3. CANONICAL 2D10 RESOLUTION (Nat 20 => +10 / 30, Nat 2 => -10)
  const effectiveIsOpposed = isOpposed || lowerAction.includes('strike') || lowerAction.includes('attack') || lowerAction.includes('shoot') || lowerAction.includes('blade') || lowerAction.includes('melee');
  const rollCheck = resolveTangent2d10Check({
    diceOverride: diceOverride ?? rollOverride,
    modifier: attrMod + skillRank + miscMod,
    targetCR: effectiveDC,
    isOpposed: isOpposed !== undefined ? Boolean(isOpposed) : effectiveIsOpposed
  });

  const d1 = rollCheck.d1;
  const d2 = rollCheck.d2;
  const diceSum = rollCheck.effectiveDiceSum;
  const isDouble = rollCheck.isDouble;
  const totalCheck = rollCheck.total;
  const margin = rollCheck.margin;

  // Determine System Intent and Tier
  let systemIntent: SystemIntent = 'EXECUTE_SUCCESS';
  let tierLabel = 'Standard Success';

  if (rollCheck.isCrit) {
    systemIntent = 'CRITICAL_TRIUMPH';
    tierLabel = 'Critical Triumph (Natural 20)';
  } else if (rollCheck.isFumble) {
    systemIntent = 'CRITICAL_FUMBLE';
    tierLabel = 'Critical Fumble (Natural 2)';
  } else if (!rollCheck.isSuccess) {
    systemIntent = 'EXECUTE_FAILURE';
    tierLabel = margin >= -4 ? 'Marginal Failure (-1 to -4 Margin)' : 'Severe Failure (<= -5 Margin)';
  } else if (margin >= 10) {
    systemIntent = 'EXECUTE_SUCCESS';
    tierLabel = 'Masterful Success (+10 Margin)';
  } else if (margin >= 5) {
    systemIntent = 'EXECUTE_SUCCESS';
    tierLabel = 'Superior Success (+5 Margin)';
  }

  const diceSummary: DiceRollSummary = {
    dice1: d1,
    dice2: d2,
    diceSum,
    isDouble,
    skillName: resolvedSkill,
    skillRank,
    attrKey: resolvedSubAttr,
    attrMod,
    miscMod,
    totalCheck,
    targetDC: effectiveDC,
    margin,
    tierLabel,
    formula: `2d10 (${d1}+${d2}${rollCheck.isCrit ? '+10' : rollCheck.isFumble ? '->-10' : ''}) + ${resolvedSkill}(${skillRank}) + Attr(${attrMod}) + Mod(${miscMod}) = ${totalCheck} vs CR ${effectiveDC}`
  };

  // 4. CALCULATE MECHANICAL OUTCOMES
  const outcomes: MechanicalOutcomes = {};
  const sensoryCues: string[] = [];
  const forbidden: string[] = [];

  const computeCombatDamage = (baseRaw: number) => {
    const hasArmorOrToughness = targetEntity && (
      targetEntity.armorLayers !== undefined ||
      targetEntity.armorDr !== undefined ||
      targetEntity.armor_dr !== undefined ||
      targetEntity.dr !== undefined ||
      targetEntity.staminaToughness !== undefined ||
      targetEntity.toughness !== undefined
    );
    if (!hasArmorOrToughness) return baseRaw;
    const layers = Array.isArray(targetEntity.armorLayers)
      ? targetEntity.armorLayers
      : [Number(targetEntity.armorDr ?? targetEntity.armor_dr ?? targetEntity.dr ?? 0)];
    const inferredDmgType = targetEntity?.incomingDamageType || targetEntity?.damageType || (
      lowerAction.includes('force') ? 'force'
        : lowerAction.includes('bleed') ? 'bleed'
        : lowerAction.includes('sonic') ? 'sonic'
        : lowerAction.includes('psionic') || lowerAction.includes('mental') ? 'mental'
        : lowerAction.includes('concussive') ? 'concussive'
        : 'kinetic'
    );
    return calculateDamageMitigation({
      rawDamage: baseRaw,
      armorLayers: layers,
      penetration: Number(operative?.penetration ?? 0),
      damageType: String(inferredDmgType),
      staminaToughness: Number(targetEntity.staminaToughness ?? targetEntity.toughness ?? targetEntity.stamina_dr ?? 0)
    }).netDamage;
  };

  if (systemIntent === 'CRITICAL_TRIUMPH') {
    if (isHackAction) {
      outcomes.bulkheadToggled = { id: targetEntity?.id || 'bulkhead_sec_4', state: 'unlocked' };
      outcomes.vttEventEmitted = 'stage-cyberdeck-breach';
      outcomes.flagUpdates = { alarm_suppressed: true, sector_breached: true };
      VttEventBus.emit('stage-cyberdeck-breach', {
        unlockedBulkheadId: outcomes.bulkheadToggled.id,
        bulkheadId: outcomes.bulkheadToggled.id,
        objectId: outcomes.bulkheadToggled.id,
        isOpen: true,
        operativeId: operative?.id,
        initiator: initiatorName,
        actionText: effectiveActionText
      });
    } else {
      outcomes.damageDealt = computeCombatDamage(24);
      outcomes.conditionsApplied = ['Target Stunned', 'Armor Shredded'];
    }
    sensoryCues.push('flawless neural handshake', 'resonant harmonic chime', 'tactical momentum surge');
    forbidden.push('counter-attack', 'alarm triggering', 'terminal glitch');
  } else if (systemIntent === 'EXECUTE_SUCCESS') {
    if (isHackAction) {
      outcomes.bulkheadToggled = { id: targetEntity?.id || 'bulkhead_sec_4', state: 'unlocked' };
      outcomes.vttEventEmitted = 'stage-bulkhead-toggled';
      outcomes.flagUpdates = { sector_breached: true };
      VttEventBus.emit('stage-bulkhead-toggled', {
        bulkheadId: outcomes.bulkheadToggled.id,
        wallId: outcomes.bulkheadToggled.id,
        objectId: outcomes.bulkheadToggled.id,
        isOpen: true,
        doorState: 'open',
        operativeId: operative?.id,
        initiator: initiatorName,
        actionText: effectiveActionText
      });
    } else {
      outcomes.damageDealt = computeCombatDamage(12 + Math.max(0, margin));
    }
    sensoryCues.push('pneumatic hiss of cycling locks', 'green confirmation telemetry', 'fluid transition');
    forbidden.push('operator failure', 'operative failure', 'system lockdown', 'weapon misfire');
  } else if (systemIntent === 'CRITICAL_FUMBLE') {
    outcomes.shieldsDelta = -6;
    outcomes.hpDelta = -2;
    outcomes.conditionsApplied = ['Disoriented', 'Weapon Jammed'];
    outcomes.alarmRaised = true;
    outcomes.flagUpdates = { alarm_triggered: true };
    sensoryCues.push('violent electrical back-surge', 'strobe flash of emergency red claxons', 'acrid ozone');
    forbidden.push('any measure of success', 'door opening', 'unnoticed withdrawal');
  } else {
    if (isHackAction) {
      outcomes.shieldsDelta = -3;
      if (margin <= -4) {
        outcomes.alarmRaised = true;
        outcomes.flagUpdates = { alarm_triggered: true };
      }
    } else {
      outcomes.conditionsApplied = ['Off-Balance'];
    }
    sensoryCues.push('harsh buzz of security rejection', 'ricochet spark', 'momentary stance disruption');
    forbidden.push('complete success', 'bypassing security', 'target neutralization');
  }

  let prescribedOutcome = '';
  if (systemIntent === 'CRITICAL_TRIUMPH') {
    prescribedOutcome = `${initiatorName} achieves a decisive, masterful triumph in "${effectiveActionText}". Describe the effortless tactical execution.`;
  } else if (systemIntent === 'EXECUTE_SUCCESS') {
    prescribedOutcome = `${initiatorName} successfully accomplishes "${effectiveActionText}" with positive margin (+${margin}). Describe direct sensory progression.`;
  } else if (systemIntent === 'CRITICAL_FUMBLE') {
    prescribedOutcome = `${initiatorName} catastrophically botches "${effectiveActionText}" (Double 1s). Systems backfire or defensive response overwhelms the position.`;
  } else {
    prescribedOutcome = `${initiatorName} fails "${effectiveActionText}" by ${Math.abs(margin)} margin. The objective is resisted or thwarted with complications.`;
  }

  return createStructuralMandate({
    systemIntent,
    actionName: effectiveActionText,
    initiatorName,
    targetEntity: targetEntity?.name || targetEntity?.title,
    diceSummary,
    mechanicalOutcomes: outcomes,
    narrativeBounds: {
      requiredSensoryCues: sensoryCues,
      forbiddenOutcomes: forbidden,
      prescribedOutcome
    }
  });
}

/**
 * Formats a structural mandate into an imperative prompt directive for AIME.
 */
export function formatMandateForPrompt(mandate: AdeStructuralMandate): string {
  const lines: string[] = [
    '=== [SYSTEM STRUCTURAL MANDATE — DETERMINISTIC GAME ENGINE MASTER] ===',
    'AUTHORITY NOTICE: The mechanical outcome of this action is ALREADY SEALED AND IMMUTABLE.',
    'You are strictly forbidden from altering whether this action succeeded or failed.',
    `• System Intent: ${mandate.systemIntent}`,
    `• Declared Action: "${mandate.actionName}" attempted by ${mandate.initiatorName}`,
  ];

  if (mandate.diceSummary) {
    lines.push(`• Mechanical Check: ${mandate.diceSummary.formula}`);
    lines.push(`• Resolution Tier: ${mandate.diceSummary.tierLabel} (Margin: ${mandate.diceSummary.margin >= 0 ? '+' : ''}${mandate.diceSummary.margin})`);
  }

  if (mandate.narrativeBounds.refusalReason) {
    lines.push(`• Mechanical Refusal Reason: ${mandate.narrativeBounds.refusalReason}`);
  }

  lines.push('• Applied Mechanical State Outcomes:');
  if (mandate.mechanicalOutcomes.shieldsDelta) lines.push(`  - Shields: ${mandate.mechanicalOutcomes.shieldsDelta}`);
  if (mandate.mechanicalOutcomes.hpDelta) lines.push(`  - Health: ${mandate.mechanicalOutcomes.hpDelta}`);
  if (mandate.mechanicalOutcomes.damageDealt) lines.push(`  - Damage Dealt to Target: ${mandate.mechanicalOutcomes.damageDealt}`);
  if (mandate.mechanicalOutcomes.conditionsApplied?.length) lines.push(`  - Conditions Inflicted: ${mandate.mechanicalOutcomes.conditionsApplied.join(', ')}`);
  if (mandate.mechanicalOutcomes.bulkheadToggled) lines.push(`  - Bulkhead State: ${mandate.mechanicalOutcomes.bulkheadToggled.id} is now ${mandate.mechanicalOutcomes.bulkheadToggled.state}`);
  if (mandate.mechanicalOutcomes.alarmRaised) lines.push(`  - Alarm Status: Sector Security Alert Raised`);

  lines.push('• Directorial Narrative Mandate:');
  lines.push(`  - Prescribed Narrative Outcome: ${mandate.narrativeBounds.prescribedOutcome}`);
  lines.push(`  - Mandatory Sensory Cues to Depict: ${mandate.narrativeBounds.requiredSensoryCues.join('; ')}`);
  lines.push(`  - STRICTLY FORBIDDEN NARRATIVE EVENTS: ${mandate.narrativeBounds.forbiddenOutcomes.join('; ')}`);
  lines.push('Your task is to write ONLY the sensory, atmospheric narration faithfully rendering this exact mandate.');

  return lines.join('\n');
}

export interface ValidateActionParams {
  request: CronicleActionRequest;
  operative?: any;
  targetEntity?: any;
  storyFlags?: Record<string, any>;
  activeModifiers?: any[];
  diceOverride?: [number, number] | null;
  targetDC?: number;
  onCommitDelta?: ((delta: CronicleDeltaRecord) => void) | null;
}

/**
 * Neuro-Symbolic Gatekeeper: Validates a generative AI action request against
 * deterministic 2d10 rules and active Folio statistics before committing state updates.
 * The generative model is strictly isolated: it cannot directly update CronicleDeltaRecord.
 */
export function validateAndCommitActionRequest({
  request,
  operative = null,
  targetEntity = null,
  storyFlags = {},
  activeModifiers = [],
  diceOverride = null,
  targetDC = CANONICAL_DEFAULT_DEFENSE_CR,
  onCommitDelta = null
}: ValidateActionParams): CronicleValidationResult {
  if (!request || !request.action) {
    return {
      allowed: false,
      refusalReason: 'Malformed action request: missing action declaration',
      error: 'Invalid Request Payload'
    };
  }

  // 1. Dispatch AI action requested signal across VTT bus
  try {
    if (typeof window !== 'undefined' && VttEventBus && typeof VttEventBus.emit === 'function') {
      VttEventBus.emit('ai-action-requested', { request });
    }
  } catch (e) {
    // Non-blocking in headless/node environments
  }

  // 2. Perform canonical 2d10 adjudication & Tech Level verification
  const mandate = adjudicateActionCheck({
    actionText: request.action,
    operative,
    targetEntity,
    targetDC,
    skillName: (request as any).skillName,
    skillRank: (request as any).skillRank,
    isOpposed: (request as any).isOpposed,
    activeModifiers,
    storyFlags,
    diceOverride
  });

  // 3. State Invariant Check: If refused or failed, reject delta execution
  if (mandate.systemIntent === 'REFUSE_ACTION') {
    try {
      if (typeof window !== 'undefined' && VttEventBus && typeof VttEventBus.emit === 'function') {
        VttEventBus.emit('ai-action-adjudicated', {
          request,
          mandate,
          error: mandate.narrativeBounds.refusalReason || 'Action refused by engine rules'
        });
      }
    } catch (e) {}

    return {
      allowed: false,
      refusalReason: mandate.narrativeBounds.refusalReason || 'Action Refused',
      adjudicatedMandate: mandate
    };
  }

  if (mandate.systemIntent === 'EXECUTE_FAILURE' || mandate.systemIntent === 'CRITICAL_FUMBLE') {
    try {
      if (typeof window !== 'undefined' && VttEventBus && typeof VttEventBus.emit === 'function') {
        VttEventBus.emit('ai-action-adjudicated', {
          request,
          mandate,
          error: `Action failed mechanical check (Margin: ${mandate.diceSummary?.margin ?? -1})`
        });
      }
    } catch (e) {}

    return {
      allowed: false,
      refusalReason: `Action failed mechanical check (Margin: ${mandate.diceSummary?.margin ?? -1})`,
      adjudicatedMandate: mandate
    };
  }

  // 4. Success / Critical Triumph: Construct validated delta record
  const validatedDelta: CronicleDeltaRecord = {
    id: `delta_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    action: request.proposedDelta?.action || 'action_resolution',
    target: request.targetId || targetEntity?.id || 'Active Scenario',
    entityId: request.actorId || operative?.id || 'Operator',
    explanation: mandate.narrativeBounds.prescribedOutcome || request.sensoryNarration || 'Mechanical action succeeded',
    value: {
      systemIntent: mandate.systemIntent,
      mechanicalOutcomes: mandate.mechanicalOutcomes,
      margin: mandate.diceSummary?.margin ?? 0,
      timestamp: Date.now()
    }
  };

  // Commit via callback if provided
  if (typeof onCommitDelta === 'function') {
    onCommitDelta(validatedDelta);
  }

  // Emit adjudication event
  try {
    if (typeof window !== 'undefined' && VttEventBus && typeof VttEventBus.emit === 'function') {
      VttEventBus.emit('ai-action-adjudicated', {
        request,
        mandate,
        appliedDelta: validatedDelta
      });
    }
  } catch (e) {}

  return {
    allowed: true,
    adjudicatedMandate: mandate,
    appliedDelta: validatedDelta
  };
}

export interface BastionResolvedOutcome {
  checkType: string;
  rollResult: number;
  d1: number;
  d2: number;
  attributeScore: number;
  skillRank: number;
  targetCR: number;
  margin: number;
  outcome: 'Critical Triumph' | 'Success' | 'Failure' | 'Critical Fumble' | 'Refused';
  stateDeltas: string[];
  mandate: AdeStructuralMandate;
  locked: true;
}

export interface DynamicStoryGateParams extends ActionCheckParams {
  targetSlug?: string;
}

/**
 * Resolves a Dynamic Story action deterministically via BASTION 2d10 rules and
 * zero-centered attribute math (average 0, positive higher, negative lower)
 * BEFORE AIME receives any narrative prompt.
 */
export function resolveDynamicStoryBastionGate(
  params: DynamicStoryGateParams = {}
): BastionResolvedOutcome {
  const zeroCenteredAttr =
    params.attributeScore !== undefined && Number.isFinite(Number(params.attributeScore))
      ? Number(params.attributeScore)
      : 0;
  const resolvedSkillRank =
    params.skillRank !== undefined && Number.isFinite(Number(params.skillRank))
      ? Number(params.skillRank)
      : params.operative?.skills
        ? resolveSkillRank(params.operative.skills, params.skillName || '') ?? 0
        : 0;
  const resolvedCR = Number(
    params.targetCR ?? params.difficultyCr ?? params.targetDC ?? 14
  );

  const mandate = adjudicateActionCheck({
    ...params,
    attributeScore: zeroCenteredAttr,
    skillRank: resolvedSkillRank,
    targetCR: resolvedCR
  });

  const dice = mandate.diceSummary;
  const skillLabel = dice?.skillName || params.skillName || 'General';
  const totalMod = (dice?.attrMod ?? zeroCenteredAttr) + (dice?.skillRank ?? resolvedSkillRank) + (dice?.miscMod ?? 0);
  const signedMod = totalMod >= 0 ? `+${totalMod}` : `${totalMod}`;
  const checkType = `2d10 + ${skillLabel} (${signedMod}) vs CR ${dice?.targetDC ?? resolvedCR}`;
  const rollResult = dice?.totalCheck ?? 0;

  let outcome: BastionResolvedOutcome['outcome'] = 'Success';
  if (mandate.systemIntent === 'REFUSE_ACTION') outcome = 'Refused';
  else if (mandate.systemIntent === 'CRITICAL_TRIUMPH') outcome = 'Critical Triumph';
  else if (mandate.systemIntent === 'CRITICAL_FUMBLE') outcome = 'Critical Fumble';
  else if (mandate.systemIntent === 'EXECUTE_FAILURE') outcome = 'Failure';

  const stateDeltas: string[] = [];
  const rawSlug = (
    params.targetSlug ||
    (typeof params.targetEntity === 'string' ? params.targetEntity : params.targetEntity?.title || params.targetEntity?.name) ||
    ''
  )
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

  const isSocial = /persua|diplom|etiquette|negotiat|intimidat|bribe|deceiv|charisma/i.test(
    `${skillLabel} ${params.actionText || params.actionDescription || ''}`
  );
  if (isSocial && rawSlug) {
    if (outcome === 'Critical Triumph') stateDeltas.push(`npc_disposition_${rawSlug}:+2`);
    else if (outcome === 'Success') stateDeltas.push(`npc_disposition_${rawSlug}:+1`);
    else if (outcome === 'Failure') stateDeltas.push(`npc_disposition_${rawSlug}:-1`);
    else if (outcome === 'Critical Fumble') stateDeltas.push(`npc_disposition_${rawSlug}:-2`);
  }

  if (mandate.mechanicalOutcomes.damageDealt) {
    stateDeltas.push(`damage:${mandate.mechanicalOutcomes.damageDealt}`);
  }
  if (mandate.mechanicalOutcomes.shieldsDelta) {
    stateDeltas.push(`shields:${mandate.mechanicalOutcomes.shieldsDelta}`);
  }
  if (mandate.mechanicalOutcomes.hpDelta) {
    stateDeltas.push(`hp:${mandate.mechanicalOutcomes.hpDelta}`);
  }
  if (mandate.mechanicalOutcomes.alarmRaised) {
    stateDeltas.push('meter_threat_clock:+1');
  }
  if (Array.isArray(mandate.mechanicalOutcomes.conditionsApplied)) {
    for (const cond of mandate.mechanicalOutcomes.conditionsApplied) {
      stateDeltas.push(`condition:${cond}`);
    }
  }
  if (mandate.mechanicalOutcomes.flagUpdates) {
    for (const [fk, fv] of Object.entries(mandate.mechanicalOutcomes.flagUpdates)) {
      stateDeltas.push(`flag:${fk}=${String(fv)}`);
    }
  }

  return Object.freeze({
    checkType,
    rollResult,
    d1: dice?.dice1 ?? 0,
    d2: dice?.dice2 ?? 0,
    attributeScore: zeroCenteredAttr,
    skillRank: resolvedSkillRank,
    targetCR: dice?.targetDC ?? resolvedCR,
    margin: dice?.margin ?? 0,
    outcome,
    stateDeltas: Object.freeze([...stateDeltas]) as unknown as string[],
    mandate,
    locked: true as const
  });
}

/**
 * Hard Bicameral Gate: resolves BASTION mechanics first and returns both the locked
 * outcome object and the imperative mandate prompt block for AIME.
 */
export function gateAimeGenerationWithBastion(params: DynamicStoryGateParams = {}): {
  bastionResolvedOutcome: BastionResolvedOutcome;
  mandateDirective: string;
} {
  const bastionResolvedOutcome = resolveDynamicStoryBastionGate(params);
  const mandateDirective = formatMandateForPrompt(bastionResolvedOutcome.mandate);
  return {
    bastionResolvedOutcome,
    mandateDirective
  };
}


