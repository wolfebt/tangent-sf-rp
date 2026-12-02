import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';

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

test('SSOT v6.309 Philosophy (20) has unabridged prose, clean adherents, and valid validator status', () => {
  const philosophies = readPlaneB('philosophy');
  assert.equal(philosophies.length, 20);

  const ids = new Set();
  const proseKeys = [
    'name',
    'origin',
    'adherents',
    'adherent_factions',
    'core_tenet',
    'resonance_orientation',
    'description',
    'coreDogmaTenets',
    'cosmologyWorldview',
    'practices',
    'ritualsPractices',
    'moralCodeTaboos',
    'institutionalStructure',
    'culturalFrictionSchisms',
    'body',
    'full_text',
    'note',
  ];

  for (const p of philosophies) {
    assert.ok(p.id.startsWith('philosophy_'), `Expected philosophy_ prefix for ${p.id}`);
    assert.equal(ids.has(p.id), false, `Duplicate ID: ${p.id}`);
    ids.add(p.id);

    assert.ok(String(p.name || '').trim().length > 3);
    assert.ok(String(p.origin || '').trim().length > 3);
    assert.ok(String(p.adherents || '').trim().length > 3);
    assert.ok(Array.isArray(p.adherent_factions) && p.adherent_factions.length > 0);
    assert.ok(String(p.core_tenet || '').trim().length > 8);
    assert.ok(String(p.coreDogmaTenets || '').trim().length > 8);
    assert.ok(String(p.resonance_orientation || '').trim().length > 10);
    assert.ok(String(p.description || '').trim().length >= 60);
    assert.ok(String(p.cosmologyWorldview || '').trim().length >= 60);
    assert.ok(String(p.practices || '').trim().length > 20);
    assert.ok(String(p.ritualsPractices || '').trim().length > 20);
    assert.ok(String(p.moralCodeTaboos || '').trim().length > 20);
    assert.ok(String(p.body || '').trim().length >= 150);
    assert.ok(String(p.full_text || '').trim().length >= 150);
    assert.equal(p.category, 'philosophy');

    const blob = getUserVisibleProseBlob(p, proseKeys);
    assert.doesNotMatch(blob, /docs\.google\.com|drive\.google\.com/i);
    assert.doesNotMatch(blob, /\b1\.0[34]\./);
    assert.doesNotMatch(blob, /\(Q-\d{3}\)/);
    assert.doesNotMatch(blob, /&(?:apos|quot|amp);/i);
    assert.doesNotMatch(blob, /\\(?:[)+&-])/);

    const val = evaluateAssetBuildCost(p, 'philosophy');
    assert.equal(val.status, 'valid');
    assert.equal(val.statusLabel, '✓ CANONICAL DOCTRINE VALID');
  }

  const imperialTruth = philosophies.find((x) => x.id === 'philosophy_the_imperial_truth_the_sol_invictus');
  assert.ok(imperialTruth);
  assert.ok(imperialTruth.adherents.includes('Impyrium Dominion'));
  assert.ok(imperialTruth.body.includes('LAW-37'));
  assert.ok(imperialTruth.body.includes('The Great Unwinding'));

  const greatLedger = philosophies.find((x) => x.id === 'philosophy_the_great_ledger_the_invisible_hand');
  assert.ok(greatLedger);
  assert.ok(greatLedger.adherents.includes('The Syndicate'));
  assert.ok(greatLedger.cosmologyWorldview.includes('Egregores'));

  const mirror = philosophies.find((x) => x.id === 'philosophy_the_mirror_the_reflection');
  assert.ok(mirror);
  assert.ok(mirror.description.includes('LAW-38'));

  const goldenExchange = philosophies.find((x) => x.id === 'philosophy_the_golden_exchange_the_peace');
  assert.ok(goldenExchange);
  assert.ok(goldenExchange.adherents.includes('Entari Combine'));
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
  assert.deepEqual(omin.trade_tags, ['Ba', 'Va']);

  const veasura = worlds.find((x) => x.id === 'world_veasura');
  assert.equal(veasura.name, "Vea'Sura");
  assert.equal(veasura.starport, 'E');
});
