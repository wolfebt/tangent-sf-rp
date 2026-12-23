/**
 * @file cronicleService.js
 * @description CRONICLE State Management & Scratchpad Service for AIME.
 * Implements the architecture defined in docs/- AIME Scratchpad Integration.md:
 * 1. Evolutionary Lore data model (Personas, World Anvil Locations, Story Weaver Timeline, Working Memory)
 * 2. The Working Copy Protocol (Source Element Preservation via story prefixing)
 * 3. Deterministic State Transition Engine: S(t+1) = E(S_t)
 * 4. 3-Tier Context Injection Pipeline with Guidance Gem translation & token budgeting
 * 5. Asynchronous NLP State Delta Extraction via Gemini Flash
 * 6. Human-as-Sculptor oversight protocol (staged pending deltas)
 */

/**
 * Attempts to fetch content from Local LLM / geminiProxy / Google Generative AI API via BASTION transport
 */
export async function callGeminiApi(apiKey, requestBody, options = {}) {
  const { getGeminiApiKey, fetchGeminiContent } = await import('./bastionService.js');
  const resolvedKey = apiKey || getGeminiApiKey();
  return fetchGeminiContent(resolvedKey, requestBody, options);
}

/**
 * Sanitizes a string to serve as a clean identifier prefix
 */
export function sanitizePrefix(name) {
  if (!name) return 'story';
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]/g, '_')
    .replace(/_+/g, '_');
}

/**
 * Creates a blank, fully structured CRONICLE state container
 */
export function createDefaultCronicleState(projectName = 'Tangent Story') {
  const prefix = sanitizePrefix(projectName);
  return {
    version: 1,
    storyPrefix: prefix,
    updatedAt: new Date().toISOString(),
    workingMemory: {
      activeLocationId: null,
      activePersonaIds: [],
      immediateObjective: 'Establish perimeter and assess primary threat.',
      unresolvedConflicts: 'Tension between rival factions; pending telemetry breach.',
      ephemeralNotes: ''
    },
    personas: {},
    locations: {},
    timeline: [],
    workingCopies: {},
    pendingDeltas: []
  };
}

/**
 * Deep-clones plain JSON-compatible objects/arrays safely without mutating sources.
 */
function deepCloneSafe(val) {
  if (val === null || typeof val !== 'object') return val;
  if (Array.isArray(val)) return val.map((item) => deepCloneSafe(item));
  const out = {};
  for (const [k, v] of Object.entries(val)) {
    out[k] = deepCloneSafe(v);
  }
  return out;
}

function normalizeElementScope(element, baseType) {
  const explicit = element.scope || element.lorebook?.scope || element.fields?.scope;
  if (explicit === 'global' || explicit === 'scene' || explicit === 'entity') {
    return explicit;
  }
  if (
    baseType.includes('scene') ||
    baseType.includes('setting') ||
    baseType.includes('location') ||
    baseType.includes('world')
  ) {
    return 'scene';
  }
  return 'entity';
}

function normalizeTriggerList(element) {
  const fields = element.fields || {};
  const lorebook = element.lorebook || {};
  const rawSources = [
    element.triggers,
    lorebook.triggers,
    lorebook.primaryTriggers,
    fields.triggers,
    fields.primaryTriggers,
    fields.keywords,
    element.keywords
  ];
  const merged = [];
  const seen = new Set();
  const pushToken = (tok) => {
    const clean = String(tok || '').trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(clean);
    }
  };
  for (const src of rawSources) {
    if (!src) continue;
    if (Array.isArray(src)) {
      src.forEach(pushToken);
    } else if (typeof src === 'string') {
      src.split(',').forEach(pushToken);
    }
  }
  if (element.title) pushToken(element.title);
  if (element.name && element.name !== element.title) pushToken(element.name);
  return merged;
}

/**
 * Working Copy Protocol: Clones a source element into a story-prefixed Working Copy.
 * Preserves the original source element in the compendium/catalog while binding the
 * mutable copy to the active narrative (`dbmSyncStatus: "standalone"`).
 */
export function cloneToWorkingCopy(element, storyName = 'story') {
  if (!element || !element.id) return null;
  const prefix = sanitizePrefix(storyName);
  const cleanSourceId = element.id.replace(/^(elem_|persona_|loc_|item_)/, '');
  const workingCopyId = `${prefix}_${cleanSourceId}`;

  const rawFields = deepCloneSafe(element.fields || {});
  delete rawFields.dbmRef;
  delete rawFields.dbmId;
  delete rawFields.dbmCategory;

  const baseType = (element.type || 'Custom').toLowerCase();
  const scope = normalizeElementScope(element, baseType);
  const triggers = normalizeTriggerList(element);
  const triggerRegex = String(
    element.triggerRegex ?? element.lorebook?.triggerRegex ?? rawFields.triggerRegex ?? ''
  ).trim();
  const rawSticky = element.stickyTurns ?? element.lorebook?.stickyTurns ?? rawFields.stickyTurns;
  const stickyTurns = Number.isFinite(Number(rawSticky)) && Number(rawSticky) >= 0
    ? Math.floor(Number(rawSticky))
    : 4;
  const rawCooldown = element.cooldown ?? element.lorebook?.cooldown ?? element.lorebook?.cooldownTurns ?? rawFields.cooldown;
  const cooldown = Number.isFinite(Number(rawCooldown)) && Number(rawCooldown) >= 0
    ? Math.floor(Number(rawCooldown))
    : 0;
  const rawPriority = element.priority ?? element.lorebook?.priority ?? rawFields.loreScanPriority;
  const priority = Number.isFinite(Number(rawPriority)) ? Number(rawPriority) : 50;

  const clonedLorebook = deepCloneSafe(element.lorebook || {});
  const workingCopy = {
    id: workingCopyId,
    sourceElementId: element.id,
    storyPrefix: prefix,
    dbmSyncStatus: 'standalone',
    clonedAt: new Date().toISOString(),
    title: element.title || element.name || 'Untitled Working Copy',
    type: element.type || 'Persona',
    content: element.content || '',
    description: element.description || rawFields.description || '',
    scope,
    triggers,
    triggerRegex,
    stickyTurns,
    cooldown,
    priority,
    fields: rawFields,
    lorebook: {
      ...clonedLorebook,
      scope,
      triggers,
      primaryTriggers: Array.isArray(clonedLorebook.primaryTriggers)
        ? clonedLorebook.primaryTriggers
        : triggers,
      triggerRegex,
      stickyTurns,
      cooldown,
      priority
    },
    ...(element.guidance ? { guidance: deepCloneSafe(element.guidance) } : {}),
    ...(element.assetHub ? { assetHub: deepCloneSafe(element.assetHub) } : {}),
    ...(element.tags ? { tags: deepCloneSafe(element.tags) } : {}),
    ...(element.customFields ? { customFields: deepCloneSafe(element.customFields) } : {}),
    ...(element.layerDirection ? { layerDirection: element.layerDirection } : {}),
    ...(element.sourceLayerId ? { sourceLayerId: element.sourceLayerId } : {}),
    ...(element.sourceLayerTitle ? { sourceLayerTitle: element.sourceLayerTitle } : {}),
    ...(element.sourceLayerScale ? { sourceLayerScale: element.sourceLayerScale } : {}),
    ...(element.sourceLayerRealm ? { sourceLayerRealm: element.sourceLayerRealm } : {}),
    ...(element.layerDistance !== undefined ? { layerDistance: element.layerDistance } : {}),
    ...(element.layerPriorityOffset !== undefined ? { layerPriorityOffset: element.layerPriorityOffset } : {}),
    ...(element.layerSyncStatus ? { layerSyncStatus: element.layerSyncStatus } : {}),
    ...(element.overridesElementId ? { overridesElementId: element.overridesElementId } : {})
  };

  if (baseType.includes('persona') || baseType.includes('character') || baseType.includes('npc')) {
    workingCopy.personaState = {
      id: workingCopyId,
      name: element.title || element.name || 'Unknown Entity',
      role: rawFields.role || rawFields['char-archetype'] || 'Operator',
      current_status: 'active',
      base_physical_stats: {
        str: Number(rawFields.Strength || rawFields.STR || 2),
        dex: Number(rawFields.Agility || rawFields.DEX || 2),
        int: Number(rawFields.Intellect || rawFields.INT || 2),
        hp: Number(rawFields.hp || 30),
        maxHp: Number(rawFields.maxHp || 30)
      },
      active_inventory: Array.isArray(rawFields.inventory) ? [...rawFields.inventory] : (rawFields.equipment ? [rawFields.equipment] : []),
      relationship_matrix: { ...(rawFields.relationships || {}) },
      dynamic_psychological_traits: Array.isArray(rawFields.psychological_traits) ? [...rawFields.psychological_traits] : [],
      acquired_physical_traits: Array.isArray(rawFields.physical_traits) ? [...rawFields.physical_traits] : []
    };
  } else if (baseType.includes('location') || baseType.includes('world') || baseType.includes('scene')) {
    workingCopy.locationState = {
      id: workingCopyId,
      name: element.title || element.name || 'Unknown Sector',
      current_geospatial_state: rawFields.geospatial_state || 'thriving',
      economic_modifiers: Array.isArray(rawFields.economic_modifiers) ? [...rawFields.economic_modifiers] : [],
      environmental_hazards: Array.isArray(rawFields.environmental_hazards) ? [...rawFields.environmental_hazards] : (rawFields.hazards ? [rawFields.hazards] : []),
      occupant_lists: Array.isArray(rawFields.occupants) ? [...rawFields.occupants] : [],
      faction_control: rawFields.faction_control || rawFields.faction || 'Neutral / Unclaimed'
    };
  }

  return workingCopy;
}

/**
 * Clones an entire elements catalog into standalone campaign-local working copies.
 * Never mutates the source catalog or any source records.
 */
export function cloneCampaignWorkingCopies(elementsCatalog = [], storyName = 'story') {
  if (!Array.isArray(elementsCatalog)) return [];
  const seen = new Set();
  const copies = [];
  for (const elem of elementsCatalog) {
    if (!elem || !elem.id) continue;
    const copy = cloneToWorkingCopy(elem, storyName);
    if (copy && !seen.has(copy.id)) {
      seen.add(copy.id);
      copies.push(copy);
    }
  }
  return copies;
}

/**
 * Resolves a persona or location key in a CRONICLE map by exact key, sourceElementId,
 * normalized name, or comma-separated alias.
 */
export function resolveCronicleEntityKey(entityMap = {}, entityRef = '') {
  if (!entityMap || typeof entityMap !== 'object' || !entityRef) return null;
  const refStr = String(entityRef).trim();
  if (!refStr) return null;

  if (entityMap[refStr]) return refStr;

  const lower = refStr.toLowerCase();
  const norm = lower.replace(/[^a-z0-9]/g, '');

  for (const [key, entry] of Object.entries(entityMap)) {
    if (!entry || typeof entry !== 'object') continue;
    if (key.toLowerCase() === lower) return key;
    if (String(entry.sourceElementId || '').trim().toLowerCase() === lower) return key;
    const entryName = String(entry.name || entry.title || '').trim().toLowerCase();
    if (entryName && (entryName === lower || (norm && entryName.replace(/[^a-z0-9]/g, '') === norm))) {
      return key;
    }
    const rawAliases = entry.aliases || entry.fields?.aliases;
    if (rawAliases) {
      const aliasArr = Array.isArray(rawAliases)
        ? rawAliases
        : String(rawAliases).split(',').map((s) => s.trim());
      if (aliasArr.some((a) => a && a.toLowerCase() === lower)) {
        return key;
      }
    }
  }
  return null;
}

/**
 * Deterministic State Transition Engine: S(t+1) = E(S_t)
 * Applies a single delta event to mutate the CRONICLE state predictably.
 */
export function applyCronicleDelta(currentCronicle, delta) {
  if (!currentCronicle) return currentCronicle;
  if (!delta || !delta.action) return currentCronicle;

  const nextState = {
    ...currentCronicle,
    personas: { ...currentCronicle.personas },
    locations: { ...currentCronicle.locations },
    timeline: [...(currentCronicle.timeline || [])],
    workingMemory: { ...(currentCronicle.workingMemory || {}) },
    pendingDeltas: (currentCronicle.pendingDeltas || []).filter(d => d.id !== delta.id),
    updatedAt: new Date().toISOString()
  };

  const { entityId, action, target, value } = delta;
  const resolvedPersonaKey = resolveCronicleEntityKey(nextState.personas, entityId);
  const resolvedLocationKey = resolveCronicleEntityKey(nextState.locations, entityId);

  switch (action) {
    // ── PERSONA STATE MUTATIONS ──
    case 'update_status': {
      if (resolvedPersonaKey && nextState.personas[resolvedPersonaKey]) {
        nextState.personas[resolvedPersonaKey] = {
          ...nextState.personas[resolvedPersonaKey],
          current_status: String(value || target || 'active').toLowerCase()
        };
      }
      break;
    }

    case 'add_trait': {
      if (resolvedPersonaKey && nextState.personas[resolvedPersonaKey]) {
        const p = nextState.personas[resolvedPersonaKey];
        const traitType = (target === 'physical' || target === 'injury') ? 'acquired_physical_traits' : 'dynamic_psychological_traits';
        const existing = p[traitType] || [];
        const traitValue = String(value || '').trim();
        if (traitValue && !existing.includes(traitValue)) {
          nextState.personas[resolvedPersonaKey] = {
            ...p,
            [traitType]: [...existing, traitValue]
          };
        }
      }
      break;
    }

    case 'remove_trait': {
      if (resolvedPersonaKey && nextState.personas[resolvedPersonaKey]) {
        const p = nextState.personas[resolvedPersonaKey];
        const traitType = (target === 'physical' || target === 'injury') ? 'acquired_physical_traits' : 'dynamic_psychological_traits';
        const existing = p[traitType] || [];
        const traitValue = String(value || '').trim();
        nextState.personas[resolvedPersonaKey] = {
          ...p,
          [traitType]: existing.filter(t => t.toLowerCase() !== traitValue.toLowerCase())
        };
      }
      break;
    }

    case 'add_item': {
      if (resolvedPersonaKey && nextState.personas[resolvedPersonaKey]) {
        const p = nextState.personas[resolvedPersonaKey];
        const inv = p.active_inventory || [];
        const itemVal = String(value || target || '').trim();
        if (itemVal && !inv.includes(itemVal)) {
          nextState.personas[resolvedPersonaKey] = {
            ...p,
            active_inventory: [...inv, itemVal]
          };
        }
      }
      break;
    }

    case 'remove_item': {
      if (resolvedPersonaKey && nextState.personas[resolvedPersonaKey]) {
        const p = nextState.personas[resolvedPersonaKey];
        const inv = p.active_inventory || [];
        const itemVal = String(value || target || '').trim();
        nextState.personas[resolvedPersonaKey] = {
          ...p,
          active_inventory: inv.filter(i => i.toLowerCase() !== itemVal.toLowerCase())
        };
      }
      break;
    }

    case 'set_relationship':
    case 'update_relationship': {
      if (resolvedPersonaKey && nextState.personas[resolvedPersonaKey] && target) {
        const p = nextState.personas[resolvedPersonaKey];
        const currentMatrix = p.relationship_matrix || {};
        const resolvedTargetKey = resolveCronicleEntityKey(nextState.personas, target) || target;
        const currentVal = Number(currentMatrix[resolvedTargetKey] ?? currentMatrix[target] ?? 0);
        const numericVal = typeof value === 'number'
          ? value
          : (typeof value === 'string' && value.trim() !== '' && !isNaN(Number(value)) ? Number(value) : null);
        let newVal = currentVal;
        if (numericVal !== null && Number.isFinite(numericVal)) {
          const isSetMode = action === 'set_relationship' || delta.mode === 'set';
          newVal = Math.max(-100, Math.min(100, isSetMode ? numericVal : currentVal + numericVal));
        }
        nextState.personas[resolvedPersonaKey] = {
          ...p,
          relationship_matrix: {
            ...currentMatrix,
            [resolvedTargetKey]: newVal
          }
        };
      }
      break;
    }

    // ── WORLD ANVIL LOCATION MUTATIONS ──
    case 'update_location_state': {
      if (resolvedLocationKey && nextState.locations[resolvedLocationKey]) {
        const loc = nextState.locations[resolvedLocationKey];
        const validStates = ['thriving', 'under_siege', 'ruined', 'rebuilding'];
        const stateVal = String(value || target || '').toLowerCase();
        if (validStates.includes(stateVal)) {
          nextState.locations[resolvedLocationKey] = {
            ...loc,
            current_geospatial_state: stateVal
          };
        }
      }
      break;
    }

    case 'add_hazard': {
      if (resolvedLocationKey && nextState.locations[resolvedLocationKey]) {
        const loc = nextState.locations[resolvedLocationKey];
        const hazards = loc.environmental_hazards || [];
        const hazardVal = String(value || target || '').trim();
        if (hazardVal && !hazards.includes(hazardVal)) {
          nextState.locations[resolvedLocationKey] = {
            ...loc,
            environmental_hazards: [...hazards, hazardVal]
          };
        }
      }
      break;
    }

    case 'remove_hazard': {
      if (resolvedLocationKey && nextState.locations[resolvedLocationKey]) {
        const loc = nextState.locations[resolvedLocationKey];
        const hazards = loc.environmental_hazards || [];
        const hazardVal = String(value || target || '').trim();
        nextState.locations[resolvedLocationKey] = {
          ...loc,
          environmental_hazards: hazards.filter(h => h.toLowerCase() !== hazardVal.toLowerCase())
        };
      }
      break;
    }

    case 'set_occupants': {
      if (resolvedLocationKey && nextState.locations[resolvedLocationKey]) {
        const loc = nextState.locations[resolvedLocationKey];
        const occupantList = Array.isArray(value) ? value : (Array.isArray(target) ? target : [value || target].filter(Boolean));
        nextState.locations[resolvedLocationKey] = {
          ...loc,
          occupant_lists: occupantList
        };
      }
      break;
    }

    // ── STORY WEAVER TIMELINE MUTATIONS ──
    case 'add_timeline_event': {
      const newEvent = {
        id: `tl_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        timestamp: new Date().toISOString(),
        sceneTitle: delta.sceneTitle || target || 'Episodic Milestone',
        summary: String(value || delta.explanation || 'Consequential milestone logged.'),
        involved_entities: Array.isArray(delta.involved_entities) ? delta.involved_entities : (entityId ? [entityId] : []),
        consequences: delta.consequences || ''
      };
      nextState.timeline.push(newEvent);
      break;
    }

    // ── WORKING MEMORY / SCENE SCRATCHPAD MUTATIONS ──
    case 'update_working_memory': {
      nextState.workingMemory = {
        ...nextState.workingMemory,
        ...(typeof value === 'object' ? value : { immediateObjective: String(value || '') })
      };
      break;
    }

    default:
      console.warn(`[CronicleService] Unknown delta action: "${action}"`);
  }

  return nextState;
}

/**
 * Applies a batch of deltas in sequence
 */
export function applyBatchDeltas(cronicleState, deltas = []) {
  return deltas.reduce((state, delta) => applyCronicleDelta(state, delta), cronicleState);
}

/**
 * 3-Tier Context Injection Pipeline
 * Translates rigid CRONICLE state into natural-language "Guidance Gems" and Content Restraints
 * with mathematical token budgeting.
 *
 * Tier 1 (Mandatory - 50% budget):
 *   - Active location & current environmental hazards
 *   - Active personas: current physical status, active injuries, equipped gear
 *   - Immediate quest objective
 * Tier 2 (Relevant - 30% budget):
 *   - Relational matrices between currently present characters
 *   - Up to 3 most recent chronological timeline events from Story Weaver
 * Tier 3 (Flavor - 20% budget):
 *   - Broader world state, economic modifiers, distant history summary
 */
function truncateToCharBudget(text, maxChars) {
  if (!text || text.length <= maxChars) return text;
  if (maxChars <= 32) return text.slice(0, Math.max(0, maxChars));
  return `${text.slice(0, maxChars - 18).trimEnd()}\n... [budget capped]`;
}

export function formatCronicleContextForAIME(cronicle, options = {}) {
  if (!cronicle) return '';

  const opts = typeof options === 'number' ? { maxTokens: options } : (options || {});
  const operatorSafe = Boolean(opts.operatorSafe);

  const { workingMemory, personas = {}, locations = {}, timeline = [], calendar } = cronicle;
  if (!workingMemory) return '';

  const maxTokens = Number.isFinite(Number(opts.maxTokens)) && Number(opts.maxTokens) > 0
    ? Number(opts.maxTokens)
    : 1200;
  const totalCharBudget = Math.max(400, Math.round(maxTokens * 4));
  const tier1Budget = Math.floor(totalCharBudget * 0.5);
  const tier2Budget = Math.floor(totalCharBudget * 0.3);
  const tier3Budget = Math.max(120, totalCharBudget - tier1Budget - tier2Budget);

  const activeLocId = workingMemory.activeLocationId;
  const activePersonaIds = workingMemory.activePersonaIds || [];
  const activeLocation = activeLocId ? locations[activeLocId] : null;
  const activePersonas = activePersonaIds
    .map(id => personas[id])
    .filter(p => p && (!operatorSafe || (!p.isHidden && !p.isGmOnly)));

  const sections = [];

  // ══════════════════════════════════════════════════════════════════
  // TIER 1: MANDATORY REALITY CONSTRAINTS (50% Token Allocation)
  // ══════════════════════════════════════════════════════════════════
  const tier1Lines = [
    '=== [CRONICLE TIER 1: MANDATORY NARRATIVE CONSTRAINTS] ===',
    `IMMEDIATE OBJECTIVE: "${workingMemory.immediateObjective || 'Engage narrative context.'}"`
  ];

  if (calendar?.currentDate) {
    const cd = calendar.currentDate;
    const dateStr = `${cd.eraName ? `${cd.eraName} ` : ''}Year ${cd.year ?? 1}, Month ${cd.month ?? 1}, Day ${cd.day ?? 1}`;
    tier1Lines.push(`CAMPAIGN DATE: ${dateStr}`);
  }

  if (activeLocation) {
    tier1Lines.push(`ACTIVE LOCATION: "${activeLocation.name}" [State: ${activeLocation.current_geospatial_state.toUpperCase()}]`);
    if (activeLocation.environmental_hazards && activeLocation.environmental_hazards.length > 0) {
      tier1Lines.push(`CRITICAL ENVIRONMENTAL HAZARDS: ${activeLocation.environmental_hazards.join(', ')} (Must manifest physically in prose)`);
    }
    if (activeLocation.faction_control) {
      tier1Lines.push(`LOCAL FACTION SOVEREIGNTY: ${activeLocation.faction_control}`);
    }
  }

  if (activePersonas.length > 0) {
    tier1Lines.push('ACTIVE ENTITIES PRESENT:');
    activePersonas.forEach(p => {
      const rawStatus = String(p.current_status || p.current_condition_or_status || 'active');
      const statusAlert = rawStatus !== 'active' ? ` [CRITICAL STATUS: ${rawStatus.toUpperCase()}]` : '';
      const injuries = p.acquired_physical_traits && p.acquired_physical_traits.length > 0
        ? ` | Physical Injuries/Conditions: [${p.acquired_physical_traits.join(', ')}]`
        : '';
      const psych = p.dynamic_psychological_traits && p.dynamic_psychological_traits.length > 0
        ? ` | Psychological State: [${p.dynamic_psychological_traits.join(', ')}]`
        : '';
      const gear = p.active_inventory && p.active_inventory.length > 0
        ? ` | Carried Items: [${p.active_inventory.join(', ')}]`
        : '';
      tier1Lines.push(`  * ${p.name} (${p.role})${statusAlert}${injuries}${psych}${gear}`);
    });
  }

  if (workingMemory.unresolvedConflicts) {
    tier1Lines.push(`UNRESOLVED IMMEDIATE CONFLICTS: ${workingMemory.unresolvedConflicts}`);
  }

  if (!operatorSafe && workingMemory.ephemeralNotes && String(workingMemory.ephemeralNotes).trim()) {
    tier1Lines.push(`WORKING MEMORY NOTES: ${String(workingMemory.ephemeralNotes).trim()}`);
  }

  sections.push(truncateToCharBudget(tier1Lines.join('\n'), tier1Budget));

  // ══════════════════════════════════════════════════════════════════
  // TIER 2: RELEVANT DYNAMICS & RECENT CAUSALITY (30% Token Allocation)
  // ══════════════════════════════════════════════════════════════════
  const tier2Lines = ['=== [CRONICLE TIER 2: RELATIONAL DYNAMICS & EPISODIC CAUSALITY] ==='];

  // Inter-entity relationship matrices
  if (activePersonas.length > 1) {
    const relLines = [];
    for (let i = 0; i < activePersonas.length; i++) {
      for (let j = 0; j < activePersonas.length; j++) {
        if (i === j) continue;
        const p1 = activePersonas[i];
        const p2 = activePersonas[j];
        const score = p1.relationship_matrix ? p1.relationship_matrix[p2.id] : undefined;
        if (score !== undefined) {
          const disposition = score <= -50 ? 'Lethal Hostility' : score < 0 ? 'Suspicion/Friction' : score >= 50 ? 'Deep Loyalty' : 'Cautious Alliance';
          relLines.push(`  * ${p1.name} -> ${p2.name}: Affinity ${score > 0 ? '+' : ''}${score} (${disposition})`);
        }
      }
    }
    if (relLines.length > 0) {
      tier2Lines.push('INTER-CHARACTER DISPOSITION MATRIX:\n' + relLines.join('\n'));
    }
  }

  // Recent Story Weaver timeline events (last 3)
  const visibleTimeline = operatorSafe
    ? (timeline || []).filter(evt => evt && !evt.isHidden && !evt.isGmOnly)
    : (timeline || []);
  if (visibleTimeline.length > 0) {
    const recentEvents = visibleTimeline.slice(-3);
    tier2Lines.push('RECENT ESTABLISHED CHRONOLOGICAL ANTECEDENTS:');
    recentEvents.forEach(evt => {
      tier2Lines.push(`  - [${evt.sceneTitle}]: ${evt.summary}`);
    });
  }

  if (tier2Lines.length > 1) {
    sections.push(truncateToCharBudget(tier2Lines.join('\n'), tier2Budget));
  }

  // ══════════════════════════════════════════════════════════════════
  // TIER 3: WORLD CONTEXT & ATMOSPHERE (20% Token Allocation)
  // ══════════════════════════════════════════════════════════════════
  const tier3Lines = ['=== [CRONICLE TIER 3: MACRO WORLD CONTEXT] ==='];
  if (activeLocation?.economic_modifiers && activeLocation.economic_modifiers.length > 0) {
    tier3Lines.push(`Economic Climate: ${activeLocation.economic_modifiers.join(', ')}`);
  }
  if (timeline.length > 3) {
    const olderEventsCount = timeline.length - 3;
    tier3Lines.push(`Historical Antecedents: ${olderEventsCount} earlier milestone(s) documented in campaign archive.`);
  }

  if (tier3Lines.length > 1) {
    sections.push(truncateToCharBudget(tier3Lines.join('\n'), tier3Budget));
  }

  return truncateToCharBudget(sections.join('\n\n'), totalCharBudget);
}

/**
 * Natural Language Processing (NLP) State Delta Extractor
 * Uses Gemini Flash as a deterministic logic parser to map generated/accepted prose
 * against the current CRONICLE state and extract structured JSON delta events.
 */
export async function extractNarrativeDeltas({
  prose,
  cronicle,
  apiKey = '',
  model = 'gemini-3.8-flash'
}) {
  if (!prose || !prose.trim()) return [];

  const knownPersonas = Object.values(cronicle?.personas || {}).map(p => ({
    id: p.id,
    name: p.name,
    status: p.current_status,
    traits: [...(p.acquired_physical_traits || []), ...(p.dynamic_psychological_traits || [])],
    inventory: p.active_inventory || []
  }));

  const knownLocations = Object.values(cronicle?.locations || {}).map(l => ({
    id: l.id,
    name: l.name,
    state: l.current_geospatial_state,
    hazards: l.environmental_hazards || []
  }));

  const extractionPrompt = `You are the CRONICLE State Delta Logic Parser for the Tangent SF RP Pair-Author RPG Engine.
Your SOLE task is to analyze the provided narrative prose against the established state baseline, and mathematically extract concrete state transitions (Delta Events).

Baseline Entities:
Personas: ${JSON.stringify(knownPersonas)}
Locations: ${JSON.stringify(knownLocations)}

Narrative Prose to Analyze:
"""
${prose.trim()}
"""

INSTRUCTIONS:
1. Identify all concrete changes:
   - Persona physical injury or trait acquired/healed ('add_trait' / 'remove_trait' with target: 'physical')
   - Psychological shift like paranoia, grief, trauma ('add_trait' / 'remove_trait' with target: 'psychological')
   - Items gained, discarded, or transferred ('add_item' / 'remove_item')
   - Vital status changes: active, injured, unconscious, deceased ('update_status')
   - Relationship changes: shifts in trust or hostility (-100 to +100 delta) ('update_relationship')
   - Location state changes: thriving, under_siege, ruined, rebuilding ('update_location_state')
   - Environmental hazards introduced or dispelled ('add_hazard' / 'remove_hazard')
   - Significant narrative milestone reached ('add_timeline_event')
2. Output STRICTLY a JSON array of DeltaEvent objects. No markdown explanations outside the JSON.

JSON Schema format:
[
  {
    "entityId": "string (entity ID or name)",
    "action": "update_status" | "add_trait" | "remove_trait" | "add_item" | "remove_item" | "update_relationship" | "update_location_state" | "add_hazard" | "remove_hazard" | "add_timeline_event",
    "target": "string (trait category, target entity, or item name)",
    "value": "string or number (trait name, new status, or affinity score)",
    "explanation": "concise 1-sentence explanation of why this delta was deduced"
  }
]

If no state transitions occurred, return an empty array: []`;

  try {
    const requestBody = {
      systemInstruction: {
        parts: [{ text: "You are a deterministic entity and state delta parser. Respond ONLY in valid JSON." }]
      },
      contents: [
        {
          role: "user",
          parts: [{ text: extractionPrompt }]
        }
      ],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: "application/json"
      }
    };

    const rawResponse = await callGeminiApi(apiKey, requestBody, { preferredModel: model });
    const responseText = typeof rawResponse === 'string'
      ? rawResponse
      : (rawResponse?.candidates?.[0]?.content?.parts?.map(p => p?.text || '').join('') || '');
    if (!responseText) return [];

    const cleanJson = responseText
      .replace(/```json/gi, '')
      .replace(/```/gi, '')
      .trim();

    const parsed = JSON.parse(cleanJson);
    if (!Array.isArray(parsed)) return [];

    return parsed.map((item, idx) => ({
      id: `delta_${Date.now()}_${idx}_${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      entityId: item.entityId || 'general',
      action: item.action,
      target: item.target || '',
      value: item.value || '',
      explanation: item.explanation || 'Extracted from recent narrative prose.'
    }));
  } catch (err) {
    console.warn('[CronicleService] State delta extraction fallback triggered:', err.message);
    const fallbackDeltas = [];
    const lowerProse = prose.toLowerCase();
    const firstPersona = knownPersonas[0];
    const firstLoc = knownLocations[0];

    if (firstPersona && /\b(wounded|injured|bleeding|burned|fractured|scarred|limping)\b/i.test(lowerProse)) {
      const match = lowerProse.match(/\b(wounded|injured|bleeding|burned|fractured|scarred|limping)\b/i);
      fallbackDeltas.push({
        id: `delta_${Date.now()}_0_heur`,
        timestamp: new Date().toISOString(),
        entityId: firstPersona.id,
        action: 'add_trait',
        target: 'physical',
        value: `Combat Wound (${match[1]})`,
        explanation: `Heuristic extraction detected physical trauma ("${match[1]}") in narrative prose.`
      });
    }

    if (firstLoc && /\b(plasma leak|radiation|toxic smoke|hull breach|fire|depressurization)\b/i.test(lowerProse)) {
      const match = lowerProse.match(/\b(plasma leak|radiation|toxic smoke|hull breach|fire|depressurization)\b/i);
      fallbackDeltas.push({
        id: `delta_${Date.now()}_1_heur`,
        timestamp: new Date().toISOString(),
        entityId: firstLoc.id,
        action: 'add_hazard',
        target: 'hazard',
        value: match[1],
        explanation: `Heuristic extraction detected environmental hazard ("${match[1]}") in narrative prose.`
      });
    }

    return fallbackDeltas;
  }
}

/**
 * Exports the entire CRONICLE as clean Markdown
 */
export function exportCronicleToMarkdown(cronicle) {
  if (!cronicle) return '# CRONICLE: Empty';

  const { projectName = 'Tangent Universe', storyPrefix, workingMemory, personas = {}, locations = {}, timeline = [] } = cronicle;

  let md = `# CRONICLE: SINGLE SOURCE OF TRUTH\n`;
  md += `**Project:** ${projectName} | **Story Prefix:** \`${storyPrefix}\` | **Updated:** ${cronicle.updatedAt || new Date().toISOString()}\n\n`;

  md += `## 🧠 Working Memory & Active Scene\n`;
  md += `- **Active Location ID:** \`${workingMemory?.activeLocationId || 'None'}\`\n`;
  md += `- **Active Personas:** ${workingMemory?.activePersonaIds?.length ? workingMemory.activePersonaIds.map(id => `\`${id}\``).join(', ') : 'None'}\n`;
  md += `- **Immediate Objective:** ${workingMemory?.immediateObjective || 'None'}\n`;
  md += `- **Unresolved Conflicts:** ${workingMemory?.unresolvedConflicts || 'None'}\n\n`;

  md += `## 👤 Persona Matrix (${Object.keys(personas).length})\n`;
  if (Object.keys(personas).length === 0) {
    md += `*No personas registered in active chronicle.*\n\n`;
  } else {
    Object.values(personas).forEach(p => {
      md += `### ${p.name} (\`${p.id}\`)\n`;
      md += `- **Role:** ${p.role || 'Operator'} | **Status:** \`${p.current_status || 'active'}\`\n`;
      md += `- **Inventory:** ${p.active_inventory?.length ? p.active_inventory.join(', ') : 'None'}\n`;
      md += `- **Physical Traits / Wounds:** ${p.acquired_physical_traits?.length ? p.acquired_physical_traits.join(', ') : 'None'}\n`;
      md += `- **Psychological Traits:** ${p.dynamic_psychological_traits?.length ? p.dynamic_psychological_traits.join(', ') : 'None'}\n`;
      if (p.relationship_matrix && Object.keys(p.relationship_matrix).length > 0) {
        md += `- **Relationships:** ${Object.entries(p.relationship_matrix).map(([k, v]) => `${k}: ${v > 0 ? '+' : ''}${v}`).join(', ')}\n`;
      }
      md += `\n`;
    });
  }

  md += `## 🌍 World Anvil & Locations (${Object.keys(locations).length})\n`;
  if (Object.keys(locations).length === 0) {
    md += `*No locations registered in active chronicle.*\n\n`;
  } else {
    Object.values(locations).forEach(l => {
      md += `### ${l.name} (\`${l.id}\`)\n`;
      md += `- **Geospatial State:** \`${l.current_geospatial_state || 'thriving'}\`\n`;
      md += `- **Faction Sovereignty:** ${l.faction_control || 'Neutral'}\n`;
      md += `- **Environmental Hazards:** ${l.environmental_hazards?.length ? l.environmental_hazards.join(', ') : 'None'}\n`;
      md += `- **Current Occupants:** ${l.occupant_lists?.length ? l.occupant_lists.join(', ') : 'None'}\n\n`;
    });
  }

  md += `## 📜 Story Weaver Timeline (${timeline.length} Milestones)\n`;
  if (timeline.length === 0) {
    md += `*Timeline ledger is empty.*\n`;
  } else {
    timeline.forEach((evt, idx) => {
      md += `### ${idx + 1}. ${evt.sceneTitle} (${new Date(evt.timestamp).toLocaleDateString()})\n`;
      md += `${evt.summary}\n`;
      if (evt.involved_entities?.length) {
        md += `- **Entities Involved:** ${evt.involved_entities.join(', ')}\n`;
      }
      md += `\n`;
    });
  }

  return md;
}
