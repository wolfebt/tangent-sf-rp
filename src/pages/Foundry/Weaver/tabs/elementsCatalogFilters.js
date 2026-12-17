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
  const isPublic = Boolean(elem.isPublicShared || elem.isPublic);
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
 * Resolves the explicit Source / Collection name for an element (e.g. "Amara Collection"), or ''.
 */
export function getElementSourceCollection(elem) {
  if (!elem || typeof elem !== 'object') return '';
  const candidates = [
    elem.sourceCollection,
    elem.fields?.sourceCollection,
    elem.sourcePack,
    elem.fields?.sourcePack,
    elem.bundleTitle,
    elem.campaignTitle,
    elem.fields?.collection,
    elem.cortexRaw?.sourceCollection,
    elem.cortexRaw?.source_collection
  ];
  for (const raw of candidates) {
    const str = String(raw || '').trim();
    if (str) return str;
  }
  return '';
}

/**
 * Resolves the canonical Source Group descriptor for an ADE element so catalogs can group
 * elements by their source collection (e.g., "Amara Collection"), Story Module, Mounted Layer,
 * Persona Folio, OmniCortex / Codex, or Public / Shared.
 */
export function resolveElementSourceGroup(elem) {
  const collection = getElementSourceCollection(elem);
  if (collection) {
    return {
      id: `col:${collection.toLowerCase()}`,
      label: collection,
      kind: 'collection',
      priority: 0,
      tone: 'amber'
    };
  }

  const layerDir = elem?.layerDirection;
  const isInheritedLayer = Boolean(
    elem &&
    (elem.isInheritedReadOnly || (layerDir && layerDir !== 'self'))
  );
  if (isInheritedLayer) {
    const dir = layerDir === 'up' || layerDir === 'side' || layerDir === 'down' ? layerDir : 'up';
    const label = elem.sourceLayerTitle || SOURCE_LABELS[`layer_${dir}`] || 'Mounted Layer';
    const tone = dir === 'up' ? 'sky' : dir === 'side' ? 'purple' : 'amber';
    return {
      id: `layer:${elem.sourceLayerId || label.toLowerCase()}`,
      label,
      kind: 'layer',
      priority: 2,
      tone,
      layerDirection: dir
    };
  }

  const isCortex = Boolean(
    elem &&
    (elem.isCortexAsset || elem.sourceOrigin === 'omnicortex' || elem.sourceOrigin === 'mcm')
  );
  const isFolio = Boolean(elem && (elem.isFolioPersona || elem.sourceOrigin === 'folio'));
  const isPublic = Boolean(elem && (elem.isPublicShared || elem.isPublic));
  const isPinned = Boolean(elem?.isPinnedToModule);

  if (isPublic && !isPinned && !isCortex && !isFolio) {
    return {
      id: 'public',
      label: 'Public / Shared',
      kind: 'public',
      priority: 5,
      tone: 'emerald'
    };
  }

  if (isPinned || (!isCortex && !isFolio)) {
    return {
      id: 'module',
      label: 'Story Module',
      kind: 'module',
      priority: 1,
      tone: 'slate'
    };
  }

  if (isFolio) {
    return {
      id: 'folio',
      label: 'Persona Folio',
      kind: 'folio',
      priority: 3,
      tone: 'purple'
    };
  }

  if (isCortex) {
    return {
      id: 'cortex',
      label: 'OmniCortex / Codex',
      kind: 'cortex',
      priority: 4,
      tone: 'cyan'
    };
  }

  return {
    id: 'module',
    label: 'Story Module',
    kind: 'module',
    priority: 1,
    tone: 'slate'
  };
}

/**
 * Groups an already filtered/sorted array of elements by their resolved source group,
 * preserving item order within each group and sorting groups by priority then label.
 */
export function groupElementsBySource(items = []) {
  const groupMap = new Map();
  for (const elem of items || []) {
    if (!elem) continue;
    const meta = resolveElementSourceGroup(elem);
    let bucket = groupMap.get(meta.id);
    if (!bucket) {
      bucket = {
        ...meta,
        items: []
      };
      groupMap.set(meta.id, bucket);
    }
    bucket.items.push(elem);
  }
  return Array.from(groupMap.values()).sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    return a.label.localeCompare(b.label);
  });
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
 * Extracts normalized positive directive keywords (+Keywords) across element sources.
 */
export function getElementDirectives(elem) {
  if (!elem || typeof elem !== 'object') return [];
  const set = new Set();
  const sources = [elem.keywords, elem.fields?.keywords, elem.cortexRaw?.keywords];
  for (const src of sources) {
    for (const kw of toValueList(src)) {
      set.add(kw);
    }
  }
  return Array.from(set);
}

/**
 * Extracts normalized negative railguard keywords (-Keywords) across element sources.
 */
export function getElementRailguards(elem) {
  if (!elem || typeof elem !== 'object') return [];
  const set = new Set();
  const sources = [
    elem.negative_keywords,
    elem.fields?.negative_keywords,
    elem.cortexRaw?.negative_keywords
  ];
  for (const src of sources) {
    for (const kw of toValueList(src)) {
      set.add(kw);
    }
  }
  return Array.from(set);
}

/**
 * Case-insensitive search matching title, name, type, descriptions, searchHaystack, subtypes, tags, directives, and railguards.
 */
export function matchesElementSearch(elem, searchQuery) {
  const q = String(searchQuery || '').trim().toLowerCase();
  if (!q) return true;
  if (!elem || typeof elem !== 'object') return false;

  if (elem.searchHaystack && String(elem.searchHaystack).toLowerCase().includes(q)) {
    return true;
  }

  const textCandidates = [
    elem.title,
    elem.name,
    elem.type,
    elem.summary,
    elem.description,
    elem.concept,
    elem.fields?.description,
    elem.fields?.summary,
    elem.fields?.oneLinePitch,
    getElementSourceCollection(elem),
    elem.sourceLayerTitle,
    ...getElementSubtypes(elem),
    ...getElementTags(elem),
    ...getElementDirectives(elem),
    ...getElementRailguards(elem)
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

function mapToTopCountEntries(countMap, limit = 40) {
  return Array.from(countMap.entries())
    .map(([id, count]) => ({ id, label: id, count }))
    .sort((a, b) => (b.count !== a.count ? b.count - a.count : a.label.localeCompare(b.label)))
    .slice(0, limit);
}

/**
 * Computes dynamic facet lists and counts from a set of elements.
 */
export function extractElementsCatalogFacets(items = [], isLinkedFn = () => false) {
  const linkCounts = { linked: 0, unlinked: 0 };
  const typeCounts = new Map();
  const sourceCounts = new Map();
  const sourceCollectionCounts = new Map();
  const subtypeCounts = new Map();
  const tlCounts = new Map();
  const mlCounts = new Map();
  const tagCounts = new Map();
  const directiveCounts = new Map();
  const railguardCounts = new Map();

  for (const elem of items) {
    if (!elem) continue;
    if (isLinkedFn(elem)) linkCounts.linked += 1;
    else linkCounts.unlinked += 1;

    const canonicalType = normalizeElementType(elem.type || 'Custom');
    if (canonicalType) {
      typeCounts.set(canonicalType, (typeCounts.get(canonicalType) || 0) + 1);
    }

    for (const src of getElementSources(elem)) {
      sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);
    }
    const srcCollection = getElementSourceCollection(elem);
    if (srcCollection) {
      const colKey = srcCollection.toLowerCase();
      const existing = sourceCollectionCounts.get(colKey);
      if (existing) {
        existing.count += 1;
      } else {
        sourceCollectionCounts.set(colKey, { id: srcCollection, label: srcCollection, count: 1 });
      }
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
    for (const kw of getElementDirectives(elem)) {
      directiveCounts.set(kw, (directiveCounts.get(kw) || 0) + 1);
    }
    for (const nkw of getElementRailguards(elem)) {
      railguardCounts.set(nkw, (railguardCounts.get(nkw) || 0) + 1);
    }
  }

  const sortNumericLevels = (countMap) =>
    Array.from(countMap.entries())
      .map(([id, count]) => ({ id, count }))
      .sort((a, b) => Number(a.id) - Number(b.id));

  return {
    linkCounts,
    types: mapToSortedEntries(typeCounts),
    sources: mapToSortedEntries(sourceCounts, SOURCE_LABELS),
    sourceCollections: Array.from(sourceCollectionCounts.values()).sort((a, b) => a.label.localeCompare(b.label)),
    subtypes: mapToSortedEntries(subtypeCounts),
    techLevels: sortNumericLevels(tlCounts),
    metaLevels: sortNumericLevels(mlCounts),
    tags: mapToSortedEntries(tagCounts),
    directives: mapToTopCountEntries(directiveCounts, 40),
    railguards: mapToTopCountEntries(railguardCounts, 40)
  };
}

/**
 * Filters and sorts elements according to active search, category, facet, and sort selections.
 */
export function filterAndSortElements(items = [], filters = {}, isLinkedFn = () => false) {
  const {
    selectedType = 'All',
    filterTypes = [],
    search = '',
    linkStatus = 'all',
    filterSources = [],
    filterSourceCollections = [],
    filterSubtypes = [],
    filterTLs = [],
    filterMLs = [],
    filterTags = [],
    filterDirectives = [],
    filterRailguards = [],
    sortBy = 'name_asc'
  } = filters;

  const filtered = (items || []).filter((elem) => {
    if (!elem) return false;
    const normalizedElemType = normalizeElementType(elem.type);
    if (selectedType !== 'All' && normalizedElemType !== selectedType) return false;
    if (filterTypes.length > 0 && !filterTypes.includes(normalizedElemType)) return false;
    if (!matchesElementSearch(elem, search)) return false;

    if (linkStatus === 'linked' && !isLinkedFn(elem)) return false;
    if (linkStatus === 'unlinked' && isLinkedFn(elem)) return false;

    if (filterSources.length > 0) {
      const elemSources = getElementSources(elem);
      if (!filterSources.some((src) => elemSources.includes(src))) return false;
    }

    if (filterSourceCollections.length > 0) {
      const elemCollection = getElementSourceCollection(elem).toLowerCase();
      if (!elemCollection || !filterSourceCollections.some((fc) => String(fc || '').trim().toLowerCase() === elemCollection)) {
        return false;
      }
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

    if (filterDirectives.length > 0) {
      const elemDirectives = getElementDirectives(elem);
      if (!filterDirectives.some((kw) => elemDirectives.includes(kw))) return false;
    }

    if (filterRailguards.length > 0) {
      const elemRailguards = getElementRailguards(elem);
      if (!filterRailguards.some((kw) => elemRailguards.includes(kw))) return false;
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
    if (sortBy === 'type_asc' || sortBy === 'type') {
      const typeCmp = normalizeElementType(a.type).localeCompare(normalizeElementType(b.type));
      return typeCmp !== 0 ? typeCmp : titleA.localeCompare(titleB);
    }
    if (sortBy === 'linked_first') {
      const linkedA = isLinkedFn(a) ? 0 : 1;
      const linkedB = isLinkedFn(b) ? 0 : 1;
      return linkedA !== linkedB ? linkedA - linkedB : titleA.localeCompare(titleB);
    }
    if (sortBy === 'tl_desc' || sortBy === 'tl_asc') {
      const tlA = Number(getElementTL(a));
      const tlB = Number(getElementTL(b));
      const hasA = !Number.isNaN(tlA) && getElementTL(a) !== null;
      const hasB = !Number.isNaN(tlB) && getElementTL(b) !== null;
      if (hasA !== hasB) return hasA ? -1 : 1;
      if (hasA && hasB && tlA !== tlB) {
        return sortBy === 'tl_desc' ? tlB - tlA : tlA - tlB;
      }
      return titleA.localeCompare(titleB);
    }
    if (sortBy === 'ml_desc' || sortBy === 'ml_asc') {
      const mlA = Number(getElementML(a));
      const mlB = Number(getElementML(b));
      const hasA = !Number.isNaN(mlA) && getElementML(a) !== null;
      const hasB = !Number.isNaN(mlB) && getElementML(b) !== null;
      if (hasA !== hasB) return hasA ? -1 : 1;
      if (hasA && hasB && mlA !== mlB) {
        return sortBy === 'ml_desc' ? mlB - mlA : mlA - mlB;
      }
      return titleA.localeCompare(titleB);
    }
    if (sortBy === 'updated' || sortBy === 'recent') {
      const tsA = Date.parse(a.updatedAt || a.createdAt || '') || 0;
      const tsB = Date.parse(b.updatedAt || b.createdAt || '') || 0;
      if (tsB !== tsA) return tsB - tsA;
      return titleA.localeCompare(titleB);
    }
    if (sortBy === 'origin') {
      const originRank = (el) =>
        el.isPinnedToModule ? 0 : (!el.isCortexAsset && !el.isFolioPersona ? 1 : el.isFolioPersona ? 2 : 3);
      const rankDiff = originRank(a) - originRank(b);
      if (rankDiff !== 0) return rankDiff;
      return titleA.localeCompare(titleB);
    }
    if (sortBy === 'source_group') {
      const grpA = resolveElementSourceGroup(a);
      const grpB = resolveElementSourceGroup(b);
      if (grpA.priority !== grpB.priority) return grpA.priority - grpB.priority;
      const lblDiff = grpA.label.localeCompare(grpB.label);
      if (lblDiff !== 0) return lblDiff;
      return titleA.localeCompare(titleB);
    }
    return titleA.localeCompare(titleB);
  });

  return sorted;
}

const MODIFIER_CATEGORY_LABELS = {
  metaphysic: 'Metaphysic',
  tech: 'Tech',
  environmental: 'Environmental',
  tactical: 'Tactical'
};

const MODIFIER_SOURCE_LABELS = {
  story: 'Story / Manual',
  person: 'Persona',
  item: 'Property / Device',
  location: 'Location / Map'
};

/**
 * Extracts dynamic facets for Situational Modifiers catalog.
 */
export function extractModifierFacets(modifiers = [], boundSet = new Set()) {
  const categoryCounts = new Map();
  const sourceTypeCounts = new Map();
  const statusCounts = { active: 0, inactive: 0 };
  const durationCounts = { permanent: 0, temporary: 0 };
  const bindingCounts = { bound: 0, unbound: 0 };

  for (const mod of modifiers || []) {
    if (!mod) continue;
    const cat = String(mod.category || 'tactical').toLowerCase();
    categoryCounts.set(cat, (categoryCounts.get(cat) || 0) + 1);

    const src = String(mod.sourceType || 'story').toLowerCase();
    sourceTypeCounts.set(src, (sourceTypeCounts.get(src) || 0) + 1);

    if (mod.isActive) statusCounts.active += 1;
    else statusCounts.inactive += 1;

    if (mod.isTemporary) durationCounts.temporary += 1;
    else durationCounts.permanent += 1;

    if (boundSet && boundSet.has(mod.id)) bindingCounts.bound += 1;
    else bindingCounts.unbound += 1;
  }

  return {
    categories: mapToSortedEntries(categoryCounts, MODIFIER_CATEGORY_LABELS),
    sourceTypes: mapToSortedEntries(sourceTypeCounts, MODIFIER_SOURCE_LABELS),
    statuses: [
      { id: 'active', label: 'Active', count: statusCounts.active },
      { id: 'inactive', label: 'Inactive', count: statusCounts.inactive }
    ],
    durations: [
      { id: 'permanent', label: 'Permanent', count: durationCounts.permanent },
      { id: 'temporary', label: 'Temporary', count: durationCounts.temporary }
    ],
    bindings: [
      { id: 'bound', label: 'Bound to Stage', count: bindingCounts.bound },
      { id: 'unbound', label: 'Unbound', count: bindingCounts.unbound }
    ]
  };
}

/**
 * Filters and sorts Situational Modifiers using text search and multi-select Cortex facets.
 */
export function filterAndSortModifiers(modifiers = [], filters = {}, boundSet = new Set()) {
  const {
    searchTerm = '',
    filterCategories = [],
    filterSourceTypes = [],
    filterStatuses = [],
    filterDurations = [],
    filterBindings = [],
    sortBy = 'name_asc'
  } = filters;

  const q = String(searchTerm || '').trim().toLowerCase();

  const filtered = (modifiers || []).filter((mod) => {
    if (!mod) return false;
    if (q) {
      const haystack = [
        mod.name,
        mod.description,
        mod.sourceName,
        mod.category,
        mod.sourceType,
        mod.effects?.customRuleText
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (filterCategories.length > 0) {
      const cat = String(mod.category || 'tactical').toLowerCase();
      if (!filterCategories.includes(cat)) return false;
    }

    if (filterSourceTypes.length > 0) {
      const src = String(mod.sourceType || 'story').toLowerCase();
      if (!filterSourceTypes.includes(src)) return false;
    }

    if (filterStatuses.length > 0) {
      const st = mod.isActive ? 'active' : 'inactive';
      if (!filterStatuses.includes(st)) return false;
    }

    if (filterDurations.length > 0) {
      const dur = mod.isTemporary ? 'temporary' : 'permanent';
      if (!filterDurations.includes(dur)) return false;
    }

    if (filterBindings.length > 0) {
      const b = boundSet && boundSet.has(mod.id) ? 'bound' : 'unbound';
      if (!filterBindings.includes(b)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    const nameA = String(a.name || '');
    const nameB = String(b.name || '');
    if (sortBy === 'name_desc') return nameB.localeCompare(nameA);
    if (sortBy === 'active_first') {
      const actA = a.isActive ? 0 : 1;
      const actB = b.isActive ? 0 : 1;
      return actA !== actB ? actA - actB : nameA.localeCompare(nameB);
    }
    if (sortBy === 'category') {
      const catCmp = String(a.category || '').localeCompare(String(b.category || ''));
      return catCmp !== 0 ? catCmp : nameA.localeCompare(nameB);
    }
    return nameA.localeCompare(nameB);
  });

  return sorted;
}
