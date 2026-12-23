// ═══════════════════════════════════════════════════════════
// TANGENT SF RP — PHASE 4 CHARACTER & CREATURE CALCULATION ENGINES
// Pure calculation helpers for Species, NPCs, Companions, Invocations, & Meta-Tech
// ═══════════════════════════════════════════════════════════

import {
  SPECIES_BUDGET_LEVELS,
  SPECIES_TYPES,
  SPECIES_SIZES,
  SPECIES_MOVEMENT_MODES,
  SPECIES_MOVEMENT_BASE_MODES,
  SPECIES_MOVEMENT_ADJUSTERS,
  SPECIES_MOVEMENT_GROUPS,
  SPECIES_MOVEMENT_MODIFICATIONS,
  resolveMovementId,
  SPECIES_TRAITS_BASIC,
  SPECIES_TRAITS_ADVANCED,
  SPECIES_TRAITS_ELITE,
  SPECIES_DISADVANTAGES,
  SPECIES_ATTRIBUTE_MODIFIERS,
  SPECIES_SKILL_MODIFIERS,
  SPECIES_COMPONENT_RULES,
  THREAT_TIER_CHASSIS,
  COMPETENCY_ROLES,
  DESIGNATIONS,
  BOSS_TYPES,
  COMPANION_TYPES,
  COMPANION_FORM_PACKAGES,
  COMPANION_FUNCTION_PACKAGES,
  COMPANION_CONTROL_INTERFACES,
  COMPANION_BOND_FEATURES,
  INVOCATION_DISCIPLINES,
  INVOCATION_BASE_DIFFICULTIES,
  CASTING_TIME_MODIFIERS,
  INVOCATION_RANGE_MODIFIERS,
  INVOCATION_AOE_MODIFIERS,
  INVOCATION_DURATION_MODIFIERS,
  INVOCATION_OTHER_MODIFIERS,
  SKILL_STAGES,
  INVOCATION_SCALING_FORMULAS,
  META_TECH_ENHANCEMENT_TYPES,
  META_TECH_PASSIVE_CATALOG,
  META_TECH_SCALE_AMPLIFICATION,
  META_TECH_SOCKET_LIMITS,
  VITALITY_HEALTH_STRUCTURE_RULES,
  DEATH_AND_DYING_RULES,
  EXPERIENCE_RULES
} from './tangentConstants.js';

import { getHeavySeedSync } from '../utils/omnicortexSeedLoader.js';
import { ALL_CANONICAL_SKILLS, resolveCanonicalSkillAlias } from '../data/skillsData.js';
import { DEFAULT_SPECIES_TRAITS } from '../data/speciesTraitsData.js';
import { DEFAULT_FEATURES } from '../data/featuresData.js';
import { DEFAULT_SPECIES_DISADVANTAGES } from '../data/speciesDisadvantagesData.js';

import {
  calculateCreditValue,
  calculateDCFromCredits,
  resolveItemCostDC,
  calculateMaterialCost,
  calculateAllCraftingTiers,
  getComplexityTier,
  getFinancialStatus
} from './tangentEconEngine.js';

import {
  resolveCatalogItem,
  normalizeTraitString,
  parseSettingLevel,
  resolveIdentityPillarsSettingLevels,
  syncIdentitySettingLevels
} from './tangentIdentityEngine.js';

import {
  resolveAugmentationV6Item
} from './tangentComplexEngines.js';

export {
  parseSettingLevel,
  resolveIdentityPillarsSettingLevels,
  syncIdentitySettingLevels
};

import {
  extractPillarFeatureSets,
  checkItemMatchesPillar,
  getFeatureDiscountedCost
} from '../utils/pillarRecommendations.js';

/**
 * Calculates additive movement speeds and derived tactical paces for a species or entity.
 * Associates speed adjusters with their respective base modes (Ground, Flying, Swimming, Climbing, Burrowing).
 * 
 * @param {Array<string|object>} movementSelections - List of movement IDs/objects
 * @param {string|object} [size='Medium'] - Size category
/**
 * Formats an asset's cost string for the BP/CP economy.
 * If the asset is granted by a package (e.g. species), its used cost is 0,
 * and we display both the 0 used cost and the standalone/unbundled cost as "0 [3] CP" or "0 [3]".
 * 
 * @param {number} usedCost - The actual points charged to the character (0 if included in package)
 * @param {number} standaloneCost - What the asset would have cost without being included in the package
 * @param {string} [unit='CP'] - Cost unit ('CP', 'BP', or empty)
 * @returns {string} Formatted cost string e.g. "0 [3] CP", "5 CP", "0 CP", "-3 CP"
 */
export function formatGrantedCost(usedCost = 0, standaloneCost = 0, unit = 'CP') {
  const unitSuffix = unit ? ` ${unit}` : '';
  if (usedCost === 0 && standaloneCost > 0) {
    return `0 [${standaloneCost}]${unitSuffix}`;
  }
  if (usedCost === 0 && standaloneCost < 0) {
    return `0 [${standaloneCost}]${unitSuffix}`;
  }
  if (usedCost < 0) {
    return `${usedCost}${unitSuffix}`;
  }
  return `${usedCost}${unitSuffix}`;
}

/**
 * Calculates additive movement speeds and derived tactical paces for a species or entity.
 * Associates speed adjusters with their respective base modes (Ground, Flying, Swimming, Climbing, Burrowing).
 * 
 * @param {Array<string|object>} movementSelections - List of movement IDs/objects
 * @param {string|object} [size='Medium'] - Size category
 * @returns {object} Calculated additive speeds, formatted string, itemized breakdowns, and total movement BP
 */
export function calculateSpeciesSpeeds(movementSelections = ['normal'], size = 'Medium') {
  const modesList = Array.isArray(movementSelections) ? movementSelections : [movementSelections];
  const sizeObj = typeof size === 'object' && size !== null
    ? size
    : (Object.values(SPECIES_SIZES).find(
        s => s.id.toLowerCase() === String(size || 'Medium').toLowerCase() ||
             s.name.toLowerCase() === String(size || 'Medium').toLowerCase()
      ) || SPECIES_SIZES.Medium);
  const sizeMultiplier = Number(sizeObj?.speedMult ?? 1);
  const sizeSpeedMod = Number(sizeObj?.speedMod ?? 0);

  const activeBaseModes = new Map(); // target_mode -> base mode def
  const activeAdjusters = [];

  for (const mItem of modesList) {
    if (!mItem) continue;
    const rawId = typeof mItem === 'object' ? (mItem.id || mItem.name) : String(mItem);
    const resolvedId = resolveMovementId(rawId);
    const cleanId = resolvedId.toLowerCase().replace(/^species_movement-/, '').replace(/^movement-/, '').replace(/-/g, '_');
    const rawLower = rawId.toLowerCase().trim();
    const resolvedLower = resolvedId.toLowerCase().trim();

    // 1. Check BASE_MODES
    const baseMatch = SPECIES_MOVEMENT_BASE_MODES.find(b => {
      const bId = b.id.toLowerCase();
      const bName = b.name.toLowerCase();
      const bBaseName = bName.replace(/\s*\(.*\)/, '').trim();
      return b.id === rawId || b.id === resolvedId || bId === cleanId || bId === resolvedLower ||
        bName === rawLower || bBaseName === rawLower ||
        bName === resolvedLower || bBaseName === resolvedLower ||
        bName.startsWith(rawLower) || (rawLower.length > 3 && bBaseName.startsWith(rawLower));
    });

    // 2. Check ADJUSTERS
    const adjMatch = SPECIES_MOVEMENT_ADJUSTERS.find(a => {
      const aId = a.id.toLowerCase();
      const aName = a.name.toLowerCase();
      const aBaseName = aName.replace(/\s*\(.*\)/, '').trim();
      return a.id === rawId || a.id === resolvedId || aId === cleanId || aId === resolvedLower ||
        aName === rawLower || aBaseName === rawLower ||
        aName === resolvedLower || aBaseName === resolvedLower ||
        aName.startsWith(rawLower) || (rawLower.length > 3 && aBaseName.startsWith(rawLower));
    });

    if (baseMatch) {
      const target = baseMatch.target_mode || 'Ground';
      if (!activeBaseModes.has(target) || (baseMatch.base_speed || 0) > (activeBaseModes.get(target).base_speed || 0)) {
        activeBaseModes.set(target, baseMatch);
      }
    } else if (adjMatch) {
      activeAdjusters.push(adjMatch);
    } else {
      const fallback = SPECIES_MOVEMENT_MODES.find(f => {
        const fId = f.id.toLowerCase();
        const fName = f.name.toLowerCase();
        const fBaseName = fName.replace(/\s*\(.*\)/, '').trim();
        return f.id === rawId || f.id === resolvedId || fId === cleanId || fId === resolvedLower ||
          fName === rawLower || fBaseName === rawLower || fName === resolvedLower || fBaseName === resolvedLower;
      });
      if (fallback) {
        if (fallback.category === 'Mode' || fallback.base_speed !== undefined) {
          activeBaseModes.set(fallback.target_mode || 'Ground', fallback);
        } else {
          activeAdjusters.push(fallback);
        }
      }
    }
  }

  // Ensure default Ground mode if none specified
  if (activeBaseModes.size === 0) {
    activeBaseModes.set('Ground', SPECIES_MOVEMENT_BASE_MODES[0]);
  }

  const speeds = {};
  const formattedParts = [];
  const itemized = [];
  let totalMovementBP = 0;

  activeBaseModes.forEach((baseMode, targetMode) => {
    let baseSpeed = Number(baseMode.base_speed || baseMode.speed || 30);
    const modeBP = Number(baseMode.bp || 0);
    totalMovementBP += modeBP;

    // Filter adjusters targeting this mode
    const modeAdjusters = activeAdjusters.filter(a => (a.target_mode || 'Ground') === targetMode);
    let speedDelta = 0;
    const appliedNotes = [];

    modeAdjusters.forEach(adj => {
      const delta = Number(adj.speed_modifier ?? adj.speedMod ?? 0);
      speedDelta += delta;
      const adjBP = Number(adj.bp || 0);
      totalMovementBP += adjBP;
      if (delta !== 0) {
        appliedNotes.push(`${adj.name.replace(/\s*\(\+?\-?\d+\s*ft.*\)/i, '')} ${delta > 0 ? `+${delta}` : delta} ft`);
      } else {
        appliedNotes.push(adj.name);
      }
    });

    const subMediumPenalty = sizeSpeedMod < 0 ? sizeSpeedMod : 0;
    let finalSpeed = Math.max(5, baseSpeed + speedDelta + subMediumPenalty);
    const hasStrongFlyer = modeAdjusters.some(
      a => a.id === 'movement-strong-flyer' || a.id === 'strong_flyer' || String(a.name || '').toLowerCase().includes('strong flyer')
    );
    let effectiveSizeMult = sizeMultiplier > 1 ? sizeMultiplier : 1;
    if (targetMode === 'Flying' && hasStrongFlyer) {
      effectiveSizeMult += 1;
    }
    if (effectiveSizeMult > 1 && ['Ground', 'Flying', 'Swimming', 'Climbing', 'Burrowing'].includes(targetMode)) {
      finalSpeed *= effectiveSizeMult;
    }

    const key = targetMode.toLowerCase();
    speeds[key] = finalSpeed;

    const breakdownText = appliedNotes.length > 0 
      ? ` (${baseMode.name.replace(/\s*\(.*\)/, '')} ${baseSpeed} ft + ${appliedNotes.join(', ')})`
      : '';
    formattedParts.push(`${targetMode} ${finalSpeed} ft${breakdownText}`);

    itemized.push({
      mode: targetMode,
      id: baseMode.id,
      name: baseMode.name,
      baseSpeed,
      speedDelta,
      finalSpeed,
      adjusters: modeAdjusters.map(a => ({ id: a.id, name: a.name, speedMod: a.speed_modifier ?? a.speedMod ?? 0, bp: a.bp })),
      bp: modeBP + modeAdjusters.reduce((s, a) => s + Number(a.bp || 0), 0),
      description: baseMode.description || ''
    });
  });

  // Include general unassigned adjusters
  const unassignedAdjusters = activeAdjusters.filter(a => !activeBaseModes.has(a.target_mode || 'Ground'));
  unassignedAdjusters.forEach(ua => {
    totalMovementBP += Number(ua.bp || 0);
    itemized.push({
      mode: ua.target_mode || 'General',
      id: ua.id,
      name: ua.name,
      bp: Number(ua.bp || 0),
      isUtility: true,
      description: ua.description || ''
    });
  });

  return {
    speeds,
    speedsFormatted: formattedParts.join(', '),
    itemized,
    totalMovementBP
  };
}

// ═══════════════════════════════════════════════════════════
// 1. SPECIES FORGE & BUILD ENGINE (PLAN 23 & CANONICAL CODEX)
// ═══════════════════════════════════════════════════════════

/**
 * Calculates total Build Points (BP) used and budget remaining for a Species.
 * Handles both parameter objects and raw catalog/custom species documents.
 * 
 * @param {object} params
 * @param {string|Array<string>} [params.type] - Species type ID (Aberration, Beast, etc.)
 * @param {string|Array<string>} [params.size] - Size category ID (Diminutive to Huge)
 * @param {Array<string|object>} [params.movementModes] - Selected movement mode IDs
 * @param {object} [params.attributes] - Attribute bonuses/penalties { str, agi, sta, int, wis, cha }
 * @param {number} [params.skillBundles] - Number of +5 Skill Point bundles (5 BP each)
 * @param {Array<string|object>} [params.traits] - Selected traits (Basic 1 BP, Advanced 2 BP, Elite 4 BP)
 * @param {Array<string|object>} [params.disadvantages] - Selected disadvantages (refund BP)
 * @param {string} [params.budgetLevel] - Budget level ID ('Standard', 'Advanced', 'Monster')
 * @returns {object} Total BP breakdown, itemized components, and budget validation
 */
export function calculateSpeciesBP(params = {}) {
  const modsArray = Array.isArray(params.modifiers) ? params.modifiers : [];

  // Normalize parameters
  let type = params.type || params.species_type || 'Humanoid';
  let size = params.size || params.species_size || 'Medium';
  let movementModes = (Array.isArray(params.movement) && params.movement.length > 0)
    ? params.movement
    : (params.movementModes || params.movement_modes || params.movement || ['normal']);
  let attributes = {};
  let skillBundles = params.skillBundles ?? params.skill_bundles ?? 0;
  const defaultSpecies = getHeavySeedSync('species');
  const canonicalSeed = (!params.isCustom && !params.is_custom && Array.isArray(defaultSpecies))
    ? defaultSpecies.find(
        s =>
          (params.id && String(s.id).toLowerCase().trim() === String(params.id).toLowerCase().trim()) ||
          (params.name && String(s.name).toLowerCase().trim() === String(params.name).toLowerCase().trim())
      )
    : null;
  const canonicalHasZeroTraits = Boolean(canonicalSeed && Array.isArray(canonicalSeed.traits) && canonicalSeed.traits.length === 0);
  const primaryTraitsList = canonicalHasZeroTraits
    ? []
    : (Array.isArray(params.traits) && params.traits.length > 0)
      ? params.traits
      : (Array.isArray(params.species_traits) ? params.species_traits : []);
  const rawTraits = [
    ...primaryTraitsList,
    ...(Array.isArray(params.inherent_traits) ? params.inherent_traits : [])
  ];
  // Legacy support: ONLY include items from inherent_features in traits if they explicitly represent a species trait
  if (Array.isArray(params.inherent_features)) {
    params.inherent_features.forEach(item => {
      const id = typeof item === 'object' ? (item.id || item.name || '') : String(item);
      if (id.startsWith('trait-') || id.toLowerCase().includes('trait')) {
        rawTraits.push(item);
      }
    });
  }
  const stripCategoryPrefix = (str) => String(str || '')
    .toLowerCase()
    .trim()
    .replace(/^trait-species-/, '')
    .replace(/^(trait|feature|ability|discipline|physical|defensive|special|combat|sensory|general|meta|karma|skill|social)[-_]/, '')
    .replace(/-/g, '_');

  const seenTraitKeys = new Set();
  const seenTraitSlugs = new Set();
  const traits = [];
  rawTraits.forEach(item => {
    const rawId = typeof item === 'object' ? (item.id || item.code || item.name || '') : String(item);
    const cleanKey = rawId.toLowerCase().trim().replace(/^trait-species-/, '').replace(/^trait-/, '').replace(/-/g, '_');
    const cleanSlug = stripCategoryPrefix(rawId);
    if (cleanKey && !seenTraitKeys.has(cleanKey)) {
      seenTraitKeys.add(cleanKey);
      if (cleanSlug) seenTraitSlugs.add(cleanSlug);
      traits.push(item);
    }
  });

  const rawDisadvantages = [
    ...(Array.isArray(params.disadvantages) ? params.disadvantages : []),
    ...(Array.isArray(params.inherent_disadvantages) ? params.inherent_disadvantages : []),
    ...(Array.isArray(params.hindrances) ? params.hindrances : []),
    ...(Array.isArray(params.flaws) ? params.flaws : []),
    ...modsArray.filter(m => m && m.type === 'disadvantage').map(m => m.target || m.name || m.id).filter(Boolean)
  ];
  const seenDisKeys = new Set();
  const disadvantages = [];
  rawDisadvantages.forEach(item => {
    const rawId = typeof item === 'object' ? (item.id || item.code || item.name || '') : String(item);
    const cleanKey = rawId.toLowerCase().trim().replace(/^disadvantage-species-/, '').replace(/^disadvantage-/, '').replace(/^hindrance-/, '').replace(/-/g, '_');
    if (cleanKey && !seenDisKeys.has(cleanKey)) {
      seenDisKeys.add(cleanKey);
      disadvantages.push(item);
    }
  });

  let budgetLevel = params.budgetLevel || params.budget_level || 'Standard';

  // Normalize type
  if (Array.isArray(type) && type.length > 0) {
    type = type[0];
  }
  if (typeof type === 'string') {
    type = type.replace(/^species_type-/, '').trim();
    type = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
  }

  // Normalize size
  if (Array.isArray(size) && size.length > 0) {
    size = size[0];
  }
  if (typeof size === 'string') {
    size = size.replace(/^species_size-/, '').trim();
    size = size.charAt(0).toUpperCase() + size.slice(1).toLowerCase();
  }

  // Normalize movement modes
  if (!Array.isArray(movementModes)) {
    movementModes = [movementModes];
  }
  movementModes = movementModes.map(m => {
    if (typeof m === 'string') {
      const clean = m.replace(/^species_movement-/, '').replace(/-trait$/, '').trim().toLowerCase();
      if (clean === 'bipedal' || clean === 'normal' || clean === 'standard') return 'normal';
      if (clean === 'flight_basic' || clean === 'basic flight') return 'flight_basic';
      if (clean === 'swim' || clean === 'swimming') return 'swim';
      if (clean === 'burrow' || clean === 'burrowing') return 'burrow';
      if (clean === 'climb' || clean === 'climber') return 'climber';
      if (clean === 'gliding' || clean === 'gliding_wings' || clean === 'gliding wings') return 'gliding';
      return m;
    }
    return m?.id || 'normal';
  });

  // Resolve Fixed Attribute Modifiers without double-counting duplicate representations
  const addAttrVal = (targetObj, keyStr, rawVal) => {
    const key = String(keyStr || '').toLowerCase().trim();
    const val = Number(rawVal || 0);
    if (!val || isNaN(val)) return;
    if (key.startsWith('str')) targetObj.str = (targetObj.str || 0) + val;
    else if (key.startsWith('agi') || key.startsWith('dex')) targetObj.agi = (targetObj.agi || 0) + val;
    else if (key.startsWith('sta') || key.startsWith('con')) targetObj.sta = (targetObj.sta || 0) + val;
    else if (key.startsWith('int')) targetObj.int = (targetObj.int || 0) + val;
    else if (key.startsWith('wis')) targetObj.wis = (targetObj.wis || 0) + val;
    else if (key.startsWith('cha')) targetObj.cha = (targetObj.cha || 0) + val;
  };

  if (params.attributes && typeof params.attributes === 'object') {
    Object.entries(params.attributes).forEach(([k, v]) => addAttrVal(attributes, k, v));
  }
  const hasAttrsFromMap = Object.values(attributes).some(v => Number(v || 0) !== 0);

  if (!hasAttrsFromMap) {
    const hasFlatBonusAttrs = ['bonus_str', 'bonus_agi', 'bonus_sta', 'bonus_int', 'bonus_wis', 'bonus_cha']
      .some(k => Number(params[k] || 0) !== 0);
    if (hasFlatBonusAttrs) {
      addAttrVal(attributes, 'str', params.bonus_str);
      addAttrVal(attributes, 'agi', params.bonus_agi);
      addAttrVal(attributes, 'sta', params.bonus_sta);
      addAttrVal(attributes, 'int', params.bonus_int);
      addAttrVal(attributes, 'wis', params.bonus_wis);
      addAttrVal(attributes, 'cha', params.bonus_cha);
    } else {
      const attrModList = (Array.isArray(params.attribute_modifiers) && params.attribute_modifiers.length > 0)
        ? params.attribute_modifiers
        : (Array.isArray(params.inherent_attribute_modifiers) && params.inherent_attribute_modifiers.length > 0)
        ? params.inherent_attribute_modifiers
        : modsArray.filter(m => m && m.type === 'attribute' && m.mode === 'inherent');
      attrModList.forEach(mod => {
        if (!mod) return;
        addAttrVal(attributes, mod.attribute || mod.attr || mod.target, mod.bonus ?? mod.value ?? 0);
      });
    }
  }

  // Resolve Flexible Attribute Pool Points (5 CP per primary/physical/mental/any attribute point, 1 CP per sub-attribute point)
  let attrPoolPrimaryPts = Number(params.bonus_attribute_points || 0) +
    Number(params.bonus_attribute_points_physical || 0) +
    Number(params.bonus_attribute_points_mental || 0) +
    Number(params.bonus_attribute_points_primary || 0);
  const attrPoolSubPts = Number(params.bonus_attribute_points_sub || 0);
  if (attrPoolPrimaryPts === 0 && attrPoolSubPts === 0) {
    modsArray.filter(m => m && m.type === 'attribute' && m.mode === 'bonus_pool').forEach(m => {
      const targetStr = String(m.target || '').toLowerCase();
      if (targetStr.includes('sub')) {
        // handled if sub pool
      } else {
        attrPoolPrimaryPts += Number(m.value || m.bonus || 0);
      }
    });
  }
  const attributePoolBP = (attrPoolPrimaryPts * 5) + (attrPoolSubPts * 1);

  // Support skill points & skill pools from skillBundles, bonus_skills, bonus_skill_points, skillPoints, skill_points, or modifiers
  let skillPoolPoints = 0;
  if (Number(skillBundles) > 0) {
    skillPoolPoints = Number(skillBundles) * 5;
  } else {
    let rawPoints = params.bonus_skills ?? params.bonus_skill_points ?? params.skillPoints ?? params.skill_points;
    if (rawPoints === undefined || rawPoints === null) {
      const modSkillPools = modsArray.filter(m => m && m.type === 'skill' && m.mode === 'bonus_pool');
      if (modSkillPools.length > 0) {
        rawPoints = modSkillPools.reduce((sum, m) => sum + Number(m.value || m.bonus || 0), 0);
      }
    }
    if (rawPoints !== undefined && rawPoints !== null) {
      const numPoints = Number(rawPoints);
      if (!isNaN(numPoints) && numPoints > 0) {
        skillPoolPoints = numPoints;
        skillBundles = Math.floor(numPoints / 5);
      }
    }
  }

  // 1. Species Type BP (Multi-Type Support & Duplicate Trait Refund)
  const rawTypes = Array.isArray(type) ? type : (type ? [type] : ['Humanoid']);
  let grossTypeBP = 0;
  let typeDuplicateRefundBP = 0;
  const seenTypeTraits = new Set();
  const itemizedTypes = [];

  for (const tItem of rawTypes) {
    const cleanTypeName = String(typeof tItem === 'object' ? (tItem?.name || tItem?.id) : tItem)
      .replace(/^species_type-/, '')
      .toLowerCase();
    const cleanTypeNorm = cleanTypeName.replace(/[-_]/g, ' ').trim();
    const typeDef = Object.values(SPECIES_TYPES).find(t => 
      t.id.toLowerCase() === cleanTypeName || 
      t.id.toLowerCase() === cleanTypeNorm ||
      t.name.toLowerCase() === cleanTypeName ||
      t.name.toLowerCase() === cleanTypeNorm
    ) || SPECIES_TYPES.Humanoid;

    const bpVal = Number(typeDef.bp || 0);
    grossTypeBP += bpVal;
    itemizedTypes.push({ id: typeDef.id, name: typeDef.name, bp: bpVal });

    // Check for duplicate inherent traits between types
    let rawTraits = [];
    if (Array.isArray(typeDef.traits)) {
      rawTraits = typeDef.traits;
    } else if (typeof typeDef.traits === 'string' && typeDef.traits.trim()) {
      rawTraits = typeDef.traits.split(',').map(s => s.trim()).filter(Boolean);
    }

    rawTraits.forEach(tr => {
      const trKey = String(tr).toLowerCase().trim();
      if (seenTypeTraits.has(trKey)) {
        typeDuplicateRefundBP += 1; // Refund duplicate trait BP
      } else {
        seenTypeTraits.add(trKey);
      }
    });
  }
  const typeBP = Math.max(0, grossTypeBP - typeDuplicateRefundBP);

  // 2. Size Category BP (Single Selection)
  const singleSize = Array.isArray(size) ? size[0] : size;
  const cleanSizeName = String(typeof singleSize === 'object' ? (singleSize?.name || singleSize?.id) : singleSize)
    .replace(/^species_size-/, '')
    .toLowerCase();
  const sizeDef = Object.values(SPECIES_SIZES).find(s => 
    s.id.toLowerCase() === cleanSizeName || 
    s.name.toLowerCase() === cleanSizeName
  ) || SPECIES_SIZES.Medium;
  const sizeBP = Number(sizeDef.bp || 0);

  // 3. Movement Modes & Additive Speed Adjusters BP
  const speedData = calculateSpeciesSpeeds(movementModes, sizeDef);
  const movementBP = speedData.totalMovementBP;
  const itemizedMovement = speedData.itemized;
  const calculatedSpeeds = speedData.speeds;
  const speedsFormatted = speedData.speedsFormatted;

  // 4. Attribute Modifiers & Attribute Pools (1 point = 5 CP, -1 point = -5 CP refund)
  let fixedAttributeBP = 0;
  const itemizedAttributes = [];
  for (const attr of ['str', 'agi', 'sta', 'int', 'wis', 'cha']) {
    const val = Number(attributes[attr] || 0);
    if (val !== 0) {
      const bpVal = val * 5;
      fixedAttributeBP += bpVal;
      itemizedAttributes.push({ attr: attr.toUpperCase(), value: val, bp: bpVal, cp: bpVal });
    }
  }
  if (attributePoolBP !== 0) {
    const totalPoolPts = attrPoolPrimaryPts + attrPoolSubPts;
    itemizedAttributes.push({
      attr: 'ATTR POOL',
      value: totalPoolPts,
      bp: attributePoolBP,
      cp: attributePoolBP,
      isPool: true
    });
  }
  const attributeBP = fixedAttributeBP + attributePoolBP;

  // 5. Skill Points & Skill Pools (Each +5 bundle costs 5 CP / 1 CP per skill point)
  const skillsBP = Number(skillBundles) > 0 && skillPoolPoints === Number(skillBundles) * 5
    ? Math.max(0, Number(skillBundles || 0)) * 5
    : Math.max(0, Math.round(skillPoolPoints));

  // 6. Traits Catalog (Basic 1 BP, Advanced 2 BP, Elite 4 BP)
  let traitsBP = 0;
  const itemizedTraits = [];
  const allTraits = (DEFAULT_SPECIES_TRAITS && DEFAULT_SPECIES_TRAITS.length > 0)
    ? DEFAULT_SPECIES_TRAITS
    : [...SPECIES_TRAITS_BASIC, ...SPECIES_TRAITS_ADVANCED, ...SPECIES_TRAITS_ELITE];
  if (Array.isArray(traits)) {
    for (const t of traits) {
      const traitId = typeof t === 'string' ? t : (t?.id || t?.code || t?.name);
      const cleanTraitId = (traitId || '').toString().toLowerCase().replace(/^trait-species-/, '').replace(/^trait-/, '').replace(/-/g, '_');
      const rawQuery = (traitId || '').toString().trim().toLowerCase();
      const normQuery = rawQuery.replace(/[^a-z0-9]/g, '').replace(/options$/, 'opts').replace(/opts$/, 'opt');

      // 1. Exact ID or Exact Name Match
      let found = allTraits.find(item => {
        if (!item) return false;
        if (item.id === traitId || item.code === traitId || item.id === cleanTraitId) return true;
        const itemName = (item.name || '').toLowerCase();
        return itemName === rawQuery;
      });

      // 2. Normalized Name Match (handling Opts vs Options, punctuation differences)
      if (!found) {
        found = allTraits.find(item => {
          if (!item || !item.name) return false;
          const itemNorm = item.name.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/options$/, 'opts').replace(/opts$/, 'opt');
          return itemNorm === normQuery;
        });
      }

      // 3. Structured parenthetical prefix match (prevent unrelated substring collisions across traits)
      if (!found) {
        const candidates = allTraits.filter(item => {
          if (!item || !item.name) return false;
          const itemName = item.name.toLowerCase();
          return itemName.startsWith(`${rawQuery} (`) || rawQuery.startsWith(`${itemName} (`);
        });
        if (candidates.length > 0) {
          candidates.sort((a, b) => (b.name?.length || 0) - (a.name?.length || 0));
          found = candidates[0];
        }
      }

      if (found) {
        const overrideBp = typeof t === 'object' && t !== null ? (t.bp ?? t.cp) : undefined;
        const bpVal = Number(overrideBp ?? found.bp ?? (found.trait_tier === 'Elite' ? 4 : (found.trait_tier === 'Advanced' ? 2 : 1)));
        traitsBP += bpVal;
        itemizedTraits.push({
          id: found.id,
          name: (typeof t === 'object' && t?.name) ? t.name : found.name,
          bp: bpVal,
          tier: found.trait_tier || (bpVal === 4 ? 'Elite' : (bpVal === 2 ? 'Advanced' : 'Basic')),
          type: found.type || found.classification || 'Physical'
        });
      } else if (typeof t === 'object' && (t.bp !== undefined || t.cp !== undefined || t.trait_tier)) {
        const bpVal = Number(t.bp ?? t.cp ?? (t.trait_tier === 'Elite' ? 4 : (t.trait_tier === 'Advanced' ? 2 : 1)));
        traitsBP += bpVal;
        itemizedTraits.push({ id: t.id || 'custom_trait', name: t.name || 'Custom Trait', bp: bpVal, tier: t.trait_tier || (bpVal === 4 ? 'Elite' : (bpVal === 2 ? 'Advanced' : 'Basic')), type: t.type || 'Physical' });
      } else if (typeof t === 'string' && t.trim()) {
        traitsBP += 1;
        itemizedTraits.push({ id: cleanTraitId, name: t, bp: 1, tier: 'Basic', type: 'Physical' });
      }
    }
  }

  // 6b. Granted Features (inherent_features) & Feature Pools (bonus_features)
  let grantedFeaturesBP = 0;
  const itemizedFeatures = [];
  const rawInherentFeatures = (Array.isArray(params.inherent_features) && params.inherent_features.length > 0)
    ? params.inherent_features
    : modsArray.filter(m => m && m.type === 'feature' && m.mode === 'inherent').map(m => m.target || m.name || m.id).filter(Boolean);
  const seenFeatureKeys = new Set();
  const allFeaturesCatalog = Array.isArray(DEFAULT_FEATURES) ? DEFAULT_FEATURES : [];

  rawInherentFeatures.forEach(f => {
    const rawFeatId = typeof f === 'object' ? (f.id || f.code || f.name || '') : String(f || '');
    const lowerId = rawFeatId.toLowerCase().trim();
    if (!lowerId) return;
    // Skip items that are actually species traits or mirrors of already-counted species traits
    if (lowerId.startsWith('trait-') || lowerId.includes('trait')) return;
    const cleanKey = lowerId.replace(/^feature-/, '').replace(/-/g, '_');
    const cleanSlug = stripCategoryPrefix(lowerId);
    if (seenTraitKeys.has(cleanKey) || seenTraitSlugs.has(cleanSlug)) return;
    if (cleanSlug === 'awakened' && seenTraitSlugs.has('awakened_psychic')) return;
    if (cleanSlug === 'telepathy' && seenTraitSlugs.has('telepathic')) return;
    if (cleanSlug === 'swarm_fast_heal_regeneration' && seenTraitSlugs.has('fast_heal')) return;
    if (cleanSlug === 'adaptive_aspects' && seenTraitSlugs.has('adaptive_features')) return;
    if (cleanSlug === 'blind_sight' && seenTraitSlugs.has('blind_sight_swarm')) return;
    if (seenFeatureKeys.has(cleanKey)) return;
    seenFeatureKeys.add(cleanKey);

    const foundFeat = allFeaturesCatalog.find(item => {
      if (!item) return false;
      const itemId = (item.id || '').toLowerCase().trim();
      const itemName = (item.name || '').toLowerCase().trim();
      const itemSlug = stripCategoryPrefix(itemId);
      return itemId === lowerId || itemName === lowerId || itemId.replace(/-/g, '_') === cleanKey || (cleanSlug && itemSlug === cleanSlug);
    });

    const featBP = Number(foundFeat?.cp ?? foundFeat?.bp ?? (typeof f === 'object' ? (f.cp ?? f.bp) : undefined) ?? 3);
    grantedFeaturesBP += featBP;
    itemizedFeatures.push({
      id: foundFeat?.id || rawFeatId,
      name: foundFeat?.name || (typeof f === 'object' ? (f.name || f.id) : rawFeatId),
      bp: featBP,
      cp: featBP,
      isPool: false
    });
  });

  let rawBonusFeatures = params.bonus_features ?? params.bonus_feature_points ?? params.feature_pool;
  if (rawBonusFeatures === undefined || rawBonusFeatures === null) {
    const modFeaturePools = modsArray.filter(m => m && m.type === 'feature' && m.mode === 'bonus_pool');
    if (modFeaturePools.length > 0) {
      rawBonusFeatures = modFeaturePools.reduce((sum, m) => sum + Number(m.value || m.bonus || 0), 0);
    }
  }
  const bonusFeatureCount = Math.max(0, Number(rawBonusFeatures || 0));
  const featurePoolBP = bonusFeatureCount * 3;
  if (bonusFeatureCount > 0) {
    itemizedFeatures.push({
      id: 'feature_pool',
      name: `Feature Pool (+${bonusFeatureCount} Feature${bonusFeatureCount > 1 ? 's' : ''})`,
      count: bonusFeatureCount,
      bp: featurePoolBP,
      cp: featurePoolBP,
      isPool: true,
      cpPerUnit: 3
    });
  }

  let rawBonusRecFeatures = params.bonus_recommended_features ?? params.recommended_feature_pool;
  if (rawBonusRecFeatures === undefined || rawBonusRecFeatures === null) {
    const modRecPools = modsArray.filter(m => m && m.type === 'feature' && m.mode === 'bonus_recommended_pool');
    if (modRecPools.length > 0) {
      rawBonusRecFeatures = modRecPools.reduce((sum, m) => sum + Number(m.value || m.bonus || 0), 0);
    }
  }
  const bonusRecFeatureCount = Math.max(0, Number(rawBonusRecFeatures || 0));
  const recFeaturePoolBP = bonusRecFeatureCount * 2;
  if (bonusRecFeatureCount > 0) {
    itemizedFeatures.push({
      id: 'recommended_feature_pool',
      name: `Recommended Feature Pool (+${bonusRecFeatureCount} Feature${bonusRecFeatureCount > 1 ? 's' : ''})`,
      count: bonusRecFeatureCount,
      bp: recFeaturePoolBP,
      cp: recFeaturePoolBP,
      isPool: true,
      cpPerUnit: 2
    });
  }
  const totalFeaturePoolBP = featurePoolBP + recFeaturePoolBP;
  const featuresBP = grantedFeaturesBP + totalFeaturePoolBP;

  // 7. Disadvantages / Hindrances / Flaws (Reduce BP)
  let disadvantagesRefund = 0;
  const itemizedDisadvantages = [];
  const allDisadvantagesCatalog = [
    ...(Array.isArray(SPECIES_DISADVANTAGES) ? SPECIES_DISADVANTAGES : []),
    ...(Array.isArray(DEFAULT_SPECIES_DISADVANTAGES) ? DEFAULT_SPECIES_DISADVANTAGES : [])
  ];
  if (Array.isArray(disadvantages)) {
    for (const d of disadvantages) {
      const disId = typeof d === 'string' ? d : (d?.id || d?.code || d?.name);
      const cleanDisId = (disId || '').toString().toLowerCase().replace(/^disadvantage-species-/, '').replace(/^disadvantage-/, '').replace(/^hindrance-/, '').replace(/-/g, '_');
      const rawQuery = (disId || '').toString().trim().toLowerCase();
      const normQuery = rawQuery.replace(/[^a-z0-9]/g, '');

      // 1. Exact ID or Exact Name Match
      let found = allDisadvantagesCatalog.find(item => {
        if (!item) return false;
        if (item.id === disId || item.code === disId || item.id === cleanDisId) return true;
        const itemName = (item.name || '').toLowerCase();
        return itemName === rawQuery;
      });

      // 2. Normalized Name Match
      if (!found) {
        found = allDisadvantagesCatalog.find(item => {
          if (!item || !item.name) return false;
          const itemNorm = item.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          return itemNorm === normQuery;
        });
      }

      // 3. Structured parenthetical prefix match
      if (!found) {
        const candidates = allDisadvantagesCatalog.filter(item => {
          if (!item || !item.name) return false;
          const itemName = item.name.toLowerCase();
          return itemName.startsWith(`${rawQuery} (`) || rawQuery.startsWith(`${itemName} (`);
        });
        if (candidates.length > 0) {
          candidates.sort((a, b) => (b.name?.length || 0) - (a.name?.length || 0));
          found = candidates[0];
        }
      }

      if (found) {
        const refVal = Number(found.refundBP ?? found.cp_refund ?? Math.abs(found.costBP ?? found.cp ?? found.bp ?? 0));
        disadvantagesRefund += refVal;
        itemizedDisadvantages.push({ id: found.id, name: found.name, refundBP: refVal, type: found.type || found.classification || 'Physical' });
      } else if (typeof d === 'object' && (d.refundBP !== undefined || d.costBP !== undefined || d.cp_refund !== undefined)) {
        const refVal = Number(d.refundBP ?? d.cp_refund ?? Math.abs(d.costBP || 0));
        disadvantagesRefund += refVal;
        itemizedDisadvantages.push({ id: d.id || 'custom_dis', name: d.name || 'Custom Disadvantage', refundBP: refVal, type: d.type || 'Physical' });
      }
    }
  }

  // 8. Social Stigma CP Rebate (BASTION Rules: Minor -1, Typical -2, Severe -4, Extreme -6)
  let stigmaRefund = 0;
  const rawStigmaStr = String(params.social_stigma || params.stigma || '').trim();
  if (rawStigmaStr && rawStigmaStr !== 'None' && !rawStigmaStr.toLowerCase().startsWith('none')) {
    const penaltyMatches = [...rawStigmaStr.matchAll(/\(-\s*(\d+)(?:\s*CP)?\)/gi)];
    if (penaltyMatches.length > 0) {
      stigmaRefund = penaltyMatches.reduce((acc, m) => acc + parseInt(m[1], 10), 0);
    } else {
      const lower = rawStigmaStr.toLowerCase();
      if (lower.includes('extreme') || lower.includes('pariah') || lower.includes('monstrous (-6)')) {
        stigmaRefund = 6;
      } else if (lower.includes('severe') || lower.includes('monstrous') || lower.includes('feral') || lower.includes('savage') || lower.includes('dragonkin')) {
        stigmaRefund = 4;
      } else if (lower.includes('typical') || lower.includes('xeno') || lower.includes('synthetic') || lower.includes('fey') || lower.includes('shifter')) {
        stigmaRefund = 2;
      } else if (lower.includes('minor') || lower.includes('seclusionist')) {
        stigmaRefund = 1;
      }
    }
  }

  let calculatedNetBP = typeBP + sizeBP + movementBP + attributeBP + skillsBP + traitsBP + featuresBP - disadvantagesRefund - stigmaRefund;

  // If explicit cost is given and calculated components were empty
  if (params.costs?.bp !== undefined && calculatedNetBP === 0 && Number(params.costs.bp) > 0) {
    calculatedNetBP = Number(params.costs.bp);
  } else if (params.cp !== undefined && calculatedNetBP === 0 && Number(params.cp) > 0) {
    calculatedNetBP = Number(params.cp);
  }

  const finalBPUsed = Math.max(0, calculatedNetBP);
  const budgetDef = SPECIES_BUDGET_LEVELS[budgetLevel] || SPECIES_BUDGET_LEVELS.Standard;
  const bpRemaining = budgetDef.maxBP - finalBPUsed;
  const isOverBudget = finalBPUsed > budgetDef.maxBP;

  return {
    totalCPUsed: finalBPUsed,
    totalBPUsed: finalBPUsed,
    cpRemaining: bpRemaining,
    bpRemaining,
    budgetMax: budgetDef.maxBP,
    budgetMin: budgetDef.minBP,
    budgetLevel,
    isOverBudget,
    speeds: calculatedSpeeds,
    speedsFormatted,
    breakdown: {
      typeCP: typeBP,
      typeBP,
      sizeCP: sizeBP,
      sizeBP,
      movementCP: movementBP,
      movementBP,
      attributeCP: attributeBP,
      attributeBP,
      fixedAttributeCP: fixedAttributeBP,
      fixedAttributeBP,
      attributePoolCP: attributePoolBP,
      attributePoolBP,
      skillsCP: skillsBP,
      skillsBP,
      traitsCP: traitsBP,
      traitsBP,
      featuresCP: featuresBP,
      featuresBP,
      grantedFeaturesCP: grantedFeaturesBP,
      grantedFeaturesBP,
      featurePoolCP: totalFeaturePoolBP,
      featurePoolBP: totalFeaturePoolBP,
      disadvantagesRefund,
      stigmaRefund
    },
    itemized: {
      type: itemizedTypes.length === 1 ? itemizedTypes[0] : { id: itemizedTypes.map(t => t.id).join(', '), name: itemizedTypes.map(t => t.name).join(', '), bp: typeBP, cp: typeBP, types: itemizedTypes },
      size: { id: sizeDef.id, name: sizeDef.name, bp: sizeBP, cp: sizeBP },
      movement: itemizedMovement,
      speeds: calculatedSpeeds,
      attributes: itemizedAttributes,
      skills: { bundles: skillBundles, points: skillPoolPoints, bp: skillsBP, cp: skillsBP },
      traits: itemizedTraits,
      features: itemizedFeatures,
      disadvantages: itemizedDisadvantages,
      stigma: { text: rawStigmaStr, refundBP: stigmaRefund, refundCP: stigmaRefund }
    }
  };
}

export const calculateSpeciesCP = calculateSpeciesBP;

/**
 * Calculates the full Character Point (CP) / Build Point (BP) cost of a species,
 * resolving it against the canonical species database or evaluating its raw components.
 * 
 * @param {string|object} speciesInput - Species name, ID, or object
 * @param {object} [dbData={}] - Database cache
 * @returns {object} Comprehensive species cost and itemized breakdown
 */
export function calculateFullSpeciesCost(speciesInput, dbData = {}) {
  if (!speciesInput) {
    return {
      speciesName: '',
      totalCost: 0,
      bp: 0,
      cp: 0,
      speeds: { ground: 30 },
      speedsFormatted: 'Ground 30 ft',
      breakdown: {
        typeBP: 0,
        sizeBP: 0,
        movementBP: 0,
        attributeBP: 0,
        skillsBP: 0,
        traitsBP: 0,
        featuresBP: 0,
        disadvantagesRefund: 0,
        stigmaRefund: 0
      },
      itemizedList: [],
      summaryText: 'No Species (0 CP)'
    };
  }

  // Resolve species object
  let speciesObj = speciesInput;
  if (typeof speciesInput === 'string') {
    const list = (dbData.species && dbData.species.length > 0) ? dbData.species : getHeavySeedSync('species');
    const query = speciesInput.trim().toLowerCase();
    speciesObj = list.find(s => {
      const sName = (s.name || '').toLowerCase().trim();
      const sTitle = (s.title || '').toLowerCase().trim();
      const sId = (s.id || '').toLowerCase().trim();
      const sBaseName = sName.replace(/\s*\(.*?\)\s*/g, '').replace(/\s+human$/i, '').trim();
      return sName === query ||
        sTitle === query ||
        sId === query ||
        sBaseName === query ||
        sId.endsWith(`-${query.replace(/[^a-z0-9]+/g, '-')}`) ||
        (Array.isArray(s.aliases) && s.aliases.some(a => a.toLowerCase() === query)) ||
        (query.includes('celestine') && (sId.includes('alterian') || sName.includes('alterian'))) ||
        (query.includes('nocturne') && (sId.includes('kovian') || sName.includes('kovian')));
    }) || { name: speciesInput };
  }

  const speciesName = speciesObj.name || speciesObj.title || (typeof speciesInput === 'string' ? speciesInput : 'Unknown Species');

  // Compute BP/CP breakdown from all listed species package components
  const bpData = calculateSpeciesBP(speciesObj);

  const hasCalculatedComponents =
    bpData.totalCPUsed > 0 ||
    bpData.breakdown.typeBP > 0 ||
    bpData.breakdown.sizeBP > 0 ||
    bpData.breakdown.movementBP > 0 ||
    bpData.breakdown.attributeBP !== 0 ||
    bpData.breakdown.skillsBP > 0 ||
    bpData.breakdown.traitsBP > 0 ||
    bpData.breakdown.featuresBP > 0 ||
    bpData.breakdown.disadvantagesRefund > 0 ||
    bpData.breakdown.stigmaRefund > 0;

  const explicitCost = (speciesObj.costs?.cp !== undefined && speciesObj.costs?.cp !== null)
    ? Number(speciesObj.costs.cp)
    : ((speciesObj.costs?.bp !== undefined && speciesObj.costs?.bp !== null)
      ? Number(speciesObj.costs.bp)
      : ((speciesObj.cp_cost !== undefined && speciesObj.cp_cost !== null)
        ? Number(speciesObj.cp_cost)
        : ((speciesObj.cp !== undefined && speciesObj.cp !== null) ? Number(speciesObj.cp) : null)));
  const finalCost = hasCalculatedComponents
    ? (bpData.totalCPUsed ?? bpData.totalBPUsed)
    : (explicitCost !== null && !isNaN(explicitCost) ? explicitCost : (bpData.totalCPUsed ?? bpData.totalBPUsed));

  const itemizedList = [];
  if (bpData.breakdown.typeBP > 0) {
    itemizedList.push({ category: 'Species Type', name: bpData.itemized.type.name, bp: bpData.breakdown.typeBP, cp: bpData.breakdown.typeBP });
  }
  if (bpData.breakdown.sizeBP > 0) {
    itemizedList.push({ category: 'Species Size', name: bpData.itemized.size.name, bp: bpData.breakdown.sizeBP, cp: bpData.breakdown.sizeBP });
  }
  if (bpData.breakdown.movementBP > 0) {
    itemizedList.push({ category: 'Movement Modes', name: `${bpData.breakdown.movementBP} CP Modes`, bp: bpData.breakdown.movementBP, cp: bpData.breakdown.movementBP });
  }
  if (bpData.breakdown.attributeBP !== 0) {
    itemizedList.push({ category: 'Attribute Modifiers', name: `${bpData.breakdown.attributeBP >= 0 ? '+' : ''}${bpData.breakdown.attributeBP} CP`, bp: bpData.breakdown.attributeBP, cp: bpData.breakdown.attributeBP });
  }
  if (bpData.breakdown.skillsBP > 0) {
    itemizedList.push({ category: 'Skill Pool', name: `${bpData.breakdown.skillsBP} CP`, bp: bpData.breakdown.skillsBP, cp: bpData.breakdown.skillsBP });
  }
  if (bpData.breakdown.traitsBP > 0) {
    itemizedList.push({ category: 'Species Traits', name: `${bpData.itemized.traits.length} Traits (${bpData.breakdown.traitsBP} CP)`, bp: bpData.breakdown.traitsBP, cp: bpData.breakdown.traitsBP });
  }
  if (bpData.breakdown.featuresBP > 0) {
    itemizedList.push({ category: 'Features & Pools', name: `${bpData.breakdown.featuresBP} CP`, bp: bpData.breakdown.featuresBP, cp: bpData.breakdown.featuresBP });
  }
  if (bpData.breakdown.disadvantagesRefund > 0) {
    itemizedList.push({ category: 'Hindrances / Flaws (Refund)', name: `-${bpData.breakdown.disadvantagesRefund} CP`, bp: -bpData.breakdown.disadvantagesRefund, cp: -bpData.breakdown.disadvantagesRefund });
  }
  if (bpData.breakdown.stigmaRefund > 0) {
    itemizedList.push({ category: 'Social Stigma (Rebate)', name: `-${bpData.breakdown.stigmaRefund} CP (${bpData.itemized.stigma?.text || 'Stigma'})`, bp: -bpData.breakdown.stigmaRefund, cp: -bpData.breakdown.stigmaRefund });
  }

  const summaryParts = [];
  if (bpData.breakdown.typeBP) summaryParts.push(`Type: ${bpData.breakdown.typeBP} CP`);
  if (bpData.breakdown.sizeBP) summaryParts.push(`Size: ${bpData.breakdown.sizeBP} CP`);
  if (bpData.breakdown.movementBP) summaryParts.push(`Move: ${bpData.breakdown.movementBP} CP`);
  if (bpData.breakdown.attributeBP) summaryParts.push(`Attr: ${bpData.breakdown.attributeBP} CP`);
  if (bpData.breakdown.skillsBP) summaryParts.push(`Skills: ${bpData.breakdown.skillsBP} CP`);
  if (bpData.breakdown.traitsBP) summaryParts.push(`Traits: ${bpData.breakdown.traitsBP} CP`);
  if (bpData.breakdown.featuresBP) summaryParts.push(`Features: ${bpData.breakdown.featuresBP} CP`);
  if (bpData.breakdown.disadvantagesRefund) summaryParts.push(`Refund: -${bpData.breakdown.disadvantagesRefund} CP`);
  if (bpData.breakdown.stigmaRefund) summaryParts.push(`Stigma: -${bpData.breakdown.stigmaRefund} CP`);

  return {
    speciesName,
    speciesObj,
    totalCost: finalCost,
    bp: finalCost,
    cp: finalCost,
    speeds: bpData.speeds,
    speedsFormatted: bpData.speedsFormatted,
    breakdown: bpData.breakdown,
    itemized: bpData.itemized,
    itemizedList,
    summaryText: summaryParts.length > 0 ? summaryParts.join(' • ') : 'Standard (0 CP)',
    isOverBudget: bpData.isOverBudget,
    budgetLevel: bpData.budgetLevel
  };
}

/**
 * Returns the canonical dataset of all species components.
 */
export function getSpeciesComponentDataset() {
  const typeList = Array.isArray(SPECIES_TYPES) ? SPECIES_TYPES : Object.values(SPECIES_TYPES || {});
  const sizeList = Array.isArray(SPECIES_SIZES) ? SPECIES_SIZES : Object.values(SPECIES_SIZES || {});
  const movementList = Array.isArray(SPECIES_MOVEMENT_MODES) ? SPECIES_MOVEMENT_MODES : Object.values(SPECIES_MOVEMENT_MODES || {});
  const basicList = Array.isArray(SPECIES_TRAITS_BASIC) ? SPECIES_TRAITS_BASIC : [];
  const advancedList = Array.isArray(SPECIES_TRAITS_ADVANCED) ? SPECIES_TRAITS_ADVANCED : [];
  const eliteList = Array.isArray(SPECIES_TRAITS_ELITE) ? SPECIES_TRAITS_ELITE : [];
  const allTraitsList = [...basicList, ...advancedList, ...eliteList];
  const disList = Array.isArray(SPECIES_DISADVANTAGES) ? SPECIES_DISADVANTAGES : Object.values(SPECIES_DISADVANTAGES || {});

  return {
    types: typeList,
    typesMap: SPECIES_TYPES,
    sizes: sizeList,
    sizesMap: SPECIES_SIZES,
    baseMovement: SPECIES_MOVEMENT_BASE_MODES,
    movementModifications: SPECIES_MOVEMENT_MODIFICATIONS,
    movementModes: movementList,
    attributeModifiers: SPECIES_ATTRIBUTE_MODIFIERS,
    skillModifiers: SPECIES_SKILL_MODIFIERS,
    basicTraits: basicList,
    advancedTraits: advancedList,
    eliteTraits: eliteList,
    allTraits: allTraitsList,
    traits: {
      basic: basicList,
      advanced: advancedList,
      elite: eliteList,
      all: allTraitsList
    },
    disadvantages: disList,
    budgetLevels: SPECIES_BUDGET_LEVELS,
    rules: SPECIES_COMPONENT_RULES
  };
}

/**
 * Validates a species build against canonical Tangent construction rules.
 */
export function validateSpeciesBuild(speciesData = {}) {
  const bpData = calculateSpeciesBP(speciesData);
  const issues = [];
  const warnings = [];

  if (bpData.isOverBudget) {
    issues.push(`Total CP used (${bpData.totalBPUsed} CP) exceeds the ${bpData.budgetLevel} budget limit of ${bpData.budgetMax} CP.`);
  }

  // Check Attribute maximums during creation
  const attrs = bpData.itemized.attributes;
  attrs.forEach(a => {
    if (a.value > 4) {
      warnings.push(`${a.attr} modifier (+${a.value}) exceeds standard starting creation cap of +4.`);
    }
    if (a.value < -4) {
      warnings.push(`${a.attr} penalty (${a.value}) exceeds standard starting penalty floor of -4.`);
    }
  });

  return {
    isValid: issues.length === 0,
    totalBPUsed: bpData.totalBPUsed,
    bpRemaining: bpData.bpRemaining,
    budgetMax: bpData.budgetMax,
    issues,
    warnings,
    breakdown: bpData.breakdown
  };
}

/**
 * Calculates combat, defense, and mobility modifiers granted by size category.
 */
export function calculateSpeciesCombatModifiers(size = 'Medium') {
  const def = SPECIES_SIZES[size] || SPECIES_SIZES.Medium;
  const rawStealth = def.stealthMod;
  const numericStealth = typeof rawStealth === 'number' ? rawStealth : -32;
  return {
    size: def.id,
    strMod: def.strMod || 0,
    agiMod: def.agiMod || 0,
    combatMod: def.combatMod || 0,
    defMod: def.defMod || 0,
    stealthMod: rawStealth !== undefined ? rawStealth : 0,
    stealthModNumeric: numericStealth,
    reach: def.reach || '5 ft',
    stabilityMod: def.stabilityMod || 0,
    dmgDieStep: def.dmgDieStep || 0,
    dmgDiceMult: def.dmgDiceMult || 1,
    speedMod: def.speedMod || 0,
    speedMult: def.speedMult || 1
  };
}

/**
 * Computes full persistent metadata for a Species document on save.
 */
export function computeSpeciesStats(formData) {
  const bpData = calculateSpeciesBP({
    type: formData.species_type || formData.type || 'Humanoid',
    size: formData.size || 'Medium',
    movementModes: formData.movement_modes || [formData.movement || 'normal'],
    attributes: formData.attributes || {
      str: formData.bonus_str || 0,
      agi: formData.bonus_agi || 0,
      sta: formData.bonus_sta || 0,
      int: formData.bonus_int || 0,
      wis: formData.bonus_wis || 0,
      cha: formData.bonus_cha || 0
    },
    skillBundles: formData.skill_bundles ?? Math.floor((formData.bonus_skills || 0) / 5),
    traits: formData.traits || [],
    disadvantages: formData.disadvantages || [],
    budgetLevel: formData.budget_level || 'Standard'
  });

  const combatMods = calculateSpeciesCombatModifiers(formData.size || 'Medium');
  const geneticDC = Math.max(10, Math.round(10 + bpData.totalBPUsed / 2));

  return {
    total_bp_used: bpData.totalBPUsed,
    bp_remaining: bpData.bpRemaining,
    budget_level: bpData.budgetLevel,
    is_over_budget: bpData.isOverBudget,
    bp_breakdown: bpData.breakdown,
    combat_modifiers: combatMods,
    genetic_dc: geneticDC,
    craft_dc: geneticDC,
    complexity_tier: getComplexityTier(geneticDC),
    computed_at: new Date().toISOString()
  };
}


// ═══════════════════════════════════════════════════════════
// 2. MODULAR CHARACTER GENERATOR ENGINE (PLAN 24)
// ═══════════════════════════════════════════════════════════

/**
 * Computes base mathematical tier chassis and multipliers for an NPC.
 */
export function calculateThreatTierStats(
  tier = 3,
  role = 'Tank',
  bossType = 'Standard',
  size = 'Medium',
  isSynthetic = false,
  options = {}
) {
  if (typeof tier === 'object' && tier !== null) {
    options = tier;
    role = options.role ?? options.competencyRole ?? 'Tank';
    bossType = options.bossType ?? options.boss_type ?? 'Standard';
    size = options.size ?? options.sizeCategory ?? 'Medium';
    isSynthetic = Boolean(options.isSynthetic || options.chassisType === 'Synthetic');
    tier = options.tier ?? options.threatTier ?? 3;
  }

  const t = Math.min(20, Math.max(0, Math.round(Number(tier || 0))));
  const chassis = THREAT_TIER_CHASSIS[t] || THREAT_TIER_CHASSIS[3];
  const roleDef = COMPETENCY_ROLES[role] ||
    Object.values(COMPETENCY_ROLES).find(
      r => r.id?.toLowerCase() === String(role || '').toLowerCase() ||
           r.name?.toLowerCase() === String(role || '').toLowerCase()
    ) ||
    COMPETENCY_ROLES.Tank;
  const bossDef = BOSS_TYPES[bossType] || BOSS_TYPES.Standard;

  const isCosmicEntity = Boolean(
    options?.isCosmicEntity ||
    options?.chassisType === 'Non-Corporeal' ||
    options?.chassisType === 'Entity' ||
    options?.chassisMode === 'Non-Corporeal' ||
    options?.chassisMode === 'Entity' ||
    options?.type === 'Entity'
  );
  const primaryAttrBonus = Number(chassis.attrBonus ?? 0);
  const secondaryAttrBonus = Number(chassis.secondaryAttrBonus ?? Math.max(0, Math.floor(primaryAttrBonus / 2)));

  const primarySet = new Set(
    (Array.isArray(roleDef.primaryAttrs) ? roleDef.primaryAttrs : []).map(a => String(a).toUpperCase().slice(0, 3))
  );
  const getAttrScore = (code) => primarySet.has(code) ? primaryAttrBonus : secondaryAttrBonus;

  const str = isCosmicEntity ? null : getAttrScore('STR');
  const agi = isCosmicEntity ? null : getAttrScore('AGI');
  const sta = isCosmicEntity ? null : getAttrScore('STA');
  const int = getAttrScore('INT');
  const wis = getAttrScore('WIS');
  const cha = getAttrScore('CHA');

  // Size Multiplier
  const SIZE_SCALE_MAP = {
    Miniscule: 0.1,
    Fine: 0.2,
    Diminutive: 1 / 3,
    Tiny: 0.5,
    Small: 2 / 3,
    Medium: 1.0,
    Large: 2.0,
    Huge: 5.0,
    Gargantuan: 10.0,
    Colossal: 20.0,
    Enormous: 40.0,
    Titanic: 80.0,
    'Super Gargantuan': 160.0,
    'Mega Colossal': 320.0
  };
  const sizeScale = SIZE_SCALE_MAP[size] !== undefined ? SIZE_SCALE_MAP[size] : 1.0;

  // Base Vitality & Health (Base 30 + Tier Bonus)
  const basePool = 30 + chassis.vitHeaBonus;
  const scaledVitality = Math.round(basePool * sizeScale);
  const scaledHealth = Math.round(basePool * sizeScale);

  let finalVitality = 0;
  let finalHealth = 0;
  let isMinion = false;

  if (bossDef.isMinion) {
    isMinion = true;
    finalVitality = 0;
    finalHealth = 1; // 1 Health Rule
  } else {
    const multiplier = bossDef.multiplier || 1;
    finalVitality = scaledVitality * multiplier;
    finalHealth = scaledHealth * multiplier;
  }

  let structurePoints = 0;
  if (isCosmicEntity) {
    const cosmicBaseSP = Math.round((60 + wis * 10) * sizeScale);
    structurePoints = isMinion ? 1 : cosmicBaseSP * (bossDef.multiplier || 1);
    finalVitality = 0;
    finalHealth = 0;
  } else if (isSynthetic) {
    // Synthetics combine Vitality + Health into Structure Points (SP)
    structurePoints = finalVitality + finalHealth;
    finalVitality = 0;
    finalHealth = 0;
  }

  const stability = isCosmicEntity ? (wis + 5) : ((sta ?? 0) + 5);

  const might = 2 + 2 * (str ?? 0);
  const reflex = 2 + 2 * (agi ?? wis ?? 0);
  const fortitude = 2 + 2 * (sta ?? wis ?? 0);
  const reason = 2 + 2 * int;
  const willpower = 2 + 2 * wis;
  const etiquette = 2 + 2 * cha;

  const passiveMight = 12 + 2 * (str ?? 0);
  const passiveReflex = 12 + 2 * (agi ?? wis ?? 0);
  const passiveFortitude = 12 + 2 * (sta ?? wis ?? 0);
  const passiveReason = 12 + 2 * int;
  const passiveWillpower = 12 + 2 * wis;
  const passiveEtiquette = 12 + 2 * cha;

  const saves = {
    might,
    reflex,
    fortitude,
    reason,
    willpower,
    etiquette,
    fort: fortitude,
    ref: reflex,
    will: willpower,
    passiveMight,
    passiveReflex,
    passiveFortitude,
    passiveReason,
    passiveWillpower,
    passiveEtiquette,
    passiveFort: passiveFortitude,
    passiveRef: passiveReflex,
    passiveWill: passiveWillpower,
    passive: {
      might: passiveMight,
      reflex: passiveReflex,
      fortitude: passiveFortitude,
      reason: passiveReason,
      willpower: passiveWillpower,
      etiquette: passiveEtiquette,
      fort: passiveFortitude,
      ref: passiveReflex,
      will: passiveWillpower
    }
  };

  return {
    tier: t,
    narrativeRank: chassis.narrativeRank,
    attributeBonus: primaryAttrBonus,
    secondaryAttributeBonus: secondaryAttrBonus,
    secondaryAttrBonus,
    attributes: { str, agi, sta, int, wis, cha },
    primarySkillRank: chassis.primarySkill,
    secondarySkillRank: chassis.secondarySkill,
    actionsPerRound: chassis.actions,
    expectedDR: chassis.dr,
    wealthScore: 2 * t,
    isMinion,
    isBoss: !!bossDef.isBoss,
    isMastermind: !!bossDef.isMastermind,
    isCosmicEntity,
    chassisType: isCosmicEntity ? 'Non-Corporeal' : (isSynthetic ? 'Synthetic' : 'Biological'),
    vitality: finalVitality,
    health: finalHealth,
    structurePoints,
    stability,
    saves,
    savingThrows: saves,
    sizeScale,
    role: roleDef.name,
    primaryAttributes: roleDef.primaryAttrs,
    keySkills: roleDef.keySkills,
    roleFeature: roleDef.feature
  };
}

/**
 * Derives full combat stat block for an NPC.
 */
export function calculateNPCCombatBlock({
  tier = 3,
  role = 'Tank',
  bossType = 'Standard',
  size = 'Medium',
  designation = 'Adversary',
  agility = null,
  isSynthetic = false,
  isCosmicEntity = false,
  chassisType = undefined,
  chassisMode = undefined
} = {}) {
  const tierStats = calculateThreatTierStats(tier, role, bossType, size, isSynthetic, {
    isCosmicEntity,
    chassisType: chassisType ?? chassisMode
  });
  const agiMod = agility !== null && agility !== undefined
    ? Number(agility)
    : (tierStats.attributes.agi ?? tierStats.attributes.wis ?? tierStats.attributeBonus);
  
  // Defense CR = 10 + Agility Mod + Defense Skill Rank (Primary or Secondary based on role)
  const isDefPrimary = tierStats.keySkills.includes('Defense');
  const defSkillRank = isDefPrimary ? tierStats.primarySkillRank : tierStats.secondarySkillRank;
  const sizeCombatMods = calculateSpeciesCombatModifiers(size);
  const defenseDC = 10 + agiMod + defSkillRank + sizeCombatMods.defMod;

  // Attack Bonus = Primary Attribute Mod + Primary Combat Skill Rank + Size Combat Mod
  const attackBonus = tierStats.attributeBonus + tierStats.primarySkillRank + sizeCombatMods.combatMod;

  // Initiative = Agility Mod + Alertness Rank (Secondary skill rank)
  const initiative = agiMod + tierStats.secondarySkillRank;

  // Base Movement Speed (30 ft modified by size)
  let speed = 30 + (sizeCombatMods.speedMod < 0 ? sizeCombatMods.speedMod : 0);
  if (sizeCombatMods.speedMult > 1) speed *= sizeCombatMods.speedMult;

  const strVal = tierStats.attributes.str ?? 0;
  const agiVal = agility !== null && agility !== undefined ? agiMod : (tierStats.attributes.agi ?? tierStats.attributes.wis ?? 0);
  const staVal = tierStats.attributes.sta ?? tierStats.attributes.wis ?? 0;
  const intVal = tierStats.attributes.int ?? 0;
  const wisVal = tierStats.attributes.wis ?? 0;
  const chaVal = tierStats.attributes.cha ?? 0;

  const might = 2 + 2 * strVal;
  const reflex = 2 + 2 * agiVal;
  const fortitude = 2 + 2 * staVal;
  const reason = 2 + 2 * intVal;
  const willpower = 2 + 2 * wisVal;
  const etiquette = 2 + 2 * chaVal;

  const passiveMight = 12 + 2 * strVal;
  const passiveReflex = 12 + 2 * agiVal;
  const passiveFortitude = 12 + 2 * staVal;
  const passiveReason = 12 + 2 * intVal;
  const passiveWillpower = 12 + 2 * wisVal;
  const passiveEtiquette = 12 + 2 * chaVal;

  const saves = {
    might,
    reflex,
    fortitude,
    reason,
    willpower,
    etiquette,
    fort: fortitude,
    ref: reflex,
    will: willpower,
    passiveMight,
    passiveReflex,
    passiveFortitude,
    passiveReason,
    passiveWillpower,
    passiveEtiquette,
    passiveFort: passiveFortitude,
    passiveRef: passiveReflex,
    passiveWill: passiveWillpower,
    passive: {
      might: passiveMight,
      reflex: passiveReflex,
      fortitude: passiveFortitude,
      reason: passiveReason,
      willpower: passiveWillpower,
      etiquette: passiveEtiquette,
      fort: passiveFortitude,
      ref: passiveReflex,
      will: passiveWillpower
    }
  };

  return {
    ...tierStats,
    designation,
    defenseDC,
    attackBonus,
    initiative,
    speed,
    saves,
    savingThrows: saves
  };
}

export function calculateThreatStats(paramsOrTier = 3, role = 'Tank', bossType = 'Standard', size = 'Medium', isSynthetic = false, options = {}) {
  if (typeof paramsOrTier === 'object' && paramsOrTier !== null) {
    return calculateNPCCombatBlock(paramsOrTier);
  }
  return calculateNPCCombatBlock({
    tier: paramsOrTier,
    role,
    bossType,
    size,
    isSynthetic,
    ...options
  });
}

/**
 * Computes full persistent metadata for a Modular Character on save.
 */
export function computeModularCharacterStats(formData) {
  const tier = Number(formData.threatTier ?? formData.threat_tier ?? formData.craft_dc ?? 3);
  const role = formData.competencyRole ?? formData.role ?? 'Tank';
  const bossType = formData.bossType ?? formData.boss_type ?? 'Standard';
  const size = formData.sizeCategory ?? formData.size ?? 'Medium';
  const designation = formData.designation || 'Adversary';
  const isSynthetic = !!(formData.isSynthetic || formData.species === 'Synthetic');

  const block = calculateNPCCombatBlock({
    tier,
    role,
    bossType,
    size,
    designation,
    isSynthetic
  });

  const encounterDC = Math.min(80, Math.max(10, Math.round(tier * 2.5 + (block.isBoss ? 5 : 0) + (block.isMastermind ? 10 : 0))));

  return {
    threat_tier: tier,
    narrative_rank: block.narrativeRank,
    designation: block.designation,
    competency_role: block.role,
    vitality: block.vitality,
    health: block.health,
    structure_points: block.structurePoints,
    defense_dc: block.defenseDC,
    attack_bonus: block.attackBonus,
    expected_dr: block.expectedDR,
    initiative_bonus: block.initiative,
    tactical_speed: `${block.speed} ft/rnd`,
    actions_per_round: block.actionsPerRound,
    saving_throws: block.saves,
    wealth_score: block.wealthScore,
    encounter_dc: encounterDC,
    craft_dc: encounterDC,
    complexity_tier: getComplexityTier(encounterDC),
    computed_at: new Date().toISOString()
  };
}

// ═══════════════════════════════════════════════════════════
// 3. COMPANION FORGE ENGINE (PLAN 25)
// ═══════════════════════════════════════════════════════════

/**
 * Calculates CP/BP usage and LAW-59 / RIP-101 Companion Capacity (40 CP x Stage + Bond Sub-Features).
 */
const COMPANION_SIZE_ORDER = [
  'Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium',
  'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic',
  'Super Gargantuan', 'Mega Colossal'
];

export function getCompanionStageMaxSize(stage = 1) {
  const s = Math.max(1, Math.round(Number(stage) || 1));
  const maxIdx = s <= 2 ? 6 : Math.min(COMPANION_SIZE_ORDER.length - 1, 4 + s);
  return COMPANION_SIZE_ORDER[maxIdx];
}

export function calculateCompanionBP({
  form = 'canine',
  functions = ['guardian_attack'],
  attributes = {},
  extraFeatures = [],
  bonds = [],
  size = 'Medium',
  companionRank = 1,
  companionStage,
  baseCreatureCp = null,
  unionSurplusCp = null
} = {}) {
  let bpTotal = 0;
  let bondBonusCP = 0;

  // LAW-59 / RIP-101: Companion Capacity = 40 CP x Stage (plus Bond Sub-Features)
  const rank = Math.max(1, Number(companionStage ?? companionRank ?? 1));
  const baseBudget = 40 * rank;

  if (baseCreatureCp !== null && baseCreatureCp !== undefined && Number.isFinite(Number(baseCreatureCp))) {
    bpTotal = Number(baseCreatureCp) + Math.max(0, Number(unionSurplusCp || 0));
  } else {
    // 1. Quick-Template / Form Package CP
    const formDef = COMPANION_FORM_PACKAGES.find(f => f.id === form) || COMPANION_FORM_PACKAGES[0];
    bpTotal += Number(formDef.cpCost ?? formDef.bpCost ?? formDef.baseBP ?? 15);

    // 2. Modular Union Aspect Kits / Function Packages CP
    if (Array.isArray(functions)) {
      for (const funcId of functions) {
        const funcDef = COMPANION_FUNCTION_PACKAGES.find(f => f.id === funcId);
        if (funcDef) {
          bpTotal += Number(funcDef.cpCost ?? funcDef.bpCost ?? 10);
        }
      }
    }

    // 3. Custom Attributes (5 CP per +1)
    if (attributes && typeof attributes === 'object') {
      for (const attr of ['str', 'agi', 'sta', 'int', 'wis', 'cha']) {
        const val = Number(attributes[attr] || 0);
        bpTotal += val * 5;
      }
    }
  }

  // 4. Bond Features (Familiar +20 CP, Mind Link +10 CP, Shared Senses +10 CP add to Companion Capacity) & Extra Sub-features
  const combinedFeatures = [
    ...(Array.isArray(extraFeatures) ? extraFeatures : []),
    ...(Array.isArray(bonds) ? bonds : [])
  ];
  const seenBondIds = new Set();
  for (const feat of combinedFeatures) {
    const featId = typeof feat === 'object' ? (feat.id || feat.name) : feat;
    const featKey = String(featId || '').toLowerCase().trim();
    if (!featKey || seenBondIds.has(featKey)) continue;
    seenBondIds.add(featKey);

    const featDef = COMPANION_BOND_FEATURES.find(
      b => b.id === featId || b.id?.toLowerCase() === featKey || b.name?.toLowerCase() === featKey
    );
    if (featDef) {
      const bonus = Number(featDef.bonusCP ?? featDef.bonusBP ?? (Number(featDef.bpCost) < 0 ? Math.abs(Number(featDef.bpCost)) : 0));
      if (bonus > 0) {
        bondBonusCP += bonus;
      } else {
        bpTotal += Number(featDef.cpCost ?? featDef.bpCost ?? 3);
      }
    } else if (typeof feat === 'object') {
      const bonus = Number(feat.bonusCP ?? feat.bonusBP ?? (Number(feat.bpCost) < 0 ? Math.abs(Number(feat.bpCost)) : 0));
      if (bonus > 0) {
        bondBonusCP += bonus;
      } else if (feat.bpCost || feat.cpCost) {
        bpTotal += Number(feat.cpCost ?? feat.bpCost);
      }
    }
  }

  // 5. Size Modifier CP (+2 CP per step from Medium per Q-276 / LAW-59)
  if (baseCreatureCp === null || baseCreatureCp === undefined) {
    const sizeDef = SPECIES_SIZES[size];
    if (sizeDef && Number(sizeDef.cp ?? sizeDef.bp ?? 0) > 0) {
      bpTotal += Number(sizeDef.cp ?? sizeDef.bp);
    }
  }

  const maxBP = baseBudget + bondBonusCP;
  const bpRemaining = maxBP - bpTotal;
  const stagedMaxSize = getCompanionStageMaxSize(rank);
  const sizeIdx = COMPANION_SIZE_ORDER.indexOf(size);
  const maxSizeIdx = COMPANION_SIZE_ORDER.indexOf(stagedMaxSize);
  const isSizeGateValid = sizeIdx === -1 ? true : sizeIdx <= maxSizeIdx;
  const isOverBudget = bpTotal > maxBP;

  return {
    totalBPUsed: bpTotal,
    totalCPUsed: bpTotal,
    bpRemaining,
    cpRemaining: bpRemaining,
    unionSurplusCp: Math.max(0, bpRemaining),
    baseBudget,
    bondBonusCP,
    maxBudget: maxBP,
    companionRank: rank,
    companionStage: rank,
    stagedMaxSize,
    isSizeGateValid,
    isOverBudget
  };
}

/**
 * Derives full combat statistics for a Companion scaling with Owner's Tier.
 */
export function calculateCompanionStats({
  ownerTier = 1,
  type = 'Biological',
  form = 'canine',
  functions = ['guardian_attack'],
  size = 'Medium',
  companionRank = 1
} = {}) {
  const oTier = Math.min(20, Math.max(1, Math.round(Number(ownerTier || 1))));
  const chassis = THREAT_TIER_CHASSIS[oTier] || THREAT_TIER_CHASSIS[1];
  const formDef = COMPANION_FORM_PACKAGES.find(f => f.id === form) || COMPANION_FORM_PACKAGES[0];
  const compType = COMPANION_TYPES[type] || COMPANION_TYPES.Biological;

  // Base pools scaling with owner tier (starts at 30 Vitality / 30 Health, or 60 SP for Synthetic)
  const basePool = 30 + chassis.vitHeaBonus;
  let vitality = 0;
  let health = 0;
  let structurePoints = 0;
  let essence = 0;

  if (type === 'Synthetic') {
    structurePoints = basePool * 2; // Vitality + Health combined for Structure score (60 SP baseline)
  } else if (type === 'Metaphysical') {
    essence = basePool;
    health = basePool;
  } else {
    vitality = basePool;
    health = basePool;
  }

  // Base combat attributes from form
  const str = (formDef.stats?.str || 0) + chassis.attrBonus;
  const agi = (formDef.stats?.agi || 0) + chassis.attrBonus;
  const sta = (formDef.stats?.sta || 0) + chassis.attrBonus;

  // Attack Bonus = Form Str/Agi + Owner Tier Primary Skill Rank / 2
  const attackBonus = Math.max(str, agi) + Math.round(chassis.primarySkill / 2);

  // Defense CR = 12 + Agi + Size Mod; Tier Sync Inherited Base DR takes max(Tier Sync DR, innate Natural Armor DR) without stacking (LAW-59)
  const sizeMods = calculateSpeciesCombatModifiers(size);
  const defenseDC = 10 + agi + sizeMods.defMod;
  const innateNaturalDr = Number(formDef.armorDr ?? (size === 'Large' ? 2 : 0));
  const dr = Math.max(Number(chassis.dr || 0), innateNaturalDr);

  // Sockets / Mounts
  const hardpoints = size === 'Large' ? { tier: 'Mount', count: 1 } : { tier: 'Socket', count: size === 'Medium' ? 2 : 1 };

  return {
    ownerTier: oTier,
    companionType: compType.name,
    integrityType: compType.integrityType,
    recoveryMethod: compType.recovery,
    vitality,
    health,
    structurePoints,
    essence,
    defenseDC,
    attackBonus,
    dr,
    actionsPerRound: chassis.actions,
    speed: `${30 + sizeMods.speedMod} ft/rnd`,
    hardpoints,
    formFeatures: formDef.bonusFeatures || []
  };
}

/**
 * Computes full persistent metadata for a Companion on save.
 */
export function computeCompanionStats(formData) {
  const bp = calculateCompanionBP({
    form: formData.form_package || formData.form || 'canine',
    functions: formData.function_packages || formData.functions || ['guardian_attack'],
    attributes: formData.attributes || {},
    extraFeatures: formData.extra_features || formData.bonds || [],
    size: formData.size || 'Medium',
    companionRank: formData.companion_rank || 1
  });

  const stats = calculateCompanionStats({
    ownerTier: formData.owner_tier || formData.ownerTier || 1,
    type: formData.companion_type || formData.type || 'Biological',
    form: formData.form_package || formData.form || 'canine',
    functions: formData.function_packages || formData.functions || ['guardian_attack'],
    size: formData.size || 'Medium',
    companionRank: formData.companion_rank || 1
  });

  const synthesisDC = Math.max(10, Math.round(15 + bp.totalBPUsed / 4 + stats.ownerTier));

  return {
    total_cp_used: bp.totalBPUsed,
    cp_remaining: bp.bpRemaining,
    total_bp_used: bp.totalBPUsed,
    bp_remaining: bp.bpRemaining,
    is_over_budget: bp.isOverBudget,
    owner_tier: stats.ownerTier,
    companion_type: stats.companionType,
    integrity_type: stats.integrityType,
    vitality: stats.vitality,
    health: stats.health,
    structure_points: stats.structurePoints,
    essence: stats.essence,
    defense_dc: stats.defenseDC,
    attack_bonus: stats.attackBonus,
    dr_rating: stats.dr,
    actions: stats.actionsPerRound,
    speed: stats.speed,
    hardpoints: stats.hardpoints,
    form_features: stats.formFeatures,
    craft_dc: synthesisDC,
    complexity_tier: getComplexityTier(synthesisDC),
    computed_at: new Date().toISOString()
  };
}

// ═══════════════════════════════════════════════════════════
// 4. INVOCATION FORGE ENGINE (PLAN 26)
// ═══════════════════════════════════════════════════════════

/**
 * Calculates the Final Manifestation / Cast DC for an Invocation.
 */
export function calculateInvocationDC({
  baseDC = 15,
  time = 'StandardAction',
  range = 'Medium',
  aoe = 'SingleTarget',
  duration = 'Instant',
  otherMods = []
} = {}) {
  let dc = Number(baseDC || 15);

  // Time Modifier
  if (CASTING_TIME_MODIFIERS[time]) {
    dc += CASTING_TIME_MODIFIERS[time].dcMod;
  }

  // Range Modifier
  if (INVOCATION_RANGE_MODIFIERS[range]) {
    dc += INVOCATION_RANGE_MODIFIERS[range].dcMod;
  }

  // Area of Effect Modifier
  if (INVOCATION_AOE_MODIFIERS[aoe]) {
    dc += INVOCATION_AOE_MODIFIERS[aoe].dcMod;
  }

  // Duration Modifier
  if (INVOCATION_DURATION_MODIFIERS[duration]) {
    dc += INVOCATION_DURATION_MODIFIERS[duration].dcMod;
  }

  // Other Modifiers
  if (Array.isArray(otherMods)) {
    for (const mod of otherMods) {
      const modId = typeof mod === 'string' ? mod : mod?.id;
      const found = INVOCATION_OTHER_MODIFIERS.find(m => m.id === modId);
      if (found) {
        dc += found.dcMod;
      } else if (typeof mod === 'object' && mod.dcMod) {
        dc += Number(mod.dcMod);
      }
    }
  }

  return Math.max(5, Math.round(dc));
}

/**
 * Resolves Skill Stage from Skill Rank or Challenge Rating (CR / legacy DC).
 */
export function getSkillStageFromRank(rank = 1) {
  const r = Math.max(1, Number(rank || 1));
  if (r <= 5) return SKILL_STAGES[0];  // Stage 1 Novice (1-5)
  if (r <= 10) return SKILL_STAGES[1]; // Stage 2 Trained (6-10)
  if (r <= 15) return SKILL_STAGES[2]; // Stage 3 Expert (11-15)
  if (r <= 20) return SKILL_STAGES[3]; // Stage 4 Master (16-20)
  if (r <= 25) return SKILL_STAGES[4]; // Stage 5 Grand Master (21-25)
  return SKILL_STAGES[5] || SKILL_STAGES[SKILL_STAGES.length - 1]; // Stage 6 Pinnacle (26-30)
}

export function getSkillStageFromCR(cr = 15) {
  const c = Number(cr || 15);
  if (c < 15) return SKILL_STAGES[0];
  if (c < 20) return SKILL_STAGES[1];
  if (c < 25) return SKILL_STAGES[2];
  if (c < 30) return SKILL_STAGES[3];
  if (c < 35) return SKILL_STAGES[4];
  return SKILL_STAGES[5] || SKILL_STAGES[SKILL_STAGES.length - 1];
}

export const getSkillStageFromDC = getSkillStageFromCR;
export const calculateInvocationCR = calculateInvocationDC;

/**
 * Calculates Essence cost when pushing an Invocation beyond learned stage.
 */
export function calculateEssenceCost(targetStage = 2, casterStage = 2, sustainedEffectsCount = 1) {
  const pushStages = Math.max(0, Number(targetStage || 0) - Number(casterStage || 0));
  const sustainedCost = Math.max(0, Number(sustainedEffectsCount || 1) - 1);
  return {
    pushCostPerRound: pushStages,
    sustainedCostPerRound: sustainedCost,
    totalEssencePerRound: pushStages + sustainedCost,
    isPushed: pushStages > 0
  };
}

/**
 * Resolves standard scaling formula for an Invocation stage.
 */
export function calculateInvocationScaling(effectType = 'energyDamage', stageNum = 1) {
  const stage = Math.max(1, Math.min(6, Number(stageNum || 1)));
  const formulaDef = INVOCATION_SCALING_FORMULAS[effectType] || INVOCATION_SCALING_FORMULAS.energyDamage;
  return {
    effectType: formulaDef.name,
    stage,
    scaledOutput: formulaDef.formula(stage),
    scalingRule: formulaDef.scaling
  };
}

/**
 * Computes full persistent metadata for an Invocation on save.
 */
export function computeInvocationStats(formData) {
  const baseDC = Number(formData.baseDifficulty ?? formData.base_cr ?? formData.base_dc ?? formData.craft_cr ?? formData.craft_dc ?? 15);
  const time = formData.time ?? formData.casting_time ?? 'StandardAction';
  const range = formData.range ?? 'Medium';
  const aoe = formData.area ?? formData.aoe ?? 'SingleTarget';
  const duration = formData.duration ?? 'Instant';
  const otherMods = formData.otherModifiers ?? formData.other_mods ?? [];

  const finalDC = calculateInvocationDC({
    baseDC,
    time,
    range,
    aoe,
    duration,
    otherMods
  });

  const skillStage = getSkillStageFromCR(finalDC);
  const essenceThresholds = {
    Stage1_Novice: 0,
    Stage2_Trained: finalDC >= 15 ? 0 : 1,
    Stage3_Expert: finalDC >= 20 ? 0 : (finalDC >= 15 ? 1 : 2),
    Stage4_Master: finalDC >= 25 ? 0 : (finalDC >= 20 ? 1 : 2),
    Stage5_GrandMaster: finalDC >= 30 ? 0 : (finalDC >= 25 ? 1 : 2),
    Stage6_Pinnacle: finalDC >= 35 ? 0 : (finalDC >= 30 ? 1 : 2),
    Stage5_Pinnacle: finalDC >= 30 ? 0 : (finalDC >= 25 ? 1 : 2)
  };

  const isSpecialAbility = Boolean(
    formData.isSpecialAbility ?? 
    formData.is_special_ability ?? 
    formData.powerType === 'special_ability' ?? 
    formData.trait_type === 'special_ability' ?? 
    formData.category === 'Special Ability' ?? 
    false
  );
  const foundationAttribute = formData.foundationAttribute ?? formData.foundation_attribute ?? formData.baseAttr ?? 'attr-intellect';
  const foundationType = isSpecialAbility ? 'attribute' : 'discipline_meta_skill';

  const attrName = foundationAttribute.replace('attr-', '').charAt(0).toUpperCase() + foundationAttribute.replace('attr-', '').slice(1);

  return {
    base_cr: baseDC,
    base_dc: baseDC,
    final_cast_cr: finalDC,
    final_cast_dc: finalDC,
    craft_cr: finalDC,
    craft_dc: finalDC,
    skill_stage: skillStage.name,
    skill_stage_num: skillStage.stage,
    essence_cost_thresholds: essenceThresholds,
    complexity_tier: getComplexityTier(finalDC),
    power_type: isSpecialAbility ? 'special_ability' : 'invocation',
    is_special_ability: isSpecialAbility,
    foundation_type: foundationType,
    foundation_attribute: foundationAttribute,
    foundation_summary: isSpecialAbility
      ? `Stand-alone trait with Attribute foundation (${attrName}) — requires no Awakened Disciplines or Meta-Focus skills.`
      : `Discipline Specialization — requires Awakened Discipline and Meta-Focus skill.`,
    computed_at: new Date().toISOString()
  };
}

// ═══════════════════════════════════════════════════════════
// 5. META-TECH FORGE ENGINE (PLAN 27)
// ═══════════════════════════════════════════════════════════

/**
 * Calculates Crafting / Synthesis DC for a Meta-Tech enchanted device.
 */
export function calculateMetaTechDC({
  enhancementType = 'Passive',
  baseItemDC = 15,
  invocationRank = 10,
  tl = 3,
  socketsUsed = 1,
  dailyCharges = null,
  isSymbiotic = false,
  amplifierType = null
} = {}) {
  const baseDC = Number(baseItemDC || 15);
  const rank = Math.max(1, Number(invocationRank || 10));
  const sockets = Math.max(1, Number(socketsUsed || 1));
  const techLevel = Math.max(0, Number(tl || 3));
  const tlMod = techLevel >= 5 ? 5 : (techLevel === 4 ? 2 : 0);

  if (enhancementType === 'Passive') {
    // Passive: Base Item DC + (Sockets Used * 5)
    return Math.round(baseDC + sockets * 5);
  }

  if (enhancementType === 'Consumable') {
    // Consumable: 15 + Invocation Rank - 10 Consumable Discount
    return Math.max(5, Math.round(15 + rank - 10));
  }

  if (
    enhancementType === 'Symbiotic Amplifier' ||
    enhancementType === 'Symbiotic' ||
    isSymbiotic ||
    String(amplifierType || '').toLowerCase().includes('symbiotic')
  ) {
    return techLevel >= 5 ? 35 : 25;
  }

  if (enhancementType === 'Amplifier') {
    // Amplifier: Base Item DC + 10
    return Math.round(baseDC + 10);
  }

  // Active Imbuement: Base 15 + Invocation Rank + TL Mod (TL4: +2, TL5: +5)
  let activeDC = 15 + rank + tlMod;
  if (dailyCharges !== null && dailyCharges !== undefined && Number(dailyCharges) <= 3) {
    activeDC = Math.round(15 + rank / 2) + tlMod; // Limited uses per day discount, preserving tlMod
  }

  return Math.max(10, Math.round(activeDC));
}

export const calculateMetaTechCR = calculateMetaTechDC;

/**
 * Validates UDU Socket / Mount / Module capacity for Meta-Tech.
 */
export function calculateMetaTechCapacity({
  socketsUsed = 1,
  invocationRank = 10,
  scaleTier = 'Personal'
} = {}) {
  const sockets = Math.max(1, Number(socketsUsed || 1));
  const rank = Math.max(1, Number(invocationRank || 1));
  const scaleDef = META_TECH_SCALE_AMPLIFICATION[scaleTier] || META_TECH_SCALE_AMPLIFICATION.Personal;

  let maxAllowedRank = 10;
  if (scaleTier !== 'Personal') {
    maxAllowedRank = 30; // Mounts and Modules support up to Rank 30
  } else {
    maxAllowedRank = sockets >= 3 ? 30 : (sockets >= 2 ? 20 : 10);
  }

  const isOverloaded = rank > maxAllowedRank;
  const capacityStatus = isOverloaded ? 'Overloaded' : 'Valid';

  return {
    socketsUsed: sockets,
    invocationRank: rank,
    maxAllowedRank,
    scaleTier: scaleDef.name,
    scaleMultiplier: scaleDef.multiplier,
    capacityUnit: scaleDef.unit,
    isOverloaded,
    capacityStatus
  };
}

/**
 * Computes full persistent metadata for a Meta-Tech device on save.
 */
export function computeMetaTechStats(formData) {
  const enhancementType = formData.enhancement_type || formData.enhancementType || 'Active';
  const baseItemDC = Number(formData.base_item_cr ?? formData.baseItemCR ?? formData.base_item_dc ?? formData.baseItemDC ?? 15);
  const invocationRank = Number(formData.invocation_rank ?? formData.invocationRank ?? 10);
  const tl = Number(formData.tech_level ?? formData.tl ?? 3);
  const socketsUsed = Number(formData.sockets?.used ?? formData.sockets_used ?? formData.socketsUsed ?? (invocationRank > 10 ? (invocationRank > 20 ? 3 : 2) : 1));
  const dailyCharges = formData.daily_charges ?? null;
  const scaleTier = formData.scale_tier || 'Personal';
  const isSymbiotic = Boolean(formData.is_symbiotic ?? formData.isSymbiotic ?? false);
  const amplifierType = formData.amplifier_type ?? formData.amplifierType ?? null;

  const finalDC = calculateMetaTechDC({
    enhancementType,
    baseItemDC,
    invocationRank,
    tl,
    socketsUsed,
    dailyCharges,
    isSymbiotic,
    amplifierType
  });

  const capacity = calculateMetaTechCapacity({
    socketsUsed,
    invocationRank,
    scaleTier
  });

  const creditValue = calculateCreditValue(finalDC);
  const materialCost = calculateMaterialCost(creditValue);
  const craftingDays = calculateAllCraftingTiers(creditValue);
  const status = getFinancialStatus(finalDC);
  const deviceTier = Number(
    formData.device_tier ??
    formData.deviceTier ??
    formData.tier ??
    getSkillStageFromRank(invocationRank)?.stage ??
    Math.max(1, Math.ceil(invocationRank / 5))
  );
  const saveDC = 10 + Math.floor(invocationRank / 2) + deviceTier;

  return {
    enhancement_type: enhancementType,
    base_item_cr: baseItemDC,
    base_item_dc: baseItemDC,
    final_cr: finalDC,
    final_dc: finalDC,
    craft_cr: finalDC,
    craft_dc: finalDC,
    credit_value: creditValue,
    material_cost: materialCost,
    crafting_days: craftingDays,
    financial_status: status?.name || 'Affluent',
    device_tier: deviceTier,
    save_cr: saveDC,
    save_dc: saveDC,
    capacity_validation: capacity,
    complexity_tier: getComplexityTier(finalDC),
    computed_at: new Date().toISOString()
  };
}

// ═══════════════════════════════════════════════════════════
// 6. VITALITY, HEALTH & STRUCTURE ENGINES
// ═══════════════════════════════════════════════════════════

/**
 * Derives base Toughness from the character's Stamina Ability Score.
 * Toughness reduces incoming wound damage on a point-for-point basis.
 * 
 * @param {number} staminaScore - Raw or modified Stamina Ability Score
 * @returns {number} Toughness value
 */
export function calculateBaseToughness(staminaScore = 0) {
  return Number(staminaScore) || 0;
}

/**
 * Computes starting and maximum pools for Vitality, Health, or Structure.
 * - Starting base: 30 Vitality and 30 Health (60 Structure for Synthetics)
 * - CP Cost: 1 CP = +5 Vitality, +5 Health, or +5 Structure (suggested max 60 Vit/Hea, 120 Structure at creation)
 * - ZERO STAMINA SCALING: Stamina grants Base Toughness DR and Fortitude/Mortality, NEVER pool size or CP caps.
 * 
 * @param {object} params
 * @param {number} [params.vitalityCP] - Number of CP spent on Vitality (alias: vitalityBP)
 * @param {number} [params.healthCP] - Number of CP spent on Health (alias: healthBP)
 * @param {number} [params.structureCP] - Number of CP spent on Structure (alias: structureBP)
 * @param {boolean} [params.isSynthetic=false] - Whether entity uses Structure instead of Vitality/Health
 * @param {number} [params.staminaScore=0] - Stamina score for Toughness derivation only
 * @returns {object} Calculated pools and resilience stats
 */
export function calculateVitalityHealthPools({
  vitalityCP = undefined,
  healthCP = undefined,
  structureCP = undefined,
  vitalityBP = 0,
  healthBP = 0,
  structureBP = 0,
  isSynthetic = false,
  staminaScore = 0
} = {}) {
  const pointsPerCp = VITALITY_HEALTH_STRUCTURE_RULES.pointsPerCp || 5;
  const effVitCP = Math.max(0, Number((vitalityCP !== undefined ? vitalityCP : vitalityBP) || 0));
  const effHeaCP = Math.max(0, Number((healthCP !== undefined ? healthCP : healthBP) || 0));
  const effStrCP = Math.max(0, Number((structureCP !== undefined ? structureCP : structureBP) || 0));

  const purchasedVitality = effVitCP * pointsPerCp;
  const purchasedHealth = effHeaCP * pointsPerCp;
  const purchasedStructure = effStrCP * pointsPerCp;

  const baseVitality = VITALITY_HEALTH_STRUCTURE_RULES.startingBaseVitality + purchasedVitality;
  const baseHealth = VITALITY_HEALTH_STRUCTURE_RULES.startingBaseHealth + purchasedHealth;
  const baseStructure = (VITALITY_HEALTH_STRUCTURE_RULES.startingBaseStructure || 60) + purchasedStructure;
  const toughness = calculateBaseToughness(staminaScore || 0);

  if (isSynthetic) {
    const structurePoints = baseStructure + (purchasedVitality + purchasedHealth);
    const totalPurchasedSP = purchasedStructure + purchasedVitality + purchasedHealth;
    const spCost = Math.ceil(totalPurchasedSP / pointsPerCp);
    return {
      vitality: 0,
      health: 0,
      structure: structurePoints,
      maxVitality: 0,
      maxHealth: 0,
      maxStructure: structurePoints,
      toughness,
      isSynthetic: true,
      zeroStaminaScaling: true,
      purchasedVitality,
      purchasedHealth,
      purchasedStructure,
      maxVitalityIncrease: null,
      maxHealthIncrease: null,
      vitalityCPCost: Math.ceil(purchasedVitality / pointsPerCp),
      healthCPCost: Math.ceil(purchasedHealth / pointsPerCp),
      structureCPCost: spCost,
      vitalityBPCost: Math.ceil(purchasedVitality / pointsPerCp),
      healthBPCost: Math.ceil(purchasedHealth / pointsPerCp),
      structureBPCost: spCost,
      suggestedMax: VITALITY_HEALTH_STRUCTURE_RULES.suggestedStartingStructureMax || 120
    };
  }

  return {
    vitality: baseVitality,
    health: baseHealth,
    structure: 0,
    maxVitality: baseVitality,
    maxHealth: baseHealth,
    maxStructure: 0,
    toughness,
    isSynthetic: false,
    zeroStaminaScaling: true,
    purchasedVitality,
    purchasedHealth,
    purchasedStructure: 0,
    maxVitalityIncrease: null,
    maxHealthIncrease: null,
    vitalityCPCost: Math.ceil(purchasedVitality / pointsPerCp),
    healthCPCost: Math.ceil(purchasedHealth / pointsPerCp),
    structureCPCost: 0,
    vitalityBPCost: Math.ceil(purchasedVitality / pointsPerCp),
    healthBPCost: Math.ceil(purchasedHealth / pointsPerCp),
    structureBPCost: 0,
    suggestedMax: VITALITY_HEALTH_STRUCTURE_RULES.suggestedStartingMax || 60
  };
}

/**
 * Calculates Concussive Damage distribution (falls, explosions, crashes).
 * Traumatic damage dispersed over the entire body. If character attempts to reduce
 * damage (Reflex save, defensive action), damage is divided equally between
 * Vitality and Health, regardless of whether the reduction attempt was successful.
 * 
 * @param {number} incomingDamage - Raw incoming concussive damage
 * @param {boolean} [attemptedReduction=true] - Whether the character attempted to mitigate/reduce
 * @returns {object} Split allocation { vitalityDamage, healthDamage, wasSplit }
 */
export function calculateConcussiveDamageSplit(incomingDamage = 0, attemptedReduction = true) {
  const dmg = Math.max(0, Number(incomingDamage) || 0);
  if (attemptedReduction && dmg > 0) {
    const vitDmg = Math.ceil(dmg / 2);
    const heaDmg = Math.floor(dmg / 2);
    return {
      vitalityDamage: vitDmg,
      healthDamage: heaDmg,
      totalDamage: dmg,
      wasSplit: true
    };
  }

  return {
    vitalityDamage: dmg,
    healthDamage: 0,
    totalDamage: dmg,
    wasSplit: false
  };
}

/**
 * Canonical Damage Resolution Engine according to Tangent rules:
 * 1. Health vs. Vitality:
 *    - Vitality represents stamina, luck, and minor bruising. This is a track of nonlethal damage.
 *    - Health represents physical trauma and structural integrity. It is lost from lethal damage
 *      or after Vitality is depleted.
 *    - Nonlethal damage directly depletes Vitality. When Vitality is 0, excess spills into Health.
 *    - Lethal damage (including Critical Hits) directly depletes Health. Any excess damage beyond
 *      0 Health is applied to Vitality (if any remains).
 *    - Synthetics / non-standard anatomies take damage directly to Structure (no Vitality buffer).
 *    - Concussive damage with attempted reduction splits 50/50 between Vitality and Health.
 * 
 * 2. Threshold of Death & Death's Door:
 *    - 0 Health (Incapacitated): The character falls unconscious immediately, drops anything
 *      they are holding, and falls Prone. Excess damage applied to Vitality.
 *    - Death's Door: Reached when Health is 0 AND Vitality is depleted (0).
 *      - Condition: Comatose and severely wounded.
 *      - The Clock: Character has a number of rounds equal to Stamina Score (min 1 round) to receive aid.
 *      - Stabilization: DC 15 Medicine check or healing magic/tech stops the clock. Remains unconscious.
 *      - Death: Permanent death when clock expires.
 *      - Massive Damage: Single hit >= STA score while at Death's Door causes instant death.
 * 
 * @param {object} params
 * @param {number} [params.currentVitality=30]
 * @param {number} [params.currentHealth=30]
 * @param {number} [params.currentStructure=60]
 * @param {boolean} [params.isSynthetic=false]
 * @param {number} [params.incomingDamage=0]
 * @param {boolean} [params.isNonLethal=false]
 * @param {boolean} [params.isCritical=false]
 * @param {boolean} [params.isConcussive=false]
 * @param {boolean} [params.attemptedReduction=true]
 * @param {number} [params.toughness=0]
 * @param {number} [params.armorDR=0]
 * @param {number} [params.staminaScore=0]
 * @param {boolean} [params.isAtDeathsDoor=false]
 * @param {number} [params.deathClockCurrent=undefined]
 * @returns {object} Damage resolution state
 */
/**
 * Calculates Diminishing Returns Armor Stacking across multiple armor layers.
 * - Filters positive numbers from armorLayers and sorts descending: [highest, ...rest].
 * - Base = highest.
 * - Each additional layer d_i > 0 in rest adds Math.ceil(d_i / 5) separately.
 *
 * @param {Array<number>} [armorLayers=[]]
 * @returns {object} { highestDR, bonusDR, totalDR, layerBreakdowns }
 */
export function calculateStackedArmorDR(armorLayers = []) {
  const validLayers = (Array.isArray(armorLayers) ? armorLayers : [])
    .map(v => (typeof v === 'object' && v !== null ? Number(v.dr ?? v.armorDR ?? v.value ?? 0) : Number(v)))
    .filter(n => Number.isFinite(n) && n > 0)
    .sort((a, b) => b - a);

  if (validLayers.length === 0) {
    return {
      highestDR: 0,
      bonusDR: 0,
      totalDR: 0,
      layerBreakdowns: []
    };
  }

  const [highest, ...rest] = validLayers;
  const layerBreakdowns = [{ baseDR: highest, addedDR: highest, isPrimary: true }];
  let bonusDR = 0;

  for (const d of rest) {
    const added = Math.ceil(d / 5);
    bonusDR += added;
    layerBreakdowns.push({ baseDR: d, addedDR: added, isPrimary: false });
  }

  return {
    highestDR: highest,
    bonusDR,
    totalDR: highest + bonusDR,
    layerBreakdowns
  };
}

export function applyDamageToEntity({
  currentVitality = 30,
  currentHealth = 30,
  currentStructure = 60,
  isSynthetic = false,
  incomingDamage = 0,
  isNonLethal = false,
  isCritical = false,
  isConcussive = false,
  attemptedReduction = true,
  auraDr = 0,
  barrierDr = 0,
  corpusDr = 0,
  toughness = undefined,
  armorDR = 0,
  armorLayers = [],
  armorPenetration = 0,
  damageType = 'kinetic',
  isOverchannelBurn = false,
  directToHealth = false,
  bypassVitality = false,
  baseWeaponRawDamage = undefined,
  sneakAttackBonusDamage = 0,
  staminaScore = 0,
  isAtDeathsDoor = false,
  inMortalityState = false,
  deathClockCurrent = undefined,
  stabilityCurrent = undefined
} = {}) {
  const rawDmgInput = Math.max(0, Number(incomingDamage) || 0);
  const dmgType = String(damageType || 'kinetic').toLowerCase();
  const bypassesAllMitigation = dmgType === 'bleed' || Boolean(isOverchannelBurn);

  // Diminishing Returns Armor Stacking: highest layer + Math.ceil(d_i / 5) for each additional positive layer
  const stackedArmor = Array.isArray(armorLayers) && armorLayers.length > 0
    ? calculateStackedArmorDR(armorLayers)
    : calculateStackedArmorDR(Number(armorDR) > 0 ? [Number(armorDR)] : []);
  const baseHighestDR = stackedArmor.totalDR > 0
    ? stackedArmor.totalDR
    : Math.max(0, Number(armorDR) || 0);

  let domainDR = baseHighestDR;
  if (
    bypassesAllMitigation ||
    dmgType === 'spectral' ||
    dmgType === 'phase' ||
    dmgType === 'dimensional' ||
    dmgType === 'mental' ||
    dmgType === 'psyche' ||
    dmgType === 'psionic' ||
    dmgType === 'sonic' ||
    dmgType === 'sound'
  ) {
    domainDR = 0;
  } else if (dmgType === 'force' || dmgType === 'force_pulse' || isConcussive || dmgType === 'concussive' || dmgType === 'impact') {
    domainDR = Math.floor(domainDR / 2);
  }

  const effectiveArmorDR = bypassesAllMitigation ? 0 : Math.max(0, domainDR - Math.max(0, Number(armorPenetration) || 0));

  // Sneak Attack DR Gate: bonus precision dice only apply if base weapon damage deals >= 1 point past Effective Armor DR
  let rawDmg = rawDmgInput;
  let sneakAttackBonusApplied = 0;
  const sneakBonus = Math.max(0, Number(sneakAttackBonusDamage) || 0);
  if (sneakBonus > 0) {
    const baseRaw = baseWeaponRawDamage !== undefined
      ? Math.max(0, Number(baseWeaponRawDamage) || 0)
      : Math.max(0, rawDmgInput - sneakBonus);
    if (baseRaw - effectiveArmorDR >= 1) {
      sneakAttackBonusApplied = sneakBonus;
      rawDmg = baseRaw + sneakBonus;
    } else {
      sneakAttackBonusApplied = 0;
      rawDmg = baseRaw;
    }
  }

  // LAW-53 6-Layer Pre/Post Armor Soak (Aura -> Fields -> Barrier -> Armor -> Corpus -> Stamina, 0 floor)
  const effectiveAuraDR = bypassesAllMitigation ? 0 : Math.max(0, Number(auraDr) || 0);
  const afterAura = Math.max(0, rawDmg - effectiveAuraDR);
  const effectiveBarrierDR = bypassesAllMitigation ? 0 : Math.max(0, Number(barrierDr) || 0);
  const afterBarrier = Math.max(0, afterAura - effectiveBarrierDR);
  const damageAfterArmor = Math.max(0, afterBarrier - effectiveArmorDR);
  const effectiveCorpusDR = bypassesAllMitigation ? 0 : Math.max(0, Number(corpusDr) || 0);
  const damageAfterDefenses = Math.max(0, damageAfterArmor - effectiveCorpusDR);

  const effectiveToughness = bypassesAllMitigation
    ? 0
    : ((toughness !== undefined && toughness !== null)
      ? Math.max(0, Number(toughness) || 0)
      : Math.max(0, Number(staminaScore) || 0));

  // Canonical rule (LAW-53 / 3.00 COMBAT.md):
  // Total Net Damage = max(0, Raw Damage - (Aura + Barrier + Effective Armor DR + Corpus + Stamina Toughness))
  const netDamage = damageAfterDefenses > 0
    ? Math.max(0, damageAfterDefenses - effectiveToughness)
    : 0;

  const damageSoaked = Math.max(0, rawDmgInput - netDamage);
  const stabilityMax = calculateStabilityPoints(staminaScore);

  if (isSynthetic) {
    // Synthetics and constructs use Structure and are immune to non-lethal damage.
    if (isNonLethal) {
      return {
        newVitality: 0,
        newHealth: 0,
        newStructure: currentStructure,
        damageSoaked: rawDmgInput,
        effectiveArmorDR,
        sneakAttackBonusApplied,
        netDamage: 0,
        spillover: 0,
        excessToVitality: 0,
        excessToStability: 0,
        incapacitated: false,
        unconscious: false,
        prone: false,
        droppedHeldItems: false,
        inMortalityState: false,
        atDeathsDoor: false,
        isAtDeathsDoor: false,
        comatose: false,
        isComatose: false,
        stabilityPoints: null,
        stabilityMax: null,
        deathClock: null,
        deathClockRemaining: null,
        deathClockMax: null,
        massiveDamageDeath: false,
        instantDeath: false,
        dead: false,
        isDead: false,
        conditions: [],
        isSynthetic: true,
        isNonLethalImmune: true
      };
    }

    // Structure damage directly, no Vitality buffer
    const newStructure = Math.max(0, currentStructure - netDamage);
    const destroyed = newStructure <= 0;
    const conditions = destroyed ? ['Dead'] : [];
    return {
      newVitality: 0,
      newHealth: 0,
      newStructure,
      damageSoaked,
      effectiveArmorDR,
      sneakAttackBonusApplied,
      netDamage,
      spillover: 0,
      excessToVitality: 0,
      excessToStability: 0,
      incapacitated: destroyed,
      unconscious: destroyed,
      prone: destroyed,
      droppedHeldItems: destroyed,
      inMortalityState: false,
      atDeathsDoor: false,
      isAtDeathsDoor: false,
      comatose: false,
      isComatose: false,
      stabilityPoints: null,
      stabilityMax: null,
      deathClock: null,
      deathClockRemaining: null,
      deathClockMax: null,
      massiveDamageDeath: false,
      instantDeath: false,
      dead: destroyed,
      isDead: destroyed,
      conditions,
      isSynthetic: true
    };
  }

  // Biological / living targets (LAW-06 / LAW-10: lethal strikes & Bleed hit Health directly; LAW-54: Overchannel Burn & non-lethal hit Vitality first)
  const wasInMortalityState = Boolean(inMortalityState || isAtDeathsDoor || currentHealth <= 0);
  const bypassesVitality = Boolean(
    dmgType === 'bleed' || directToHealth || bypassVitality || (!isNonLethal && !isOverchannelBurn)
  );

  let newVitality = currentVitality;
  let newHealth = currentHealth;
  let spillover = 0;
  let excessToVitality = 0;
  let excessToStability = 0;
  let concussiveSplit = null;

  if ((isConcussive || dmgType === 'concussive' || dmgType === 'impact') && attemptedReduction) {
    concussiveSplit = calculateConcussiveDamageSplit(netDamage, true);
    let remVit = currentVitality - concussiveSplit.vitalityDamage;
    let remHealth = currentHealth - concussiveSplit.healthDamage;

    if (remVit < 0) {
      spillover = Math.abs(remVit);
      remHealth -= spillover;
      remVit = 0;
    }
    if (remHealth < 0) {
      excessToStability = Math.abs(remHealth);
      remHealth = 0;
    }

    newVitality = remVit;
    newHealth = remHealth;
  } else if (bypassesVitality) {
    // Lethal strikes, lethal Critical Hits, Bleed, and explicit directToHealth strike Health directly
    const remHealth = currentHealth - netDamage;
    if (remHealth < 0) {
      excessToStability = Math.abs(remHealth);
      newHealth = 0;
    } else {
      newHealth = remHealth;
    }
  } else {
    // Non-Lethal / Overchannel Burn Vitality-First Routing:
    // Deplete Vitality first; once Vitality hits 0, excess spills into Health; excess past 0 Health reduces Stability.
    let remVit = currentVitality - netDamage;
    if (remVit < 0) {
      spillover = Math.abs(remVit);
      remVit = 0;
    }
    newVitality = remVit;

    const remHealth = currentHealth - spillover;
    if (remHealth < 0) {
      excessToStability = Math.abs(remHealth);
      newHealth = 0;
    } else {
      newHealth = remHealth;
    }
  }

  const zeroHealth = newHealth <= 0;
  const incapacitated = zeroHealth;
  const unconscious = zeroHealth;
  const prone = zeroHealth;
  const droppedHeldItems = zeroHealth;
  const entersMortality = zeroHealth;
  const comatose = entersMortality;

  // Massive Damage: single hit >= (STA + 5) while at 0 Health or overflow >= (STA + 5) causes instant clinical death
  let massiveDamageDeath = wasInMortalityState
    ? Boolean(netDamage >= stabilityMax)
    : Boolean(zeroHealth && excessToStability >= stabilityMax);
  const priorStability = stabilityCurrent !== undefined && stabilityCurrent !== null
    ? Number(stabilityCurrent)
    : (deathClockCurrent !== undefined && deathClockCurrent !== null ? Number(deathClockCurrent) : stabilityMax);

  let stabilityPoints = null;
  if (entersMortality) {
    if (massiveDamageDeath) {
      stabilityPoints = 0;
    } else if (wasInMortalityState) {
      const startingStability = Math.min(priorStability, stabilityMax);
      stabilityPoints = Math.max(0, startingStability - netDamage);
    } else {
      stabilityPoints = stabilityMax;
    }
  }

  const dead = massiveDamageDeath || (stabilityPoints !== null && stabilityPoints <= 0);

  const conditions = [];
  if (dead) {
    conditions.push('Dead');
  } else if (entersMortality) {
    conditions.push('Incapacitated', 'Unconscious', 'Prone', 'Bleeding Out', 'Comatose', "Death's Door", 'Mortality State');
  }

  return {
    newVitality,
    newHealth,
    newStructure: 0,
    damageSoaked,
    effectiveArmorDR,
    sneakAttackBonusApplied,
    netDamage,
    vitalityDamageTaken: currentVitality - newVitality,
    healthDamageTaken: currentHealth - newHealth,
    spillover,
    excessToVitality,
    excessToStability,
    incapacitated,
    unconscious,
    prone,
    droppedHeldItems,
    inMortalityState: entersMortality,
    atDeathsDoor: entersMortality,
    isAtDeathsDoor: entersMortality,
    comatose,
    isComatose: comatose,
    stabilityPoints,
    stabilityMax,
    deathClock: stabilityPoints,
    deathClockRemaining: stabilityPoints,
    deathClockMax: stabilityMax,
    massiveDamageDeath,
    instantDeath: massiveDamageDeath,
    dead,
    isDead: dead,
    conditions,
    isSynthetic: false,
    concussiveSplit
  };
}

/**
 * Calculates Unified Mortality State Stability Points based on Stamina score (STA + 5, min 1).
 *
 * @param {number} staminaScore
 * @returns {number}
 */
export function calculateStabilityPoints(staminaScore = 0) {
  const parsed = Number(staminaScore);
  const sta = Number.isFinite(parsed) ? parsed : 0;
  return Math.max(1, sta + 5);
}

/**
 * Backward-compatible alias for calculateStabilityPoints (STA + 5).
 *
 * @param {number} staminaScore
 * @returns {number}
 */
export function calculateDeathClock(staminaScore = 0) {
  return calculateStabilityPoints(staminaScore);
}

/**
 * Checks if a single hit meets or exceeds (STA + 5) for Massive Damage clinical death threshold.
 *
 * @param {number} incomingDamage Net damage after soak
 * @param {number} staminaScore
 * @returns {boolean}
 */
export function checkMassiveDamage(incomingDamage, staminaScore = 0) {
  const dmg = Math.max(0, Number(incomingDamage) || 0);
  return dmg >= calculateStabilityPoints(staminaScore);
}

/**
 * Resolves stabilization attempt for a dying character in the Mortality State (0 Health):
 * A successful Medicine (CR 15) check or metaphysical healing (Entropy: Order) stops Bleeding Out.
 * The character remains unconscious at 0 Health unless healed above 0 Health.
 *
 * @param {object} params
 * @param {number} [params.medicineCheckRoll=0]
 * @param {boolean} [params.isMedicineSuccess=false]
 * @param {boolean} [params.hasHealingEffect=false]
 * @returns {object}
 */
export function stabilizeEntity({
  medicineCheckRoll = 0,
  isMedicineSuccess = false,
  hasHealingEffect = false
} = {}) {
  const isStabilized = Boolean(hasHealingEffect || isMedicineSuccess || (Number(medicineCheckRoll) >= 15));
  return {
    stabilized: isStabilized,
    targetCR: 15,
    targetDC: 15,
    roll: Number(medicineCheckRoll) || 0,
    hasHealingEffect: Boolean(hasHealingEffect),
    remainsUnconscious: true,
    noLongerDying: isStabilized,
    conditions: isStabilized
      ? ['Incapacitated', 'Unconscious', 'Prone', 'Stabilized']
      : ['Incapacitated', 'Unconscious', 'Prone', 'Bleeding Out', 'Mortality State']
  };
}

/**
 * Advances the Mortality State bleed-out by 1 round:
 * - Fortitude Stabilization Save CR = 10 + roundsDowned.
 * - Beating the CR by +5 or more self-stabilizes the character.
 * - Meeting the CR prevents Stability loss for that round.
 * - Failing (or no save rolled) deducts 1 Stability Point; reaching 0 Stability causes clinical death.
 *
 * @param {object} params
 * @param {number} [params.currentClock] Current Stability Points remaining
 * @param {number} [params.stabilityPoints] Alias for currentClock
 * @param {boolean} [params.isStabilized=false]
 * @param {number} [params.fortitudeSaveRoll=undefined]
 * @param {number} [params.roundsDowned=0]
 * @returns {object}
 */
export function advanceDeathClock({
  currentClock = undefined,
  stabilityPoints = undefined,
  isStabilized = false,
  fortitudeSaveRoll = undefined,
  roundsDowned = 0
} = {}) {
  const current = stabilityPoints !== undefined && stabilityPoints !== null
    ? Number(stabilityPoints)
    : (currentClock !== undefined && currentClock !== null ? Number(currentClock) : 1);
  const saveCR = 10 + Math.max(0, Number(roundsDowned) || 0);

  if (isStabilized) {
    return {
      currentClock: current,
      stabilityPoints: current,
      saveCR,
      saveDC: saveCR,
      isStabilized: true,
      selfStabilized: false,
      dead: false
    };
  }

  if (fortitudeSaveRoll !== undefined && fortitudeSaveRoll !== null) {
    const rollVal = Number(fortitudeSaveRoll);
    if (rollVal >= saveCR + 5) {
      return {
        currentClock: current,
        stabilityPoints: current,
        saveCR,
        saveDC: saveCR,
        isStabilized: true,
        selfStabilized: true,
        dead: false
      };
    }
    if (rollVal >= saveCR) {
      return {
        currentClock: current,
        stabilityPoints: current,
        saveCR,
        saveDC: saveCR,
        isStabilized: false,
        selfStabilized: false,
        dead: current <= 0
      };
    }
  }

  const next = Math.max(0, current - 1);
  return {
    currentClock: next,
    stabilityPoints: next,
    saveCR,
    saveDC: saveCR,
    isStabilized: false,
    selfStabilized: false,
    dead: next <= 0
  };
}

export const advanceMortalityTurn = advanceDeathClock;

/**
 * Revivification ("The High Cost of Dying" — 1.01.RestAndDying.md):
 * Return from clinical death via TL 5 Resuscitation or Entropy: Order Rank 21+.
 * Penalties:
 * - Restored to 1 Health with the Exhausted condition applied.
 * - Loses ALL remaining Karma Points (reset to 0).
 * - Suffers +5 Award Points (AP) Debt.
 *
 * @param {object} params
 * @param {object} params.characterData
 * @param {number} [params.revivedHealth=1] Initial Health restored on revivification
 * @returns {object}
 */
export function revivifyEntity({ characterData = {}, revivedHealth = 1 } = {}) {
  const currentDebt = Number(characterData.experience_debt || 0);
  const karmaLost = Math.max(0, Number(characterData.karma || 0));
  const clearedDeathStates = new Set([
    'dead',
    "death's door",
    'comatose',
    'bleeding out',
    'mortality state',
    'incapacitated',
    'unconscious',
    'stabilized'
  ]);
  const priorConditions = Array.isArray(characterData.active_conditions)
    ? characterData.active_conditions
    : (Array.isArray(characterData.conditions) ? characterData.conditions : []);
  const filteredConditions = priorConditions.filter(
    c => typeof c === 'string' && !clearedDeathStates.has(c.trim().toLowerCase())
  );
  if (!filteredConditions.some(c => c.trim().toLowerCase() === 'exhausted')) {
    filteredConditions.push('Exhausted');
  }

  const updatedData = {
    ...characterData,
    current_health: Math.max(1, Number(revivedHealth) || 1),
    is_dead: false,
    in_mortality_state: false,
    is_at_deaths_door: false,
    stability_points: null,
    death_clock: null,
    is_stabilized: true,
    is_comatose: false,
    active_conditions: filteredConditions,
    conditions: filteredConditions,
    karma: 0,
    experience_debt: currentDebt + 5
  };
  return {
    success: true,
    updatedData,
    penalties: {
      karmaLost,
      karmaRemaining: 0,
      experienceDebtAdded: 5,
      totalExperienceDebt: currentDebt + 5,
      exhaustedConditionApplied: true
    }
  };
}

// ═══════════════════════════════════════════════════════════
// EXPERIENCE & ADVANCEMENT CALCULATION ENGINES
// Pure rule helpers for Award Points (AP), Increment Rule, and Debt
// ═══════════════════════════════════════════════════════════

/**
 * Calculates the overall Character Point and Award Point pool status.
 *
 * @param {object} params
 * @param {number} [params.startingCP=150] Base creation budget (BP/CP)
 * @param {number} [params.earnedAP=0] Cumulative lifetime AP awarded
 * @param {number} [params.spentCP=0] Total points spent across all traits
 * @param {number} [params.experienceDebt=0] Outstanding revivification trauma debt
 * @returns {object}
 */
export function calculateExperiencePool({ startingCP = 150, earnedAP = 0, spentCP = 0, experienceDebt = 0 } = {}) {
  const startingBudget = Math.max(0, Number(startingCP) || 150);
  const totalEarnedAP = Math.max(0, Number(earnedAP) || 0);
  const totalBudget = startingBudget + totalEarnedAP;
  const totalSpent = Math.max(0, Number(spentCP) || 0);
  const availableAP = Math.max(0, totalEarnedAP - Math.max(0, totalSpent - startingBudget));
  const remainingBudget = totalBudget - totalSpent;
  const activeDebt = Math.max(0, Number(experienceDebt) || 0);

  return {
    startingBudget,
    totalEarnedAP,
    totalBudget,
    totalSpent,
    availableAP,
    remainingBudget,
    activeDebt,
    isOverBudget: totalSpent > totalBudget,
    deficit: Math.max(0, totalSpent - totalBudget)
  };
}

/**
 * Applies an experience award to a character sheet.
 * Records the award into the experience_awards log and increases earned_ap.
 * Optionally settles active Award Points (AP) Debt if requested.
 *
 * @param {object} characterData
 * @param {object} awardDetails
 * @param {number} awardDetails.amount Number of AP awarded (must be >= 1)
 * @param {string} awardDetails.category 'story' | 'session' | 'epic' | 'custom'
 * @param {string} [awardDetails.awardId] Subcategory ID
 * @param {string} [awardDetails.reason] Human-readable description
 * @param {string} [awardDetails.notes] Additional notes
 * @param {number} [awardDetails.sessionNumber]
 * @param {boolean} [awardDetails.autoPayDebt=false] Automatically dedicate AP to pay off debt
 * @returns {object} { updatedData, awardEntry, newEarnedAP, remainingDebt, debtPaid }
 */
export function applyExperienceAward(characterData = {}, awardDetails = {}) {
  const amount = Math.max(1, parseInt(awardDetails.amount, 10) || 1);
  const currentEarnedAP = Math.max(0, Number(characterData.earned_ap || 0));
  const currentDebt = Math.max(0, Number(characterData.experience_debt || 0));
  const existingAwards = Array.isArray(characterData.experience_awards) ? [...characterData.experience_awards] : [];

  let debtPaid = 0;
  let remainingDebt = currentDebt;

  if (awardDetails.autoPayDebt && currentDebt > 0) {
    debtPaid = Math.min(amount, currentDebt);
    remainingDebt = currentDebt - debtPaid;
  }

  const awardEntry = {
    id: `award-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    timestamp: new Date().toISOString(),
    amount,
    category: awardDetails.category || 'session',
    awardId: awardDetails.awardId || 'general_award',
    reason: awardDetails.reason || 'Experience Award',
    notes: awardDetails.notes || '',
    sessionNumber: awardDetails.sessionNumber || null,
    debtPaid
  };

  existingAwards.unshift(awardEntry);

  const updatedData = {
    ...characterData,
    earned_ap: currentEarnedAP + amount,
    experience_awards: existingAwards,
    experience_debt: remainingDebt
  };

  return {
    success: true,
    updatedData,
    awardEntry,
    newEarnedAP: currentEarnedAP + amount,
    debtPaid,
    remainingDebt
  };
}

/**
 * Validates whether a requested progression spend satisfies the critical Increment Rule:
 * "Abilities, skills or other traits may ONLY HAVE A 1 POINT INCREMENT OF ANY SCORE PER EXPERIENCE AWARD."
 *
 * @param {object} params
 * @param {object} params.characterData Current character sheet data
 * @param {string} params.targetType 'skill' | 'primary_attr' | 'sub_attr' | 'feature' | 'vitality' | 'health' | 'discipline'
 * @param {string} params.targetKey Key identifier of the trait (e.g., 'skill-athletics-rank')
 * @param {number} [params.increment=1] The point increment attempted
 * @param {number} [params.costAP=1] Point cost in AP
 * @param {string} [params.awardId=null] ID of the award event this spend is tied to
 * @returns {object} { valid: boolean, error?: string, costAP: number }
 */
export function validateExperienceSpend({
  characterData = {},
  targetType = 'skill',
  targetKey = '',
  increment = 1,
  costAP = 1,
  awardId = null
} = {}) {
  const inc = Number(increment) || 1;

  // 1. Vitality & Health scale by 5 points per 1 AP, so max increment per award is +5 points
  if (targetType === 'vitality' || targetType === 'health') {
    if (inc > 5) {
      return {
        valid: false,
        error: `The Increment Rule: Vitals may only be increased by +5 points (1 AP) per experience award event. Attempted +${inc}.`,
        costAP
      };
    }
  } else {
    // 2. All other abilities, skills, and traits may only have a 1-point increment per award
    if (inc > 1) {
      return {
        valid: false,
        error: `The Increment Rule (CRITICAL): Abilities, skills, or other traits may only have a 1-point increment of any score per experience award event. Attempted +${inc}.`,
        costAP
      };
    }
  }

  // 3. If tied to a specific awardId, verify whether this targetKey was already incremented for this awardId
  if (awardId && Array.isArray(characterData.experience_spends)) {
    const priorSpendForAward = characterData.experience_spends.find(
      s => s.awardId === awardId && s.targetKey === targetKey
    );
    if (priorSpendForAward) {
      return {
        valid: false,
        error: `The Increment Rule: Trait "${targetKey}" has already been incremented for this experience award event (${awardId}). You must wait for a subsequent award event to increase it again.`,
        costAP
      };
    }
  }

  return {
    valid: true,
    costAP: Math.max(1, Number(costAP) || 1),
    increment: inc
  };
}

/**
 * Settles outstanding Award Points (AP) Debt using Award Points (AP) or direct debt reduction.
 *
 * @param {object} params
 * @param {object} params.characterData
 * @param {number} [params.apAmount=1] Amount of AP dedicated to paying debt
 * @returns {object} { updatedData, previousDebt, debtPaid, remainingDebt }
 */
export function settleExperienceDebt({ characterData = {}, apAmount = 1 } = {}) {
  const currentDebt = Math.max(0, Number(characterData.experience_debt || 0));
  const toPay = Math.min(currentDebt, Math.max(1, Number(apAmount) || 1));
  const remainingDebt = Math.max(0, currentDebt - toPay);

  const updatedData = {
    ...characterData,
    experience_debt: remainingDebt
  };

  return {
    success: true,
    updatedData,
    previousDebt: currentDebt,
    debtPaid: toPay,
    remainingDebt
  };
}

// ═══════════════════════════════════════════════════════════
// IDENTITY TRANSITION & TRAIT SYNCHRONIZATION RE-EXPORTS
// ═══════════════════════════════════════════════════════════
export {
  applySpeciesTransition,
  applyArchetypeTransition,
  applyOccupationTransition,
  applyOriginTransition,
  applyFactionTransition,
  applyIdentityFieldTransition,
  resolveCatalogItem,
  normalizeTraitString
} from './tangentIdentityEngine.js';

/**
 * Resolves the canonical Character Point (CP) / Build Point (BP) cost for a trait
 * based on its tier in the Species / Trait Matrix:
 * - Basic: 1 CP
 * - Advanced: 2 CP
 * - Elite: 4 CP
 *
 * @param {string|object} trait - Trait object or name/id
 * @returns {number} 1, 2, or 4 CP
 */
export function getCanonicalTraitCost(trait) {
  if (typeof trait === 'number') return trait;
  if (!trait) return 1;
  if (typeof trait === 'object') {
    if (trait.cp !== undefined && trait.cp !== null && trait.cp !== '' && Number(trait.cp) > 0) {
      return Number(trait.cp);
    }
    if (trait.bp !== undefined && trait.bp !== null && trait.bp !== '' && Number(trait.bp) > 0) {
      return Number(trait.bp);
    }
    if (trait.trait_tier === 'Elite') return 4;
    if (trait.trait_tier === 'Advanced') return 2;
    if (trait.trait_tier === 'Basic') return 1;
  }
  const idOrName = typeof trait === 'object' ? (trait.id || trait.name || '') : String(trait);
  const clean = idOrName.toLowerCase().trim();
  const normId = clean.replace(/^trait-species-/, '').replace(/^trait-/, '');
  const all = (DEFAULT_SPECIES_TRAITS && DEFAULT_SPECIES_TRAITS.length > 0)
    ? DEFAULT_SPECIES_TRAITS
    : [...SPECIES_TRAITS_BASIC, ...SPECIES_TRAITS_ADVANCED, ...SPECIES_TRAITS_ELITE];
  const found = all.find(t => 
    t.id.toLowerCase() === clean || 
    t.name.toLowerCase() === clean ||
    t.id.toLowerCase() === ('trait-' + normId) ||
    t.id.toLowerCase() === normId
  );
  if (found) {
    if (found.trait_tier === 'Elite' || found.bp === 4) return 4;
    if (found.trait_tier === 'Advanced' || found.bp === 2) return 2;
    return 1;
  }
  return 1;
}

/**
 * Computes comprehensive character point (CP) economy breakdown, ensuring that all
 * attribute modifiers, features, skills, and traits picked from selection pools granted
 * from Species, Occupation, Origin, or Faction are never charged CP in the 150 CP pool.
 *
 * @param {object} characterData - Current persona sheet data
 * @param {object} [options={}] - Calculation options
 * @param {object} [options.derivedStats={}] - Derived stats including purchased health/vitality
 * @param {object} [options.dbData={}] - Ingested database cache
 * @param {object} [options.identityPools=null] - Precomputed identity pools metadata
 * @returns {object} Full economy metrics and itemized accounting
 */
export function computeEconomyBreakdown(characterData = {}, options = {}) {
  const { derivedStats = {}, dbData = {}, identityPools = null } = options;
  const startingCP = parseInt(characterData['starting-cp'] || 150, 10);
  const itemizedList = [];

  // Helper for safe CP extraction (Strictly checks cp and cost_cp; does NOT treat item.cost as CP since item.cost represents Credits)
  const getItemCP = (item, defaultCost = 0) => {
    if (typeof item === 'object' && item !== null) {
      if (item.cp !== undefined && item.cp !== null && item.cp !== '') {
        return parseInt(item.cp, 10) || 0;
      }
      if (item.cost_cp !== undefined && item.cost_cp !== null && item.cost_cp !== '') {
        return parseInt(item.cost_cp, 10) || 0;
      }
    }
    if (typeof item === 'number') return item;
    return defaultCost;
  };

  const normTrait = (t) => normalizeTraitString(t).toLowerCase().trim();

  // 1. Identity Selections (Species, Occupation, Origin, Faction, Archetype)
  let identityCost = 0;
  let speciesCostBreakdown = null;

  // Species Package
  const speciesRaw = characterData['char-species'];
  if (speciesRaw) {
    const spCost = calculateFullSpeciesCost(speciesRaw, dbData);
    speciesCostBreakdown = spCost;
    identityCost += spCost.totalCost;
    itemizedList.push({
      category: 'Species Package',
      item: spCost.speciesName || String(speciesRaw),
      val: spCost.summaryText || `${spCost.totalCost} CP Package`,
      costVal: spCost.totalCost,
      cost: `${spCost.totalCost} CP`,
      breakdown: spCost.breakdown,
      itemized: spCost.itemized
    });
  } else {
    itemizedList.push({
      category: 'Species Package',
      item: 'None Selected',
      val: '0 CP Baseline',
      costVal: 0,
      cost: '0 CP'
    });
  }

  // Other Identity selections (Archetype, Occupation, Origin, Faction)
  const otherIdentities = [
    { key: 'char-archetype', label: 'Archetype', defaultVal: 'Archetype Chassis (80 CP Blueprint)' },
    { key: 'char-occu', label: 'Occupation', defaultVal: 'Career Package (20 SP Pool - Supplemental)' },
    { key: 'char-origin', label: 'Origin', defaultVal: 'Homeworld Package (20 SP Pool - Supplemental)' },
    { key: 'char-faction', label: 'Faction', defaultVal: 'Allegiance Package (20 SP Pool - Supplemental)' }
  ];

  otherIdentities.forEach(({ key, label, defaultVal }) => {
    const val = characterData[key];
    const name = typeof val === 'object' ? (val.name || val.title || '') : String(val || '');
    // Origin, Occupation, and Faction are supplemental and separate from the 150 CP pool. They cost 0 CP.
    const isSupplemental = ['char-occu', 'char-origin', 'char-faction'].includes(key);
    const cost = isSupplemental ? 0 : (val ? getItemCP(val, 0) : 0);
    identityCost += cost;
    itemizedList.push({
      category: label,
      item: name || 'None Selected',
      val: name ? (typeof val === 'object' && val.summary ? val.summary : defaultVal) : 'Optional Selection',
      costVal: cost,
      cost: `${cost} CP`
    });
  });

  // Secondary Origin & Occupation if present
  const secOrigin = characterData['char-secondary-origin'] || characterData['char-origin-secondary'];
  if (secOrigin) {
    itemizedList.push({
      category: 'Secondary Origin',
      item: String(secOrigin),
      val: 'Expanded Homeworld Heritage (0 CP Supplemental)',
      costVal: 0,
      cost: '0 CP'
    });
  }
  const secOccu = characterData['char-secondary-occu'] || characterData['char-background-occu'] || characterData['char-occu-secondary'];
  if (secOccu) {
    itemizedList.push({
      category: 'Secondary Occupation',
      item: String(secOccu),
      val: 'Dual Career Background (0 CP Supplemental)',
      costVal: 0,
      cost: '0 CP'
    });
  }

  // 1b. Technology Level (TL 0-5; TL3 = 0 CP Baseline; 10 CP / diff from 3)
  const rawTL = characterData['tech-level'] !== undefined && characterData['tech-level'] !== null && characterData['tech-level'] !== ''
    ? parseInt(characterData['tech-level'], 10)
    : 3;
  const techLevel = Math.min(5, Math.max(0, isNaN(rawTL) ? 3 : rawTL));
  const techLevelCost = (techLevel - 3) * 10;

  const tlLabels = {
    0: 'TL0 - Stone Age (+30 CP Awarded)',
    1: 'TL1 - Primitive (+20 CP Awarded)',
    2: 'TL2 - Industrial (+10 CP Awarded)',
    3: 'TL3 - Spacefaring Standard (0 CP Baseline)',
    4: 'TL4 - Advanced (10 CP Cost)',
    5: 'TL5 - Theoretical (20 CP Cost)'
  };
  itemizedList.push({
    category: 'Technology Level',
    item: `Tech Level ${techLevel}`,
    val: tlLabels[techLevel] || `Tech Level ${techLevel} (${techLevelCost >= 0 ? '+' : ''}${techLevelCost} CP)`,
    costVal: techLevelCost,
    cost: techLevelCost === 0 ? '0 CP' : (techLevelCost > 0 ? `${techLevelCost} CP` : `-${Math.abs(techLevelCost)} CP`)
  });

  // 1c. Meta Level (ML 0-5; ML3 = 0 CP Baseline; 10 CP / diff from 3)
  const rawML = characterData['magic-level'] !== undefined && characterData['magic-level'] !== null && characterData['magic-level'] !== ''
    ? parseInt(characterData['magic-level'], 10)
    : (characterData['meta-level'] !== undefined && characterData['meta-level'] !== null && characterData['meta-level'] !== '' ? parseInt(characterData['meta-level'], 10) : 3);
  const metaLevel = Math.min(5, Math.max(0, isNaN(rawML) ? 3 : rawML));
  const metaLevelCost = (metaLevel - 3) * 10;

  const mlLabels = {
    0: 'ML0 - Mundane / Null (+30 CP Awarded)',
    1: 'ML1 - Latent / Low Magic (+20 CP Awarded)',
    2: 'ML2 - Practiced (+10 CP Awarded)',
    3: 'ML3 - Standard Metaphysics (0 CP Baseline)',
    4: 'ML4 - High Magic / Adept (10 CP Cost)',
    5: 'ML5 - Archon / Mythic (20 CP Cost)'
  };
  itemizedList.push({
    category: 'Meta Level',
    item: `Meta Level ${metaLevel}`,
    val: mlLabels[metaLevel] || `Meta Level ${metaLevel} (${metaLevelCost >= 0 ? '+' : ''}${metaLevelCost} CP)`,
    costVal: metaLevelCost,
    cost: metaLevelCost === 0 ? '0 CP' : (metaLevelCost > 0 ? `${metaLevelCost} CP` : `-${Math.abs(metaLevelCost)} CP`)
  });

  // 2. Primary Attributes & Species/Pool Granted Attribute Modifiers
  let primaryAttrCost = 0;
  const primaryAttrs = [
    { name: 'Strength', id: 'attr-strength', code: 'STR' },
    { name: 'Agility', id: 'attr-agility', code: 'AGI' },
    { name: 'Stamina', id: 'attr-stamina', code: 'STA' },
    { name: 'Intellect', id: 'attr-intellect', code: 'INT' },
    { name: 'Wisdom', id: 'attr-wisdom', code: 'WIS' },
    { name: 'Charisma', id: 'attr-charisma', code: 'CHA' }
  ];

  const identityPoolAttrKeys = [
    { key: 'speciesAllocations', label: 'Species Pool' },
    { key: 'occuAllocations', label: 'Occupation Pool' },
    { key: 'originAllocations', label: 'Origin Pool' },
    { key: 'factionAllocations', label: 'Faction Pool' }
  ];

  // Track purchased attribute points & deduct points granted from identity pools
  primaryAttrs.forEach(({ name, id }) => {
    const totalVal = parseInt(characterData[id] || 0, 10);

    let totalGrantedPoolPts = 0;
    identityPoolAttrKeys.forEach(({ key: pKey, label: pLabel }) => {
      const pPts = parseInt(characterData[pKey]?.attributes?.[id] || 0, 10);
      if (pPts > 0) {
        totalGrantedPoolPts += pPts;
        itemizedList.push({
          category: 'Granted Attr Mod',
          item: `${name} (+${pPts})`,
          val: `Granted by ${pLabel} (0 CP Included/Supplemental)`,
          costVal: 0,
          cost: formatGrantedCost(0, pPts * 5, 'CP'),
          standaloneCost: pPts * 5
        });
      }
    });

    const purchasedPoints = Math.max(0, totalVal - totalGrantedPoolPts);
    const cost = purchasedPoints * 5;
    primaryAttrCost += cost;
    itemizedList.push({
      category: 'Primary Attr',
      item: `${name} (Purchased)`,
      val: purchasedPoints > 0 ? `${purchasedPoints} Purchased Point${purchasedPoints > 1 ? 's' : ''}` : '0 Base Purchased',
      costVal: cost,
      cost: `${cost} CP`
    });
  });

  // Inherent Attribute Modifiers granted by Species Package
  if (speciesCostBreakdown?.itemized?.attributes && Array.isArray(speciesCostBreakdown.itemized.attributes)) {
    speciesCostBreakdown.itemized.attributes.forEach(attrMod => {
      const attrCode = (attrMod.attr || '').toUpperCase();
      const attrObj = primaryAttrs.find(p => p.code === attrCode || p.name.toUpperCase() === attrCode) || { name: attrMod.attr };
      const bonus = attrMod.value || 1;
      const standalone = Math.abs(attrMod.bp !== undefined ? attrMod.bp : (bonus * 5));
      itemizedList.push({
        category: 'Species Granted Attr',
        item: `${attrObj.name} (${bonus > 0 ? `+${bonus}` : bonus})`,
        val: `Granted by ${speciesCostBreakdown.speciesName} (Included in Package)`,
        costVal: 0,
        cost: formatGrantedCost(0, standalone, 'CP'),
        standaloneCost: standalone
      });
    });
  }

  // 3. Attribute Checks / Sub-Attributes (Base = Primary * 2 + 2; 1 CP per purchased point above/below base)
  let subAttrCost = 0;
  const subAttrs = [
    { name: 'Might', id: 'attr-might', primaryId: 'attr-strength' },
    { name: 'Reflex', id: 'attr-reflex', primaryId: 'attr-agility' },
    { name: 'Fortitude', id: 'attr-fortitude', primaryId: 'attr-stamina' },
    { name: 'Reason', id: 'attr-logic', aliasId: 'attr-reason', primaryId: 'attr-intellect' },
    { name: 'Willpower', id: 'attr-will', aliasId: 'attr-willpower', primaryId: 'attr-wisdom' },
    { name: 'Etiquette', id: 'attr-etiquette', primaryId: 'attr-charisma' }
  ];

  subAttrs.forEach(({ name, id, aliasId, primaryId }) => {
    const pVal = parseInt(characterData[primaryId] || 0, 10);
    const calculatedBase = (pVal * 2) + 2;

    const hasExplicitVal = (characterData[id] !== undefined && characterData[id] !== null && characterData[id] !== '') ||
                          (aliasId && characterData[aliasId] !== undefined && characterData[aliasId] !== null && characterData[aliasId] !== '');
    const rawVal = characterData[id] !== undefined && characterData[id] !== null && characterData[id] !== ''
      ? parseInt(characterData[id], 10)
      : (aliasId ? parseInt(characterData[aliasId], 10) : 0);

    const val = (hasExplicitVal && rawVal !== 0 && !isNaN(rawVal)) ? rawVal : calculatedBase;
    const extra = val - calculatedBase;

    if (extra !== 0) {
      const cost = extra * 1;
      subAttrCost += cost;
      itemizedList.push({
        category: 'Attribute Check',
        item: `${name} (${extra >= 0 ? '+' : ''}${extra})`,
        val: `${extra >= 0 ? '+' : ''}${extra} rel. Base (${calculatedBase})`,
        costVal: cost,
        cost: `${cost} CP`
      });
    } else {
      itemizedList.push({
        category: 'Attribute Check',
        item: `${name} (Base)`,
        val: `Base Check Score (${calculatedBase})`,
        costVal: 0,
        cost: '0 CP'
      });
    }
  });

  // 4. Movement Modes & Species Locomotion
  const groundWalk = characterData['move-walk'] !== undefined && characterData['move-walk'] !== null && characterData['move-walk'] !== ''
    ? parseInt(characterData['move-walk'], 10)
    : 30;
  itemizedList.push({
    category: 'Movement Mode',
    item: `Ground Walk (${groundWalk} ft)`,
    val: 'Standard Ground Locomotion',
    costVal: 0,
    cost: '0 CP'
  });

  const otherMovementKeys = [
    { key: 'move-swim', name: 'Swim', baseBP: 2 },
    { key: 'move-climb', name: 'Climb', baseBP: 2 },
    { key: 'move-fly', name: 'Fly', baseBP: 4 },
    { key: 'move-burrow', name: 'Burrow', baseBP: 2 },
    { key: 'move-flicker', name: 'Flicker', baseBP: 2 }
  ];

  otherMovementKeys.forEach(({ key, name, baseBP }) => {
    const spd = parseInt(characterData[key] || 0, 10);
    if (spd > 0) {
      const isFromSpecies = speciesCostBreakdown && (
        (speciesCostBreakdown.speeds && speciesCostBreakdown.speeds[name.toLowerCase()] > 0) ||
        (speciesCostBreakdown.breakdown?.movementBP > 0) ||
        (Array.isArray(speciesCostBreakdown.speciesObj?.movement) && speciesCostBreakdown.speciesObj.movement.some(m => String(m).toLowerCase().includes(name.toLowerCase())))
      );
      if (isFromSpecies) {
        itemizedList.push({
          category: 'Species Movement',
          item: `${name} (${spd} ft)`,
          val: `Granted by ${speciesCostBreakdown.speciesName} (Included in Package)`,
          costVal: 0,
          cost: formatGrantedCost(0, baseBP, 'CP'),
          standaloneCost: baseBP
        });
      } else {
        itemizedList.push({
          category: 'Movement Mode',
          item: `${name} (${spd} ft)`,
          val: `${name} Locomotion Mode`,
          costVal: 0,
          cost: '0 CP'
        });
      }
    }
  });

  // 5. Hindrances / Disadvantages (Personal Hindrances capped at +10 CP; Species Disadvantages & Stigmas exempt per 1.00 CHARACTER CREATION.md)
  let rawPersonalHindranceRefund = 0;
  let exemptHindranceRefund = 0;
  const PERSONAL_HINDRANCE_MAX_REFUND = 10;

  const rawHindranceEntries = [
    ...(Array.isArray(characterData.hindrances) ? characterData.hindrances : []),
    ...(Array.isArray(characterData.disadvantages) ? characterData.disadvantages : [])
  ];
  const seenHindranceNames = new Set();
  const hindrancesList = [];
  rawHindranceEntries.forEach(h => {
    if (!h) return;
    const key = (typeof h === 'object' ? (h.id || h.name || h.title || '') : String(h)).toLowerCase().trim();
    if (key && !seenHindranceNames.has(key)) {
      seenHindranceNames.add(key);
      hindrancesList.push(h);
    }
  });

  hindrancesList.forEach((dis) => {
    const name = typeof dis === 'object' ? (dis.name || dis.title || 'Unnamed Hindrance') : String(dis);
    const disSource = typeof dis === 'object' ? String(dis.source || '').toLowerCase() : '';
    const disCategory = typeof dis === 'object' ? String(dis.category || '').toLowerCase() : '';
    const isSpeciesDis = typeof dis === 'object' && (
      disSource === 'species' || 
      dis.category === 'Species Disadvantage' || 
      dis.category === 'Species' ||
      (speciesCostBreakdown?.itemized?.disadvantages?.some(sd => (sd.name || '').toLowerCase() === name.toLowerCase()))
    );
    const isFactionDis = typeof dis === 'object' && (
      disSource === 'faction' ||
      dis.category === 'Faction Hindrance' ||
      dis.category === 'Faction Disadvantage' ||
      dis.category === 'Faction'
    );
    const isStigma = Boolean(
      (typeof dis === 'object' && (dis.isStigma || disSource === 'stigma' || disCategory.includes('stigma'))) ||
      name.toLowerCase().includes('stigma')
    );

    if (isSpeciesDis) {
      const refVal = typeof dis === 'object' ? (dis.refundBP || dis.cp || dis.bp || 3) : 3;
      itemizedList.push({
        category: 'Species Disadvantage',
        item: name,
        val: `Inherent to ${speciesCostBreakdown?.speciesName || 'Species'} (Refund included in species cost)`,
        costVal: 0,
        cost: formatGrantedCost(0, -Math.abs(refVal), 'CP'),
        standaloneCost: -Math.abs(refVal)
      });
    } else if (isStigma || isFactionDis) {
      const defaultRefund = (typeof dis === 'object' && (dis.refundBP || dis.cp || dis.bp)) ? (dis.refundBP || dis.cp || dis.bp) : 3;
      const cpVal = getItemCP(dis, defaultRefund);
      exemptHindranceRefund += cpVal;
      itemizedList.push({
        category: isStigma ? 'Social Stigma' : 'Faction Hindrance',
        item: name,
        val: isStigma ? 'Social Stigma Refund (Exempt from +10 CP Cap)' : 'Faction Allegiance Restriction (CP Refund)',
        costVal: -cpVal,
        cost: `-${cpVal} CP`
      });
    } else {
      const defaultRefund = (typeof dis === 'object' && (dis.refundBP || dis.cp || dis.bp)) ? (dis.refundBP || dis.cp || dis.bp) : 3;
      const cpVal = getItemCP(dis, defaultRefund);
      const remainingAllowance = Math.max(0, PERSONAL_HINDRANCE_MAX_REFUND - rawPersonalHindranceRefund);
      const effectiveCpVal = Math.min(cpVal, remainingAllowance);
      rawPersonalHindranceRefund += cpVal;
      itemizedList.push({
        category: 'Hindrance',
        item: name,
        val: effectiveCpVal < cpVal
          ? `Character Hindrance Refund (Capped at +${PERSONAL_HINDRANCE_MAX_REFUND} CP max; ${cpVal} CP raw)`
          : 'Character Hindrance Refund',
        costVal: -effectiveCpVal,
        cost: `-${effectiveCpVal} CP`
      });
    }
  });

  const cappedPersonalHindranceRefund = Math.min(PERSONAL_HINDRANCE_MAX_REFUND, rawPersonalHindranceRefund);
  const disadvantageRefund = exemptHindranceRefund + cappedPersonalHindranceRefund;

  // 6. Features & Perks (Standard 3 CP; 5-Pillar / Recommended Features & Categories get -1 CP discount = 2 CP; min 1 CP; Identity Granted Features = 0 CP [standalone])
  let featuresCost = 0;
  const pillarFeatureSets = extractPillarFeatureSets(characterData);
  const occuName = characterData['char-occu'];
  const occuItem = occuName ? resolveCatalogItem('occupations', occuName, dbData) : null;
  const occuRecFeatNames = new Set(
    (Array.isArray(occuItem?.recommended_features) ? occuItem.recommended_features : (Array.isArray(occuItem?.features) ? occuItem.features : []))
      .map(f => (typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f)).toLowerCase().trim())
  );

  const speciesPoolFeats = new Set((characterData.speciesAllocations?.features || []).map(f => normTrait(typeof f === 'object' ? (f.name || f.title || f.id) : f)));
  const occuPoolFeats = new Set((characterData.occuAllocations?.features || []).map(f => normTrait(typeof f === 'object' ? (f.name || f.title || f.id) : f)));
  const originPoolFeats = new Set((characterData.originAllocations?.features || []).map(f => normTrait(typeof f === 'object' ? (f.name || f.title || f.id) : f)));
  const factionPoolFeats = new Set((characterData.factionAllocations?.features || []).map(f => normTrait(typeof f === 'object' ? (f.name || f.title || f.id) : f)));

  const poolTraitNames = new Set([
    ...(characterData.speciesAllocations?.traits || []),
    ...(characterData.occuAllocations?.traits || []),
    ...(characterData.originAllocations?.traits || []),
    ...(characterData.factionAllocations?.traits || [])
  ].map(t => normTrait(typeof t === 'object' ? (t.name || t.title || t.id) : t)));

  const features = Array.isArray(characterData.features) ? characterData.features : [];
  features.forEach((feat) => {
    const name = typeof feat === 'object' ? (feat.name || feat.title || 'Unnamed Feature') : String(feat);
    const cleanName = normTrait(name);
    const fCat = typeof feat === 'object' ? (feat.category || '') : '';
    const fSource = typeof feat === 'object' ? (feat.source || '') : '';
    const fType = typeof feat === 'object' ? (feat.trait_type || '') : '';

    // If an item in features is an Origin Trait, skip it in features processing
    // so it is evaluated accurately with 2-free / +1 CP in section 7 (Traits).
    const isOriginTrait = fCat === 'Origin Trait' || fType === 'Origin Trait' || (fSource === 'origin' && poolTraitNames.has(cleanName)) || Boolean(feat?.isPaidOriginTrait);
    if (isOriginTrait) {
      return;
    }

    const isExplicitlyGranted = typeof feat === 'object' && (feat.isGranted === true || feat.cp === 0);

    const isFromSpecies = speciesPoolFeats.has(cleanName) || fSource === 'species' || fCat.includes('Species') || (speciesCostBreakdown?.itemized?.traits?.some(st => normTrait(st.name) === cleanName));
    const isFromOccu = occuPoolFeats.has(cleanName) || fSource === 'occupation' || fSource === 'occu' || fCat.includes('Occupation');
    const isFromOrigin = originPoolFeats.has(cleanName) || fSource === 'origin' || fCat.includes('Origin');
    const isFromFaction = factionPoolFeats.has(cleanName) || fSource === 'faction' || fCat.includes('Faction');
    const isPoolTrait = poolTraitNames.has(cleanName);

    const isGrantedIdentityFeat = isFromSpecies || isFromOccu || isFromOrigin || isFromFaction || isPoolTrait || isExplicitlyGranted;

    if (isGrantedIdentityFeat) {
      const standalone = (typeof feat === 'object' && (feat.standaloneCp !== undefined || feat.standaloneBp !== undefined))
        ? (feat.standaloneCp !== undefined ? feat.standaloneCp : feat.standaloneBp)
        : ((typeof feat === 'object' && feat.cp) ? feat.cp : ((typeof feat === 'object' && feat.cost) ? feat.cost : 3));

      let categoryLabel = 'Species Inherent Feature';
      let sourceName = speciesCostBreakdown?.speciesName || 'Species';
      if (isFromSpecies) {
        categoryLabel = 'Species Granted Feature';
        sourceName = speciesCostBreakdown?.speciesName || 'Species';
      } else if (isFromOccu) {
        categoryLabel = 'Occupation Granted Feature';
        sourceName = 'Occupation';
      } else if (isFromOrigin) {
        categoryLabel = 'Origin Granted Feature';
        sourceName = 'Origin';
      } else if (isFromFaction) {
        categoryLabel = 'Faction Granted Feature';
        sourceName = 'Faction';
      } else if (isPoolTrait) {
        categoryLabel = 'Identity Granted Trait';
        sourceName = 'Identity Pool';
      }

      itemizedList.push({
        category: categoryLabel,
        item: name,
        val: `Granted by ${sourceName} (0 CP Included/Supplemental)`,
        costVal: 0,
        cost: formatGrantedCost(0, standalone, 'CP'),
        standaloneCost: standalone
      });
    } else {
      // Calculate effective CP cost using getFeatureDiscountedCost with multi-source stacking
      const featObj = typeof feat === 'object' ? feat : { name };
      const discountInfo = getFeatureDiscountedCost(featObj, pillarFeatureSets, characterData);
      const cost = (typeof feat === 'object' && feat.cp !== undefined)
        ? getItemCP(feat, discountInfo.finalCost)
        : discountInfo.finalCost;
      featuresCost += cost;

      const recs = discountInfo.recommendations || [];
      const pLabel = recs.length > 0
        ? `${recs.map(r => r.detail || r.name).join('; ')} (-${discountInfo.totalDiscount || 1} CP Discount)`
        : ((typeof feat === 'object' && feat.type) ? feat.type : 'Perk');

      itemizedList.push({
        category: discountInfo.isDiscounted ? 'Recommended Feature' : 'Feature',
        item: name,
        val: pLabel,
        costVal: cost,
        cost: `${cost} CP`
      });
    }
  });

  // 7. Traits (characterData.traits)
  let traitsCost = 0;
  let originGrantedCount = 0;
  let occuGrantedCount = 0;
  const speciesPoolTraits = new Set((characterData.speciesAllocations?.traits || []).map(t => normTrait(typeof t === 'object' ? (t.name || t.title || t.id) : t)));
  const occuPoolTraits = new Set([
    ...(characterData.occuAllocations?.traits || []),
    ...(Array.isArray(characterData['char-occu-traits']) ? characterData['char-occu-traits'] : []),
    ...(Array.isArray(characterData.occu_traits) ? characterData.occu_traits : [])
  ].map(t => normTrait(typeof t === 'object' ? (t.name || t.title || t.id) : t)));
  const originPoolTraits = new Set([
    ...(characterData.originAllocations?.traits || []),
    ...(Array.isArray(characterData['char-origin-traits']) ? characterData['char-origin-traits'] : []),
    ...(Array.isArray(characterData.origin_traits) ? characterData.origin_traits : [])
  ].map(t => normTrait(typeof t === 'object' ? (t.name || t.title || t.id) : t)));
  const factionPoolTraits = new Set((characterData.factionAllocations?.traits || []).map(t => normTrait(typeof t === 'object' ? (t.name || t.title || t.id) : t)));

  const traitsList = Array.isArray(characterData.traits) ? characterData.traits : [];
  traitsList.forEach((trait) => {
    const name = typeof trait === 'object' ? (trait.name || trait.title || 'Unnamed Trait') : String(trait);
    const cleanName = normTrait(name);
    const tCat = typeof trait === 'object' ? (trait.category || '') : '';
    const tSource = typeof trait === 'object' ? (trait.source || '') : '';
    const isExplicitlyGranted = typeof trait === 'object' && (trait.isGranted === true || trait.cp === 0);

    const isFromSpecies = speciesPoolTraits.has(cleanName) || tSource === 'species' || tCat.includes('Species') || (speciesCostBreakdown?.itemized?.traits?.some(st => normTrait(st.name) === cleanName));
    const isFromOccu = occuPoolTraits.has(cleanName) || tSource === 'occupation' || tSource === 'occu' || tCat.includes('Occupation');
    const isFromOrigin = originPoolTraits.has(cleanName) || tSource === 'origin' || tCat.includes('Origin');
    const isFromFaction = factionPoolTraits.has(cleanName) || tSource === 'faction' || tCat.includes('Faction');

    const canonicalTierCost = getCanonicalTraitCost(trait);

    // Origin Traits: 2 free, additional cost canonical tier cost (1, 2, or 4 CP)
    if (isFromOrigin) {
      const isPaid = (typeof trait === 'object' && trait.isPaidOriginTrait === true) || originGrantedCount >= 2;
      if (!isPaid) {
        originGrantedCount++;
        itemizedList.push({
          category: 'Origin Trait',
          item: name,
          val: 'Granted by Origin (0 CP Included / Free)',
          costVal: 0,
          cost: formatGrantedCost(0, canonicalTierCost, 'CP'),
          standaloneCost: canonicalTierCost
        });
      } else {
        const cost = (typeof trait === 'object' && trait.cp !== undefined && trait.cp !== 0) ? getItemCP(trait, canonicalTierCost) : canonicalTierCost;
        traitsCost += cost;
        itemizedList.push({
          category: 'Origin Trait (Additional)',
          item: name,
          val: `Origin Trait (${cost} CP Additional Purchase)`,
          costVal: cost,
          cost: `${cost} CP`
        });
      }
      return;
    }

    // Occupation Traits: 2 free, additional cost canonical tier cost (1, 2, or 4 CP)
    if (isFromOccu) {
      const isPaid = (typeof trait === 'object' && trait.isPaidOccuTrait === true) || occuGrantedCount >= 2;
      if (!isPaid) {
        occuGrantedCount++;
        itemizedList.push({
          category: 'Occupation Trait',
          item: name,
          val: 'Granted by Occupation (0 CP Included / Free)',
          costVal: 0,
          cost: formatGrantedCost(0, canonicalTierCost, 'CP'),
          standaloneCost: canonicalTierCost
        });
      } else {
        const cost = (typeof trait === 'object' && trait.cp !== undefined && trait.cp !== 0) ? getItemCP(trait, canonicalTierCost) : canonicalTierCost;
        traitsCost += cost;
        itemizedList.push({
          category: 'Occupation Trait (Additional)',
          item: name,
          val: `Occupation Trait (${cost} CP Additional Purchase)`,
          costVal: cost,
          cost: `${cost} CP`
        });
      }
      return;
    }

    const isGrantedTrait = isFromSpecies || isFromFaction || isExplicitlyGranted;

    if (isGrantedTrait) {
      const standalone = (typeof trait === 'object' && (trait.standaloneBp !== undefined || trait.standaloneCp !== undefined))
        ? (trait.standaloneBp !== undefined ? trait.standaloneBp : trait.standaloneCp)
        : canonicalTierCost;

      let categoryLabel = 'Species Trait';
      let sourceName = speciesCostBreakdown?.speciesName || 'Species';
      if (isFromSpecies) {
        categoryLabel = 'Species Trait';
        sourceName = speciesCostBreakdown?.speciesName || 'Species';
      } else if (isFromFaction) {
        categoryLabel = 'Faction Trait';
        sourceName = 'Faction';
      }

      itemizedList.push({
        category: categoryLabel,
        item: name,
        val: `Granted by ${sourceName} (0 CP Included/Supplemental)`,
        costVal: 0,
        cost: formatGrantedCost(0, standalone, 'CP'),
        standaloneCost: standalone
      });
    } else {
      const cost = (typeof trait === 'object' && trait.cp !== undefined && trait.cp !== 0) ? getItemCP(trait, canonicalTierCost) : canonicalTierCost;
      traitsCost += cost;
      const isArchSig = tSource === 'archetype' || tCat === 'Archetype Trait' || tCat === 'Signature Trait' || tCat === 'Archetype Signature' || (typeof trait === 'object' && (trait.trait_type === 'Archetype Trait' || trait.trait_type === 'Signature Trait'));
      itemizedList.push({
        category: isArchSig ? 'Archetype Trait' : 'Trait',
        item: name,
        val: isArchSig ? `Archetype Trait (${cost} CP)` : ((typeof trait === 'object' && trait.type) ? trait.type : `Trait Purchase (${cost} CP)`),
        costVal: cost,
        cost: `${cost} CP`
      });
    }
  });

  // 8. Special Abilities
  let specialAbilitiesCost = 0;
  const specAbilities = Array.isArray(characterData.special_abilities) ? characterData.special_abilities : [];
  specAbilities.forEach((sa) => {
    const name = typeof sa === 'object' ? (sa.name || 'Unnamed Ability') : sa;
    const isSpeciesSA = typeof sa === 'object' && (sa.source === 'species' || sa.category?.includes('Species'));
    if (isSpeciesSA) {
      itemizedList.push({
        category: 'Species Special Ability',
        item: name,
        val: `Granted by ${speciesCostBreakdown?.speciesName || 'Species'} (Included in Package)`,
        costVal: 0,
        cost: formatGrantedCost(0, 5, 'CP'),
        standaloneCost: 5
      });
    } else {
      const cost = getItemCP(sa, 5);
      specialAbilitiesCost += cost;
      itemizedList.push({
        category: 'Special Ability',
        item: name,
        val: 'Innate Power',
        costVal: cost,
        cost: `${cost} CP`
      });
    }
  });

  // 9. Awakened Disciplines
  let awakenedCost = 0;
  const awakenedList = Array.isArray(characterData.awakened) ? characterData.awakened : [];
  awakenedList.forEach((awk) => {
    const name = typeof awk === 'object' ? (awk.name || 'Unnamed Discipline') : awk;
    const isSpeciesAwk = typeof awk === 'object' && (awk.source === 'species' || awk.category?.includes('Species'));
    if (isSpeciesAwk) {
      itemizedList.push({
        category: 'Species Awakened Discipline',
        item: name,
        val: `Granted by ${speciesCostBreakdown?.speciesName || 'Species'} (Included in Package)`,
        costVal: 0,
        cost: formatGrantedCost(0, 3, 'CP'),
        standaloneCost: 3
      });
    } else {
      const cost = getItemCP(awk, 5);
      awakenedCost += cost;
      itemizedList.push({
        category: 'Awakened Discipline',
        item: name,
        val: 'Magic Domain',
        costVal: cost,
        cost: `${cost} CP`
      });
    }
  });

  // 10. Invocations (1 CP Skill Specialization adding to relative meta skill)
  let invocationsCost = 0;
  const invocationsList = Array.isArray(characterData.invocations) ? characterData.invocations : [];
  invocationsList.forEach((inv) => {
    const name = typeof inv === 'object' ? (inv.name || 'Unnamed Invocation') : inv;
    const cost = getItemCP(inv, 1);
    const rank = typeof inv === 'object' && inv.rank !== undefined ? Math.min(10, Math.max(1, parseInt(inv.rank, 10))) : 1;
    const metaSkillName = typeof inv === 'object' ? (inv.subSkill || inv.discipline || 'Meta Skill') : 'Meta Skill';
    invocationsCost += cost;
    itemizedList.push({
      category: 'Invocation',
      item: name,
      val: `1 CP Specialization (+${rank} to ${metaSkillName})`,
      costVal: cost,
      cost: `${cost} CP`
    });
  });

  // 11. Augmentations (v6.310 Straight CP: 0 civilian/pseudo, 1 sub-option/TL5, 2 standard, 10 FBC / 5 TL5; zero bundle credits)
  let augmentationsCost = 0;
  const augmentationsList = Array.isArray(characterData.augmentations) ? characterData.augmentations : [];
  const defaultAugTL = parseInt(characterData['tech-level'] ?? characterData['campaign-tl'] ?? characterData['char-tl'] ?? 3, 10) || 3;
  augmentationsList.forEach((aug) => {
    const resolved = resolveAugmentationV6Item(aug, defaultAugTL);
    const name = resolved.name;
    const isGranted = resolved.isGranted;
    const cost = resolved.cpCost;
    augmentationsCost += cost;
    const labelSuffix = isGranted
      ? 'Granted Chassis/Species Augmentation (0 CP)'
      : resolved.isFBC
      ? `Full Body Conversion (TL ${resolved.tl} — ${cost} CP)`
      : resolved.isCivilian
      ? 'Civilian / Utility Implant (0 CP, 0 Stigma)'
      : `${(typeof aug === 'object' && aug.type) ? aug.type : 'Invasive Augmentation'} (${cost} CP)`;
    itemizedList.push({
      category: isGranted ? 'Granted Augmentation' : (resolved.isCivilian ? 'Civilian Augmentation' : 'Augmentation'),
      item: name,
      val: labelSuffix,
      costVal: cost,
      cost: `${cost} CP`
    });
  });

  // 12. Personal Property (Weaponry, Armoring, Gear, Mecha, Architecture, Other)
  // Canon Rule: Personal property items DO NOT use Character Points (0 CP). They are acquired
  // via Credits, Wealth Score Auto-Buy limit, downtime crafting, or background packages.
  let equipmentCost = 0;
  const equipCategories = [
    { key: 'gear', altKey: 'equipment', category: 'Gear' },
    { key: 'weapons', altKey: 'weaponry', category: 'Weaponry' },
    { key: 'armor', altKey: 'armoring', category: 'Armoring' },
    { key: 'mecha', altKey: 'mech', category: 'Mecha' },
    { key: 'architecture', altKey: 'structures', category: 'Architecture' },
    { key: 'other', altKey: 'misc', category: 'Other Property' }
  ];

  equipCategories.forEach(({ key, altKey, category }) => {
    let list = characterData[key];
    if (!list && altKey) list = characterData[altKey];
    if (typeof list === 'string' && list.trim()) {
      try { list = JSON.parse(list); } catch { list = []; }
    }
    const items = Array.isArray(list) ? list : [];
    items.forEach((item) => {
      const isObj = typeof item === 'object' && item !== null;
      const name = isObj ? (item.name || item.title || item.id || 'Unnamed Item') : String(item);
      const dc = isObj ? resolveItemCostDC(item) : 10;
      const rawCredits = isObj
        ? (item.cost ?? item.credits ?? item.credit_value ?? item.costs?.credits ?? calculateCreditValue(dc))
        : calculateCreditValue(dc);
      const numCr = Math.max(0, parseInt(rawCredits, 10) || 0);

      itemizedList.push({
        category,
        item: name,
        val: `CR ${dc} • ${numCr.toLocaleString()} Cr`,
        costVal: 0,
        cost: '0 CP',
        creditVal: numCr,
        cr: dc,
        dc
      });
    });
  });

  // 13. Skills: Species Granted Bonuses & General Point Buy
  if (speciesCostBreakdown?.speciesObj?.specific_skill_bonuses && Array.isArray(speciesCostBreakdown.speciesObj.specific_skill_bonuses)) {
    speciesCostBreakdown.speciesObj.specific_skill_bonuses.forEach(b => {
      const sName = typeof b === 'object' ? (b.skill || b.name || '') : String(b).split(/[:+(]/)[0].trim();
      const sBonus = typeof b === 'object' ? (b.bonus ?? b.value ?? 1) : 1;
      if (sName) {
        itemizedList.push({
          category: 'Species Skill Bonus',
          item: `${sName} (+${sBonus})`,
          val: `Granted by ${speciesCostBreakdown.speciesName} (Included in Package)`,
          costVal: 0,
          cost: formatGrantedCost(0, sBonus, 'CP'),
          standaloneCost: sBonus
        });
      }
    });
  }

  let skillRanksCost = 0;
  const getPoolSkillRank = (pool, sId, sName) => {
    if (!pool || !pool.skills) return 0;
    const targetNormId = sId.toLowerCase().replace(/[^a-z0-9]/g, '');
    const targetNormName = (sName || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    for (const [sKey, sRank] of Object.entries(pool.skills)) {
      const kNorm = sKey.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (kNorm === targetNormId || kNorm === targetNormName) {
        return parseInt(sRank, 10) || 0;
      }
    }
    return 0;
  };

  const processedSkills = new Map(); // dedupeKey -> { skillId, rawSkillId, cleanSkillId, skillName, rank }

  Object.keys(characterData).forEach((key) => {
    if (key.startsWith('skill-') && key.endsWith('-rank')) {
      const rawRank = parseInt(characterData[key] || 0, 10);
      const rank = Math.min(30, Math.max(0, rawRank)); // Canonical Max Skill Rank 30 cap (Stage 6 Pinnacle)
      if (rank > 0) {
        const rawSkillId = key.replace('skill-', '').replace('-rank', '');
        const resolvedRawId = resolveCanonicalSkillAlias(rawSkillId)?.id || rawSkillId;
        const cleanSkillId = resolvedRawId.replace(/^[a-z]+-/, '');
        const storedName = characterData[`skill-${rawSkillId}-name`] || characterData[`skill-${cleanSkillId}-name`];
        
        // Find matching canonical skill if possible
        const cleanNorm = cleanSkillId.toLowerCase().replace(/[^a-z0-9]/g, '');
        const rawNorm = resolvedRawId.toLowerCase().replace(/[^a-z0-9]/g, '');
        const canonSkill = ALL_CANONICAL_SKILLS.find(s => {
          const sIdNorm = s.id.toLowerCase().replace(/[^a-z0-9]/g, '');
          const sCleanNorm = s.id.replace(/^[a-z]+-/, '').toLowerCase().replace(/[^a-z0-9]/g, '');
          const sNameNorm = (s.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
          return sIdNorm === rawNorm || sCleanNorm === cleanNorm || sCleanNorm === rawNorm || sNameNorm === cleanNorm;
        });

        const canonicalId = canonSkill ? canonSkill.id : (rawSkillId.includes('-') ? rawSkillId : cleanSkillId);
        const skillName = canonSkill ? canonSkill.name : (storedName || cleanSkillId.replace(/-/g, ' '));
        const dedupeKey = canonSkill ? canonSkill.id : cleanSkillId.toLowerCase();

        if (!processedSkills.has(dedupeKey)) {
          processedSkills.set(dedupeKey, {
            skillId: canonicalId,
            rawSkillId,
            cleanSkillId,
            skillName,
            rank
          });
        } else {
          // If duplicate key encountered (e.g. skill-physical-acrobatics-rank and skill-acrobatics-rank), take the max rank
          const existing = processedSkills.get(dedupeKey);
          if (rank > existing.rank) {
            existing.rank = rank;
          }
        }
      }
    }
  });

  processedSkills.forEach(({ skillId, rawSkillId, cleanSkillId, skillName, rank }) => {
    const specRanks = Math.max(
      getPoolSkillRank(characterData.speciesAllocations, skillId, skillName),
      getPoolSkillRank(characterData.speciesAllocations, rawSkillId, skillName),
      getPoolSkillRank(characterData.speciesAllocations, cleanSkillId, skillName)
    );
    const occuRanks = Math.max(
      getPoolSkillRank(characterData.occuAllocations, skillId, skillName),
      getPoolSkillRank(characterData.occuAllocations, rawSkillId, skillName),
      getPoolSkillRank(characterData.occuAllocations, cleanSkillId, skillName)
    );
    const origRanks = Math.max(
      getPoolSkillRank(characterData.originAllocations, skillId, skillName),
      getPoolSkillRank(characterData.originAllocations, rawSkillId, skillName),
      getPoolSkillRank(characterData.originAllocations, cleanSkillId, skillName)
    );
    const facRanks = Math.max(
      getPoolSkillRank(characterData.factionAllocations, skillId, skillName),
      getPoolSkillRank(characterData.factionAllocations, rawSkillId, skillName),
      getPoolSkillRank(characterData.factionAllocations, cleanSkillId, skillName)
    );

    const totalGrantedPoolRanks = specRanks + occuRanks + origRanks + facRanks;
    const effectiveGrantedRanks = Math.min(rank, totalGrantedPoolRanks);
    const purchasedRanks = Math.max(0, rank - effectiveGrantedRanks);

    [
      { ranks: specRanks, label: 'Species Granted Skill', source: 'Species' },
      { ranks: occuRanks, label: 'Occupation Granted Skill', source: 'Occupation' },
      { ranks: origRanks, label: 'Origin Granted Skill', source: 'Origin' },
      { ranks: facRanks, label: 'Faction Granted Skill', source: 'Faction' }
    ].forEach(({ ranks, label, source }) => {
      if (ranks > 0) {
        itemizedList.push({
          category: label,
          item: `${skillName} (+${ranks} Rank${ranks > 1 ? 's' : ''})`,
          val: `Granted by ${source} Package (0 CP Included/Supplemental)`,
          costVal: 0,
          cost: formatGrantedCost(0, ranks, 'CP'),
          standaloneCost: ranks
        });
      }
    });

    if (purchasedRanks > 0) {
      const cost = purchasedRanks * 1; // 1 CP per rank default
      skillRanksCost += cost;
      itemizedList.push({
        category: 'Skill Rank',
        item: skillName,
        val: `${purchasedRanks} Purchased Rank${purchasedRanks > 1 ? 's' : ''}`,
        costVal: cost,
        cost: `${cost} CP`
      });
    }
  });

  let specializationRanksCost = 0;
  const specializations = Array.isArray(characterData.specializations) ? characterData.specializations : [];
  specializations.forEach((spec) => {
    const rawRank = typeof spec === 'object' ? parseInt(spec.rank || 0, 10) : 0;
    const rank = Math.min(10, Math.max(0, rawRank)); // Max level 10 cap
    if (rank > 0) {
      const specName = typeof spec === 'object' ? (spec.name || 'Unnamed Spec') : 'Unnamed Spec';
      const cost = typeof spec === 'object' && spec.cp !== undefined ? parseInt(spec.cp, 10) : rank * 1;
      specializationRanksCost += cost;
      itemizedList.push({
        category: 'Specialization',
        item: specName,
        val: `${rank} Levels`,
        costVal: cost,
        cost: `${cost} CP`
      });
    }
  });

  // 14. Purchased Stats Cost (Health & Vitality & Structure: 1 CP per 5 pt increase — Canonical 1.00 CHARACTER CREATION.md)
  let purchasedStatsCost = 0;
  const fallbackBonusHealth = !characterData.is_synthetic && Number(characterData.health) > 30
    ? Number(characterData.health) - 30
    : 0;
  const fallbackBonusVitality = !characterData.is_synthetic && Number(characterData.vitality) > 30
    ? Number(characterData.vitality) - 30
    : 0;
  const fallbackBonusStructure = Number(characterData.structure) > 60
    ? Number(characterData.structure) - 60
    : 0;
  const pHealth = derivedStats?.purchasedHealth !== undefined ? (derivedStats.purchasedHealth || 0) : fallbackBonusHealth;
  const pVitality = derivedStats?.purchasedVitality !== undefined ? (derivedStats.purchasedVitality || 0) : fallbackBonusVitality;
  const pStructure = derivedStats?.purchasedStructure !== undefined ? (derivedStats.purchasedStructure || 0) : fallbackBonusStructure;

  if (pHealth > 0) {
    const cost = Math.ceil(pHealth / 5);
    purchasedStatsCost += cost;
    itemizedList.push({
      category: 'Purchased Stat',
      item: 'Bonus Health',
      val: `+${pHealth} Health (1 CP / 5 pts)`,
      costVal: cost,
      cost: `${cost} CP`
    });
  }

  if (pVitality > 0) {
    const cost = Math.ceil(pVitality / 5);
    purchasedStatsCost += cost;
    itemizedList.push({
      category: 'Purchased Stat',
      item: 'Bonus Vitality',
      val: `+${pVitality} Vitality (1 CP / 5 pts)`,
      costVal: cost,
      cost: `${cost} CP`
    });
  }

  if (pStructure > 0) {
    const cost = Math.ceil(pStructure / 5);
    purchasedStatsCost += cost;
    itemizedList.push({
      category: 'Purchased Stat',
      item: 'Bonus Structure',
      val: `+${pStructure} Structure (1 CP / 5 pts)`,
      costVal: cost,
      cost: `${cost} CP`
    });
  }

  // Calculate Total Spent CP
  const spentCP = (
    identityCost +
    techLevelCost +
    metaLevelCost +
    primaryAttrCost +
    subAttrCost +
    featuresCost +
    traitsCost +
    specialAbilitiesCost +
    awakenedCost +
    invocationsCost +
    augmentationsCost +
    equipmentCost +
    skillRanksCost +
    specializationRanksCost +
    purchasedStatsCost -
    disadvantageRefund
  );

  const earnedAP = Math.max(0, parseInt(characterData.earned_ap || 0, 10));
  const experienceDebt = Math.max(0, parseInt(characterData.experience_debt || 0, 10));
  const totalBudget = startingCP + earnedAP;
  const remainingCP = totalBudget - spentCP;
  const availableAP = Math.max(0, earnedAP - Math.max(0, spentCP - startingCP));

  return {
    startingCP,
    earnedAP,
    totalBudget,
    spentCP,
    remainingCP,
    availableAP,
    experienceDebt,
    experienceAwards: Array.isArray(characterData.experience_awards) ? characterData.experience_awards : [],
    experienceSpends: Array.isArray(characterData.experience_spends) ? characterData.experience_spends : [],
    primaryAttrCost,
    subAttrCost,
    skillRanksCost,
    skillsCP: skillRanksCost,
    specializationRanksCost,
    featuresCost,
    traitsCost,
    traitsCP: traitsCost,
    disadvantageRefund,
    rawPersonalHindranceRefund,
    cappedPersonalHindranceRefund,
    exemptHindranceRefund,
    specialAbilitiesCost,
    awakenedCost,
    invocationsCost,
    augmentationsCost,
    equipmentCost,
    techLevel,
    techLevelCost,
    metaLevel,
    metaLevelCost,
    purchasedStatsCost,
    identityPools,
    speciesCostBreakdown,
    speciesCost: speciesCostBreakdown?.totalCost || 0,
    identityCost,
    itemizedList
  };
}


