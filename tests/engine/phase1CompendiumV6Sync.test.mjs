/**
 * @file phase1CompendiumV6Sync.test.mjs
 * @description Phase 1 Regression & Verification Suite for SSOT v6.309 (309 Active Docs).
 * Covers: KV-cached axioms, RAG public visibility precedence, AIME role firewall + context hydration,
 * 00.03 4k HI-FI CHROMA compiler, Dual-Key adapter, deterministic engine sync (LAW-04, LAW-06,
 * LAW-51, LAW-53, LAW-54, LAW-56, Called Shots), and Codex registry modernization.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import {
  SSOT_VERSION,
  TANGENT_AXIOMS_FULL,
  TANGENT_AXIOMS_COMPACT,
  TANGENT_LEXICON_MAP
} from '../../src/constants/tangentCanonicalAxioms.ts';
import {
  HIFI_CHROMA_FORMS,
  HIFI_ENGINE_MODES,
  CANONICAL_POLITY_STYLES,
  compileHiFiInkPrompt,
  compileHiFiChromaPrompt
} from '../../src/services/hifiChromaCompiler.ts';
import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  CANONICAL_RULES_COMPENDIUM,
  isArchitectRestrictedChunk,
  queryOmnicortexRAG
} from '../../src/services/omnicortexVectorRag.ts';
import {
  buildAimeSystemInstruction,
  assembleAimeContext
} from '../../src/services/aimeService.js';
import {
  calculateDamageMitigation,
  routePoolDamage,
  calculateStabilityPool
} from '../../src/engine/rules/CanonicalCombatMath.ts';
import { DamagePipeline } from '../../src/engine/rules/DamagePipeline.ts';
import { EssenceTracker } from '../../src/engine/rules/EssenceTracker.ts';
import {
  calculateCreditValue,
  MAX_PLAYABLE_WEALTH_SCORE,
  getComplexityTierV6
} from '../../src/engines/tangentEconEngine.js';
import {
  DEFAULT_BACKGROUND_TRAIT_POLICY,
  resolveBackgroundTraitPolicy
} from '../../src/services/bastionCharacterEngine.js';
import { DBMFunctionRegistry } from '../../src/engine/ai/DBMFunctionRegistry.ts';
import { getDatasetByKey } from '../../src/pages/Codex/codexPromptRegistry.js';

test('Phase 1 SSOT v6.309 Synchronization & Regression Suite', async (t) => {
  await t.test('1. Omnicortex RAG explicit visibility === "public" overrides architect/ citation prefix while sealing visibility === "architect"', () => {
    const publicForgeChunk = {
      id: 'forge-mecha-99',
      title: 'Class A & B Mounts',
      category: 'technology-forge',
      citation: 'architect/99. TECHNOLOGY/MechaForge',
      visibility: 'public',
      text: 'Usable mounts equal 5 * Scale split between Class A and Class B mounts.'
    };
    const secretGmChunk = {
      id: 'gm-secret-plot',
      title: 'Hidden Syndicate Coup [Architect Notes & Railguards]',
      category: 'architect/gm-guidelines',
      citation: 'architect/00.00 GM GUIDELINES',
      visibility: 'architect',
      text: 'Confidential GM twist for Sector 9.'
    };
    const legacyUnmarkedArchitectChunk = {
      id: 'legacy-gm-1',
      title: 'Legacy Boss Tactics',
      citation: 'architect/04.03.Bestiary',
      text: 'Legacy unmarked architect note.'
    };

    assert.equal(isArchitectRestrictedChunk(publicForgeChunk), false);
    assert.equal(isArchitectRestrictedChunk(secretGmChunk), true);
    assert.equal(isArchitectRestrictedChunk(legacyUnmarkedArchitectChunk), true);

    // Temporarily inject public & secret Volume II test chunks to verify queryOmnicortexRAG filtering
    CANONICAL_RULES_COMPENDIUM.push({ ...publicForgeChunk, embedding: CANONICAL_RULES_COMPENDIUM[0].embedding });
    CANONICAL_RULES_COMPENDIUM.push({ ...secretGmChunk, embedding: CANONICAL_RULES_COMPENDIUM[0].embedding });
    try {
      const opHits = queryOmnicortexRAG('Class A B Mounts Hidden Syndicate Coup', { topK: 20, role: 'operator' });
      const opIds = opHits.map(r => r.chunk.id);
      assert.ok(!opIds.includes('gm-secret-plot'), 'Operator RAG query must exclude visibility: architect');
    } finally {
      CANONICAL_RULES_COMPENDIUM.pop();
      CANONICAL_RULES_COMPENDIUM.pop();
    }
  });

  await t.test('2. Static KV-cached axioms, AIME role firewall (operator vs architect), and non-bypassing assembleAimeContext', () => {
    assert.equal(SSOT_VERSION, '6.309');
    assert.ok(TANGENT_AXIOMS_FULL.includes('DEFENDER WINS ALL TIES'));
    assert.ok(TANGENT_AXIOMS_FULL.includes('lethal attacks & lethal crits strike Health directly'));
    assert.ok(TANGENT_AXIOMS_FULL.includes('6 Free Background Traits'));
    assert.ok(TANGENT_AXIOMS_FULL.includes('centralized Tri-Modal HI-FI visuals'));
    assert.ok(TANGENT_AXIOMS_FULL.includes('HI-FI INK default graphic novel art, HI-FI SKETCH technical line art, HI-FI CHROMA painted realism cover art'));
    assert.ok(TANGENT_AXIOMS_COMPACT.length < 3000);
    assert.equal(TANGENT_LEXICON_MAP.secularPolities.length, 13);
    assert.equal(TANGENT_LEXICON_MAP.damageTypes23.length, 23);
    assert.equal(TANGENT_LEXICON_MAP.canonicalSkills88.length, 88);

    const opSys = buildAimeSystemInstruction({ role: 'operator', customTaskInstruction: 'Keep beats tense.' });
    assert.ok(opSys.startsWith(TANGENT_AXIOMS_COMPACT), 'KV prefix MUST sit cleanly at index 0');
    assert.ok(opSys.includes('second person ("you" / "your")'));
    assert.ok(opSys.includes('Keep beats tense.'));

    const archSys = buildAimeSystemInstruction({ role: 'architect' });
    assert.ok(archSys.includes('partnered plural ("we" / "us" / "our")'));

    const assembled = assembleAimeContext({
      activeNode: {
        id: 'scene_1',
        type: 'Scene',
        title: 'Airlock Nine Breach',
        fields: {
          'char-species': 'Dar',
          gmSecrets: 'SECRET ARCHITECT TRAP'
        },
        content: '<p>Steam vents across deck plates.</p>'
      },
      guidance: { Genre: 'Sci-Fi', Tone: 'Tense' },
      operatorSafe: true
    }, '2d10 dual resolution opposed defense ties', 24000);

    assert.ok(assembled.includes('[AIME DIRECTORIAL SUPER-PROMPT'), 'Super-Prompt must be included');
    assert.ok(assembled.includes('[CANONICAL OMNICORTEX RULES & WORLD LAWS]'), 'Omnicortex Vector RAG must NOT be bypassed');
    assert.ok(!assembled.includes('SECRET ARCHITECT TRAP'), 'GM secrets must be stripped in operatorSafe mode');
    assert.ok(!assembled.includes('BASTION CANONICAL STATIC RULES PREFIX'), 'Duplicate static rules prefix should be omitted when cached in systemInstruction');
  });

  await t.test('3. 00.03 Tri-Modal HI-FI visual compiler: 3 Engines, 6 Forms, 13 Polities, void black lowercase, <3950 chars, zero positive 8k or photorealism', () => {
    assert.deepEqual(Object.keys(HIFI_ENGINE_MODES), ['HI_FI_INK', 'HI_FI_SKETCH', 'HI_FI_CHROMA']);
    assert.deepEqual(Object.keys(HIFI_CHROMA_FORMS), [
      'MASTER',
      'CLOSE_UP',
      'CHARACTER_CONCEPT_SHEET',
      'ARCHITECTURAL_ESTABLISHING_SHOT',
      'VEHICLE_MECH_DESIGN',
      'INTERIOR_SPACE'
    ]);
    assert.equal(Object.keys(CANONICAL_POLITY_STYLES).length, 13);

    const longNarrative = 'A '.repeat(2500) + 'using Vanta Black armor rendered at 8k and 16k resolution.';
    const compiled = compileHiFiChromaPrompt({
      subject: 'Vanta Black Syndicate Recon Operative',
      narrative: longNarrative,
      formKey: 'CHARACTER_CONCEPT_SHEET',
      polityKey: 'radiant_impyrium',
      atmosphere: 'Radiant light against Vanta Black recesses'
    });

    assert.ok(compiled.withinProxyLimit && compiled.charCount <= 3950, `Char count ${compiled.charCount} must be <= 3950`);
    const positiveSection = compiled.prompt.split('NEGATIVE PROMPT:')[0];
    assert.ok(positiveSection.includes('High-definition digital ink'));
    assert.ok(positiveSection.includes('lineless graphic novel aesthetic'));
    assert.ok(positiveSection.includes('void black'), 'Vanta Black must normalize to lowercase void black');
    assert.ok(!/\b(8k|16k|vanta\s*black|photorealism)\b/i.test(positiveSection), 'Positive sections must contain zero 8k/16k/Vanta Black/photorealism');
    assert.ok(compiled.prompt.includes('photorealism, photography'), 'NEGATIVE PROMPT keeps photorealism exclusion');

    const sketchCompiled = compileHiFiInkPrompt({
      engineMode: 'HI_FI_SKETCH',
      subject: 'Coalition Recon Frame',
      narrative: 'Drafting exploded schematic layers',
      formKey: 'VEHICLE_MECH_DESIGN',
      polityKey: 'coalition'
    });
    assert.ok(sketchCompiled.withinProxyLimit && sketchCompiled.charCount <= 3950);
    assert.ok(sketchCompiled.prompt.includes('Hyper-detailed ink sketch'));

    const chromaCompiled = compileHiFiInkPrompt({
      engineMode: 'HI_FI_CHROMA',
      subject: 'Dracon Citadel Vanguard',
      narrative: 'Holding the orbital breach under amber searchlights',
      formKey: 'MASTER',
      polityKey: 'dracon_dynasty'
    });
    assert.ok(chromaCompiled.withinProxyLimit && chromaCompiled.charCount <= 3950);
    assert.ok(chromaCompiled.prompt.includes('Hyper-detailed painted ink'));
  });

  await t.test('4. compendiumAdapter attachDualKeyAliases mirrors v6 keys <-> legacy Folio aliases non-destructively', () => {
    const rawArmor = {
      name: 'Aegis Shielded Plate',
      cp: 0,
      craft_cr: 18,
      stats: { max_agi: 3, field_dr: 4, scale_multiplier: 2 }
    };
    const adaptedArmor = attachDualKeyAliases(rawArmor, 'armoring');
    assert.equal(adaptedArmor.costs.cp, 0);
    assert.equal(adaptedArmor.costs.bp, 0);
    assert.equal(adaptedArmor.craft_dc, 18);
    assert.equal(adaptedArmor.design_dc, 18);
    assert.equal(adaptedArmor.stats.max_dex, 3);
    assert.equal(adaptedArmor.stats.shield_mp, 40); // 5 * 4 * 2
    assert.equal(adaptedArmor._compendium.ssot_version, '6.309');
    assert.equal(rawArmor.stats.shield_mp, undefined, 'Must not mutate original record');

    const adaptedWorld = attachDualKeyAliases({ name: 'Koppar', twp: 'A:7:6:5:8:5:6:3:1' }, 'world');
    assert.equal(adaptedWorld.uwp, 'A:7:6:5:8:5:6:3:1');
  });

  await t.test('5. Deterministic engines synced with LAW-04, LAW-06, LAW-51, LAW-53, LAW-54, LAW-56 & Called Shots (0/-1/-2/-3)', async () => {
    // LAW-06 / LAW-10: Lethal Critical Hits strike Health directly; Non-Lethal Criticals hit Vitality first
    const lethalCrit = routePoolDamage({
      netDamage: 12,
      isSynthetic: false,
      isCritical: true,
      isLethal: true,
      currentVitality: 20,
      currentHealth: 30
    });
    assert.equal(lethalCrit.vitalityDamage, 0);
    assert.equal(lethalCrit.healthDamage, 12);

    const critVit = routePoolDamage({
      netDamage: 12,
      isSynthetic: false,
      isCritical: true,
      isLethal: false,
      currentVitality: 20,
      currentHealth: 30
    });
    assert.equal(critVit.vitalityDamage, 12);
    assert.equal(critVit.healthDamage, 0);

    // LAW-53: 6-Layer Mitigation Stack (Aura -> Fields -> Barrier -> Armor -> Corpus -> Stamina)
    const sixLayerMit = calculateDamageMitigation({
      rawDamage: 25,
      damageType: 'kinetic',
      auraDr: 2,
      shieldFieldDr: 4,
      secondaryShieldFieldDr: 5, // Cross-domain DR: 5 + ceil(4/5) = 6 -> maxShieldMp = 30
      currentShieldMp: 6,
      barrierDr: 3,
      armorLayers: [5],
      corpusDr: 2,
      staminaToughness: 3
    });
    assert.equal(sixLayerMit.auraSoak, 2);
    assert.equal(sixLayerMit.effectiveFieldDr, 6);
    assert.equal(sixLayerMit.maxShieldMp, 30);
    assert.equal(sixLayerMit.shieldMpAbsorbed, 6);
    assert.equal(sixLayerMit.barrierSoak, 3);
    assert.equal(sixLayerMit.effectiveArmorDr, 5);
    assert.equal(sixLayerMit.corpusSoak, 2);
    assert.equal(sixLayerMit.staminaSoak, 3);
    assert.equal(sixLayerMit.netDamage, 4); // 25 - (2 + 6 + 3 + 5 + 2 + 3) = 4

    // LAW-54: Overchannel Burn hits unmitigated Vitality first, overflowing to Health at 0 Vitality
    const tracker = new EssenceTracker();
    const burn = tracker.processEssenceExpenditure(2, 6, 5); // 4 overchanneled = 8 burn; 5 Vit -> 5 Vit + 3 HP
    assert.equal(burn.vitalityDamage, 5);
    assert.equal(burn.healthDamage, 3);

    const overchannelRouting = routePoolDamage({
      netDamage: 8,
      isSynthetic: false,
      isOverchannelBurn: true,
      currentVitality: 5,
      currentHealth: 30
    });
    assert.equal(overchannelRouting.vitalityDamage, 5);
    assert.equal(overchannelRouting.healthDamage, 3);

    // LAW-51: Shield MP = 5 * Field DR * Scale; Voltic x2 vs MP; 1+ MP blocks riders; Disruptor collapse -> Concussive
    const volticShield = calculateDamageMitigation({
      rawDamage: 8,
      damageType: 'voltic',
      shieldFieldDr: 4, // 20 MP
      currentShieldMp: 20,
      sneakAttackBonusRaw: 10
    });
    assert.equal(volticShield.shieldMpAbsorbed, 16);
    assert.equal(volticShield.remainingShieldMp, 4);
    assert.equal(volticShield.ridersBlockedByShield, true);
    assert.equal(volticShield.sneakAttackBonusApplied, 0);
    assert.equal(volticShield.netDamage, 0);

    const pipeline = new DamagePipeline();
    const disruptorRes = pipeline.resolveStrike(
      {
        rawDamage: 20,
        damageType: 'disruptor',
        isCalledShot: true,
        targetLocation: 'optics',
        shieldFieldDr: 2,
        currentShieldMp: 6
      },
      { id: 't1', name: 'Target', current_vitality: 30, current_health: 30, base_hp: 30, armor_dr: 4 },
      [4],
      0,
      0
    );
    assert.equal(disruptorRes.remainingShieldMp, 0);
    assert.equal(disruptorRes.shieldCollapsedToConcussive, true);
    assert.equal(disruptorRes.limbStatus, 'normal', 'Active 1+ MP shield blocks Called Shot limb rider');

    // LAW-53: WIS Toughness on Psyche + Cosmic Entity WIS + 5 Stability
    const psycheMit = calculateDamageMitigation({
      rawDamage: 12,
      damageType: 'psyche',
      staminaToughness: 1,
      wisdomToughness: 5
    });
    assert.equal(psycheMit.staminaSoak, 5);
    assert.equal(psycheMit.netDamage, 7);
    assert.equal(calculateStabilityPool(1, { isCosmicEntity: true, wisdomScore: 6 }), 11);

    // LAW-04 & LAW-58 & LAW-11/34 in Character Engine & DBMFunctionRegistry
    assert.equal(DEFAULT_BACKGROUND_TRAIT_POLICY, 'faction_2_origin_2_occupation_2');
    assert.equal(resolveBackgroundTraitPolicy().totalFreeBackgroundTraits, 6);

    const ledgerRes = await DBMFunctionRegistry.executeToolCall({
      name: 'audit_operator_cp_ledger',
      args: {
        recommendedFeatureCount: 6, // ALL 6 discounted (-1 CP each -> 12 CP, not capped at 4)
        tlMlChoiceBankCp: -10,
        personalHindranceCp: 10,
        archetypeGuidanceCp: 80
      }
    });
    assert.equal(ledgerRes.activeTraitPolicy.id, 'faction_2_origin_2_occupation_2');
    assert.equal(ledgerRes.breakdown.freeBackgroundTraitsGranted, 6);
    assert.equal(ledgerRes.breakdown.featuresCp, 12);
    assert.equal(ledgerRes.breakdown.tlMlChoiceBankCp, -10);
    assert.equal(ledgerRes.archetypeGuidanceCp, 80);

    // Called Shot penalties (0 / -1 / -2 / -3)
    const torsoShot = await DBMFunctionRegistry.executeToolCall({
      name: 'resolve_called_shot',
      args: { targetLocation: 'torso', incomingDamage: 10, armorDr: 2 }
    });
    const legShot = await DBMFunctionRegistry.executeToolCall({
      name: 'resolve_called_shot',
      args: { targetLocation: 'legs', incomingDamage: 10, armorDr: 2 }
    });
    const opticShot = await DBMFunctionRegistry.executeToolCall({
      name: 'resolve_called_shot',
      args: { targetLocation: 'optics', incomingDamage: 10, armorDr: 2 }
    });
    assert.equal(torsoShot.attackPenalty, 0);
    assert.equal(legShot.attackPenalty, -1);
    assert.equal(opticShot.attackPenalty, -3);

    // LAW-56: EUFT Clean Down-Tiers & WS 60 ceiling
    assert.equal(MAX_PLAYABLE_WEALTH_SCORE, 60);
    assert.equal(calculateCreditValue(15, { microMod: -5 }), 160); // 640 * 0.25 = 160
    assert.equal(calculateCreditValue(15, { microMod: -2 }), 368); // 640 * 0.575 = 368
    assert.equal(calculateCreditValue(0, { hasFlaw: true }), 8); // 8 Cr floor
    assert.equal(getComplexityTierV6(60).label, 'Sovereign Playable Ceiling');
    assert.equal(getComplexityTierV6(80).label, 'Plot-Scale Megastructure');

    const econRes = await DBMFunctionRegistry.executeToolCall({
      name: 'evaluate_economatrix_acquisition',
      args: { itemCr: 60, wealthScore: 65, microMod: 0 }
    });
    assert.equal(econRes.wsExceededPlayableCap, true);
    assert.equal(econRes.wealthScore, 60);
    assert.equal(econRes.complexityTierLabel, 'Sovereign Playable Ceiling');
  });

  await t.test('6. Codex registries modernized: Orll/Kannid present, traits 1 CP, zero Dieselpunk/Gothic/Save DC/Overchannel HP', () => {
    const speciesDs = getDatasetByKey('species');
    assert.ok(speciesDs.promptText.includes('Orll') && speciesDs.promptText.includes('Kannid'));

    const traitsDs = getDatasetByKey('traits');
    assert.equal(traitsDs.sampleItem.costs.bp, 1);
    assert.equal(traitsDs.sampleItem.cost_cp, 1);

    const worldDs = getDatasetByKey('world');
    assert.ok(worldDs.promptText.includes('9-digit') || worldDs.promptText.includes('9-Digit'));
    assert.ok(worldDs.sampleItem.twp.split(':').length === 9);

    const registrySrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/pages/Codex/codexPromptRegistry.js'),
      'utf8'
    );
    const configSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'src/pages/Codex/codexSynthesizerConfig.js'),
      'utf8'
    );

    assert.ok(!registrySrc.includes('Dieselpunk') && !configSrc.includes('Dieselpunk'));
    assert.ok(!registrySrc.includes('Gothic Arcology') && !configSrc.includes('Gothic Arcology'));
    assert.ok(!configSrc.includes('Fortitude Save DC = 11'));
    assert.ok(!configSrc.includes('Overchannel Burn (+2 HP/pt)'));
    assert.ok(configSrc.includes("'Orll'") && configSrc.includes("'Kannid'"));
  });
});
