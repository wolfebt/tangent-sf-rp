/**
 * @file elementsCatalogFilters.js
 * @description Pure facet-extraction, filtering, and sorting helpers for the ADE Weaver Elements Catalog,
 * aligned with the Omnicortex DBM Search & Filters pattern.
 */

import {
  normalizeElementType,
  PROPERTY_SUBCATEGORIES,
  PERSONA_SUBCATEGORIES,
  METAPHYSICS_SUBCATEGORIES,
  inferPropertySubcategory,
  inferMetaphysicsSubcategory
} from '../../ElementForge/elementSchemas';

export const SOURCE_LABELS = {
  module: 'Story Module',
  cortex: 'OmniCortex / Codex',
  folio: 'Persona Folio',
  public: 'Public / Shared',
  layer_up: 'Parent / Ancestor Layer',
  layer_side: 'Parallel / Dimensional',
  layer_down: 'Sub-Story Layer'
};

function cleanRelationalPrefix(raw) {
  const str = String(raw || '').trim();
  if (!str) return '';
  if (str.startsWith('species_lineage-') || str.startsWith('metafocus-')) {
    return str
      .replace(/^(?:species_lineage-|metafocus-)/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
  }
  return str;
}

function toValueList(raw) {
  if (raw === undefined || raw === null || raw === '') return [];
  if (Array.isArray(raw)) {
    return raw.flatMap((v) => toValueList(v));
  }
  if (typeof raw === 'object') {
    const label = raw.name || raw.title || raw.label || raw.id;
    return label ? [String(label).trim()] : [];
  }
  return String(raw)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Resolves the source scopes for an element ('module', 'cortex', 'folio', 'public').
 */
export function getElementSources(elem) {
  if (!elem || typeof elem !== 'object') return [];
  const sources = [];
  const isCortex = Boolean(elem.isCortexAsset || elem.sourceOrigin === 'omnicortex');
  const isFolio = Boolean(elem.isFolioPersona || elem.sourceOrigin === 'folio');
  const isPublic = Boolean(elem.isPublicShared);
  const layerDir = elem.layerDirection;
  const isInheritedLayer = Boolean(
    elem.isInheritedReadOnly ||
    layerDir === 'up' ||
    layerDir === 'side' ||
    layerDir === 'down'
  );

  if (isInheritedLayer && (layerDir === 'up' || layerDir === 'side' || layerDir === 'down')) {
    sources.push(`layer_${layerDir}`);
  } else if (elem.isPinnedToModule || (!isCortex && !isFolio && !isPublic)) {
    sources.push('module');
  }
  if (isCortex) {
    sources.push('cortex');
  }
  if (isFolio) {
    sources.push('folio');
  }
  if (isPublic) {
    sources.push('public');
  }
  return sources;
}

/**
 * Extracts unique human-readable subtype / subcategory labels for an element.
 */
export function getElementSubtypes(elem) {
  if (!elem || typeof elem !== 'object') return [];
  const out = new Set();
  const canonicalType = normalizeElementType(elem.type);

  if (canonicalType === 'Property') {
    const subId = elem.propertySubcategory || inferPropertySubcategory(elem);
    const match = PROPERTY_SUBCATEGORIES.find((s) => s.id === subId);
    if (match?.label) out.add(match.label);
  } else if (canonicalType === 'Metaphysics') {
    const subId = elem.metaphysicsSubcategory || inferMetaphysicsSubcategory(elem);
    const match = METAPHYSICS_SUBCATEGORIES.find((s) => s.id === subId);
    if (match?.label) out.add(match.label);
  } else if (canonicalType === 'Persona') {
    const subId =
      elem.personaSubcategory ||
      (elem.isFolioPersona ? 'folio' : elem.dbmCategory === 'modular_characters' ? 'mcm' : 'story');
    const match = PERSONA_SUBCATEGORIES.find((s) => s.id === subId);
    if (match?.label) out.add(match.label);
  }

  const rawSubtypeCandidates = [
    elem.cortexRaw?.subtype,
    elem.cortexRaw?.discipline,
    elem.fields?.discipline,
    elem.cortexRaw?.faction_type,
    elem.fields?.faction_type,
    elem.cortexRaw?.classification,
    elem.fields?.classification,
    elem.fields?.parent_species
  ];

  for (const candidate of rawSubtypeCandidates) {
    for (const val of toValueList(candidate)) {
      const cleaned = cleanRelationalPrefix(val);
      if (cleaned) out.add(cleaned);
    }
  }

  return Array.from(out);
}

function extractNumericLevel(candidates) {
  for (const val of candidates) {
    if (val === undefined || val === null || val === '') continue;
    const str = String(val).trim();
    if (!str) continue;
    const num = Number(str);
    if (!Number.isNaN(num) && Number.isFinite(num)) {
      return String(num);
    }
  }
  return null;
}

/**
 * Extracts numeric Tech Level (TL) string or null.
 */
export function getElementTL(elem) {
  if (!elem || typeof elem !== 'object') return null;
  return extractNumericLevel([
    elem.fields?.techLevel,
    elem.fields?.tech_level,
    elem.cortexRaw?.tech_level,
    elem.cortexRaw?.tl,
    elem.tech_level,
    elem.tl
  ]);
}

/**
 * Extracts numeric Meta Level (ML) string or null.
 */
export function getElementML(elem) {
  if (!elem || typeof elem !== 'object') return null;
  return extractNumericLevel([
    elem.fields?.metaLevel,
    elem.fields?.meta_level,
    elem.cortexRaw?.meta_level,
    elem.cortexRaw?.ml,
    elem.meta_level,
    elem.ml
  ]);
}

/**
 * Collects deduplicated trimmed tags across element tag sources.
 */
export function getElementTags(elem) {
  if (!elem || typeof elem !== 'object') return [];
  const tagSet = new Set();
  const sources = [elem.tags, elem.fields?.tags, elem.cortexRaw?.tags];
  for (const src of sources) {
    for (const tag of toValueList(src)) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet);
}

/**
 * Case-insensitive search matching title, name, type, descriptions, searchHaystack, subtypes, and tags.
 */
export function matchesElementSearch(elem, searchQuery) {
  const q = String(searchQuery || '').trim().toLowerCase();
  if (!q) return true;
  if (!elem || typeof elem !== 'object') return false;

  const textCandidates = [
    elem.title,
    elem.name,
    elem.type,
    elem.fields?.description,
    elem.fields?.summary,
    elem.fields?.oneLinePitch,
    elem.searchHaystack,
    ...getElementSubtypes(elem),
    ...getElementTags(elem)
  ];

  return textCandidates.some((val) => val && String(val).toLowerCase().includes(q));
}

function mapToSortedEntries(countMap, labelMap = null) {
  return Array.from(countMap.entries())
    .map(([id, count]) => ({
      id,
      label: labelMap ? labelMap[id] || id : id,
      count
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Computes dynamic facet lists and counts from a set of elements.
 */
export function extractElementsCatalogFacets(items = [], isLinkedFn = () => false) {
  const linkCounts = { linked: 0, unlinked: 0 };
  const sourceCounts = new Map();
  const subtypeCounts = new Map();
  const tlCounts = new Map();
  const mlCounts = new Map();
  const tagCounts = new Map();

  for (const elem of items) {
    if (!elem) continue;
    if (isLinkedFn(elem)) linkCounts.linked += 1;
    else linkCounts.unlinked += 1;

    for (const src of getElementSources(elem)) {
      sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);
    }
    for (const sub of getElementSubtypes(elem)) {
      subtypeCounts.set(sub, (subtypeCounts.get(sub) || 0) + 1);
    }
    const tl = getElementTL(elem);
    if (tl !== null) {
      tlCounts.set(tl, (tlCounts.get(tl) || 0) + 1);
    }
    const ml = getElementML(elem);
    if (ml !== null) {
      mlCounts.set(ml, (mlCounts.get(ml) || 0) + 1);
    }
    for (const tag of getElementTags(elem)) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }

  const sortNumericLevels = (countMap) =>
    Array.from(countMap.entries())
      .map(([id, count]) => ({ id, count }))
      .sort((a, b) => Number(a.id) - Number(b.id));

  return {
    linkCounts,
    sources: mapToSortedEntries(sourceCounts, SOURCE_LABELS),
    subtypes: mapToSortedEntries(subtypeCounts),
    techLevels: sortNumericLevels(tlCounts),
    metaLevels: sortNumericLevels(mlCounts),
    tags: mapToSortedEntries(tagCounts)
  };
}

/**
 * Filters and sorts elements according to active search, category, facet, and sort selections.
 */
export function filterAndSortElements(items = [], filters = {}, isLinkedFn = () => false) {
  const {
    selectedType = 'All',
    search = '',
    linkStatus = 'all',
    filterSources = [],
    filterSubtypes = [],
    filterTLs = [],
    filterMLs = [],
    filterTags = [],
    sortBy = 'name_asc'
  } = filters;

  const filtered = (items || []).filter((elem) => {
    if (!elem) return false;
    if (selectedType !== 'All' && normalizeElementType(elem.type) !== selectedType) return false;
    if (!matchesElementSearch(elem, search)) return false;

    if (linkStatus === 'linked' && !isLinkedFn(elem)) return false;
    if (linkStatus === 'unlinked' && isLinkedFn(elem)) return false;

    if (filterSources.length > 0) {
      const elemSources = getElementSources(elem);
      if (!filterSources.some((src) => elemSources.includes(src))) return false;
    }

    if (filterSubtypes.length > 0) {
      const elemSubtypes = getElementSubtypes(elem);
      if (!filterSubtypes.some((sub) => elemSubtypes.includes(sub))) return false;
    }

    if (filterTLs.length > 0) {
      const tl = getElementTL(elem);
      if (tl === null || !filterTLs.includes(tl)) return false;
    }

    if (filterMLs.length > 0) {
      const ml = getElementML(elem);
      if (ml === null || !filterMLs.includes(ml)) return false;
    }

    if (filterTags.length > 0) {
      const elemTags = getElementTags(elem);
      if (!filterTags.some((tag) => elemTags.includes(tag))) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    const titleA = String(a.title || a.name || '');
    const titleB = String(b.title || b.name || '');
    if (sortBy === 'name_desc') {
      return titleB.localeCompare(titleA);
    }
    if (sortBy === 'type_asc') {
      const typeCmp = normalizeElementType(a.type).localeCompare(normalizeElementType(b.type));
      return typeCmp !== 0 ? typeCmp : titleA.localeCompare(titleB);
    }
    if (sortBy === 'linked_first') {
      const linkedA = isLinkedFn(a) ? 0 : 1;
      const linkedB = isLinkedFn(b) ? 0 : 1;
      return linkedA !== linkedB ? linkedA - linkedB : titleA.localeCompare(titleB);
    }
    return titleA.localeCompare(titleB);
  });

  return sorted;
}
