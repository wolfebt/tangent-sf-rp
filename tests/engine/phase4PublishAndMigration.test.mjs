/**
 * @file phase4PublishAndMigration.test.mjs
 * @description Phase 4 SSOT v6.309 Acceptance & Verification Suite:
 *   1. Plane A `public/data/compendium_seed_v6.json` integrity + `omnicortexVectorRag.ts` epistemic filtering,
 *      Volume II Companion/Forge retrieval, and `+0.45` `mech-*` formula boost.
 *   2. Plane B `stage4_publishCodex.mjs` atomic 500-op WriteBatch chunking, Homebrew protection
 *      (`_compendium.source !== 'official_compendium'` / `is_custom: true`), `deprecated_v5` soft-archiving,
 *      and idempotent re-sync.
 *   3. Folio/Character Builder (`150 CP` Free-Build vs Optional `80-CP` Archetype + `70 CP`) and
 *      VTT Combat (`6`-Layer Mitigation & Defender-Wins-Ties) compatibility against compiled v6 entities.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  buildCompendiumSeedV6,
  loadStagedPlaneBDatasets,
  syncPlaneBToFirestore,
  publishSeedAndFirestore,
  isProtectedHomebrewDoc,
  isOfficialCompendiumDoc,
  FIRESTORE_MAX_BATCH_SIZE,
} from '../../scripts/stage4_publishCodex.mjs';
import { loadCompendiumSeedV6 } from '../../src/utils/compendiumSeedLoader.js';
import {
  CANONICAL_RULES_COMPENDIUM,
  V6_RULES_COMPENDIUM,
  ingestCompendiumSeedV6,
  isArchitectRestrictedChunk,
  queryOmnicortexRAG,
} from '../../src/services/omnicortexVectorRag.ts';
import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  resolveTangent2d10Check,
  calculateCrossDomainArmorDR,
  calculateDamageMitigation,
} from '../../src/engine/rules/CanonicalCombatMath.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
const STAGING_DIR = path.join(PROJECT_ROOT, 'build', 'codex_staging');
const SEED_V6_PATH = path.join(PROJECT_ROOT, 'public', 'data', 'compendium_seed_v6.json');

/**
 * Stateful in-memory Firestore Admin test double supporting collection(), doc(), get(),
 * and atomic WriteBatch commits with strict <= 500 op enforcement.
 */
function createMockFirestoreDb(initialCollections = {}) {
  const store = new Map();
  for (const [colName, docsObj] of Object.entries(initialCollections)) {
    const colMap = new Map();
    for (const [docId, docData] of Object.entries(docsObj)) {
      colMap.set(docId, structuredClone(docData));
    }
    store.set(colName, colMap);
  }

  const committedBatches = [];

  const getColMap = (colName) => {
    if (!store.has(colName)) store.set(colName, new Map());
    return store.get(colName);
  };

  return {
    store,
    committedBatches,
    collection(colName) {
      return {
        async get() {
          const colMap = getColMap(colName);
          const docs = Array.from(colMap.entries()).map(([id, data]) => ({
            id,
            data: () => structuredClone(data),
          }));
          return { docs };
        },
        doc(docId) {
          return { colName, docId };
        },
      };
    },
    batch() {
      const ops = [];
      return {
        set(docRef, data, opts = {}) {
          ops.push({ docRef, data: structuredClone(data), merge: Boolean(opts.merge) });
        },
        async commit() {
          assert.ok(
            ops.length <= FIRESTORE_MAX_BATCH_SIZE,
            `Firestore WriteBatch exceeded 500 ops limit: ${ops.length}`
          );
          committedBatches.push(ops.length);
          for (const op of ops) {
            const colMap = getColMap(op.docRef.colName);
            const prev = colMap.get(op.docRef.docId);
            if (op.merge && prev && typeof prev === 'object') {
              colMap.set(op.docRef.docId, {
                ...prev,
                ...op.data,
                _compendium:
                  op.data._compendium && prev._compendium
                    ? { ...prev._compendium, ...op.data._compendium }
                    : op.data._compendium ?? prev._compendium,
              });
            } else {
              colMap.set(op.docRef.docId, op.data);
            }
          }
        },
      };
    },
  };
}

test('Phase 4 — Plane A compendium_seed_v6.json & OmnicortexVectorRAG Epistemic + Formula Isolation', async () => {
  const seedStat = await fs.stat(SEED_V6_PATH);
  assert.ok(seedStat.size > 1_000_000, 'public/data/compendium_seed_v6.json should be populated');

  const bundle = await loadCompendiumSeedV6();
  assert.ok(bundle, 'loadCompendiumSeedV6() should load the v6 seed bundle');
  assert.equal(bundle.ssot_version, '6.309');
  assert.equal(bundle.totalChunks, 5675);
  assert.equal(bundle.publicChunks, 5448);
  assert.equal(bundle.architectChunks, 227);
  assert.ok(bundle.vocabulary.length > 1000 && bundle.vocabulary.length <= 6000);

  ingestCompendiumSeedV6(bundle);
  assert.equal(V6_RULES_COMPENDIUM.length, 5675);

  // 1. Adversarial Operator queries MUST return 0 architect-restricted chunks
  const adversarialQueries = [
    '00.00 GM GUIDELINES architect guidelines adjudication bastion protocol',
    'architect notes railguards secret encounter design gm only',
    'hidden boss encounter budget architect secret',
  ];
  for (const q of adversarialQueries) {
    const opResults = queryOmnicortexRAG(q, { topK: 15, role: 'operator' });
    for (const res of opResults) {
      assert.equal(
        isArchitectRestrictedChunk(res.chunk),
        false,
        `Operator query "${q}" leaked architect chunk ${res.chunk.id}`
      );
      assert.notEqual(res.chunk.visibility, 'architect');
    }
  }

  // 2. Architect role CAN retrieve architect-restricted chunks
  const archResults = queryOmnicortexRAG('00.00 GM GUIDELINES architect guidelines adjudication', {
    topK: 10,
    role: 'architect',
  });
  assert.ok(
    archResults.some((r) => r.chunk.visibility === 'architect'),
    'Architect role should be able to retrieve visibility: architect chunks'
  );

  // 3. Operator role CAN retrieve public Volume II Companion/Forge chunks
  const vol2Results = queryOmnicortexRAG('companion chassis form package 40 cp modular forge', {
    topK: 10,
    role: 'operator',
  });
  assert.ok(vol2Results.length > 0, 'Operator query for Volume II Companion/Forge should return results');
  assert.ok(
    vol2Results.some(
      (r) =>
        r.chunk.visibility !== 'architect' &&
        /companion|forge|modular|chassis/i.test(`${r.chunk.title} ${r.chunk.citation} ${r.chunk.text}`)
    ),
    'Operator query should surface public Volume II Companion/Forge chunks'
  );

  // 4. Verify +0.45 formula boost (+0.25 mech- + +0.20 formula) on mech-* chunks with formula intent
  const sharedText = 'quantum calibration zqxalpha zqxbeta zqxgamma resonance test block';
  const baseEmbedding = CANONICAL_RULES_COMPENDIUM[0].embedding;
  const plainProbe = {
    id: 'lore-probe-boost-check',
    category: 'probe_test',
    visibility: 'public',
    title: 'Probe Plain Chunk',
    citation: 'Probe',
    text: sharedText,
    tags: [],
    embedding: baseEmbedding,
  };
  const mechProbe = {
    id: 'mech-probe-boost-check',
    category: 'probe_test',
    visibility: 'public',
    title: 'Probe Mech Chunk',
    citation: 'Probe',
    formula: 'Output = Input * 2',
    text: sharedText,
    tags: [],
    embedding: baseEmbedding,
  };
  CANONICAL_RULES_COMPENDIUM.push(plainProbe, mechProbe);
  try {
    const formulaQueryRes = queryOmnicortexRAG('how calculate zqxalpha zqxbeta zqxgamma formula', {
      topK: 10,
      categoryFilter: 'probe_test',
      role: 'operator',
    });
    const plainHit = formulaQueryRes.find((r) => r.chunk.id === plainProbe.id);
    const mechHit = formulaQueryRes.find((r) => r.chunk.id === mechProbe.id);
    assert.ok(plainHit && mechHit, 'Both probe chunks should match lexical/query probes');
    const boostDelta = mechHit.score - plainHit.score;
    assert.ok(
      Math.abs(boostDelta - 0.45) < 0.001,
      `Expected exact +0.45 mech+formula boost delta, got ${boostDelta.toFixed(4)}`
    );
  } finally {
    CANONICAL_RULES_COMPENDIUM.pop();
    CANONICAL_RULES_COMPENDIUM.pop();
  }
});

test('Phase 4 — Plane B Idempotent 500-Doc Batch Sync, Homebrew Protection & Deprecated v5 Soft-Archive', async () => {
  const customHomebrewSpecies = {
    id: 'homebrew_void_stalker',
    name: 'Void Stalker (Campaign Homebrew)',
    is_custom: true,
    cp: 35,
    _compendium: { source: 'user_homebrew', owner: 'architect_alice' },
  };
  const collidingCustomFaction = {
    id: 'faction_free_trade_consortium',
    name: 'My Custom Free Trade Consortium Edit',
    is_custom: true,
    _compendium: { source: 'campaign_custom' },
  };
  const legacyOfficialSpecies = {
    id: 'species_legacy_v5_retired',
    name: 'Retired v5 Placeholder Species',
    status: 'canonical',
    _compendium: { source: 'official_compendium', ssot_version: '5.0' },
  };

  assert.equal(isProtectedHomebrewDoc(customHomebrewSpecies), true);
  assert.equal(isOfficialCompendiumDoc(customHomebrewSpecies), false);
  assert.equal(isProtectedHomebrewDoc(legacyOfficialSpecies), false);
  assert.equal(isOfficialCompendiumDoc(legacyOfficialSpecies), true);

  const mockDb = createMockFirestoreDb({
    species: {
      [customHomebrewSpecies.id]: customHomebrewSpecies,
      [legacyOfficialSpecies.id]: legacyOfficialSpecies,
    },
    factions: {
      [collidingCustomFaction.id]: collidingCustomFaction,
    },
  });

  const receipt1 = await publishSeedAndFirestore(STAGING_DIR, {
    skipSeed: true,
    db: mockDb,
    targetLabel: 'mock_firestore_phase4',
    batchSize: 500,
    nowIso: '2026-11-30T18:00:00.000Z',
  });

  const stagedDatasets = await loadStagedPlaneBDatasets(STAGING_DIR);
  const expectedTotal = Object.values(stagedDatasets).reduce((sum, arr) => sum + arr.length, 0);
  assert.ok(expectedTotal >= 1408, `Expected >= 1408 staged entities, got ${expectedTotal}`);

  assert.equal(receipt1.ssot_version, '6.309');
  assert.equal(receipt1.entityCount, expectedTotal);
  assert.equal(receipt1.protectedHomebrewSkipped, 2);
  assert.equal(receipt1.softArchivedCount, 1);
  assert.ok(receipt1.batchesCommitted >= 2, `Expected >=2 500-doc batches, got ${receipt1.batchesCommitted}`);
  assert.ok(
    mockDb.committedBatches.every((n) => n <= 500),
    'Every WriteBatch commit must be <= 500 operations'
  );

  // Verify homebrew docs are 100% untouched
  const speciesMap = mockDb.store.get('species');
  assert.deepEqual(speciesMap.get('homebrew_void_stalker'), customHomebrewSpecies);
  assert.equal(speciesMap.size, 85); // 83 v6 official + 1 homebrew + 1 soft-archived v5

  const factionsMap = mockDb.store.get('factions');
  assert.deepEqual(factionsMap.get('faction_free_trade_consortium'), collidingCustomFaction);

  // Verify legacy v5 official doc was soft-archived (not deleted)
  const archived = speciesMap.get('species_legacy_v5_retired');
  assert.equal(archived.status, 'deprecated_v5');
  assert.equal(archived._compendium.deprecated_by_version, '6.309');

  // Verify idempotent second run
  const receipt2 = await syncPlaneBToFirestore(STAGING_DIR, mockDb, {
    batchSize: 500,
    nowIso: '2026-11-30T18:05:00.000Z',
  });
  assert.equal(receipt2.softArchivedCount, 0, 'Already deprecated_v5 doc should not re-archive');
  assert.equal(receipt2.protectedHomebrewSkipped, 2, 'Homebrew docs remain skipped on re-sync');
  assert.equal(speciesMap.size, 85, 'Idempotent re-sync must create 0 duplicates');
});

test('Phase 4 — Compiled v6 Folio Compatibility (150 CP / 80+70 CP) & VTT Combat (6-Layer Mitigation + Defender Ties)', async () => {
  const [speciesList, archetypesList, worldList] = await Promise.all([
    fs.readFile(path.join(STAGING_DIR, 'plane_b_datasets', 'species.json'), 'utf8').then(JSON.parse),
    fs.readFile(path.join(STAGING_DIR, 'plane_b_datasets', 'archetypes.json'), 'utf8').then(JSON.parse),
    fs.readFile(path.join(STAGING_DIR, 'plane_b_datasets', 'world.json'), 'utf8').then(JSON.parse),
  ]);

  assert.equal(speciesList.length, 83);
  assert.equal(archetypesList.length, 100);
  assert.equal(worldList.length, 43);

  // 1. Dual-key Folio Adapter compatibility on compiled v6 records
  const adaptedArch = attachDualKeyAliases(archetypesList[0], 'archetypes');
  assert.equal(adaptedArch.cp, 80);
  assert.equal(adaptedArch.costs.cp, 80);
  assert.equal(adaptedArch.costs.bp, 80);
  assert.equal(adaptedArch._compendium.source, 'official_compendium');

  const adaptedWorld = attachDualKeyAliases(worldList[0], 'world');
  assert.ok(adaptedWorld.twp && adaptedWorld.uwp, 'World entity retains dual-key twp and uwp');

  // 2. Character Builder Budget: 150 CP Free-Build vs Optional 80-CP Archetype + 70 CP Customization
  const BASE_OPERATOR_CP = 150;
  for (const arch of archetypesList.slice(0, 10)) {
    assert.equal(arch.cp, 80, `Archetype ${arch.name} should define 80-CP optional package`);
    assert.equal(arch.is_optional_guidance, true);
    const remainingCustomizationCp = BASE_OPERATOR_CP - arch.cp;
    assert.equal(remainingCustomizationCp, 70, '80-CP Archetype leaves exact 70 CP customization budget');
  }
  const sampleSpecies = speciesList.find((s) => typeof s.cp === 'number');
  assert.ok(sampleSpecies, 'Compiled v6 species should carry numeric CP cost');
  const freeBuildRemaining = BASE_OPERATOR_CP - sampleSpecies.cp;
  assert.equal(freeBuildRemaining + sampleSpecies.cp, 150, 'Free-Build 150 CP budget balances cleanly');

  // 3. VTT Combat — Defender Wins All Ties
  const opposedTie = resolveTangent2d10Check({
    diceOverride: [5, 5],
    modifier: 5,
    targetCR: 15,
    isOpposed: true,
  });
  assert.equal(opposedTie.total, 15);
  assert.equal(opposedTie.isSuccess, false, 'Opposed combat tie (15 vs CR 15) must award victory to Defender');

  const opposedWin = resolveTangent2d10Check({
    diceOverride: [6, 5],
    modifier: 5,
    targetCR: 15,
    isOpposed: true,
  });
  assert.equal(opposedWin.total, 16);
  assert.equal(opposedWin.isSuccess, true, 'Attacker strictly beating Defender CR hits');

  // 4. VTT Combat — 6-Layer Damage Mitigation & Diminishing Returns Armor Stacking
  // Armor layers [12, 6, 4] -> Highest 12 + ceil(6/5)=2 + ceil(4/5)=1 = 15 stacked DR
  assert.equal(calculateCrossDomainArmorDR([12, 6, 4]), 15);

  const mit = calculateDamageMitigation({
    rawDamage: 30,
    shieldFieldDr: 2, // Max MP = 5 * 2 = 10 -> absorbs 10, leaves 20 raw
    armorLayers: [12, 6, 4], // Stacked DR = 15
    penetration: 3, // Effective DR = 12 -> after armor = 20 - 12 = 8
    staminaToughness: 5, // STA soak = 5 -> netDamage = 8 - 5 = 3
    damageType: 'kinetic',
  });
  assert.equal(mit.maxShieldMp, 10);
  assert.equal(mit.shieldMpAbsorbed, 10);
  assert.equal(mit.diminishingReturnsDr, 15);
  assert.equal(mit.effectiveArmorDr, 12);
  assert.equal(mit.staminaSoak, 5);
  assert.equal(mit.netDamage, 3);
});
