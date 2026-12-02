import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { calculateSpeciesBP } from '../../src/engines/tangentEntityEngines.js';
import { DEFAULT_SPECIES } from '../../src/data/speciesData.js';
import { DEFAULT_SPECIES_TRAITS } from '../../src/data/speciesTraitsData.js';
import { DEFAULT_SPECIES_DISADVANTAGES } from '../../src/data/speciesDisadvantagesData.js';
import { DEFAULT_SPECIES_TYPES } from '../../src/data/speciesTypesData.js';
import { DEFAULT_FEATURES } from '../../src/data/featuresData.js';
import { SPECIES_TYPES } from '../../src/constants/species.js';
import { categoryConfig } from '../../src/components/DBM/categoryConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagingDatasetsDir = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets');

const speciesContext = {
  traits: DEFAULT_SPECIES_TRAITS,
  disadvantages: DEFAULT_SPECIES_DISADVANTAGES,
  species_types: DEFAULT_SPECIES_TYPES,
  features: DEFAULT_FEATURES,
};

const traitIdSet = new Set(DEFAULT_SPECIES_TRAITS.map((t) => String(t.id || '').toLowerCase()));
const disadIdSet = new Set(DEFAULT_SPECIES_DISADVANTAGES.map((d) => String(d.id || '').toLowerCase()));
const featureIdSet = new Set(DEFAULT_FEATURES.map((f) => String(f.id || '').toLowerCase()));
const speciesTypeKeys = new Set([
  ...Object.keys(SPECIES_TYPES).map((k) => k.toLowerCase()),
  ...Object.values(SPECIES_TYPES).map((v) => String(v.id || '').toLowerCase()),
  ...DEFAULT_SPECIES_TYPES.map((t) => String(t.id || '').toLowerCase()),
  ...DEFAULT_SPECIES_TYPES.map((t) => String(t.name || '').toLowerCase()),
]);
const allowedLineageOptions = new Set(categoryConfig.species.fields.parent_species.options);

function assertCleanSpeciesBalance(record, assetType, label) {
  const result = evaluateAssetBuildCost(record, assetType, speciesContext);
  assert.equal(
    result.status,
    'valid',
    `${label}: expected status === 'valid', got '${result.status}' (${JSON.stringify(result.unaccountedItems)})`
  );
  assert.equal(
    result.unaccountedItems.length,
    0,
    `${label}: expected 0 unaccountedItems, got ${JSON.stringify(result.unaccountedItems)}`
  );
  assert.equal(
    result.actualValue,
    result.expectedValue,
    `${label}: expected actualValue (${result.actualValue}) === expectedValue (${result.expectedValue})`
  );

  const zeroFallback = calculateSpeciesBP({ ...record, cp: 0, bp: 0, costs: {} }, speciesContext);
  const expectedCp = Number(record.cp ?? record.costs?.cp ?? 0);
  if (assetType === 'species') {
    assert.equal(
      zeroFallback.totalCPUsed,
      expectedCp,
      `${label}: zero-fallback calculateSpeciesBP (${zeroFallback.totalCPUsed}) !== stored CP (${expectedCp})`
    );
  }
}

test('SSOT v6.309 Species & Lineage Straight-CP Balance and Parity', async (t) => {
  await t.test('1. Staged 83 Plane B species pass 100% Straight-CP evaluation, ID integrity, and prose completeness', () => {
    const stagedSpeciesPath = path.join(stagingDatasetsDir, 'species.json');
    assert.ok(fs.existsSync(stagedSpeciesPath), 'Missing build/codex_staging/plane_b_datasets/species.json');
    const stagedSpecies = JSON.parse(fs.readFileSync(stagedSpeciesPath, 'utf8'));
    assert.equal(stagedSpecies.length, 83, `Expected 83 staged species, got ${stagedSpecies.length}`);

    for (const sp of stagedSpecies) {
      const label = `${sp.queue_id || sp.id} (${sp.name})`;
      assertCleanSpeciesBalance(sp, 'species', label);

      assert.ok(String(sp.description || '').trim().length > 20, `${label}: missing narrative description`);
      assert.ok(String(sp.body || '').trim().length > 200, `${label}: missing full v6 body`);
      assert.ok(
        allowedLineageOptions.has(sp.parent_species),
        `${label}: invalid parent_species '${sp.parent_species}'`
      );

      for (const typeId of sp.type || []) {
        assert.ok(speciesTypeKeys.has(String(typeId).toLowerCase()), `${label}: unknown species type '${typeId}'`);
      }
      for (const traitId of sp.traits || []) {
        assert.ok(traitIdSet.has(String(traitId).toLowerCase()), `${label}: unknown trait '${traitId}'`);
      }
      for (const disId of sp.disadvantages || []) {
        assert.ok(disadIdSet.has(String(disId).toLowerCase()), `${label}: unknown disadvantage '${disId}'`);
      }
      for (const featId of sp.inherent_features || []) {
        assert.ok(featureIdSet.has(String(featId).toLowerCase()), `${label}: unknown feature '${featId}'`);
      }
    }
  });

  await t.test('2. Staged 12 Plane B species_lineage hubs pass 100% Straight-CP evaluation and prose completeness', () => {
    const stagedLineagePath = path.join(stagingDatasetsDir, 'species_lineage.json');
    assert.ok(fs.existsSync(stagedLineagePath), 'Missing build/codex_staging/plane_b_datasets/species_lineage.json');
    const stagedLineages = JSON.parse(fs.readFileSync(stagedLineagePath, 'utf8'));
    assert.equal(stagedLineages.length, 12, `Expected 12 staged lineage hubs, got ${stagedLineages.length}`);

    for (const hub of stagedLineages) {
      const label = `${hub.queue_id || hub.id} (${hub.name})`;
      assertCleanSpeciesBalance(hub, 'species_lineage', label);
      assert.ok(String(hub.description || '').trim().length > 20, `${label}: missing description`);
      assert.ok(String(hub.body || '').trim().length > 200, `${label}: missing body`);
    }
  });

  await t.test('3. All 84 local compiled DEFAULT_SPECIES in src/data/speciesData.js pass 100% Straight-CP evaluation & parity', () => {
    assert.equal(DEFAULT_SPECIES.length, 84, `Expected 84 DEFAULT_SPECIES, got ${DEFAULT_SPECIES.length}`);

    const stagedSpecies = JSON.parse(
      fs.readFileSync(path.join(stagingDatasetsDir, 'species.json'), 'utf8')
    );
    const stagedByV5Id = new Map(stagedSpecies.map((s) => [s.v5_id, s]));

    for (const sp of DEFAULT_SPECIES) {
      const label = `local ${sp.id} (${sp.name})`;
      assertCleanSpeciesBalance(sp, 'species', label);

      const stagedCounterpart = stagedByV5Id.get(sp.id);
      if (stagedCounterpart) {
        assert.equal(
          Number(sp.cp ?? sp.costs?.cp),
          Number(stagedCounterpart.cp),
          `${label}: local CP (${sp.cp}) disagrees with staged v6 CP (${stagedCounterpart.cp})`
        );
      }
    }
  });
});
