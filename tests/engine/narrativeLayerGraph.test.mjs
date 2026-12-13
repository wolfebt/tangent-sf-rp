/**
 * @file narrativeLayerGraph.test.mjs
 * @description Engine verification suite for Multi-Layered Narrative Asset Collections (Up / Side / Down),
 * cycle safety, conditional dimensional activation, precedence & local override shadowing,
 * layered map resolution, and layer-aware lorebook scanning.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeStoryLayers,
  getNextChildScaleTier,
  stripTransientLayerFields,
  canSetParentStory,
  resolveNarrativeLayerStack,
  resolveLayeredElementsCatalog,
  resolveLayeredMapsCatalog,
  formatLayerStackSummaryForPrompt
} from '../../src/utils/narrativeLayerGraph.js';
import { evaluateConditionExpression } from '../../src/pages/Foundry/store/adeStore.ts';
import { scanDynamicLorebook } from '../../src/services/lorebookScanner.ts';

function makeStory(id, title, scaleTier, layers = {}, extra = {}) {
  return {
    id,
    projectName: title,
    maps: [],
    narrativeLayers: {
      scaleTier,
      realmType: 'prime',
      ...layers
    },
    ...extra
  };
}

test('canSetParentStory rejects self, direct cycles, and 3-hop cycles while allowing valid chains', () => {
  const sUniv = makeStory('s_univ', 'Tangent Universe', 'universe');
  const sWorld = makeStory('s_world', 'Kyber Prime', 'world', { parentStoryId: 's_univ' });
  const sCity = makeStory('s_city', 'Helios Spire', 'city', { parentStoryId: 's_world' });
  const sBldg = makeStory('s_bldg', 'Vault 7', 'building', { parentStoryId: 's_city' });
  const stories = [sUniv, sWorld, sCity, sBldg];

  assert.equal(canSetParentStory(stories, 's_bldg', 's_bldg'), false);
  assert.equal(canSetParentStory(stories, 's_city', 's_bldg'), false);
  assert.equal(canSetParentStory(stories, 's_univ', 's_bldg'), false);
  assert.equal(canSetParentStory(stories, 's_bldg', 's_world'), true);
  assert.equal(canSetParentStory(stories, 's_bldg', null), true);
  assert.equal(getNextChildScaleTier('world'), 'continent');
  assert.equal(getNextChildScaleTier('city'), 'building');
});

test('resolveNarrativeLayerStack resolves deep multi-scale Up, conditional Side, and Down layers', () => {
  const sUniv = makeStory('s_univ', 'Tangent Universe', 'universe', {
    layerAxioms: 'FTL requires Drift Gates; Metaphysics drains Essence.'
  });
  const sSys = makeStory('s_sys', 'Helios System', 'star_system', { parentStoryId: 's_univ' });
  const sWorld = makeStory('s_world', 'Kyber Prime', 'world', { parentStoryId: 's_sys' });
  const sCont = makeStory('s_cont', 'Aethelgard Continent', 'continent', { parentStoryId: 's_world' });
  const sReg = makeStory('s_reg', 'Ashen Basin', 'region', { parentStoryId: 's_cont' });
  const sCity = makeStory('s_city', 'Spire Metropolis', 'city', {
    parentStoryId: 's_reg',
    parallelLayers: [
      {
        storyId: 's_dream',
        relation: 'dimension',
        realmType: 'dream',
        active: true,
        activationCondition: 'in_dream_realm == true'
      },
      {
        storyId: 's_pocket',
        relation: 'dimension',
        realmType: 'pocket',
        active: false
      }
    ],
    childLayers: [{ storyId: 's_vault', label: 'Vault Sub-Module' }]
  });
  const sBldg = makeStory('s_bldg', 'Syndicate Annex', 'building', { parentStoryId: 's_city' });
  const sVault = makeStory('s_vault', 'Reactor Sublevel', 'site');
  const sDream = makeStory('s_dream', 'Somnium Veil', 'dimension', {
    realmType: 'dream',
    layerAxioms: 'Gravity responds to willpower.'
  });
  const sPocket = makeStory('s_pocket', 'Chronos Fold', 'dimension', { realmType: 'pocket' });

  const allStories = [sUniv, sSys, sWorld, sCont, sReg, sCity, sBldg, sVault, sDream, sPocket];

  // Condition false -> s_dream mounted but inactive
  const stackNoDream = resolveNarrativeLayerStack(
    sCity,
    allStories,
    { in_dream_realm: false },
    evaluateConditionExpression
  );
  assert.equal(stackNoDream.up.length, 5);
  assert.deepEqual(
    stackNoDream.up.map((u) => [u.storyId, u.distance]),
    [
      ['s_reg', 1],
      ['s_cont', 2],
      ['s_world', 3],
      ['s_sys', 4],
      ['s_univ', 5]
    ]
  );
  assert.deepEqual(
    stackNoDream.breadcrumbChain.map((n) => n.storyId),
    ['s_univ', 's_sys', 's_world', 's_cont', 's_reg', 's_city']
  );
  assert.equal(stackNoDream.side.find((s) => s.storyId === 's_dream')?.active, false);
  assert.equal(stackNoDream.side.find((s) => s.storyId === 's_pocket')?.active, false);
  assert.deepEqual(
    stackNoDream.down.map((d) => d.storyId).sort(),
    ['s_bldg', 's_vault']
  );

  // Condition true -> s_dream becomes active
  const stackWithDream = resolveNarrativeLayerStack(
    sCity,
    allStories,
    { in_dream_realm: true },
    evaluateConditionExpression
  );
  assert.equal(stackWithDream.side.find((s) => s.storyId === 's_dream')?.active, true);
  assert.ok(stackWithDream.allMountedStoryIds.includes('s_dream'));

  const summary = formatLayerStackSummaryForPrompt(stackWithDream);
  assert.ok(summary.includes('Tangent Universe [universe]'));
  assert.ok(summary.includes('Somnium Veil'));
  assert.ok(summary.includes('Gravity responds to willpower.'));

  // inheritAncestors: false halts upward walk
  const isolatedCity = {
    ...sCity,
    narrativeLayers: { ...normalizeStoryLayers(sCity), inheritAncestors: false }
  };
  const stackIsolated = resolveNarrativeLayerStack(isolatedCity, allStories, {}, evaluateConditionExpression);
  assert.equal(stackIsolated.up.length, 0);
});

test('resolveLayeredElementsCatalog enforces precedence (self > down > side > up) and local override shadowing', () => {
  const sUniv = makeStory('s_univ', 'Tangent Universe', 'universe');
  const sDream = makeStory('s_dream', 'Somnium Veil', 'dimension', { realmType: 'dream' });
  const sCity = makeStory('s_city', 'Spire City', 'city', {
    parentStoryId: 's_univ',
    parallelLayers: [{ storyId: 's_dream', relation: 'dimension', realmType: 'dream', active: true }]
  });
  const sBldg = makeStory('s_bldg', 'Vault 7', 'building', { parentStoryId: 's_city' });
  const stories = [sUniv, sDream, sCity, sBldg];
  const stack = resolveNarrativeLayerStack(sCity, stories, {}, evaluateConditionExpression);

  const allElements = [
    { id: 'el_univ_law', storyId: 's_univ', title: 'Drift Gate Accord', type: 'Custom' },
    { id: 'el_univ_npc', storyId: 's_univ', title: 'High Archon', type: 'Persona' },
    { id: 'el_city_override', storyId: 's_city', overridesElementId: 'el_univ_npc', title: 'High Archon (City Aspect)', type: 'Persona', layerSyncStatus: 'local_override' },
    { id: 'el_dream_omen', storyId: 's_dream', title: 'Glass Moth', type: 'Species' },
    { id: 'el_bldg_door', storyId: 's_bldg', title: 'Cryo Vault Seal', type: 'Property' },
    { id: 'el_other_private', storyId: 's_unrelated', title: 'Secret Unrelated', type: 'Clue' }
  ];

  const resolved = resolveLayeredElementsCatalog({
    activeStory: sCity,
    layerStack: stack,
    allElementsCatalog: allElements,
    publicElementsCatalog: [{ id: 'el_pub_1', storyId: 's_pub', title: 'Public Relic', type: 'Property', isPublic: true }]
  });

  const byId = new Map(resolved.map((e) => [e.id, e]));
  assert.equal(byId.has('el_univ_npc'), false, 'Shadowed parent element should be suppressed');
  assert.equal(byId.get('el_city_override')?.layerDirection, 'self');
  assert.equal(byId.get('el_city_override')?.isInheritedReadOnly, false);
  assert.equal(byId.get('el_bldg_door')?.layerDirection, 'down');
  assert.equal(byId.get('el_bldg_door')?.isInheritedReadOnly, true);
  assert.equal(byId.get('el_dream_omen')?.layerDirection, 'side');
  assert.equal(byId.get('el_dream_omen')?.sourceLayerRealm, 'dream');
  assert.equal(byId.get('el_univ_law')?.layerDirection, 'up');
  assert.equal(byId.has('el_other_private'), false);
  assert.equal(byId.get('el_pub_1')?.isPublicShared, true);

  const stripped = stripTransientLayerFields(byId.get('el_dream_omen'));
  assert.equal('layerDirection' in stripped, false);
  assert.equal('isInheritedReadOnly' in stripped, false);
});

test('resolveLayeredMapsCatalog aggregates maps across self, down, active side, and up layers', () => {
  const sWorld = makeStory('s_world', 'Kyber Prime', 'world', {}, { maps: [{ id: 'map_world', title: 'Kyber Globe' }] });
  const sDream = makeStory('s_dream', 'Dream Plane', 'dimension', { realmType: 'dream' }, { maps: [{ id: 'map_dream', title: 'Dream Sea' }] });
  const sCity = makeStory('s_city', 'Spire', 'city', {
    parentStoryId: 's_world',
    parallelLayers: [{ storyId: 's_dream', realmType: 'dream', active: true }]
  }, { maps: [{ id: 'map_city', title: 'Spire Districts' }] });

  const stack = resolveNarrativeLayerStack(sCity, [sWorld, sDream, sCity]);
  const maps = resolveLayeredMapsCatalog({
    activeStory: sCity,
    layerStack: stack,
    mapsCatalog: [{ id: 'map_city', title: 'Spire Districts' }, { id: 'map_ext', title: 'External Map' }],
    allStories: [sWorld, sDream, sCity]
  });

  const byId = new Map(maps.map((m) => [m.id, m]));
  assert.equal(byId.get('map_city')?.isInheritedReadOnly, undefined);
  assert.equal(byId.get('map_dream')?.layerDirection, 'side');
  assert.equal(byId.get('map_world')?.layerDirection, 'up');
  assert.equal(byId.has('map_ext'), true);
});

test('scanDynamicLorebook respects layer filters, weights proximity, and annotates provenance', () => {
  const catalog = [
    {
      id: 'el_up',
      title: 'Drift Gate',
      type: 'Custom',
      layerDirection: 'up',
      sourceLayerTitle: 'Tangent Universe',
      sourceLayerScale: 'universe',
      sourceLayerRealm: 'prime',
      layerDistance: 2,
      fields: { primaryTriggers: 'Drift Gate', description: 'Interstellar jump gate network.', loreScanPriority: 50 }
    },
    {
      id: 'el_side',
      title: 'Somnium Mist',
      type: 'Custom',
      layerDirection: 'side',
      sourceLayerTitle: 'Somnium Veil',
      sourceLayerScale: 'dimension',
      sourceLayerRealm: 'dream',
      layerDistance: 1,
      fields: { primaryTriggers: 'Somnium Mist', description: 'Dreamscape fog that warps perception.', loreScanPriority: 50 }
    },
    {
      id: 'el_self',
      title: 'Gate Console',
      type: 'Property',
      layerDirection: 'self',
      fields: { primaryTriggers: 'Gate Console', description: 'Local Spire terminal.', loreScanPriority: 50 }
    }
  ];

  const fullScan = scanDynamicLorebook({
    input: 'Inspect the Drift Gate, Somnium Mist, and Gate Console.',
    catalog,
    config: { maxTokens: 1200 }
  });

  assert.equal(fullScan.injectedEntries.length, 3);
  assert.equal(fullScan.injectedEntries[0].id, 'el_self');
  assert.ok(fullScan.formattedPromptContext.includes('[UP · universe: Tangent Universe]'));
  assert.ok(fullScan.formattedPromptContext.includes('[SIDE · dream: Somnium Veil]'));

  const noUpScan = scanDynamicLorebook({
    input: 'Inspect the Drift Gate, Somnium Mist, and Gate Console.',
    catalog,
    config: { maxTokens: 1200, includeUpLayers: false }
  });
  assert.equal(noUpScan.injectedEntries.some((e) => e.id === 'el_up'), false);
  assert.equal(noUpScan.injectedEntries.some((e) => e.id === 'el_side'), true);
});
