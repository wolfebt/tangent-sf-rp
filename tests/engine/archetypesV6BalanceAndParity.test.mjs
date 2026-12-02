import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { DEFAULT_ARCHETYPES } from '../../src/data/archetypesData.js';
import { CANONICAL_ATTRIBUTES, DIVISION_TO_SPHERE } from '../../scripts/lib/parseArchetypeV6Doc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagingDatasetsDir = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets');

const VALID_SPHERES = new Set(Object.values(DIVISION_TO_SPHERE));
const VALID_ATTRS = new Set(CANONICAL_ATTRIBUTES);

function assertCleanArchetype(arch, label) {
  const result = evaluateAssetBuildCost(arch, 'archetypes');
  assert.equal(
    result.status,
    'valid',
    `${label}: expected status === 'valid', got '${result.status}' (${result.statusLabel})`
  );
  assert.equal(
    result.statusLabel,
    '✓ 80 CP CHASSIS VERIFIED',
    `${label}: expected statusLabel '✓ 80 CP CHASSIS VERIFIED', got '${result.statusLabel}'`
  );
  for (const row of result.breakdown || []) {
    assert.equal(
      row.status,
      'valid',
      `${label}: breakdown row '${row.label}' has status '${row.status}' (${row.note})`
    );
  }

  assert.ok(VALID_SPHERES.has(arch.sphere), `${label}: invalid sphere '${arch.sphere}'`);
  assert.ok(VALID_ATTRS.has(arch.primary_attribute), `${label}: invalid primary_attribute '${arch.primary_attribute}'`);
  assert.ok(VALID_ATTRS.has(arch.secondary_attribute), `${label}: invalid secondary_attribute '${arch.secondary_attribute}'`);
  assert.notEqual(
    arch.primary_attribute,
    arch.secondary_attribute,
    `${label}: primary and secondary attribute must be distinct`
  );

  assert.equal(Number(arch.cp_chassis ?? arch.cp), 80, `${label}: cp_chassis must be 80`);
  assert.ok(
    Array.isArray(arch.essential_skills) && arch.essential_skills.length === 4,
    `${label}: expected 4 essential_skills, got ${JSON.stringify(arch.essential_skills)}`
  );
  assert.ok(
    Array.isArray(arch.supporting_skills) && arch.supporting_skills.length === 6,
    `${label}: expected 6 supporting_skills, got ${JSON.stringify(arch.supporting_skills)}`
  );
  for (const sk of [...arch.essential_skills, ...arch.supporting_skills]) {
    assert.ok(!/https?:|\*\*/i.test(String(sk || '')), `${label}: dirty skill string '${sk}'`);
  }

  assert.ok(
    Array.isArray(arch.signature_features) && arch.signature_features.length >= 2,
    `${label}: expected >= 2 signature_features`
  );
  assert.ok(
    Array.isArray(arch.signature_traits) && arch.signature_traits.length >= 2,
    `${label}: expected >= 2 signature_traits`
  );
  assert.ok(
    Array.isArray(arch.traits) && arch.traits.length >= 2,
    `${label}: expected >= 2 traits`
  );
  assert.ok(
    Array.isArray(arch.signature_features_detail) && arch.signature_features_detail.length >= 2,
    `${label}: expected >= 2 signature_features_detail`
  );
  for (const detail of arch.signature_features_detail) {
    assert.ok(detail.name && String(detail.name).trim().length > 0, `${label}: empty signature feature name`);
    assert.ok(
      detail.benefit && String(detail.benefit).trim().length > 10,
      `${label}: missing signature feature benefit for '${detail.name}'`
    );
  }

  assert.ok(arch.core_concept && arch.core_concept.trim().length > 0, `${label}: missing core_concept`);
  assert.ok(arch.tactical_role && arch.tactical_role.trim().length > 0, `${label}: missing tactical_role`);
  assert.ok(arch.summary && arch.summary.trim().length > 10, `${label}: missing summary`);
  assert.ok(arch.flavor && arch.flavor.trim().length > 10, `${label}: missing flavor`);
  assert.ok(arch.quote && arch.quote.trim().length > 5, `${label}: missing quote`);
  assert.ok(arch.body && arch.body.length >= 400, `${label}: body too short (${arch.body?.length || 0})`);
}

test('Archetypes v6.309: All 100 Staged Plane B and Local DEFAULT_ARCHETYPES pass 80-CP chassis validation & 100% parity', () => {
  const stagedPath = path.join(stagingDatasetsDir, 'archetypes.json');
  assert.ok(fs.existsSync(stagedPath), `Missing staged Plane B dataset at ${stagedPath}`);
  const stagedArchetypes = JSON.parse(fs.readFileSync(stagedPath, 'utf8'));

  assert.equal(stagedArchetypes.length, 100, 'Expected exact 100 staged Plane B archetypes');
  assert.equal(DEFAULT_ARCHETYPES.length, 100, 'Expected exact 100 local DEFAULT_ARCHETYPES');

  const divisionCounts = new Map();
  for (const arch of stagedArchetypes) {
    assertCleanArchetype(arch, `STAGED[${arch.id}]`);
    assert.equal(arch.is_optional_guidance, true, `STAGED[${arch.id}]: is_optional_guidance must be true`);
    divisionCounts.set(arch.sphere, (divisionCounts.get(arch.sphere) || 0) + 1);
  }
  for (const sphereName of VALID_SPHERES) {
    assert.equal(divisionCounts.get(sphereName), 25, `Expected 25 archetypes in sphere '${sphereName}'`);
  }

  for (const local of DEFAULT_ARCHETYPES) {
    assertCleanArchetype(local, `LOCAL[${local.id}]`);
  }

  // Exact 100-for-100 Staged <-> Local parity
  const stagedByName = new Map(stagedArchetypes.map((a) => [a.name.toLowerCase(), a]));
  for (const local of DEFAULT_ARCHETYPES) {
    const staged = stagedByName.get(local.name.toLowerCase());
    assert.ok(staged, `Missing staged Plane B match for local '${local.name}' (${local.id})`);
    assert.equal(local.name, staged.name, `Name parity mismatch for '${local.id}'`);
    assert.equal(local.sphere, staged.sphere, `Sphere parity mismatch for '${local.id}'`);
    assert.equal(local.primary_attribute, staged.primary_attribute, `Primary attr mismatch for '${local.id}'`);
    assert.equal(local.secondary_attribute, staged.secondary_attribute, `Secondary attr mismatch for '${local.id}'`);
    assert.deepEqual(local.essential_skills, staged.essential_skills, `Essential skills mismatch for '${local.id}'`);
    assert.deepEqual(local.supporting_skills, staged.supporting_skills, `Supporting skills mismatch for '${local.id}'`);
    assert.deepEqual(local.signature_features, staged.signature_features, `Signature features mismatch for '${local.id}'`);
    assert.equal(staged.v5_id, local.id, `Staged v5_id mismatch for '${local.id}'`);
  }
});

test('Archetypes v6.309: Key regression checks across all 4 Spheres (#01, #21, #27, #51, #78, #100)', () => {
  const byId = new Map(DEFAULT_ARCHETYPES.map((a) => [a.id, a]));

  const bureaucrat = byId.get('archetype-bureaucrat');
  assert.ok(bureaucrat);
  assert.equal(bureaucrat.sphere, 'Sentinels (The Stabilizers)');
  assert.ok(bureaucrat.essential_skills.includes('Vocation (Administrator)'));
  assert.equal(bureaucrat.supporting_skills.length, 6);
  assert.deepEqual(bureaucrat.signature_features, ['Bureaucratic Efficiency', 'Master Negotiator']);

  const armorer = byId.get('archetype-armorer');
  assert.ok(armorer);
  assert.deepEqual(armorer.signature_features, ['Master Craftsman', "Crafter's Insight"]);

  const silentBlade = byId.get('archetype-silent-blade');
  assert.ok(silentBlade);
  assert.equal(silentBlade.sphere, 'Operatives (The Artisans)');
  assert.equal(silentBlade.primary_attribute, 'Agility');
  assert.equal(silentBlade.secondary_attribute, 'Wisdom');

  const activist = byId.get('archetype-activist');
  assert.ok(activist);
  assert.equal(activist.sphere, 'Visionaries (The Idealists)');
  assert.equal(activist.primary_attribute, 'Charisma');
  assert.equal(activist.secondary_attribute, 'Wisdom');

  const magus = byId.get('archetype-magus');
  assert.ok(magus);
  assert.equal(magus.sphere, 'Savants (The Rationals)');
  assert.deepEqual(magus.signature_features, ['Arcane Mastery', 'Spell Weaving']);

  const xenoSurveyor = byId.get('archetype-xeno-surveyor');
  assert.ok(xenoSurveyor);
  assert.equal(xenoSurveyor.sphere, 'Savants (The Rationals)');
  assert.equal(xenoSurveyor.archetype_number, 100);
});
