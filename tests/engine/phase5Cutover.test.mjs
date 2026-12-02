/**
 * @file phase5Cutover.test.mjs
 * @description Phase 5 Production Cutover Safeguard Tests (SSOT v6.309):
 *   1. `mergeSeedsWithDocs` hides `status === 'deprecated_v5'` records, suppresses duplicate
 *      legacy hyphen-ID fallback seeds when `official_compendium` v6.309 docs are present,
 *      preserves user `entry_*` and custom homebrew records, and keeps offline fallback intact.
 *   2. `syncPlaneBToFirestore` with `archiveLegacyV5: true` soft-archives pre-v6 hyphenated
 *      official seed IDs (`species-aeld-alterian`, `invocation-acute-senses`), leaves user `entry_*`
 *      docs (`entry_1787660282685`, `entry_1788267477201`) 100% untouched, and respects
 *      `skipDeprecationArchive: true` for safe `--only Q-###` partial delta updates.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { mergeSeedsWithDocs } from '../../src/utils/omnicortexPersistence.js';
import {
  isLegacyPreV6OfficialDoc,
  loadStagedPlaneBDatasets,
  syncPlaneBToFirestore,
} from '../../scripts/stage4_publishCodex.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');
const STAGING_DIR = path.join(PROJECT_ROOT, 'build', 'codex_staging');

function createMockDb(initialCollections = {}) {
  const store = new Map();
  for (const [colName, docsObj] of Object.entries(initialCollections)) {
    const colMap = new Map();
    for (const [docId, docData] of Object.entries(docsObj)) {
      colMap.set(docId, structuredClone(docData));
    }
    store.set(colName, colMap);
  }

  const getColMap = (colName) => {
    if (!store.has(colName)) store.set(colName, new Map());
    return store.get(colName);
  };

  return {
    store,
    collection(colName) {
      return {
        async get() {
          const docs = Array.from(getColMap(colName).entries()).map(([id, data]) => ({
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

test('Phase 5 — mergeSeedsWithDocs hides deprecated_v5, prevents v5+v6 duplication, and preserves user entries', () => {
  const v6Species = {
    id: 'species_1_03_aeld_alterian_celestine',
    name: 'CELESTINE (ALTERIAN AELD)',
    status: 'canonical',
    cp: 25,
    _compendium: { source: 'official_compendium', ssot_version: '6.309' },
  };
  const deprecatedV5Species = {
    id: 'species-aeld-alterian',
    name: 'Alterian',
    status: 'deprecated_v5',
    _compendium: { source: 'official_compendium', deprecated_by_version: '6.309' },
  };
  const userCustomEntry = {
    id: 'entry_1787660282685',
    name: 'Operator Custom Variant',
    is_custom: true,
  };

  const merged = mergeSeedsWithDocs([v6Species, deprecatedV5Species, userCustomEntry], 'species', []);
  assert.equal(merged.length, 2, 'Only active v6 official doc + user entry should appear (zero v5 duplicates)');
  assert.equal(merged.some((d) => d.status === 'deprecated_v5'), false);
  assert.equal(merged.some((d) => d.id === 'entry_1787660282685'), true);

  // Offline / empty fallback must still work cleanly when no v6 Firestore docs exist
  const offlineFallback = mergeSeedsWithDocs([], 'species', []);
  assert.ok(offlineFallback.length >= 20, 'Empty Firestore still falls back to local seed catalog');
});

test('Phase 5 — isLegacyPreV6OfficialDoc & syncPlaneBToFirestore protect user entry_* docs during cutover & partial delta sync', async () => {
  const legacyV5Species = { id: 'species-aeld-alterian', name: 'Alterian' };
  const legacyV5Invocation = { id: 'invocation-acute-senses', name: 'Acute Senses' };
  const userEntryInvocation = { id: 'entry_1787660282685', name: 'TEST', updatedAt: '2026-08-25T12:18:02.685Z' };
  const userEntryWorld = { id: 'entry_1788267477201', name: 'abc', updatedAt: '2026-09-01T12:57:57.201Z' };

  assert.equal(isLegacyPreV6OfficialDoc(legacyV5Species.id, legacyV5Species), true);
  assert.equal(isLegacyPreV6OfficialDoc(legacyV5Invocation.id, legacyV5Invocation), true);
  assert.equal(isLegacyPreV6OfficialDoc('template-alien', { name: 'Alien Faction Template' }), true);
  assert.equal(isLegacyPreV6OfficialDoc('defensive-chitinous-shell-armor', { name: 'Armor (Chitinous Shell)' }), true);
  assert.equal(isLegacyPreV6OfficialDoc(userEntryInvocation.id, userEntryInvocation), false);
  assert.equal(isLegacyPreV6OfficialDoc(userEntryWorld.id, userEntryWorld), false);

  const mockDb = createMockDb({
    species: {
      [legacyV5Species.id]: legacyV5Species,
    },
    invocations: {
      [legacyV5Invocation.id]: legacyV5Invocation,
      [userEntryInvocation.id]: userEntryInvocation,
    },
    world: {
      [userEntryWorld.id]: userEntryWorld,
    },
  });

  // 1. Cutover run with archiveLegacyV5: true
  const receipt = await syncPlaneBToFirestore(STAGING_DIR, mockDb, {
    archiveLegacyV5: true,
    batchSize: 500,
    nowIso: '2026-11-30T18:10:00.000Z',
  });

  const stagedDatasets = await loadStagedPlaneBDatasets(STAGING_DIR);
  const expectedTotal = Object.values(stagedDatasets).reduce((sum, arr) => sum + arr.length, 0);
  assert.ok(expectedTotal >= 1408, `Expected >= 1408 staged entities, got ${expectedTotal}`);

  assert.equal(receipt.entityCount, expectedTotal);
  assert.equal(receipt.upsertedCount, expectedTotal);
  assert.equal(receipt.softArchivedCount, 2, 'Only pre-v6 official hyphen IDs should be soft-archived');
  assert.equal(receipt.protectedHomebrewSkipped, 2, 'Both user entry_* docs must be protected');

  assert.equal(mockDb.store.get('species').get(legacyV5Species.id).status, 'deprecated_v5');
  assert.equal(mockDb.store.get('invocations').get(legacyV5Invocation.id).status, 'deprecated_v5');
  assert.deepEqual(mockDb.store.get('invocations').get(userEntryInvocation.id), userEntryInvocation);
  assert.deepEqual(mockDb.store.get('world').get(userEntryWorld.id), userEntryWorld);

  // 2. Partial `--only` delta sync with skipDeprecationArchive: true must NOT soft-archive sibling official docs
  const partialDb = createMockDb({
    species: {
      species_other_official: {
        id: 'species_other_official',
        name: 'Other Official',
        status: 'canonical',
        _compendium: { source: 'official_compendium', ssot_version: '6.309' },
      },
    },
  });
  const partialReceipt = await syncPlaneBToFirestore(STAGING_DIR, partialDb, {
    datasets: {
      species: [{ id: 'species_partial_update', name: 'Partial Species', status: 'canonical' }],
    },
    skipDeprecationArchive: true,
    batchSize: 500,
  });

  assert.equal(partialReceipt.softArchivedCount, 0);
  assert.equal(partialDb.store.get('species').get('species_other_official').status, 'canonical');
  assert.equal(partialDb.store.get('species').get('species_partial_update').status, 'canonical');
});
