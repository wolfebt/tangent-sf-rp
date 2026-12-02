import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import {
  ALL_CANONICAL_TRAITS,
  ALL_PILLAR_TRAITS,
  ALL_SPECIES_TRAITS,
} from '../../src/data/speciesTraitsData.js';
import { extractAllCanonicalSpeciesTraitsFromDoc } from '../../scripts/lib/parseSpeciesTraitsV6Doc.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

function readPlaneB(name) {
  return JSON.parse(
    fs.readFileSync(path.join(ROOT, 'build', 'codex_staging', 'plane_b_datasets', `${name}.json`), 'utf8')
  );
}

test('SSOT v6.309 Mechanics (12) are fully hydrated with body/description and valid validator status', () => {
  const mechanics = readPlaneB('mechanics');
  assert.equal(mechanics.length, 12);

  for (const m of mechanics) {
    assert.ok(m.id.startsWith('mech_rule_'), `Expected mech_rule_ prefix: ${m.id}`);
    assert.equal(typeof m.rule_number, 'number');
    assert.ok(String(m.name || '').trim().length > 3);
    assert.ok(String(m.formula || '').trim().length > 10);
    assert.ok(String(m.summary || '').trim().length > 15);
    assert.ok(String(m.description || '').trim().length > 30);
    assert.ok(String(m.body || '').trim().length >= 120);
    assert.ok(String(m.full_text || '').trim().length >= 120);

    const blob = [m.name, m.formula, m.summary, m.description, m.body].join('\n');
    assert.doesNotMatch(blob, /docs\.google\.com|drive\.google\.com/i);
    assert.doesNotMatch(blob, /&(?:apos|quot|amp);/i);

    const val = evaluateAssetBuildCost(m, 'mechanics');
    assert.equal(val.status, 'valid');
    assert.equal(val.statusLabel, '✓ CORE MECHANIC VALID');
  }
});

test('SSOT v6.309 Species Sizes (14) have clean names, numeric scaling/CP/mods, and full prose', () => {
  const sizes = readPlaneB('species_size');
  assert.equal(sizes.length, 14);

  const ids = new Set();
  for (const s of sizes) {
    assert.ok(s.id.startsWith('size_'), `Expected size_ prefix: ${s.id}`);
    assert.equal(ids.has(s.id), false);
    ids.add(s.id);

    assert.doesNotMatch(s.name, /[()*]/, `Broken punctuation in size name: ${s.name}`);
    assert.equal(typeof s.cp, 'number');
    assert.equal(typeof s.scaling, 'number');
    assert.equal(typeof s.strength_mod, 'number');
    assert.equal(typeof s.combat_mod, 'number');
    assert.ok(String(s.description || '').trim().length > 20);
    assert.ok(String(s.mechanic || '').trim().length > 40);
    assert.ok(String(s.body || '').trim().length >= 150);
    assert.ok(String(s.full_text || '').trim().length >= 150);

    const val = evaluateAssetBuildCost(s, 'species_size');
    assert.equal(val.status, 'valid');
  }

  for (const reqId of ['size_medium', 'size_enormous', 'size_titanic', 'size_super_gargantuan', 'size_mega_colossal']) {
    assert.ok(ids.has(reqId), `Missing preserved ID: ${reqId}`);
  }
  const enormous = sizes.find((x) => x.id === 'size_enormous');
  assert.equal(enormous.name, 'Enormous');
  assert.equal(enormous.starship_scale, true);
  assert.equal(enormous.stealth_mod, null);
});

test('SSOT v6.309 Species Traits (235) & Pillar Traits (346) achieve 100% validator parity and zero legacy leaks', () => {
  const docText = fs.readFileSync(
    path.join(ROOT, 'docs', 'game_rules', 'architect', 'species', '99.Species.TraitsAndDisadvantages.md'),
    'utf8'
  );
  const ssotCatalog = extractAllCanonicalSpeciesTraitsFromDoc({
    text: docText,
    meta: { queue_id: 'Q-277' },
  });
  assert.equal(ssotCatalog.length, 124);
  assert.equal(ssotCatalog.filter((t) => t.tier === 'Basic').length, 42);
  assert.equal(ssotCatalog.filter((t) => t.tier === 'Advanced').length, 58);
  assert.equal(ssotCatalog.filter((t) => t.tier === 'Elite').length, 24);

  const stagedSpeciesTraits = readPlaneB('trait');
  const stagedPillarTraits = readPlaneB('traits');
  assert.equal(stagedSpeciesTraits.length, ALL_SPECIES_TRAITS.length);
  assert.equal(stagedPillarTraits.length, ALL_PILLAR_TRAITS.length);
  assert.ok(ALL_SPECIES_TRAITS.length >= 235);
  assert.equal(ALL_PILLAR_TRAITS.length, 346);

  for (const t of ALL_SPECIES_TRAITS) {
    const val = evaluateAssetBuildCost(t, 'trait');
    assert.equal(val.status, 'valid', `Expected valid species trait for ${t.id} (${t.name}), got ${val.statusLabel}`);
  }

  for (const t of ALL_PILLAR_TRAITS) {
    const val = evaluateAssetBuildCost(t, 'traits');
    assert.equal(val.status, 'valid', `Expected valid pillar trait for ${t.id} (${t.name}), got ${val.statusLabel}`);
  }

  for (const t of ALL_CANONICAL_TRAITS) {
    const blob = [t.name, t.description, t.mechanic, t.body].join('\n');
    assert.doesNotMatch(blob, /\bvanta-black\b/i, `Legacy vanta-black in ${t.id}`);
    assert.doesNotMatch(blob, /\bDC\s+\d+\b/, `Legacy DC in ${t.id}`);
    assert.doesNotMatch(blob, /\bDifficulty Class\b/, `Legacy Difficulty Class in ${t.id}`);
    assert.doesNotMatch(blob, /\bBuild Points?\b/, `Legacy Build Points in ${t.id}`);
  }
});
