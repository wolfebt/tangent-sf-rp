import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { DEFAULT_PHILOSOPHIES, RETIRED_LEGACY_PHILOSOPHY_IDS } from '../../src/data/philosophiesData.js';
import { projectOmnicortexRecordToAdeElement } from '../../src/utils/cortex/cortexToAdeProjector.js';
import { consolidateAdeElementToCortexPayload } from '../../src/utils/cortex/adeToCortexConsolidator.js';
import { mergeSeedsWithDocs } from '../../src/utils/omnicortexPersistence.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

function readPlaneB(name) {
  return JSON.parse(
    fs.readFileSync(path.join(ROOT, 'build', 'codex_staging', 'plane_b_datasets', `${name}.json`), 'utf8')
  );
}

function getUserVisibleProseBlob(record, keys) {
  return keys
    .map((k) => {
      const val = record?.[k];
      if (Array.isArray(val)) return val.join(' ');
      return val ?? '';
    })
    .join('\n');
}

test('SSOT v6.309 Philosophy (24) has canonical Tangent lore, zero drift/rule leaks, valid validator status, and lossless ADE projection', () => {
  const stagedPhilosophies = readPlaneB('philosophy');
  assert.equal(stagedPhilosophies.length, 24);
  assert.equal(DEFAULT_PHILOSOPHIES.length, 24);

  const proseKeys = [
    'name',
    'origin',
    'adherents',
    'adherent_factions',
    'core_tenet',
    'coreQuestion',
    'resonance_orientation',
    'description',
    'coreDogmaTenets',
    'cosmologyWorldview',
    'practices',
    'ritualsPractices',
    'symbolsIconography',
    'moralCodeTaboos',
    'institutionalStructure',
    'freeWill',
    'truthEpistemology',
    'disposition',
    'culturalFrictionSchisms',
    'body',
    'full_text',
    'note',
  ];

  const bannedLegacyPatterns = [
    /\bSol Invictus\b/i,
    /\bImperial Truth\b/i,
    /\bEternal Flame\b/i,
    /\bMachine Spirit\b/i,
    /\bLAW-\d+\b/i,
    /\b0\s*KP\b/i,
    /docs\.google\.com|drive\.google\.com/i,
    /\b1\.0[34]\./,
    /\(Q-\d{3}\)/,
    /&(?:apos|quot|amp);/i,
    /\\(?:[)+&-])/,
    /""/,
    /non-Collective swarms\)/,
    /\.\.\./,
  ];

  for (const dataset of [stagedPhilosophies, DEFAULT_PHILOSOPHIES]) {
    const ids = new Set();
    for (const p of dataset) {
      assert.ok(p.id.startsWith('philosophy_'), `Expected philosophy_ prefix for ${p.id}`);
      assert.equal(ids.has(p.id), false, `Duplicate ID: ${p.id}`);
      ids.add(p.id);

      assert.ok(String(p.name || '').trim().length > 3);
      assert.ok(String(p.origin || '').trim().length > 3);
      assert.ok(String(p.adherents || '').trim().length > 3);
      assert.ok(Array.isArray(p.adherent_factions) && p.adherent_factions.length > 0);
      assert.ok(String(p.core_tenet || '').trim().length > 8);
      assert.ok(String(p.coreQuestion || '').trim().length > 10);
      assert.ok(String(p.coreDogmaTenets || '').trim().length > 8);
      assert.ok(String(p.resonance_orientation || '').trim().length > 10);
      assert.ok(String(p.description || '').trim().length >= 80);
      assert.ok(String(p.cosmologyWorldview || '').trim().length >= 80);
      assert.ok(String(p.practices || '').trim().length > 20);
      assert.ok(String(p.ritualsPractices || '').trim().length > 20);
      assert.ok(String(p.symbolsIconography || '').trim().length > 10);
      assert.ok(String(p.moralCodeTaboos || '').trim().length > 20);
      assert.ok(String(p.freeWill || '').trim().length > 15);
      assert.ok(String(p.truthEpistemology || '').trim().length > 15);
      assert.ok(String(p.disposition || '').trim().length > 2);
      assert.ok(String(p.body || '').trim().length >= 250);
      assert.ok(String(p.full_text || '').trim().length >= 250);
      assert.equal(p.category, 'philosophy');

      const blob = getUserVisibleProseBlob(p, proseKeys);
      for (const pat of bannedLegacyPatterns) {
        assert.doesNotMatch(blob, pat, `Unexpected drift/leak (${pat}) in ${p.id}`);
      }

      const val = evaluateAssetBuildCost(p, 'philosophy');
      assert.equal(val.status, 'valid');
      assert.equal(val.statusLabel, '✓ CANONICAL DOCTRINE VALID');

      // Verify all 12 Philosophy Scribe ADE fields project non-empty and consolidate without clobbering origin/description
      const projected = projectOmnicortexRecordToAdeElement(p, 'philosophy');
      for (const fieldKey of [
        'philosophyName',
        'coreQuestion',
        'coreTenets',
        'ritualsPractices',
        'symbolsIconography',
        'influenceSociety',
        'freeWill',
        'truthEpistemology',
        'ethics',
        'cosmology',
        'disposition',
      ]) {
        assert.ok(String(projected.fields?.[fieldKey] || '').trim().length > 0, `Missing projected ADE field ${fieldKey} on ${p.id}`);
      }
      const consolidated = consolidateAdeElementToCortexPayload(projected, { targetCollection: 'philosophy' }).payload;
      assert.equal(consolidated.origin, p.origin);
      assert.equal(consolidated.description, p.description);
    }

    const requiredIds = [
      'philosophy_luminism_path_of_stars',
      'philosophy_applied_resonance_theory',
      'philosophy_code_of_the_forefathers',
      'philosophy_secular_transcendence',
      'philosophy_the_path_and_the_consensus',
      'philosophy_technical_facilitation',
      'philosophy_noblesse_oblige_dragon_covenant',
      'philosophy_trade_neutrality_and_flow',
      'philosophy_frontier_liberty_coalition',
      'philosophy_the_code_prime_algorithm',
      'philosophy_biomorphic_living_tech',
      'philosophy_one_genome_star_hive',
      'philosophy_frontier_self_reliance',
      'philosophy_the_flow_long_view',
      'philosophy_code_of_the_vault',
      'philosophy_the_dark_mirror',
      'philosophy_the_unseen_vigil',
      'philosophy_the_primal_cycle',
      'philosophy_awakened_biosphere',
      'philosophy_living_consciousness_mandate',
      'philosophy_crystalline_record',
      'philosophy_ingenuity_and_holdfast',
      'philosophy_oath_of_cosmic_justice',
      'philosophy_umbral_abyss_cults',
    ];
    for (const reqId of requiredIds) {
      assert.ok(ids.has(reqId), `Missing required canonical philosophy ID: ${reqId}`);
    }
  }

  const syndicatePhil = stagedPhilosophies.find((x) => x.id === 'philosophy_technical_facilitation');
  assert.ok(syndicatePhil.cosmologyWorldview.includes('the Lady'));
  assert.ok(syndicatePhil.description.includes('secular'));

  const auluranPhil = stagedPhilosophies.find((x) => x.id === 'philosophy_biomorphic_living_tech');
  assert.ok(auluranPhil.description.includes('Biomorphic Fabrication'));

  const kitinPhil = stagedPhilosophies.find((x) => x.id === 'philosophy_one_genome_star_hive');
  assert.ok(kitinPhil.core_tenet.includes('One Genome, Infinite Expressions'));

  const progenitorPhil = stagedPhilosophies.find((x) => x.id === 'philosophy_living_consciousness_mandate');
  assert.ok(progenitorPhil.description.includes('forbids self-aware artificial intelligences'));

  // Verify legacy drifted official records are pruned on merge while custom user entries survive
  const staleDoc = {
    id: 'philosophy_the_imperial_truth_the_sol_invictus',
    name: 'The Imperial Truth (The Sol Invictus)',
    _compendium: { source: 'official_compendium', ssot_version: '6.309' },
  };
  const customDoc = {
    id: 'entry_user_custom_phil',
    name: 'Homebrew Star Charter',
    isCustom: true,
    origin: 'Custom Sector',
    description: 'User authored philosophy preserved across canonical updates.',
  };
  const merged = mergeSeedsWithDocs([staleDoc, customDoc], 'philosophy', []);
  assert.equal(merged.some((x) => RETIRED_LEGACY_PHILOSOPHY_IDS.has(String(x.id).toLowerCase())), false);
  assert.equal(merged.some((x) => x.id === 'entry_user_custom_phil'), true);
  assert.equal(merged.filter((x) => x.id.startsWith('philosophy_')).length, 24);
});

test('SSOT v6.309 Worlds (43) have decoded 9-digit TWP telemetry, Section III/IV lore, zero entity leaks, and valid validator status', () => {
  const worlds = readPlaneB('world');
  assert.equal(worlds.length, 43);

  const ids = new Set();
  const proseKeys = [
    'name',
    'epithet',
    'universe',
    'controlling_polity',
    'dominant_faction',
    'region',
    'sector',
    'highConcept',
    'description',
    'geography',
    'biosphere',
    'culture',
    'economyResources',
    'majorConflicts',
    'physicsMetaphysics',
    'primary_exports',
    'planetary_feature',
    'key_locations',
    'market_cap_label',
    'body',
    'full_text',
    'note',
  ];

  for (const w of worlds) {
    assert.ok(w.id.startsWith('world_'), `Expected world_ prefix for ${w.id}`);
    assert.equal(ids.has(w.id), false, `Duplicate ID: ${w.id}`);
    ids.add(w.id);

    assert.match(String(w.twp || ''), /^[A-EX](?::\d+){8}$/);
    assert.ok(['A', 'B', 'C', 'D', 'E', 'X'].includes(w.starport));
    assert.equal(typeof w.size, 'number');
    assert.equal(typeof w.atmosphere, 'number');
    assert.equal(typeof w.hydrography, 'number');
    assert.equal(typeof w.population, 'number');
    assert.equal(typeof w.government, 'number');
    assert.equal(typeof w.law_level, 'number');
    assert.equal(typeof w.tech_level, 'number');
    assert.equal(typeof w.meta_level, 'number');

    assert.equal(w.universe, 'Tangent Space Continuum');
    assert.ok(String(w.controlling_polity || '').trim().length > 2);
    assert.ok(String(w.dominant_faction || '').trim().length > 2);
    assert.ok(String(w.highConcept || '').trim().length > 15);
    assert.ok(String(w.description || '').trim().length >= 80);
    assert.ok(String(w.geography || '').trim().length > 40);
    assert.ok(String(w.culture || '').trim().length > 40);
    assert.ok(String(w.economyResources || '').trim().length > 40);
    assert.ok(String(w.physicsMetaphysics || '').trim().length > 40);
    assert.ok(String(w.body || '').trim().length >= 200);
    assert.ok(String(w.full_text || '').trim().length >= 200);
    assert.equal(w.category, 'world');

    const blob = getUserVisibleProseBlob(w, proseKeys);
    assert.doesNotMatch(blob, /docs\.google\.com|drive\.google\.com/i);
    assert.doesNotMatch(blob, /&(?:apos|quot|amp);/i);
    assert.doesNotMatch(blob, /\\(?:[)+&-])/);

    const val = evaluateAssetBuildCost(w, 'world');
    assert.equal(val.status, 'valid');
    assert.equal(val.statusLabel, '✓ TWP WORLD PROFILE VALID');
  }

  for (const reqId of [
    'world_premius',
    'world_veasura',
    'world_tytains_wake',
    'world_new_aurelia_aurelia',
    'world_mekan_prime',
    'world_omin_ii',
    'world_karkinos',
    'world_primary_hive_spire',
    'world_the_scrapyard',
  ]) {
    assert.ok(ids.has(reqId), `Missing required preserved ID: ${reqId}`);
  }

  const premius = worlds.find((x) => x.id === 'world_premius');
  assert.ok(premius.description.includes('80/20'));
  assert.ok(premius.planetary_feature.includes('Subscription Reality'));

  for (const synId of ['world_spire', 'world_braken', 'world_krios_krias', 'world_vulcanis', 'world_aquatica', 'world_grilious']) {
    const w = worlds.find((x) => x.id === synId);
    assert.match(w.planetary_feature, /Subscription Reality/i);
    assert.ok(w.primary_exports.length > 5);
  }

  const lumanara = worlds.find((x) => x.id === 'world_lumanara');
  assert.ok(lumanara.planetary_feature.includes('Bazaar of the Fates'));
  assert.equal(lumanara.market_cap_label, 'CR 25 Master (Meta 30)');

  const mekan = worlds.find((x) => x.id === 'world_mekan_prime');
  assert.equal(mekan.size, 15);
  assert.equal(mekan.tech_level, 5);
  assert.ok(mekan.planetary_feature.includes('The Network'));

  const omin = worlds.find((x) => x.id === 'world_omin_ii');
  assert.equal(omin.quarantine_status, true);
  assert.deepEqual(omin.trade_tags, ['Ba']);

  const veasura = worlds.find((x) => x.id === 'world_veasura');
  assert.equal(veasura.name, "Vea'Sura");
  assert.equal(veasura.starport, 'E');
});
