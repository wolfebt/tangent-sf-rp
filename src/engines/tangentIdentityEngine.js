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
  const rawStr = String(skillNameOrId).trim();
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

  const idCandidates = new Set([
    canonicalId,
    shortId,
    legacyId,
    cleanShortId,
    innerCleanId
  ].filter(Boolean));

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
  if (characterData.speciesAllocations?.traits && Array.isArray(characterData.speciesAllocations.traits)) {
    characterData.speciesAllocations.traits.forEach(t => {
      oldSpeciesTraitNames.add(normalizeTraitString(t).toLowerCase());
      oldSpeciesTraitNames.add(String(t).toLowerCase());
    });
  }
  if (characterData.speciesAllocations?.features && Array.isArray(characterData.speciesAllocations.features)) {
    characterData.speciesAllocations.features.forEach(f => {
      oldSpeciesTraitNames.add(normalizeTraitString(f).toLowerCase());
      oldSpeciesTraitNames.add(String(f).toLowerCase());
    });
  }
  if (prevSpeciesObj) {
    if (Array.isArray(prevSpeciesObj.inherent_features)) {
      prevSpeciesObj.inherent_features.forEach(f => {
        const name = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
        if (name) {
          oldSpeciesTraitNames.add(normalizeTraitString(name).toLowerCase());
          oldSpeciesTraitNames.add(name.toLowerCase());
        }
      });
    }
    if (Array.isArray(prevSpeciesObj.traits) || Array.isArray(prevSpeciesObj.trait)) {
      const tList = prevSpeciesObj.traits || prevSpeciesObj.trait;
      tList.forEach(t => {
        const name = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
        if (name) {
          oldSpeciesTraitNames.add(normalizeTraitString(name).toLowerCase());
          oldSpeciesTraitNames.add(name.toLowerCase());
        }
      });
    }
    if (Array.isArray(prevSpeciesObj.disadvantages)) {
      prevSpeciesObj.disadvantages.forEach(d => {
        const name = typeof d === 'object' ? (d.name || d.title || d.id) : String(d);
        if (name) {
          oldSpeciesTraitNames.add(normalizeTraitString(name).toLowerCase());
          oldSpeciesTraitNames.add(name.toLowerCase());
        }
      });
    }
    if (Array.isArray(prevSpeciesObj.hindrances)) {
      prevSpeciesObj.hindrances.forEach(h => {
        const name = typeof h === 'object' ? (h.name || h.title || h.id) : String(h);
        if (name) {
          oldSpeciesTraitNames.add(normalizeTraitString(name).toLowerCase());
          oldSpeciesTraitNames.add(name.toLowerCase());
        }
      });
    }
    if (Array.isArray(prevSpeciesObj.modifiers)) {
      prevSpeciesObj.modifiers.forEach(m => {
        if (m.type === 'feature' && m.target) {
          oldSpeciesTraitNames.add(normalizeTraitString(m.target).toLowerCase());
          oldSpeciesTraitNames.add(m.target.toLowerCase());
        }
      });
    }
  }

  // 4. Clean features array
  const currentFeatures = Array.isArray(updated.features) ? updated.features : [];
  const filteredFeatures = currentFeatures.filter(f => {
    if (!f) return false;
    const fCat = typeof f === 'object' ? (f.category || f.source || '') : '';
    const fSource = typeof f === 'object' ? (f.source || '') : '';
    const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    const normName = normalizeTraitString(fName).toLowerCase();
    const rawName = fName.toLowerCase();

    if (fSource === 'species' || fCat === 'Species Inherent' || fCat === 'Species' || fCat === 'Species Trait' || fCat === 'Species Feature') {
      return false;
    }
    if (oldSpeciesTraitNames.has(normName) || oldSpeciesTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

  // 5. Clean traits array
  const currentTraits = Array.isArray(updated.traits) ? updated.traits : [];
  const filteredTraits = currentTraits.filter(t => {
    if (!t) return false;
    const tCat = typeof t === 'object' ? (t.category || t.source || '') : '';
    const tSource = typeof t === 'object' ? (t.source || '') : '';
    const tName = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
    const normName = normalizeTraitString(tName).toLowerCase();
    const rawName = tName.toLowerCase();

    if (tSource === 'species' || tCat === 'Species Inherent' || tCat === 'Species' || tCat === 'Species Trait' || tCat === 'Species Feature') {
      return false;
    }
    if (oldSpeciesTraitNames.has(normName) || oldSpeciesTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

  // 6. Clean disadvantages and hindrances
  const currentDisadvantages = Array.isArray(updated.disadvantages) ? updated.disadvantages : [];
  const filteredDisadvantages = currentDisadvantages.filter(d => {
    if (!d) return false;
    const dCat = typeof d === 'object' ? (d.category || d.source || '') : '';
    const dSource = typeof d === 'object' ? (d.source || '') : '';
    const dName = typeof d === 'object' ? (d.name || d.title || d.id || '') : String(d);
    const normName = normalizeTraitString(dName).toLowerCase();
    const rawName = dName.toLowerCase();
    if (dSource === 'species' || dCat === 'Species Disadvantage' || dCat === 'Species') {
      return false;
    }
    if (oldSpeciesTraitNames.has(normName) || oldSpeciesTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

  const currentHindrances = Array.isArray(updated.hindrances) ? updated.hindrances : [];
  const filteredHindrances = currentHindrances.filter(h => {
    if (!h) return false;
    const hCat = typeof h === 'object' ? (h.category || h.source || '') : '';
    const hSource = typeof h === 'object' ? (h.source || '') : '';
    const hName = typeof h === 'object' ? (h.name || h.title || h.id || '') : String(h);
    const normName = normalizeTraitString(hName).toLowerCase();
    const rawName = hName.toLowerCase();
    if (hSource === 'species' || hCat === 'Species Disadvantage' || hCat === 'Species') {
      return false;
    }
    if (oldSpeciesTraitNames.has(normName) || oldSpeciesTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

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
          sourceName: newSpeciesName,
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
  const prevAllocItems = [
    ...(Array.isArray(prevArchAlloc?.traits) ? prevArchAlloc.traits : []),
    ...(Array.isArray(prevArchAlloc?.features) ? prevArchAlloc.features : [])
  ];
  prevAllocItems.forEach(f => {
    const name = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
    if (name) {
      oldSigNames.add(normalizeTraitString(name).toLowerCase());
      oldSigNames.add(name.toLowerCase());
    }
  });
  if (prevArchetypeObj) {
    const prevSigList = [
      ...(Array.isArray(prevArchetypeObj.signature_traits) ? prevArchetypeObj.signature_traits : []),
      ...(Array.isArray(prevArchetypeObj.traits) ? prevArchetypeObj.traits : []),
      ...(Array.isArray(prevArchetypeObj.signature_features) ? prevArchetypeObj.signature_features : [])
    ];
    prevSigList.forEach(f => {
      const name = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
      if (name) {
        oldSigNames.add(normalizeTraitString(name).toLowerCase());
        oldSigNames.add(name.toLowerCase());
      }
    });
  }

  // 4. Clean features and traits
  const currentFeatures = Array.isArray(updated.features) ? updated.features : [];
  const filteredFeatures = currentFeatures.filter(f => {
    if (!f) return false;
    const fCat = typeof f === 'object' ? (f.category || f.source || '') : '';
    const fSource = typeof f === 'object' ? (f.source || '') : '';
    const fType = typeof f === 'object' ? (f.trait_type || '') : '';
    const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    const normName = normalizeTraitString(fName).toLowerCase();
    const rawName = fName.toLowerCase();

    if (fSource === 'archetype' || fCat === 'Archetype Signature' || fCat === 'Signature Trait' || fCat === 'Archetype' || fCat === 'Archetype Feature' || fType === 'Signature Trait' || fType === 'Archetype Trait') {
      return false;
    }
    if (oldSigNames.has(normName) || oldSigNames.has(rawName)) {
      return false;
    }
    return true;
  });

  const currentTraits = Array.isArray(updated.traits) ? updated.traits : [];
  const filteredTraits = currentTraits.filter(t => {
    if (!t) return false;
    const tCat = typeof t === 'object' ? (t.category || t.source || '') : '';
    const tSource = typeof t === 'object' ? (t.source || '') : '';
    const tType = typeof t === 'object' ? (t.trait_type || '') : '';
    const tName = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
    const normName = normalizeTraitString(tName).toLowerCase();
    const rawName = tName.toLowerCase();

    if (tSource === 'archetype' || tCat === 'Archetype Signature' || tCat === 'Signature Trait' || tCat === 'Archetype' || tCat === 'Archetype Feature' || tType === 'Signature Trait' || tType === 'Archetype Trait') {
      return false;
    }
    if (oldSigNames.has(normName) || oldSigNames.has(rawName)) {
      return false;
    }
    return true;
  });

  updated.features = filteredFeatures;
  updated.traits = filteredTraits;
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

        const canonRankKey = `skill-${cleanId}-rank`;
        const currentRank = parseInt(updated[canonRankKey] || 0, 10);
        const nextRank = Math.min(11, Math.max(rank, currentRank + rank)); // Creation Skill Rank Cap 11 per 1.00 CHARACTER CREATION.md

        updated[`skill-${cleanId}-rank`] = nextRank;
        updated[`skill-${cleanId}-base`] = baseAttr;
        updated[`skill-${cleanId}-name`] = finalSkillName;
        if (skObj?.group) updated[`skill-${cleanId}-group`] = skObj.group;
        if (skObj?.subcategory) updated[`skill-${cleanId}-subcategory`] = skObj.subcategory;

        newArchAlloc.skills[finalSkillName] = rank;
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

  // 1. Revert previous occupation allocated skills
  if (characterData.occuAllocations?.skills) {
    Object.entries(characterData.occuAllocations.skills).forEach(([skName, rank]) => {
      updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
    });
  }

  // 2. Old Occupation Trait names
  const oldOccuTraitNames = new Set();
  if (characterData.occuAllocations?.traits && Array.isArray(characterData.occuAllocations.traits)) {
    characterData.occuAllocations.traits.forEach(t => {
      oldOccuTraitNames.add(normalizeTraitString(t).toLowerCase());
      oldOccuTraitNames.add(String(t).toLowerCase());
    });
  }
  if (characterData.occuAllocations?.features && Array.isArray(characterData.occuAllocations.features)) {
    characterData.occuAllocations.features.forEach(f => {
      oldOccuTraitNames.add(normalizeTraitString(f).toLowerCase());
      oldOccuTraitNames.add(String(f).toLowerCase());
    });
  }
  if (prevOccuObj) {
    const rawTraits = prevOccuObj.traits || prevOccuObj.trait || [];
    rawTraits.forEach(t => {
      const name = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
      if (name) {
        oldOccuTraitNames.add(normalizeTraitString(name).toLowerCase());
        oldOccuTraitNames.add(name.toLowerCase());
      }
    });
  }
  if (!newOccupationInput) {
    const prevSecOccuName = characterData['char-secondary-occu'] || characterData['char-background-occu'] || characterData['char-occu-secondary'] || '';
    if (prevSecOccuName) {
      const prevSecOccuObj = resolveCatalogItem('occupations', prevSecOccuName, dbData);
      if (prevSecOccuObj) {
        const rawSecTraits = prevSecOccuObj.traits || prevSecOccuObj.trait || [];
        rawSecTraits.forEach(t => {
          const name = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
          if (name) {
            oldOccuTraitNames.add(normalizeTraitString(name).toLowerCase());
            oldOccuTraitNames.add(name.toLowerCase());
          }
        });
      }
    }
  }

  // 3. Clean features and traits arrays
  const currentFeatures = Array.isArray(updated.features) ? updated.features : [];
  updated.features = currentFeatures.filter(f => {
    if (!f) return false;
    const fCat = typeof f === 'object' ? (f.category || f.source || '') : '';
    const fSource = typeof f === 'object' ? (f.source || '') : '';
    const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    const normName = normalizeTraitString(fName).toLowerCase();
    const rawName = fName.toLowerCase();

    if (fSource === 'occupation' || fCat === 'Occupation Trait' || fCat === 'Occupational Trait' || fCat === 'Occupation Feature' || fCat === 'Occupation') {
      return false;
    }
    if (oldOccuTraitNames.has(normName) || oldOccuTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

  const currentTraits = Array.isArray(updated.traits) ? updated.traits : [];
  updated.traits = currentTraits.filter(t => {
    if (!t) return false;
    const tCat = typeof t === 'object' ? (t.category || t.source || '') : '';
    const tSource = typeof t === 'object' ? (t.source || '') : '';
    const tName = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
    const normName = normalizeTraitString(tName).toLowerCase();
    const rawName = tName.toLowerCase();

    if (tSource === 'occupation' || tCat === 'Occupation Trait' || tCat === 'Occupational Trait' || tCat === 'Occupation Feature' || tCat === 'Occupation') {
      return false;
    }
    if (oldOccuTraitNames.has(normName) || oldOccuTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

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

  // If primary origin is removed, automatically remove any secondary origin choices
  if (!newOriginInput) {
    updated['char-secondary-origin'] = '';
    if ('char-origin-secondary' in updated) updated['char-origin-secondary'] = '';
  } else if (newOriginName && (updated['char-secondary-origin'] === newOriginName || updated['char-origin-secondary'] === newOriginName)) {
    updated['char-secondary-origin'] = '';
    if ('char-origin-secondary' in updated) updated['char-origin-secondary'] = '';
  }

  // 1. Revert previous origin allocated skills
  if (characterData.originAllocations?.skills) {
    Object.entries(characterData.originAllocations.skills).forEach(([skName, rank]) => {
      updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
    });
  }

  // 2. Old Origin Trait names
  const oldOriginTraitNames = new Set();
  if (characterData.originAllocations?.traits && Array.isArray(characterData.originAllocations.traits)) {
    characterData.originAllocations.traits.forEach(t => {
      oldOriginTraitNames.add(normalizeTraitString(t).toLowerCase());
      oldOriginTraitNames.add(String(t).toLowerCase());
    });
  }
  if (characterData.originAllocations?.features && Array.isArray(characterData.originAllocations.features)) {
    characterData.originAllocations.features.forEach(f => {
      oldOriginTraitNames.add(normalizeTraitString(f).toLowerCase());
      oldOriginTraitNames.add(String(f).toLowerCase());
    });
  }
  if (prevOriginObj) {
    const rawTraits = prevOriginObj.traits || prevOriginObj.trait || [];
    rawTraits.forEach(t => {
      const name = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
      if (name) {
        oldOriginTraitNames.add(normalizeTraitString(name).toLowerCase());
        oldOriginTraitNames.add(name.toLowerCase());
      }
    });
  }
  if (!newOriginInput) {
    const prevSecOriginName = characterData['char-secondary-origin'] || characterData['char-origin-secondary'] || '';
    if (prevSecOriginName) {
      const prevSecOriginObj = resolveCatalogItem('origins', prevSecOriginName, dbData);
      if (prevSecOriginObj) {
        const rawSecTraits = prevSecOriginObj.traits || prevSecOriginObj.trait || [];
        rawSecTraits.forEach(t => {
          const name = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
          if (name) {
            oldOriginTraitNames.add(normalizeTraitString(name).toLowerCase());
            oldOriginTraitNames.add(name.toLowerCase());
          }
        });
        const rawSecFeats = prevSecOriginObj.features || prevSecOriginObj.bonus_features || [];
        rawSecFeats.forEach(f => {
          const name = typeof f === 'object' ? (f.name || f.title || f.id) : String(f);
          if (name) {
            oldOriginTraitNames.add(normalizeTraitString(name).toLowerCase());
            oldOriginTraitNames.add(name.toLowerCase());
          }
        });
      }
    }
  }

  // 3. Clean features and traits arrays
  const currentFeatures = Array.isArray(updated.features) ? updated.features : [];
  updated.features = currentFeatures.filter(f => {
    if (!f) return false;
    const fCat = typeof f === 'object' ? (f.category || f.source || '') : '';
    const fSource = typeof f === 'object' ? (f.source || '') : '';
    const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    const normName = normalizeTraitString(fName).toLowerCase();
    const rawName = fName.toLowerCase();

    if (fSource === 'origin' || fCat === 'Origin Trait' || fCat === 'Origin Feature' || fCat === 'Origin') {
      return false;
    }
    if (oldOriginTraitNames.has(normName) || oldOriginTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

  const currentTraits = Array.isArray(updated.traits) ? updated.traits : [];
  updated.traits = currentTraits.filter(t => {
    if (!t) return false;
    const tCat = typeof t === 'object' ? (t.category || t.source || '') : '';
    const tSource = typeof t === 'object' ? (t.source || '') : '';
    const tName = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
    const normName = normalizeTraitString(tName).toLowerCase();
    const rawName = tName.toLowerCase();

    if (tSource === 'origin' || tCat === 'Origin Trait' || tCat === 'Origin Feature' || tCat === 'Origin') {
      return false;
    }
    if (oldOriginTraitNames.has(normName) || oldOriginTraitNames.has(rawName)) {
      return false;
    }
    return true;
  });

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

  // 1. Revert previous faction allocated skills
  if (characterData.factionAllocations?.skills) {
    Object.entries(characterData.factionAllocations.skills).forEach(([skName, rank]) => {
      updated = removeOrDecrementSkill(updated, skName, rank, allSkillsList);
    });
  }

  // 2. Old Faction Benefit & Hindrance names
  const oldFactionBenefits = new Set();
  const oldFactionHindrances = new Set();

  if (characterData.factionAllocations?.traits && Array.isArray(characterData.factionAllocations.traits)) {
    characterData.factionAllocations.traits.forEach(t => {
      oldFactionBenefits.add(normalizeTraitString(t).toLowerCase());
      oldFactionBenefits.add(String(t).toLowerCase());
    });
  }
  if (characterData.factionAllocations?.features && Array.isArray(characterData.factionAllocations.features)) {
    characterData.factionAllocations.features.forEach(f => {
      oldFactionBenefits.add(normalizeTraitString(f).toLowerCase());
      oldFactionBenefits.add(String(f).toLowerCase());
    });
  }

  if (prevFactionObj) {
    const rawBonus = prevFactionObj.bonus_features || prevFactionObj.bonusFeatures || prevFactionObj.benefits;
    if (Array.isArray(rawBonus)) {
      rawBonus.forEach(b => {
        const n = typeof b === 'object' ? (b.name || b.id) : String(b);
        oldFactionBenefits.add(n.toLowerCase());
        oldFactionBenefits.add(normalizeTraitString(n).toLowerCase());
      });
    }
    if (prevFactionObj.social_strengths) {
      oldFactionBenefits.add(String(prevFactionObj.social_strengths).toLowerCase());
    }

    const rawHind = prevFactionObj.hindrances || prevFactionObj.disadvantages || prevFactionObj.social_weaknesses;
    if (Array.isArray(rawHind)) {
      rawHind.forEach(h => {
        const n = typeof h === 'object' ? (h.name || h.id) : String(h);
        oldFactionHindrances.add(n.toLowerCase());
        oldFactionHindrances.add(normalizeTraitString(n).toLowerCase());
      });
    }
  }

  // 3. Clean features and traits
  const currentFeatures = Array.isArray(updated.features) ? updated.features : [];
  updated.features = currentFeatures.filter(f => {
    if (!f) return false;
    const fCat = typeof f === 'object' ? (f.category || f.source || '') : '';
    const fSource = typeof f === 'object' ? (f.source || '') : '';
    const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    const normName = normalizeTraitString(fName).toLowerCase();
    const rawName = fName.toLowerCase();

    if (fSource === 'faction' || fCat === 'Faction Feature' || fCat === 'Faction Benefit' || fCat === 'Faction Trait' || fCat === 'Faction') {
      return false;
    }
    if (oldFactionBenefits.has(normName) || oldFactionBenefits.has(rawName)) {
      return false;
    }
    return true;
  });

  const currentTraits = Array.isArray(updated.traits) ? updated.traits : [];
  updated.traits = currentTraits.filter(t => {
    if (!t) return false;
    const tCat = typeof t === 'object' ? (t.category || t.source || '') : '';
    const tSource = typeof t === 'object' ? (t.source || '') : '';
    const tName = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
    const normName = normalizeTraitString(tName).toLowerCase();
    const rawName = tName.toLowerCase();

    if (tSource === 'faction' || tCat === 'Faction Feature' || tCat === 'Faction Benefit' || tCat === 'Faction Trait' || tCat === 'Faction') {
      return false;
    }
    if (oldFactionBenefits.has(normName) || oldFactionBenefits.has(rawName)) {
      return false;
    }
    return true;
  });

  // 4. Clean disadvantages and hindrances
  const currentDisadvantages = Array.isArray(updated.disadvantages) ? updated.disadvantages : [];
  updated.disadvantages = currentDisadvantages.filter(d => {
    if (!d) return false;
    const dCat = typeof d === 'object' ? (d.category || d.source || '') : '';
    const dSource = typeof d === 'object' ? (d.source || '') : '';
    const dName = typeof d === 'object' ? (d.name || d.title || d.id || '') : String(d);
    const normName = normalizeTraitString(dName).toLowerCase();
    const rawName = dName.toLowerCase();

    if (dSource === 'faction' || dCat === 'Faction Hindrance' || dCat === 'Faction Disadvantage' || dCat === 'Faction') {
      return false;
    }
    if (oldFactionHindrances.has(normName) || oldFactionHindrances.has(rawName)) {
      return false;
    }
    return true;
  });

  const currentHindrances = Array.isArray(updated.hindrances) ? updated.hindrances : [];
  updated.hindrances = currentHindrances.filter(h => {
    if (!h) return false;
    const hCat = typeof h === 'object' ? (h.category || h.source || '') : '';
    const hSource = typeof h === 'object' ? (h.source || '') : '';
    const hName = typeof h === 'object' ? (h.name || h.title || h.id || '') : String(h);
    const normName = normalizeTraitString(hName).toLowerCase();
    const rawName = hName.toLowerCase();

    if (hSource === 'faction' || hCat === 'Faction Hindrance' || hCat === 'Faction Disadvantage' || hCat === 'Faction') {
      return false;
    }
    if (oldFactionHindrances.has(normName) || oldFactionHindrances.has(rawName)) {
      return false;
    }
    return true;
  });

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
    case 'char-secondary-occu': {
      const prevSecName = characterData['char-secondary-occu'] || characterData['char-background-occu'] || characterData['char-occu-secondary'] || '';
      let updated = { 
        ...characterData, 
        'char-secondary-occu': newValue ? String(newValue) : ''
      };
      if (!newValue) {
        if ('char-background-occu' in characterData) updated['char-background-occu'] = '';
        if ('char-occu-secondary' in characterData) updated['char-occu-secondary'] = '';
        if (prevSecName) {
          const prevSecOccuObj = resolveCatalogItem('occupations', prevSecName, dbData);
          if (prevSecOccuObj) {
            const rawSecTraits = prevSecOccuObj.traits || prevSecOccuObj.trait || [];
            const secTraitNames = new Set();
            rawSecTraits.forEach(t => {
              const name = typeof t === 'object' ? (t.name || t.title || t.id) : String(t);
              if (name) {
                secTraitNames.add(normalizeTraitString(name).toLowerCase());
                secTraitNames.add(name.toLowerCase());
              }
            });
            if (secTraitNames.size > 0) {
              if (Array.isArray(updated.features)) {
                updated.features = updated.features.filter(f => {
                  const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
                  return !secTraitNames.has(normalizeTraitString(fName).toLowerCase()) && !secTraitNames.has(fName.toLowerCase());
                });
              }
              if (Array.isArray(updated.traits)) {
                updated.traits = updated.traits.filter(t => {
                  const tName = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
                  return !secTraitNames.has(normalizeTraitString(tName).toLowerCase()) && !secTraitNames.has(tName.toLowerCase());
                });
              }
            }
          }
        }
      }
      return syncIdentitySettingLevels(updated, dbData);
    }
    case 'char-origin':
      return applyOriginTransition(characterData, newValue, dbData);
    case 'char-secondary-origin': {
      const prevSecName = characterData['char-secondary-origin'] || characterData['char-origin-secondary'] || '';
      let updated = { 
        ...characterData, 
        'char-secondary-origin': newValue ? String(newValue) : ''
      };
      if (!newValue) {
        if ('char-origin-secondary' in characterData) updated['char-origin-secondary'] = '';
        if (prevSecName) {
          const prevSecOriginObj = resolveCatalogItem('origins', prevSecName, dbData);
          if (prevSecOriginObj) {
            const rawSecTraits = prevSecOriginObj.traits || prevSecOriginObj.trait || [];
            const rawSecFeats = prevSecOriginObj.features || prevSecOriginObj.bonus_features || [];
            const secTraitNames = new Set();
            [...rawSecTraits, ...rawSecFeats].forEach(item => {
              const name = typeof item === 'object' ? (item.name || item.title || item.id) : String(item);
              if (name) {
                secTraitNames.add(normalizeTraitString(name).toLowerCase());
                secTraitNames.add(name.toLowerCase());
              }
            });
            if (secTraitNames.size > 0) {
              if (Array.isArray(updated.features)) {
                updated.features = updated.features.filter(f => {
                  const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
                  return !secTraitNames.has(normalizeTraitString(fName).toLowerCase()) && !secTraitNames.has(fName.toLowerCase());
                });
              }
              if (Array.isArray(updated.traits)) {
                updated.traits = updated.traits.filter(t => {
                  const tName = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
                  return !secTraitNames.has(normalizeTraitString(tName).toLowerCase()) && !secTraitNames.has(tName.toLowerCase());
                });
              }
            }
          }
        }
      }
      return syncIdentitySettingLevels(updated, dbData);
    }
    case 'char-faction':
      return applyFactionTransition(characterData, newValue, dbData);
    default:
      return syncIdentitySettingLevels({ ...characterData, [fieldKey]: newValue }, dbData);
  }
};
