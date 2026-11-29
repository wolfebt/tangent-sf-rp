/**
 * @file vttModuleCompilerService.js
 * @description Master compilation service for ADE STAGE.
 * Compiles a StageManifest, associated Map, Scenarios, and Elements into an executable VTT bundle.
 * Enforces manifest-only architecture: map assets remain pristine and untouched.
 */

import { v4 as uuidv4 } from 'uuid';
import { adeElementToStageToken, adeElementToInteractiveObject } from '../../../utils/storyAssetAdapter.js';
import { normalizeElementType } from '../ElementForge/elementSchemas.js';
import { createSceneRegion } from '../../../engine/cartography/SceneRegionManager.ts';
import { VttModuleCompilerService, VttModuleCompiler } from '../../../services/vttModuleCompilerService.js';

export { VttModuleCompilerService, VttModuleCompiler };

/**
 * Computes a deterministic integer offset in [-range, +range] from a seed string.
 */
function deterministicOffset(seedStr, range = 30) {
  let hash = 2166136261;
  const str = String(seedStr || 'seed');
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const norm = ((hash >>> 0) % 10001) / 10000;
  return Math.round((norm * 2 - 1) * range);
}

/**
 * Validates a StageManifest for integrity before compilation.
 */
export function validateStageManifest(manifest, mapAsset, storyAsset) {
  const errors = [];
  const warnings = [];

  if (!manifest) {
    errors.push('No StageManifest provided for compilation.');
    return { valid: false, errors, warnings };
  }

  if (!manifest.mapId) {
    errors.push('Stage is missing a bound Map Asset.');
  } else if (!mapAsset) {
    warnings.push(`Referenced map "${manifest.mapId}" was not found in catalog; fallback map will be used.`);
  }

  if (!manifest.storyId && (!manifest.scenarioIds || manifest.scenarioIds.length === 0)) {
    warnings.push('Stage has no bound Story scenario; runtime will operate in free tactical mode.');
  }

  // Check for orphan triggers
  const anchorIds = new Set((manifest.anchors || []).map(a => a.id));
  for (const trigger of manifest.triggers || []) {
    if (!anchorIds.has(trigger.anchorId)) {
      warnings.push(`Trigger "${trigger.name || trigger.id}" refers to missing anchor "${trigger.anchorId}".`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
}

function stripStageManaged(list) {
  return Array.isArray(list) ? list.filter((item) => !item?.stageManaged) : [];
}

/**
 * Compiles a StageManifest and external assets into an executable runtime bundle.
 * @param {Object} options
 * @param {import('./stageTypes').StageManifest} options.manifest
 * @param {Object} options.mapAsset - Raw pristine map asset
 * @param {Object} options.storyAsset - Active scenario or story object
 * @param {Array} options.elementsCatalog - All available world elements
 * @param {Object} options.universeState - Current campaign/universe state
 * @returns {Object} Compiled stage execution payload
 */
export function compileStage({ manifest, mapAsset, storyAsset, elementsCatalog = [], universeState = {} }) {
  const validation = validateStageManifest(manifest, mapAsset, storyAsset);

  // 1. Prepare pristine map clone
  const baseMap = mapAsset ? JSON.parse(JSON.stringify(mapAsset)) : {
    id: manifest.mapId || uuidv4(),
    title: manifest.title || 'Compiled Stage Map',
    gridType: 'hex',
    lines: [],
    tokens: [],
    objects: [],
    terrains: [],
    fog: []
  };

  // 2. Synthesize runtime tokens & interactive objects from manifest anchors and encounters
  const synthesizedTokens = stripStageManaged(baseMap.tokens);
  const synthesizedObjects = stripStageManaged(baseMap.objects);
  const synthesizedWaypoints = stripStageManaged(baseMap.waypoints);
  const synthesizedRegions = stripStageManaged(baseMap.regions);
  const synthesizedSpawns = stripStageManaged(baseMap.spawns);
  const elementsMap = new Map((elementsCatalog || []).map(e => [e.id, e]));

  // Inject anchor-linked elements by canonical type (Persona -> Token, everything else -> Interactive Object)
  for (const anchor of manifest.anchors || []) {
    const x = anchor.pos?.x ?? 400;
    const y = anchor.pos?.y ?? 300;
    const anchorTriggers = (manifest.triggers || []).filter(t => t.anchorId === anchor.id);

    for (const elemId of anchor.elementIds || []) {
      const elem = elementsMap.get(elemId);
      if (!elem) continue;

      if (normalizeElementType(elem.type) === 'Persona') {
        const token = adeElementToStageToken(elem, { x, y });
        if (token) {
          token.id = `stage-${manifest.id}-anc-${anchor.id}-tok-${elemId}`;
          token.anchorId = anchor.id;
          token.stageManaged = true;
          synthesizedTokens.push(token);
        }
      } else {
        const obj = adeElementToInteractiveObject(elem, { x, y });
        if (obj) {
          obj.id = `stage-${manifest.id}-anc-${anchor.id}-obj-${elemId}`;
          obj.anchorId = anchor.id;
          obj.stageManaged = true;
          if (anchorTriggers.length > 0) obj.triggers = anchorTriggers;
          synthesizedObjects.push(obj);
        }
      }
    }
  }

  // Inject encounter tokens
  for (const encounter of manifest.encounters || []) {
    if (!encounter.active) continue;
    const anchor = (manifest.anchors || []).find(a => a.id === encounter.anchorId);
    const x = anchor?.pos?.x ?? 500;
    const y = anchor?.pos?.y ?? 350;

    const elementIds = encounter.tokenElementIds || [];
    for (let elemIdx = 0; elemIdx < elementIds.length; elemIdx++) {
      const elemId = elementIds[elemIdx];
      const elem = elementsMap.get(elemId);
      if (elem) {
        const dx = deterministicOffset(`${encounter.id}:${elemId}:${elemIdx}:x`, 30);
        const dy = deterministicOffset(`${encounter.id}:${elemId}:${elemIdx}:y`, 30);
        const token = adeElementToStageToken(elem, { x: x + dx, y: y + dy });
        if (token) {
          token.id = `stage-${manifest.id}-enc-${encounter.id}-tok-${elemId}-${elemIdx}`;
          token.encounterId = encounter.id;
          token.stageManaged = true;
          synthesizedTokens.push(token);
        }
      }
    }
  }

  // 3. Compile all 4 anchor kinds (waypoint, region, object, spawn) without mutating pristine source map
  for (const anchor of manifest.anchors || []) {
    const triggers = (manifest.triggers || []).filter(t => t.anchorId === anchor.id);
    const firstAction = triggers[0]?.actions?.[0] || {};
    const ax = anchor.pos?.x ?? 400;
    const ay = anchor.pos?.y ?? 300;
    const aw = anchor.pos?.w ?? 120;
    const ah = anchor.pos?.h ?? 120;

    if (anchor.kind === 'region') {
      const regionTriggerType = anchor.triggerType || 'story_flag';
      synthesizedRegions.push({
        ...createSceneRegion({
          id: anchor.id,
          name: anchor.name || 'Stage Trigger Region',
          bounds: { x: ax, y: ay, width: aw, height: ah },
          triggerType: regionTriggerType,
          payload: {
            triggers,
            note: anchor.note || '',
            stageManaged: true
          },
          autoTrigger: triggers.some(t => t.on === 'enter' || t.on === 'leave' || t.on === 'exit')
        }),
        stageManaged: true,
        anchorId: anchor.id
      });
      synthesizedObjects.push({
        id: `anchor-obj-${anchor.id}`,
        anchorId: anchor.id,
        shape: 'rect',
        x: ax,
        y: ay,
        width: aw,
        height: ah,
        radius: aw / 2,
        color: '#a855f7',
        label: anchor.name || 'Region Trigger',
        isRegionOverlay: true,
        isTriggerZone: true,
        triggerCount: triggers.length,
        triggers,
        note: anchor.note || '',
        stageManaged: true
      });
    } else if (anchor.kind === 'object') {
      if (!Array.isArray(anchor.elementIds) || anchor.elementIds.length === 0) {
        synthesizedObjects.push({
          id: `anchor-obj-${anchor.id}`,
          anchorId: anchor.id,
          type: anchor.objectType || 'sensor_beacon',
          name: anchor.name || 'Stage Interactive Object',
          label: anchor.name || 'Stage Interactive Object',
          shape: 'rect',
          x: ax,
          y: ay,
          width: aw,
          height: ah,
          color: '#22d3ee',
          isOpen: false,
          isTriggerZone: triggers.length > 0,
          triggerCount: triggers.length,
          triggers,
          note: anchor.note || '',
          readAloudText: anchor.note || '',
          stageManaged: true
        });
      }
    } else if (anchor.kind === 'spawn') {
      synthesizedSpawns.push({
        id: anchor.id,
        name: anchor.name || 'Operator Spawn',
        x: ax,
        y: ay,
        elementIds: anchor.elementIds || [],
        note: anchor.note || '',
        stageManaged: true
      });
    } else {
      // Default: 'waypoint'
      synthesizedWaypoints.push({
        id: anchor.id,
        name: anchor.name || 'Waypoint Anchor',
        x: ax,
        y: ay,
        radius: Math.max(30, (anchor.pos?.w ?? 80) / 2),
        type: 'objective',
        autoTrigger: triggers.some(t => t.on === 'enter'),
        triggerAction: firstAction.type || 'REVEAL_BEAT',
        targetScenarioId: firstAction.targetScenarioId || null,
        readAloudText: firstAction.readAloudText || anchor.note || '',
        triggers,
        stageManaged: true
      });
    }
  }

  // 4. Assemble the compiled runtime state
  const compiledState = {
    stageId: manifest.id,
    title: manifest.title,
    compiledAt: Date.now(),
    manifest: {
      id: manifest.id,
      title: manifest.title,
      mapId: manifest.mapId,
      scenarioId: manifest.storyId || null,
      techLevel: universeState?.techLevel || 3
    },
    map: {
      ...baseMap,
      tokens: synthesizedTokens,
      objects: synthesizedObjects,
      waypoints: synthesizedWaypoints,
      regions: synthesizedRegions,
      spawns: synthesizedSpawns
    },
    environment: {
      ...manifest.environment,
      lighting: manifest.environment?.lighting || { mode: 'normal' },
      weather: manifest.environment?.weather || 'clear',
      activeModifiers: manifest.environment?.modifierIds || []
    },
    anchors: manifest.anchors || [],
    triggers: manifest.triggers || [],
    spawns: synthesizedSpawns,
    variables: manifest.variables || {},
    macros: manifest.macros || [],
    scenario: storyAsset ? {
      id: storyAsset.id,
      title: storyAsset.title,
      beats: storyAsset.fields?.sceneBeats || storyAsset.fields?.beats || '',
      readAloud: storyAsset.content || ''
    } : null,
    validation
  };

  return compiledState;
}

export function compileStageOverlay(options) {
  return compileStage(options);
}
