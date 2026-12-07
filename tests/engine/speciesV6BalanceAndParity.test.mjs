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
import { ALL_CANONICAL_SKILLS } from '../../src/data/skillsData.js';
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

  await t.test('4. Recommended features/traits, skills, and inherent trait parity', () => {
    const validFeatureIds = new Set([
      'cat_ability_features',
      'cat_combat_features',
      'cat_discipline_features',
      'cat_general_features',
      'cat_karma_features',
      'cat_skill_features',
      'cat_special_features',
      'cat_all_features',
      ...DEFAULT_FEATURES.map((f) => f.id)
    ]);
    const validTraitIds = new Set(DEFAULT_SPECIES_TRAITS.map((tr) => tr.id));
    const canonicalSkillNames = new Set(ALL_CANONICAL_SKILLS.map((sk) => sk.name || sk.id));

    const stagedSpecies = JSON.parse(
      fs.readFileSync(path.join(stagingDatasetsDir, 'species.json'), 'utf8')
    );

    for (const sp of stagedSpecies) {
      const inhTraits = new Set(Array.isArray(sp.traits) ? sp.traits : []);
      const recTraits = Array.isArray(sp.recommended_traits) ? sp.recommended_traits : [];
      const overlap = recTraits.filter((tr) => inhTraits.has(tr));
      assert.deepEqual(overlap, [], `staged ${sp.queue_id} (${sp.name}): inherent traits overlap recommended_traits`);
    }

    for (const sp of DEFAULT_SPECIES) {
      const label = `local ${sp.id} (${sp.name})`;
      const inhTraits = new Set(Array.isArray(sp.traits) ? sp.traits : []);
      const recTraits = Array.isArray(sp.recommended_traits) ? sp.recommended_traits : [];
      const recFeatures = Array.isArray(sp.recommended_features) ? sp.recommended_features : [];

      const overlap = recTraits.filter((tr) => inhTraits.has(tr));
      assert.deepEqual(overlap, [], `${label}: inherent traits overlap recommended_traits`);

      for (const rf of recFeatures) {
        assert.ok(validFeatureIds.has(rf), `${label}: invalid recommended_features ID "${rf}"`);
      }
      for (const rt of recTraits) {
        assert.ok(validTraitIds.has(rt), `${label}: invalid recommended_traits ID "${rt}"`);
      }
      for (const sk of sp.bonus_skill_choices || []) {
        assert.ok(canonicalSkillNames.has(sk), `${label}: non-canonical bonus_skill_choices entry "${sk}"`);
      }
      for (const sk of sp.recommended_skills || []) {
        assert.ok(canonicalSkillNames.has(sk), `${label}: non-canonical recommended_skills entry "${sk}"`);
      }
    }

    const byQid = new Map(DEFAULT_SPECIES.map((s) => [s.queue_id, s]));
    const byId = new Map(DEFAULT_SPECIES.map((s) => [s.id, s]));

    const metafocusFoci = new Set([
      'Summoning', 'Teleport', 'Elemental', 'Force', 'Chaos', 'Order',
      'Phantasm', 'Shadow', 'Enhancement', 'Transmutation', 'Projection', 'Sense'
    ]);
    const metafocusAll = new Set(['Attune', ...metafocusFoci]);
    const vocationSkills = new Set(
      ALL_CANONICAL_SKILLS.filter((s) => s.subtype === 'vocation').map((s) => s.name || s.id)
    );
    const digonCombatSkills = new Set(['Defense', 'Melee', 'Ranged', 'Unarmed', 'Energy', 'Heavy Energy']);

    for (const qid of ['Q-027', 'Q-034', 'Q-108']) {
      const sp = byQid.get(qid);
      assert.ok(sp && sp.bonus_skill_choices.length === 13, `${qid}: expected 13 Metafocus skills`);
      for (const sk of sp.bonus_skill_choices) {
        assert.ok(metafocusAll.has(sk), `${qid}: unexpected non-metaphysics skill "${sk}"`);
      }
    }

    const davae = byQid.get('Q-064');
    assert.ok(davae && davae.bonus_skill_choices.length === 12, 'Q-064 Davae: expected 12 Metafocus Focus skills');
    for (const sk of davae.bonus_skill_choices) {
      assert.ok(metafocusFoci.has(sk), `Q-064 Davae: unexpected non-focus skill "${sk}"`);
    }

    const dwerg = byQid.get('Q-053');
    assert.ok(dwerg && dwerg.bonus_skill_choices.length === 27, 'Q-053 Dwerg: expected all 27 Vocation skills');
    for (const sk of dwerg.bonus_skill_choices) {
      assert.ok(vocationSkills.has(sk), `Q-053 Dwerg: unexpected non-Vocation skill "${sk}"`);
    }

    const digon = byQid.get('Q-065');
    assert.ok(digon && digon.bonus_skill_choices.length === 6, 'Q-065 Digon: expected 6 Combat skills');
    for (const sk of digon.bonus_skill_choices) {
      assert.ok(digonCombatSkills.has(sk), `Q-065 Digon: unexpected skill "${sk}"`);
    }

    // Spot checks
    const praeti = byQid.get('Q-110');
    assert.ok(!praeti.recommended_features.includes('general-swimmer'), 'Praeti must not recommend general-swimmer');

    const mobula = byQid.get('Q-107');
    assert.ok(mobula.recommended_features.includes('general-swimmer'), 'Mobula must recommend general-swimmer');
    assert.ok(mobula.recommended_traits.includes('trait-aquatic'), 'Mobula must recommend trait-aquatic');

    const alterian = byQid.get('Q-024');
    assert.ok(alterian.recommended_features.includes('general-eidetic-memory'), 'Alterian must recommend general-eidetic-memory');
    assert.ok(!alterian.recommended_features.includes('general-lightning-calculator'), 'Alterian must not recommend general-lightning-calculator');

    for (const qid of ['Q-083', 'Q-084', 'Q-113']) {
      const sp = byQid.get(qid);
      assert.ok(sp.traits.includes('trait-non-typical-anatomy'), `${qid} must use trait-non-typical-anatomy`);
      assert.ok(!sp.traits.includes('trait-non-living'), `${qid} must not use trait-non-living`);
    }
    assert.ok(byQid.get('Q-113').traits.includes('trait-atmosphere-variant'), 'Q-113 Thorn must use trait-atmosphere-variant');

    const humansBase = byQid.get('Q-044');
    assert.equal(humansBase.bonus_recommended_features, 2, 'Q-044 Humans (Base) must have bonus_recommended_features === 2');
    assert.equal(humansBase.bonus_skills, 10, 'Q-044 Humans (Base) must have bonus_skills === 10');

    const geneBase = byId.get('species-gene-base');
    assert.ok(geneBase, 'species-gene-base must exist in DEFAULT_SPECIES');
    for (const expectedRf of ['cat_ability_features', 'combat-ambidextrous', 'skill-attractive', 'general-fast-heal', 'special-low-light-vision', 'special-scent', 'special-resistance', 'ability-toxic-resistance']) {
      assert.ok(geneBase.recommended_features.includes(expectedRf), `species-gene-base missing recommended feature ${expectedRf}`);
    }
    for (const expectedRt of ['trait-adapted', 'trait-fast-heal', 'trait-low-light-vision', 'trait-longevity', 'trait-scent', 'trait-healthy', 'trait-hardy']) {
      assert.ok(geneBase.recommended_traits.includes(expectedRt), `species-gene-base missing recommended trait ${expectedRt}`);
    }
  });
});
