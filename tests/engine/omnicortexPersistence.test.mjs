/**
 * @file omnicortexPersistence.test.mjs
 * @description Automated Unit Test Suite for Omnicortex Local Persistence & Seed-Merging Resilience.
 * 
 * Verifies:
 * 1. Custom modified entries are saved locally via saveOmnicortexCustomEntry.
 * 2. getOmnicortexCustomEntries retrieves saved custom entries reliably.
 * 3. mergeSeedsWithDocs overlays custom species modifications over DEFAULT_SPECIES.
 * 4. mergeSeedsWithDocs preserves custom edits even when Firestore snapshot returns empty or outdated docs.
 * 5. Brand new custom entries (not in default seeds) are preserved in merged results.
 * 6. removeOmnicortexCustomEntry removes entries cleanly.
 * 7. Tombstones prevent deleted entries from resurrecting, while custom entries remain intact.
 */

import test from 'node:test';
import assert from 'node:assert/strict';

// Setup Mock LocalStorage for Node.js test environment
const mockStorage = new Map();
globalThis.localStorage = {
  getItem: (k) => mockStorage.get(k) ?? null,
  setItem: (k, v) => mockStorage.set(k, String(v)),
  removeItem: (k) => mockStorage.delete(k),
  clear: () => mockStorage.clear()
};

import {
  saveOmnicortexCustomEntry,
  getOmnicortexCustomEntries,
  removeOmnicortexCustomEntry,
  getOmnicortexTombstones,
  addOmnicortexTombstone,
  addScopedOmnicortexTombstone,
  removeOmnicortexTombstones,
  removeScopedOmnicortexTombstone,
  clearOmnicortexTombstones,
  mergeSeedsWithDocs,
  getFallbackSeedForCategory,
  CUSTOM_ENTRIES_KEY,
  TOMBSTONES_KEY
} from '../../src/utils/omnicortexPersistence.js';
import { adaptCodexToOmnicortexItem } from '../../src/pages/Codex/codexAssetBridge.js';

test('Omnicortex Persistence: Custom Species modification is saved and retrieved locally', () => {
  mockStorage.clear();

  const customAlterian = {
    id: 'species-aeld-alterian',
    name: 'Alterian (Customized Variant)',
    title: 'Alterian (Aeld Conclave — Sovereign)',
    category: 'species',
    parent_species: 'Aeld',
    species_type: 'Humanoid',
    size: 'Medium',
    description: 'Updated cybernetic-arcane sub-species with augmented neural relays.',
    traits: [
      'trait-awakened-arcane',
      'trait-long-lived-600-years',
      'trait-custom-cybernetic-weave'
    ],
    modifiers: [
      { target: 'Agility', value: 2, type: 'attribute', mode: 'inherent' },
      { target: 'Intellect', value: 2, type: 'attribute', mode: 'inherent' }
    ],
    costs: { bp: 35 },
    updatedAt: new Date().toISOString()
  };

  saveOmnicortexCustomEntry('species', customAlterian);

  const entries = getOmnicortexCustomEntries();
  assert.ok(entries.species, 'Expected species category in custom entries');
  const retrieved = entries.species['species-aeld-alterian'];
  assert.ok(retrieved, 'Expected custom Alterian to be retrieved');
  assert.equal(retrieved.name, 'Alterian (Customized Variant)');
  assert.equal(retrieved.description, 'Updated cybernetic-arcane sub-species with augmented neural relays.');
  assert.equal(retrieved.costs.bp, 35);
});

test('Omnicortex Persistence: mergeSeedsWithDocs overlays custom entry over static DEFAULT_SPECIES', () => {
  mockStorage.clear();

  const customAlterian = {
    id: 'species-aeld-alterian',
    name: 'Alterian (Customized Variant)',
    title: 'Alterian (Custom)',
    category: 'species',
    description: 'User committed description that must not revert.',
    costs: { bp: 42 },
    updatedAt: new Date().toISOString()
  };

  saveOmnicortexCustomEntry('species', customAlterian);

  // Simulate onSnapshot or initial boot returning empty docs list from Firestore (e.g. offline or non-admin)
  const merged = mergeSeedsWithDocs([], 'species');
  assert.ok(merged.length > 0, 'Expected non-empty merged species list');

  const alterian = merged.find(s => s.id === 'species-aeld-alterian');
  assert.ok(alterian, 'Expected Alterian to be present in merged list');
  assert.equal(alterian.name, 'Alterian (Customized Variant)', 'Expected customized name, not default seed');
  assert.equal(alterian.description, 'User committed description that must not revert.');
  assert.equal(alterian.costs.bp, 42);
});

test('Omnicortex Persistence: mergeSeedsWithDocs prefers latest custom entry over outdated Firestore snapshot', () => {
  mockStorage.clear();

  const olderDocFromFirestore = {
    id: 'species-aeld-alterian',
    name: 'Alterian (Old Cloud Version)',
    description: 'Old Cloud Description',
    updatedAt: '2026-01-01T00:00:00.000Z'
  };

  const newerLocalCustomEntry = {
    id: 'species-aeld-alterian',
    name: 'Alterian (Newest Local Edit)',
    description: 'Newest Local Description',
    updatedAt: '2026-10-12T12:00:00.000Z'
  };

  saveOmnicortexCustomEntry('species', newerLocalCustomEntry);

  const merged = mergeSeedsWithDocs([olderDocFromFirestore], 'species');
  const alterian = merged.find(s => s.id === 'species-aeld-alterian');

  assert.ok(alterian);
  assert.equal(alterian.name, 'Alterian (Newest Local Edit)', 'Local newer edit must take priority over stale cloud doc');
  assert.equal(alterian.description, 'Newest Local Description');
});

test('Omnicortex Persistence: Newly created species not in DEFAULT_SPECIES are preserved', () => {
  mockStorage.clear();

  const brandNewSpecies = {
    id: 'species-custom-chronomancer',
    name: 'Chronomancer Xenotype',
    title: 'Temporal Voidborn',
    category: 'species',
    description: 'Entities that exist across overlapping temporal phases.',
    costs: { bp: 50 },
    updatedAt: new Date().toISOString()
  };

  saveOmnicortexCustomEntry('species', brandNewSpecies);

  const merged = mergeSeedsWithDocs([], 'species');
  const found = merged.find(s => s.id === 'species-custom-chronomancer');

  assert.ok(found, 'Brand new custom species must appear in merged catalog');
  assert.equal(found.name, 'Chronomancer Xenotype');
  assert.equal(found.costs.bp, 50);
});

test('Omnicortex Persistence: removeOmnicortexCustomEntry cleans up local custom entries', () => {
  mockStorage.clear();

  const customAlterian = {
    id: 'species-aeld-alterian',
    name: 'Alterian (Temporary Edit)',
    category: 'species'
  };

  saveOmnicortexCustomEntry('species', customAlterian);
  assert.ok(getOmnicortexCustomEntries().species['species-aeld-alterian']);

  removeOmnicortexCustomEntry('species', 'species-aeld-alterian');
  assert.equal(getOmnicortexCustomEntries().species['species-aeld-alterian'], undefined);

  // Once removed, mergeSeedsWithDocs returns the original canonical seed
  const merged = mergeSeedsWithDocs([], 'species');
  const alterian = merged.find(s => s.id === 'species-aeld-alterian');
  assert.ok(alterian);
  assert.equal(alterian.name, 'Alterian', 'Should revert to canonical seed name when custom entry is deleted');
});

test('Omnicortex Persistence: Tombstones prevent deleted seeds from resurrecting', () => {
  mockStorage.clear();

  addOmnicortexTombstone('species-aeld-alterian');
  const tombstones = getOmnicortexTombstones();
  assert.ok(tombstones.includes('species-aeld-alterian'));

  const merged = mergeSeedsWithDocs([], 'species');
  const alterian = merged.find(s => s.id === 'species-aeld-alterian');
  assert.equal(alterian, undefined, 'Tombstoned seed must not appear in merged list');

  // Clearing tombstone restores it
  clearOmnicortexTombstones('species');
  const restored = mergeSeedsWithDocs([], 'species');
  const restoredAlterian = restored.find(s => s.id === 'species-aeld-alterian');
  assert.ok(restoredAlterian, 'Cleared tombstone allows canonical seed to reappear');
});

test('Omnicortex Persistence: Legacy v5 cached factions are purged when superseded by deprecated_v5 or v6 v5_id while homebrew stays intact', () => {
  mockStorage.clear();

  saveOmnicortexCustomEntry('factions', {
    id: 'faction-auluran-clans',
    name: 'Auluran Clans',
    skill_package: ['Nature (+5)'],
    updatedAt: '2026-06-01T00:00:00.000Z'
  });
  saveOmnicortexCustomEntry('factions', {
    id: 'faction-radiant-impyrium',
    name: 'Radiant Impyrium',
    updatedAt: '2026-06-01T00:00:00.000Z'
  });
  saveOmnicortexCustomEntry('factions', {
    id: 'entry_custom_faction_1',
    name: 'Homebrew Rim Syndicate',
    is_custom: true,
    traits: ['Trait A', 'Trait B'],
    updatedAt: '2026-06-01T00:00:00.000Z'
  });

  const docsFromFirestore = [
    {
      id: 'faction-auluran-clans',
      name: 'Auluran Clans',
      status: 'deprecated_v5',
      _compendium: { source: 'official_compendium' }
    },
    {
      id: 'faction_1_04_auluranclans',
      v5_id: 'faction-auluran-clans',
      name: 'The Auluran Clans / The Auluran Collective',
      status: 'canonical',
      traits: ['Pseudo-Symbiotic Graft Port & Olfactory Bio-Link', 'Immune-System Vigilance & Canopy Communion'],
      _compendium: { source: 'official_compendium', ssot_version: '6.309', synced_at: '2026-12-02T10:00:00.000Z' }
    },
    {
      id: 'faction_1_04_impyrium_radiant',
      v5_id: 'faction-radiant-impyrium',
      name: 'The Radiant Impyrium & Returned Grand Fleet',
      status: 'canonical',
      traits: ['Calculated Stoicism', 'Synchronized Halo Etiquette'],
      _compendium: { source: 'official_compendium', ssot_version: '6.309', synced_at: '2026-12-02T10:00:00.000Z' }
    }
  ];

  const merged = mergeSeedsWithDocs(docsFromFirestore, 'factions');
  const ids = merged.map(f => f.id);

  assert.ok(!ids.includes('faction-auluran-clans'), 'Legacy v5 Auluran cache entry must not resurrect alongside deprecated_v5/v6 docs');
  assert.ok(!ids.includes('faction-radiant-impyrium'), 'Legacy v5 Radiant cache entry must not resurrect when superseded by v5_id');
  assert.ok(ids.includes('faction_1_04_auluranclans'), 'Canonical v6 Auluran doc must remain present');
  assert.ok(ids.includes('faction_1_04_impyrium_radiant'), 'Canonical v6 Radiant doc must remain present');
  assert.ok(ids.includes('entry_custom_faction_1'), 'Explicit homebrew faction entry must remain preserved');

  const storedAfterPurge = getOmnicortexCustomEntries().factions || {};
  assert.equal(storedAfterPurge['faction-auluran-clans'], undefined, 'Superseded legacy Auluran cache entry should be purged from storage');
  assert.equal(storedAfterPurge['faction-radiant-impyrium'], undefined, 'Superseded legacy Radiant cache entry should be purged from storage');
  assert.ok(storedAfterPurge['entry_custom_faction_1'], 'Homebrew cache entry must remain in storage');
});

test('Omnicortex Persistence: Official v6 docs with newer _compendium.synced_at supersede older local cache without updatedAt', () => {
  mockStorage.clear();

  saveOmnicortexCustomEntry('factions', {
    id: 'faction_1_04_auluranclans',
    name: 'Stale Cached Auluran',
    traits: [],
    updatedAt: '2026-12-01T00:00:00.000Z'
  });

  const merged = mergeSeedsWithDocs([
    {
      id: 'faction_1_04_auluranclans',
      v5_id: 'faction-auluran-clans',
      name: 'The Auluran Clans / The Auluran Collective',
      status: 'canonical',
      traits: ['Pseudo-Symbiotic Graft Port & Olfactory Bio-Link', 'Immune-System Vigilance & Canopy Communion'],
      _compendium: {
        source: 'official_compendium',
        ssot_version: '6.309',
        synced_at: '2026-12-02T10:28:00.000Z'
      }
    }
  ], 'factions');

  const auluran = merged.find(f => f.id === 'faction_1_04_auluranclans');
  assert.ok(auluran);
  assert.equal(auluran.name, 'The Auluran Clans / The Auluran Collective');
  assert.equal(auluran.traits.length, 2);
});

test('Omnicortex Persistence: mergeSeedsWithDocs deduplicates v5 + v6 faction pairs even when v5 lacks deprecated_v5 status', () => {
  mockStorage.clear();

  const docsFromFirestore = [
    {
      id: 'faction-auluran-clans',
      v6_id: 'faction_1_04_auluranclans',
      name: 'Auluran Clans',
      description: 'Legacy v5 record without deprecated_v5 marker.'
    },
    {
      id: 'faction_1_04_auluranclans',
      v5_id: 'faction-auluran-clans',
      name: 'The Auluran Clans / The Auluran Collective',
      description: 'Canonical v6 record.',
      _compendium: {
        source: 'official_compendium',
        ssot_version: '6.309',
        synced_at: '2026-12-02T10:28:00.000Z'
      }
    }
  ];

  const merged = mergeSeedsWithDocs(docsFromFirestore, 'factions');
  const auluranMatches = merged.filter(
    f => f.id === 'faction-auluran-clans' || f.id === 'faction_1_04_auluranclans'
  );
  assert.equal(auluranMatches.length, 1, 'v5 and v6 faction pair must collapse to a single canonical Cortex entry');
  assert.equal(auluranMatches[0].id, 'faction_1_04_auluranclans');
});

test('Omnicortex Persistence: mergeSeedsWithDocs preserves userModified edits over matchingSeed fields', () => {
  mockStorage.clear();

  const editedGear = {
    id: 'gear-medkit',
    name: 'Field Medkit',
    category: 'Tactical Utility',
    description: 'User customized medical/tactical field kit.',
    userModified: true,
    updatedAt: '2026-12-17T12:00:00.000Z'
  };

  const merged = mergeSeedsWithDocs([editedGear], 'gear');
  const found = merged.find(g => g.id === 'gear-medkit');
  assert.ok(found);
  assert.equal(found.category, 'Tactical Utility');
  assert.equal(found.description, 'User customized medical/tactical field kit.');
});

test('Omnicortex Persistence: Scoped tombstones hide moved items in source collection without hiding them in destination', () => {
  mockStorage.clear();

  const movedAsset = {
    id: 'gear-portable-beacon',
    name: 'Portable Subspace Beacon',
    category: 'Valuables & Relics',
    collection: 'other',
    userModified: true,
    updatedAt: '2026-12-17T12:00:00.000Z'
  };

  addScopedOmnicortexTombstone('gear', movedAsset.id);
  saveOmnicortexCustomEntry('other', movedAsset);

  const gearList = mergeSeedsWithDocs([movedAsset], 'gear');
  const otherList = mergeSeedsWithDocs([], 'other');

  assert.equal(gearList.find(i => i.id === movedAsset.id), undefined, 'Moved item must stay hidden in source collection');
  assert.ok(otherList.find(i => i.id === movedAsset.id), 'Moved item must remain visible in destination collection');

  removeScopedOmnicortexTombstone('gear', movedAsset.id);
});

test('Codex Bridge: adaptCodexToOmnicortexItem preserves user-modified sub-category and property fields', () => {
  const formData = {
    id: 'gear-custom-scanner',
    name: 'Custom Tactical Scanner',
    category: 'Tactical Utility',
    tech_level: 3,
    meta_level: 0,
    craft_dc: 18,
    costs: { credits: 1600, bp: 0 },
    sockets: { max: 2, used: 1, tier: 'Socket', allocated: [] }
  };

  const exportedGear = adaptCodexToOmnicortexItem(formData, { credit_value: 1600 }, 'equipment', 'gear');
  assert.equal(exportedGear.category, 'Tactical Utility');
  assert.equal(exportedGear.collection, 'gear');
  assert.equal(exportedGear.craft_dc, 18);
  assert.equal(exportedGear.costs.credits, 1600);
  assert.equal(exportedGear.sockets.max, 2);

  const exportedArmor = adaptCodexToOmnicortexItem(
    { ...formData, id: 'armor-custom-plate', category: 'Heavyweight' },
    { credit_value: 2560 },
    'armor',
    'armoring'
  );
  assert.equal(exportedArmor.category, 'Heavyweight');
  assert.equal(exportedArmor.collection, 'armoring');
  assert.equal(exportedArmor.costs.credits, 1600);

  const exportedFeature = adaptCodexToOmnicortexItem(
    { id: 'feat-custom-1', name: 'Tactical Surge', category: 'Combat', cp: 3 },
    {},
    'features',
    'features'
  );
  assert.equal(exportedFeature.category, 'Combat');
  assert.equal(exportedFeature.collection, 'features');
});
