/**
 * @file narrativeLayerGraph.js
 * @description Pure multi-layered narrative asset collection resolver for Tangent ADE.
 * Supports hierarchical Up (parent/ancestor chain), Side (parallel/dimensional mounts),
 * and Down (child sub-stories) inheritance with deterministic precedence and
 * non-destructive local override shadowing.
 */

export const NARRATIVE_SCALE_TIERS = [
  { id: 'universe', label: 'Universe', shortLabel: 'UNIV', nextChildTier: 'sector' },
  { id: 'sector', label: 'Galactic Sector', shortLabel: 'SECT', nextChildTier: 'star_system' },
  { id: 'star_system', label: 'Star System', shortLabel: 'SYS', nextChildTier: 'world' },
  { id: 'world', label: 'World / Planet', shortLabel: 'WRLD', nextChildTier: 'continent' },
  { id: 'continent', label: 'Continent', shortLabel: 'CONT', nextChildTier: 'region' },
  { id: 'region', label: 'Region', shortLabel: 'REG', nextChildTier: 'city' },
  { id: 'city', label: 'City / Settlement', shortLabel: 'CITY', nextChildTier: 'building' },
  { id: 'building', label: 'Building / Facility', shortLabel: 'BLDG', nextChildTier: 'site' },
  { id: 'site', label: 'Site / Room', shortLabel: 'SITE', nextChildTier: 'site' },
  { id: 'dimension', label: 'Dimensional Plane', shortLabel: 'DIM', nextChildTier: 'region' },
  { id: 'custom', label: 'Custom Scale', shortLabel: 'CUST', nextChildTier: 'custom' }
];

export const NARRATIVE_REALM_TYPES = [
  { id: 'prime', label: 'Prime Reality', badgeClass: 'bg-cyan-950/70 text-cyan-300 border-cyan-500/40' },
  { id: 'dream', label: 'Dreamscape', badgeClass: 'bg-indigo-950/70 text-indigo-300 border-indigo-500/40' },
  { id: 'pocket', label: 'Pocket Dimension', badgeClass: 'bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-500/40' },
  { id: 'alternate', label: 'Alternate Timeline', badgeClass: 'bg-amber-950/70 text-amber-300 border-amber-500/40' },
  { id: 'subspace', label: 'Subspace / Drift', badgeClass: 'bg-sky-950/70 text-sky-300 border-sky-500/40' },
  { id: 'astral', label: 'Astral / Metaphysical', badgeClass: 'bg-purple-950/70 text-purple-300 border-purple-500/40' },
  { id: 'virtual', label: 'Virtual / Simspace', badgeClass: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40' },
  { id: 'custom', label: 'Custom Realm', badgeClass: 'bg-slate-800/80 text-slate-300 border-slate-600/60' }
];

export const TRANSIENT_LAYER_ELEMENT_KEYS = [
  'layerDirection',
  'sourceLayerId',
  'sourceLayerTitle',
  'sourceLayerScale',
  'sourceLayerRealm',
  'layerDistance',
  'isInheritedReadOnly',
  'layerPriorityOffset'
];

export const DEFAULT_NARRATIVE_LAYERS = {
  scaleTier: 'world',
  realmType: 'prime',
  realmLabel: '',
  parentStoryId: null,
  parallelLayers: [],
  childLayers: [],
  inheritAncestors: true,
  maxAncestorDepth: 8,
  layerAxioms: ''
};

const VALID_SCALE_IDS = new Set(NARRATIVE_SCALE_TIERS.map((t) => t.id));
const VALID_REALM_IDS = new Set(NARRATIVE_REALM_TYPES.map((r) => r.id));

function resolveStoryTitle(story) {
  if (!story || typeof story !== 'object') return 'Untitled Layer';
  return String(story.projectName || story.title || story.name || story.id || 'Untitled Layer').trim();
}

/**
 * Normalizes a story's narrativeLayers config with backward-compatible defaults.
 * @param {object|null|undefined} story
 * @returns {object}
 */
export function normalizeStoryLayers(story) {
  const raw = story?.narrativeLayers && typeof story.narrativeLayers === 'object' ? story.narrativeLayers : {};
  const scaleTier = VALID_SCALE_IDS.has(raw.scaleTier) ? raw.scaleTier : DEFAULT_NARRATIVE_LAYERS.scaleTier;
  const realmType = VALID_REALM_IDS.has(raw.realmType) ? raw.realmType : DEFAULT_NARRATIVE_LAYERS.realmType;
  const parentStoryId =
    typeof raw.parentStoryId === 'string' && raw.parentStoryId.trim() ? raw.parentStoryId.trim() : null;

  const parallelLayers = Array.isArray(raw.parallelLayers)
    ? raw.parallelLayers
        .filter((m) => m && typeof m === 'object' && typeof m.storyId === 'string' && m.storyId.trim())
        .map((m) => ({
          storyId: m.storyId.trim(),
          ...(m.label ? { label: String(m.label).trim() } : {}),
          relation: m.relation || 'dimension',
          realmType: VALID_REALM_IDS.has(m.realmType) ? m.realmType : 'alternate',
          active: m.active !== false,
          activationCondition: typeof m.activationCondition === 'string' ? m.activationCondition.trim() : '',
          includeElements: m.includeElements !== false,
          includeMaps: m.includeMaps !== false,
          priorityOffset: Number.isFinite(Number(m.priorityOffset)) ? Number(m.priorityOffset) : -6
        }))
    : [];

  const childLayers = Array.isArray(raw.childLayers)
    ? raw.childLayers
        .filter((m) => m && typeof m === 'object' && typeof m.storyId === 'string' && m.storyId.trim())
        .map((m) => ({
          storyId: m.storyId.trim(),
          ...(m.label ? { label: String(m.label).trim() } : {}),
          includeElements: m.includeElements !== false,
          includeMaps: m.includeMaps !== false
        }))
    : [];

  const parsedDepth = Number(raw.maxAncestorDepth);
  const maxAncestorDepth =
    Number.isFinite(parsedDepth) && parsedDepth >= 1 ? Math.min(16, Math.floor(parsedDepth)) : 8;

  return {
    scaleTier,
    realmType,
    realmLabel: typeof raw.realmLabel === 'string' ? raw.realmLabel.trim() : '',
    parentStoryId,
    parallelLayers,
    childLayers,
    inheritAncestors: raw.inheritAncestors !== false,
    maxAncestorDepth,
    layerAxioms: typeof raw.layerAxioms === 'string' ? raw.layerAxioms : ''
  };
}

/**
 * Returns the next finer-grained child scale tier for sub-story creation.
 * @param {string} scaleTier
 * @returns {string}
 */
export function getNextChildScaleTier(scaleTier = 'world') {
  const match = NARRATIVE_SCALE_TIERS.find((t) => t.id === scaleTier);
  return match?.nextChildTier || 'custom';
}

/**
 * Strips transient runtime layer provenance keys before persisting or exporting an element.
 * @param {object} element
 * @returns {object}
 */
export function stripTransientLayerFields(element) {
  if (!element || typeof element !== 'object') return element;
  const cleaned = { ...element };
  for (const key of TRANSIENT_LAYER_ELEMENT_KEYS) {
    delete cleaned[key];
  }
  return cleaned;
}

/**
 * Checks whether setting candidateParentId as the parent of storyId is cycle-free.
 * @param {Array<object>} allStories
 * @param {string} storyId
 * @param {string|null|undefined} candidateParentId
 * @returns {boolean}
 */
export function canSetParentStory(allStories = [], storyId, candidateParentId) {
  if (!storyId) return false;
  if (!candidateParentId) return true;
  const targetParentId = String(candidateParentId).trim();
  if (!targetParentId) return true;
  if (targetParentId === storyId) return false;

  const byId = new Map();
  for (const s of allStories || []) {
    if (s?.id) byId.set(s.id, s);
  }

  const visited = new Set([storyId]);
  let cursorId = targetParentId;
  let steps = 0;

  while (cursorId && steps < 32) {
    if (visited.has(cursorId)) {
      return false;
    }
    visited.add(cursorId);
    const parentStory = byId.get(cursorId);
    if (!parentStory) break;
    cursorId = normalizeStoryLayers(parentStory).parentStoryId;
    steps += 1;
  }

  return true;
}

function buildStoryMap(activeStory, allStories = []) {
  const byId = new Map();
  for (const story of allStories || []) {
    if (story?.id) byId.set(story.id, story);
  }
  if (activeStory?.id) {
    byId.set(activeStory.id, activeStory);
  }
  return byId;
}

function buildLayerNode(story, overrides = {}) {
  const cfg = normalizeStoryLayers(story);
  return {
    storyId: story?.id || overrides.storyId || '',
    title: overrides.label || resolveStoryTitle(story),
    direction: overrides.direction || 'self',
    distance: overrides.distance ?? 0,
    scaleTier: cfg.scaleTier,
    realmType: overrides.realmType || cfg.realmType,
    realmLabel: cfg.realmLabel || '',
    ...(overrides.relation ? { relation: overrides.relation } : {}),
    active: overrides.active !== undefined ? Boolean(overrides.active) : true,
    activationCondition: overrides.activationCondition || '',
    includeElements: overrides.includeElements !== undefined ? Boolean(overrides.includeElements) : true,
    includeMaps: overrides.includeMaps !== undefined ? Boolean(overrides.includeMaps) : true,
    priorityOffset: overrides.priorityOffset ?? 0,
    layerAxioms: cfg.layerAxioms || ''
  };
}

/**
 * Resolves the full Up / Side / Down narrative layer stack for an active story.
 * @param {object|null|undefined} activeStory
 * @param {Array<object>} allStories
 * @param {object} storyFlags
 * @param {Function|null} conditionEvaluator
 * @returns {object}
 */
export function resolveNarrativeLayerStack(
  activeStory,
  allStories = [],
  storyFlags = {},
  conditionEvaluator = null
) {
  const selfCfg = normalizeStoryLayers(activeStory);
  const selfNode = buildLayerNode(activeStory || { id: 'default', projectName: 'Active Story' }, {
    direction: 'self',
    distance: 0,
    active: true,
    priorityOffset: 0
  });

  if (!activeStory?.id) {
    return {
      self: selfNode,
      up: [],
      side: [],
      down: [],
      breadcrumbChain: [selfNode],
      allMountedStoryIds: selfNode.storyId ? [selfNode.storyId] : []
    };
  }

  const byId = buildStoryMap(activeStory, allStories);
  const visited = new Set([activeStory.id]);

  // 1. Walk UP ancestor chain (nearest parent first -> Universe root)
  const up = [];
  if (selfCfg.inheritAncestors !== false) {
    let cursorId = selfCfg.parentStoryId;
    let distance = 1;
    while (cursorId && distance <= selfCfg.maxAncestorDepth) {
      if (visited.has(cursorId)) break;
      const parentStory = byId.get(cursorId);
      if (!parentStory) break;
      visited.add(cursorId);

      const parentCfg = normalizeStoryLayers(parentStory);
      up.push(
        buildLayerNode(parentStory, {
          direction: 'up',
          distance,
          active: true,
          priorityOffset: -10 - (distance - 1) * 2
        })
      );

      if (parentCfg.inheritAncestors === false) break;
      cursorId = parentCfg.parentStoryId;
      distance += 1;
    }
  }

  // 2. Evaluate SIDE parallel / dimensional mounts
  const side = [];
  const seenSide = new Set();
  for (const mount of selfCfg.parallelLayers) {
    if (!mount.storyId || mount.storyId === activeStory.id || seenSide.has(mount.storyId)) continue;
    const targetStory = byId.get(mount.storyId);
    if (!targetStory) continue;
    seenSide.add(mount.storyId);

    const conditionMet =
      !mount.activationCondition ||
      typeof conditionEvaluator !== 'function' ||
      Boolean(conditionEvaluator(mount.activationCondition, storyFlags));
    const isActive = mount.active !== false && conditionMet;

    side.push(
      buildLayerNode(targetStory, {
        direction: 'side',
        distance: 1,
        label: mount.label,
        relation: mount.relation || 'dimension',
        realmType: mount.realmType || normalizeStoryLayers(targetStory).realmType,
        active: isActive,
        activationCondition: mount.activationCondition || '',
        includeElements: mount.includeElements !== false,
        includeMaps: mount.includeMaps !== false,
        priorityOffset: mount.priorityOffset ?? -6
      })
    );
  }

  // 3. Collect DOWN child collections (explicit mounts + reverse parentStoryId matches)
  const down = [];
  const seenDown = new Set();

  for (const mount of selfCfg.childLayers) {
    if (!mount.storyId || mount.storyId === activeStory.id || visited.has(mount.storyId) || seenDown.has(mount.storyId)) {
      continue;
    }
    const childStory = byId.get(mount.storyId);
    if (!childStory) continue;
    seenDown.add(mount.storyId);
    down.push(
      buildLayerNode(childStory, {
        direction: 'down',
        distance: 1,
        label: mount.label,
        active: true,
        includeElements: mount.includeElements !== false,
        includeMaps: mount.includeMaps !== false,
        priorityOffset: -4
      })
    );
  }

  for (const candidate of byId.values()) {
    if (!candidate?.id || candidate.id === activeStory.id || visited.has(candidate.id) || seenDown.has(candidate.id)) {
      continue;
    }
    const candidateCfg = normalizeStoryLayers(candidate);
    if (candidateCfg.parentStoryId === activeStory.id) {
      seenDown.add(candidate.id);
      down.push(
        buildLayerNode(candidate, {
          direction: 'down',
          distance: 1,
          active: true,
          includeElements: true,
          includeMaps: true,
          priorityOffset: -4
        })
      );
    }
  }

  const breadcrumbChain = [...up].reverse().concat([selfNode]);
  const mountedSet = new Set([activeStory.id]);
  for (const d of down) mountedSet.add(d.storyId);
  for (const s of side) {
    if (s.active) mountedSet.add(s.storyId);
  }
  for (const u of up) mountedSet.add(u.storyId);

  return {
    self: selfNode,
    up,
    side,
    down,
    breadcrumbChain,
    allMountedStoryIds: Array.from(mountedSet)
  };
}

function annotateElementWithLayer(elem, layerNode, isReadOnly) {
  return {
    ...elem,
    layerDirection: layerNode.direction,
    sourceLayerId: layerNode.storyId,
    sourceLayerTitle: layerNode.title,
    sourceLayerScale: layerNode.scaleTier,
    sourceLayerRealm: layerNode.realmType,
    layerDistance: layerNode.distance,
    layerPriorityOffset: layerNode.priorityOffset ?? 0,
    isInheritedReadOnly: isReadOnly
  };
}

/**
 * Resolves the effective elements catalog across Self, Down, Active Side, Up, and Public layers
 * with deterministic precedence (self > down > side > up > public) and override shadowing.
 * @param {object} params
 * @returns {Array<object>}
 */
export function resolveLayeredElementsCatalog({
  activeStory = null,
  layerStack = null,
  allElementsCatalog = [],
  publicElementsCatalog = []
} = {}) {
  const activeId = activeStory?.id || null;
  const stack = layerStack || resolveNarrativeLayerStack(activeStory, activeStory ? [activeStory] : []);
  const selfNode = stack.self;

  const allElems = Array.isArray(allElementsCatalog) ? allElementsCatalog : [];
  const pubElems = Array.isArray(publicElementsCatalog) ? publicElementsCatalog : [];

  const merged = new Map();
  const shadowedBaseIds = new Set();

  // 1. SELF layer (elements belonging to active story or unscoped local elements)
  for (const el of allElems) {
    if (!el || !el.id) continue;
    if (!el.storyId || (activeId && el.storyId === activeId)) {
      if (el.overridesElementId) {
        shadowedBaseIds.add(String(el.overridesElementId));
      }
      merged.set(el.id, annotateElementWithLayer(el, selfNode, false));
    }
  }

  // Helper to inject elements from a mounted layer
  const injectLayerElements = (layerNode) => {
    if (!layerNode?.storyId || !layerNode.active || layerNode.includeElements === false) return;
    for (const el of allElems) {
      if (!el || !el.id) continue;
      if (el.storyId !== layerNode.storyId) continue;
      if (merged.has(el.id) || shadowedBaseIds.has(el.id)) continue;
      merged.set(el.id, annotateElementWithLayer(el, layerNode, true));
    }
    for (const pub of pubElems) {
      if (!pub || !pub.id) continue;
      if (pub.storyId !== layerNode.storyId) continue;
      if (merged.has(pub.id) || shadowedBaseIds.has(pub.id)) continue;
      merged.set(pub.id, annotateElementWithLayer(pub, layerNode, true));
    }
  };

  // 2. DOWN layers (sub-stories)
  for (const downLayer of stack.down || []) {
    injectLayerElements(downLayer);
  }

  // 3. SIDE layers (active parallel & dimensional mounts)
  for (const sideLayer of stack.side || []) {
    injectLayerElements(sideLayer);
  }

  // 4. UP layers (nearest parent -> Universe root)
  for (const upLayer of stack.up || []) {
    injectLayerElements(upLayer);
  }

  // 5. Remaining Public Shared elements (not owned by activeStory or already injected layers)
  for (const el of allElems) {
    if (!el || !el.id || el.isPublic !== true) continue;
    if (merged.has(el.id) || shadowedBaseIds.has(el.id)) continue;
    merged.set(el.id, { ...el, isPublicShared: el.isPublicShared ?? true });
  }
  for (const pub of pubElems) {
    if (!pub || !pub.id || pub.isPublic !== true) continue;
    if (merged.has(pub.id) || shadowedBaseIds.has(pub.id)) continue;
    merged.set(pub.id, { ...pub, isPublicShared: true });
  }

  return Array.from(merged.values());
}

/**
 * Resolves maps across active story, mounted Down/Side/Up stories, and independent mapsCatalog.
 * @param {object} params
 * @returns {Array<object>}
 */
export function resolveLayeredMapsCatalog({
  activeStory = null,
  layerStack = null,
  mapsCatalog = [],
  allStories = []
} = {}) {
  const stack = layerStack || resolveNarrativeLayerStack(activeStory, allStories);
  const storyById = buildStoryMap(activeStory, allStories);
  const allMaps = Array.isArray(mapsCatalog) ? mapsCatalog : [];
  const byId = new Map();

  const addMap = (map, layerNode = null, inherited = false) => {
    if (!map || !map.id || byId.has(map.id)) return;
    byId.set(
      map.id,
      layerNode && inherited
        ? {
            ...map,
            layerDirection: layerNode.direction,
            sourceLayerId: layerNode.storyId,
            sourceLayerTitle: layerNode.title,
            isInheritedReadOnly: true
          }
        : map
    );
  };

  // 1. Self embedded maps
  for (const m of activeStory?.maps || []) {
    addMap(m, stack.self, false);
  }

  // 2. Mounted Down -> Active Side -> Up story maps
  const mountedLayers = [
    ...(stack.down || []),
    ...(stack.side || []).filter((s) => s.active),
    ...(stack.up || [])
  ];

  for (const layerNode of mountedLayers) {
    if (!layerNode?.storyId || layerNode.includeMaps === false) continue;
    const story = storyById.get(layerNode.storyId);
    for (const m of story?.maps || []) {
      addMap(m, layerNode, true);
    }
    for (const m of allMaps) {
      if (m?.storyId === layerNode.storyId) {
        addMap(m, layerNode, true);
      }
    }
  }

  // 3. Remaining maps from mapsCatalog
  for (const m of allMaps) {
    addMap(m, null, false);
  }

  return Array.from(byId.values());
}

/**
 * Formats a concise plain-text Markdown summary of the active layer stack & inherited axioms
 * for injection into AIME / Dynamic Story prompts.
 * @param {object|null|undefined} layerStack
 * @returns {string}
 */
export function formatLayerStackSummaryForPrompt(layerStack) {
  if (!layerStack || !layerStack.self) return '';
  const hasHierarchy = (layerStack.up?.length || 0) > 0;
  const activeSide = (layerStack.side || []).filter((s) => s.active);
  const hasDown = (layerStack.down?.length || 0) > 0;
  const hasSelfAxioms = Boolean(layerStack.self?.layerAxioms?.trim());

  if (!hasHierarchy && activeSide.length === 0 && !hasDown && !hasSelfAxioms) {
    return '';
  }

  const lines = [];
  if (layerStack.breadcrumbChain?.length > 0) {
    const chainStr = layerStack.breadcrumbChain
      .map((n) => `${n.title} [${n.scaleTier}${n.realmType && n.realmType !== 'prime' ? `/${n.realmType}` : ''}]`)
      .join(' > ');
    lines.push(`Scale Hierarchy (Root -> Active): ${chainStr}`);
  }

  if (activeSide.length > 0) {
    const sideStr = activeSide
      .map((s) => `${s.title} (${s.relation || 'parallel'}: ${s.realmLabel || s.realmType})`)
      .join('; ');
    lines.push(`Active Parallel / Dimensional Layers: ${sideStr}`);
  }

  if (hasDown) {
    const downStr = layerStack.down.map((d) => `${d.title} [${d.scaleTier}]`).join('; ');
    lines.push(`Mounted Sub-Collections: ${downStr}`);
  }

  // Inherited axioms: root-to-self + active parallel layers
  const axiomNodes = [
    ...[...(layerStack.up || [])].reverse(),
    ...activeSide,
    layerStack.self
  ];
  for (const node of axiomNodes) {
    const axioms = String(node?.layerAxioms || '').trim();
    if (axioms) {
      lines.push(`Layer Axioms [${node.title} · ${node.scaleTier}/${node.realmType}]: ${axioms.slice(0, 320)}`);
    }
  }

  return lines.join('\n');
}
