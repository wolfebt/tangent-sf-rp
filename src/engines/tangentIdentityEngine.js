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
import {
  ALL_CANONICAL_SKILLS,
  resolveCanonicalSkillAlias,
  resolveCanonicalOrCortexSkill,
  resolveAllCortexSkillsFromSpec,
  BANNED_SKILL_CATEGORY_TOKENS
} from '../data/skillsData.js';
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

  const canonSkill = resolveCanonicalOrCortexSkill(rawStr, canonicalSkillsList) || canonicalSkillsList.find(s => {
    const n = (s.name || '').toLowerCase();
    const idWithoutPrefix = (s.id || '').replace(/^[a-z]+-/, '');
    return (aliasResolvedId && s.id === aliasResolvedId) ||
           n === sNameLower || s.id === cleanId || idWithoutPrefix === cleanId ||
           n === innerNameLower || s.id === innerCleanId || idWithoutPrefix === innerCleanId;
  });

  const canonicalId = (canonSkill?.id || innerCleanId || cleanId).replace(/^skill[-_]/i, '');
  const shortId = canonicalId.replace(/^[a-z]+-/, '');
  const legacyId = cleanId.replace(/^skill[-_]/i, '');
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
    canonSkill?.v6_id ? String(canonSkill.v6_id).toLowerCase() : '',
    shortId ? `skill_${shortId.replace(/-/g, '_')}` : '',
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

export const SKILL_SOURCE_SLOTS = ['archetype', 'species', 'origin', 'faction', 'occupation', 'general', 'manual'];

export const POOL_KEY_TO_SKILL_SOURCE = {
  archetypeAllocations: 'archetype',
  speciesAllocations: 'species',
  originAllocations: 'origin',
  factionAllocations: 'faction',
  occuAllocations: 'occupation',
  generalAllocations: 'general'
};

const SKILL_POOL_SLOTS = ['archetype', 'species', 'origin', 'faction', 'occupation', 'general'];

const deleteSkillFlatRankFamily = (obj, cid) => {
  if (!cid) return;
  delete obj[`skill-${cid}-rank`];
  delete obj[`skill-${cid}-name`];
  delete obj[`skill-${cid}-base`];
  delete obj[`skill-${cid}-group`];
  delete obj[`skill-${cid}-subcategory`];
  delete obj[`skill-${cid}-description`];
  delete obj[`skill-${cid}-desc`];
};

const zeroSkillSourceSlot = (sources, slot) => {
  if (!sources || !slot) return;
  Object.keys(sources).forEach((skillId) => {
    if (sources[skillId] && typeof sources[skillId] === 'object') {
      delete sources[skillId][slot];
    }
  });
};

const normalizePoolSkillsObject = (rawSkillsObj, canonicalSkillsList = ALL_CANONICAL_SKILLS, allowCustom = false) => {
  if (!rawSkillsObj || typeof rawSkillsObj !== 'object') return {};
  const cleaned = {};
  Object.entries(rawSkillsObj).forEach(([rawKey, rawVal]) => {
    const rank = parseInt(rawVal, 10) || 0;
    if (rank <= 0) return;
    const rawTrim = String(rawKey || '').trim();
    if (!rawTrim || BANNED_SKILL_CATEGORY_TOKENS.has(rawTrim.toLowerCase())) return;
    const resolved = resolveCanonicalOrCortexSkill(rawTrim, canonicalSkillsList, { allowOrSplit: true });
    if (resolved) {
      const targetName = resolved.name || rawTrim;
      cleaned[targetName] = (cleaned[targetName] || 0) + rank;
    } else if (allowCustom) {
      const rawSlug = rawTrim.toLowerCase().replace(/^skill[-_]/i, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
      if (rawSlug && !BANNED_SKILL_CATEGORY_TOKENS.has(rawSlug)) {
        cleaned[rawTrim] = (cleaned[rawTrim] || 0) + rank;
      }
    }
  });
  return cleaned;
};

/**
 * Builds an authoritative per-source skill rank breakdown (`{ [canonicalSkillId]: { archetype, species, origin, faction, occupation, general, manual } }`)
 * from the active pool allocations, pre-existing `skillSources`, and any flat/array skill ranks on characterData.
 */
export const hydrateSkillSources = (characterData, canonicalSkillsList = ALL_CANONICAL_SKILLS) => {
  const sources = {};
  const matchInfoById = new Map();

  const ensureEntry = (rawSkillKey) => {
    const info = resolveSkillMatchInfo(rawSkillKey, canonicalSkillsList);
    const id = info.canonicalId;
    if (!id || BANNED_SKILL_CATEGORY_TOKENS.has(id.toLowerCase())) return null;
    if (!sources[id]) sources[id] = {};
    if (!matchInfoById.has(id)) matchInfoById.set(id, info);
    return { id, entry: sources[id], info };
  };

  const rawStoredSources = (characterData?.skillSources && typeof characterData.skillSources === 'object')
    ? characterData.skillSources
    : null;
  const storedCanonicalKeys = new Set();

  if (rawStoredSources) {
    Object.entries(rawStoredSources).forEach(([rawId, slotMap]) => {
      if (!slotMap || typeof slotMap !== 'object') return;
      const ensured = ensureEntry(rawId);
      if (!ensured) return;
      storedCanonicalKeys.add(ensured.id);
      const manualVal = parseInt(slotMap.manual, 10) || 0;
      if (manualVal !== 0) {
        ensured.entry.manual = (ensured.entry.manual || 0) + manualVal;
      }
    });
  }

  // Always derive the 6 pool slots authoritatively from `*Allocations.skills`
  Object.entries(POOL_KEY_TO_SKILL_SOURCE).forEach(([poolKey, slot]) => {
    const poolSkills = characterData?.[poolKey]?.skills;
    if (!poolSkills || typeof poolSkills !== 'object') return;
    Object.entries(poolSkills).forEach(([skName, rawRank]) => {
      const rank = parseInt(rawRank, 10) || 0;
      if (rank <= 0) return;
      const ensured = ensureEntry(skName);
      if (!ensured) return;
      ensured.entry[slot] = (ensured.entry[slot] || 0) + rank;
    });
  });

  // Map every alias/slug/v6_id candidate of tracked skills back to the canonical tracked ID
  const candidateToTrackedId = new Map();
  matchInfoById.forEach((info, trackedId) => {
    candidateToTrackedId.set(trackedId, trackedId);
    info.idCandidates.forEach((cid) => {
      if (!candidateToTrackedId.has(cid)) {
        candidateToTrackedId.set(cid, trackedId);
      }
    });
  });

  // Collect max observed rank per canonical skill from flat `skill-*-rank` keys and `characterData.skills[]`
  const maxObservedById = new Map();
  if (characterData && typeof characterData === 'object') {
    Object.entries(characterData).forEach(([k, v]) => {
      if (k.startsWith('skill-') && k.endsWith('-rank')) {
        const rawId = k.slice(6, -5);
        const val = parseInt(v, 10) || 0;
        if (val <= 0) return;
        const storedName = characterData[`skill-${rawId}-name`];
        const info = resolveSkillMatchInfo(storedName || rawId, canonicalSkillsList);
        const id = info.canonicalId;
        if (!id || BANNED_SKILL_CATEGORY_TOKENS.has(id.toLowerCase())) return;
        const trackedId =
          candidateToTrackedId.get(id) ||
          [...info.idCandidates].map(c => candidateToTrackedId.get(c)).find(Boolean) ||
          id;
        if (!matchInfoById.has(trackedId)) matchInfoById.set(trackedId, info);
        if (val > (maxObservedById.get(trackedId) || 0)) {
          maxObservedById.set(trackedId, val);
        }
      }
    });
    if (Array.isArray(characterData.skills)) {
      characterData.skills.forEach((entry) => {
        if (!entry) return;
        const rawRef = typeof entry === 'object' ? (entry.id || entry.name || entry.title) : String(entry);
        const val = typeof entry === 'object' ? (parseInt(entry.rank ?? entry.value ?? 0, 10) || 0) : 1;
        if (!rawRef || val <= 0) return;
        const info = resolveSkillMatchInfo(rawRef, canonicalSkillsList);
        const id = info.canonicalId;
        if (!id || BANNED_SKILL_CATEGORY_TOKENS.has(id.toLowerCase())) return;
        const trackedId =
          candidateToTrackedId.get(id) ||
          [...info.idCandidates].map(c => candidateToTrackedId.get(c)).find(Boolean) ||
          id;
        if (!matchInfoById.has(trackedId)) matchInfoById.set(trackedId, info);
        if (val > (maxObservedById.get(trackedId) || 0)) {
          maxObservedById.set(trackedId, val);
        }
      });
    }
  }

  // Deduplicate legacy Guided Creator overlap where `archetypeAllocations.skills` was also mirrored in `generalAllocations.skills`
  if (!rawStoredSources) {
    Object.entries(sources).forEach(([id, entry]) => {
      if ((entry.archetype || 0) > 0 && (entry.general || 0) > 0) {
        const observed = maxObservedById.get(id) || 0;
        const poolTotal = SKILL_POOL_SLOTS.reduce((sum, s) => sum + (entry[s] || 0), 0);
        if (observed > 0 && observed < poolTotal) {
          const reducedGeneral = Math.max(0, entry.general - entry.archetype);
          if (reducedGeneral > 0) entry.general = reducedGeneral;
          else delete entry.general;
        }
      }
    });
  }

  // Preserve any untracked/manual rank delta (e.g. legacy characters or direct skill edits)
  maxObservedById.forEach((observedRank, id) => {
    const entry = sources[id] || (sources[id] = {});
    const poolSum = SKILL_POOL_SLOTS.reduce((sum, s) => sum + (entry[s] || 0), 0);
    if (!rawStoredSources || !storedCanonicalKeys.has(id)) {
      const diff = observedRank - poolSum;
      if (diff > 0) {
        entry.manual = diff;
      }
    }
  });

  return sources;
};

/**
 * Deterministically reconciles flat `skill-*` keys, `characterData.skills[]`, `*Allocations.skills`,
 * and `characterData.skillSources` so total ranks always equal the exact sum of active sources
 * and skills whose total drops to 0 are cleanly removed from every storage representation.
 */
export const reconcileCharacterSkillRanks = (
  characterData,
  canonicalSkillsList = ALL_CANONICAL_SKILLS,
  { explicitSources = null } = {}
) => {
  if (!characterData || typeof characterData !== 'object') return characterData;
  const sources = explicitSources
    ? JSON.parse(JSON.stringify(explicitSources))
    : hydrateSkillSources(characterData, canonicalSkillsList);

  const updated = { ...characterData };

  // Normalize pool skill maps so wrapped/aliased keys unify under canonical Cortex skill names
  ['archetypeAllocations', 'speciesAllocations', 'originAllocations', 'factionAllocations', 'occuAllocations'].forEach((poolKey) => {
    if (updated[poolKey] && typeof updated[poolKey] === 'object') {
      updated[poolKey] = {
        ...updated[poolKey],
        skills: normalizePoolSkillsObject(updated[poolKey].skills, canonicalSkillsList, false)
      };
    }
  });
  if (updated.generalAllocations && typeof updated.generalAllocations === 'object') {
    updated.generalAllocations = {
      ...updated.generalAllocations,
      skills: normalizePoolSkillsObject(updated.generalAllocations.skills, canonicalSkillsList, true)
    };
  }

  // Collect all skill IDs referenced anywhere on characterData or in sources
  const allSkillRefs = new Map(); // canonicalId -> matchInfo
  const registerRef = (rawRef) => {
    if (!rawRef) return;
    const info = resolveSkillMatchInfo(rawRef, canonicalSkillsList);
    if (info.canonicalId && !BANNED_SKILL_CATEGORY_TOKENS.has(info.canonicalId.toLowerCase())) {
      if (!allSkillRefs.has(info.canonicalId)) {
        allSkillRefs.set(info.canonicalId, info);
      }
    }
  };

  Object.keys(sources).forEach(registerRef);
  Object.keys(updated).forEach((k) => {
    if (k.startsWith('skill-') && k.endsWith('-rank')) {
      const rawId = k.slice(6, -5);
      const storedName = updated[`skill-${rawId}-name`];
      registerRef(storedName || rawId);
    }
  });
  if (Array.isArray(updated.skills)) {
    updated.skills.forEach((entry) => {
      if (!entry) return;
      const ref = typeof entry === 'object' ? (entry.id || entry.name || entry.title) : String(entry);
      registerRef(ref);
    });
  }

  // Delete all existing `skill-*-rank` / metadata keys for tracked refs before re-emitting canonical ones cleanly
  const preserveMetaById = new Map();
  allSkillRefs.forEach((info, canonicalId) => {
    const preserved = {};
    for (const cid of info.idCandidates) {
      if (!preserved.name && updated[`skill-${cid}-name`] && !BANNED_SKILL_CATEGORY_TOKENS.has(String(updated[`skill-${cid}-name`]).toLowerCase().trim())) {
        preserved.name = updated[`skill-${cid}-name`];
      }
      if (!preserved.base && updated[`skill-${cid}-base`]) preserved.base = updated[`skill-${cid}-base`];
      if (!preserved.group && updated[`skill-${cid}-group`]) preserved.group = updated[`skill-${cid}-group`];
      if (!preserved.subcategory && updated[`skill-${cid}-subcategory`]) preserved.subcategory = updated[`skill-${cid}-subcategory`];
      if (!preserved.description && (updated[`skill-${cid}-description`] || updated[`skill-${cid}-desc`])) {
        preserved.description = updated[`skill-${cid}-description`] || updated[`skill-${cid}-desc`];
      }
      deleteSkillFlatRankFamily(updated, cid);
    }
    deleteSkillFlatRankFamily(updated, canonicalId);
    preserveMetaById.set(canonicalId, preserved);
  });

  const cleanSkillSources = {};
  const existingSkillsOrder = [];
  const existingSkillEntriesById = new Map();
  const hasSkillsArray = Array.isArray(updated.skills);
  if (hasSkillsArray) {
    updated.skills.forEach((entry) => {
      if (!entry) return;
      for (const [cid, info] of allSkillRefs.entries()) {
        if (doesSkillEntryMatch(entry, info)) {
          if (!existingSkillEntriesById.has(cid)) {
            existingSkillEntriesById.set(cid, entry);
            existingSkillsOrder.push(cid);
          }
          break;
        }
      }
    });
  }

  const nextSkillsById = new Map();

  allSkillRefs.forEach((info, canonicalId) => {
    const rawEntry = sources[canonicalId] || {};
    const entry = {};
    let pillarSum = 0;

    SKILL_POOL_SLOTS.forEach((slot) => {
      const val = parseInt(rawEntry[slot], 10) || 0;
      if (val > 0) {
        entry[slot] = val;
        pillarSum += val;
      }
    });

    let manualVal = parseInt(rawEntry.manual, 10) || 0;
    if (pillarSum === 0 && manualVal < 0) {
      manualVal = 0;
    }
    if (manualVal !== 0) {
      entry.manual = manualVal;
    }

    const totalRank = Math.min(30, Math.max(0, pillarSum + manualVal));
    if (totalRank > 0) {
      const canon = info.canonSkill;
      const preserved = preserveMetaById.get(canonicalId) || {};
      const finalName = canon?.name || preserved.name || info.rawStr;
      const finalBase = canon?.baseAttr || preserved.base || 'attr-intellect';
      const finalGroup = canon?.group || preserved.group;
      const finalSub = canon?.subcategory || preserved.subcategory;

      updated[`skill-${canonicalId}-rank`] = totalRank;
      updated[`skill-${canonicalId}-name`] = finalName;
      if (finalBase) updated[`skill-${canonicalId}-base`] = finalBase;
      if (finalGroup) updated[`skill-${canonicalId}-group`] = finalGroup;
      if (finalSub) updated[`skill-${canonicalId}-subcategory`] = finalSub;
      if (preserved.description) updated[`skill-${canonicalId}-description`] = preserved.description;

      if (Object.keys(entry).length > 0) {
        cleanSkillSources[canonicalId] = entry;
      }

      if (hasSkillsArray) {
        const existingEntry = existingSkillEntriesById.get(canonicalId);
        if (existingEntry && typeof existingEntry === 'object') {
          const prevEntryRank = parseInt(existingEntry.rank ?? existingEntry.value ?? 0, 10) || 0;
          nextSkillsById.set(
            canonicalId,
            prevEntryRank === totalRank ? existingEntry : { ...existingEntry, rank: totalRank }
          );
        } else {
          nextSkillsById.set(canonicalId, {
            id: canon?.id || canonicalId,
            name: finalName,
            rank: totalRank,
            base: finalBase,
            ...(finalGroup ? { group: finalGroup } : {}),
            ...(finalSub ? { subcategory: finalSub } : {})
          });
        }
      }
    }
  });

  if (hasSkillsArray) {
    const orderedIds = [
      ...existingSkillsOrder.filter(cid => nextSkillsById.has(cid)),
      ...Array.from(nextSkillsById.keys()).filter(cid => !existingSkillsOrder.includes(cid))
    ];
    updated.skills = orderedIds.map(cid => nextSkillsById.get(cid));
  }
  updated.skillSources = cleanSkillSources;
  return updated;
};

/**
 * Updates a manual skill rank while preserving all tracked pillar pool contributions in `skillSources`.
 */
export const updateManualSkillRank = (
  characterData,
  skillIdOrName,
  newRank,
  canonicalSkillsList = ALL_CANONICAL_SKILLS
) => {
  if (!characterData || typeof characterData !== 'object' || !skillIdOrName) return characterData;
  const clampedTarget = Math.min(30, Math.max(0, parseInt(newRank, 10) || 0));
  const sources = hydrateSkillSources(characterData, canonicalSkillsList);
  const info = resolveSkillMatchInfo(skillIdOrName, canonicalSkillsList);
  const canonicalId = info.canonicalId;
  if (!canonicalId || BANNED_SKILL_CATEGORY_TOKENS.has(canonicalId.toLowerCase())) {
    return characterData;
  }

  const entry = sources[canonicalId] || (sources[canonicalId] = {});
  const pillarSum = SKILL_POOL_SLOTS.reduce((sum, s) => sum + (parseInt(entry[s], 10) || 0), 0);
  const manualDelta = clampedTarget - pillarSum;
  if (manualDelta !== 0) {
    entry.manual = manualDelta;
  } else {
    delete entry.manual;
  }

  return reconcileCharacterSkillRanks(characterData, canonicalSkillsList, { explicitSources: sources });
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
      deleteSkillFlatRankFamily(updated, cid);
    }
  }

  if (updated.skillSources && typeof updated.skillSources === 'object' && updated.skillSources[canonicalId]) {
    const nextSources = { ...updated.skillSources };
    const slotMap = { ...(nextSources[canonicalId] || {}) };
    if (newRank === 0) {
      delete nextSources[canonicalId];
    } else if ((slotMap.manual || 0) > 0) {
      const nextManual = slotMap.manual - deduct;
      if (nextManual !== 0) slotMap.manual = nextManual;
      else delete slotMap.manual;
      nextSources[canonicalId] = slotMap;
    }
    updated.skillSources = nextSources;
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

const GENERIC_PAREN_QUALIFIERS = new Set([
  'base',
  'standard',
  'template',
  'synthetic',
  'synthetics',
  'gen-e',
  'human',
  'humans',
  'aeld',
  'asi',
  'auluran',
  'kitin'
]);

const stripCatalogParens = (str) =>
  String(str || '')
    .toLowerCase()
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const extractCatalogParenAliases = (str) => {
  const aliases = [];
  const matches = String(str || '').matchAll(/\(([^)]+)\)/g);
  for (const m of matches) {
    const inner = String(m[1] || '');
    inner.split('/').forEach((part) => {
      const clean = part.trim().toLowerCase().replace(/\s+/g, ' ');
      if (clean && clean.length > 2 && !GENERIC_PAREN_QUALIFIERS.has(clean)) {
        aliases.push(clean);
      }
    });
  }
  return aliases;
};

const getCatalogListForKey = (colKey, dbData = {}) => {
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

/**
 * Strictly finds a canonical catalog entry from the active database cache or default catalog.
 * Returns null if no canonical match exists (avoiding loose arbitrary substring collisions).
 */
export const findCanonicalCatalogItem = (colKey, itemInput, dbData = {}) => {
  if (!itemInput) return null;
  const list = getCatalogListForKey(colKey, dbData);

  if (typeof itemInput === 'object' && itemInput !== null) {
    const objId = String(itemInput.id || '').trim().toLowerCase();
    const objV5Id = String(itemInput.v5_id || '').trim().toLowerCase();
    const objV6Id = String(itemInput.v6_id || '').trim().toLowerCase();
    const objName = String(itemInput.name || '').trim().toLowerCase();
    const objTitle = String(itemInput.title || '').trim().toLowerCase();
    const objV6Name = String(itemInput.v6_name || '').trim().toLowerCase();

    if (objId || objV5Id || objV6Id || objName || objTitle || objV6Name) {
      const liveMatch = list.find((item) => {
        if (!item) return false;
        const itemId = String(item.id || '').trim().toLowerCase();
        const itemV5Id = String(item.v5_id || '').trim().toLowerCase();
        const itemV6Id = String(item.v6_id || '').trim().toLowerCase();
        const itemName = String(item.name || '').trim().toLowerCase();
        const itemTitle = String(item.title || '').trim().toLowerCase();
        const itemV6Name = String(item.v6_name || '').trim().toLowerCase();

        return (
          (objId && (itemId === objId || itemV5Id === objId || itemV6Id === objId)) ||
          (objV5Id && (itemId === objV5Id || itemV5Id === objV5Id)) ||
          (objV6Id && (itemId === objV6Id || itemV6Id === objV6Id)) ||
          (objName && (itemName === objName || itemTitle === objName || itemV6Name === objName)) ||
          (objTitle && (itemName === objTitle || itemTitle === objTitle || itemV6Name === objTitle)) ||
          (objV6Name && (itemName === objV6Name || itemTitle === objV6Name || itemV6Name === objV6Name))
        );
      });
      if (liveMatch) return liveMatch;
    }

    return (itemInput.name || itemInput.title || itemInput.id) ? itemInput : null;
  }

  const queryStr = String(itemInput).trim().toLowerCase().replace(/\s+/g, ' ');
  if (!queryStr) return null;

  const isFactionCol = colKey === 'factions' || colKey === 'faction';

  // Pass 1: Exact match by name, title, v6_name, id, v5_id, v6_id, prefix-stripped id, or alias
  const exactMatch = list.find((item) => {
    if (!item) return false;
    const name = String(item.name || '').trim().toLowerCase();
    const title = String(item.title || '').trim().toLowerCase();
    const v6Name = String(item.v6_name || '').trim().toLowerCase();
    const id = String(item.id || '').trim().toLowerCase();
    const v5Id = String(item.v5_id || '').trim().toLowerCase();
    const v6Id = String(item.v6_id || '').trim().toLowerCase();
    const strippedId = id.replace(/^(?:species|faction|origin|occupation|archetype|template)[-_]/i, '');
    const aliases = Array.isArray(item.aliases) ? item.aliases.map(a => String(a || '').trim().toLowerCase()) : [];

    return (
      name === queryStr ||
      title === queryStr ||
      v6Name === queryStr ||
      id === queryStr ||
      v5Id === queryStr ||
      v6Id === queryStr ||
      strippedId === queryStr ||
      aliases.includes(queryStr) ||
      (queryStr.includes('celestine') && (id.includes('alterian') || name.includes('alterian'))) ||
      (queryStr.includes('nocturne') && (id.includes('kovian') || name.includes('kovian')))
    );
  });
  if (exactMatch) return exactMatch;

  // Pass 2: Structured parenthetical & faction template match (no arbitrary substring inclusions)
  const pickBestBaseMatch = (candidates) => {
    if (candidates.length === 0) return null;
    if (candidates.length === 1) return candidates[0];
    const baseHit = candidates.find(c => String(c.name || '').toLowerCase().includes('(base)'));
    if (baseHit) return baseHit;
    return [...candidates].sort((a, b) => String(a.name || '').length - String(b.name || '').length)[0];
  };

  const baseMatches = list.filter((item) => {
    if (!item) return false;
    return (
      stripCatalogParens(item.name) === queryStr ||
      stripCatalogParens(item.title) === queryStr ||
      stripCatalogParens(item.v6_name) === queryStr
    );
  });
  const bestBase = pickBestBaseMatch(baseMatches);
  if (bestBase) return bestBase;

  const parenAliasMatch = list.find((item) => {
    if (!item) return false;
    const parenAliases = [
      ...extractCatalogParenAliases(item.name),
      ...extractCatalogParenAliases(item.v6_name)
    ];
    return parenAliases.includes(queryStr);
  });
  if (parenAliasMatch) return parenAliasMatch;

  if (isFactionCol) {
    const templateTarget = `${queryStr} faction template`;
    const templateMatch = list.find((item) => String(item?.name || '').trim().toLowerCase() === templateTarget);
    if (templateMatch) return templateMatch;
  }

  if (queryStr.includes('(')) {
    const queryBase = stripCatalogParens(queryStr);
    if (queryBase) {
      const queryBaseMatch = list.find((item) => {
        if (!item) return false;
        const name = String(item.name || '').trim().toLowerCase();
        const title = String(item.title || '').trim().toLowerCase();
        const v6Name = String(item.v6_name || '').trim().toLowerCase();
        return name === queryBase || title === queryBase || v6Name === queryBase;
      });
      if (queryBaseMatch) return queryBaseMatch;
    }
  }

  // Pass 3: Cross-seed canonical bridge when live dbData renamed an entry whose canonical seed matches the query
  const defaultList = getCatalogListForKey(colKey, {});
  if (list !== defaultList && defaultList.length > 0) {
    const seedMatch = findCanonicalCatalogItem(colKey, itemInput, {});
    if (seedMatch?.id) {
      const seedIds = new Set(
        [seedMatch.id, seedMatch.v6_id, seedMatch.v5_id]
          .filter(Boolean)
          .map(v => String(v).trim().toLowerCase())
      );
      const bridged = list.find((item) =>
        [item?.id, item?.v6_id, item?.v5_id]
          .filter(Boolean)
          .some(v => seedIds.has(String(v).trim().toLowerCase()))
      );
      if (bridged) return bridged;
    }
  }

  return null;
};

/**
 * Resolves an item from either the active database cache or the canonical default catalog.
 */
export const resolveCatalogItem = (colKey, itemInput, dbData = {}, options = {}) => {
  if (!itemInput) return null;
  const found = findCanonicalCatalogItem(colKey, itemInput, dbData);
  if (found) return found;
  if (options?.strict) return null;
  return typeof itemInput === 'object' ? itemInput : { name: String(itemInput) };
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
    const itemObj = findCanonicalCatalogItem(type, rawVal, dbData);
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
  const prevSpeciesObj = findCanonicalCatalogItem('species', currentSpeciesName, dbData);
  const newSpeciesObj = newSpeciesInput ? findCanonicalCatalogItem('species', newSpeciesInput, dbData) : null;
  const newSpeciesName = newSpeciesObj
    ? (newSpeciesObj.name || newSpeciesObj.title || String(newSpeciesInput))
    : (newSpeciesInput ? String(newSpeciesInput).trim() : '');

  if (currentSpeciesName && newSpeciesName && currentSpeciesName.trim().toLowerCase() === newSpeciesName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-species': newSpeciesName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const sources = hydrateSkillSources(updated, allSkillsList);

  // 1. Species inherent attribute modifiers are evaluated dynamically as modifiers in FolioStatsContext
  // and must NOT be baked into purchased base attributes (updated['attr-*']).

  // 2. Revert previous speciesAllocations (attributes & skills via per-source ledger)
  if (characterData.speciesAllocations) {
    const prevAlloc = characterData.speciesAllocations;
    if (prevAlloc.attributes) {
      Object.entries(prevAlloc.attributes).forEach(([attrKey, pts]) => {
        updated = removeOrDecrementAttribute(updated, attrKey, pts);
      });
    }
  }
  zeroSkillSourceSlot(sources, 'species');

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
        const canonSkill = resolveCanonicalOrCortexSkill(sName, allSkillsList);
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
          const canonSkill = resolveCanonicalOrCortexSkill(sName, allSkillsList);
          const canonicalId = canonSkill?.id || sName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const canonKey = `skill-${canonicalId}-mod`;
          updated[canonKey] = (parseInt(updated[canonKey] || 0, 10)) + sBonus;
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

  updated = reconcileCharacterSkillRanks(updated, allSkillsList, { explicitSources: sources });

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
  const prevArchetypeObj = findCanonicalCatalogItem('archetypes', currentArchetypeName, dbData);
  const newArchetypeObj = newArchetypeInput ? findCanonicalCatalogItem('archetypes', newArchetypeInput, dbData) : null;
  const newArchetypeName = newArchetypeObj
    ? (newArchetypeObj.name || newArchetypeObj.title || String(newArchetypeInput))
    : (newArchetypeInput ? String(newArchetypeInput).trim() : '');

  if (currentArchetypeName && newArchetypeName && currentArchetypeName.trim().toLowerCase() === newArchetypeName.trim().toLowerCase() && !options.applyPreBuild) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-archetype': newArchetypeName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const sources = hydrateSkillSources(updated, allSkillsList);

  // 1. Revert previous Archetype skills via per-source ledger (with fallback for legacy untagged characters)
  const prevArchAlloc = characterData.archetypeAllocations;
  const hasAllocSkills = prevArchAlloc?.skills && Object.keys(prevArchAlloc.skills).length > 0;
  zeroSkillSourceSlot(sources, 'archetype');
  if (!hasAllocSkills && prevArchetypeObj && Array.isArray(prevArchetypeObj.essential_skills)) {
    prevArchetypeObj.essential_skills.forEach((skNameRaw, idx) => {
      const defaultRank = idx < 4 ? 6 : 3;
      const resolved = resolveCanonicalOrCortexSkill(skNameRaw, allSkillsList, { allowOrSplit: true }) ||
        resolveAllCortexSkillsFromSpec(skNameRaw, allSkillsList)[0];
      const targetId = resolved?.id || resolveSkillMatchInfo(skNameRaw, allSkillsList).canonicalId;
      const entry = targetId ? sources[targetId] : null;
      if (!entry) return;
      let rem = defaultRank;
      if ((entry.manual || 0) > 0) {
        const ded = Math.min(entry.manual, rem);
        entry.manual -= ded;
        if (entry.manual <= 0) delete entry.manual;
        rem -= ded;
      }
      if (rem > 0 && (entry.general || 0) > 0) {
        const ded = Math.min(entry.general, rem);
        entry.general -= ded;
        if (entry.general <= 0) delete entry.general;
      }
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
        const targetInfo = resolveSkillMatchInfo(skName, allSkillsList);
        const matchKey = Object.keys(nextGenSkills).find(k => {
          if (k.toLowerCase() === skName.toLowerCase()) return true;
          const kInfo = resolveSkillMatchInfo(k, allSkillsList);
          return kInfo.canonicalId === targetInfo.canonicalId;
        });
        if (matchKey) {
          const nextRank = (parseInt(nextGenSkills[matchKey], 10) || 0) - deduct;
          if (nextRank > 0) nextGenSkills[matchKey] = nextRank;
          else delete nextGenSkills[matchKey];
          if (sources[targetInfo.canonicalId]?.general) {
            const nextSrcGen = Math.max(0, sources[targetInfo.canonicalId].general - deduct);
            if (nextSrcGen > 0) sources[targetInfo.canonicalId].general = nextSrcGen;
            else delete sources[targetInfo.canonicalId].general;
          }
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

      // Essential Skills (strictly resolved to Cortex skills & tracked in both archetypeAllocations and skillSources)
      const essentialSkills = Array.isArray(newArchetypeObj.essential_skills) ? newArchetypeObj.essential_skills : [];
      essentialSkills.forEach((skNameRaw, idx) => {
        const rawStr = String(skNameRaw).trim();
        const skObj = resolveCanonicalOrCortexSkill(rawStr, allSkillsList, { allowOrSplit: true }) ||
          resolveAllCortexSkillsFromSpec(rawStr, allSkillsList)[0] ||
          null;
        if (!skObj) return;

        const finalSkillName = skObj.name || rawStr;
        const cleanId = String(skObj.id).replace(/^skill[-_]/i, '');
        if (!cleanId || BANNED_SKILL_CATEGORY_TOKENS.has(cleanId.toLowerCase())) return;
        const rank = idx < 4 ? 6 : 3;

        const existingEntry = sources[cleanId] || {};
        const currentRank = SKILL_SOURCE_SLOTS.reduce((sum, s) => sum + (parseInt(existingEntry[s], 10) || 0), 0);
        const nextRank = Math.min(11, Math.max(rank, currentRank + rank)); // Creation Skill Rank Cap 11 per 1.00 CHARACTER CREATION.md
        const addedRank = Math.max(0, nextRank - currentRank);

        if (addedRank > 0) {
          newArchAlloc.skills[finalSkillName] = (newArchAlloc.skills[finalSkillName] || 0) + addedRank;
          sources[cleanId] = {
            ...existingEntry,
            archetype: (existingEntry.archetype || 0) + addedRank
          };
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

  updated = reconcileCharacterSkillRanks(updated, allSkillsList, { explicitSources: sources });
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
      const expanded = resolveAllCortexSkillsFromSpec(rawName, canonicalSkillsList);
      expanded.forEach(canonSkill => {
        if (!canonSkill) return;
        const canonInfo = resolveSkillMatchInfo(canonSkill.id || canonSkill.name, canonicalSkillsList);
        if (canonInfo.canonicalId) ids.add(canonInfo.canonicalId);
        canonInfo.idCandidates.forEach(cid => ids.add(cid));
        if (canonSkill.id) ids.add(String(canonSkill.id).toLowerCase());
        if (canonSkill.name) ids.add(String(canonSkill.name).toLowerCase());
      });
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
  const primaryObj = primaryName ? findCanonicalCatalogItem(catalogKey, primaryName, dbData) : null;
  const prevSecObj = findCanonicalCatalogItem(catalogKey, prevSecName, dbData);
  const newSecObj = nextSecStr ? findCanonicalCatalogItem(catalogKey, nextSecStr, dbData) : null;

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
      const sources = hydrateSkillSources(characterData, allSkillsList);
      const sourceSlot = POOL_KEY_TO_SKILL_SOURCE[allocKey];
      const nextPoolSkills = { ...nextUpdated[allocKey].skills };
      let removedAnySkill = false;
      Object.entries(nextUpdated[allocKey].skills).forEach(([skName, rank]) => {
        if (doesKeyMatchSkillSet(skName, oldSecOnlySkillIds, allSkillsList)) {
          const info = resolveSkillMatchInfo(skName, allSkillsList);
          const canonicalId = info.canonSkill?.id || info.canonicalId;
          if (canonicalId && sourceSlot && sources[canonicalId]) {
            const currentSlotRank = parseInt(sources[canonicalId][sourceSlot], 10) || 0;
            const remainingSlotRank = Math.max(0, currentSlotRank - (parseInt(rank, 10) || 0));
            if (remainingSlotRank > 0) {
              sources[canonicalId][sourceSlot] = remainingSlotRank;
            } else {
              delete sources[canonicalId][sourceSlot];
              if (Object.keys(sources[canonicalId]).length === 0) {
                delete sources[canonicalId];
              }
            }
          }
          delete nextPoolSkills[skName];
          removedAnySkill = true;
        }
      });
      nextUpdated[allocKey] = {
        ...(nextUpdated[allocKey] || {}),
        skills: nextPoolSkills
      };
      if (removedAnySkill) {
        nextUpdated = reconcileCharacterSkillRanks(nextUpdated, allSkillsList, { explicitSources: sources });
      }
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
  const prevOccuObj = findCanonicalCatalogItem('occupations', currentOccuName, dbData);
  const newOccuObj = newOccupationInput ? findCanonicalCatalogItem('occupations', newOccupationInput, dbData) : null;
  const newOccuName = newOccuObj
    ? (newOccuObj.name || newOccuObj.title || String(newOccupationInput))
    : (newOccupationInput ? String(newOccupationInput).trim() : '');

  if (currentOccuName && newOccuName && currentOccuName.trim().toLowerCase() === newOccuName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-occu': newOccuName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const sources = hydrateSkillSources(characterData, allSkillsList);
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

  // 1. Revert previous occupation allocated attributes & zero occupation skill source slot
  if (characterData.occuAllocations?.attributes) {
    Object.entries(characterData.occuAllocations.attributes).forEach(([attrKey, pts]) => {
      updated = removeOrDecrementAttribute(updated, attrKey, pts);
    });
  }
  zeroSkillSourceSlot(sources, 'occupation');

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
    const prevSecOccuObj = findCanonicalCatalogItem('occupations', prevSecOccuName, dbData);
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

  updated = reconcileCharacterSkillRanks(updated, allSkillsList, { explicitSources: sources });
  updated = syncIdentitySettingLevels(updated, dbData);

  return updated;
};

/**
 * Applies an Origin transition to character data.
 * Cleans up old homeworld traits, resets origin allocations, and updates origin data.
 */
export const applyOriginTransition = (characterData, newOriginInput, dbData = {}) => {
  const currentOriginName = characterData['char-origin'] || '';
  const prevOriginObj = findCanonicalCatalogItem('origins', currentOriginName, dbData);
  const newOriginObj = newOriginInput ? findCanonicalCatalogItem('origins', newOriginInput, dbData) : null;
  const newOriginName = newOriginObj
    ? (newOriginObj.name || newOriginObj.title || String(newOriginInput))
    : (newOriginInput ? String(newOriginInput).trim() : '');

  if (currentOriginName && newOriginName && currentOriginName.trim().toLowerCase() === newOriginName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-origin': newOriginName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const sources = hydrateSkillSources(characterData, allSkillsList);
  const prevSecOriginName = characterData['char-secondary-origin'] || characterData['char-origin-secondary'] || '';

  // If primary origin is removed, automatically remove any secondary origin choices
  if (!newOriginInput) {
    updated['char-secondary-origin'] = '';
    if ('char-origin-secondary' in updated) updated['char-origin-secondary'] = '';
  } else if (newOriginName && (updated['char-secondary-origin'] === newOriginName || updated['char-origin-secondary'] === newOriginName)) {
    updated['char-secondary-origin'] = '';
    if ('char-origin-secondary' in updated) updated['char-origin-secondary'] = '';
  }

  // 1. Revert previous origin allocated attributes & zero origin skill source slot
  if (characterData.originAllocations?.attributes) {
    Object.entries(characterData.originAllocations.attributes).forEach(([attrKey, pts]) => {
      updated = removeOrDecrementAttribute(updated, attrKey, pts);
    });
  }
  zeroSkillSourceSlot(sources, 'origin');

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
    const prevSecOriginObj = findCanonicalCatalogItem('origins', prevSecOriginName, dbData);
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

  updated = reconcileCharacterSkillRanks(updated, allSkillsList, { explicitSources: sources });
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
  const prevFactionObj = findCanonicalCatalogItem('factions', currentFactionName, dbData);
  const newFactionObj = newFactionInput ? findCanonicalCatalogItem('factions', newFactionInput, dbData) : null;
  const trimmedInput = typeof newFactionInput === 'string' ? newFactionInput.trim() : '';
  const matchesV6Alias = Boolean(
    trimmedInput &&
    newFactionObj?.v6_name &&
    String(newFactionObj.v6_name).trim().toLowerCase() === trimmedInput.toLowerCase()
  );
  const newFactionName = newFactionObj
    ? (matchesV6Alias ? newFactionObj.v6_name : (newFactionObj.name || newFactionObj.title || String(newFactionInput)))
    : trimmedInput;

  if (currentFactionName && newFactionName && currentFactionName.trim().toLowerCase() === newFactionName.trim().toLowerCase()) {
    return syncIdentitySettingLevels(characterData, dbData);
  }

  let updated = { ...characterData, 'char-faction': newFactionName };
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const sources = hydrateSkillSources(characterData, allSkillsList);

  // 1. Revert previous faction allocated attributes & zero faction skill source slot
  if (characterData.factionAllocations?.attributes) {
    Object.entries(characterData.factionAllocations.attributes).forEach(([attrKey, pts]) => {
      updated = removeOrDecrementAttribute(updated, attrKey, pts);
    });
  }
  zeroSkillSourceSlot(sources, 'faction');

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

  updated = reconcileCharacterSkillRanks(updated, allSkillsList, { explicitSources: sources });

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
  const prevArchObj = prevArchName ? findCanonicalCatalogItem('archetypes', prevArchName, dbData) : null;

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
  const allSkillsList = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;
  const nextGenSkills = { ...(prevDraft?.generalAllocations?.skills || {}) };
  if (prevArchAlloc.skills && typeof prevArchAlloc.skills === 'object') {
    Object.entries(prevArchAlloc.skills).forEach(([skName, rank]) => {
      const deduct = parseInt(rank, 10) || 0;
      if (!deduct) return;
      const archInfo = resolveSkillMatchInfo(skName, allSkillsList);
      const matchKey = Object.keys(nextGenSkills).find(k => {
        if (k.toLowerCase() === skName.toLowerCase()) return true;
        const kInfo = resolveSkillMatchInfo(k, allSkillsList);
        return Boolean(archInfo.canonicalId && kInfo.canonicalId === archInfo.canonicalId);
      });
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
    const resolved =
      resolveCanonicalOrCortexSkill(skName, dbData.skills, { allowOrSplit: true }) ||
      resolveAllCortexSkillsFromSpec(skName, dbData.skills)[0] ||
      null;
    const clean = resolved?.name || '';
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

const stripSkillsFromDraftArray = (draftObj, removedSkillsObj, canonicalSkillsList = ALL_CANONICAL_SKILLS) => {
  if (!Array.isArray(draftObj?.skills) || draftObj.skills.length === 0) return draftObj?.skills;
  if (!removedSkillsObj || typeof removedSkillsObj !== 'object') return draftObj.skills;
  const entries = Object.entries(removedSkillsObj).filter(([, r]) => (parseInt(r, 10) || 0) > 0);
  if (entries.length === 0) return draftObj.skills;

  const nextSkills = [...draftObj.skills];
  entries.forEach(([skName, rank]) => {
    const deduct = parseInt(rank, 10) || 0;
    const matchInfo = resolveSkillMatchInfo(skName, canonicalSkillsList);
    const idx = nextSkills.findIndex(item => doesSkillEntryMatch(item, matchInfo));
    if (idx !== -1) {
      const existing = nextSkills[idx];
      const curRank = typeof existing === 'object' ? (parseInt(existing.rank ?? existing.value ?? 0, 10) || 0) : 1;
      const remaining = curRank - deduct;
      if (remaining > 0 && typeof existing === 'object') {
        nextSkills[idx] = { ...existing, rank: remaining };
      } else {
        nextSkills.splice(idx, 1);
      }
    }
  });
  return nextSkills;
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
        speciesAllocations: { skills: {}, traits: [], features: [], attributes: {} },
        ...(Array.isArray(prevDraft?.skills) ? { skills: stripSkillsFromDraftArray(prevDraft, prevDraft?.speciesAllocations?.skills, allSkillsList) } : {})
      };

    case 'char-origin': {
      const nextSec = (!nextValStr || prevDraft['char-secondary-origin'] === nextValStr)
        ? ''
        : (prevDraft['char-secondary-origin'] || '');
      return {
        ...prevDraft,
        'char-origin': nextValStr,
        'char-secondary-origin': nextSec,
        originAllocations: { skills: {}, traits: [], features: [] },
        ...(Array.isArray(prevDraft?.skills) ? { skills: stripSkillsFromDraftArray(prevDraft, prevDraft?.originAllocations?.skills, allSkillsList) } : {})
      };
    }

    case 'char-secondary-origin': {
      const prevSecName = prevDraft?.['char-secondary-origin'] || '';
      const next = { ...prevDraft, 'char-secondary-origin': nextValStr };
      if (prevSecName && prevSecName.trim().toLowerCase() !== nextValStr.trim().toLowerCase()) {
        const primaryObj = prevDraft['char-origin'] ? findCanonicalCatalogItem('origins', prevDraft['char-origin'], dbData) : null;
        const prevSecObj = findCanonicalCatalogItem('origins', prevSecName, dbData);
        const newSecObj = nextValStr ? findCanonicalCatalogItem('origins', nextValStr, dbData) : null;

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
        const removedOnlySkills = {};
        Object.keys(nextSkills).forEach(sk => {
          if (doesKeyMatchSkillSet(sk, oldOnlySkills, allSkillsList)) {
            removedOnlySkills[sk] = nextSkills[sk];
            delete nextSkills[sk];
          }
        });

        next.originAllocations = {
          skills: nextSkills,
          traits: (prevAlloc.traits || []).filter(t => !oldOnlyTraits.has(String(t).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(t).toLowerCase())),
          features: (prevAlloc.features || []).filter(f => !oldOnlyTraits.has(String(f).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(f).toLowerCase()))
        };
        if (Array.isArray(prevDraft?.skills)) {
          next.skills = stripSkillsFromDraftArray(next, removedOnlySkills, allSkillsList);
        }
      }
      return next;
    }

    case 'char-faction':
      return {
        ...prevDraft,
        'char-faction': nextValStr,
        factionAllocations: { skills: {}, traits: [], features: [] },
        ...(Array.isArray(prevDraft?.skills) ? { skills: stripSkillsFromDraftArray(prevDraft, prevDraft?.factionAllocations?.skills, allSkillsList) } : {})
      };

    case 'char-occu': {
      const nextSec = (!nextValStr || prevDraft['char-secondary-occu'] === nextValStr)
        ? ''
        : (prevDraft['char-secondary-occu'] || '');
      return {
        ...prevDraft,
        'char-occu': nextValStr,
        'char-secondary-occu': nextSec,
        occuAllocations: { skills: {}, traits: [], features: [] },
        ...(Array.isArray(prevDraft?.skills) ? { skills: stripSkillsFromDraftArray(prevDraft, prevDraft?.occuAllocations?.skills, allSkillsList) } : {})
      };
    }

    case 'char-secondary-occu': {
      const prevSecName = prevDraft?.['char-secondary-occu'] || '';
      const next = { ...prevDraft, 'char-secondary-occu': nextValStr };
      if (prevSecName && prevSecName.trim().toLowerCase() !== nextValStr.trim().toLowerCase()) {
        const primaryObj = prevDraft['char-occu'] ? findCanonicalCatalogItem('occupations', prevDraft['char-occu'], dbData) : null;
        const prevSecObj = findCanonicalCatalogItem('occupations', prevSecName, dbData);
        const newSecObj = nextValStr ? findCanonicalCatalogItem('occupations', nextValStr, dbData) : null;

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
        const removedOnlySkills = {};
        Object.keys(nextSkills).forEach(sk => {
          if (doesKeyMatchSkillSet(sk, oldOnlySkills, allSkillsList)) {
            removedOnlySkills[sk] = nextSkills[sk];
            delete nextSkills[sk];
          }
        });

        next.occuAllocations = {
          skills: nextSkills,
          traits: (prevAlloc.traits || []).filter(t => !oldOnlyTraits.has(String(t).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(t).toLowerCase())),
          features: (prevAlloc.features || []).filter(f => !oldOnlyTraits.has(String(f).trim().toLowerCase()) && !oldOnlyTraits.has(normalizeTraitString(f).toLowerCase()))
        };
        if (Array.isArray(prevDraft?.skills)) {
          next.skills = stripSkillsFromDraftArray(next, removedOnlySkills, allSkillsList);
        }
      }
      return next;
    }

    case 'char-archetype': {
      const reverted = revertGuidedArchetypeFromDraft(prevDraft, dbData);
      return {
        ...reverted,
        'char-archetype': nextValStr,
        ...(Array.isArray(prevDraft?.skills) ? { skills: stripSkillsFromDraftArray(reverted, prevDraft?.archetypeAllocations?.skills, allSkillsList) } : {})
      };
    }

    default:
      return { ...prevDraft, [key]: value };
  }
};
