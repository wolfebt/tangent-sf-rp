/**
 * Tangent SF RP — Identity Transition & Trait Synchronization Engine
 * 
 * Manages full lifecycle transitions when a persona's core identity pillars change:
 * - Archetype (80 CP chassis, essential skills, signature traits)
 * - Species (inherent traits, size/type, attribute adjustments, movement speeds, skill bonuses)
 * - Occupation (career traits, professional skill packages, tech levels, SP allocations)
 * - Origin (homeworld traits, society skill packages, SP allocations)
 * - Faction (benefits, social strengths, hindrances/disadvantages, allegiance traits)
 */

import { DEFAULT_SPECIES } from '../data/speciesData.js';
import { DEFAULT_ARCHETYPES } from '../data/archetypesData.js';
import { DEFAULT_OCCUPATIONS } from '../data/occupationsData.js';
import { DEFAULT_ORIGINS } from '../data/originsData.js';
import { DEFAULT_FACTIONS } from '../data/factionsData.js';
import { ALL_CANONICAL_SKILLS, resolveCanonicalSkillAlias } from '../data/skillsData.js';
import { DEFAULT_FEATURES } from '../data/featuresData.js';
import { 
  ALL_CANONICAL_TRAITS,
  SPECIES_TRAITS_BASIC,
  SPECIES_TRAITS_ADVANCED,
  SPECIES_TRAITS_ELITE,
  getEnrichedTraitData
} from '../data/speciesTraitsData.js';
import { enrichItemWithModifiers } from './tangentModifierEngine.js';
import {
  formatSpeciesTrait,
  isCorruptedTraitDescription,
  isGeneratedTraitId
} from '../utils/speciesDisplayUtils.js';

export const PRIMARY_TO_SUB_ATTR_MAP = {
  'attr-strength': 'attr-might',
  'attr-agility': 'attr-reflex',
  'attr-stamina': 'attr-fortitude',
  'attr-intellect': 'attr-logic',
  'attr-wisdom': 'attr-will',
  'attr-charisma': 'attr-etiquette'
};

export const normalizeTraitString = (trait) => {
  if (!trait) return '';
  const raw = typeof trait === 'object' ? (trait.name || trait.title || trait.id || '') : String(trait);
  const cleaned = raw.replace(/^(trait|feature|hindrance|disadvantage)-/i, '').replace(/[-_]/g, ' ').trim();
  return cleaned.replace(/\b\w/g, c => c.toUpperCase());
};

const addSingleNameToSet = (targetSet, rawItem, speciesObj = null) => {
  if (!rawItem) return;
  if (Array.isArray(rawItem)) {
    rawItem.forEach(entry => addSingleNameToSet(targetSet, entry, speciesObj));
    return;
  }
  const candidates = [];
  if (typeof rawItem === 'object') {
    if (rawItem.name) candidates.push(rawItem.name);
    if (rawItem.title) candidates.push(rawItem.title);
    if (rawItem.id) candidates.push(rawItem.id);
    if (rawItem.target) candidates.push(rawItem.target);
    if (rawItem.skill) candidates.push(rawItem.skill);
  } else {
    candidates.push(String(rawItem));
  }

  candidates.forEach(raw => {
    const str = String(raw || '').trim();
    if (!str) return;
    targetSet.add(str.toLowerCase());
    const norm = normalizeTraitString(str);
    if (norm) targetSet.add(norm.toLowerCase());

    const enriched = getEnrichedTraitData(str) || (norm ? getEnrichedTraitData(norm) : null);
    if (enriched?.name) {
      targetSet.add(String(enriched.name).trim().toLowerCase());
      targetSet.add(normalizeTraitString(enriched.name).toLowerCase());
    }
    if (enriched?.id) {
      targetSet.add(String(enriched.id).trim().toLowerCase());
      targetSet.add(normalizeTraitString(enriched.id).toLowerCase());
    }

    if (speciesObj) {
      const formatted = formatSpeciesTrait(rawItem, speciesObj);
      if (formatted?.name) {
        targetSet.add(String(formatted.name).trim().toLowerCase());
        targetSet.add(normalizeTraitString(formatted.name).toLowerCase());
      }
      if (formatted?.id) {
        targetSet.add(String(formatted.id).trim().toLowerCase());
        targetSet.add(normalizeTraitString(formatted.id).toLowerCase());
      }
    }
  });
};

const addNamesToSet = (targetSet, items, { speciesObj = null } = {}) => {
  if (!items) return;
  addSingleNameToSet(targetSet, items, speciesObj);
};

const KNOWN_PILLAR_TAGS = ['species', 'archetype', 'occupation', 'origin', 'faction', 'general'];

const isItemOwnedByPillar = (
  item,
  pillarTag,
  oldNameSet,
  { matchCategoryPrefixes = [], matchColumnSources = [], allowGeneralFallback = false } = {}
) => {
  if (!item) return false;
  const tagLower = String(pillarTag || '').toLowerCase();

  if (typeof item !== 'object') {
    const rawStr = String(item).trim().toLowerCase();
    const normStr = normalizeTraitString(item).toLowerCase();
    return oldNameSet.has(rawStr) || (normStr && oldNameSet.has(normStr));
  }

  const itemSource = String(item.source || '').trim().toLowerCase();
  const itemCol = String(item.columnSource || '').trim().toLowerCase();
  const itemCat = String(item.category || '').trim().toLowerCase();
  const itemType = String(item.trait_type || '').trim().toLowerCase();

  if (itemSource === tagLower) return true;
  if (matchColumnSources.some(col => itemCol === String(col).toLowerCase())) return true;
  if (matchCategoryPrefixes.some(pref => {
    const p = String(pref).toLowerCase();
    return itemCat.startsWith(p) || itemType.startsWith(p);
  })) {
    return true;
  }

  // Respect explicit ownership by a different pillar or by General unless legacy fallback is allowed
  const hasForeignSource = Boolean(
    itemSource &&
    itemSource !== tagLower &&
    KNOWN_PILLAR_TAGS.includes(itemSource) &&
    !(allowGeneralFallback && itemSource === 'general')
  );
  const hasForeignColumn = Boolean(
    itemCol &&
    !matchColumnSources.some(col => itemCol === String(col).toLowerCase()) &&
    !(allowGeneralFallback && itemCol === 'general')
  );
  if (hasForeignSource || hasForeignColumn) {
    return false;
  }

  const itemName = String(item.name || item.title || item.id || '').trim();
  const rawName = itemName.toLowerCase();
  const normName = normalizeTraitString(itemName).toLowerCase();
  const itemId = String(item.id || '').trim().toLowerCase();
  return (rawName && oldNameSet.has(rawName)) ||
         (normName && oldNameSet.has(normName)) ||
         (itemId && oldNameSet.has(itemId));
};

const resolveSkillMatchInfo = (skillNameOrId, canonicalSkillsList = ALL_CANONICAL_SKILLS) => {
  const rawStr = String(skillNameOrId || '').trim();
  const sNameLower = rawStr.toLowerCase();

  let innerName = rawStr;
  const parenMatch = rawStr.match(/^([^(]+)\(([^)]+)\)$/);
  if (parenMatch) {
    innerName = parenMatch[2].trim();
  } else {
    innerName = rawStr.replace(/^(knowledge|vocation|discipline|metafocus)\s*[-:]?\s*/i, '').trim();
  }
  const cleanId = rawStr.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const innerCleanId = innerName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const innerNameLower = innerName.toLowerCase();
  const aliasResolvedObj = resolveCanonicalSkillAlias(cleanId) || resolveCanonicalSkillAlias(innerCleanId);
  const aliasResolvedId = aliasResolvedObj?.id || null;

  const canonSkill = canonicalSkillsList.find(s => {
    const n = (s.name || '').toLowerCase();
    const idWithoutPrefix = (s.id || '').replace(/^[a-z]+-/, '');
    return (aliasResolvedId && s.id === aliasResolvedId) ||
           n === sNameLower || s.id === cleanId || idWithoutPrefix === cleanId ||
           n === innerNameLower || s.id === innerCleanId || idWithoutPrefix === innerCleanId;
  });

  const canonicalId = (canonSkill?.id || innerCleanId || cleanId).replace(/^skill-/, '');
  const shortId = canonicalId.replace(/^[a-z]+-/, '');
  const legacyId = cleanId.replace(/^skill-/, '');
  const cleanShortId = legacyId.replace(/^[a-z]+-/, '');
  const subSlug = canonSkill?.subcategory
    ? String(canonSkill.subcategory).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    : '';
  const subSingularSlug = subSlug ? subSlug.replace(/s$/, '') : '';
  const subPrefixedId = (subSlug && shortId && subSlug !== shortId) ? `${subSlug}-${shortId}` : '';
  const subSingularPrefixedId = (subSingularSlug && shortId && subSingularSlug !== shortId) ? `${subSingularSlug}-${shortId}` : '';

  const idCandidates = new Set([
    canonicalId,
    shortId,
    legacyId,
    cleanShortId,
    innerCleanId,
    subPrefixedId,
    subSingularPrefixedId
  ].filter(Boolean));

  return {
    rawStr,
    sNameLower,
    innerNameLower,
    canonSkill,
    canonicalId,
    legacyId,
    idCandidates
  };
};

const doesSkillEntryMatch = (entry, matchInfo) => {
  if (!entry) return false;
  if (typeof entry === 'string') {
    const strLower = entry.trim().toLowerCase();
    const strClean = strLower.replace(/^skill-/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return strLower === matchInfo.sNameLower ||
           strLower === matchInfo.innerNameLower ||
           matchInfo.idCandidates.has(strClean) ||
           (matchInfo.canonSkill?.name && strLower === matchInfo.canonSkill.name.toLowerCase());
  }
  const eName = String(entry.name || entry.title || '').trim().toLowerCase();
  const eId = String(entry.id || '').trim().toLowerCase().replace(/^skill-/, '');
  const eShortId = eId.replace(/^[a-z]+-/, '');
  return (eName && (
    eName === matchInfo.sNameLower ||
    eName === matchInfo.innerNameLower ||
    (matchInfo.canonSkill?.name && eName === matchInfo.canonSkill.name.toLowerCase())
  )) ||
  (eId && matchInfo.idCandidates.has(eId)) ||
  (eShortId && matchInfo.idCandidates.has(eShortId));
};

const upsertSkillsArrayRank = (characterData, matchInfo, finalSkillName, newRank, meta = {}) => {
  if (!Array.isArray(characterData.skills)) return;
  const idx = characterData.skills.findIndex(entry => doesSkillEntryMatch(entry, matchInfo));
  const nextEntry = {
    id: matchInfo.canonSkill?.id || `skill-${matchInfo.canonicalId}`,
    name: finalSkillName,
    rank: newRank,
    base: meta.baseAttr || matchInfo.canonSkill?.baseAttr || 'attr-strength',
    group: meta.group || matchInfo.canonSkill?.group || 'physical',
    subcategory: meta.subcategory || matchInfo.canonSkill?.subcategory || 'General'
  };
  if (idx !== -1) {
    const existing = characterData.skills[idx];
    characterData.skills = characterData.skills.map((item, i) => (
      i === idx
        ? (typeof item === 'object' ? { ...item, ...nextEntry, rank: newRank } : nextEntry)
        : item
    ));
  } else {
    characterData.skills = [...characterData.skills, nextEntry];
  }
};

export const mapToAttrKey = (name) => {
  if (!name) return null;
  const lower = String(name).toLowerCase().trim();
  if (lower.startsWith('attr-')) return lower;
  if (lower.includes('strength') || lower.includes('might')) return 'attr-strength';
  if (lower.includes('agility') || lower.includes('reflex')) return 'attr-agility';
  if (lower.includes('stamina') || lower.includes('constitution') || lower.includes('fortitude')) return 'attr-stamina';
  if (lower.includes('intellect') || lower.includes('logic') || lower.includes('reason')) return 'attr-intellect';
  if (lower.includes('wisdom') || lower.includes('will')) return 'attr-wisdom';
  if (lower.includes('charisma') || lower.includes('etiquette')) return 'attr-charisma';
  return null;
};

export const parseSettingLevel = (val, defaultVal = null) => {
  if (val === undefined || val === null || val === '') return defaultVal;
  if (typeof val === 'number') return Math.min(5, Math.max(0, Math.round(val)));
  if (typeof val === 'object') {
    const candidate = val.tech_level ?? val.techLevel ?? val.tl ?? val.meta_level ?? val.metaLevel ?? val.ml ?? val.magic_level ?? val.magicLevel ?? val.level ?? val.value;
    if (candidate !== undefined) return parseSettingLevel(candidate, defaultVal);
  }
  const str = String(val).trim();
  const match = str.match(/\d+/);
  if (match) {
    const num = parseInt(match[0], 10);
    if (!isNaN(num)) return Math.min(5, Math.max(0, num));
  }
  if (/^(null|mundane|none)$/i.test(str)) {
    return 0;
  }
  return defaultVal;
};


export const removeOrDecrementSkill = (characterData, skillNameOrId, rankToDeduct, canonicalSkillsList = ALL_CANONICAL_SKILLS) => {
  const deduct = parseInt(rankToDeduct, 10) || 0;
  if (!skillNameOrId || deduct <= 0) return characterData;

  const matchInfo = resolveSkillMatchInfo(skillNameOrId, canonicalSkillsList);
  const { canonicalId, legacyId, idCandidates } = matchInfo;

  const updated = { ...characterData };
  let currentRank = 0;
  for (const cid of idCandidates) {
    const rKey = `skill-${cid}-rank`;
    if (updated[rKey] !== undefined && updated[rKey] !== null) {
      const val = parseInt(updated[rKey], 10);
      if (!isNaN(val) && val > currentRank) {
        currentRank = val;
      }
    }
  }

  // Fallback to updated.skills entry rank if flat keys weren't present
  if (currentRank === 0 && Array.isArray(updated.skills)) {
    const matchedEntry = updated.skills.find(entry => doesSkillEntryMatch(entry, matchInfo));
    if (matchedEntry && typeof matchedEntry === 'object') {
      const entryRank = parseInt(matchedEntry.rank || 0, 10);
      if (!isNaN(entryRank) && entryRank > 0) {
        currentRank = entryRank;
      }
    }
  }

  const newRank = Math.max(0, currentRank - deduct);

  if (newRank > 0) {
    for (const cid of idCandidates) {
      const rKey = `skill-${cid}-rank`;
      if (updated[rKey] !== undefined || cid === canonicalId || cid === legacyId) {
        updated[rKey] = newRank;
      }
    }
  } else {
    for (const cid of idCandidates) {
      const keysToDelete = [
        `skill-${cid}-rank`,
        `skill-${cid}-base`,
        `skill-${cid}-mod`,
        `skill-${cid}-name`,
        `skill-${cid}-group`,
        `skill-${cid}-subcategory`
      ];
      keysToDelete.forEach(k => delete updated[k]);
    }
  }

  if (Array.isArray(updated.skills)) {
    const nextSkills = [];
    updated.skills.forEach(entry => {
      if (!doesSkillEntryMatch(entry, matchInfo)) {
        nextSkills.push(entry);
        return;
      }
      if (typeof entry !== 'object') {
        if (newRank > 0) nextSkills.push(entry);
        return;
      }
      const entryRank = parseInt(entry.rank || 0, 10);
      const effectiveNextRank = currentRank > 0 ? newRank : Math.max(0, entryRank - deduct);
      if (effectiveNextRank > 0) {
        nextSkills.push({ ...entry, rank: effectiveNextRank });
      }
    });
    updated.skills = nextSkills;
  }

  return updated;
};

export const removeOrDecrementAttribute = (characterData, attrNameOrKey, pointsToDeduct) => {
  const deduct = parseInt(pointsToDeduct, 10) || 0;
  if (!attrNameOrKey || deduct <= 0) return characterData;
  const cleanKey = mapToAttrKey(attrNameOrKey);
  if (!cleanKey) return characterData;

  const updated = { ...characterData };
  const currentVal = parseInt(updated[cleanKey] || 0, 10);
  const newVal = Math.max(0, currentVal - deduct);
  updated[cleanKey] = newVal;

  const subKey = PRIMARY_TO_SUB_ATTR_MAP[cleanKey];
  if (subKey) {
    const oldBase = (currentVal * 2) + 2;
    const newBase = (newVal * 2) + 2;
    const rawSub = updated[subKey] !== undefined && updated[subKey] !== null && updated[subKey] !== '' ? parseInt(updated[subKey], 10) : null;
    const hasExplicitSub = rawSub !== null && !isNaN(rawSub) && rawSub > 0;
    const currentSubVal = hasExplicitSub ? rawSub : oldBase;
    const subDelta = currentSubVal - oldBase;
    const newSubVal = Math.max(2, newBase + subDelta);

    updated[subKey] = newSubVal;
    if (subKey === 'attr-logic') updated['attr-reason'] = newSubVal;
    if (subKey === 'attr-will') updated['attr-willpower'] = newSubVal;
  }
  return updated;
};

/**
 * Resolves an item from either the active database cache or the canonical default catalog.
 */
export const resolveCatalogItem = (colKey, itemInput, dbData = {}) => {
  if (!itemInput) return null;
  if (typeof itemInput === 'object' && itemInput !== null && (itemInput.name || itemInput.title || itemInput.id)) {
    return itemInput;
  }

  const queryStr = String(itemInput).trim().toLowerCase();
  if (!queryStr) return null;

  const getCatalog = () => {
    switch (colKey) {
      case 'species':
        return (dbData.species && dbData.species.length > 0) ? dbData.species : DEFAULT_SPECIES;
      case 'archetypes':
      case 'archetype':
        return (dbData.archetypes && dbData.archetypes.length > 0) ? dbData.archetypes : DEFAULT_ARCHETYPES;
      case 'occupations':
      case 'occupation':
        return (dbData.occupations && dbData.occupations.length > 0) ? dbData.occupations : DEFAULT_OCCUPATIONS;
      case 'origins':
      case 'origin':
        return (dbData.origins && dbData.origins.length > 0) ? dbData.origins : DEFAULT_ORIGINS;
      case 'factions':
      case 'faction':
        return (dbData.factions && dbData.factions.length > 0) ? dbData.factions : DEFAULT_FACTIONS;
      default:
        return dbData[colKey] || [];
    }
  };

  const list = getCatalog();
  // 1. Exact match by name, title, id, or alias
  let found = list.find(item => {
    const name = (item.name || '').toLowerCase();
    const title = (item.title || '').toLowerCase();
    const id = (item.id || '').toLowerCase();
    const aliases = Array.isArray(item.aliases) ? item.aliases.map(a => a.toLowerCase()) : [];
    return name === queryStr || 
           title === queryStr || 
           id === queryStr || 
           id.replace(/^[a-z]+-/, '') === queryStr ||
           aliases.includes(queryStr) ||
           (queryStr.includes('celestine') && (id.includes('alterian') || name.includes('alterian'))) ||
           (queryStr.includes('nocturne') && (id.includes('kovian') || name.includes('kovian')));
  });

  // 2. Prefix or substring match (e.g. "Human" -> "Human (Base)")
  if (!found) {
    found = list.find(item => {
      const name = (item.name || '').toLowerCase();
      const title = (item.title || '').toLowerCase();
      return name.startsWith(`${queryStr} `) || name.startsWith(`${queryStr}(`) || title.startsWith(`${queryStr} `) || title.startsWith(`${queryStr}(`) ||
             queryStr.startsWith(`${name} `) || queryStr.startsWith(`${name}(`) ||
             (name.length > 3 && queryStr.includes(name));
    });
  }

  return found || { name: String(itemInput) };
};

/**
 * Resolves base Tech Level and Meta Level established by the persona's identity pillars.
 * 
 * Rules:
 * 1. Identity pillars (Species, Faction, Archetype, Occupation, Origin, and extensible future pillars)
 *    establish the persona's base tech level and meta level.
 * 2. If a source establishes a tech/meta level and there is a conflict, the highest value will be used.
 * 3. The standard baseline is TL3 and ML3 (0 CP).
 * 4. Scores under 3 will be awarded 10 CP per level difference (TL2/ML2 = +10 CP, TL1/ML1 = +20 CP, TL0/ML0 = +30 CP).
 * 5. Increases over 3 cost 10 CP per level difference (TL4/ML4 = 10 CP, TL5/ML5 = 20 CP).
 * 6. Lowered scores may be increased during base purchase or later with advancement at 10 CP per level.
 * 
 * @param {object} characterData - Current persona sheet data
 * @param {object} [dbData={}] - Ingested database cache
 * @returns {object} { baseTechLevel, baseMetaLevel, tlSources, mlSources, highestTLSource, highestMLSource }
 */
export const resolveIdentityPillarsSettingLevels = (characterData = {}, dbData = {}) => {
  const tlSources = [];
  const mlSources = [];

  // Inspect standard identity pillars
  const pillarDefs = [
    { type: 'species', key: 'char-species', label: 'Species' },
    { type: 'factions', key: 'char-faction', label: 'Faction' },
    { type: 'archetypes', key: 'char-archetype', label: 'Archetype' },
    { type: 'occupations', key: 'char-occu', label: 'Occupation' },
    { type: 'occupations', key: 'char-secondary-occu', label: 'Secondary Occupation', alias: 'char-background-occu' },
    { type: 'origins', key: 'char-origin', label: 'Origin' },
    { type: 'origins', key: 'char-secondary-origin', label: 'Secondary Origin', alias: 'char-origin-secondary' }
  ];

  pillarDefs.forEach(({ type, key, label, alias }) => {
    const rawVal = characterData[key] || (alias ? characterData[alias] : null);
    if (!rawVal) return;
    const itemObj = resolveCatalogItem(type, rawVal, dbData);
    if (!itemObj || typeof itemObj !== 'object') return;

    const tl = parseSettingLevel(itemObj.tech_level ?? itemObj.techLevel, null);
    if (tl !== null) {
      tlSources.push({
        pillar: label,
        source: label,
        name: itemObj.name || itemObj.title || String(rawVal),
        value: tl
      });
    }

    const ml = parseSettingLevel(itemObj.meta_level ?? itemObj.metaLevel, null);
    if (ml !== null) {
      mlSources.push({
        pillar: label,
        source: label,
        name: itemObj.name || itemObj.title || String(rawVal),
        value: ml
      });
    }
  });

  // Support future or dynamic extensible identity pillars
  if (Array.isArray(characterData.identityPillars)) {
    characterData.identityPillars.forEach((p, idx) => {
      if (!p || typeof p !== 'object') return;
      const pLabel = p.label || p.type || `Custom Pillar ${idx + 1}`;
      const tl = parseSettingLevel(p.tech_level ?? p.techLevel, null);
      if (tl !== null) {
        tlSources.push({ pillar: pLabel, source: pLabel, name: p.name || pLabel, value: tl });
      }
      const ml = parseSettingLevel(p.meta_level ?? p.metaLevel, null);
      if (ml !== null) {
        mlSources.push({ pillar: pLabel, source: pLabel, name: p.name || pLabel, value: ml });
      }
    });
  }

  // Conflict resolution: highest value is used. Standard baseline is TL3 and ML3.
  let baseTechLevel = 3;
  let highestTLSource = null;
  if (tlSources.length > 0) {
    const maxTL = Math.max(...tlSources.map(s => s.value));
    baseTechLevel = Math.min(5, Math.max(0, maxTL));
    highestTLSource = tlSources.find(s => s.value === maxTL) || null;
  }

  let baseMetaLevel = 3;
  let highestMLSource = null;
  if (mlSources.length > 0) {
    const maxML = Math.max(...mlSources.map(s => s.value));
    baseMetaLevel = Math.min(5, Math.max(0, maxML));
    highestMLSource = mlSources.find(s => s.value === maxML) || null;
  }

  return {
    baseTechLevel,
    baseMetaLevel,
    tlSources,
    mlSources,
    techSources: tlSources,
    metaSources: mlSources,
    highestTLSource,
    highestMLSource
  };
};

/**
 * Synchronizes character tech-level and magic-level/meta-level against the
 * base established by active identity pillars, preserving any manual purchased increases.
 * 
 * @param {object} characterData - Current character sheet data
 * @param {object} [dbData={}] - Ingested database cache
 * @returns {object} Updated character sheet data with synchronized setting tiers
 */
export const syncIdentitySettingLevels = (characterData = {}, dbData = {}) => {
  const settingLevels = resolveIdentityPillarsSettingLevels(characterData, dbData);

  const prevBaseTL = characterData['base-tech-level'] !== undefined && characterData['base-tech-level'] !== null
    ? parseSettingLevel(characterData['base-tech-level'], 3)
    : parseSettingLevel(characterData['tech-level'], 3);
  const currentTL = parseSettingLevel(characterData['tech-level'], settingLevels.baseTechLevel);
  const purchasedTLDelta = Math.max(0, currentTL - prevBaseTL);

  const prevBaseML = characterData['base-meta-level'] !== undefined && characterData['base-meta-level'] !== null
    ? parseSettingLevel(characterData['base-meta-level'], 3)
    : parseSettingLevel(characterData['magic-level'] ?? characterData['meta-level'], 3);
  const currentML = parseSettingLevel(characterData['magic-level'] ?? characterData['meta-level'], settingLevels.baseMetaLevel);
  const purchasedMLDelta = Math.max(0, currentML - prevBaseML);

  const nextTL = purchasedTLDelta > 0
    ? Math.min(5, Math.max(settingLevels.baseTechLevel, settingLevels.baseTechLevel + purchasedTLDelta))
    : settingLevels.baseTechLevel;

  const nextML = purchasedMLDelta > 0
    ? Math.min(5, Math.max(settingLevels.baseMetaLevel, settingLevels.baseMetaLevel + purchasedMLDelta))
    : settingLevels.baseMetaLevel;

  return {
    ...characterData,
    'base-tech-level': settingLevels.baseTechLevel,
    'base-meta-level': settingLevels.baseMetaLevel,
    'tech-level': nextTL,
    'magic-level': nextML,
    'meta-level': nextML
  };
};

/**
 * Applies a Species transition to character data.
 * Removes previous species traits, restores/adjusts movement modes, removes old skill mods,
 * and attaches new species inherent features, movement, and specific bonuses.
 */
export const applySpeciesTransition = (characterData, newSpeciesInput, dbData = {}) => {
  const currentSpeciesName = characterData['char-species'] || '';
  const prevSpeciesObj = resolveCatalogItem('species', currentSpeciesName, dbData);
  const newSpeciesObj = newSpeciesInput ? resolveCatalogItem('species', newSpeciesInput, dbData) : null;
  const newSpeciesName = newSpeciesObj ? (newSpeciesObj.name || newSpeciesObj.title || String(newSpeciesInput)) : '';

  if (currentSpeciesName && newSpeciesName && currentSpeciesName.trim().toLowerCase() === newSpeciesName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-species': newSpeciesName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;

  // 1. Species inherent attribute modifiers are evaluated dynamically as modifiers in FolioStatsContext
  // and must NOT be baked into purchased base attributes (updated['attr-*']).

  // 2. Revert previous speciesAllocations (attributes & skills)
  if (characterData.speciesAllocations) {
    const prevAlloc = characterData.speciesAllocations;
    if (prevAlloc.attributes) {
      Object.entries(prevAlloc.attributes).forEach(([attrKey, pts]) => {
        updated = removeOrDecrementAttribute(updated, attrKey, pts);
      });
    }
    if (prevAlloc.skills) {
      Object.entries(prevAlloc.skills).forEach(([skName, rank]) => {
        updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
      });
    }
  }

  // 3. Collect names/identifiers of old species traits to clean up
  const oldSpeciesTraitNames = new Set();
  addNamesToSet(oldSpeciesTraitNames, characterData.speciesAllocations?.traits, { speciesObj: prevSpeciesObj });
  addNamesToSet(oldSpeciesTraitNames, characterData.speciesAllocations?.features, { speciesObj: prevSpeciesObj });
  addNamesToSet(oldSpeciesTraitNames, characterData['char-species-traits'], { speciesObj: prevSpeciesObj });
  addNamesToSet(oldSpeciesTraitNames, characterData.species_traits, { speciesObj: prevSpeciesObj });

  if (prevSpeciesObj) {
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.inherent_features, { speciesObj: prevSpeciesObj });
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.inherent_traits, { speciesObj: prevSpeciesObj });
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.species_traits, { speciesObj: prevSpeciesObj });
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.traits || prevSpeciesObj.trait, { speciesObj: prevSpeciesObj });
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.features, { speciesObj: prevSpeciesObj });
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.disadvantages, { speciesObj: prevSpeciesObj });
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.hindrances, { speciesObj: prevSpeciesObj });
    addNamesToSet(oldSpeciesTraitNames, prevSpeciesObj.stigma, { speciesObj: prevSpeciesObj });
    if (Array.isArray(prevSpeciesObj.modifiers)) {
      prevSpeciesObj.modifiers.forEach(m => {
        if (m && m.target && (!m.type || ['feature', 'trait', 'disadvantage', 'hindrance'].includes(String(m.type).toLowerCase()))) {
          addNamesToSet(oldSpeciesTraitNames, m.target, { speciesObj: prevSpeciesObj });
        }
      });
    }
  }

  const speciesFilterOpts = {
    matchColumnSources: ['species'],
    matchCategoryPrefixes: ['species']
  };

  // 4. Clean features, traits, disadvantages, and hindrances arrays
  const currentFeatures = Array.isArray(updated.features) ? updated.features : [];
  const filteredFeatures = currentFeatures.filter(
    f => f && !isItemOwnedByPillar(f, 'species', oldSpeciesTraitNames, speciesFilterOpts)
  );

  const currentTraits = Array.isArray(updated.traits) ? updated.traits : [];
  const filteredTraits = currentTraits.filter(
    t => t && !isItemOwnedByPillar(t, 'species', oldSpeciesTraitNames, speciesFilterOpts)
  );

  const currentDisadvantages = Array.isArray(updated.disadvantages) ? updated.disadvantages : [];
  const filteredDisadvantages = currentDisadvantages.filter(
    d => d && !isItemOwnedByPillar(d, 'species', oldSpeciesTraitNames, speciesFilterOpts)
  );

  const currentHindrances = Array.isArray(updated.hindrances) ? updated.hindrances : [];
  const filteredHindrances = currentHindrances.filter(
    h => h && !isItemOwnedByPillar(h, 'species', oldSpeciesTraitNames, speciesFilterOpts)
  );

  if ('char-species-traits' in updated) updated['char-species-traits'] = [];
  if ('species_traits' in updated) updated.species_traits = [];

  // 7. Revert old species skill bonuses
  if (prevSpeciesObj && Array.isArray(prevSpeciesObj.specific_skill_bonuses)) {
    prevSpeciesObj.specific_skill_bonuses.forEach(b => {
      const sName = typeof b === 'object' ? (b.skill || b.name || '') : String(b).split(/[:+(]/)[0].trim();
      const sBonus = typeof b === 'object' ? (b.bonus ?? b.value ?? 1) : 1;
      if (sName) {
        const cleanId = sName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const sNameLower = sName.trim().toLowerCase();
        const canonSkill = ALL_CANONICAL_SKILLS.find(s => {
          const n = (s.name || '').toLowerCase();
          const idWithoutPrefix = (s.id || '').replace(/^[a-z]+-/, '');
          return n === sNameLower || s.id === cleanId || idWithoutPrefix === cleanId;
        });
        const canonicalId = canonSkill?.id || cleanId;
        const canonKey = `skill-${canonicalId}-mod`;
        const legacyKey = `skill-${cleanId}-mod`;

        if (updated[canonKey] !== undefined) {
          const currentMod = parseInt(updated[canonKey] || 0, 10);
          updated[canonKey] = Math.max(0, currentMod - sBonus);
        }
        if (canonKey !== legacyKey && updated[legacyKey] !== undefined) {
          const currentMod = parseInt(updated[legacyKey] || 0, 10);
          updated[legacyKey] = Math.max(0, currentMod - sBonus);
        }
      }
    });
  }

  updated.traits = filteredTraits;
  updated.hindrances = filteredHindrances;
  updated.speciesAllocations = { skills: {}, traits: [], features: [], attributes: {} };

  // 8. Apply New Species (if selected)
  if (newSpeciesObj && newSpeciesName) {
    // Add inherent features
    const newFeaturesToAdd = [];
    const addedNames = new Set(filteredFeatures.map(f => (typeof f === 'object' ? (f.name || f.title) : String(f)).toLowerCase()));

    const getStandaloneCost = (rawName) => {
      if (!rawName) return 3;
      const lower = String(rawName).toLowerCase().trim();
      const clean = normalizeTraitString(rawName).toLowerCase();
      
      const foundTrait = ALL_CANONICAL_TRAITS.find(t => {
        const tName = (t.name || t.id || '').toLowerCase();
        return tName === lower || tName === clean || t.id === rawName;
      }) || [...SPECIES_TRAITS_ADVANCED, ...SPECIES_TRAITS_BASIC, ...SPECIES_TRAITS_ELITE].find(t => {
        const tName = (t.name || t.id || '').toLowerCase();
        return tName === lower || tName === clean || t.id === rawName;
      });
      if (foundTrait) return foundTrait.bp || 1;

      const foundFeat = DEFAULT_FEATURES.find(f => {
        const fName = (f.name || f.id || '').toLowerCase();
        return fName === lower || fName === clean || f.id === rawName;
      });
      if (foundFeat) return foundFeat.cp || 3;

      if (lower.includes('awakened')) return 3;
      return 3;
    };

    const addInherentFeat = (rawName, desc = '') => {
      if (!rawName) return;
      const formatted = formatSpeciesTrait(rawName, newSpeciesObj);
      const cleanTitle = (formatted?.name && formatted.name !== 'Species Adaptation') ? formatted.name : normalizeTraitString(rawName);
      if (!addedNames.has(cleanTitle.toLowerCase()) && !addedNames.has(String(rawName).toLowerCase())) {
        addedNames.add(cleanTitle.toLowerCase());
        const standalone = getStandaloneCost(rawName);
        const resolvedDesc = (!isCorruptedTraitDescription(desc) ? desc : '') ||
          (!isCorruptedTraitDescription(formatted?.description) ? formatted.description : '') ||
          `Inherent trait granted by ${newSpeciesName}.`;
        const rawFeatObj = {
          id: (!isGeneratedTraitId(formatted?.id) && formatted?.id) || `feat_sp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          name: cleanTitle,
          category: 'Species Inherent',
          source: 'species',
          columnSource: 'Species',
          sourceName: newSpeciesName,
          isInherent: true,
          cp: 0,
          standaloneCp: standalone,
          description: resolvedDesc,
          mechanic: formatted?.mechanic || ''
        };
        newFeaturesToAdd.push(enrichItemWithModifiers(rawFeatObj));
      }
    };

    const inherentPool = [
      ...(Array.isArray(newSpeciesObj.inherent_features) ? newSpeciesObj.inherent_features : []),
      ...(Array.isArray(newSpeciesObj.inherent_traits) ? newSpeciesObj.inherent_traits : []),
      ...(Array.isArray(newSpeciesObj.species_traits) ? newSpeciesObj.species_traits : []),
      ...(Array.isArray(newSpeciesObj.traits) ? newSpeciesObj.traits : [])
    ];
    inherentPool.forEach(f => {
      const name = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
      const desc = typeof f === 'object' ? (f.description || f.mechanic || '') : '';
      addInherentFeat(name, desc);
    });

    if (Array.isArray(newSpeciesObj.modifiers)) {
      newSpeciesObj.modifiers.forEach(m => {
        if (m.type === 'feature' && m.mode === 'inherent' && m.target) {
          addInherentFeat(m.target, m.description || `Inherent trait: ${m.target}`);
        }
      });
    }

    const grantedFeatCount = Number(newSpeciesObj.bonus_features || 0) + Number(newSpeciesObj.bonus_recommended_features || 0);
    if (newFeaturesToAdd.length === 0 && grantedFeatCount > 0) {
      addInherentFeat(`Adaptability (+${grantedFeatCount} Granted Feature${grantedFeatCount === 1 ? '' : 's'})`, 'Grants species feature choice.');
    }

    updated.features = [...filteredFeatures, ...newFeaturesToAdd];
    updated.disadvantages = filteredDisadvantages;

    // Movement Modes
    const moveArray = Array.isArray(newSpeciesObj.movement) ? newSpeciesObj.movement : [];
    const spText = JSON.stringify(newSpeciesObj).toLowerCase();
    updated['move-walk'] = 30;
    updated['move-climb'] = (moveArray.some(m => String(m).includes('climb')) || spText.includes('climber') || spText.includes('arboreal')) ? 30 : 0;
    updated['move-swim'] = (moveArray.some(m => String(m).includes('swim')) || spText.includes('aquatic') || spText.includes('amphibious')) ? 30 : 0;
    updated['move-fly'] = (moveArray.some(m => String(m).includes('fly') || String(m).includes('wing')) || spText.includes('flight') || spText.includes('winged')) ? 40 : 0;
    updated['move-burrow'] = (moveArray.some(m => String(m).includes('burrow')) || spText.includes('burrow')) ? 20 : 0;
    updated['move-flicker'] = (moveArray.some(m => String(m).includes('flicker')) || spText.includes('flicker')) ? 30 : 0;

    // Specific Skill Bonuses
    if (Array.isArray(newSpeciesObj.specific_skill_bonuses)) {
      newSpeciesObj.specific_skill_bonuses.forEach(b => {
        const sName = typeof b === 'object' ? (b.skill || b.name || '') : String(b).split(/[:+(]/)[0].trim();
        const sBonus = typeof b === 'object' ? (b.bonus ?? b.value ?? 1) : 1;
        if (sName) {
          const cleanId = sName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const sNameLower = sName.trim().toLowerCase();
          const canonSkill = ALL_CANONICAL_SKILLS.find(s => {
            const n = (s.name || '').toLowerCase();
            const idWithoutPrefix = (s.id || '').replace(/^[a-z]+-/, '');
            return n === sNameLower || s.id === cleanId || idWithoutPrefix === cleanId;
          });
          const canonicalId = canonSkill?.id || cleanId;
          const canonKey = `skill-${canonicalId}-mod`;
          const legacyKey = `skill-${cleanId}-mod`;

          updated[canonKey] = (parseInt(updated[canonKey] || 0, 10)) + sBonus;
          if (canonKey !== legacyKey) {
            updated[legacyKey] = (parseInt(updated[legacyKey] || 0, 10)) + sBonus;
          }
        }
      });
    }

    // Note: Species inherent_attribute_modifiers are resolved dynamically as modifiers in FolioStatsContext
    // and are not baked into purchased base attributes (updated['attr-*']).

  } else {
    // Clearing species
    updated.features = filteredFeatures;
    updated.disadvantages = filteredDisadvantages;
    updated['move-walk'] = 30;
    updated['move-climb'] = 0;
    updated['move-swim'] = 0;
    updated['move-fly'] = 0;
    updated['move-burrow'] = 0;
    updated['move-flicker'] = 0;
  }

  // Setting Tiers: Tech Level & Meta Level resolved across all active pillars (Species, Factions, etc.)
  updated = syncIdentitySettingLevels(updated, dbData);

  return updated;
};

/**
 * Applies an Archetype transition to character data.
 * Cleans up old archetype essential skills, attribute points, signature features,
 * and optionally applies the 80 CP pre-build.
 */
export const applyArchetypeTransition = (characterData, newArchetypeInput, dbData = {}, options = {}) => {
  const currentArchetypeName = characterData['char-archetype'] || '';
  const prevArchetypeObj = resolveCatalogItem('archetypes', currentArchetypeName, dbData);
  const newArchetypeObj = newArchetypeInput ? resolveCatalogItem('archetypes', newArchetypeInput, dbData) : null;
  const newArchetypeName = newArchetypeObj ? (newArchetypeObj.name || newArchetypeObj.title || String(newArchetypeInput)) : '';

  if (currentArchetypeName && newArchetypeName && currentArchetypeName.trim().toLowerCase() === newArchetypeName.trim().toLowerCase() && !options.applyPreBuild) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-archetype': newArchetypeName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;

  // 1. Revert previous Archetype skills
  const prevArchAlloc = characterData.archetypeAllocations;
  const hasAllocSkills = prevArchAlloc?.skills && Object.keys(prevArchAlloc.skills).length > 0;
  if (hasAllocSkills) {
    Object.entries(prevArchAlloc.skills).forEach(([skName, rank]) => {
      updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
    });
  } else if (prevArchetypeObj && Array.isArray(prevArchetypeObj.essential_skills)) {
    prevArchetypeObj.essential_skills.forEach((skNameRaw, idx) => {
      const defaultRank = idx < 4 ? 6 : 3;
      updated = removeOrDecrementSkill(updated, skNameRaw, defaultRank, allSkillsList);
    });
  }

  // 2. Revert previous Archetype attribute points
  const hasAllocAttrs = prevArchAlloc?.attributes && Object.keys(prevArchAlloc.attributes).length > 0;
  if (hasAllocAttrs) {
    Object.entries(prevArchAlloc.attributes).forEach(([attrKey, pts]) => {
      updated = removeOrDecrementAttribute(updated, attrKey, pts);
    });
  } else if (prevArchetypeObj) {
    const prevPrimKey = mapToAttrKey(prevArchetypeObj.primary_attribute);
    const prevSecKey = mapToAttrKey(prevArchetypeObj.secondary_attribute);
    if (prevPrimKey) updated = removeOrDecrementAttribute(updated, prevPrimKey, 3);
    if (prevSecKey) updated = removeOrDecrementAttribute(updated, prevSecKey, 2);
  }

  // 3. Identify old archetype signature trait / feature names
  const oldSigNames = new Set();
  addNamesToSet(oldSigNames, prevArchAlloc?.traits);
  addNamesToSet(oldSigNames, prevArchAlloc?.features);
  if (prevArchetypeObj) {
    addNamesToSet(oldSigNames, prevArchetypeObj.signature_traits);
    addNamesToSet(oldSigNames, prevArchetypeObj.traits);
    addNamesToSet(oldSigNames, prevArchetypeObj.signature_features);
  }

  const archFilterOpts = {
    matchColumnSources: ['archetype'],
    matchCategoryPrefixes: ['archetype', 'signature trait', 'archetype signature'],
    allowGeneralFallback: true
  };

  // 4. Clean features, traits, disadvantages, hindrances
  const currentFeatures = Array.isArray(updated.features) ? updated.features : [];
  const filteredFeatures = currentFeatures.filter(
    f => f && !isItemOwnedByPillar(f, 'archetype', oldSigNames, archFilterOpts)
  );

  const currentTraits = Array.isArray(updated.traits) ? updated.traits : [];
  const filteredTraits = currentTraits.filter(
    t => t && !isItemOwnedByPillar(t, 'archetype', oldSigNames, archFilterOpts)
  );

  const currentDisadvantages = Array.isArray(updated.disadvantages) ? updated.disadvantages : [];
  const filteredDisadvantages = currentDisadvantages.filter(
    d => d && !isItemOwnedByPillar(d, 'archetype', oldSigNames, { matchColumnSources: ['archetype'], matchCategoryPrefixes: ['archetype'] })
  );

  const currentHindrances = Array.isArray(updated.hindrances) ? updated.hindrances : [];
  const filteredHindrances = currentHindrances.filter(
    h => h && !isItemOwnedByPillar(h, 'archetype', oldSigNames, { matchColumnSources: ['archetype'], matchCategoryPrefixes: ['archetype'] })
  );

  // Clean up archetype-owned entries from legacy generalAllocations if present
  if (updated.generalAllocations && typeof updated.generalAllocations === 'object') {
    const nextGenSkills = { ...(updated.generalAllocations.skills || {}) };
    if (prevArchAlloc?.skills) {
      Object.entries(prevArchAlloc.skills).forEach(([skName, rank]) => {
        const deduct = parseInt(rank, 10) || 0;
        if (!deduct) return;
        const matchKey = Object.keys(nextGenSkills).find(k => k.toLowerCase() === skName.toLowerCase());
        if (matchKey) {
          const nextRank = (parseInt(nextGenSkills[matchKey], 10) || 0) - deduct;
          if (nextRank > 0) nextGenSkills[matchKey] = nextRank;
          else delete nextGenSkills[matchKey];
        }
      });
    }
    const nextGenTraits = (updated.generalAllocations.traits || []).filter(t => {
      const tStr = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
      return !oldSigNames.has(tStr.toLowerCase()) && !oldSigNames.has(normalizeTraitString(tStr).toLowerCase());
    });
    const nextGenFeatures = (updated.generalAllocations.features || []).filter(f => {
      const fStr = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
      return !oldSigNames.has(fStr.toLowerCase()) && !oldSigNames.has(normalizeTraitString(fStr).toLowerCase());
    });
    updated.generalAllocations = {
      ...updated.generalAllocations,
      skills: nextGenSkills,
      traits: nextGenTraits,
      features: nextGenFeatures
    };
  }

  // Clear auto-filled concept & motive if they still match the previous archetype's defaults
  if (prevArchetypeObj) {
    const curConcept = String(updated['char-concept'] || '').trim().toLowerCase();
    const prevConceptCandidates = [prevArchetypeObj.core_concept, prevArchetypeObj.name, prevArchetypeObj.title]
      .filter(Boolean)
      .map(s => String(s).trim().toLowerCase());
    if (curConcept && prevConceptCandidates.includes(curConcept)) {
      updated['char-concept'] = '';
    }

    const curMotive = String(updated['char-motive'] || '').trim().toLowerCase();
    const prevMotive = prevArchetypeObj.tactical_role ? String(prevArchetypeObj.tactical_role).trim().toLowerCase() : '';
    if (curMotive && prevMotive && curMotive === prevMotive) {
      updated['char-motive'] = '';
    }
  }

  updated.features = filteredFeatures;
  updated.traits = filteredTraits;
  updated.disadvantages = filteredDisadvantages;
  updated.hindrances = filteredHindrances;
  updated.archetypeAllocations = { skills: {}, attributes: {}, traits: [], features: [] };

  // 5. If new archetype selected, apply signature traits (1 CP) and optional pre-build chassis
  if (newArchetypeObj && newArchetypeName) {
    const shouldApplyPreBuild = Boolean(options.applyPreBuild);
    const newArchAlloc = {
      attributes: {},
      skills: {},
      traits: [],
      features: []
    };

    if (shouldApplyPreBuild) {
      const primAttr = newArchetypeObj.primary_attribute || 'Strength';
      const secAttr = newArchetypeObj.secondary_attribute || 'Agility';
      const primKey = mapToAttrKey(primAttr) || 'attr-strength';
      const secKey = mapToAttrKey(secAttr) || 'attr-agility';

      // Primary & Secondary Attributes (+3 / +2)
      const curPrim = parseInt(updated[primKey] || 0, 10);
      const nextPrim = curPrim + 3;
      updated[primKey] = nextPrim;
      const subPrim = PRIMARY_TO_SUB_ATTR_MAP[primKey];
      if (subPrim) {
        updated[subPrim] = (nextPrim * 2) + 2;
        if (subPrim === 'attr-logic') updated['attr-reason'] = (nextPrim * 2) + 2;
        if (subPrim === 'attr-will') updated['attr-willpower'] = (nextPrim * 2) + 2;
      }
      newArchAlloc.attributes[primKey] = 3;

      const curSec = parseInt(updated[secKey] || 0, 10);
      const nextSec = curSec + 2;
      updated[secKey] = nextSec;
      const subSec = PRIMARY_TO_SUB_ATTR_MAP[secKey];
      if (subSec) {
        updated[subSec] = (nextSec * 2) + 2;
        if (subSec === 'attr-logic') updated['attr-reason'] = (nextSec * 2) + 2;
        if (subSec === 'attr-will') updated['attr-willpower'] = (nextSec * 2) + 2;
      }
      newArchAlloc.attributes[secKey] = 2;

      // Concept & Role defaults
      if (!updated['char-concept'] || updated['char-concept'].trim() === '' || updated['char-concept'] === 'Unnamed Operative' || updated['char-concept'] === 'Unnamed Operator') {
        updated['char-concept'] = newArchetypeObj.core_concept || newArchetypeName;
      }
      if (!updated['char-motive'] || updated['char-motive'].trim() === '') {
        updated['char-motive'] = newArchetypeObj.tactical_role || '';
      }

      // Essential Skills
      const essentialSkills = Array.isArray(newArchetypeObj.essential_skills) ? newArchetypeObj.essential_skills : [];
      essentialSkills.forEach((skNameRaw, idx) => {
        const rawStr = String(skNameRaw).trim();
        const lowerRaw = rawStr.toLowerCase();
        const candidatePrefix = rawStr.replace(/\s*\(.*\)/, '').trim().toLowerCase();
        const aliasResolvedObj = resolveCanonicalSkillAlias(rawStr) || resolveCanonicalSkillAlias(candidatePrefix);
        const aliasResolvedId = aliasResolvedObj?.id || null;

        const skObj = allSkillsList.find(s => {
          const sName = (s.name || '').toLowerCase();
          return (aliasResolvedId && s.id === aliasResolvedId) || sName === lowerRaw || sName === candidatePrefix;
        });

        const finalSkillName = skObj?.name || rawStr;
        const cleanId = (skObj?.id || `skill-${finalSkillName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`).replace(/^skill-/, '');
        const rank = idx < 4 ? 6 : 3;
        const baseAttr = skObj?.baseAttr || primKey;

        const matchInfo = resolveSkillMatchInfo(finalSkillName, allSkillsList);
        const canonRankKey = `skill-${cleanId}-rank`;
        let currentRank = parseInt(updated[canonRankKey] || 0, 10);
        if (currentRank === 0 && Array.isArray(updated.skills)) {
          const existingArrEntry = updated.skills.find(entry => doesSkillEntryMatch(entry, matchInfo));
          if (existingArrEntry && typeof existingArrEntry === 'object') {
            currentRank = parseInt(existingArrEntry.rank || 0, 10) || 0;
          }
        }
        const nextRank = Math.min(11, Math.max(rank, currentRank + rank)); // Creation Skill Rank Cap 11 per 1.00 CHARACTER CREATION.md
        const addedRank = Math.max(0, nextRank - currentRank);

        updated[`skill-${cleanId}-rank`] = nextRank;
        updated[`skill-${cleanId}-base`] = baseAttr;
        updated[`skill-${cleanId}-name`] = finalSkillName;
        if (skObj?.group) updated[`skill-${cleanId}-group`] = skObj.group;
        if (skObj?.subcategory) updated[`skill-${cleanId}-subcategory`] = skObj.subcategory;

        upsertSkillsArrayRank(updated, matchInfo, finalSkillName, nextRank, {
          baseAttr,
          group: skObj?.group,
          subcategory: skObj?.subcategory
        });

        if (addedRank > 0) {
          newArchAlloc.skills[finalSkillName] = addedRank;
        }
      });
    }

    // Attach signature traits (1 CP each) to character.traits
    const sigTraits = Array.isArray(newArchetypeObj.signature_traits) && newArchetypeObj.signature_traits.length > 0
      ? newArchetypeObj.signature_traits
      : (Array.isArray(newArchetypeObj.traits) && newArchetypeObj.traits.length > 0
        ? newArchetypeObj.traits
        : (Array.isArray(newArchetypeObj.signature_features) ? newArchetypeObj.signature_features : []));
    const newTraitsToAdd = [];
    const seenTraits = new Set(filteredTraits.map(t => (typeof t === 'object' ? (t.name || t.title) : String(t)).toLowerCase()));

    sigTraits.forEach(tr => {
      const trName = typeof tr === 'object' ? (tr.name || tr.title || tr.id) : String(tr);
      const cleanTitle = normalizeTraitString(trName);
      if (!seenTraits.has(cleanTitle.toLowerCase()) && !seenTraits.has(trName.toLowerCase())) {
        seenTraits.add(cleanTitle.toLowerCase());
        const canonicalTrait = getEnrichedTraitData(cleanTitle);
        const rawTraitObj = {
          ...(canonicalTrait || {}),
          id: canonicalTrait?.id || `trait_arch_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          name: canonicalTrait?.name || cleanTitle,
          category: 'Archetype Trait',
          trait_type: 'Archetype Trait',
          trait_tier: 'Basic',
          source: 'archetype',
          columnSource: 'Archetype',
          sourceName: newArchetypeName,
          cp: 1,
          bp: 1,
          description: typeof tr === 'object' && tr.description ? tr.description : (canonicalTrait?.description || `Signature trait granted by ${newArchetypeName} archetype.`),
          mechanic: typeof tr === 'object' && tr.mechanic ? tr.mechanic : (canonicalTrait?.mechanic || '')
        };
        newTraitsToAdd.push(enrichItemWithModifiers(rawTraitObj));
        newArchAlloc.traits.push(cleanTitle);
      }
    });

    updated.traits = [...filteredTraits, ...newTraitsToAdd];
    updated.archetypeAllocations = newArchAlloc;
  }

  updated = syncIdentitySettingLevels(updated, dbData);

  return updated;
};

const collectPillarAssetNames = (pillarObj, extraFields = []) => {
  const names = new Set();
  if (!pillarObj) return names;
  const fields = [
    'traits',
    'trait',
    'features',
    'bonus_features',
    'bonusFeatures',
    'disadvantages',
    'hindrances',
    ...extraFields
  ];
  fields.forEach(f => addNamesToSet(names, pillarObj[f]));
  return names;
};

const collectPillarSkillIds = (pillarObj, canonicalSkillsList = ALL_CANONICAL_SKILLS) => {
  const ids = new Set();
  if (!pillarObj) return ids;
  const rawLists = [
    pillarObj.professional_skills,
    pillarObj.society_skills,
    pillarObj.skills,
    pillarObj.skill_packages,
    pillarObj.skill_package,
    pillarObj.recommended_skills,
    pillarObj.core_skills
  ];
  rawLists.forEach(list => {
    if (!Array.isArray(list)) return;
    list.forEach(entry => {
      const rawName = typeof entry === 'object' ? (entry.skill || entry.name || entry.title || entry.id || '') : String(entry || '');
      const cleaned = rawName.replace(/\(\s*\+?\d+[^)]*\)/g, '').replace(/\s*\+\d+$/g, '').trim();
      if (!cleaned) return;
      ids.add(cleaned.toLowerCase());
      const info = resolveSkillMatchInfo(cleaned, canonicalSkillsList);
      if (info.canonicalId) ids.add(info.canonicalId);
      info.idCandidates.forEach(cid => ids.add(cid));
      if (info.canonSkill?.name) ids.add(info.canonSkill.name.toLowerCase());
    });
  });
  return ids;
};

const doesKeyMatchSkillSet = (skillKey, skillIdSet, canonicalSkillsList = ALL_CANONICAL_SKILLS) => {
  if (!skillKey || !skillIdSet || skillIdSet.size === 0) return false;
  const rawLower = String(skillKey).trim().toLowerCase();
  if (skillIdSet.has(rawLower)) return true;
  const info = resolveSkillMatchInfo(skillKey, canonicalSkillsList);
  if (info.canonicalId && skillIdSet.has(info.canonicalId)) return true;
  if (info.canonSkill?.name && skillIdSet.has(info.canonSkill.name.toLowerCase())) return true;
  for (const cid of info.idCandidates) {
    if (skillIdSet.has(cid)) return true;
  }
  return false;
};

const isItemMatchingNameSetForPillar = (item, pillarTag, nameSet) => {
  if (!item || !nameSet || nameSet.size === 0) return false;
  if (typeof item !== 'object') {
    const rawStr = String(item).trim().toLowerCase();
    const normStr = normalizeTraitString(item).toLowerCase();
    return nameSet.has(rawStr) || (normStr && nameSet.has(normStr));
  }
  const tagLower = String(pillarTag || '').toLowerCase();
  const itemSource = String(item.source || '').trim().toLowerCase();
  if (itemSource && itemSource !== tagLower && KNOWN_PILLAR_TAGS.includes(itemSource)) {
    return false;
  }
  const itemName = String(item.name || item.title || item.id || '').trim();
  const rawName = itemName.toLowerCase();
  const normName = normalizeTraitString(itemName).toLowerCase();
  const itemId = String(item.id || '').trim().toLowerCase();
  return (rawName && nameSet.has(rawName)) ||
         (normName && nameSet.has(normName)) ||
         (itemId && nameSet.has(itemId));
};

const stripNamesFromList = (list, pillarTag, oldNameSet) => {
  if (!Array.isArray(list) || oldNameSet.size === 0) return list;
  return list.filter(item => item && !isItemMatchingNameSetForPillar(item, pillarTag, oldNameSet));
};

const applySecondaryPillarTransition = (
  characterData,
  {
    catalogKey,
    primaryField,
    secondaryField,
    aliasFields = [],
    allocKey,
    legacyTraitKeys = [],
    traitExtraFields = [],
    pillarTag,
    newValue,
    dbData = {}
  }
) => {
  const prevSecName =
    characterData[secondaryField] ||
    aliasFields.map(k => characterData[k]).find(Boolean) ||
    '';
  const nextSecStr = newValue ? String(newValue).trim() : '';

  const updated = {
    ...characterData,
    [secondaryField]: nextSecStr
  };
  aliasFields.forEach(k => {
    if (k in characterData) {
      updated[k] = nextSecStr;
    }
  });

  if (!prevSecName || prevSecName.trim().toLowerCase() === nextSecStr.toLowerCase()) {
    return syncIdentitySettingLevels(updated, dbData);
  }

  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const primaryName = updated[primaryField] || '';
  const primaryObj = primaryName ? resolveCatalogItem(catalogKey, primaryName, dbData) : null;
  const prevSecObj = resolveCatalogItem(catalogKey, prevSecName, dbData);
  const newSecObj = nextSecStr ? resolveCatalogItem(catalogKey, nextSecStr, dbData) : null;

  const keepTraitNames = new Set([
    ...collectPillarAssetNames(primaryObj, traitExtraFields),
    ...collectPillarAssetNames(newSecObj, traitExtraFields)
  ]);
  const prevSecTraitNames = collectPillarAssetNames(prevSecObj, traitExtraFields);
  const oldSecOnlyTraitNames = new Set(
    [...prevSecTraitNames].filter(n => !keepTraitNames.has(n))
  );

  let nextUpdated = updated;
  if (oldSecOnlyTraitNames.size > 0) {
    if (Array.isArray(nextUpdated.features)) {
      nextUpdated.features = stripNamesFromList(nextUpdated.features, pillarTag, oldSecOnlyTraitNames);
    }
    if (Array.isArray(nextUpdated.traits)) {
      nextUpdated.traits = stripNamesFromList(nextUpdated.traits, pillarTag, oldSecOnlyTraitNames);
    }
    if (Array.isArray(nextUpdated.disadvantages)) {
      nextUpdated.disadvantages = stripNamesFromList(nextUpdated.disadvantages, pillarTag, oldSecOnlyTraitNames);
    }
    if (Array.isArray(nextUpdated.hindrances)) {
      nextUpdated.hindrances = stripNamesFromList(nextUpdated.hindrances, pillarTag, oldSecOnlyTraitNames);
    }
    if (nextUpdated[allocKey]) {
      const alloc = nextUpdated[allocKey];
      nextUpdated[allocKey] = {
        ...alloc,
        traits: Array.isArray(alloc.traits)
          ? alloc.traits.filter(t => !isItemMatchingNameSetForPillar(t, pillarTag, oldSecOnlyTraitNames))
          : [],
        features: Array.isArray(alloc.features)
          ? alloc.features.filter(f => !isItemMatchingNameSetForPillar(f, pillarTag, oldSecOnlyTraitNames))
          : []
      };
    }
    legacyTraitKeys.forEach(lk => {
      if (Array.isArray(nextUpdated[lk])) {
        nextUpdated[lk] = nextUpdated[lk].filter(item => !isItemMatchingNameSetForPillar(item, pillarTag, oldSecOnlyTraitNames));
      }
    });
  }

  // Clean up allocated skills belonging exclusively to the previous secondary pillar
  if (nextUpdated[allocKey]?.skills && typeof nextUpdated[allocKey].skills === 'object') {
    const keepSkillIds = new Set([
      ...collectPillarSkillIds(primaryObj, allSkillsList),
      ...collectPillarSkillIds(newSecObj, allSkillsList)
    ]);
    const prevSecSkillIds = collectPillarSkillIds(prevSecObj, allSkillsList);
    const oldSecOnlySkillIds = new Set(
      [...prevSecSkillIds].filter(id => !keepSkillIds.has(id))
    );

    if (oldSecOnlySkillIds.size > 0) {
      const nextPoolSkills = { ...nextUpdated[allocKey].skills };
      Object.entries(nextUpdated[allocKey].skills).forEach(([skName, rank]) => {
        if (doesKeyMatchSkillSet(skName, oldSecOnlySkillIds, allSkillsList)) {
          nextUpdated = removeOrDecrementSkill(nextUpdated, skName, rank, allSkillsList);
          delete nextPoolSkills[skName];
        }
      });
      nextUpdated[allocKey] = {
        ...(nextUpdated[allocKey] || {}),
        skills: nextPoolSkills
      };
    }
  }

  return syncIdentitySettingLevels(nextUpdated, dbData);
};

/**
 * Applies an Occupation transition to character data.
 * Cleans up old occupation traits, resets occupation allocations, and updates career data.
 */
export const applyOccupationTransition = (characterData, newOccupationInput, dbData = {}) => {
  const currentOccuName = characterData['char-occu'] || '';
  const prevOccuObj = resolveCatalogItem('occupations', currentOccuName, dbData);
  const newOccuObj = newOccupationInput ? resolveCatalogItem('occupations', newOccupationInput, dbData) : null;
  const newOccuName = newOccuObj ? (newOccuObj.name || newOccuObj.title || String(newOccupationInput)) : '';

  if (currentOccuName && newOccuName && currentOccuName.trim().toLowerCase() === newOccuName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-occu': newOccuName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const prevSecOccuName = characterData['char-secondary-occu'] || characterData['char-background-occu'] || characterData['char-occu-secondary'] || '';

  // If primary occupation is removed, automatically remove any secondary occupation choices
  if (!newOccupationInput) {
    updated['char-secondary-occu'] = '';
    if ('char-background-occu' in updated) updated['char-background-occu'] = '';
    if ('char-occu-secondary' in updated) updated['char-occu-secondary'] = '';
  } else if (newOccuName && (updated['char-secondary-occu'] === newOccuName || updated['char-background-occu'] === newOccuName || updated['char-occu-secondary'] === newOccuName)) {
    updated['char-secondary-occu'] = '';
    if ('char-background-occu' in updated) updated['char-background-occu'] = '';
    if ('char-occu-secondary' in updated) updated['char-occu-secondary'] = '';
  }

  // 1. Revert previous occupation allocated attributes & skills
  if (characterData.occuAllocations?.attributes) {
    Object.entries(characterData.occuAllocations.attributes).forEach(([attrKey, pts]) => {
      updated = removeOrDecrementAttribute(updated, attrKey, pts);
    });
  }
  if (characterData.occuAllocations?.skills) {
    Object.entries(characterData.occuAllocations.skills).forEach(([skName, rank]) => {
      updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
    });
  }

  // 2. Old Occupation Trait names
  const oldOccuTraitNames = new Set();
  addNamesToSet(oldOccuTraitNames, characterData.occuAllocations?.traits);
  addNamesToSet(oldOccuTraitNames, characterData.occuAllocations?.features);
  addNamesToSet(oldOccuTraitNames, characterData['char-occu-traits']);
  addNamesToSet(oldOccuTraitNames, characterData.occu_traits);

  if (prevOccuObj) {
    collectPillarAssetNames(prevOccuObj, ['occu_traits', 'occupation_traits']).forEach(n => oldOccuTraitNames.add(n));
  }
  if ((!newOccupationInput || (newOccuName && prevSecOccuName && prevSecOccuName.trim().toLowerCase() === newOccuName.trim().toLowerCase())) && prevSecOccuName) {
    const prevSecOccuObj = resolveCatalogItem('occupations', prevSecOccuName, dbData);
    if (prevSecOccuObj) {
      collectPillarAssetNames(prevSecOccuObj, ['occu_traits', 'occupation_traits']).forEach(n => oldOccuTraitNames.add(n));
    }
  }

  const occuFilterOpts = {
    matchColumnSources: ['occupation'],
    matchCategoryPrefixes: ['occupation', 'occupational']
  };

  // 3. Clean features, traits, disadvantages, and hindrances arrays
  updated.features = (Array.isArray(updated.features) ? updated.features : []).filter(
    f => f && !isItemOwnedByPillar(f, 'occupation', oldOccuTraitNames, occuFilterOpts)
  );
  updated.traits = (Array.isArray(updated.traits) ? updated.traits : []).filter(
    t => t && !isItemOwnedByPillar(t, 'occupation', oldOccuTraitNames, occuFilterOpts)
  );
  updated.disadvantages = (Array.isArray(updated.disadvantages) ? updated.disadvantages : []).filter(
    d => d && !isItemOwnedByPillar(d, 'occupation', oldOccuTraitNames, occuFilterOpts)
  );
  updated.hindrances = (Array.isArray(updated.hindrances) ? updated.hindrances : []).filter(
    h => h && !isItemOwnedByPillar(h, 'occupation', oldOccuTraitNames, occuFilterOpts)
  );

  updated['char-occu-traits'] = [];
  updated.occu_traits = [];
  updated.occuAllocations = { skills: {}, traits: [], features: [] };

  updated = syncIdentitySettingLevels(updated, dbData);

  return updated;
};

/**
 * Applies an Origin transition to character data.
 * Cleans up old homeworld traits, resets origin allocations, and updates origin data.
 */
export const applyOriginTransition = (characterData, newOriginInput, dbData = {}) => {
  const currentOriginName = characterData['char-origin'] || '';
  const prevOriginObj = resolveCatalogItem('origins', currentOriginName, dbData);
  const newOriginObj = newOriginInput ? resolveCatalogItem('origins', newOriginInput, dbData) : null;
  const newOriginName = newOriginObj ? (newOriginObj.name || newOriginObj.title || String(newOriginInput)) : '';

  if (currentOriginName && newOriginName && currentOriginName.trim().toLowerCase() === newOriginName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-origin': newOriginName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const prevSecOriginName = characterData['char-secondary-origin'] || characterData['char-origin-secondary'] || '';

  // If primary origin is removed, automatically remove any secondary origin choices
  if (!newOriginInput) {
    updated['char-secondary-origin'] = '';
    if ('char-origin-secondary' in updated) updated['char-origin-secondary'] = '';
  } else if (newOriginName && (updated['char-secondary-origin'] === newOriginName || updated['char-origin-secondary'] === newOriginName)) {
    updated['char-secondary-origin'] = '';
    if ('char-origin-secondary' in updated) updated['char-origin-secondary'] = '';
  }

  // 1. Revert previous origin allocated attributes & skills
  if (characterData.originAllocations?.attributes) {
    Object.entries(characterData.originAllocations.attributes).forEach(([attrKey, pts]) => {
      updated = removeOrDecrementAttribute(updated, attrKey, pts);
    });
  }
  if (characterData.originAllocations?.skills) {
    Object.entries(characterData.originAllocations.skills).forEach(([skName, rank]) => {
      updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
    });
  }

  // 2. Old Origin Trait names
  const oldOriginTraitNames = new Set();
  addNamesToSet(oldOriginTraitNames, characterData.originAllocations?.traits);
  addNamesToSet(oldOriginTraitNames, characterData.originAllocations?.features);
  addNamesToSet(oldOriginTraitNames, characterData['char-origin-traits']);
  addNamesToSet(oldOriginTraitNames, characterData.origin_traits);

  if (prevOriginObj) {
    collectPillarAssetNames(prevOriginObj, ['origin_traits']).forEach(n => oldOriginTraitNames.add(n));
  }
  if ((!newOriginInput || (newOriginName && prevSecOriginName && prevSecOriginName.trim().toLowerCase() === newOriginName.trim().toLowerCase())) && prevSecOriginName) {
    const prevSecOriginObj = resolveCatalogItem('origins', prevSecOriginName, dbData);
    if (prevSecOriginObj) {
      collectPillarAssetNames(prevSecOriginObj, ['origin_traits']).forEach(n => oldOriginTraitNames.add(n));
    }
  }

  const originFilterOpts = {
    matchColumnSources: ['origin'],
    matchCategoryPrefixes: ['origin']
  };

  // 3. Clean features, traits, disadvantages, and hindrances arrays
  updated.features = (Array.isArray(updated.features) ? updated.features : []).filter(
    f => f && !isItemOwnedByPillar(f, 'origin', oldOriginTraitNames, originFilterOpts)
  );
  updated.traits = (Array.isArray(updated.traits) ? updated.traits : []).filter(
    t => t && !isItemOwnedByPillar(t, 'origin', oldOriginTraitNames, originFilterOpts)
  );
  updated.disadvantages = (Array.isArray(updated.disadvantages) ? updated.disadvantages : []).filter(
    d => d && !isItemOwnedByPillar(d, 'origin', oldOriginTraitNames, originFilterOpts)
  );
  updated.hindrances = (Array.isArray(updated.hindrances) ? updated.hindrances : []).filter(
    h => h && !isItemOwnedByPillar(h, 'origin', oldOriginTraitNames, originFilterOpts)
  );

  updated['char-origin-traits'] = [];
  updated.origin_traits = [];
  updated.originAllocations = { skills: {}, traits: [], features: [] };

  updated = syncIdentitySettingLevels(updated, dbData);

  return updated;
};

/**
 * Applies a Faction transition to character data.
 * Cleans up old faction benefits, social strengths, and hindrances/disadvantages.
 * Attaches new guaranteed faction benefits and hindrances.
 */
export const applyFactionTransition = (characterData, newFactionInput, dbData = {}) => {
  const currentFactionName = characterData['char-faction'] || '';
  const prevFactionObj = resolveCatalogItem('factions', currentFactionName, dbData);
  const newFactionObj = newFactionInput ? resolveCatalogItem('factions', newFactionInput, dbData) : null;
  const newFactionName = newFactionObj ? (newFactionObj.name || newFactionObj.title || String(newFactionInput)) : '';

  if (currentFactionName && newFactionName && currentFactionName.trim().toLowerCase() === newFactionName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-faction': newFactionName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;

  // 1. Revert previous faction allocated attributes & skills
  if (characterData.factionAllocations?.attributes) {
    Object.entries(characterData.factionAllocations.attributes).forEach(([attrKey, pts]) => {
      updated = removeOrDecrementAttribute(updated, attrKey, pts);
    });
  }
  if (characterData.factionAllocations?.skills) {
    Object.entries(characterData.factionAllocations.skills).forEach(([skName, rank]) => {
      updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
    });
  }

  // 2. Old Faction Benefit, Trait & Hindrance names
  const oldFactionBenefits = new Set();
  const oldFactionHindrances = new Set();

  addNamesToSet(oldFactionBenefits, characterData.factionAllocations?.traits);
  addNamesToSet(oldFactionBenefits, characterData.factionAllocations?.features);
  addNamesToSet(oldFactionBenefits, characterData['char-faction-traits']);
  addNamesToSet(oldFactionBenefits, characterData.faction_traits);

  if (prevFactionObj) {
    addNamesToSet(oldFactionBenefits, prevFactionObj.bonus_features || prevFactionObj.bonusFeatures || prevFactionObj.benefits);
    addNamesToSet(oldFactionBenefits, prevFactionObj.faction_traits);
    addNamesToSet(oldFactionBenefits, prevFactionObj.traits || prevFactionObj.trait);
    addNamesToSet(oldFactionBenefits, prevFactionObj.features);
    addNamesToSet(oldFactionBenefits, prevFactionObj.social_strengths);

    addNamesToSet(oldFactionHindrances, prevFactionObj.hindrances || prevFactionObj.disadvantages || prevFactionObj.social_weaknesses);
  }

  const factionFilterOpts = {
    matchColumnSources: ['faction'],
    matchCategoryPrefixes: ['faction']
  };

  // 3. Clean features and traits
  updated.features = (Array.isArray(updated.features) ? updated.features : []).filter(
    f => f && !isItemOwnedByPillar(f, 'faction', oldFactionBenefits, factionFilterOpts)
  );
  updated.traits = (Array.isArray(updated.traits) ? updated.traits : []).filter(
    t => t && !isItemOwnedByPillar(t, 'faction', oldFactionBenefits, factionFilterOpts)
  );

  // 4. Clean disadvantages and hindrances
  updated.disadvantages = (Array.isArray(updated.disadvantages) ? updated.disadvantages : []).filter(
    d => d && !isItemOwnedByPillar(d, 'faction', oldFactionHindrances, factionFilterOpts)
  );
  updated.hindrances = (Array.isArray(updated.hindrances) ? updated.hindrances : []).filter(
    h => h && !isItemOwnedByPillar(h, 'faction', oldFactionHindrances, factionFilterOpts)
  );

  if ('char-faction-traits' in updated) updated['char-faction-traits'] = [];
  if ('faction_traits' in updated) updated.faction_traits = [];

  // 5. Attach new Faction Benefits and Hindrances (if any)
  const newFeaturesToAdd = [];
  const newDisadvantagesToAdd = [];

  if (newFactionObj && newFactionName) {
    const rawBonus = newFactionObj.bonus_features || newFactionObj.bonusFeatures || newFactionObj.benefits;
    if (Array.isArray(rawBonus)) {
      rawBonus.forEach(b => {
        const bName = typeof b === 'object' ? (b.name || b.title || b.id) : String(b);
        if (bName) {
          const rawFeatObj = {
            id: `feat_fac_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
            name: normalizeTraitString(bName),
            category: 'Faction Feature',
            source: 'faction',
            columnSource: 'Faction',
            sourceName: newFactionName,
            cp: 0,
            description: typeof b === 'object' ? (b.description || `Granted by ${newFactionName}.`) : `Granted by ${newFactionName}.`
          };
          newFeaturesToAdd.push(enrichItemWithModifiers(rawFeatObj));
        }
      });
    }

    const rawHind = newFactionObj.hindrances || newFactionObj.disadvantages || newFactionObj.social_weaknesses;
    if (Array.isArray(rawHind)) {
      rawHind.forEach(h => {
        const hName = typeof h === 'object' ? (h.name || h.title || h.id) : String(h);
        if (hName) {
          const refundVal = (typeof h === 'object' && (h.cp !== undefined ? h.cp : (h.refundBP !== undefined ? h.refundBP : (h.bp !== undefined ? h.bp : 3)))) || 3;
          const rawDisObj = {
            id: `dis_fac_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
            name: normalizeTraitString(hName),
            category: 'Faction Hindrance',
            source: 'faction',
            columnSource: 'Faction',
            sourceName: newFactionName,
            bp: refundVal,
            cp: refundVal,
            refundBP: refundVal,
            description: typeof h === 'object' ? (h.description || `Faction allegiance restriction of ${newFactionName}.`) : `Faction restriction of ${newFactionName}.`
          };
          newDisadvantagesToAdd.push(enrichItemWithModifiers(rawDisObj));
        }
      });
    }
  }

  updated.features = [...updated.features, ...newFeaturesToAdd];
  updated.disadvantages = [...updated.disadvantages, ...newDisadvantagesToAdd];
  updated.factionAllocations = { skills: {}, traits: [], features: [] };

  // Setting Tiers: Tech Level & Meta Level resolved across all active pillars (Species, Factions, etc.)
  updated = syncIdentitySettingLevels(updated, dbData);

  return updated;
};

/**
 * Universal dispatcher for any of the 5 identity field changes (and secondary fields).
 */
export const applyIdentityFieldTransition = (characterData, fieldKey, newValue, dbData = {}, options = {}) => {
  switch (fieldKey) {
    case 'char-species':
      return applySpeciesTransition(characterData, newValue, dbData);
    case 'char-archetype':
      return applyArchetypeTransition(characterData, newValue, dbData, options);
    case 'char-occu':
      return applyOccupationTransition(characterData, newValue, dbData);
    case 'char-secondary-occu':
      return applySecondaryPillarTransition(characterData, {
        catalogKey: 'occupations',
        primaryField: 'char-occu',
        secondaryField: 'char-secondary-occu',
        aliasFields: ['char-background-occu', 'char-occu-secondary'],
        allocKey: 'occuAllocations',
        legacyTraitKeys: ['char-occu-traits', 'occu_traits'],
        traitExtraFields: ['occu_traits', 'occupation_traits'],
        pillarTag: 'occupation',
        newValue,
        dbData
      });
    case 'char-origin':
      return applyOriginTransition(characterData, newValue, dbData);
    case 'char-secondary-origin':
      return applySecondaryPillarTransition(characterData, {
        catalogKey: 'origins',
        primaryField: 'char-origin',
        secondaryField: 'char-secondary-origin',
        aliasFields: ['char-origin-secondary'],
        allocKey: 'originAllocations',
        legacyTraitKeys: ['char-origin-traits', 'origin_traits'],
        traitExtraFields: ['origin_traits'],
        pillarTag: 'origin',
        newValue,
        dbData
      });
    case 'char-faction':
      return applyFactionTransition(characterData, newValue, dbData);
    default:
      return syncIdentitySettingLevels({ ...characterData, [fieldKey]: newValue }, dbData);
  }
};

// --- Guided Character Creator Draft Helpers ---

const mapAttrKeyToDraftField = (attrKey) => {
  const mapped = mapToAttrKey(attrKey);
  if (!mapped) return null;
  return mapped.replace(/^attr-/, '');
};

/**
 * Reverts previously applied Archetype allocations (attributes, essential skills, signature traits,
 * and auto-filled concept/motive) from a Guided Creator draft while preserving user-added general content.
 */
export const revertGuidedArchetypeFromDraft = (prevDraft, dbData = {}) => {
  const prevArchAlloc = prevDraft?.archetypeAllocations || {};
  const prevArchName = prevDraft?.['char-archetype'] || '';
  const prevArchObj = prevArchName ? resolveCatalogItem('archetypes', prevArchName, dbData) : null;

  const next = { ...prevDraft };

  // 1. Revert allocated attributes recorded by archetype chassis
  if (prevArchAlloc.attributes && typeof prevArchAlloc.attributes === 'object') {
    Object.entries(prevArchAlloc.attributes).forEach(([attrKey, pts]) => {
      const draftField = mapAttrKeyToDraftField(attrKey);
      const deduct = parseInt(pts, 10) || 0;
      if (draftField && deduct > 0) {
        next[draftField] = Math.max(0, (parseInt(next[draftField] || 0, 10) || 0) - deduct);
      }
    });
  }

  // 2. Revert archetype-owned skills, traits, and features from generalAllocations
  const nextGenSkills = { ...(prevDraft?.generalAllocations?.skills || {}) };
  if (prevArchAlloc.skills && typeof prevArchAlloc.skills === 'object') {
    Object.entries(prevArchAlloc.skills).forEach(([skName, rank]) => {
      const deduct = parseInt(rank, 10) || 0;
      if (!deduct) return;
      const matchKey = Object.keys(nextGenSkills).find(k => k.toLowerCase() === skName.toLowerCase());
      if (matchKey) {
        const updatedRank = (parseInt(nextGenSkills[matchKey], 10) || 0) - deduct;
        if (updatedRank > 0) nextGenSkills[matchKey] = updatedRank;
        else delete nextGenSkills[matchKey];
      }
    });
  }

  const archOwnedTraitNames = new Set();
  addNamesToSet(archOwnedTraitNames, prevArchAlloc.traits);
  addNamesToSet(archOwnedTraitNames, prevArchAlloc.features);

  const nextGenTraits = (prevDraft?.generalAllocations?.traits || []).filter(t => {
    if (archOwnedTraitNames.size === 0) return true;
    const tStr = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
    return !archOwnedTraitNames.has(tStr.toLowerCase()) && !archOwnedTraitNames.has(normalizeTraitString(tStr).toLowerCase());
  });

  const nextGenFeatures = (prevDraft?.generalAllocations?.features || []).filter(f => {
    if (archOwnedTraitNames.size === 0) return true;
    const fStr = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    return !archOwnedTraitNames.has(fStr.toLowerCase()) && !archOwnedTraitNames.has(normalizeTraitString(fStr).toLowerCase());
  });

  next.generalAllocations = {
    ...(prevDraft?.generalAllocations || {}),
    skills: nextGenSkills,
    traits: nextGenTraits,
    features: nextGenFeatures
  };

  // 3. Clear auto-filled concept & motive only if they still match previous archetype defaults
  if (prevArchObj) {
    const curConcept = String(next['char-concept'] || '').trim().toLowerCase();
    const defaultConcepts = [prevArchObj.core_concept, prevArchObj.name, prevArchObj.title]
      .filter(Boolean)
      .map(s => String(s).trim().toLowerCase());
    if (curConcept && defaultConcepts.includes(curConcept)) {
      next['char-concept'] = '';
    }

    const curMotive = String(next['char-motive'] || '').trim().toLowerCase();
    const defaultMotive = prevArchObj.tactical_role ? String(prevArchObj.tactical_role).trim().toLowerCase() : '';
    if (curMotive && defaultMotive && curMotive === defaultMotive) {
      next['char-motive'] = '';
    }
  }

  next.archetypeAllocations = { attributes: {}, skills: {}, traits: [], features: [] };
  return next;
};

/**
 * Applies an Archetype 80 CP chassis cleanly onto a Guided Creator draft,
 * reverting any prior archetype chassis first so skills/traits never accumulate.
 */
export const applyGuidedArchetypeChassis = (prevDraft, arch, dbData = {}) => {
  if (!arch) return prevDraft;
  const reverted = revertGuidedArchetypeFromDraft(prevDraft, dbData);
  const primField = mapAttrKeyToDraftField(arch.primary_attribute);
  const secField = mapAttrKeyToDraftField(arch.secondary_attribute);

  const next = {
    ...reverted,
    strength: 0,
    agility: 0,
    stamina: 0,
    intellect: 0,
    wisdom: 0,
    charisma: 0,
    'char-archetype': arch.name
  };

  const newArchAttrs = {};
  if (primField) {
    next[primField] = 3;
    newArchAttrs[`attr-${primField}`] = 3;
  }
  if (secField) {
    next[secField] = 2;
    newArchAttrs[`attr-${secField}`] = 2;
  }

  if (!next['char-concept'] || next['char-concept'] === 'Unnamed Persona') {
    next['char-concept'] = arch.core_concept || arch.name;
  }
  if (!next['char-motive']) {
    next['char-motive'] = arch.tactical_role || '';
  }

  // Merge essential skills cleanly onto remaining generalAllocations.skills and track exact delta
  const currentSkills = { ...(next.generalAllocations?.skills || {}) };
  const newArchSkills = {};
  (arch.essential_skills || []).forEach((skName, idx) => {
    const clean = String(skName).replace(/\s*\(.*\)/, '').trim();
    if (!clean) return;
    const targetRank = idx < 4 ? 6 : 3;
    const prevRank = parseInt(currentSkills[clean] || 0, 10) || 0;
    const nextRank = Math.min(11, Math.max(targetRank, prevRank + targetRank));
    const addedRank = Math.max(0, nextRank - prevRank);
    currentSkills[clean] = nextRank;
    if (addedRank > 0) {
      newArchSkills[clean] = addedRank;
    }
  });

  // Add signature traits not already present in generalAllocations.traits and track them
  const currentTraits = [...(next.generalAllocations?.traits || [])];
  const sigTraits = arch.signature_traits || arch.traits || arch.signature_features || [];
  const newArchTraits = [];
  sigTraits.forEach(tName => {
    const tStr = typeof tName === 'object' ? (tName.name || tName.title || tName.id || '') : String(tName);
    if (!tStr) return;
    const alreadyPresent = currentTraits.some(ct => String(ct).trim().toLowerCase() === tStr.trim().toLowerCase());
    if (!alreadyPresent) {
      currentTraits.push(tStr);
    }
    if (!newArchTraits.some(at => String(at).trim().toLowerCase() === tStr.trim().toLowerCase())) {
      newArchTraits.push(tStr);
    }
  });

  next.generalAllocations = {
    ...(next.generalAllocations || {}),
    skills: currentSkills,
    traits: currentTraits
  };
  next.archetypeAllocations = {
    attributes: newArchAttrs,
    skills: newArchSkills,
    traits: newArchTraits,
    features: []
  };

  return next;
};

/**
 * Updates a Guided Creator draft field and cleans all residual pool allocations / attributes /
 * skills / traits whenever an identity pillar changes.
 */
export const applyGuidedDraftPillarChange = (prevDraft, key, value, dbData = {}) => {
  const prevVal = prevDraft?.[key];
  if (prevVal === value) return prevDraft;

  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const nextValStr = value ? String(value) : '';

  switch (key) {
    case 'char-species':
      return {
        ...prevDraft,
        'char-species': nextValStr,
        speciesAllocations: { skills: {}, traits: [], features: [], attributes: {} }
      };

    case 'char-origin': {
      const nextSec = (!nextValStr || prevDraft['char-secondary-origin'] === nextValStr)
        ? ''
        : (prevDraft['char-secondary-origin'] || '');
      return {
        ...prevDraft,
        'char-origin': nextValStr,
        'char-secondary-origin': nextSec,
        originAllocations: { skills: {}, traits: [], features: [] }
      };
    }

    case 'char-secondary-origin': {
      const prevSecName = prevDraft?.['char-secondary-origin'] || '';
      const next = { ...prevDraft, 'char-secondary-origin': nextValStr };
      if (prevSecName && prevSecName.trim().toLowerCase() !== nextValStr.trim().toLowerCase()) {
        const primaryObj = prevDraft['char-origin'] ? resolveCatalogItem('origins', prevDraft['char-origin'], dbData) : null;
        const prevSecObj = resolveCatalogItem('origins', prevSecName, dbData);
        const newSecObj = nextValStr ? resolveCatalogItem('origins', nextValStr, dbData) : null;

        const keepTraits = new Set([
          ...collectPillarAssetNames(primaryObj, ['origin_traits']),
          ...collectPillarAssetNames(newSecObj, ['origin_traits'])
        ]);
        const oldOnlyTraits = new Set(
          [...collectPillarAssetNames(prevSecObj, ['origin_traits'])].filter(n => !keepTraits.has(n))
        );

        const keepSkills = new Set([
          ...collectPillarSkillIds(primaryObj, allSkillsList),
          ...collectPillarSkillIds(newSecObj, allSkillsList)
        ]);
        const oldOnlySkills = new Set(
          [...collectPillarSkillIds(prevSecObj, allSkillsList)].filter(id => !keepSkills.has(id))
        );

        const prevAlloc = prevDraft.originAllocations || { skills: {}, traits: [], features: [] };
        const nextSkills = { ...(prevAlloc.skills || {}) };
        Object.keys(nextSkills).forEach(sk => {
          if (doesKeyMatchSkillSet(sk, oldOnlySkills, allSkillsList)) delete nextSkills[sk];
        });

        next.originAllocations = {
          skills: nextSkills,
          traits: (prevAlloc.traits || []).filter(t => !oldOnlyTraits.has(String(t).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(t).toLowerCase())),
          features: (prevAlloc.features || []).filter(f => !oldOnlyTraits.has(String(f).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(f).toLowerCase()))
        };
      }
      return next;
    }

    case 'char-faction':
      return {
        ...prevDraft,
        'char-faction': nextValStr,
        factionAllocations: { skills: {}, traits: [], features: [] }
      };

    case 'char-occu': {
      const nextSec = (!nextValStr || prevDraft['char-secondary-occu'] === nextValStr)
        ? ''
        : (prevDraft['char-secondary-occu'] || '');
      return {
        ...prevDraft,
        'char-occu': nextValStr,
        'char-secondary-occu': nextSec,
        occuAllocations: { skills: {}, traits: [], features: [] }
      };
    }

    case 'char-secondary-occu': {
      const prevSecName = prevDraft?.['char-secondary-occu'] || '';
      const next = { ...prevDraft, 'char-secondary-occu': nextValStr };
      if (prevSecName && prevSecName.trim().toLowerCase() !== nextValStr.trim().toLowerCase()) {
        const primaryObj = prevDraft['char-occu'] ? resolveCatalogItem('occupations', prevDraft['char-occu'], dbData) : null;
        const prevSecObj = resolveCatalogItem('occupations', prevSecName, dbData);
        const newSecObj = nextValStr ? resolveCatalogItem('occupations', nextValStr, dbData) : null;

        const keepTraits = new Set([
          ...collectPillarAssetNames(primaryObj, ['occu_traits', 'occupation_traits']),
          ...collectPillarAssetNames(newSecObj, ['occu_traits', 'occupation_traits'])
        ]);
        const oldOnlyTraits = new Set(
          [...collectPillarAssetNames(prevSecObj, ['occu_traits', 'occupation_traits'])].filter(n => !keepTraits.has(n))
        );

        const keepSkills = new Set([
          ...collectPillarSkillIds(primaryObj, allSkillsList),
          ...collectPillarSkillIds(newSecObj, allSkillsList)
        ]);
        const oldOnlySkills = new Set(
          [...collectPillarSkillIds(prevSecObj, allSkillsList)].filter(id => !keepSkills.has(id))
        );

        const prevAlloc = prevDraft.occuAllocations || { skills: {}, traits: [], features: [] };
        const nextSkills = { ...(prevAlloc.skills || {}) };
        Object.keys(nextSkills).forEach(sk => {
          if (doesKeyMatchSkillSet(sk, oldOnlySkills, allSkillsList)) delete nextSkills[sk];
        });

        next.occuAllocations = {
          skills: nextSkills,
          traits: (prevAlloc.traits || []).filter(t => !oldOnlyTraits.has(String(t).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(t).toLowerCase())),
          features: (prevAlloc.features || []).filter(f => !oldOnlyTraits.has(String(f).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(f).toLowerCase()))
        };
      }
      return next;
    }

    case 'char-archetype': {
      const reverted = revertGuidedArchetypeFromDraft(prevDraft, dbData);
      return {
        ...reverted,
        'char-archetype': nextValStr
      };
    }

    default:
      return { ...prevDraft, [key]: value };
  }
};
