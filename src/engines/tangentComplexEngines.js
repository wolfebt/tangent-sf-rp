// ═══════════════════════════════════════════════════════════
// TANGENT SF RP — PHASE 3 COMPLEX ENTITY CALCULATION ENGINES
// Pure calculation helpers for Augmentations, Mecha, & Architecture
// ═══════════════════════════════════════════════════════════

import {
  AUGMENTATION_STAGES,
  ANATOMICAL_BODY_SLOTS,
  AUGMENTATION_CATEGORIES,
  FBC_PACKAGES,
  STIGMA_LEVELS_DETAILED,
  MECHA_SIZES,
  MECHA_FRAMES,
  MECHA_PROPULSION,
  MECHA_ARMOR_TYPES,
  MECHA_MODULES,
  MECHA_COMPONENTS,
  MECHA_WEAPONS,
  VFT_MODES,
  ARCHITECTURE_FOOTPRINTS,
  HEIGHT_CLASSES,
  ARCHITECTURE_FRAME_TYPES,
  ARCHITECTURE_MATERIALS,
  ENVIRONMENTAL_MODIFIERS,
  ARCHITECTURE_HARDPOINTS_ARMOR,
  ARCHITECTURE_HARDPOINTS_WEAPONS,
  ARCHITECTURE_HARDPOINTS_SENSORS,
  ARCHITECTURE_FACILITIES,
  ARCHITECTURE_CORE_INTERNALS,
  ARCHITECTURE_PROPULSION,
  FACTION_ARCHITECTURAL_PARADIGMS,
  ARCHITECTURAL_CULTURAL_SKINS,
  ARCHITECTURAL_VFT_MODES,
  MECHA_GARAGING_RULES,
  MANUFACTURER_SKINS,
  TOOL_TIERS,
  MOVEMENT_MODES_AND_PACES,
  MOVEMENT_FATIGUE_SYSTEM,
  FLYING_COMBAT_RULES,
  SPECIALIZED_MODULE_CATALOG
} from './tangentConstants.js';

import {
  calculateCreditValue,
  calculateMaterialCost,
  calculateAllCraftingTiers,
  getComplexityTier
} from './tangentEconEngine.js';

// ═══════════════════════════════════════════════════════════
// 1. AUGMENTATIONS FORGE ENGINE (PLAN 20)
// ═══════════════════════════════════════════════════════════

/**
 * Calculates the comprehensive Crafting/Surgical DC for an augmentation.
 * 
 * @param {object} params
 * @param {number} [params.baseDC] - Base starting DC
 * @param {string} [params.category] - Category ID
 * @param {string} [params.location] - Anatomical slot ID
 * @param {number} [params.tl] - Tech Level (0-5)
 * @param {number} [params.ml] - Meta Level (0-5)
 * @param {string} [params.skin] - Manufacturer cultural skin
 * @param {boolean} [params.isFBC] - Full Body Conversion flag
 * @param {string} [params.fbcPackage] - FBC package tier
 * @param {boolean} [params.isPseudo] - Pseudo-cybernetics wearable flag
 * @param {Array<object|string>} [params.subMods] - Sub-modifications or upgrades
 * @returns {number} Final Crafting/Surgical DC
 */
export function calculateAugmentationDC({
  baseCR,
  baseDC,
  category = 'body_mod',
  location = 'Torso',
  tl = 3,
  ml = 0,
  skin,
  isFBC = false,
  fbcPackage = 'Civilian',
  isPseudo = false,
  hasAetheriteWiring = false,
  subMods = []
} = {}) {
  const resolvedBase = baseCR !== undefined && baseCR !== null ? baseCR : baseDC;
  let dc = 15;

  if (isFBC && FBC_PACKAGES[fbcPackage]) {
    dc = FBC_PACKAGES[fbcPackage].baseCR ?? FBC_PACKAGES[fbcPackage].baseDC;
  } else if (resolvedBase !== undefined && resolvedBase !== null && !isNaN(resolvedBase)) {
    dc = Number(resolvedBase);
  } else if (AUGMENTATION_CATEGORIES[category]) {
    if (category === 'fashionware') dc = 10;
    else if (category === 'synth_limb') dc = 20;
    else if (category === 'hand_foot' || category === 'limb_upgrade') dc = 15;
    else if (category === 'exotic_limb') dc = 25;
    else if (category === 'body_mod' || category === 'sensory' || category === 'brain') dc = 20;
    else if (category === 'tl4_bioware' || category === 'Bioware') dc = 25;
    else if (category === 'tl5_nanotech') dc = 30;
    else if (category === 'meta_aug' || category === 'Metaphysical') dc = 20 + Number(ml || 0) * 2;
    else dc = 15;
  }

  // Aetherite Neural Wiring (+5 CR)
  if (hasAetheriteWiring) {
    dc += 5;
  }

  // Sub-modifications
  if (Array.isArray(subMods)) {
    for (const mod of subMods) {
      if (typeof mod === 'object' && (mod.crMod !== undefined || mod.dcMod !== undefined)) {
        dc += Number(mod.crMod ?? mod.dcMod);
      }
    }
  }

  // Manufacturer Skin DC modifier
  if (skin && MANUFACTURER_SKINS[skin]) {
    dc += MANUFACTURER_SKINS[skin].dcMod;
  }

  return Math.max(0, Math.round(dc));
}

export const calculateAugmentationCR = calculateAugmentationDC;

/**
 * Calculates node displacement and checks body slot capacity.
 */
export function calculateAugmentationNodes({
  location = 'Torso',
  category = 'body_mod',
  nodeCost = null,
  isPseudo = false,
  isFBC = false
} = {}) {
  const slotDef = ANATOMICAL_BODY_SLOTS[location] || ANATOMICAL_BODY_SLOTS.Torso;
  let maxCapacity = slotDef.maxNodes;

  if (isPseudo) {
    // Pseudo-cybernetics provides half node capacity
    if (location === 'Head') maxCapacity = 5;
    else if (location === 'Torso') maxCapacity = 25;
    else if (location === 'LeftArm' || location === 'RightArm') maxCapacity = 8;
    else if (location === 'LeftLeg' || location === 'RightLeg') maxCapacity = 10;
    else maxCapacity = 100;
  } else if (isFBC) {
    maxCapacity = 200;
  }

  let nodesConsumed = 0;
  if (isFBC) {
    nodesConsumed = 200;
  } else if (nodeCost !== null && nodeCost !== undefined && !isNaN(nodeCost)) {
    nodesConsumed = Number(nodeCost);
  } else if (AUGMENTATION_CATEGORIES[category]) {
    nodesConsumed = AUGMENTATION_CATEGORIES[category].defaultNodes;
  }

  const isOverBudget = nodesConsumed > maxCapacity;
  const remainingNodes = maxCapacity - nodesConsumed;

  return {
    location,
    maxCapacity,
    nodesConsumed,
    remainingNodes,
    isOverBudget,
    isHardened: !!slotDef.isHardened
  };
}

/**
 * Calculates Character Points (CP) / Build Points (BP) biological tolerance cost.
 */
export function calculateAugmentationBP({
  category = 'body_mod',
  customCP = null,
  customBP = null,
  tl = 3,
  isFBC = false,
  fbcPackage = 'Civilian',
  isHighTierActiveTl5 = false
} = {}) {
  if (isFBC && FBC_PACKAGES[fbcPackage]) {
    return FBC_PACKAGES[fbcPackage].cpCost ?? FBC_PACKAGES[fbcPackage].bpCost;
  }

  const userCost = customCP !== null && customCP !== undefined ? customCP : customBP;
  if (userCost !== null && userCost !== undefined && !isNaN(userCost)) {
    const raw = Number(userCost);
    return isHighTierActiveTl5 ? Math.max(2, raw) : raw;
  }

  if (category === 'fashionware' || category === 'pseudo' || category === 'synth_limb') {
    return 0;
  }

  if (category === 'hand_foot' || category === 'limb_upgrade') {
    return isHighTierActiveTl5 ? 2 : 1;
  }

  if (category === 'tl5_nanotech') {
    return isHighTierActiveTl5 ? 2 : 1; // LAW-60: 2 CP floor on high-tier active/stealth/gravity/dimensional TL 5 implants
  }

  const fallback = AUGMENTATION_CATEGORIES[category]?.defaultCP ?? AUGMENTATION_CATEGORIES[category]?.defaultBP ?? 2;
  return isHighTierActiveTl5 ? Math.max(2, fallback) : fallback;
}

export const calculateAugmentationCP = calculateAugmentationBP;

/**
 * Calculates Structure Points (SP) for the augmented limb/body.
 */
export function calculateAugmentationSP({
  location = 'Torso',
  nodes = 10,
  isHardened = null,
  isFBC = false,
  fbcPackage = 'Civilian'
} = {}) {
  if (isFBC && FBC_PACKAGES[fbcPackage]) {
    return FBC_PACKAGES[fbcPackage].totalSP;
  }

  const slotDef = ANATOMICAL_BODY_SLOTS[location] || ANATOMICAL_BODY_SLOTS.Torso;
  const hardened = isHardened !== null && isHardened !== undefined ? !!isHardened : !!slotDef.isHardened;
  const nodeCount = Number(nodes || 0);

  // 1 SP per Node; Cranium and Torso get x2 Hardening
  return hardened ? nodeCount * 2 : nodeCount;
}

/**
 * Calculates social Stigma Level from total installed mods.
 */
export function calculateStigmaLevel(modCount = 0, isFBC = false) {
  if (isFBC) {
    return STIGMA_LEVELS_DETAILED.Severe;
  }

  const count = Number(modCount || 0);
  if (count <= 0) return STIGMA_LEVELS_DETAILED.None;
  if (count <= 3) return STIGMA_LEVELS_DETAILED.Minor;
  if (count <= 6) return STIGMA_LEVELS_DETAILED.Moderate;
  return STIGMA_LEVELS_DETAILED.Severe;
}

/**
 * Computes full persistent metadata for Augmentations on save.
 */
export function computeAugmentationStats(formData = {}) {
  const isFBC = !!(formData.is_fbc || formData.isFBC || formData.category === 'fbc');
  const fbcPackage = formData.fbc_package || formData.fbcPackage || 'Civilian';
  const isPseudo = !!(formData.is_pseudo || formData.isPseudo || formData.category === 'pseudo');
  const tl = Number(formData.tech_level ?? formData.tl ?? 3);
  const skin = formData.skin || formData.faction_skin;
  const hasAetheriteWiring = !!(
    formData.has_aetherite_wiring ||
    formData.hasAetheriteWiring ||
    (Array.isArray(formData.sub_mods) &&
      formData.sub_mods.some(m => {
        const id = typeof m === 'string' ? m : m?.id;
        return id === 'meta_aetherite_wiring' || id === 'aetherite_wiring';
      }))
  );

  const finalDC = calculateAugmentationDC({
    baseDC: formData.base_cr ?? formData.craft_cr ?? formData.base_dc ?? formData.craft_dc ?? formData.baseDC,
    category: formData.category || 'body_mod',
    location: formData.location || 'Torso',
    tl,
    ml: formData.meta_level ?? formData.ml ?? 0,
    skin,
    isFBC,
    fbcPackage,
    isPseudo,
    hasAetheriteWiring,
    subMods: formData.sub_mods || []
  });

  const nodeStats = calculateAugmentationNodes({
    location: formData.location || 'Torso',
    category: formData.category || 'body_mod',
    nodeCost: formData.nodes_consumed ?? formData.nodeCost ?? formData.nodes,
    isPseudo,
    isFBC
  });

  const bpCost = calculateAugmentationBP({
    category: formData.category || 'body_mod',
    customCP: formData.cp_cost ?? formData.cp,
    customBP: formData.bp_cost ?? formData.bp,
    tl,
    isFBC,
    fbcPackage
  });

  const sp = calculateAugmentationSP({
    location: formData.location || 'Torso',
    nodes: nodeStats.nodesConsumed,
    isHardened: formData.is_hardened ?? formData.isHardened ?? nodeStats.isHardened,
    isFBC,
    fbcPackage
  });

  // Compute inorganicNodes (excluding Bioware / Metaphysical) and canonical Resonance Penalty
  const isBioOrMetaCategory = (cat) => {
    const c = String(cat || '').toLowerCase();
    return c === 'tl4_bioware' || c === 'bioware' || c === 'meta_aug' || c === 'metaphysical' || c.includes('bioware') || c.includes('metaphysical');
  };

  let inorganicNodes = 0;
  if (formData.inorganic_nodes !== undefined || formData.inorganicNodes !== undefined) {
    inorganicNodes = Math.max(0, Number(formData.inorganic_nodes ?? formData.inorganicNodes) || 0);
  } else if (Array.isArray(formData.augmentations) || Array.isArray(formData.installed_mods) || Array.isArray(formData.installedImplants) || Array.isArray(formData.installed_implants)) {
    const list = formData.augmentations || formData.installed_mods || formData.installedImplants || formData.installed_implants;
    inorganicNodes = list.reduce((sum, item) => {
      if (!item || typeof item !== 'object') return sum;
      if (isBioOrMetaCategory(item.category || item.type)) return sum;
      return sum + (Number(item.nodes ?? item.nodes_consumed ?? item.nodeCost ?? 0) || 0);
    }, 0);
  } else {
    inorganicNodes = isBioOrMetaCategory(formData.category) ? 0 : nodeStats.nodesConsumed;
  }

  const rawResonancePenalty = (tl >= 5 || skin === 'Mekan')
    ? 0
    : -Math.floor(inorganicNodes / (hasAetheriteWiring ? 40 : 20));
  const resonancePenalty = rawResonancePenalty === 0 ? 0 : rawResonancePenalty;

  const creditValue = isFBC && FBC_PACKAGES[fbcPackage] ? FBC_PACKAGES[fbcPackage].credits : calculateCreditValue(finalDC, formData.micro_mods ?? formData.microMods ?? 0);
  const materialCost = calculateMaterialCost(creditValue);
  const stigma = calculateStigmaLevel(formData.installed_mods_count ?? formData.modCount ?? 1, isFBC);

  return {
    final_cr: finalDC,
    final_dc: finalDC,
    craft_cr: finalDC,
    craft_dc: finalDC,
    credit_value: creditValue,
    material_cost: materialCost,
    ws_threshold: finalDC,
    complexity_tier: getComplexityTier(finalDC),
    crafting_days: calculateAllCraftingTiers(creditValue),
    node_stats: nodeStats,
    inorganic_nodes: inorganicNodes,
    inorganicNodes,
    resonance_penalty: resonancePenalty,
    resonancePenalty,
    has_aetherite_wiring: hasAetheriteWiring,
    hasAetheriteWiring,
    cp_cost: bpCost,
    bp_cost: bpCost,
    sp_total: sp,
    stigma_level: stigma.level,
    stigma_penalty: stigma.penalty,
    stigma_description: stigma.description,
    udu_displacement: {
      tier: 'Node',
      count: nodeStats.nodesConsumed
    },
    computed_at: new Date().toISOString()
  };
}

export const calculateAugmentationStats = computeAugmentationStats;

// ═══════════════════════════════════════════════════════════
// AUGMENTATION STAGES & BODY CHART CAPACITY ENGINES
// ═══════════════════════════════════════════════════════════

/**
 * Canonical Augmentation Stage labels
 */
export const AUGMENTATION_STAGE_LABELS = {
  NEGLIGIBLE: 'Negligible',
  STANDARD: 'Standard',
  HEAVY: 'Heavy',
  EXTREME: 'Extreme'
};

const STAGE_TIER_MAP = {
  negligible: 0,
  standard: 1,
  augmented: 1,
  heavy: 2,
  extreme: 3
};

export const CANONICAL_NEGLIGIBLE_AUGMENTATIONS = new Set([
  'battle-gauntlet',
  'behavioral-inhibitor',
  'biomonitor',
  'chemskins',
  'contraceptive-implant',
  'control-chips',
  'cyber-vox',
  'deadman-s-switch',
  'diagnostic-scanner',
  'digitigrade-leg',
  'endocrine-tuner',
  'foot',
  'forearm',
  'full-arm-assembly',
  'full-leg-assembly',
  'hand',
  'holo-tattoos',
  'id-chip',
  'insectoid-limb',
  'light-tattoo',
  'lower-leg',
  'magnetic-piercings',
  'nano-groomers',
  'nu-tek-tvskin',
  'servo-arm',
  'shift-tacts',
  'skinwatch',
  'smart-goggles',
  'subdermal-pocket',
  'synth-organ',
  'synth-tentacle',
  'synth-wing',
  'tech-hair',
  'turn-on-nails',
  'upper-arm',
  'upper-leg-thigh'
]);

/**
 * Extracts and normalizes the required Stage for an augmentation.
 * Canonical outputs: 'Negligible' | 'Standard' | 'Heavy' | 'Extreme'
 *
 * @param {object|string} aug - Augmentation object or stage string
 * @returns {string} Normalized Stage string
 */
export function getAugmentationStage(aug) {
  if (!aug) return 'Standard';
  if (typeof aug === 'string') {
    const s = aug.trim().toLowerCase();
    if (s.includes('extreme')) return 'Extreme';
    if (s.includes('heavy')) return 'Heavy';
    if (s.includes('negligible')) return 'Negligible';
    if (s.includes('standard') || s.includes('augmented')) return 'Standard';
    return 'Standard';
  }

  const augId = String(aug.id || '').toLowerCase();
  const cat = String(aug.category || '').toLowerCase();
  const augType = String(aug.augmentation_type || aug.type || '').toLowerCase();
  const name = String(aug.name || aug.title || '').toLowerCase();

  // 1. First priority: Check explicit Negligible stage or canonical Negligible items
  const rawStage = String(aug.stage || aug.augmentation_stage || aug.stage_level || '').trim().toLowerCase();
  if (rawStage === 'negligible' || rawStage.includes('negligible')) {
    return 'Negligible';
  }
  if (rawStage === 'extreme' || rawStage.includes('extreme')) {
    return 'Extreme';
  }
  if (rawStage === 'heavy' || rawStage.includes('heavy')) {
    return 'Heavy';
  }

  // 2. Canonical negligible items / fashionware / pseudo detection (overrides legacy default "Standard" values)
  if (
    CANONICAL_NEGLIGIBLE_AUGMENTATIONS.has(augId) ||
    aug.isPseudo ||
    cat === 'pseudo' ||
    cat === 'fashionware' ||
    augType === 'fashionware' ||
    name === 'id chip' ||
    name === 'skinwatch' ||
    name === 'biomonitor' ||
    name === 'chemskins' ||
    name === 'contraceptive implant' ||
    name === 'cyber-vox' ||
    name === "deadman's switch" ||
    name === 'diagnostic scanner' ||
    name === 'holo-tattoos' ||
    name === 'light tattoo' ||
    name === 'magnetic piercings' ||
    name === 'nano groomers' ||
    name === 'nu-tek tvskin' ||
    name === 'shift-tacts' ||
    name === 'subdermal pocket' ||
    name === 'tech-hair' ||
    name === 'turn-on nails'
  ) {
    return 'Negligible';
  }

  // 3. Check explicit standard stage if present
  if (rawStage === 'standard' || rawStage.includes('standard') || rawStage === 'augmented' || rawStage.includes('augmented')) {
    return 'Standard';
  }

  // 4. Heavy / Extreme flags & patterns
  if (aug.isFBC || cat === 'fbc') {
    return 'Heavy';
  }

  if (name.includes('matter recon') || name.includes('phase shift') || name.includes('digitized cons') || name.includes('temporal stutter') || name.includes('trans-cerebral') || name.includes('body conversion')) {
    return 'Extreme';
  }

  if (name.includes('prosthetic skull') || name.includes('prosthetic torso') || name.includes('tool hand') || name.includes('weapon hand') || name.includes('grappler hand') || name.includes('forearm shield') || name.includes('forearm weapon') || name.includes('quick-change') || name.includes('reinforced frame') || name.includes('telescoping') || name.includes('micro-missile') || name.includes('jump boost') || name.includes('extra shoulders') || name.includes('fortified skeleton') || name.includes('reinforced chassis') || name.includes('skull plating') || name.includes('polymatter')) {
    return 'Heavy';
  }

  if (cat === 'synth_limb') {
    // Non-skull, non-torso synth limbs are Negligible in Matrix 99
    if (name.includes('hand') || name.includes('forearm') || name.includes('upper arm') || name.includes('full arm') || name.includes('foot') || name.includes('lower leg') || name.includes('upper leg') || name.includes('full leg') || name.includes('synth organ') || name.includes('synth tentacle') || name.includes('digitigrade') || name.includes('insectoid') || name.includes('synth wing')) {
      return 'Negligible';
    }
  }

  return 'Standard';
}

/**
 * Checks whether a character satisfies the stage prerequisite for a given augmentation.
 *
 * Requirements:
 * - Negligible: No feature requirement. (Always compatible)
 * - Standard: Requires 'Augmented' feature (special-augmented)
 * - Heavy: Requires 'Heavy Augmentations' feature (special-heavy-augmentations)
 * - Extreme: Requires 'Extreme Augmentations' feature (special-extreme-augmentations)
 *
 * @param {object} characterData - Character record
 * @param {object|string} augmentation - Augmentation object or stage string
 * @returns {object} Detailed compatibility report
 */
export function checkAugmentationStageCompatibility(characterData, augmentation) {
  const requiredStage = getAugmentationStage(augmentation);
  const stageInfo = determineAugmentationStage(characterData);

  const reqTier = STAGE_TIER_MAP[requiredStage.toLowerCase()] ?? 1;
  const charTier = STAGE_TIER_MAP[stageInfo.stageId.toLowerCase()] ?? 0;

  const isCompatible = charTier >= reqTier;

  let requiredFeatureName = null;
  let requiredFeatureId = null;

  if (reqTier === 1) {
    requiredFeatureName = 'Augmented';
    requiredFeatureId = 'special-augmented';
  } else if (reqTier === 2) {
    requiredFeatureName = 'Heavy Augmentations';
    requiredFeatureId = 'special-heavy-augmentations';
  } else if (reqTier === 3) {
    requiredFeatureName = 'Extreme Augmentations';
    requiredFeatureId = 'special-extreme-augmentations';
  }

  const warning = !isCompatible
    ? `Requires "${requiredFeatureName}" feature (Stage: ${requiredStage}). Current operator stage is ${stageInfo.stage.name}.`
    : null;

  return {
    isCompatible,
    requiredStage,
    requiredTier: reqTier,
    characterStageId: stageInfo.stageId,
    characterStageName: stageInfo.stage.name,
    characterTier: charTier,
    requiredFeatureName,
    requiredFeatureId,
    warning,
    stageInfo
  };
}

/**
 * Extracts normalized node consumption for an augmentation.
 */
export function getAugmentationNodes(aug) {
  if (!aug) return 1;
  if (typeof aug !== 'object') return 1;
  if (aug.costs?.nodes !== undefined && !isNaN(aug.costs.nodes) && Number(aug.costs.nodes) > 0) {
    return Number(aug.costs.nodes);
  }
  if (aug.nodes !== undefined && !isNaN(aug.nodes) && Number(aug.nodes) > 0) {
    return Number(aug.nodes);
  }
  if (aug.node_cost !== undefined && !isNaN(aug.node_cost) && Number(aug.node_cost) > 0) {
    return Number(aug.node_cost);
  }
  if (aug.nodeCost !== undefined && !isNaN(aug.nodeCost) && Number(aug.nodeCost) > 0) {
    return Number(aug.nodeCost);
  }
  if (typeof aug.body === 'string') {
    const match = aug.body.match(/Nodes:\s*(\d+)/i);
    if (match) return parseInt(match[1], 10);
  }
  if (typeof aug.description === 'string') {
    const match = aug.description.match(/(\d+)\s*Nodes?/i);
    if (match) return parseInt(match[1], 10);
  }
  return 1;
}

/**
 * Extracts Character Points (CP) / Build Points (BP) cost for an augmentation.
 */
export function getAugmentationBP(aug) {
  if (!aug) return 1;
  if (typeof aug !== 'object') return 1;
  if (aug.costs?.cp !== undefined && !isNaN(aug.costs.cp) && Number(aug.costs.cp) >= 0) {
    return Number(aug.costs.cp);
  }
  if (aug.cp !== undefined && !isNaN(aug.cp) && Number(aug.cp) >= 0) {
    return Number(aug.cp);
  }
  if (aug.cp_cost !== undefined && !isNaN(aug.cp_cost) && Number(aug.cp_cost) >= 0) {
    return Number(aug.cp_cost);
  }
  if (aug.cpCost !== undefined && !isNaN(aug.cpCost) && Number(aug.cpCost) >= 0) {
    return Number(aug.cpCost);
  }
  if (aug.costs?.bp !== undefined && !isNaN(aug.costs.bp) && Number(aug.costs.bp) >= 0) {
    return Number(aug.costs.bp);
  }
  if (aug.bp !== undefined && !isNaN(aug.bp) && Number(aug.bp) >= 0) {
    return Number(aug.bp);
  }
  if (aug.bp_cost !== undefined && !isNaN(aug.bp_cost) && Number(aug.bp_cost) >= 0) {
    return Number(aug.bp_cost);
  }
  if (aug.bpCost !== undefined && !isNaN(aug.bpCost) && Number(aug.bpCost) >= 0) {
    return Number(aug.bpCost);
  }
  if (typeof aug.body === 'string') {
    const cpMatch = aug.body.match(/CP:\s*(\d+)/i);
    if (cpMatch) return parseInt(cpMatch[1], 10);
    const match = aug.body.match(/BP:\s*(\d+)/i);
    if (match) return parseInt(match[1], 10);
  }
  return 1;
}

export const getAugmentationCP = getAugmentationBP;

/**
 * Normalizes an augmentation's location to one of the canonical body slots.
 * Options: 'Head', 'Torso', 'LeftArm', 'RightArm', 'LeftLeg', 'RightLeg'.
 */
export function getAugmentationLocation(aug) {
  if (!aug || typeof aug !== 'object') return 'Torso';
  let raw = aug.location || aug.body_location || aug.slot || '';
  if (Array.isArray(raw)) raw = raw[0] || '';
  const loc = String(raw).trim().toLowerCase().replace(/[-_]/g, ' ');

  if (loc.includes('head') || loc.includes('cran') || loc.includes('eye') || loc.includes('opt') || loc.includes('neural') || loc.includes('brain') || loc.includes('sensory')) {
    return 'Head';
  }
  if (loc.includes('left arm') || loc.includes('leftarm') || loc.includes('left hand') || loc.includes('left wrist') || loc.includes('l arm')) {
    return 'LeftArm';
  }
  if (loc.includes('right arm') || loc.includes('rightarm') || loc.includes('right hand') || loc.includes('right wrist') || loc.includes('r arm')) {
    return 'RightArm';
  }
  if (loc.includes('arm') || loc.includes('hand') || loc.includes('wrist') || loc.includes('bionic arm')) {
    return 'LeftArm';
  }
  if (loc.includes('left leg') || loc.includes('leftleg') || loc.includes('left foot') || loc.includes('l leg')) {
    return 'LeftLeg';
  }
  if (loc.includes('right leg') || loc.includes('rightleg') || loc.includes('right foot') || loc.includes('r leg')) {
    return 'RightLeg';
  }
  if (loc.includes('leg') || loc.includes('foot') || loc.includes('feet') || loc.includes('tread') || loc.includes('locomotion')) {
    return 'LeftLeg';
  }
  if (loc.includes('torso') || loc.includes('core') || loc.includes('chest') || loc.includes('dermal') || loc.includes('subdermal') || loc.includes('systemic') || loc.includes('organ') || loc.includes('spine') || loc.includes('heart') || loc.includes('internal')) {
    return 'Torso';
  }
  return 'Torso';
}

/**
 * Determines the character's active augmentation stage based on features & settings.
 * Stages: 'negligible' | 'augmented' | 'heavy' | 'extreme'
 */
export function determineAugmentationStage(characterData, options = {}) {
  const rawFeatures = Array.isArray(characterData?.features) ? characterData.features : [];
  const rawAugs = Array.isArray(characterData?.augmentations) ? characterData.augmentations : [];

  const checkHasFeature = (targetName, targetId) => {
    return rawFeatures.some(f => {
      if (!f) return false;
      const name = (typeof f === 'object' ? (f.name || f.title || '') : String(f)).trim().toLowerCase();
      const id = (typeof f === 'object' ? (f.id || '') : '').trim().toLowerCase();
      if (targetId && id === targetId.toLowerCase()) return true;
      if (name === targetName.toLowerCase()) return true;
      if (name.includes(targetName.toLowerCase())) return true;
      return false;
    }) || rawAugs.some(a => {
      if (!a) return false;
      const name = (typeof a === 'object' ? (a.name || a.title || '') : String(a)).trim().toLowerCase();
      const id = (typeof a === 'object' ? (a.id || '') : '').trim().toLowerCase();
      if (targetId && id === targetId.toLowerCase()) return true;
      if (name === targetName.toLowerCase()) return true;
      return false;
    });
  };

  const hasExtreme = checkHasFeature('Extreme Augmentations', 'special-extreme-augmentations');
  const hasHeavy = hasExtreme || checkHasFeature('Heavy Augmentations', 'special-heavy-augmentations');
  const hasAugmented = hasHeavy || checkHasFeature('Augmented', 'special-augmented');

  // If explicitly overridden in character metadata
  const explicitStage = characterData?.['augmentation-stage'];
  let stageId = 'negligible';

  if (hasExtreme || explicitStage === 'extreme') {
    stageId = 'extreme';
  } else if (hasHeavy || explicitStage === 'heavy') {
    stageId = 'heavy';
  } else if (hasAugmented || explicitStage === 'augmented') {
    stageId = 'augmented';
  } else {
    stageId = 'negligible';
  }

  const staminaScore = options.staminaScore !== undefined
    ? Number(options.staminaScore)
    : parseInt(characterData?.['attr-stamina'] || 0, 10);

  const tl = options.tl !== undefined
    ? Number(options.tl)
    : parseInt(characterData?.['campaign-tl'] || characterData?.['char-tl'] || 3, 10);

  const meetsHeavyPrereq = (hasAugmented || stageId === 'heavy' || stageId === 'extreme') && staminaScore >= 2;
  const meetsExtremePrereq = (hasHeavy || stageId === 'extreme') && staminaScore >= 4;

  const prerequisiteWarnings = [];
  if ((stageId === 'heavy' || stageId === 'extreme') && staminaScore < 2) {
    prerequisiteWarnings.push(`Heavy Augmentations requires Stamina 2+ (Current Stamina: ${staminaScore})`);
  }
  if (stageId === 'extreme' && staminaScore < 4) {
    prerequisiteWarnings.push(`Extreme Augmentations requires Stamina 4+ (Current Stamina: ${staminaScore})`);
  }

  return {
    stageId,
    stage: AUGMENTATION_STAGES[stageId] || AUGMENTATION_STAGES.negligible,
    hasAugmentedFeature: hasAugmented,
    hasHeavyFeature: hasHeavy,
    hasExtremeFeature: hasExtreme,
    staminaScore,
    tl,
    meetsHeavyPrereq,
    meetsExtremePrereq,
    prerequisiteWarnings
  };
}

/**
 * Computes Character Points (CP) / Build Points (BP) Credit and overflow cost based on active stage.
 */
export function calculateAugmentationStageBP(characterData, stageInfo = null) {
  const currentStageInfo = stageInfo || determineAugmentationStage(characterData);
  const cpCredit = currentStageInfo?.stage?.cpCredit ?? currentStageInfo?.stage?.bpCredit ?? 0;
  const bpCredit = cpCredit;

  const augList = Array.isArray(characterData?.augmentations) ? characterData.augmentations : [];
  const totalCPSpent = augList.reduce((acc, aug) => acc + getAugmentationBP(aug), 0);
  const totalBPSpent = totalCPSpent;

  const remainingCredit = Math.max(0, cpCredit - totalCPSpent);
  const overflowCP = Math.max(0, totalCPSpent - cpCredit);
  const overflowBP = overflowCP;
  const isOverCredit = totalCPSpent > cpCredit;
  const overflowCreditsEquivalent = overflowCP * 2500; // Standard Tangent exchange: 2,500 Cr per CP

  return {
    stageId: currentStageInfo.stageId,
    stageName: currentStageInfo.stage.name,
    cpCredit,
    bpCredit,
    totalCPSpent,
    totalBPSpent,
    remainingCredit,
    overflowCP,
    overflowBP,
    isOverCredit,
    overflowCreditsEquivalent
  };
}

export const calculateAugmentationStageCP = calculateAugmentationStageBP;

/**
 * Calculates anatomical capacity limits and current usage for the Body Chart.
 * Canonical Capacities:
 * Head: 10
 * Torso: 50
 * LeftArm: 30
 * RightArm: 30
 * LeftLeg: 40
 * RightLeg: 40
 * Total Chassis: 200 Nodes
 */
export function calculateBodyCapacityBreakdown(characterData) {
  const SLOTS_CONFIG = {
    Head: { id: 'Head', name: 'Head', maxNodes: 10, label: 'Head (Cranium & Sensory)' },
    Torso: { id: 'Torso', name: 'Torso', maxNodes: 50, label: 'Torso (Core & Life Support)' },
    LeftArm: { id: 'LeftArm', name: 'Left Arm', maxNodes: 30, label: 'Left Arm (Mounts & Servos)' },
    RightArm: { id: 'RightArm', name: 'Right Arm', maxNodes: 30, label: 'Right Arm (Mounts & Servos)' },
    LeftLeg: { id: 'LeftLeg', name: 'Left Leg', maxNodes: 40, label: 'Left Leg (Locomotion & Dampers)' },
    RightLeg: { id: 'RightLeg', name: 'Right Leg', maxNodes: 40, label: 'Right Leg (Locomotion & Dampers)' }
  };

  const slots = {};
  Object.keys(SLOTS_CONFIG).forEach(key => {
    slots[key] = {
      ...SLOTS_CONFIG[key],
      usedNodes: 0,
      items: []
    };
  });

  const augList = Array.isArray(characterData?.augmentations) ? characterData.augmentations : [];
  augList.forEach((aug, idx) => {
    const locKey = getAugmentationLocation(aug);
    const nodes = getAugmentationNodes(aug);
    const bp = getAugmentationBP(aug);

    if (slots[locKey]) {
      slots[locKey].usedNodes += nodes;
      slots[locKey].items.push({
        aug,
        index: idx,
        nodes,
        bp,
        name: typeof aug === 'object' ? (aug.name || aug.title || 'Augmentation') : String(aug)
      });
    } else {
      slots.Torso.usedNodes += nodes;
      slots.Torso.items.push({
        aug,
        index: idx,
        nodes,
        bp,
        name: typeof aug === 'object' ? (aug.name || aug.title || 'Augmentation') : String(aug)
      });
    }
  });

  let totalUsedNodes = 0;
  let hasAnyOverCapacity = false;

  Object.keys(slots).forEach(key => {
    const slot = slots[key];
    totalUsedNodes += slot.usedNodes;
    slot.remainingNodes = Math.max(0, slot.maxNodes - slot.usedNodes);
    slot.overflowNodes = Math.max(0, slot.usedNodes - slot.maxNodes);
    slot.percentage = Math.round((slot.usedNodes / slot.maxNodes) * 100);
    slot.isOverCapacity = slot.usedNodes > slot.maxNodes;
    if (slot.isOverCapacity) hasAnyOverCapacity = true;
  });

  const totalMaxCapacity = 200;
  const totalRemainingNodes = Math.max(0, totalMaxCapacity - totalUsedNodes);
  const totalOverflowNodes = Math.max(0, totalUsedNodes - totalMaxCapacity);
  const isTotalOverCapacity = totalUsedNodes > totalMaxCapacity;

  return {
    slots,
    totalUsedNodes,
    totalMaxCapacity,
    totalRemainingNodes,
    totalOverflowNodes,
    isTotalOverCapacity,
    hasAnyOverCapacity
  };
}

/**
 * Classifies an augmentation item under canonical v6.310 straight-CP rules (zero bundle credits).
 * - Civilian / Fashionware / Pseudo / Prosthetic Utility (TL 3+): 0 CP, 0 Nodes (unless explicit pseudo nodes), 0 Stigma.
 * - Full Body Conversion (FBC): 10 CP (5 CP at TL 5+), Severe Stigma (-6).
 * - Invasive Sub-option / Limb Upgrade / TL 5 non-high-tier: 1 CP (2 CP floor for high-tier active TL 5 per LAW-60).
 * - Invasive Standard (body_mod, sensory, brain, bioware, exotic_limb, meta_aug): 2 CP.
 */
export function resolveAugmentationV6Item(aug, defaultTL = 3) {
  const itemObj = typeof aug === 'object' && aug !== null ? aug : { name: String(aug || 'Augmentation') };
  const name = String(itemObj.name || itemObj.title || 'Unnamed Augmentation');
  const lowerName = name.toLowerCase();
  const cat = String(itemObj.category || itemObj.augmentation_type || itemObj.type || '').toLowerCase();
  const augId = String(itemObj.id || '').toLowerCase();
  const stage = getAugmentationStage(itemObj);
  const tl = Number(itemObj.tech_level ?? itemObj.tl ?? defaultTL ?? 3) || 3;
  const location = getAugmentationLocation(itemObj);

  const isGranted = itemObj.isGranted === true || itemObj.source === 'species' || itemObj.source === 'archetype';
  const isFBC = Boolean(
    itemObj.is_fbc ||
    itemObj.isFBC ||
    cat === 'fbc' ||
    cat.includes('full body conversion') ||
    lowerName.includes('full body conversion') ||
    /\bfbc\b/.test(lowerName)
  );
  const isPseudo = Boolean(
    itemObj.is_pseudo ||
    itemObj.isPseudo ||
    cat === 'pseudo' ||
    cat.includes('pseudo')
  );
  const isCivilian = !isFBC && Boolean(
    itemObj.isCivilian ||
    itemObj.is_civilian ||
    isPseudo ||
    cat === 'fashionware' ||
    cat === 'synth_limb' ||
    stage === 'Negligible' ||
    CANONICAL_NEGLIGIBLE_AUGMENTATIONS.has(augId)
  );

  const isHighTierActiveTl5 = Boolean(
    itemObj.isHighTierActiveTl5 ||
    itemObj.is_high_tier_active_tl5 ||
    (tl >= 5 && /stealth|cloak|gravity|dimension|phase|tele|quantum|time|void/.test(`${lowerName} ${cat}`))
  );

  // Determine explicit CP override if provided
  const rawExplicitCP = itemObj.costs?.cp ?? itemObj.cp ?? itemObj.cp_cost ?? itemObj.cpCost ?? itemObj.costs?.bp ?? itemObj.bp ?? itemObj.bp_cost ?? itemObj.bpCost;
  const hasExplicitCP = rawExplicitCP !== undefined && rawExplicitCP !== null && rawExplicitCP !== '' && !isNaN(Number(rawExplicitCP));

  let cpCost = 0;
  if (isGranted) {
    cpCost = 0;
  } else if (hasExplicitCP) {
    cpCost = Math.max(0, Number(rawExplicitCP));
  } else if (isFBC) {
    cpCost = tl >= 5 ? 5 : 10;
  } else if (isCivilian) {
    cpCost = 0;
  } else if (cat === 'hand_foot' || cat === 'limb_upgrade' || cat.includes('sub-option') || cat.includes('sub_option')) {
    cpCost = isHighTierActiveTl5 ? 2 : 1;
  } else if (tl >= 5 || cat === 'tl5_nanotech') {
    cpCost = isHighTierActiveTl5 ? 2 : 1;
  } else {
    cpCost = calculateAugmentationCP({
      category: AUGMENTATION_CATEGORIES[cat] ? cat : 'body_mod',
      tl,
      isFBC,
      fbcPackage: itemObj.fbc_package || itemObj.fbcPackage || 'Civilian',
      isHighTierActiveTl5
    });
  }

  // Nodes: civilian utility baseline = 0 Nodes unless explicitly assigned on wearable/prosthetic hardware
  const hasExplicitNodes = (
    (itemObj.costs?.nodes !== undefined && !isNaN(Number(itemObj.costs.nodes))) ||
    (itemObj.nodes !== undefined && !isNaN(Number(itemObj.nodes))) ||
    (itemObj.node_cost !== undefined && !isNaN(Number(itemObj.node_cost))) ||
    (itemObj.nodeCost !== undefined && !isNaN(Number(itemObj.nodeCost)))
  );
  const nodes = isFBC
    ? (hasExplicitNodes ? Number(itemObj.costs?.nodes ?? itemObj.nodes ?? itemObj.node_cost ?? itemObj.nodeCost) : 200)
    : (isCivilian && !isPseudo && !hasExplicitNodes ? 0 : getAugmentationNodes(itemObj));

  // Mandatory EUFT Credit / CR hardware cost (LAW-13)
  const rawCredits = itemObj.cost ?? itemObj.credit_value ?? itemObj.costs?.credits ?? itemObj.price ?? 0;
  const parsedCredits = typeof rawCredits === 'number'
    ? rawCredits
    : parseInt(String(rawCredits).replace(/[^0-9-]/g, ''), 10) || 0;
  const rawCR = itemObj.craft_cr ?? itemObj.final_cr ?? itemObj.craft_dc ?? itemObj.purchase_dc ?? itemObj.cr ?? itemObj.dc ?? 0;
  const itemCR = parseInt(rawCR, 10) || 0;
  const credits = parsedCredits > 0 ? parsedCredits : (itemCR > 0 ? calculateCreditValue(itemCR) : 0);

  return {
    ...itemObj,
    name,
    location,
    resolvedLocation: location,
    tl,
    stage,
    isGranted,
    isFBC,
    isPseudo,
    isCivilian,
    stigmaCounted: !isCivilian && !isGranted,
    cpCost,
    calculatedCP: cpCost,
    calculatedBP: cpCost,
    nodes,
    calculatedNodes: nodes,
    credits,
    itemCR,
    classification: isFBC ? 'FBC' : (isCivilian ? 'Civilian' : 'Invasive')
  };
}

/**
 * Computes the canonical v6.310 Augmentation Ledger for a character:
 * Straight CP (0/1/2/5/10, zero stage bundle discounts), 200-Node anatomical chassis,
 * Stigma thresholds (None 0 / Minor -2 / Moderate -4 / Severe -6), and mandatory EUFT Credits/CR.
 */
export function calculateAugmentationV6Ledger(characterData = {}) {
  const defaultTL = parseInt(characterData?.['tech-level'] ?? characterData?.['campaign-tl'] ?? characterData?.['char-tl'] ?? 3, 10) || 3;
  const rawList = Array.isArray(characterData?.augmentations) ? characterData.augmentations : [];

  const items = rawList.map((aug, idx) => ({
    ...resolveAugmentationV6Item(aug, defaultTL),
    sourceIndex: idx
  }));

  let totalCP = 0;
  let civilianCount = 0;
  let invasiveCount = 0;
  let hasFBC = false;
  let totalCredits = 0;
  let highestItemCR = 0;
  let totalNodes = 0;

  // Build v6 200-node body breakdown using resolved node counts (civilian = 0 nodes unless explicit)
  const SLOTS_CONFIG = {
    Head: { id: 'Head', name: 'Head', maxNodes: 10, label: 'Head (Cranium & Sensory)' },
    Torso: { id: 'Torso', name: 'Torso', maxNodes: 50, label: 'Torso (Core & Life Support)' },
    LeftArm: { id: 'LeftArm', name: 'Left Arm', maxNodes: 30, label: 'Left Arm (Mounts & Servos)' },
    RightArm: { id: 'RightArm', name: 'Right Arm', maxNodes: 30, label: 'Right Arm (Mounts & Servos)' },
    LeftLeg: { id: 'LeftLeg', name: 'Left Leg', maxNodes: 40, label: 'Left Leg (Locomotion & Dampers)' },
    RightLeg: { id: 'RightLeg', name: 'Right Leg', maxNodes: 40, label: 'Right Leg (Locomotion & Dampers)' }
  };

  const slots = {};
  Object.keys(SLOTS_CONFIG).forEach(key => {
    slots[key] = { ...SLOTS_CONFIG[key], usedNodes: 0, items: [] };
  });

  items.forEach(item => {
    totalCP += item.cpCost;
    totalCredits += item.credits;
    totalNodes += item.nodes;
    if (item.itemCR > highestItemCR) highestItemCR = item.itemCR;
    if (item.isFBC) hasFBC = true;
    if (item.isCivilian) civilianCount += 1;
    else if (item.stigmaCounted) invasiveCount += 1;

    const slot = slots[item.resolvedLocation] || slots.Torso;
    slot.usedNodes += item.nodes;
    slot.items.push({
      aug: item,
      index: item.sourceIndex,
      nodes: item.nodes,
      calculatedNodes: item.nodes,
      cp: item.cpCost,
      bp: item.cpCost,
      name: item.name
    });
  });

  let hasAnyOverCapacity = false;
  Object.keys(slots).forEach(key => {
    const slot = slots[key];
    slot.remainingNodes = Math.max(0, slot.maxNodes - slot.usedNodes);
    slot.overflowNodes = Math.max(0, slot.usedNodes - slot.maxNodes);
    slot.percentage = Math.round((slot.usedNodes / slot.maxNodes) * 100);
    slot.isOverCapacity = slot.usedNodes > slot.maxNodes;
    if (slot.isOverCapacity) hasAnyOverCapacity = true;
  });

  const bodyBreakdown = {
    slots,
    totalUsedNodes: totalNodes,
    totalMaxCapacity: 200,
    totalRemainingNodes: Math.max(0, 200 - totalNodes),
    totalOverflowNodes: Math.max(0, totalNodes - 200),
    isTotalOverCapacity: totalNodes > 200,
    hasAnyOverCapacity
  };

  const stigma = calculateStigmaLevel(invasiveCount, hasFBC);

  return {
    items,
    totalCP,
    civilianCount,
    invasiveCount,
    hasFBC,
    totalCredits,
    highestItemCR,
    totalNodes,
    maxNodes: 200,
    stigma,
    bodyBreakdown
  };
}

// ═══════════════════════════════════════════════════════════
// 2. MECHA & VEHICLES FORGE ENGINE (PLAN 21)
// ═══════════════════════════════════════════════════════════

/**
 * Resolves any canonical or descriptive Mecha frame string to a canonical MECHA_FRAMES key.
 */
export function resolveMechaFrameKey(frame = 'Humanoid', classification = '', name = '') {
  const raw = String(frame || '').trim();
  if (MECHA_FRAMES[raw]) return raw;
  const combined = `${raw} ${classification || ''} ${name || ''}`.toLowerCase();
  if (/racer|racing|interceptor|speeder|hydrofoil|hyper-velocity|sportscar/.test(combined)) return 'Racing';
  if (/drone|biomimetic|organic|quadruped drone|arachnid drone|creature/.test(combined)) return 'Creature';
  if (/fighter|shuttle|ornithopter|gunship|vtol|helicopter|rotorcraft|bomber|aerospace|starfighter|aircraft|airship|zeppelin|glider|winged|drop-pod|aerodyne/.test(combined)) return 'Winged';
  if (/industrial|loader|excavator|bulldozer|freighter|barge|utility|mining|harvester|tug|garbage|hauler|crane|tractor|driller|salvage|cargo|crawler|step-van|rover/.test(combined)) return 'Industrial';
  if (/quadruped|hexapod|multi-legged|spider|siege walker|terrain walker|infantry walker|light mecha|recon walker|stalker|arachnid|walker|dreadnought/.test(combined)) return 'Walker';
  if (/humanoid|bipedal|power armor|exoskeleton|exosuit|hard-suit|boarding|combat shell|assault mech/.test(combined)) return 'Humanoid';
  if (/personal|hoverboard|skateboard|surfboard|segway|scooter|cycle|motorcycle|bike|sedan|coupe|commuter|roadster|limousine|buggy|atv|skimmer|hover pod|ground transport/.test(combined)) return 'Personal';
  if (raw) return 'Platform';
  return 'Humanoid';
}

/**
 * Calculates Base Defense DC for Mecha.
 * Formula: 10 + Pilot Agility + Size Combat Mod + Frame Handling Mod
 */
export function calculateMechaDefenseDC({
  pilotAgility = 0,
  size = 'Medium',
  frame = 'Humanoid'
} = {}) {
  const sizeDef = MECHA_SIZES[size] || MECHA_SIZES.Medium;
  const resolvedFrameKey = resolveMechaFrameKey(frame);
  const frameDef = MECHA_FRAMES[resolvedFrameKey] || MECHA_FRAMES.Humanoid;

  return 10 + Number(pilotAgility || 0) + (sizeDef.defMod ?? 0) + (frameDef.handlingMod ?? 0);
}

export const calculateMechaDefenseCR = calculateMechaDefenseDC;

/**
 * Calculates the comprehensive Crafting CR/DC for Mecha chassis.
 * Applies the canonical TL Base CR Modifier (TL1/2: -5, TL3: 0, TL4: +5, TL5: +10)
 * and uses Highest Component CR rather than summing all component DCs onto the chassis exponent.
 */
export function calculateMechaDC({
  baseCR,
  baseDC,
  size = 'Medium',
  frame = 'Humanoid',
  classification = '',
  name = '',
  propulsion = 'wheels',
  armor = [],
  modules = [],
  components = [],
  weapons = [],
  vftMode = 'None',
  tl = 3,
  skin
} = {}) {
  const sizeDef = MECHA_SIZES[size] || MECHA_SIZES.Medium;
  const resolvedFrameKey = resolveMechaFrameKey(frame, classification, name);
  const frameDef = MECHA_FRAMES[resolvedFrameKey] || MECHA_FRAMES.Humanoid;
  const resolvedBase = baseCR !== undefined && baseCR !== null ? baseCR : baseDC;

  let dc = Number(resolvedBase !== undefined && resolvedBase !== null && !isNaN(resolvedBase) ? resolvedBase : (sizeDef.baseCR ?? sizeDef.baseDC));

  // Add Frame complexity DC
  dc += frameDef.complexityDC;

  // Canonical Tech Level Base CR Modifier: TL1/2: -5, TL3: 0, TL4: +5, TL5: +10
  const tlNum = Number(tl ?? 3);
  const tlMod = tlNum <= 2 ? -5 : tlNum === 3 ? 0 : tlNum === 4 ? 5 : 10;
  dc += tlMod;

  // Track highest installed component CR (Disconnected Component Costing prevents DC 140+ inflation)
  let highestCompCR = 0;
  const checkCompCR = (crVal) => {
    if (Number.isFinite(crVal) && crVal > highestCompCR) {
      highestCompCR = crVal;
    }
  };

  if (propulsion) {
    const propDef = MECHA_PROPULSION.find(p => p.id === propulsion || p.name === propulsion);
    if (propDef) checkCompCR(10 + (propDef.dcMod || 0));
  }

  if (Array.isArray(armor)) {
    for (const armItem of armor) {
      const armId = typeof armItem === 'string' ? armItem : armItem?.id;
      const armDef = MECHA_ARMOR_TYPES.find(a => a.id === armId || a.name === armId);
      if (armDef) checkCompCR(10 + (armDef.dcMod || 0));
    }
  }

  if (Array.isArray(modules)) {
    for (const modItem of modules) {
      const modId = typeof modItem === 'string' ? modItem : modItem?.id;
      const modDef = MECHA_MODULES.find(m => m.id === modId || m.name === modId);
      if (modDef) checkCompCR(10 + (modDef.dcMod || 0));
    }
  }

  if (Array.isArray(components)) {
    for (const compItem of components) {
      const compId = typeof compItem === 'string' ? compItem : compItem?.id;
      const compDef = MECHA_COMPONENTS.find(c => c.id === compId || c.name === compId);
      if (compDef) checkCompCR(10 + (compDef.dcMod || 0));
    }
  }

  if (Array.isArray(weapons)) {
    for (const wpnItem of weapons) {
      const wpnId = typeof wpnItem === 'string' ? wpnItem : wpnItem?.id;
      const wpnDef = Array.isArray(MECHA_WEAPONS) ? MECHA_WEAPONS.find(w => w.id === wpnId || w.name === wpnId) : null;
      if (wpnDef) checkCompCR(wpnDef.dc ?? wpnDef.dcMod ?? 15);
    }
  }

  dc = Math.max(dc, highestCompCR);

  // Add VFT mode DC
  if (vftMode && VFT_MODES[vftMode]) {
    dc += VFT_MODES[vftMode].dcMod;
  }

  // Manufacturer cultural skin modifier
  if (skin && MANUFACTURER_SKINS[skin]) {
    dc += MANUFACTURER_SKINS[skin].dcMod;
  }

  return Math.max(0, Math.round(dc));
}

export const calculateMechaCR = calculateMechaDC;

/**
 * LAW-61 / RIP-103: Linear Hull DR scaling by Scale Multiplier.
 * Medium x1 Power Armor stays 1x; sub-Medium rounds with min 1 if basePlatingDr > 0.
 */
export function calculateScaledHullDR(basePlatingDr = 0, scaleMultiplier = 1) {
  const base = Math.max(0, Number(basePlatingDr) || 0);
  if (base === 0) return 0;
  const scale = Math.max(0, Number(scaleMultiplier) || 1);
  return Math.max(1, Math.round(base * scale));
}

/**
 * LAW-61 / RIP-103: Linear Shield Field DR, Shield MP (5 x Scaled Field DR x Stories),
 * Regen, and Envelope Scale (Footprint Scale x Stories).
 */
export function calculateScaledShieldProfile({
  baseFieldDr = 0,
  scaleMultiplier = 1,
  stories = 1,
  baseRegen = 5,
} = {}) {
  const safeStories = Math.max(1, Math.round(Number(stories) || 1));
  const safeScale = Math.max(0, Number(scaleMultiplier) || 1);
  const base = Math.max(0, Number(baseFieldDr) || 0);
  const envelopeScale = safeScale * safeStories;
  const scaledFieldDr = base === 0 ? 0 : Math.max(1, Math.round(base * safeScale));
  const shieldMp = Math.round(5 * scaledFieldDr * safeStories);
  const shieldRegen = base === 0 ? 0 : Math.round(Math.max(0, Number(baseRegen) || 0) * safeScale * safeStories);
  return {
    scaledFieldDr,
    shieldMp,
    shieldRegen,
    envelopeScale,
  };
}

/**
 * LAW-61 / RIP-103: Linear Weapon Penetration scaling by Scale Multiplier.
 */
export function calculateScaledWeaponPenetration(basePen = 0, scaleMultiplier = 1) {
  return Math.round(Math.max(0, Number(basePen) || 0) * Math.max(0, Number(scaleMultiplier) || 1));
}

/**
 * Calculates Automata Mental Attributes, Skill Ranks, and Maximum Skill Cap from Processing Rating (PR 0–4) (5.05 AUTOMATA.md).
 * - Mental Attributes: INT = PR, WIS = PR - 2, CHA = (PR - 2) * 2
 * - Skill Ranks: (PR + 1) * 5
 *
 * @param {number} [pr=0] - Processing Rating (0..4+)
 * @returns {{ pr: number, int: number, wis: number, cha: number, INT: number, WIS: number, CHA: number, mentalAttributes: object, skillRanks: number, maxSkillCap: number }}
 */
export function calculateAutomataStatsFromPR(pr = 0) {
  const parsed = Number(pr);
  const prNum = Number.isFinite(parsed) ? Math.max(0, Math.min(5, Math.round(parsed))) : 0;
  const intScore = prNum;
  const wisScore = prNum - 2;
  const chaScore = (prNum - 2) * 2;
  const skillRanks = (prNum + 1) * 5;
  const maxSkillCap = prNum === 0 ? 2 : Math.max(5, prNum * 3);
  return {
    pr: prNum,
    int: intScore,
    wis: wisScore,
    cha: chaScore,
    INT: intScore,
    WIS: wisScore,
    CHA: chaScore,
    mentalAttributes: {
      INT: intScore,
      WIS: wisScore,
      CHA: chaScore,
      int: intScore,
      wis: wisScore,
      cha: chaScore
    },
    skillRanks,
    maxSkillCap
  };
}

/**
 * LAW-60 / RIP-102: 0 CP Wealth-purchased Automata Command Bandwidth.
 * Capped at 1 + max(0, INT) simultaneously directed units without a dedicated Drone Command Console.
 */
export function calculateAutomataCommandBandwidth({ operatorInt = 0, hasDroneCommandConsole = false } = {}) {
  if (hasDroneCommandConsole) {
    return { maxUnits: Infinity, unlimited: true, requiresConsole: false };
  }
  const intScore = Math.max(0, Number(operatorInt) || 0);
  return { maxUnits: 1 + intScore, unlimited: false, requiresConsole: false };
}

/**
 * LAW-60 / RIP-102: Meta-Tech Scale CR Floor for Tier 2 Mounts and Tier 3 Modules.
 * Enforces Final Imbuement CR = max(15 + Rank + TL Mod, Host Chassis Base CR),
 * with minimum +5 CR (Tier 2 Mounts) and +10 CR (Tier 3 Modules) above Tier 1 personal devices.
 */
export function calculateMetaTechScaleCR({
  invocationRank = 1,
  tlMod = 0,
  hostChassisBaseCr = 15,
  tier = 'personal'
} = {}) {
  const rank = Math.max(1, Number(invocationRank) || 1);
  const baseMetaCr = 15 + rank + (Number(tlMod) || 0);
  const normalizedTier = String(tier || 'personal').toLowerCase();
  const tierFloorOffset = normalizedTier === 'module' || normalizedTier === 'architecture' || normalizedTier === 'tier3'
    ? 10
    : (normalizedTier === 'mount' || normalizedTier === 'mecha' || normalizedTier === 'vehicle' || normalizedTier === 'tier2' ? 5 : 0);
  return Math.max(baseMetaCr + tierFloorOffset, Number(hostChassisBaseCr) || 0);
}

/**
 * Calculates Mount displacement and capacity budget for Mecha.
 * Preserves fractional sub-Medium scaleMult and applies VFT -10% Mount penalty per extra form.
 */
export function calculateMechaMounts({
  size = 'Medium',
  propulsion = null,
  armor = [],
  modules = [],
  weapons = [],
  vftMode = 'None',
  extraForms,
  vftForms
} = {}) {
  const sizeDef = MECHA_SIZES[size] || MECHA_SIZES.Medium;
  const scaleMult = Number(sizeDef.scaleMult) || 1;

  const resolvedExtraForms = extraForms !== undefined && extraForms !== null
    ? Math.max(0, Number(extraForms) || 0)
    : (vftForms !== undefined && vftForms !== null && Number(vftForms) > 1
      ? Number(vftForms) - 1
      : (vftMode && vftMode !== 'None' ? 1 : 0));

  const vftMountPenalty = resolvedExtraForms > 0
    ? Number((sizeDef.mounts * 0.10 * resolvedExtraForms).toFixed(2))
    : 0;
  const totalMounts = Number(Math.max(0.1, sizeDef.mounts - vftMountPenalty).toFixed(2));

  let usedMounts = 0;

  // Propulsion Mounts
  if (propulsion) {
    const propDef = MECHA_PROPULSION.find(p => p.id === propulsion || p.name === propulsion);
    if (propDef) usedMounts += propDef.mounts;
  }

  // Scaled Armor Plating & Shields Mount Cost (baseMountMult * Scale Modifier)
  if (Array.isArray(armor)) {
    for (const armItem of armor) {
      const armId = typeof armItem === 'string' ? armItem : armItem.id;
      const armDef = MECHA_ARMOR_TYPES.find(a => a.id === armId || a.name === armId);
      if (armDef && armDef.baseMountMult > 0) {
        usedMounts += armDef.baseMountMult * scaleMult;
      }
    }
  }

  // Modules Mounts
  if (Array.isArray(modules)) {
    for (const modItem of modules) {
      const modId = typeof modItem === 'string' ? modItem : modItem.id;
      const modDef = MECHA_MODULES.find(m => m.id === modId || m.name === modId);
      if (modDef) usedMounts += modDef.mounts;
    }
  }

  // Weapons Mounts
  if (Array.isArray(weapons)) {
    for (const wpn of weapons) {
      if (typeof wpn === 'object' && wpn !== null && wpn.mounts !== undefined) {
        usedMounts += Number(wpn.mounts);
      } else {
        const wpnId = typeof wpn === 'string' ? wpn : wpn?.id;
        const wpnDef = Array.isArray(MECHA_WEAPONS) ? MECHA_WEAPONS.find(w => w.id === wpnId || w.name === wpnId) : null;
        usedMounts += wpnDef ? Number(wpnDef.mounts || 1) : 1;
      }
    }
  }

  usedMounts = Number(usedMounts.toFixed(2));
  const remainingMounts = Number((totalMounts - usedMounts).toFixed(2));
  const isOverBudget = usedMounts > totalMounts;

  return {
    baseMounts: sizeDef.mounts,
    vftMountPenalty,
    extraForms: resolvedExtraForms,
    totalMounts,
    usedMounts,
    remainingMounts,
    isOverBudget,
    scaleMult
  };
}

/**
 * Calculates Crew Capacity requirement based on vehicle scale.
 */
export function calculateCrewRequired(size = 'Medium', hasAiTargeting = false) {
  let baseCrew = 1;

  if (size === 'Miniscule' || size === 'Fine' || size === 'Diminutive' || size === 'Tiny') {
    baseCrew = 0; // Drones / Remote
  } else if (size === 'Small' || size === 'Medium') {
    baseCrew = 1;
  } else if (size === 'Large') {
    baseCrew = 2;
  } else if (size === 'Huge') {
    baseCrew = 5;
  } else if (size === 'Gargantuan') {
    baseCrew = 10;
  } else if (size === 'Colossal') {
    baseCrew = 20;
  } else if (size === 'Enormous') {
    baseCrew = 50;
  } else if (size === 'Titanic') {
    baseCrew = 100;
  } else {
    baseCrew = 200;
  }

  // AI targeting / Pilot computer mitigates crew requirement
  if (hasAiTargeting && baseCrew > 1) {
    baseCrew = Math.max(1, Math.ceil(baseCrew / 2));
  }

  return baseCrew;
}

/**
 * Computes full persistent metadata for Mecha on save.
 * Uses Disconnected Component Credit Costing (Chassis Credits + Sum of Component Credits).
 */
export function computeMechaStats(formData = {}) {
  const size = formData.size || 'Medium';
  const frame = formData.frame || formData.frame_type || 'Humanoid';
  const resolvedFrameKey = resolveMechaFrameKey(frame, formData.classification, formData.name);
  const sizeDef = MECHA_SIZES[size] || MECHA_SIZES.Medium;
  const frameDef = MECHA_FRAMES[resolvedFrameKey] || MECHA_FRAMES.Humanoid;
  const vftMode = formData.vft_mode || (formData.vft_capable ? 'TL3_HardShift' : 'None');
  const armorList = Array.isArray(formData.armor_plating)
    ? formData.armor_plating
    : (Array.isArray(formData.armor) ? formData.armor : []);
  const moduleList = Array.isArray(formData.installed_modules)
    ? formData.installed_modules
    : (Array.isArray(formData.modules) ? formData.modules : []);
  const compList = Array.isArray(formData.components) ? formData.components : [];
  const weaponList = Array.isArray(formData.linked_weapons)
    ? formData.linked_weapons
    : (Array.isArray(formData.weapons) ? formData.weapons : []);
  const resolvedTL = formData.tl ?? formData.tech_level ?? 3;

  const formulaDC = calculateMechaDC({
    baseDC: formData.base_cr ?? formData.base_dc,
    size,
    frame,
    classification: formData.classification,
    name: formData.name,
    propulsion: formData.propulsion,
    armor: armorList,
    modules: moduleList,
    components: compList,
    weapons: weaponList,
    vftMode,
    tl: resolvedTL,
    skin: formData.skin || formData.faction_skin
  });

  const hasExplicitCraftDC =
    formData.base_dc === undefined &&
    formData.base_cr === undefined &&
    (formData.craft_dc !== undefined || formData.craft_cr !== undefined);
  const finalDC = hasExplicitCraftDC
    ? Number(formData.craft_dc ?? formData.craft_cr)
    : formulaDC;

  const mountBudget = calculateMechaMounts({
    size,
    propulsion: formData.propulsion,
    armor: armorList,
    modules: moduleList,
    weapons: weaponList,
    vftMode,
    extraForms: formData.extra_forms ?? formData.extraForms,
    vftForms: formData.vft_forms ?? formData.vftForms
  });

  const defenseDC = calculateMechaDefenseDC({
    pilotAgility: formData.pilot_agility || 0,
    size,
    frame
  });

  const hasAi = moduleList.some(m => (typeof m === 'string' ? m : m?.id) === 'targeting_ai');
  const crewRequired = calculateCrewRequired(size, hasAi);

  // Disconnected Component Credit Costing: Chassis Credit Value + Sum of Installed Component Credit Values
  const chassisCreditValue = calculateCreditValue(finalDC, formData.micro_mods ?? formData.microMods ?? 0);
  let componentCreditValue = 0;

  if (formData.propulsion) {
    const propDef = MECHA_PROPULSION.find(p => p.id === formData.propulsion || p.name === formData.propulsion);
    if (propDef && propDef.dcMod > 0) {
      componentCreditValue += calculateCreditValue(10 + propDef.dcMod);
    }
  }

  const scaleMult = Number(sizeDef.scaleMult) || 1;
  let maxPhysicalPlatingBaseDr = 0;
  let maxShieldBaseDr = 0;
  for (const armItem of armorList) {
    const armId = typeof armItem === 'string' ? armItem : armItem?.id;
    const armDef = MECHA_ARMOR_TYPES.find(a => a.id === armId || a.name === armId);
    if (armDef && armDef.dcMod > 0) {
      const unitCredits = calculateCreditValue(10 + armDef.dcMod);
      componentCreditValue += (armDef.baseMountMult > 0 || armDef.isClassAEnvelope)
        ? Math.round(unitCredits * scaleMult)
        : unitCredits;
    }
    if (armDef && armDef.dr > 0) {
      if (armDef.category === 'Shield') {
        maxShieldBaseDr = Math.max(maxShieldBaseDr, armDef.dr);
      } else if (armDef.category === 'Physical') {
        maxPhysicalPlatingBaseDr = Math.max(maxPhysicalPlatingBaseDr, armDef.dr);
      }
    }
  }
  const scaledHullDr = calculateScaledHullDR(maxPhysicalPlatingBaseDr, scaleMult);
  const shieldProfile = calculateScaledShieldProfile({
    baseFieldDr: maxShieldBaseDr,
    scaleMultiplier: scaleMult,
    stories: 1,
    baseRegen: resolvedTL >= 4 ? 5 : 0,
  });

  for (const modItem of moduleList) {
    const modId = typeof modItem === 'string' ? modItem : modItem?.id;
    const modDef = MECHA_MODULES.find(m => m.id === modId || m.name === modId);
    if (modDef && modDef.dcMod > 0) {
      componentCreditValue += calculateCreditValue(10 + modDef.dcMod);
    }
  }

  for (const compItem of compList) {
    const compId = typeof compItem === 'string' ? compItem : compItem?.id;
    const compDef = MECHA_COMPONENTS.find(c => c.id === compId || c.name === compId);
    if (compDef && compDef.dcMod > 0) {
      componentCreditValue += calculateCreditValue(10 + compDef.dcMod);
    }
  }

  for (const wpnItem of weaponList) {
    const wpnId = typeof wpnItem === 'string' ? wpnItem : wpnItem?.id;
    const wpnDef = Array.isArray(MECHA_WEAPONS) ? MECHA_WEAPONS.find(w => w.id === wpnId || w.name === wpnId) : null;
    const wpnCR = wpnDef ? (wpnDef.dc ?? wpnDef.dcMod ?? 15) : (typeof wpnItem === 'object' ? (wpnItem.dc ?? wpnItem.cr ?? 15) : 15);
    componentCreditValue += calculateCreditValue(wpnCR);
  }

  const creditValue = chassisCreditValue + componentCreditValue;
  const materialCost = calculateMaterialCost(creditValue);

  let tacticalSpeed = '40 ft/rnd';
  if (formData.propulsion) {
    const propDef = MECHA_PROPULSION.find(p => p.id === formData.propulsion || p.name === formData.propulsion);
    if (propDef) tacticalSpeed = propDef.speed;
  }

  return {
    final_cr: finalDC,
    final_dc: finalDC,
    craft_cr: finalDC,
    craft_dc: finalDC,
    formula_dc: formulaDC,
    resolved_frame_key: resolvedFrameKey,
    chassis_credits: chassisCreditValue,
    component_credits: componentCreditValue,
    credit_value: creditValue,
    is_megacredit: creditValue >= 1000000,
    megacredit_value: creditValue >= 1000000 ? (creditValue / 1000000).toFixed(2) + ' MCr' : null,
    material_cost: materialCost,
    ws_threshold: finalDC,
    complexity_tier: getComplexityTier(finalDC),
    crafting_days: calculateAllCraftingTiers(creditValue),
    total_sp: sizeDef.structure,
    scaled_hull_dr: scaledHullDr,
    scaled_field_dr: shieldProfile.scaledFieldDr,
    shield_mp: shieldProfile.shieldMp,
    shield_regen: shieldProfile.shieldRegen,
    defense_cr: defenseDC,
    defense_dc: defenseDC,
    handling_mod: frameDef.handlingMod,
    tactical_speed: tacticalSpeed,
    crew_required: crewRequired,
    mount_budget: mountBudget,
    udu_displacement: {
      tier: 'Mount',
      count: mountBudget.totalMounts
    },
    computed_at: new Date().toISOString()
  };
}

// ═══════════════════════════════════════════════════════════
// 3. ARCHITECTURE FORGE ENGINE (99 - ARCHITECTURAL MATRIX)
// ═══════════════════════════════════════════════════════════

/**
 * Auto-derives canonical height_class from story count when stories > 1:
 * 1: Single, 2: Duplex, 3-5: Multi-Story, 6-12: Mid-Rise, 13-40: High-Rise, 41+: Skyscraper
 */
export function deriveHeightClassFromStories(stories, fallbackHeightClass = 'Single') {
  if (stories !== null && stories !== undefined && stories !== '' && !isNaN(stories)) {
    const s = Math.round(Number(stories));
    if (s > 1) {
      if (s === 2) return 'Duplex';
      if (s >= 3 && s <= 5) return 'MultiStory';
      if (s >= 6 && s <= 12) return 'MidRise';
      if (s >= 13 && s <= 40) return 'HighRise';
      return 'Skyscraper';
    }
  }
  const clean = String(fallbackHeightClass || 'Single').replace(/-/g, '');
  return HEIGHT_CLASSES[clean] ? clean : 'Single';
}

/**
 * Calculates total Structure Points (SP) for an architectural blueprint.
 * Formula: Base_SP * Stories * Material_Multiplier * Frame_SP_Multiplier + Bulwark_Bonus
 */
export function calculateArchitectureSP({
  footprint = 'Large',
  heightClass = 'Single',
  customStories = null,
  stories: storiesParam = null,
  tl = 3,
  frame = 'Standard',
  bulwarkBonus = 0,
  skin = null
} = {}) {
  const resolvedStoriesInput = customStories ?? storiesParam;
  const resolvedHeightClass = deriveHeightClassFromStories(resolvedStoriesInput, heightClass);
  const footprintDef = ARCHITECTURE_FOOTPRINTS[footprint] || ARCHITECTURE_FOOTPRINTS.Large;
  const heightDef = HEIGHT_CLASSES[resolvedHeightClass] || HEIGHT_CLASSES.Single;
  const matDef = ARCHITECTURE_MATERIALS[tl] || ARCHITECTURE_MATERIALS[3];
  const frameDef = ARCHITECTURE_FRAME_TYPES[frame] || ARCHITECTURE_FRAME_TYPES.Standard;

  const stories = resolvedStoriesInput !== null && resolvedStoriesInput !== undefined && !isNaN(resolvedStoriesInput)
    ? Number(resolvedStoriesInput)
    : heightDef.stories;

  const baseSP = footprintDef.baseSP;
  const frameSPMult = frameDef.spMult ?? 1.0;
  const skinSPMult = skin === 'Solarian' || skin === 'Dracon' ? 1.2 : 1.0;
  const calculated = Math.round(baseSP * stories * matDef.spMult * frameSPMult * skinSPMult + Number(bulwarkBonus || 0));

  return Math.max(1, calculated);
}

/**
 * Calculates total Module capacity for an architectural structure.
 * Includes Frame module multipliers (Elevated +25%, Subterranean -15%),
 * Mastercraft bonus capacity, deductions for Mobile 20% Chassis Tax,
 * and Architectural VFT (-10% Modules per extra form).
 */
export function calculateArchitectureModules({
  footprint = 'Large',
  heightClass = 'Single',
  customStories = null,
  stories: storiesParam = null,
  frame = 'Standard',
  isMobile = false,
  mobileTaxMode = 'integral',
  mastercraftBonus = 0,
  vftMode = 'None',
  extraForms,
  vftForms
} = {}) {
  const resolvedStoriesInput = customStories ?? storiesParam;
  const resolvedHeightClass = deriveHeightClassFromStories(resolvedStoriesInput, heightClass);
  const footprintDef = ARCHITECTURE_FOOTPRINTS[footprint] || ARCHITECTURE_FOOTPRINTS.Large;
  const heightDef = HEIGHT_CLASSES[resolvedHeightClass] || HEIGHT_CLASSES.Single;
  const frameDef = ARCHITECTURE_FRAME_TYPES[frame] || ARCHITECTURE_FRAME_TYPES.Standard;

  const stories = resolvedStoriesInput !== null && resolvedStoriesInput !== undefined && !isNaN(resolvedStoriesInput)
    ? Number(resolvedStoriesInput)
    : heightDef.stories;

  const frameModMult = frameDef.moduleMult ?? 1.0;
  const rawModules = footprintDef.baseModules * stories * frameModMult + Number(mastercraftBonus || 0);

  // LAW-60 Mutually Exclusive 20% Mobile Structure Tax:
  // 'integral' reserves ceil(20%) Modules (or max(0.05 Mod, 20%) < 1.0 Mod) with 0 Credit surcharge;
  // 'retrofit' (Civil Undercarriage Retrofit) preserves 100% interior Modules and applies +20% Credit surcharge instead.
  const isRetrofit = String(mobileTaxMode || 'integral').toLowerCase().includes('retrofit');
  const mobileTax = isMobile && !isRetrofit
    ? (rawModules >= 1 ? Math.max(1, Math.ceil(rawModules * 0.20)) : Math.max(0.05, Number((rawModules * 0.20).toFixed(3))))
    : 0;

  // Architectural VFT: -10% Modules per extra form
  const resolvedExtraForms = extraForms !== undefined && extraForms !== null
    ? Math.max(0, Number(extraForms) || 0)
    : (vftForms !== undefined && vftForms !== null && Number(vftForms) > 1
      ? Number(vftForms) - 1
      : (vftMode && vftMode !== 'None' ? 1 : 0));

  const vftTax = resolvedExtraForms > 0
    ? Number((rawModules * 0.10 * resolvedExtraForms).toFixed(3))
    : 0;

  const usableModules = Number(Math.max(0.001, rawModules - mobileTax - vftTax).toFixed(3));

  return {
    rawModules: Number(rawModules.toFixed(3)),
    mobileTax,
    vftTax,
    extraForms: resolvedExtraForms,
    heightClass: resolvedHeightClass,
    totalModules: usableModules
  };
}

/**
 * Calculates the Mount budget and allocation using the 10:1 UDU Integration Rule (1 Module = 10 Mounts).
 * Scales Armor Plating and Energy Shields by the Structure's Scale Modifier.
 */
export function calculateArchitectureMounts({
  footprint = 'Large',
  stories = 1,
  totalModules = 1,
  usedModules = 0,
  armorPlating = [],
  energyShields = [],
  structuralWeapons = [],
  sensorsAndAux = []
} = {}) {
  const footprintDef = ARCHITECTURE_FOOTPRINTS[footprint] || ARCHITECTURE_FOOTPRINTS.Large;
  const scaleMod = footprintDef.scaleMod || 1.0;
  const safeStories = Math.max(1, Math.round(Number(stories) || 1));
  const envelopeScale = scaleMod * safeStories;

  // Unspent modules converted to mounts (1 Module = 10 Mounts)
  const unspentModules = Math.max(0, totalModules - usedModules);
  const totalMounts = Number((unspentModules * 10).toFixed(2));

  let usedMounts = 0;

  // Scaled Armor Plating (mountBaseMult * envelopeScale per LAW-61)
  if (Array.isArray(armorPlating)) {
    for (const item of armorPlating) {
      const id = typeof item === 'string' ? item : item.id;
      const count = typeof item === 'object' && item.count ? Number(item.count) : 1;
      const def = ARCHITECTURE_HARDPOINTS_ARMOR.find(a => a.id === id || a.name === id);
      if (def) {
        usedMounts += (def.mountBaseMult * envelopeScale) * count;
      }
    }
  }

  // Scaled Energy Shields (mountBaseMult * envelopeScale per LAW-61)
  if (Array.isArray(energyShields)) {
    for (const item of energyShields) {
      const id = typeof item === 'string' ? item : item.id;
      const count = typeof item === 'object' && item.count ? Number(item.count) : 1;
      const def = ARCHITECTURE_HARDPOINTS_ARMOR.find(a => a.id === id || a.name === id);
      if (def) {
        usedMounts += (def.mountBaseMult * envelopeScale) * count;
      }
    }
  }

  // Structural Weapon Emplacements
  if (Array.isArray(structuralWeapons)) {
    for (const item of structuralWeapons) {
      const id = typeof item === 'string' ? item : item.id;
      const count = typeof item === 'object' && item.count ? Number(item.count) : 1;
      const def = ARCHITECTURE_HARDPOINTS_WEAPONS.find(w => w.id === id || w.name === id);
      if (def) {
        usedMounts += (def.mounts || 1) * count;
      } else if (typeof item === 'object' && item.mounts) {
        usedMounts += Number(item.mounts) * count;
      }
    }
  }

  // Sensors & Auxiliary Systems
  if (Array.isArray(sensorsAndAux)) {
    for (const item of sensorsAndAux) {
      const id = typeof item === 'string' ? item : item.id;
      const count = typeof item === 'object' && item.count ? Number(item.count) : 1;
      const def = ARCHITECTURE_HARDPOINTS_SENSORS.find(s => s.id === id || s.name === id);
      if (def) {
        usedMounts += (def.mounts || 1) * count;
      }
    }
  }

  const remainingMounts = Number((totalMounts - usedMounts).toFixed(2));
  const isOverBudget = usedMounts > totalMounts;

  return {
    totalMounts,
    usedMounts: Number(usedMounts.toFixed(2)),
    remainingMounts,
    isOverBudget,
    scaleMod
  };
}

/**
 * Calculates the final Crafting/Engineering DC for Architecture.
 * Applies the Highest Complexity Rule (DC Stacking):
 * If any installed module, hardpoint, propulsion system, or generator has a DC
 * higher than the building's calculated baseline DC, the base DC is elevated to match.
 */
export function calculateArchitectureDC({
  footprint = 'Large',
  heightClass = 'Single',
  customStories = null,
  stories = null,
  frame = 'Standard',
  tl = 3,
  environment = 'Standard',
  specializedModules = [],
  armorPlating = [],
  energyShields = [],
  structuralWeapons = [],
  sensorsAndAux = [],
  propulsion = null,
  generators = [],
  uduCompression = null,
  vftMode = 'None',
  skin = null,
  isRare = false,
  baseDC = null
} = {}) {
  const resolvedStories = customStories ?? stories;
  const resolvedHeightClass = deriveHeightClassFromStories(resolvedStories, heightClass);
  const footprintDef = ARCHITECTURE_FOOTPRINTS[footprint] || ARCHITECTURE_FOOTPRINTS.Large;
  const heightDef = HEIGHT_CLASSES[resolvedHeightClass] || HEIGHT_CLASSES.Single;
  const frameDef = ARCHITECTURE_FRAME_TYPES[frame] || ARCHITECTURE_FRAME_TYPES.Standard;
  const matDef = ARCHITECTURE_MATERIALS[tl] || ARCHITECTURE_MATERIALS[3];
  const envDef = ENVIRONMENTAL_MODIFIERS[environment] || ENVIRONMENTAL_MODIFIERS.Standard;

  let heightCraftMod = heightDef.craftMod;
  if (environment === 'LowGravity') {
    heightCraftMod = Math.floor(heightCraftMod / 2);
  } else if (environment === 'HighGravity') {
    heightCraftMod = heightCraftMod * 2;
  }

  let runningDC = Number(baseDC !== null && baseDC !== undefined && !isNaN(baseDC) ? baseDC : footprintDef.baseDC);
  runningDC += heightCraftMod + (frameDef.dcMod || 0) + matDef.dcMod + envDef.dcMod;

  // Cultural Architectural Skin modifier
  if (skin && ARCHITECTURAL_CULTURAL_SKINS?.[skin]) {
    runningDC += ARCHITECTURAL_CULTURAL_SKINS[skin].dcMod || 0;
  } else if (skin && MANUFACTURER_SKINS?.[skin]) {
    runningDC += MANUFACTURER_SKINS[skin].dcMod || 0;
  }

  // Architectural VFT mode modifier
  if (vftMode && ARCHITECTURAL_VFT_MODES?.[vftMode]) {
    runningDC += ARCHITECTURAL_VFT_MODES[vftMode].dcMod || 0;
  }

  const shellBaseDC = runningDC;

  // Track Highest Component DC across all installed systems
  let highestComponentDC = 0;
  let highestComponentSource = null;

  const checkComponent = (compDef) => {
    if (compDef && typeof compDef.dc === 'number' && compDef.dc > highestComponentDC) {
      highestComponentDC = compDef.dc;
      highestComponentSource = compDef.name;
    }
  };

  // Facilities
  if (Array.isArray(specializedModules)) {
    for (const mod of specializedModules) {
      const modId = typeof mod === 'string' ? mod : mod.id;
      const modDef = ARCHITECTURE_FACILITIES.find(m => m.id === modId || m.name === modId);
      checkComponent(modDef);
    }
  }

  // Armor Plating & Shields
  const combinedArmor = [...(Array.isArray(armorPlating) ? armorPlating : []), ...(Array.isArray(energyShields) ? energyShields : [])];
  for (const arm of combinedArmor) {
    const armId = typeof arm === 'string' ? arm : arm.id;
    const armDef = ARCHITECTURE_HARDPOINTS_ARMOR.find(a => a.id === armId || a.name === armId);
    checkComponent(armDef);
  }

  // Weapons
  if (Array.isArray(structuralWeapons)) {
    for (const wpn of structuralWeapons) {
      const wpnId = typeof wpn === 'string' ? wpn : wpn.id;
      const wpnDef = ARCHITECTURE_HARDPOINTS_WEAPONS.find(w => w.id === wpnId || w.name === wpnId);
      checkComponent(wpnDef);
    }
  }

  // Sensors & Aux
  if (Array.isArray(sensorsAndAux)) {
    for (const sens of sensorsAndAux) {
      const sensId = typeof sens === 'string' ? sens : sens.id;
      const sensDef = ARCHITECTURE_HARDPOINTS_SENSORS.find(s => s.id === sensId || s.name === sensId);
      checkComponent(sensDef);
    }
  }

  // Propulsion System
  if (propulsion) {
    const propId = typeof propulsion === 'string' ? propulsion : propulsion.id;
    const propDef = ARCHITECTURE_PROPULSION.find(p => p.id === propId || p.name === propId);
    checkComponent(propDef);
  }

  // Core Generators
  if (Array.isArray(generators)) {
    for (const gen of generators) {
      const genId = typeof gen === 'string' ? gen : gen.id;
      const genDef = ARCHITECTURE_CORE_INTERNALS.find(g => g.id === genId || g.name === genId);
      checkComponent(genDef);
    }
  }

  let extraMods = 0;
  // UDU Compression modifiers
  if (uduCompression === 'Efficient') extraMods += 5;
  else if (uduCompression === 'Miniaturized') extraMods += 10;
  else if (uduCompression === 'Integrated') extraMods += 5;

  // Regional rarity
  if (isRare) extraMods += 5;

  const shellDC = Math.max(0, Math.round(shellBaseDC + extraMods));
  const highestRuleApplied = highestComponentDC > runningDC;
  if (highestRuleApplied) {
    runningDC = highestComponentDC;
  }
  runningDC += extraMods;

  const finalDC = Math.max(0, Math.round(runningDC));

  return {
    finalCR: finalDC,
    finalDC,
    shellCR: shellDC,
    shellDC,
    heightClass: resolvedHeightClass,
    highestRuleApplied,
    highestComponentCR: highestComponentDC,
    highestComponentDC,
    highestComponentSource
  };
}

export const calculateArchitectureCR = calculateArchitectureDC;

/**
 * Calculates workforce cooperative construction timeline based on Workforce Productivity Points (PP).
 * Daily PP = Workforce Workers * Math.max(1, (Avg Skill Check - 10) * Tool Multiplier)
 * Days = Credit Value / Daily PP
 */
export function calculateCooperativeConstructionDays({
  creditValue = 1000,
  workforceWorkers = 1,
  avgSkillCheck = 15,
  toolTier = 'industrial'
} = {}) {
  const tierKey = String(toolTier || 'industrial').toLowerCase();
  const tierDef = Array.isArray(TOOL_TIERS)
    ? TOOL_TIERS.find(t => t.id.toLowerCase() === tierKey || t.name.toLowerCase().includes(tierKey))
    : TOOL_TIERS[toolTier];
  const multiplier = tierDef?.multiplier ?? 200;

  const workers = Math.max(1, Number(workforceWorkers || 1));
  const check = Number(avgSkillCheck || 15);
  const netSkill = Math.max(1, check - 10);
  const dailyPPPerWorker = netSkill * multiplier;
  const totalDailyPP = workers * dailyPPPerWorker;

  const totalDays = Number((creditValue / Math.max(1, totalDailyPP)).toFixed(2));
  const workMonths = (totalDays / 30).toFixed(1);
  const workYears = (totalDays / 365).toFixed(2);

  let formattedTimeline = `${totalDays} Days`;
  if (totalDays > 365) {
    formattedTimeline = `${workYears} Years (${totalDays} Days)`;
  } else if (totalDays > 60) {
    formattedTimeline = `${workMonths} Months (${totalDays} Days)`;
  }

  return {
    totalDays,
    workMonths: Number(workMonths),
    workYears: Number(workYears),
    totalDailyPP,
    formattedTimeline
  };
}

/**
 * Computes tactical combat & integrity metrics.
 */
export function calculateArchitectureCombatMetrics({
  totalSP = 100,
  baseSP = 100,
  tl = 3,
  footprint = 'Large',
  stories = 1,
  armorPlating = [],
  energyShields = [],
  useBareCivilWalls = false,
  hasBulwark = false,
  creditValue = 1000
} = {}) {
  const matDef = ARCHITECTURE_MATERIALS[tl] || ARCHITECTURE_MATERIALS[3];
  const footprintDef = ARCHITECTURE_FOOTPRINTS[footprint] || ARCHITECTURE_FOOTPRINTS.Large;
  const footprintScale = footprintDef.scaleMod || 1.0;
  const safeStories = Math.max(1, Math.round(Number(stories) || 1));
  const bareCivilDr = matDef.bareCivilDr ?? matDef.dr ?? 12;

  // Base Damage Resistance: Bare Civil Walls (2-25) vs Frame DR (5-50)
  const baseShellDr = useBareCivilWalls ? bareCivilDr : (matDef.dr || 20);
  let maxPlatingBaseDr = 0;
  if (Array.isArray(armorPlating)) {
    for (const arm of armorPlating) {
      const id = typeof arm === 'string' ? arm : arm.id;
      const def = ARCHITECTURE_HARDPOINTS_ARMOR.find(a => a.id === id || a.name === id);
      if (def && def.category === 'Physical Plating' && def.dr > 0) {
        maxPlatingBaseDr = Math.max(maxPlatingBaseDr, def.dr);
      }
    }
  }
  const scaledPlatingDr = calculateScaledHullDR(maxPlatingBaseDr, footprintScale);
  const bulwarkBonusDr = hasBulwark ? Math.round(5 * footprintScale) : 0;
  const scaledHullDr = Math.max(baseShellDr, scaledPlatingDr) + bulwarkBonusDr;
  const totalDR = scaledHullDr;

  let maxShieldBaseDr = 0;
  const shieldSources = [
    ...(Array.isArray(energyShields) ? energyShields : []),
    ...(Array.isArray(armorPlating) ? armorPlating.filter((arm) => {
      const id = typeof arm === 'string' ? arm : arm?.id;
      const def = ARCHITECTURE_HARDPOINTS_ARMOR.find(a => a.id === id || a.name === id);
      return def?.category === 'Energy Shield';
    }) : []),
  ];
  for (const sh of shieldSources) {
    const id = typeof sh === 'string' ? sh : sh?.id;
    const def = ARCHITECTURE_HARDPOINTS_ARMOR.find(a => a.id === id || a.name === id);
    if (def && def.dr > 0) {
      maxShieldBaseDr = Math.max(maxShieldBaseDr, def.dr);
    }
  }
  const shieldProfile = calculateScaledShieldProfile({
    baseFieldDr: maxShieldBaseDr,
    scaleMultiplier: footprintScale,
    stories: safeStories,
    baseRegen: tl >= 4 ? 5 : 0,
  });

  // Section Integrity: A 10x10ft section of wall has roughly 10% of the Building's Base SP
  const sectionIntegrity = Math.max(1, Math.round(baseSP * 0.10));
  const breachThreshold = `${sectionIntegrity} SP (after DR)`;

  // Annual Upkeep: 2% of Total Value per year
  const annualUpkeep = Math.round(creditValue * 0.02);

  // Field Repair: 10% SP restored per hour, costing 10% of building value in materials
  const fieldRepairRate = `${Math.round(totalSP * 0.10)} SP / hr`;
  const fieldRepairMaterialCost = Math.round(creditValue * 0.10);

  return {
    total_sp: totalSP,
    total_dr: totalDR,
    bare_civil_dr: bareCivilDr,
    scaled_hull_dr: scaledHullDr,
    scaled_field_dr: shieldProfile.scaledFieldDr,
    shield_mp: shieldProfile.shieldMp,
    shield_regen: shieldProfile.shieldRegen,
    envelope_scale: shieldProfile.envelopeScale,
    section_integrity: sectionIntegrity,
    breach_threshold: breachThreshold,
    annual_upkeep: annualUpkeep,
    field_repair_rate: fieldRepairRate,
    field_repair_material_cost: fieldRepairMaterialCost
  };
}

/**
 * Validates an architectural blueprint against the 99 - Architectural Matrix rules.
 */
export function validateArchitectureBlueprint(formData) {
  const errors = [];
  const warnings = [];

  const footprint = formData.footprint || formData.scale || 'Large';
  const heightClass = formData.height_class || 'Single';
  const frame = formData.frame_type || formData.frame || 'Standard';
  const tl = Number(formData.tl ?? 3);
  const environment = formData.environment || 'Standard';

  const moduleCalc = calculateArchitectureModules({
    footprint,
    heightClass,
    customStories: formData.stories,
    frame,
    isMobile: !!formData.is_mobile,
    mastercraftBonus: formData.mastercraft_bonus || 0
  });

  const totalModules = moduleCalc.totalModules;

  // Compute used modules
  const rawSpecModules = formData.specialized_modules ?? (Array.isArray(formData.modules) ? formData.modules : []);
  const specializedModules = Array.isArray(rawSpecModules) ? rawSpecModules : [];
  let usedModules = 0;
  for (const mod of specializedModules) {
    const modId = typeof mod === 'string' ? mod : mod.id;
    const count = typeof mod === 'object' && mod.count ? Number(mod.count) : 1;
    const modDef = ARCHITECTURE_FACILITIES.find(m => m.id === modId || m.name === modId);
    if (modDef) {
      usedModules += modDef.modules * count;
    }
  }

  if (usedModules > totalModules) {
    errors.push(`Module capacity exceeded: Using ${usedModules} of ${totalModules} available Modules.`);
  }

  // Mount Budget Validation
  const mountCalc = calculateArchitectureMounts({
    footprint,
    totalModules,
    usedModules,
    armorPlating: formData.armor_plating || formData.armor || [],
    energyShields: formData.energy_shields || formData.shields || [],
    structuralWeapons: formData.structural_weapons || formData.weapons || [],
    sensorsAndAux: formData.sensors_and_aux || formData.sensors || []
  });

  if (mountCalc.isOverBudget) {
    errors.push(`Mount hardpoint budget exceeded: Using ${mountCalc.usedMounts} of ${mountCalc.totalMounts} converted Mounts.`);
  }

  // Environmental Hazards Check
  if (environment === 'VacuumToxic') {
    const hasLifeSupport = specializedModules.some(m => {
      const id = typeof m === 'string' ? m : m.id;
      return id === 'life_support' || id === 'enviro_dome';
    });
    if (!hasLifeSupport && tl < 3) {
      warnings.push('Environmental Hazard: Vacuum / Toxic worlds require a Life Support module on TL 0-2 structures.');
    }
  }

  if (environment === 'AquaticPressure') {
    warnings.push('Sub-Aquatic Hazard: Pressure Hull reinforcement required (+5 DC, +50% cost).');
  }

  // Tech Level Gating Warnings
  for (const mod of specializedModules) {
    const modId = typeof mod === 'string' ? mod : mod.id;
    const modDef = ARCHITECTURE_FACILITIES.find(m => m.id === modId || m.name === modId);
    if (modDef && modDef.tl > tl) {
      warnings.push(`Tech Level Notice: "${modDef.name}" is TL${modDef.tl}, exceeding structure's TL${tl}.`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    moduleCalc,
    mountCalc
  };
}

/**
 * Computes full persistent metadata for Architecture on save.
 * Uses Disconnected Module Credit Sum (Shell Cr + sum(Module Cr)) and auto-derives height_class from stories.
 */
export function computeArchitectureStats(formData = {}) {
  const footprint = formData.footprint || formData.scale || 'Large';
  const heightClass = deriveHeightClassFromStories(formData.stories, formData.height_class || 'Single');
  const frame = formData.frame_type || formData.frame || 'Standard';
  const tl = Number(formData.tl ?? 3);
  const environment = formData.environment || 'Standard';
  const skin = formData.cultural_skin || formData.skin || formData.faction_skin || null;
  const vftMode = formData.vft_mode || 'None';
  const envDef = ENVIRONMENTAL_MODIFIERS[environment] || ENVIRONMENTAL_MODIFIERS.Standard;
  const footprintDef = ARCHITECTURE_FOOTPRINTS[footprint] || ARCHITECTURE_FOOTPRINTS.Large;

  const totalSP = calculateArchitectureSP({
    footprint,
    heightClass,
    customStories: formData.stories,
    tl,
    frame,
    bulwarkBonus: formData.bulwark_bonus || 0,
    skin
  });

  const mobileTaxMode = formData.mobile_tax_mode || 'integral';
  const moduleCalc = calculateArchitectureModules({
    footprint,
    heightClass,
    customStories: formData.stories,
    frame,
    isMobile: !!formData.is_mobile,
    mobileTaxMode,
    mastercraftBonus: formData.mastercraft_bonus || 0,
    vftMode,
    extraForms: formData.extra_forms ?? formData.extraForms,
    vftForms: formData.vft_forms ?? formData.vftForms
  });

  const totalModules = moduleCalc.totalModules;

  const specializedModules = formData.specialized_modules || formData.modules || [];
  let usedModules = 0;
  let moduleCredits = 0;
  if (Array.isArray(specializedModules)) {
    for (const mod of specializedModules) {
      const modId = typeof mod === 'string' ? mod : mod.id;
      const count = typeof mod === 'object' && mod.count ? Number(mod.count) : 1;
      const modDef = ARCHITECTURE_FACILITIES.find(m => m.id === modId || m.name === modId);
      if (modDef) {
        usedModules += modDef.modules * count;
        moduleCredits += calculateCreditValue(modDef.dc) * count;
      } else if (typeof mod === 'object' && (mod.dc !== undefined || mod.cr !== undefined)) {
        moduleCredits += calculateCreditValue(mod.dc ?? mod.cr) * count;
      }
    }
  }

  const armorPlating = formData.armor_plating || formData.armor || [];
  const energyShields = formData.energy_shields || formData.shields || [];
  const structuralWeapons = formData.structural_weapons || formData.weapons || [];
  const sensorsAndAux = formData.sensors_and_aux || formData.sensors || [];
  const generators = formData.generators || formData.power_generators || [];
  const propulsion = formData.propulsion || formData.propulsion_type || null;

  const resolvedStories = (formData.stories !== null && formData.stories !== undefined && formData.stories !== '' && !isNaN(formData.stories))
    ? Math.max(1, Math.round(Number(formData.stories)))
    : (HEIGHT_CLASSES[heightClass]?.stories || 1);
  const envelopeScale = (footprintDef.scaleMod || 1.0) * resolvedStories;

  for (const arm of [...(Array.isArray(armorPlating) ? armorPlating : []), ...(Array.isArray(energyShields) ? energyShields : [])]) {
    const armId = typeof arm === 'string' ? arm : arm?.id;
    const count = typeof arm === 'object' && arm?.count ? Number(arm.count) : 1;
    const armDef = ARCHITECTURE_HARDPOINTS_ARMOR.find(a => a.id === armId || a.name === armId);
    if (armDef) {
      const unitCredits = calculateCreditValue(armDef.dc) * count;
      moduleCredits += (armDef.mountBaseMult > 0 || armDef.isClassAEnvelope)
        ? Math.round(unitCredits * envelopeScale)
        : unitCredits;
    }
  }

  if (Array.isArray(structuralWeapons)) {
    for (const wpn of structuralWeapons) {
      const wpnId = typeof wpn === 'string' ? wpn : wpn?.id;
      const count = typeof wpn === 'object' && wpn?.count ? Number(wpn.count) : 1;
      const wpnDef = ARCHITECTURE_HARDPOINTS_WEAPONS.find(w => w.id === wpnId || w.name === wpnId);
      if (wpnDef) {
        moduleCredits += calculateCreditValue(wpnDef.dc) * count;
      }
    }
  }

  if (Array.isArray(sensorsAndAux)) {
    for (const sens of sensorsAndAux) {
      const sensId = typeof sens === 'string' ? sens : sens?.id;
      const count = typeof sens === 'object' && sens?.count ? Number(sens.count) : 1;
      const sensDef = ARCHITECTURE_HARDPOINTS_SENSORS.find(s => s.id === sensId || s.name === sensId);
      if (sensDef) {
        moduleCredits += calculateCreditValue(sensDef.dc) * count;
      }
    }
  }

  if (propulsion) {
    const propId = typeof propulsion === 'string' ? propulsion : propulsion?.id;
    const propDef = ARCHITECTURE_PROPULSION.find(p => p.id === propId || p.name === propId);
    if (propDef) {
      moduleCredits += calculateCreditValue(propDef.dc);
    }
  }

  if (Array.isArray(generators)) {
    for (const gen of generators) {
      const genId = typeof gen === 'string' ? gen : gen?.id;
      const genDef = ARCHITECTURE_CORE_INTERNALS.find(g => g.id === genId || g.name === genId);
      if (genDef) {
        moduleCredits += calculateCreditValue(genDef.dc);
      }
    }
  }

  const mountCalc = calculateArchitectureMounts({
    footprint,
    stories: resolvedStories,
    totalModules,
    usedModules,
    armorPlating,
    energyShields,
    structuralWeapons,
    sensorsAndAux
  });

  const dcResult = calculateArchitectureDC({
    footprint,
    heightClass,
    customStories: formData.stories,
    frame,
    tl,
    environment,
    specializedModules,
    armorPlating,
    energyShields,
    structuralWeapons,
    sensorsAndAux,
    propulsion,
    generators,
    uduCompression: formData.udu_compression,
    vftMode,
    skin,
    isRare: !!formData.is_rare,
    baseDC: formData.base_cr ?? formData.base_dc
  });

  const formulaDC = dcResult.finalDC;
  const hasExplicitArchDC =
    formData.base_dc === undefined &&
    formData.base_cr === undefined &&
    (formData.craft_dc !== undefined || formData.design_dc !== undefined || formData.craft_cr !== undefined);
  const finalDC = hasExplicitArchDC
    ? Number(formData.craft_dc ?? formData.design_dc ?? formData.craft_cr)
    : formulaDC;
  const shellDC = hasExplicitArchDC ? finalDC : (dcResult.shellDC ?? finalDC);

  // If the user checked VacuumToxic and TL < 3, or Aquatic, cost multipliers apply
  let costMult = envDef.costMult || 1.0;
  if (environment === 'VacuumToxic' && tl >= 3) {
    costMult = 1.0; // Free at TL3+
  }

  const shellCreditValue = Math.round(calculateCreditValue(shellDC, formData.micro_mods ?? formData.microMods ?? 0) * costMult);
  const isMobileRetrofit = !!formData.is_mobile && moduleCalc.mobileTax === 0;
  const mobileRetrofitCredits = isMobileRetrofit ? Math.round(shellCreditValue * 0.20) : 0;
  const adjustedCreditValue = shellCreditValue + mobileRetrofitCredits + Math.round(moduleCredits * costMult);
  const materialCost = calculateMaterialCost(adjustedCreditValue);

  const cooperativeTimeline = calculateCooperativeConstructionDays({
    creditValue: adjustedCreditValue,
    workforceWorkers: formData.workforce_workers || 10,
    avgSkillCheck: formData.workforce_skill || 15,
    toolTier: formData.tool_tier || 'industrial'
  });

  const combatMetrics = calculateArchitectureCombatMetrics({
    totalSP,
    baseSP: footprintDef.baseSP,
    tl,
    footprint,
    stories: resolvedStories,
    armorPlating,
    energyShields,
    useBareCivilWalls: !!formData.use_bare_civil_walls,
    hasBulwark: !!formData.has_bulwark || Number(formData.bulwark_bonus || 0) > 0,
    creditValue: adjustedCreditValue
  });

  const validation = validateArchitectureBlueprint({ ...formData, height_class: heightClass });

  // Tactical Speed for Mobile Structures
  let tacticalSpeed = null;
  if (formData.is_mobile && propulsion) {
    const propId = typeof propulsion === 'string' ? propulsion : propulsion.id;
    const propDef = ARCHITECTURE_PROPULSION.find(p => p.id === propId || p.name === propId);
    if (propDef) {
      const scaledSpeed = Math.round(propDef.baseSpeed * (footprintDef.scaleMod || 1.0));
      tacticalSpeed = `${scaledSpeed} ft/rnd (${propDef.handling})`;
    }
  }

  return {
    final_cr: finalDC,
    final_dc: finalDC,
    craft_cr: finalDC,
    craft_dc: finalDC,
    shell_cr: shellDC,
    shell_dc: shellDC,
    height_class: heightClass,
    highest_rule_applied: dcResult.highestRuleApplied,
    highest_component_source: dcResult.highestComponentSource,
    shell_credits: shellCreditValue,
    module_credits: Math.round(moduleCredits * costMult),
    credit_value: adjustedCreditValue,
    material_cost: materialCost,
    ws_threshold: finalDC,
    complexity_tier: getComplexityTier(finalDC),
    total_sp: totalSP,
    dr_rating: combatMetrics.total_dr,
    bare_civil_dr: combatMetrics.bare_civil_dr,
    scaled_hull_dr: combatMetrics.scaled_hull_dr,
    scaled_field_dr: combatMetrics.scaled_field_dr,
    shield_mp: combatMetrics.shield_mp,
    shield_regen: combatMetrics.shield_regen,
    envelope_scale: combatMetrics.envelope_scale,
    total_modules: totalModules,
    raw_modules: moduleCalc.rawModules,
    mobile_tax_modules: moduleCalc.mobileTax,
    vft_tax_modules: moduleCalc.vftTax,
    used_modules: usedModules,
    remaining_modules: Number((totalModules - usedModules).toFixed(2)),
    is_module_overbudget: usedModules > totalModules,
    mount_budget: mountCalc,
    tactical_speed: tacticalSpeed,
    cultural_skin: (skin && ARCHITECTURAL_CULTURAL_SKINS?.[skin]) || null,
    combat_metrics: combatMetrics,
    validation_status: {
      valid: validation.valid,
      errors: validation.errors,
      warnings: validation.warnings
    },
    single_crafter_days: calculateAllCraftingTiers(adjustedCreditValue),
    cooperative_construction: cooperativeTimeline,
    udu_displacement: {
      tier: 'Module',
      count: totalModules
    },
    computed_at: new Date().toISOString()
  };
}

// ═══════════════════════════════════════════════════════════
// 4. MOVEMENT MODES, PACES & COMBAT DYNAMICS ENGINE
// ═══════════════════════════════════════════════════════════

/**
 * Calculates effective movement speed (in feet per round) given a mode, pace, and character traits.
 * 
 * @param {object} params
 * @param {string} [params.mode='ground'] - 'ground' | 'flying' | 'swimming' | 'climbing' | 'burrowing'
 * @param {string} [params.pace='walk'] - Specific pace ID within the mode
 * @param {number} [params.baseWalkSpeed=30] - Base ground walking speed (typically 30 ft)
 * @param {boolean} [params.hasRunner=false] - Possesses the Runner feature (5x Run / 7x Sprint)
 * @param {boolean} [params.hasSwimmer=false] - Possesses the Swimmer feature (1x Swim / 2x Glide / 3x Stroke)
 * @param {boolean} [params.hasClimber=false] - Possesses the Climber feature (1x Climb / 2x Scale / 3x Ascent / 6x Descent)
 * @param {boolean} [params.hasSoar=false] - Possesses the Soar feature (5x Surge / 9x Dive)
 * @param {boolean} [params.isExhausted=false] - Subject to the Exhausted condition (halves all speeds)
 * @returns {object} Calculated movement metrics
 */
export function calculateMovementPace({
  mode = 'ground',
  pace = 'walk',
  baseWalkSpeed = 30,
  hasRunner = false,
  hasSwimmer = false,
  hasClimber = false,
  hasSoar = false,
  isExhausted = false
} = {}) {
  const modeData = MOVEMENT_MODES_AND_PACES[mode] || MOVEMENT_MODES_AND_PACES.ground;
  const paceData = modeData.paces[pace] || Object.values(modeData.paces)[0];

  let multiplier = paceData.multiplier;

  // Apply feature multiplier boosts
  if (mode === 'ground' && hasRunner && (pace === 'running' || pace === 'sprinting')) {
    multiplier = paceData.featureMultiplier || multiplier;
  } else if (mode === 'flying' && hasSoar && (pace === 'surge' || pace === 'diving')) {
    multiplier = paceData.featureMultiplier || multiplier;
  } else if (mode === 'swimming' && hasSwimmer) {
    if (pace === 'swimming') multiplier = 1.0;
    else if (pace === 'glide') multiplier = 2.0;
    else if (pace === 'stroke') multiplier = 3.0;
  } else if (mode === 'climbing' && hasClimber) {
    if (pace === 'easy' || pace === 'moderate' || pace === 'difficult') multiplier = 1.0;
    else if (pace === 'scaling') multiplier = 2.0;
    else if (pace === 'fast_ascent') multiplier = 3.0;
    else if (pace === 'fast_descent') multiplier = 6.0;
  }

  // Base speed for the mode
  let baseSpeedForMode = baseWalkSpeed;
  if (mode === 'flying') baseSpeedForMode = baseWalkSpeed * 2.0;
  else if (mode === 'swimming' || mode === 'climbing') baseSpeedForMode = baseWalkSpeed * 0.5;
  else if (mode === 'burrowing') baseSpeedForMode = baseWalkSpeed * 0.25;

  // Raw speed before condition debuffs
  let rawSpeed = Math.round(baseSpeedForMode * multiplier);

  // Apply Exhausted condition if active
  let finalSpeed = isExhausted ? Math.floor(rawSpeed * 0.5) : rawSpeed;

  return {
    mode: modeData.id,
    mode_name: modeData.name,
    pace: paceData.id,
    pace_name: paceData.name,
    base_walk_speed: baseWalkSpeed,
    multiplier,
    raw_speed_ft: rawSpeed,
    final_speed_ft: finalSpeed,
    speed_mph: Number(((finalSpeed * 10) / 88).toFixed(2)),
    speed_kph: Number((((finalSpeed * 10) / 88) * 1.60934).toFixed(2)),
    action_penalty: paceData.actionPenalty || 0,
    check_dc: paceData.checkDC || null,
    check_skill: paceData.checkSkill || null,
    check_penalty: paceData.checkPenalty || 0,
    stealth_bonus: paceData.stealthBonus || 0,
    condition: isExhausted ? 'Exhausted' : (paceData.condition || null),
    description: paceData.description
  };
}

/**
 * Calculates Aerial Ramming damage and kinetic impact for flyers colliding with targets.
 * 
 * @param {object} params
 * @param {number} [params.flightStage=1] - 1 (Flight) | 2 (Sail) | 3 (Surge/Soar) | 4 (Dive)
 * @param {number} [params.speedFt=60] - Velocity in feet per round
 * @returns {object} Aerial ram collision damage details
 */
export function calculateAerialRamDamage({
  flightStage = 1,
  speedFt = 60
} = {}) {
  const stage = Math.max(1, Math.min(4, Math.round(flightStage)));
  const stageName = FLYING_COMBAT_RULES.flightStages[stage - 1] || 'Flight';
  const stageBonusDice = stage * FLYING_COMBAT_RULES.ramDicePerStage;
  const impactFlatDamage = Math.floor(speedFt / 10) * FLYING_COMBAT_RULES.ramImpactDamagePer10Ft;

  return {
    flight_stage: stage,
    stage_name: stageName,
    speed_ft: speedFt,
    bonus_dice_str: `+${stageBonusDice}d`,
    impact_flat_damage: impactFlatDamage,
    formula: `+${stageBonusDice}d damage + ${impactFlatDamage} kinetic impact damage`,
    applies_to_all_involved: true,
    crash_rules_apply: true
  };
}

/**
 * Evaluates movement fatigue checks and calculates non-lethal vitality loss.
 * 
 * @param {object} params
 * @param {number} params.checkTotal - Total result of Fortitude/Athletics check
 * @param {number} [params.targetDC=15] - Target DC for the fatigue check
 * @returns {object} Fatigue check resolution outcome
 */
export function evaluateMovementFatigue({
  checkTotal,
  targetCR,
  targetDC = 15
} = {}) {
  const resolvedTarget = Number(targetCR ?? targetDC ?? 15);
  const success = checkTotal >= resolvedTarget;
  const missMargin = success ? 0 : resolvedTarget - checkTotal;
  const damagePerMiss = Math.floor(missMargin / 5) * MOVEMENT_FATIGUE_SYSTEM.vitalityDamagePerMissOf5;
  const baseVitalityDamage = success ? 0 : MOVEMENT_FATIGUE_SYSTEM.vitalityDamageFail;
  const totalVitalityLoss = success ? 0 : Math.max(baseVitalityDamage, 1 + damagePerMiss);

  return {
    success,
    check_total: checkTotal,
    target_cr: resolvedTarget,
    target_dc: resolvedTarget,
    miss_margin: missMargin,
    vitality_damage: totalVitalityLoss,
    exhaustion_risk: !success,
    consequence: success
      ? 'Fatigue warded off successfully. Pacing maintained.'
      : `Failed by ${missMargin}. Suffer ${totalVitalityLoss} non-lethal Vitality damage. If Vitality reaches 0, suffer 2 Health damage and become Exhausted (-2 checks, 1/2 speed).`
  };
}

