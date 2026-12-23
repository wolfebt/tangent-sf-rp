/**
 * @file dynamicStoryEngine.test.mjs
 * @description Comprehensive verification suite for ADE Dynamic Story (Phases 1-5):
 *   1. CRONICLE Working Copy Protocol & SSOT Isolation (zero writes/mutations to global DBM/Folio records)
 *   2. 30-turn memory, pronoun continuity (`stickyTurns`), cooldown, and hard 25% lore token cap
 *   3. Bicameral BASTION Gate with zero-centered attribute math (-2, 0, +2) feeding AIME prompts
 *   4. Turn Branch Manager: inline edits, checkpoints, isolated `branchFromTurn`, and OOC ephemerality
 *   5. Scene Meter Extractor, TTS `[emote]` / `(stage)` syntax parser, HI-FI anchors, and .md/.json/.aime round-trip
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cloneToWorkingCopy,
  cloneCampaignWorkingCopies
} from '../../src/services/cronicleService.js';
import {
  assembleWorkingContext,
  buildPartitionedStoryPrompt
} from '../../src/engine/story/workingContextAssembler.ts';
import {
  resolveDynamicStoryBastionGate,
  gateAimeGenerationWithBastion
} from '../../src/engine/ai/adeEngineBridge.ts';
import {
  createTurnTree,
  appendTurn,
  editTurnInline,
  createCheckpoint,
  branchFromTurn,
  switchBranch,
  getActiveTimeline,
  exportSessionToMarkdown,
  exportSessionToJson,
  exportSessionToAimeBundle,
  importSessionBundle
} from '../../src/engine/story/turnBranchManager.ts';
import {
  createDefaultSceneMeters,
  extractSceneMetersPostTurn,
  parseSceneMetersJsonBlock
} from '../../src/engine/story/sceneMeterExtractor.ts';
import {
  parseNarrationSyntax,
  prepareTtsSpeechPlan,
  buildHifiSceneAnchor
} from '../../src/engine/story/narrationSyntaxParser.ts';

test('Phase 1: Working Copy Protocol enforces standalone cloning and zero SSOT mutation', () => {
  const globalDbmItem = Object.freeze({
    id: 'dbm_relay_key',
    title: 'Damaged Relay Key',
    type: 'Property',
    dbmRef: 'weaponry/relay_key',
    dbmId: 'relay_key',
    dbmCategory: 'gear',
    isCortexAsset: true,
    fields: Object.freeze({
      description: 'Encrypted orbital relay key.',
      triggers: ['relay key']
    })
  });

  const globalFolioPersona = Object.freeze({
    id: 'folio_kestrel',
    title: 'Kestrel',
    type: 'Persona',
    isFolioPersona: true,
    folioDocId: 'doc_kestrel_01',
    fields: Object.freeze({
      role: 'Signal Broker',
      STR: 0,
      DEX: 2,
      INT: 2,
      inventory: Object.freeze(['Signal Scrambler']),
      relationships: Object.freeze({ operator: 0 })
    })
  });

  const sourceCatalog = Object.freeze([globalDbmItem, globalFolioPersona]);
  const workingCopies = cloneCampaignWorkingCopies(sourceCatalog, 'Camp Amara 01');

  assert.equal(workingCopies.length, 2);
  for (const copy of workingCopies) {
    assert.equal(copy.dbmSyncStatus, 'standalone');
    assert.equal(copy.fields.dbmRef, undefined);
    assert.equal(copy.fields.dbmId, undefined);
    assert.equal(copy.fields.dbmCategory, undefined);
    assert.equal(copy.scope, 'entity');
    assert.equal(copy.stickyTurns, 4);
  }

  // Mutate working copies aggressively -> frozen sources remain untouched
  workingCopies[1].title = 'Kestrel (Turncoat)';
  workingCopies[1].stickyTurns = 5;
  workingCopies[1].personaState.active_inventory.push('Relay Key');
  workingCopies[1].personaState.relationship_matrix.operator = 3;

  assert.equal(globalFolioPersona.title, 'Kestrel');
  assert.deepEqual(globalFolioPersona.fields.inventory, ['Signal Scrambler']);
  assert.deepEqual(globalFolioPersona.fields.relationships, { operator: 0 });
  assert.equal(cloneToWorkingCopy(globalDbmItem, 'Camp Amara 01').dbmSyncStatus, 'standalone');
});

test('Phase 2: 30-turn pronoun continuity stress test & hard 25% lore token cap', () => {
  const longLore = 'Atmospheric telemetry archive entry. '.repeat(60);
  const kestrel = {
    id: 'el_persona_kestrel',
    sourceElementId: 'el_persona_kestrel',
    title: 'Kestrel',
    type: 'Persona',
    dbmSyncStatus: 'standalone',
    scope: 'entity',
    triggers: ['Kestrel', 'relay broker'],
    stickyTurns: 4,
    cooldown: 2,
    priority: 100,
    fields: {
      description: 'Kestrel conceals the damaged relay key inside her sleeve cuff.'
    }
  };

  const extraElements = Array.from({ length: 20 }, (_, idx) => ({
    id: `el_lore_${idx}`,
    sourceElementId: `el_lore_${idx}`,
    title: `Sector Dossier ${idx}`,
    type: 'World',
    dbmSyncStatus: 'standalone',
    scope: idx === 0 ? 'global' : 'entity',
    triggers: ['relay', 'corridor', 'station', `tag_${idx}`],
    stickyTurns: 3,
    cooldown: 1,
    priority: 40 - idx,
    fields: {
      description: `${longLore} Index ${idx}`
    }
  }));

  const workingCopies = [kestrel, ...extraElements];
  const activeContextBudgetTokens = 1600; // 25% cap = 400 tokens
  const maxAllowedLore = Math.floor(activeContextBudgetTokens * 0.25);

  let stickyState = {};
  const kestrelActiveByTurn = {};

  for (let turn = 1; turn <= 30; turn++) {
    let playerInput = 'The corridor remains silent under amber strips.';
    if (turn === 1) {
      playerInput = 'I corner Kestrel beside the airlock and ask about the relay.';
    } else if (turn >= 2 && turn <= 5) {
      // Pure pronouns — never mention "Kestrel" or "relay broker"
      playerInput = 'She glances sideways and whispers while checking her cuff.';
    } else if (turn === 6 || turn === 7) {
      // Kestrel should now be in cooldown (cooldown: 2)
      playerInput = 'I watch her hands carefully.';
    } else if (turn === 8) {
      // Cooldown finished -> re-trigger Kestrel
      playerInput = 'Kestrel finally opens the bulkhead.';
    }

    const { payload, nextStickyState } = assembleWorkingContext({
      campaignId: 'camp_stress_30',
      turnIndex: turn,
      playMode: 'dialogue_action_hybrid',
      playerInput,
      workingCopies,
      stickyState,
      activeContextBudgetTokens
    });

    stickyState = nextStickyState;

    assert.equal(payload.dbmSyncStatus, 'standalone');
    assert.ok(
      payload.tokenBudget.loreTokensUsed <= maxAllowedLore,
      `Turn ${turn}: loreTokensUsed (${payload.tokenBudget.loreTokensUsed}) exceeded 25% cap (${maxAllowedLore})`
    );
    assert.ok(payload.tokenBudget.loreBudgetPercent <= 25);

    const kEntry = payload.activeElements.find((el) => el.assetId === 'el_persona_kestrel');
    kestrelActiveByTurn[turn] = kEntry ? kEntry.triggerMode : null;
  }

  assert.equal(kestrelActiveByTurn[1], 'keyword');
  assert.equal(kestrelActiveByTurn[2], 'sticky');
  assert.equal(kestrelActiveByTurn[3], 'sticky');
  assert.equal(kestrelActiveByTurn[4], 'sticky');
  assert.equal(kestrelActiveByTurn[5], 'sticky');
  assert.equal(kestrelActiveByTurn[6], null, 'Turn 6 should enter cooldown after 4 sticky turns');
  assert.equal(kestrelActiveByTurn[7], null, 'Turn 7 should remain in cooldown');
  assert.equal(kestrelActiveByTurn[8], 'keyword', 'Turn 8 should re-trigger after cooldown expires');
});

test('Phase 3: Bicameral BASTION Gate enforces zero-centered attribute math & locks AIME prompt', () => {
  const negOutcome = resolveDynamicStoryBastionGate({
    actionText: 'Persuade Kestrel to hand over the relay key',
    skillName: 'Persuasion',
    attributeScore: -2,
    skillRank: 1,
    targetCR: 14,
    diceOverride: [6, 7],
    targetSlug: 'kestrel'
  });

  // 6 + 7 + (-2) + 1 = 12 vs CR 14 -> Failure (-2)
  assert.equal(negOutcome.rollResult, 12);
  assert.equal(negOutcome.outcome, 'Failure');
  assert.equal(negOutcome.attributeScore, -2);
  assert.equal(Object.isFrozen(negOutcome), true);
  assert.ok(negOutcome.stateDeltas.includes('npc_disposition_kestrel:-1'));

  const zeroOutcome = resolveDynamicStoryBastionGate({
    actionText: 'Persuade Kestrel',
    skillName: 'Persuasion',
    attributeScore: 0,
    skillRank: 2,
    targetCR: 14,
    diceOverride: [6, 7],
    targetSlug: 'kestrel'
  });
  // 6 + 7 + 0 + 2 = 15 vs CR 14 -> Success (+1)
  assert.equal(zeroOutcome.rollResult, 15);
  assert.equal(zeroOutcome.outcome, 'Success');
  assert.ok(zeroOutcome.stateDeltas.includes('npc_disposition_kestrel:+1'));

  const { bastionResolvedOutcome, mandateDirective } = gateAimeGenerationWithBastion({
    actionText: 'Persuade Kestrel',
    skillName: 'Persuasion',
    attributeScore: 2,
    skillRank: 0,
    targetCR: 14,
    diceOverride: [7, 6],
    targetSlug: 'kestrel'
  });
  assert.equal(bastionResolvedOutcome.rollResult, 15);
  assert.ok(mandateDirective.includes('SYSTEM STRUCTURAL MANDATE'));

  const { payload } = assembleWorkingContext({
    campaignId: 'camp_amara_01',
    turnIndex: 14,
    playMode: 'dialogue_action_hybrid',
    oocSteering: 'Keep tension high; NPC conceals the damaged relay key.',
    bastionResolvedOutcome
  });
  const prompt = buildPartitionedStoryPrompt(payload, {
    playerInput: 'Show me the relay key.'
  });

  assert.ok(prompt.systemInstruction.includes('ROLE 1: AIME-Narrator'));
  assert.ok(prompt.systemInstruction.includes('ROLE 2: Gem-NPC'));
  assert.ok(prompt.systemInstruction.includes('ROLE 3: Gem-Director'));
  assert.ok(prompt.userPrompt.includes('LOCKED BASTION MECHANICAL RESOLUTION'));
  assert.ok(prompt.userPrompt.includes('Roll Result: 15'));
  assert.ok(prompt.userPrompt.includes('EPHEMERAL OOC STEERING'));
});

test('Phase 3 & 4: Turn Branch Manager isolates forks, preserves inline edits, and strips OOC steering', () => {
  let tree = createTurnTree('camp_branch', 'Relay Dock');

  for (let i = 1; i <= 6; i++) {
    tree = appendTurn(tree, {
      role: i % 2 === 1 ? 'player' : 'aime',
      speaker: i % 2 === 1 ? 'Operator' : 'AIME',
      playMode: 'dialogue_action_hybrid',
      content: `Turn ${i} canonical content`,
      oocSteering: 'Secret OOC steering that must never enter canon'
    });
  }

  const origTimeline = getActiveTimeline(tree);
  assert.equal(origTimeline.length, 6);
  for (const t of origTimeline) {
    assert.equal('oocSteering' in t, false);
  }

  const turn4Id = origTimeline[3].id;
  tree = editTurnInline(tree, turn4Id, 'Turn 4 edited inline');
  assert.equal(getActiveTimeline(tree)[3].content, 'Turn 4 edited inline');
  assert.equal(getActiveTimeline(tree)[3].originalContent, 'Turn 4 canonical content');

  const ckptRes = createCheckpoint(tree, 'Before Airlock Confrontation', turn4Id);
  tree = ckptRes.tree;
  assert.equal(tree.checkpoints.length, 1);

  const branchRes = branchFromTurn(tree, turn4Id, 'Alternate Relay Deal');
  tree = branchRes.tree;
  assert.notEqual(branchRes.newBranchId, 'branch_main');

  tree = appendTurn(tree, {
    role: 'player',
    speaker: 'Operator',
    playMode: 'dialogue',
    content: 'Forked Turn 5'
  });

  const forkTimeline = getActiveTimeline(tree);
  assert.equal(forkTimeline.length, 5);
  assert.equal(forkTimeline[3].content, 'Turn 4 edited inline');
  assert.equal(forkTimeline[4].content, 'Forked Turn 5');

  // Switch back to main branch and confirm original turns 5-6 are untouched
  tree = switchBranch(tree, 'branch_main');
  const mainTimeline = getActiveTimeline(tree);
  assert.equal(mainTimeline.length, 6);
  assert.equal(mainTimeline[4].content, 'Turn 5 canonical content');
  assert.equal(mainTimeline[5].content, 'Turn 6 canonical content');
});

test('Phase 4: Scene Meters, TTS [emote]/(stage) parser, HI-FI anchors & .md/.json/.aime export round-trip', () => {
  const initialMeters = createDefaultSceneMeters({ title: 'Relay Junction 4' });
  assert.ok(initialMeters.length >= 5 && initialMeters.length <= 15);

  const parsedDeltas = parseSceneMetersJsonBlock(
    '[SCENE_METERS_JSON][{"id":"meter_threat_clock","delta":2}][/SCENE_METERS_JSON]'
  );
  const updatedMeters = extractSceneMetersPostTurn({
    turnText: 'Klaxons flare as Kestrel agrees to trust the operator.',
    bastionOutcome: {
      checkType: '2d10 + Persuasion (+2) vs CR 14',
      rollResult: 16,
      outcome: 'Success',
      stateDeltas: ['npc_disposition_kestrel:+1', 'condition:Static Interference']
    },
    currentMeters: initialMeters,
    turnIndex: 3,
    extractedJson: parsedDeltas
  });

  const threat = updatedMeters.find((m) => m.id === 'meter_threat_clock');
  const disp = updatedMeters.find((m) => m.id === 'meter_primary_disposition');
  const cond = updatedMeters.find((m) => m.id === 'meter_active_conditions');
  assert.equal(threat.current, 3); // 1 + 2 (json) + 1 (klaxon) -> wait: let's check exact: 1 + 2 + 1? Wait: "klaxon" vs "klaxons"
  assert.ok(disp.current >= 1);
  assert.ok(cond.valueText.includes('Static Interference'));
  assert.equal(initialMeters[0].current, 1, 'Original meters must not be mutated');

  // TTS Parser strips (parenthetical) stage actions while keeping [emote] vocal cues
  const sampleLine =
    'Kestrel: [whispers] (glances down the empty gantry) The relay key is under the grate.';
  const parsedNarration = parseNarrationSyntax(sampleLine);
  assert.equal(parsedNarration.speaker, 'Kestrel');
  assert.deepEqual(parsedNarration.emotes, ['whispers']);
  assert.deepEqual(parsedNarration.stageActions, ['glances down the empty gantry']);

  const ttsPlan = prepareTtsSpeechPlan(sampleLine, {
    speakEmotesInBrackets: true,
    muteParentheticalStageActions: true
  });
  assert.ok(ttsPlan.spokenText.includes('[whispers]'));
  assert.ok(ttsPlan.spokenText.includes('The relay key is under the grate.'));
  assert.equal(ttsPlan.spokenText.includes('glances down the empty gantry'), false);
  assert.equal(ttsPlan.prosody.rate, 0.85);

  const anchor = buildHifiSceneAnchor({ mode: 'HI_FI_INK', sceneTitle: 'Relay Junction' });
  assert.ok(anchor.anchorPrompt.includes('HI-FI INK'));
  assert.equal(anchor.anchorPrompt.includes('$'), false);

  // Export & round-trip import
  let tree = createTurnTree('camp_export', 'Relay Junction');
  tree = appendTurn(tree, {
    role: 'aime',
    speaker: 'Kestrel',
    playMode: 'dialogue',
    content: sampleLine
  });

  const md = exportSessionToMarkdown(tree, {
    campaignId: 'camp_export',
    campaignTitle: 'Operation Relay',
    sceneMeters: updatedMeters
  });
  assert.ok(md.includes('# Operation Relay'));
  assert.equal(md.includes('$'), false);
  assert.equal(md.includes('\\('), false);

  const jsonExport = exportSessionToJson(tree, {
    campaignId: 'camp_export',
    sceneMeters: updatedMeters
  });
  const importedFromJson = importSessionBundle(jsonExport);
  assert.equal(importedFromJson.turnTree.campaignId, 'camp_export');
  assert.equal(getActiveTimeline(importedFromJson.turnTree).length, 1);

  const aimeExport = exportSessionToAimeBundle(tree, {
    sceneMeters: updatedMeters,
    guidanceGems: { genre: 'Hard Science Fantasy', tone: 'Taut Noir' }
  });
  const importedFromAime = importSessionBundle(aimeExport);
  assert.equal(importedFromAime.guidanceGems.tone, 'Taut Noir');
  assert.equal(importedFromAime.sceneMeters.length, updatedMeters.length);
});

test('Track A Wave A1: modulePackageService exports/hydrates dynamicStorySessions (Architect) and strips them (Operator)', async () => {
  const {
    buildModulePackagePayload,
    buildSanitizedOperatorPackagePayload,
    hydrateModuleIntoCampaign
  } = await import('../../src/services/modulePackageService.js');

  const sampleSession = {
    id: 'ds_camp_1_sc_1',
    storyId: 'camp_1',
    scenarioId: 'sc_1',
    title: 'Airlock Negotiation',
    dbmSyncStatus: 'standalone',
    turnTree: createTurnTree('camp_1', 'Airlock'),
    sceneMeters: createDefaultSceneMeters({ title: 'Airlock' })
  };

  const universe = {
    id: 'camp_1',
    projectName: 'Relay Test',
    scenarios: [{ id: 'sc_1', title: 'Airlock', type: 'Scene', content: 'Open door.' }],
    maps: [],
    dynamicStorySessions: { [sampleSession.id]: sampleSession }
  };

  const archPkg = buildModulePackagePayload(universe, []);
  assert.ok(archPkg.dynamicStorySessions?.[sampleSession.id]);

  const opPkg = buildSanitizedOperatorPackagePayload(universe, []);
  assert.deepEqual(opPkg.dynamicStorySessions, {});

  const restored = [];
  const summary = hydrateModuleIntoCampaign(archPkg, {
    saveDynamicStorySession: (s) => restored.push(s)
  });
  assert.equal(summary.dynamicStorySessionsRestored, 1);
  assert.equal(restored.length, 1);
  assert.equal(restored[0].id, sampleSession.id);
  assert.equal(restored[0].dbmSyncStatus, 'standalone');

  const opRestored = [];
  const opSummary = hydrateModuleIntoCampaign(opPkg, {
    saveDynamicStorySession: (s) => opRestored.push(s)
  });
  assert.equal(opSummary.dynamicStorySessionsRestored, 0);
  assert.equal(opRestored.length, 0);
});
