import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { DEFAULT_OCCUPATIONS } from '../../src/data/occupationsData.js';
import { OCCUPATION_CALIBRATION_TABLE } from '../../scripts/lib/parseOccupationV6Doc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagingDatasetsDir = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets');

function assertCleanOccupation(occ, label) {
  const result = evaluateAssetBuildCost(occ, 'occupations');
  assert.equal(
    result.status,
    'valid',
    `${label}: expected status === 'valid', got '${result.status}' (${result.statusLabel})`
  );
  assert.equal(
    result.statusLabel,
    '✓ 20 SP PILLAR VERIFIED',
    `${label}: expected statusLabel '✓ 20 SP PILLAR VERIFIED', got '${result.statusLabel}'`
  );
  for (const row of result.breakdown || []) {
    assert.equal(
      row.status,
      'valid',
      `${label}: breakdown row '${row.label}' has status '${row.status}' (${row.note})`
    );
  }

  const cal = OCCUPATION_CALIBRATION_TABLE[occ.queue_id];
  assert.ok(cal, `${label}: missing calibration entry for queue_id '${occ.queue_id}'`);
  assert.equal(Number(occ.base_ws), cal.base_ws, `${label}: base_ws mismatch`);
  assert.equal(occ.field, cal.field, `${label}: field mismatch`);

  assert.equal(Number(occ.skill_points), 20, `${label}: skill_points must be 20`);
  assert.equal(Number(occ.free_skill_ranks), 20, `${label}: free_skill_ranks must be 20`);
  assert.equal(Number(occ.free_background_traits), 2, `${label}: free_background_traits must be 2`);

  assert.ok(
    Array.isArray(occ.professional_skills) && occ.professional_skills.length >= 3,
    `${label}: expected >= 3 professional_skills, got ${JSON.stringify(occ.professional_skills)}`
  );
  for (const sk of occ.professional_skills) {
    assert.ok(
      !/https?:|\*\*|\(LAW-/i.test(String(sk || '')),
      `${label}: dirty skill string '${sk}'`
    );
  }

  assert.ok(
    Array.isArray(occ.traits) && occ.traits.length >= 12,
    `${label}: expected >= 12 traits, got ${(occ.traits || []).length}`
  );
  assert.ok(
    Array.isArray(occ.traits_detail) && occ.traits_detail.length === occ.traits.length,
    `${label}: traits_detail length (${(occ.traits_detail || []).length}) !== traits length (${occ.traits.length})`
  );

  for (let i = 0; i < occ.traits.length; i++) {
    const traitName = String(occ.traits[i] || '');
    const td = occ.traits_detail[i];
    assert.ok(
      traitName.length > 0 &&
        !/^[\*\d\.\s\#\-]+/.test(traitName) &&
        !/\bSource\s+[AB]\b|\bUniversal\b/i.test(traitName),
      `${label}: dirty trait name '${traitName}'`
    );
    assert.equal(td?.name, traitName, `${label}: traits_detail[${i}].name mismatch`);
    assert.ok(
      String(td?.description || '').trim().length > 10,
      `${label}: traits_detail '${traitName}' missing description`
    );
    assert.ok(
      String(td?.mechanic || '').trim().length > 5,
      `${label}: traits_detail '${traitName}' missing mechanic`
    );
  }

  assert.ok(
    Array.isArray(occ.recommended_features) && occ.recommended_features.length >= 11,
    `${label}: expected >= 11 recommended_features, got ${(occ.recommended_features || []).length}`
  );
  assert.equal(
    occ.features?.[0],
    cal.feature_category,
    `${label}: expected features[0] === '${cal.feature_category}', got '${occ.features?.[0]}'`
  );
  for (const feat of occ.recommended_features) {
    assert.ok(
      !/^All\b|^Open\b|https?:|\*\*/i.test(String(feat || '')),
      `${label}: invalid recommended_feature '${feat}'`
    );
  }

  assert.ok(
    String(occ.description || '').trim().length > 50,
    `${label}: missing substantive description`
  );
  assert.ok(
    String(occ.body || '').trim().length >= 5000,
    `${label}: body too short (${String(occ.body || '').length} < 5000)`
  );
}

test('SSOT v6.309 Occupations Package Completeness, Balance, and Parity', async (t) => {
  await t.test('1. Staged 13 Plane B occupations pass package evaluation, Base WS calibration, traits, features, and prose completeness', () => {
    const stagedOccsPath = path.join(stagingDatasetsDir, 'occupations.json');
    assert.ok(fs.existsSync(stagedOccsPath), 'Missing build/codex_staging/plane_b_datasets/occupations.json');
    const stagedOccs = JSON.parse(fs.readFileSync(stagedOccsPath, 'utf8'));
    assert.equal(stagedOccs.length, 13, `Expected 13 staged occupations, got ${stagedOccs.length}`);

    for (const occ of stagedOccs) {
      assertCleanOccupation(occ, `${occ.queue_id || occ.id} (${occ.name})`);
    }
  });

  await t.test('2. All 13 local DEFAULT_OCCUPATIONS pass package evaluation and match staged Plane B parity', () => {
    assert.equal(DEFAULT_OCCUPATIONS.length, 13, `Expected 13 DEFAULT_OCCUPATIONS, got ${DEFAULT_OCCUPATIONS.length}`);

    const stagedOccs = JSON.parse(
      fs.readFileSync(path.join(stagingDatasetsDir, 'occupations.json'), 'utf8')
    );
    const stagedByQueue = new Map(stagedOccs.map((o) => [o.queue_id, o]));

    for (const occ of DEFAULT_OCCUPATIONS) {
      assertCleanOccupation(occ, `local ${occ.id} (${occ.name})`);
      const staged = stagedByQueue.get(occ.queue_id);
      assert.ok(staged, `${occ.id}: missing staged counterpart for ${occ.queue_id}`);
      assert.equal(Number(occ.base_ws), Number(staged.base_ws), `${occ.id}: base_ws parity mismatch`);
      assert.equal(occ.field, staged.field, `${occ.id}: field parity mismatch`);
      assert.deepEqual(
        occ.professional_skills,
        staged.professional_skills,
        `${occ.id}: professional_skills parity mismatch`
      );
      assert.deepEqual(occ.traits, staged.traits, `${occ.id}: traits parity mismatch`);
      assert.deepEqual(
        occ.recommended_features,
        staged.recommended_features,
        `${occ.id}: recommended_features parity mismatch`
      );
    }
  });
});
