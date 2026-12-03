import test from 'node:test';
import assert from 'node:assert/strict';

import { extractAllCanonicalSocietySpheresFromDoc } from '../../scripts/lib/parseCivilizationDomainsV6Doc.mjs';
import { isLegacyPreV6OfficialDoc } from '../../scripts/stage4_publishCodex.mjs';
import {
  DEVELOPMENT_FIELDS_REGISTRY,
  categoryConfig,
} from '../../src/components/DBM/categoryConfig.js';
import { getFallbackSeedForCategory } from '../../src/utils/omnicortexPersistence.js';
import { DEFAULT_SOCIETAL_ENTRIES } from '../../src/data/supportingCatalogsData.js';
import { getMatrixById } from '../../src/pages/Codex/codexConfig.js';

const DEV_LEGACY_LEAK_RE =
  /\b(Difficulty Class|Build Points|vanta-black|Vanta-Black|docs\.google\.com|Action Points?|Q-\d{3}|Hit Points|\bHP\b)\b|\bDC\s*\d+|\b\d+\s*BP\b/i;

test('Development Fields — parseCivilizationDomainsV6Doc extracts all 17 domains + 2 companion spheres (114 entries) with local parity', () => {
  const spheres = extractAllCanonicalSocietySpheresFromDoc();
  const sphereKeys = Object.keys(spheres).sort();
  assert.equal(sphereKeys.length, 19);
  assert.ok(sphereKeys.includes('society_meta_sciences'));
  assert.ok(sphereKeys.includes('society_science'));
  assert.ok(sphereKeys.includes('society_computation'));
  assert.ok(sphereKeys.includes('society_synthetic_intelligence'));
  assert.ok(sphereKeys.includes('society_transportation'));

  assert.equal(DEFAULT_SOCIETAL_ENTRIES.length, 114);
  const localById = new Map(DEFAULT_SOCIETAL_ENTRIES.map((e) => [e.id, e]));

  for (const key of sphereKeys) {
    const entries = spheres[key];
    assert.equal(entries.length, 6, `${key} must contain 6 TL stages (0-5)`);
    for (let tl = 0; tl <= 5; tl++) {
      const parsed = entries[tl];
      const local = localById.get(parsed.id);
      assert.ok(local, `Missing local DEFAULT_SOCIETAL_ENTRIES entry: ${parsed.id}`);
      assert.equal(local.level, tl);
      assert.equal(local.name, parsed.name);
      assert.equal(local.description, parsed.description);
      assert.equal(local.mechanic, parsed.mechanic);
    }
  }
});

test('Development Fields — all 53 DEVELOPMENT_FIELDS_REGISTRY collections are non-empty, schema-backed, and zero-leak', () => {
  assert.equal(DEVELOPMENT_FIELDS_REGISTRY.length, 53);
  assert.ok(categoryConfig.factions?.fields?.meta_sciences, 'factions.fields.meta_sciences must be registered');
  assert.ok(categoryConfig.society_meta_sciences, 'categoryConfig.society_meta_sciences must be registered');

  for (const field of DEVELOPMENT_FIELDS_REGISTRY) {
    assert.ok(categoryConfig[field.key], `Missing categoryConfig schema for dev field: ${field.key}`);
    const items = getFallbackSeedForCategory(field.key) || [];
    assert.ok(items.length > 0, `Development Field ${field.key} must not be empty`);

    // Every field except species_lineage / species_size (and technology/economatrix engine matrices) resolves a Codex Matrix
    const matrix = getMatrixById(field.key);
    assert.ok(matrix, `Expected Codex Matrix resolution for dev field: ${field.key}`);

    for (const item of items) {
      const blob = [
        item.name,
        item.description,
        item.mechanic,
        item.mechanics,
        item.body,
        item.rules,
        item.effect,
        item.notes,
        item.note,
      ]
        .filter(Boolean)
        .join('\n');
      assert.ok(
        !DEV_LEGACY_LEAK_RE.test(blob),
        `Legacy phrasing leak in ${field.key}/${item.id}: ${blob.match(DEV_LEGACY_LEAK_RE)?.[0]}`
      );
    }
  }
});

test('Development Fields — isLegacyPreV6OfficialDoc protects timestamped & entry_* custom docs while catching stale pre-v6 seeds', () => {
  assert.equal(isLegacyPreV6OfficialDoc('modifier_1786543756517', { name: 'Intellect +1' }), false);
  assert.equal(isLegacyPreV6OfficialDoc('modifier_1786543824160', { name: 'Attribute +1' }), false);
  assert.equal(isLegacyPreV6OfficialDoc('species_type_1785072176992', { name: 'Humanoid' }), false);
  assert.equal(isLegacyPreV6OfficialDoc('species_size_1785072194041', { name: 'Medium' }), false);
  assert.equal(isLegacyPreV6OfficialDoc('entry_1788267395217', { name: 'abc' }), false);
  assert.equal(isLegacyPreV6OfficialDoc('entry_1788267406118', { name: 'abc' }), false);

  assert.equal(isLegacyPreV6OfficialDoc('movement-burrow', { name: 'Burrowing' }), true);
  assert.equal(isLegacyPreV6OfficialDoc('discipline-order', { name: 'Order Focus' }), true);
  assert.equal(isLegacyPreV6OfficialDoc('creator-free-droid', { name: 'Free Droid Union' }), true);
  assert.equal(isLegacyPreV6OfficialDoc('damage-mental', { name: 'Psyche' }), true);
  assert.equal(isLegacyPreV6OfficialDoc('gear_cat-tools', { name: 'Tools & Engineering' }), true);
});
