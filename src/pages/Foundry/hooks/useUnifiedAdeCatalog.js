/**
 * @file useUnifiedAdeCatalog.js
 * @description Canonical ADE catalog and O(1)/O(N) lightweight category count hooks.
 * Eliminates cross-caller LRU cache misses and avoids projecting 1,100+ OmniCortex records
 * when rendering navigation counts or single-category Element Forge tabs.
 */

import { useMemo } from 'react';
import {
  normalizeElementType,
  inferPropertySubcategory,
  inferMetaphysicsSubcategory
} from '../ElementForge/elementSchemas';
import {
  COLLECTION_TO_ADE_TYPE,
  CORTEX_METAPHYSICS_COLLECTIONS
} from '../../../utils/cortex/cortexCollectionMaps.js';
import { buildUnifiedAdeCatalog } from '../../../utils/cortexAdeAssetBridge.js';
import { buildScopedAdeCatalogByType } from '../../../utils/cortex/cortexToAdeProjector.js';

const CANONICAL_EMPTY_ARRAY = Object.freeze([]);
const CANONICAL_EMPTY_OBJECT = Object.freeze({});

/**
 * Normalizes caller array/object inputs to canonical references so every consumer
 * shares the exact same LRU cache entries.
 */
export function resolveCanonicalFolioInputs({
  folioRoster = [],
  personaRoster = [],
  publicPersonas = [],
  publicCatalog = []
} = {}) {
  const resolvedFolio =
    Array.isArray(folioRoster) && folioRoster.length > 0
      ? folioRoster
      : Array.isArray(personaRoster) && personaRoster.length > 0
      ? personaRoster
      : CANONICAL_EMPTY_ARRAY;
  const resolvedPublic =
    Array.isArray(publicPersonas) && publicPersonas.length > 0
      ? publicPersonas
      : Array.isArray(publicCatalog) && publicCatalog.length > 0
      ? publicCatalog
      : CANONICAL_EMPTY_ARRAY;
  return { resolvedFolio, resolvedPublic };
}

/**
 * Computes ADE category and subcategory counts directly from raw catalogs without
 * invoking heavy record projection or CRISP visual synthesis regex scans.
 */
export function computeAdeCategoryCounts({
  elementsCatalog = [],
  dbData = {},
  folioRoster = [],
  publicPersonas = []
} = {}) {
  const normElements = Array.isArray(elementsCatalog) && elementsCatalog.length > 0 ? elementsCatalog : CANONICAL_EMPTY_ARRAY;
  const normDbData = dbData && typeof dbData === 'object' ? dbData : CANONICAL_EMPTY_OBJECT;
  const normFolio = Array.isArray(folioRoster) && folioRoster.length > 0 ? folioRoster : CANONICAL_EMPTY_ARRAY;
  const normPublic = Array.isArray(publicPersonas) && publicPersonas.length > 0 ? publicPersonas : CANONICAL_EMPTY_ARRAY;

  const categoryCountsMap = {};
  const propertySubCounts = {};
  const personaSubCounts = {};
  const metaphysicsSubCounts = {};

  const bump = (typeName, propSub = null, perSub = null, metaSub = null) => {
    categoryCountsMap[typeName] = (categoryCountsMap[typeName] || 0) + 1;
    if (typeName === 'Property' && propSub) {
      propertySubCounts[propSub] = (propertySubCounts[propSub] || 0) + 1;
    } else if (typeName === 'Persona' && perSub) {
      personaSubCounts[perSub] = (personaSubCounts[perSub] || 0) + 1;
    } else if (typeName === 'Metaphysics' && metaSub) {
      metaphysicsSubCounts[metaSub] = (metaphysicsSubCounts[metaSub] || 0) + 1;
    }
  };

  const pinnedByCortexKey = new Map();
  const pinnedByFolioId = new Map();
  const pinnedById = new Map();
  const consumedModuleIds = new Set();

  for (const el of normElements) {
    if (!el || typeof el !== 'object') continue;
    if (el.id) pinnedById.set(el.id, el);
    const dbmCat = el.dbmCategory || el.fields?.dbmCategory;
    const dbmId =
      el.dbmId ||
      el.fields?.dbmId ||
      el.fields?.dbmRef ||
      el.dbmRef ||
      el.fields?.dbmSpeciesRef ||
      el.fields?.dbmFactionRef;
    if (dbmCat && dbmId) {
      pinnedByCortexKey.set(`${String(dbmCat).toLowerCase()}:${String(dbmId).toLowerCase()}`, el);
    }
    const fId = el.folioDocId || el.personaData?.['character-doc-id'];
    if (fId) {
      pinnedByFolioId.set(String(fId).toLowerCase(), el);
    }
  }

  let total = 0;

  // 1. Persona Folio (roster + public)
  const seenFolioIds = new Set();
  for (const folioChar of [...normFolio, ...normPublic]) {
    if (!folioChar || typeof folioChar !== 'object') continue;
    const docId = String(folioChar['character-doc-id'] || folioChar.id || '').trim();
    const charName = String(folioChar['char-name'] || folioChar.name || folioChar.title || '').trim();
    if (!docId && !charName) continue;
    const fKey = (docId || charName).toLowerCase();
    if (seenFolioIds.has(fKey)) continue;
    seenFolioIds.add(fKey);

    const stableId = `folio_persona_${docId || charName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
    const pinned = (docId && pinnedByFolioId.get(docId.toLowerCase())) || pinnedById.get(stableId);
    if (pinned?.id) consumedModuleIds.add(pinned.id);

    bump('Persona', null, 'folio', null);
    total += 1;
  }

  // 2. OmniCortex collections mapped to ADE categories
  const seenSingletonKeys = new Set();
  const normalizeSingletonKey = (typeName, titleRaw) => {
    if (typeName !== 'Faction' && typeName !== 'Setting') return '';
    const titleKey = String(titleRaw || '').trim().toLowerCase();
    return titleKey ? `${typeName}:${titleKey}` : '';
  };

  for (const [colKey, adeType] of Object.entries(COLLECTION_TO_ADE_TYPE)) {
    const records = Array.isArray(normDbData?.[colKey]) ? normDbData[colKey] : CANONICAL_EMPTY_ARRAY;
    for (const rec of records) {
      if (!rec || typeof rec !== 'object') continue;
      const rawId = String(rec.id || rec.name || '').trim();
      if (!rawId) continue;

      const lookupKey = `${colKey.toLowerCase()}:${rawId.toLowerCase()}`;
      const stableId = `cortex_${colKey}_${rawId}`;
      const pinned = pinnedByCortexKey.get(lookupKey) || pinnedById.get(stableId);

      const titleCandidate = pinned?.title || pinned?.name || rec.name || rec.title || '';
      const singletonKey = normalizeSingletonKey(adeType, titleCandidate);
      if (singletonKey) {
        if (seenSingletonKeys.has(singletonKey)) {
          if (pinned?.id) consumedModuleIds.add(pinned.id);
          continue;
        }
        seenSingletonKeys.add(singletonKey);
      }

      if (pinned?.id) consumedModuleIds.add(pinned.id);

      const propSub = adeType === 'Property' ? colKey : null;
      const metaSub = adeType === 'Metaphysics' ? colKey : null;
      const perSub = adeType === 'Persona' ? (colKey === 'modular_characters' ? 'mcm' : 'story') : null;
      bump(adeType, propSub, perSub, metaSub);
      total += 1;
    }
  }

  // 3. Remaining Story Module elements
  for (const el of normElements) {
    if (!el || typeof el !== 'object') continue;
    if (el.id && consumedModuleIds.has(el.id)) continue;

    const rawType = el.type || 'Custom';
    let canonicalType = normalizeElementType(rawType);
    const modDbmCat = el.dbmCategory || el.fields?.dbmCategory;
    if (canonicalType === 'Philosophy' && CORTEX_METAPHYSICS_COLLECTIONS.includes(modDbmCat)) {
      canonicalType = 'Metaphysics';
    }

    const singletonKey = normalizeSingletonKey(canonicalType, el.title || el.name);
    if (singletonKey) {
      if (seenSingletonKeys.has(singletonKey)) continue;
      seenSingletonKeys.add(singletonKey);
    }

    const propSub = canonicalType === 'Property' ? inferPropertySubcategory({ ...el, originalType: rawType }) : null;
    const metaSub = canonicalType === 'Metaphysics'
      ? (CORTEX_METAPHYSICS_COLLECTIONS.includes(modDbmCat) ? modDbmCat : inferMetaphysicsSubcategory({ ...el, originalType: rawType }))
      : null;
    const perSub = canonicalType === 'Persona'
      ? (el.personaSubcategory && el.personaSubcategory !== 'archetypes'
          ? el.personaSubcategory
          : el.folioDocId || el.personaData
          ? 'folio'
          : el.dbmCategory === 'modular_characters'
          ? 'mcm'
          : 'story')
      : null;

    bump(canonicalType, propSub, perSub, metaSub);
    total += 1;
  }

  return {
    categoryCountsMap,
    propertySubCounts,
    personaSubCounts,
    metaphysicsSubCounts,
    unifiedTotalCount: total
  };
}

/**
 * Memoized React hook for fast ADE category & subcategory counts.
 */
export function useAdeCategoryCounts({
  elementsCatalog = [],
  dbData = {},
  folioRoster = [],
  personaRoster = [],
  publicPersonas = [],
  publicCatalog = [],
  enabled = true
} = {}) {
  const { resolvedFolio, resolvedPublic } = resolveCanonicalFolioInputs({
    folioRoster,
    personaRoster,
    publicPersonas,
    publicCatalog
  });
  const normElements = Array.isArray(elementsCatalog) && elementsCatalog.length > 0 ? elementsCatalog : CANONICAL_EMPTY_ARRAY;
  const normDbData = dbData && typeof dbData === 'object' ? dbData : CANONICAL_EMPTY_OBJECT;

  return useMemo(() => {
    if (!enabled) {
      return {
        categoryCountsMap: CANONICAL_EMPTY_OBJECT,
        propertySubCounts: CANONICAL_EMPTY_OBJECT,
        personaSubCounts: CANONICAL_EMPTY_OBJECT,
        metaphysicsSubCounts: CANONICAL_EMPTY_OBJECT,
        unifiedTotalCount: 0
      };
    }
    return computeAdeCategoryCounts({
      elementsCatalog: normElements,
      dbData: normDbData,
      folioRoster: resolvedFolio,
      publicPersonas: resolvedPublic
    });
  }, [enabled, normElements, normDbData, resolvedFolio, resolvedPublic]);
}

/**
 * Memoized React hook for unified (or single-category scoped) ADE catalog projection.
 * Defaults to lightweight projection (skipSynthesisEnrichment: true) for fast catalog browsing.
 */
export function useUnifiedAdeCatalog({
  elementsCatalog = [],
  dbData = {},
  folioRoster = [],
  personaRoster = [],
  publicPersonas = [],
  publicCatalog = [],
  targetType = null,
  skipSynthesisEnrichment = true,
  enabled = true
} = {}) {
  const { resolvedFolio, resolvedPublic } = resolveCanonicalFolioInputs({
    folioRoster,
    personaRoster,
    publicPersonas,
    publicCatalog
  });
  const normElements = Array.isArray(elementsCatalog) && elementsCatalog.length > 0 ? elementsCatalog : CANONICAL_EMPTY_ARRAY;
  const normDbData = dbData && typeof dbData === 'object' ? dbData : CANONICAL_EMPTY_OBJECT;

  return useMemo(() => {
    if (!enabled) return CANONICAL_EMPTY_ARRAY;
    if (targetType && targetType !== 'All') {
      return buildScopedAdeCatalogByType({
        adeType: targetType,
        elementsCatalog: normElements,
        dbData: normDbData,
        folioRoster: resolvedFolio,
        publicPersonas: resolvedPublic,
        skipSynthesisEnrichment
      });
    }
    return buildUnifiedAdeCatalog({
      elementsCatalog: normElements,
      dbData: normDbData,
      folioRoster: resolvedFolio,
      publicPersonas: resolvedPublic,
      skipSynthesisEnrichment
    });
  }, [enabled, targetType, normElements, normDbData, resolvedFolio, resolvedPublic, skipSynthesisEnrichment]);
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Strips inline [[Title]] and data-entity-id / data-element-id HTML mentions for an element from scenario prose.
 */
export function stripElementMentionFromContent(content, elem) {
  const original = String(content || '');
  if (!original || !elem) return original;

  let next = original;
  const ids = [elem.id, elem.moduleElementId].filter(Boolean);
  for (const rawId of ids) {
    const escapedId = escapeRegExp(rawId);
    const pChipPattern = new RegExp(
      `<p[^>]*>\\s*<span[^>]*\\bdata-(?:entity|element)-id=["']${escapedId}["'][^>]*>[\\s\\S]*?<\\/span>(?:&nbsp;|\\s)*<\\/p>`,
      'gi'
    );
    const inlineChipPattern = new RegExp(
      `<span[^>]*\\bdata-(?:entity|element)-id=["']${escapedId}["'][^>]*>[\\s\\S]*?<\\/span>(?:&nbsp;)?`,
      'gi'
    );
    next = next.replace(pChipPattern, '').replace(inlineChipPattern, '');
  }

  if (elem.title) {
    const escapedTitle = escapeRegExp(elem.title);
    const pWikiPattern = new RegExp(
      `<p[^>]*>\\s*\\[\\[${escapedTitle}\\]\\]\\s*<\\/p>`,
      'gi'
    );
    const inlineWikiPattern = new RegExp(
      `\\[\\[${escapedTitle}\\]\\]`,
      'gi'
    );
    next = next.replace(pWikiPattern, '').replace(inlineWikiPattern, '');
  }

  if (next === original) return original;

  return next
    .replace(/<p[^>]*>(?:&nbsp;|\s|<br\s*\/?>)*<\/p>/gi, '')
    .replace(/ {2,}/g, ' ')
    .trim();
}

/**
 * Precomputes O(1) lookup Sets for all elements linked to or mentioned in a scenario node.
 */
export function buildActiveScenarioLinkIndex(activeNode) {
  const linkedIdSet = new Set();
  const wikiTitleSet = new Set();

  if (!activeNode || typeof activeNode !== 'object') {
    return { linkedIdSet, wikiTitleSet };
  }

  const linkedIds = Array.isArray(activeNode.linkedElements) ? activeNode.linkedElements : [];
  for (const id of linkedIds) {
    if (id) linkedIdSet.add(String(id).toLowerCase());
  }

  const hubEntries = Array.isArray(activeNode.assetHub) ? activeNode.assetHub : [];
  for (const entry of hubEntries) {
    const assetId = typeof entry === 'string' ? entry : entry?.assetId;
    if (assetId) linkedIdSet.add(String(assetId).toLowerCase());
  }

  const content = String(activeNode.content || '');
  if (content) {
    const lowerContent = content.toLowerCase();
    const wikiRegex = /\[\[([^\]]+)\]\]/g;
    let wm;
    while ((wm = wikiRegex.exec(lowerContent)) !== null) {
      const inner = wm[1].trim();
      if (inner) wikiTitleSet.add(inner);
    }

    const attrRegex = /data-(?:entity|element)-id=["']([^"']+)["']/g;
    let am;
    while ((am = attrRegex.exec(lowerContent)) !== null) {
      const idVal = am[1].trim();
      if (idVal) linkedIdSet.add(idVal);
    }
  }

  return { linkedIdSet, wikiTitleSet };
}

/**
 * O(1) check determining whether an element is linked to or mentioned in the active scenario.
 */
export function isElementLinkedUsingIndex(elem, linkIndex) {
  if (!elem || !linkIndex) return false;
  const { linkedIdSet, wikiTitleSet } = linkIndex;
  if (elem.id && linkedIdSet.has(String(elem.id).toLowerCase())) return true;
  if (elem.moduleElementId && linkedIdSet.has(String(elem.moduleElementId).toLowerCase())) return true;
  if (elem.title && wikiTitleSet.has(String(elem.title).toLowerCase())) return true;
  return false;
}

export default useUnifiedAdeCatalog;
