/**
 * @file operatorSchemaBridge.js
 * @description Bidirectional serializer between Persona Folio runtime state and the
 * canonical v6.310 `operatorCharacter.schema.json` contract (LAW-25 Dual Units,
 * LAW-42 Rev. 2 Tri-Modal HI-FI, LAW-53 6-Layer Mitigation, LAW-58 Optional Archetypes).
 * Pure ES module (browser + Node safe).
 */

import { ALL_CANONICAL_SKILLS, resolveCanonicalSkillAlias } from '../data/skillsData.js';
import { calculateAugmentationV6Ledger } from '../engines/tangentComplexEngines.js';

export const OPERATOR_SCHEMA_URI = 'https://json-schema.org/draft/2020-12/schema';
export const OPERATOR_SCHEMA_ID = 'https://tangent-rpg.bastion/schemas/operator_character.schema.json';

const VALID_POWER_TIER_ENUMS = new Set([
  'Tier 1: Operative (150-199 CP)',
  'Tier 2: Tactical (200-299 CP)',
  'Tier 3: Strategic (300-449 CP)',
  'Tier 4: Mythic (450+ CP)',
  'MCM Tier 0: Civilian / Minion (Under 50 CP)',
  'MCM Tier 1: Adept (50 CP)',
  'MCM Tier 2: Militia (75 CP)',
  'MCM Tier 3: Trooper (100 CP)',
  'MCM Tier 4: Standard (125 CP)',
  'MCM Tier 5: Professional (150 CP — Operator Baseline)',
  'MCM Tier 6: Veteran (175 CP)',
  'MCM Tier 7: Specialist (200 CP)',
  'MCM Tier 8: Elite (225 CP)',
  'MCM Tier 9: Operative (250 CP)',
  'MCM Tier 10: Champion (275 CP)',
  'MCM Tier 11: Warlord (300 CP)',
  'MCM Tier 12: Commander (325 CP)',
  'MCM Tier 13: General (350 CP)',
  'MCM Tier 14: Paragon (375 CP)',
  'MCM Tier 15: High Lord (400 CP)',
  'MCM Tier 16: Heroic (425 CP)',
  'MCM Tier 17: Legend (450 CP)',
  'MCM Tier 18: Ascendant (475 CP)',
  'MCM Tier 19: Demigod (500 CP)',
  'MCM Tier 20: Cosmic / Mythic (525+ CP)'
]);

const MCM_TIER_MAP = [
  'MCM Tier 0: Civilian / Minion (Under 50 CP)',
  'MCM Tier 1: Adept (50 CP)',
  'MCM Tier 2: Militia (75 CP)',
  'MCM Tier 3: Trooper (100 CP)',
  'MCM Tier 4: Standard (125 CP)',
  'MCM Tier 5: Professional (150 CP — Operator Baseline)',
  'MCM Tier 6: Veteran (175 CP)',
  'MCM Tier 7: Specialist (200 CP)',
  'MCM Tier 8: Elite (225 CP)',
  'MCM Tier 9: Operative (250 CP)',
  'MCM Tier 10: Champion (275 CP)',
  'MCM Tier 11: Warlord (300 CP)',
  'MCM Tier 12: Commander (325 CP)',
  'MCM Tier 13: General (350 CP)',
  'MCM Tier 14: Paragon (375 CP)',
  'MCM Tier 15: High Lord (400 CP)',
  'MCM Tier 16: Heroic (425 CP)',
  'MCM Tier 17: Legend (450 CP)',
  'MCM Tier 18: Ascendant (475 CP)',
  'MCM Tier 19: Demigod (500 CP)',
  'MCM Tier 20: Cosmic / Mythic (525+ CP)'
];

const ATTR_TO_CODE = {
  'attr-strength': 'STR',
  'strength': 'STR',
  'str': 'STR',
  'attr-agility': 'AGI',
  'agility': 'AGI',
  'agi': 'AGI',
  'attr-stamina': 'STA',
  'stamina': 'STA',
  'sta': 'STA',
  'attr-intellect': 'INT',
  'intellect': 'INT',
  'int': 'INT',
  'attr-wisdom': 'WIS',
  'wisdom': 'WIS',
  'wis': 'WIS',
  'attr-charisma': 'CHA',
  'charisma': 'CHA',
  'cha': 'CHA'
};

const CODE_TO_ATTR = {
  STR: 'attr-strength',
  AGI: 'attr-agility',
  STA: 'attr-stamina',
  INT: 'attr-intellect',
  WIS: 'attr-wisdom',
  CHA: 'attr-charisma'
};

const VISUAL_MODE_MAP = {
  hifi_ink: 'HI-FI INK',
  'hi-fi ink': 'HI-FI INK',
  hifi_sketch: 'HI-FI SKETCH',
  'hi-fi sketch': 'HI-FI SKETCH',
  hifi_chroma: 'HI-FI CHROMA',
  'hi-fi chroma': 'HI-FI CHROMA'
};

const VALID_FORM_TEMPLATES = new Set([
  'MASTER',
  'CLOSE-UP',
  'CHARACTER CONCEPT SHEET',
  'ARCHITECTURAL ESTABLISHING SHOT',
  'VEHICLE / MECH DESIGN',
  'INTERIOR SPACE'
]);

const toInt = (val, fallback = 0) => {
  if (val === undefined || val === null || val === '') return fallback;
  const n = parseInt(val, 10);
  return Number.isNaN(n) ? fallback : n;
};

const itemLabel = (entry) => {
  if (typeof entry === 'string') return entry.trim();
  if (entry && typeof entry === 'object') return String(entry.name || entry.title || entry.id || '').trim();
  return '';
};

/**
 * LAW-25 Dual Units helper for height (imperial + metric).
 */
export function formatDualHeight(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  if (/\//.test(str) && /\b(ft|in)\b/i.test(str) && /\b(m|cm)\b/i.test(str)) return str;

  // Feet & inches: 5'10", 5 ft 10 in, 5' 10
  const ftIn = str.match(/^(\d+(?:\.\d+)?)\s*(?:'|ft\.?)\s*(\d+(?:\.\d+)?)?\s*(?:"|in\.?)?$/i);
  if (ftIn) {
    const feet = parseFloat(ftIn[1]);
    const inches = ftIn[2] ? parseFloat(ftIn[2]) : 0;
    const totalIn = (feet * 12) + inches;
    const meters = (totalIn * 0.0254).toFixed(2);
    return `${Math.floor(feet)} ft ${Math.round(inches)} in / ${meters} m`;
  }

  // Centimeters: 178 cm
  const cmMatch = str.match(/^(\d+(?:\.\d+)?)\s*cm$/i);
  if (cmMatch) {
    const cm = parseFloat(cmMatch[1]);
    const meters = (cm / 100).toFixed(2);
    const totalIn = cm / 2.54;
    const feet = Math.floor(totalIn / 12);
    const inches = Math.round(totalIn % 12);
    return `${feet} ft ${inches} in / ${meters} m`;
  }

  // Meters: 1.78 m
  const mMatch = str.match(/^(\d+(?:\.\d+)?)\s*m$/i);
  if (mMatch) {
    const m = parseFloat(mMatch[1]);
    const totalIn = m / 0.0254;
    const feet = Math.floor(totalIn / 12);
    const inches = Math.round(totalIn % 12);
    return `${feet} ft ${inches} in / ${m.toFixed(2)} m`;
  }

  return str;
}

/**
 * LAW-25 Dual Units helper for weight (imperial + metric).
 */
export function formatDualWeight(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  if (/\//.test(str) && /\blbs?\b/i.test(str) && /\bkg\b/i.test(str)) return str;

  // Pounds: 145 lbs, 145 lb
  const lbMatch = str.match(/^(\d+(?:\.\d+)?)\s*lbs?\.?$/i);
  if (lbMatch) {
    const lb = parseFloat(lbMatch[1]);
    const kg = Math.round(lb * 0.45359237);
    return `${Math.round(lb)} lb / ${kg} kg`;
  }

  // Kilograms: 66 kg
  const kgMatch = str.match(/^(\d+(?:\.\d+)?)\s*kgs?\.?$/i);
  if (kgMatch) {
    const kg = parseFloat(kgMatch[1]);
    const lb = Math.round(kg / 0.45359237);
    return `${lb} lb / ${Math.round(kg)} kg`;
  }

  return str;
}

/**
 * Detects whether an arbitrary parsed JSON object conforms to the canonical
 * `operatorCharacter.schema.json` structure.
 */
export function isCanonicalOperatorSchema(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
  if (String(obj.$id || obj.schema_id || '').includes('operator_character.schema.json')) {
    return true;
  }
  return Boolean(
    obj.persona_mode &&
    obj.cp_budget &&
    obj.identity &&
    obj.attributes &&
    obj.saves &&
    obj.pools &&
    obj.mitigation_profile &&
    obj.skills &&
    typeof obj.skills === 'object' &&
    Array.isArray(obj.skills.entries) &&
    obj.equipment_udu
  );
}

function resolvePowerTier(personaMode, totalCP, rawMcmTier) {
  if (personaMode === 'Modular_NPC') {
    const idx = Math.min(20, Math.max(0, toInt(rawMcmTier, 5)));
    return MCM_TIER_MAP[idx];
  }
  if (totalCP >= 450) return 'Tier 4: Mythic (450+ CP)';
  if (totalCP >= 300) return 'Tier 3: Strategic (300-449 CP)';
  if (totalCP >= 200) return 'Tier 2: Tactical (200-299 CP)';
  return 'Tier 1: Operative (150-199 CP)';
}

function detectChassisBiology(characterData, derivedStats) {
  const species = String(characterData?.['char-species'] || characterData?.species || '').toLowerCase();
  const augs = Array.isArray(characterData?.augmentations) ? characterData.augmentations : [];
  const hasFBC = augs.some(a => {
    const text = typeof a === 'object' ? `${a?.category || ''} ${a?.name || ''} ${a?.isFBC ? 'fbc' : ''}` : String(a);
    return /\bfbc\b|full body conversion/i.test(text);
  });
  if (hasFBC) return 'Full-Body Conversion (FBC)';
  if (/non-?corporeal|spirit|ghost|wisp|ethereal|astral/.test(species)) return 'Non-Corporeal';
  if (derivedStats?.isSynthetic || /synthetic|mekan|construct|golem|mecha|automaton/.test(species)) {
    return 'Synthetic/Construct';
  }
  return 'Biological';
}

function sumPoolSkills(poolObj) {
  if (!poolObj || typeof poolObj !== 'object' || !poolObj.skills || typeof poolObj.skills !== 'object') return 0;
  return Object.values(poolObj.skills).reduce((sum, v) => sum + Math.max(0, toInt(v, 0)), 0);
}

/**
 * Exports Persona Folio `characterData` to a canonical `operatorCharacter.schema.json` payload.
 */
export function exportFolioToOperatorSchema(characterData = {}, { derivedStats = null, economyBreakdown = null, computedModifiers = null } = {}) {
  const cd = characterData && typeof characterData === 'object' ? characterData : {};
  const ds = derivedStats || {};
  const econ = economyBreakdown || {};
  const mods = computedModifiers || {};

  const isNpc = cd.persona_mode === 'Modular_NPC' || cd.personaMode === 'Modular_NPC';
  const personaMode = isNpc ? 'Modular_NPC' : 'Operator';

  const totalCP = Math.max(0, toInt(econ.startingCP ?? cd['starting-cp'], 150));
  const powerTier = VALID_POWER_TIER_ENUMS.has(cd.power_tier)
    ? cd.power_tier
    : resolvePowerTier(personaMode, totalCP, cd.mcmTier ?? cd.threatTier);

  const chassisBiology = detectChassisBiology(cd, ds);
  const isSynthetic = chassisBiology === 'Synthetic/Construct' || chassisBiology === 'Full-Body Conversion (FBC)';
  const isNonCorporeal = chassisBiology === 'Non-Corporeal';

  // Attributes
  const STR = toInt(cd['attr-strength'] ?? ds.strength, 0) + (mods.attrMods?.['attr-strength'] || 0);
  const AGI = toInt(cd['attr-agility'] ?? ds.agility, 0) + (mods.attrMods?.['attr-agility'] || 0);
  const STA = toInt(cd['attr-stamina'] ?? ds.stamina, 0) + (mods.attrMods?.['attr-stamina'] || 0);
  const INT = toInt(cd['attr-intellect'] ?? ds.intellect, 0) + (mods.attrMods?.['attr-intellect'] || 0);
  const WIS = toInt(cd['attr-wisdom'] ?? ds.wisdom, 0) + (mods.attrMods?.['attr-wisdom'] || 0);
  const CHA = toInt(cd['attr-charisma'] ?? ds.charisma, 0) + (mods.attrMods?.['attr-charisma'] || 0);

  const buildSavePair = (activeBonus) => ({
    active_bonus: activeBonus,
    passive_cr: 10 + activeBonus
  });

  const mightBonus = toInt(ds.might ?? cd['attr-might'], 2 + (STR * 2));
  const reflexBonus = toInt(ds.reflex ?? cd['attr-reflex'], 2 + (AGI * 2));
  const fortitudeBonus = toInt(ds.fortitude ?? cd['attr-fortitude'], 2 + (STA * 2));
  const reasonBonus = toInt(ds.logic ?? cd['attr-logic'] ?? cd['attr-reason'], 2 + (INT * 2));
  const willpowerBonus = toInt(ds.will ?? cd['attr-will'] ?? cd['attr-willpower'], 2 + (WIS * 2));
  const etiquetteBonus = toInt(ds.etiquette ?? cd['attr-etiquette'], 2 + (CHA * 2));

  // Pools
  const vitalityMax = isSynthetic ? 0 : Math.max(0, toInt(ds.maxVitality ?? cd.vitality, 30));
  const healthMax = isSynthetic ? 0 : Math.max(0, toInt(ds.maxHealth ?? cd.health, 30));
  const structureMax = isSynthetic ? Math.max(0, toInt(ds.maxStructure ?? cd.structure, chassisBiology === 'Full-Body Conversion (FBC)' ? 320 : 60)) : 0;
  const pHealth = Math.max(0, healthMax - 30);
  const pVit = Math.max(0, vitalityMax - 30);
  const pStruct = isSynthetic ? Math.max(0, structureMax - 60) : 0;
  const cpSpentOnPools = Math.ceil((isSynthetic ? pStruct : (pHealth + pVit)) / 5);
  const attuneRank = Math.max(0, toInt(cd['skill-meta-attune-rank'] ?? cd['skill-attune-rank'], 0));
  const purchasedEssence = Math.max(0, toInt(cd.purchased_essence, 0));
  const essenceMax = Math.max(0, toInt(ds.maxEssence, STR + AGI + STA + INT + WIS + CHA + attuneRank + purchasedEssence));
  const karmaMax = Math.max(0, toInt(ds.maxKarma ?? cd.karma, 3));
  const stabilityMax = isNonCorporeal ? Math.max(1, WIS + 5) : Math.max(1, STA + 5);

  // Tech / Meta Levels
  const tlMax = personaMode === 'Operator' ? 5 : 6;
  const techLevel = Math.min(tlMax, Math.max(0, toInt(cd['tech-level'] ?? cd['base-tech-level'], 3)));
  const metaLevel = Math.min(tlMax, Math.max(0, toInt(cd['meta-level'] ?? cd['magic-level'] ?? cd['base-meta-level'], 3)));

  // LAW-53 Mitigation Profile
  const mp = ds.mitigationProfile || {};
  const ad = mp.armorDomains || ds.armorDomains || {};
  const bioDR = Math.max(0, toInt(ad.bioDR, 0));
  const cyberDR = Math.max(0, toInt(ad.cyberDR, 0));
  const metaDR = Math.max(0, toInt(ad.metaDR, 0));
  const wearableDR = Math.max(0, toInt(ad.wearableDR, 0));
  const domainSorted = [bioDR, cyberDR, metaDR, wearableDR].filter(v => v > 0).sort((a, b) => b - a);
  const computedStackedDR = domainSorted.length === 0
    ? 0
    : domainSorted[0] + domainSorted.slice(1).reduce((s, v) => s + Math.ceil(v / 5), 0);
  const effectiveStackedDR = Math.max(computedStackedDR, toInt(mp.effectiveArmorDR ?? ds.effectiveArmorRating ?? cd.armor_dr, 0));
  const forceFieldDR = Math.max(0, toInt(mp.forceFieldDR ?? cd.force_field_dr, 0));
  const forceFieldMP = Math.max(0, toInt(mp.forceFieldMaxMP ?? cd.force_field_mp, forceFieldDR * 5));

  // Skills & Specializations
  const attrScoreByCode = { STR, AGI, STA, INT, WIS, CHA };
  const skillSpecs = Array.isArray(cd.specializations) ? cd.specializations : [];
  const canonicalById = new Map();
  ALL_CANONICAL_SKILLS.forEach(s => canonicalById.set(s.id, s));

  const seenSkillIds = new Set();
  const skillEntries = [];

  Object.keys(cd).forEach(key => {
    if (!key.startsWith('skill-') || !key.endsWith('-rank')) return;
    const rawId = key.slice(6, -5);
    const rank = Math.min(20, Math.max(0, toInt(cd[key], 0)));
    if (rank <= 0) return;
    const resolved = resolveCanonicalSkillAlias(rawId);
    const canonId = resolved?.id || rawId;
    if (seenSkillIds.has(canonId)) return;
    seenSkillIds.add(canonId);
    const canonDef = canonicalById.get(canonId);
    const skillName = canonDef?.name || resolved?.name || rawId.replace(/^[a-z]+-/, '').replace(/-/g, ' ');
    const rawAttr = cd[`skill-${rawId}-base`] || cd[`skill-${rawId}-att`] || canonDef?.defaultAttr || 'attr-intellect';
    const govAttr = ATTR_TO_CODE[String(rawAttr).toLowerCase()] || 'INT';
    const skillMod = toInt(cd[`skill-${rawId}-mod`], 0) + (mods.skillMods?.[canonId] || 0);
    const totalMod = rank + (attrScoreByCode[govAttr] || 0) + skillMod;
    const specs = skillSpecs
      .filter(sp => sp && typeof sp === 'object' && (sp.baseSkillId === canonId || sp.baseSkillId === rawId))
      .map(sp => ({ name: String(sp.name || 'Specialization'), rank: Math.min(10, Math.max(1, toInt(sp.rank, 1))) }));

    skillEntries.push({
      skill_name: skillName,
      rank,
      governing_attribute: govAttr,
      specializations: specs,
      specialties: [],
      total_modifier: totalMod
    });
  });

  const occuSR = sumPoolSkills(cd.occuAllocations);
  const originSR = sumPoolSkills(cd.originAllocations);
  const factionSR = sumPoolSkills(cd.factionAllocations);
  const hasSociologicalBg = Boolean(cd['char-faction'] || cd['char-origin'] || cd['char-occu']) || (occuSR + originSR + factionSR) > 0;
  const speciesSR = sumPoolSkills(cd.speciesAllocations);
  const customizationSR = Math.max(0, skillEntries.reduce((s, e) => s + e.rank, 0) - (occuSR + originSR + factionSR + speciesSR));

  // Augmentations & EUFT
  const augLedger = calculateAugmentationV6Ledger(cd);
  const wsMax = personaMode === 'Operator' ? 60 : 80;
  const wealthScore = Math.min(wsMax, Math.max(0, toInt(ds.wealthScore ?? cd['wealth-score'] ?? cd.wealthScore, 0)));
  const liquidCredits = Math.max(0, toInt(ds.wealthLiquidCredits ?? cd.credits ?? cd['wealth-credits'], 0));

  const gearList = Array.isArray(cd.gear) ? cd.gear : [];
  const socketsUsed = gearList.reduce((sum, g) => sum + Math.max(0, Number(typeof g === 'object' ? (g?.sockets ?? g?.costs?.sockets ?? 1) : 1) || 0), 0);

  // CP Budget
  const rawDisadvRefund = Math.max(0, toInt(econ.disadvantageRefund, 0));
  const personalHindranceCpGained = Math.min(10, rawDisadvRefund);
  const tlDowngradeRefund = techLevel < 3 ? (3 - techLevel) * 10 : 0;
  const mlDowngradeRefund = metaLevel < 3 ? (3 - metaLevel) * 10 : 0;
  const choiceBankCpExempt = tlDowngradeRefund + mlDowngradeRefund;
  const speciesPackageCp = Math.max(0, toInt(econ.speciesCost, 0));
  const archetypeGuidanceCp = (cd['char-archetype'] && String(cd['char-archetype']).trim()) ? Math.max(0, toInt(econ.archetypeCost, 0)) : 0;
  const totalSpent = Math.max(0, toInt(econ.totalSpent, 0));
  const customizationCpSpent = Math.max(0, totalSpent - speciesPackageCp - archetypeGuidanceCp);

  // HI-FI Visuals (LAW-42 Rev. 2)
  const visuals = cd.media?.visuals || {};
  const visualMode = VISUAL_MODE_MAP[String(visuals.stylePreset || visuals.visual_mode || '').toLowerCase()] || 'HI-FI INK';
  const rawTemplate = String(visuals.form_template || 'MASTER').toUpperCase();
  const formTemplate = VALID_FORM_TEMPLATES.has(rawTemplate) ? rawTemplate : 'MASTER';

  const archetypeVal = cd['char-archetype'] && String(cd['char-archetype']).trim()
    ? String(cd['char-archetype']).trim()
    : null;

  const features = (Array.isArray(cd.features) ? cd.features : []).map(itemLabel).filter(Boolean);
  const traits = (Array.isArray(cd.traits) ? cd.traits : []).map(itemLabel).filter(Boolean);
  const hindrances = [
    ...(Array.isArray(cd.hindrances) ? cd.hindrances : []),
    ...(Array.isArray(cd.disadvantages) ? cd.disadvantages : [])
  ].map(itemLabel).filter(Boolean);

  return {
    $schema: OPERATOR_SCHEMA_URI,
    $id: OPERATOR_SCHEMA_ID,
    name: String(cd['char-name'] || cd.name || 'Unnamed Operator'),
    persona_mode: personaMode,
    power_tier: powerTier,
    cp_budget: {
      total_cp_budget: totalCP,
      species_package_cp: speciesPackageCp,
      archetype_guidance_cp: archetypeGuidanceCp,
      customization_cp_spent: customizationCpSpent,
      personal_hindrance_cp_gained: personalHindranceCpGained,
      choice_bank_cp_exempt: choiceBankCpExempt,
      species_disadvantage_cp_refund: Math.max(0, rawDisadvRefund - personalHindranceCpGained),
      award_points_earned: Math.max(0, toInt(cd.earned_ap, 0)),
      ap_debt: -Math.abs(toInt(cd.experience_debt, 0)),
      free_background_traits_count: (personaMode === 'Operator' && hasSociologicalBg) ? 6 : 0,
      net_cp_balanced: true
    },
    identity: {
      concept: String(cd['char-concept'] || ''),
      species: String(cd['char-species'] || cd.species || 'Human'),
      archetype: archetypeVal,
      faction: String(cd['char-faction'] || ''),
      origin: String(cd['char-origin'] || ''),
      secondary_origin: cd['char-secondary-origin'] ? String(cd['char-secondary-origin']) : null,
      occupation: String(cd['char-occu'] || ''),
      tech_level: techLevel,
      meta_level: metaLevel,
      mbti_profile: String(cd.personalityType || ''),
      biometrics: {
        age: String(cd['char-age'] || ''),
        gender: String(cd['char-gender'] || ''),
        height_dual: formatDualHeight(cd['char-height'] || ''),
        weight_dual: formatDualWeight(cd['char-weight'] || ''),
        movement_walk_dual: String(cd.movement_walk_dual || '30 ft / 9 m per round'),
        personality_motive: String(cd['char-motive'] || ''),
        description_style: String(cd['char-style'] || cd.appearance || '')
      }
    },
    attributes: { STR, AGI, STA, INT, WIS, CHA },
    saves: {
      might: buildSavePair(mightBonus),
      reflex: buildSavePair(reflexBonus),
      fortitude: buildSavePair(fortitudeBonus),
      reason: buildSavePair(reasonBonus),
      willpower: buildSavePair(willpowerBonus),
      etiquette: buildSavePair(etiquetteBonus),
      synthetic_mental_save_advantage: isSynthetic
    },
    pools: {
      chassis_biology: chassisBiology,
      synthetic_foundation_29cp: isSynthetic && speciesPackageCp >= 29,
      vitality_max: vitalityMax,
      health_max: healthMax,
      structure_max: structureMax,
      cp_spent_on_pools: cpSpentOnPools,
      stability_points_max: stabilityMax,
      karma_max: karmaMax,
      essence_max: essenceMax
    },
    mitigation_profile: {
      aura_resistance_dr: Math.max(0, toInt(mp.auraDR ?? cd.aura_dr, 0)),
      force_field_dr: forceFieldDR,
      force_field_mp: forceFieldMP,
      barrier_protection_dr: Math.max(0, toInt(mp.barrierDR ?? cd.barrier_dr, 0)),
      armor_domains: {
        biological_dr: bioDR,
        cybernetic_dr: cyberDR,
        metaphysical_dr: metaDR,
        wearable_dr: wearableDR
      },
      effective_stacked_armor_dr: effectiveStackedDR,
      corpus_dr: Math.max(0, toInt(mp.corpusDR ?? cd.corpus_dr, 0)),
      base_toughness_from_sta: Math.max(0, STA),
      metaphysical_toughness_from_wis: isNonCorporeal ? Math.max(0, WIS) : 0
    },
    skills: {
      background_sr_allocated: (personaMode === 'Operator' && hasSociologicalBg) ? 60 : 0,
      species_sr_allocated: speciesSR,
      customization_sr_allocated: customizationSR,
      entries: skillEntries
    },
    features,
    traits,
    hindrances,
    equipment_udu: {
      wealth_score: wealthScore,
      liquid_credits: liquidCredits,
      augmentations_nodes_used: Math.min(200, Math.max(0, augLedger.totalNodes)),
      sockets_used: socketsUsed,
      sockets_max: Math.max(10, Math.ceil(socketsUsed))
    },
    hi_fi_visuals: {
      content_prompt: String(visuals.descriptivePrompt || cd['char-concept'] || ''),
      guidance_prompt: String(cd['char-style'] || cd.appearance || ''),
      atmosphere: String(visuals.atmosphere || ''),
      visual_mode: visualMode,
      form_template: formTemplate
    }
  };
}

/**
 * Hydrates a canonical `operatorCharacter.schema.json` document back into
 * Persona Folio `characterData` format.
 */
export function importOperatorSchemaToFolio(schemaDoc = {}) {
  if (!schemaDoc || typeof schemaDoc !== 'object') return null;

  const id = schemaDoc.identity || {};
  const bio = id.biometrics || {};
  const attrs = schemaDoc.attributes || {};
  const saves = schemaDoc.saves || {};
  const pools = schemaDoc.pools || {};
  const budget = schemaDoc.cp_budget || {};
  const mit = schemaDoc.mitigation_profile || {};
  const equip = schemaDoc.equipment_udu || {};
  const visuals = schemaDoc.hi_fi_visuals || {};

  const isSynth = pools.chassis_biology === 'Synthetic/Construct' || pools.chassis_biology === 'Full-Body Conversion (FBC)';

  const folio = {
    'char-name': String(schemaDoc.name || 'Imported Operator'),
    'char-concept': String(id.concept || ''),
    'char-species': String(id.species || 'Human'),
    'char-archetype': id.archetype ? String(id.archetype) : '',
    'char-faction': String(id.faction || ''),
    'char-origin': String(id.origin || ''),
    'char-secondary-origin': id.secondary_origin ? String(id.secondary_origin) : '',
    'char-occu': String(id.occupation || ''),
    'char-age': String(bio.age || ''),
    'char-gender': String(bio.gender || ''),
    'char-height': String(bio.height_dual || ''),
    'char-weight': String(bio.weight_dual || ''),
    'char-motive': String(bio.personality_motive || ''),
    'char-style': String(bio.description_style || ''),
    movement_walk_dual: String(bio.movement_walk_dual || '30 ft / 9 m per round'),
    personalityType: String(id.mbti_profile || ''),
    persona_mode: schemaDoc.persona_mode === 'Modular_NPC' ? 'Modular_NPC' : 'Operator',
    power_tier: String(schemaDoc.power_tier || ''),
    'starting-cp': Math.max(0, toInt(budget.total_cp_budget, 150)),
    earned_ap: Math.max(0, toInt(budget.award_points_earned, 0)),
    experience_debt: Math.abs(toInt(budget.ap_debt, 0)),
    'tech-level': Math.min(6, Math.max(0, toInt(id.tech_level, 3))),
    'base-tech-level': Math.min(6, Math.max(0, toInt(id.tech_level, 3))),
    'meta-level': Math.min(6, Math.max(0, toInt(id.meta_level, 3))),
    'magic-level': Math.min(6, Math.max(0, toInt(id.meta_level, 3))),
    'base-meta-level': Math.min(6, Math.max(0, toInt(id.meta_level, 3))),
    'attr-strength': toInt(attrs.STR, 0),
    'attr-agility': toInt(attrs.AGI, 0),
    'attr-stamina': toInt(attrs.STA, 0),
    'attr-intellect': toInt(attrs.INT, 0),
    'attr-wisdom': toInt(attrs.WIS, 0),
    'attr-charisma': toInt(attrs.CHA, 0),
    'attr-might': toInt(saves.might?.active_bonus, 2 + toInt(attrs.STR, 0) * 2),
    'attr-reflex': toInt(saves.reflex?.active_bonus, 2 + toInt(attrs.AGI, 0) * 2),
    'attr-fortitude': toInt(saves.fortitude?.active_bonus, 2 + toInt(attrs.STA, 0) * 2),
    'attr-logic': toInt(saves.reason?.active_bonus, 2 + toInt(attrs.INT, 0) * 2),
    'attr-reason': toInt(saves.reason?.active_bonus, 2 + toInt(attrs.INT, 0) * 2),
    'attr-will': toInt(saves.willpower?.active_bonus, 2 + toInt(attrs.WIS, 0) * 2),
    'attr-willpower': toInt(saves.willpower?.active_bonus, 2 + toInt(attrs.WIS, 0) * 2),
    'attr-etiquette': toInt(saves.etiquette?.active_bonus, 2 + toInt(attrs.CHA, 0) * 2),
    health: isSynth ? 0 : Math.max(0, toInt(pools.health_max, 30)),
    vitality: isSynth ? 0 : Math.max(0, toInt(pools.vitality_max, 30)),
    structure: isSynth ? Math.max(0, toInt(pools.structure_max, 60)) : 60,
    current_health: isSynth ? 0 : Math.max(0, toInt(pools.health_max, 30)),
    current_vitality: isSynth ? 0 : Math.max(0, toInt(pools.vitality_max, 30)),
    current_structure: isSynth ? Math.max(0, toInt(pools.structure_max, 60)) : 60,
    karma: Math.max(0, toInt(pools.karma_max, 3)),
    max_essence: Math.max(0, toInt(pools.essence_max, 0)),
    stability_points: Math.max(1, toInt(pools.stability_points_max, Math.max(1, toInt(attrs.STA, 0) + 5))),
    aura_dr: Math.max(0, toInt(mit.aura_resistance_dr, 0)),
    force_field_dr: Math.max(0, toInt(mit.force_field_dr, 0)),
    force_field_mp: Math.max(0, toInt(mit.force_field_mp, toInt(mit.force_field_dr, 0) * 5)),
    barrier_dr: Math.max(0, toInt(mit.barrier_protection_dr, 0)),
    corpus_dr: Math.max(0, toInt(mit.corpus_dr, 0)),
    armor_dr: Math.max(0, toInt(mit.effective_stacked_armor_dr, 0)),
    'wealth-score': Math.max(0, toInt(equip.wealth_score, 0)),
    credits: Math.max(0, toInt(equip.liquid_credits, 0)),
    features: (Array.isArray(schemaDoc.features) ? schemaDoc.features : []).map(n => (typeof n === 'string' ? { name: n } : n)),
    traits: (Array.isArray(schemaDoc.traits) ? schemaDoc.traits : []).map(n => (typeof n === 'string' ? { name: n } : n)),
    disadvantages: (Array.isArray(schemaDoc.hindrances) ? schemaDoc.hindrances : []).map(n => (typeof n === 'string' ? { name: n } : n)),
    specializations: [],
    media: {
      visuals: {
        descriptivePrompt: String(visuals.content_prompt || ''),
        atmosphere: String(visuals.atmosphere || ''),
        stylePreset: visuals.visual_mode === 'HI-FI SKETCH'
          ? 'hifi_sketch'
          : visuals.visual_mode === 'HI-FI CHROMA'
          ? 'hifi_chroma'
          : 'hifi_ink',
        form_template: VALID_FORM_TEMPLATES.has(String(visuals.form_template || '').toUpperCase())
          ? String(visuals.form_template).toUpperCase()
          : 'MASTER'
      }
    }
  };

  // Restore skills & specializations
  const skillEntries = Array.isArray(schemaDoc.skills?.entries) ? schemaDoc.skills.entries : [];
  skillEntries.forEach(entry => {
    if (!entry || !entry.skill_name) return;
    const resolved = resolveCanonicalSkillAlias(entry.skill_name);
    const slug = String(entry.skill_name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const skillId = resolved?.id || slug;
    folio[`skill-${skillId}-rank`] = Math.min(20, Math.max(0, toInt(entry.rank, 0)));
    const attrKey = CODE_TO_ATTR[String(entry.governing_attribute || '').toUpperCase()];
    if (attrKey) {
      folio[`skill-${skillId}-base`] = attrKey;
    }
    if (Array.isArray(entry.specializations)) {
      entry.specializations.forEach(sp => {
        if (!sp || !sp.name) return;
        folio.specializations.push({
          id: `spec_${skillId}_${String(sp.name).toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
          name: String(sp.name),
          baseSkillId: skillId,
          rank: Math.min(10, Math.max(1, toInt(sp.rank, 1)))
        });
      });
    }
  });

  return folio;
}
