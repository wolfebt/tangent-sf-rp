import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { DEFAULT_ORIGINS } from '../../src/data/originsData.js';
import { ORIGIN_CALIBRATION_TABLE } from '../../scripts/lib/parseOriginV6Doc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagingDatasetsDir = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets');

function assertCleanOrigin(orig, label) {
  const result = evaluateAssetBuildCost(orig, 'origins');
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

  const cal = ORIGIN_CALIBRATION_TABLE[orig.queue_id];
  assert.ok(cal, `${label}: missing calibration entry for queue_id '${orig.queue_id}'`);
  assert.equal(Number(orig.ws_modifier), cal.ws_modifier, `${label}: ws_modifier mismatch`);
  assert.equal(orig.wealth_modifier, `+${cal.ws_modifier} WS`, `${label}: wealth_modifier mismatch`);
  assert.equal(orig.habitat, cal.habitat, `${label}: habitat mismatch`);

  assert.equal(Number(orig.skill_points), 20, `${label}: skill_points must be 20`);
  assert.equal(Number(orig.free_skill_ranks), 20, `${label}: free_skill_ranks must be 20`);
  assert.equal(Number(orig.free_background_traits), 2, `${label}: free_background_traits must be 2`);

  assert.ok(
    Array.isArray(orig.society_skills) && orig.society_skills.length >= 5,
    `${label}: expected >= 5 society_skills, got ${JSON.stringify(orig.society_skills)}`
  );
  for (const sk of orig.society_skills) {
    assert.ok(
      !/https?:|\*\*|\(LAW-|\(Standalone/i.test(String(sk || '')),
      `${label}: dirty skill string '${sk}'`
    );
  }

  assert.ok(
    Array.isArray(orig.traits) && orig.traits.length >= 8,
    `${label}: expected >= 8 traits, got ${(orig.traits || []).length}`
  );
  assert.ok(
    Array.isArray(orig.traits_detail) && orig.traits_detail.length === orig.traits.length,
    `${label}: traits_detail length (${(orig.traits_detail || []).length}) !== traits length (${orig.traits.length})`
  );

  for (let i = 0; i < orig.traits.length; i++) {
    const traitName = String(orig.traits[i] || '');
    const td = orig.traits_detail[i];
    assert.ok(
      traitName.length > 0 && !/^[\*\d\.\s\#\-]+/.test(traitName) && !/\bSource\s+[AB]\b/i.test(traitName),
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
    Array.isArray(orig.recommended_features) && orig.recommended_features.length === 10,
    `${label}: expected exactly 10 recommended_features, got ${(orig.recommended_features || []).length}`
  );
  for (const feat of orig.recommended_features) {
    assert.ok(
      !/^Open\b|https?:|\*\*/i.test(String(feat || '')),
      `${label}: invalid recommended_feature '${feat}'`
    );
  }

  assert.ok(
    String(orig.description || '').trim().length > 50,
    `${label}: missing substantive description`
  );
  assert.ok(
    String(orig.body || '').trim().length >= 5000,
    `${label}: body too short (${String(orig.body || '').length} < 5000)`
  );
}

test('SSOT v6.309 Origins Package Completeness, Balance, and Parity', async (t) => {
  await t.test('1. Staged 11 Plane B origins pass package evaluation, WS calibration, traits, features, and prose completeness', () => {
    const stagedOriginsPath = path.join(stagingDatasetsDir, 'origins.json');
    assert.ok(fs.existsSync(stagedOriginsPath), 'Missing build/codex_staging/plane_b_datasets/origins.json');
    const stagedOrigins = JSON.parse(fs.readFileSync(stagedOriginsPath, 'utf8'));
    assert.equal(stagedOrigins.length, 11, `Expected 11 staged origins, got ${stagedOrigins.length}`);

    for (const orig of stagedOrigins) {
      assertCleanOrigin(orig, `${orig.queue_id || orig.id} (${orig.name})`);
    }
  });

  await t.test('2. All 11 local DEFAULT_ORIGINS pass package evaluation and match staged Plane B parity', () => {
    assert.equal(DEFAULT_ORIGINS.length, 11, `Expected 11 DEFAULT_ORIGINS, got ${DEFAULT_ORIGINS.length}`);

    const stagedOrigins = JSON.parse(
      fs.readFileSync(path.join(stagingDatasetsDir, 'origins.json'), 'utf8')
    );
    const stagedByQueue = new Map(stagedOrigins.map((o) => [o.queue_id, o]));

    for (const orig of DEFAULT_ORIGINS) {
      assertCleanOrigin(orig, `local ${orig.id} (${orig.name})`);
      const staged = stagedByQueue.get(orig.queue_id);
      assert.ok(staged, `${orig.id}: missing staged counterpart for ${orig.queue_id}`);
      assert.equal(Number(orig.ws_modifier), Number(staged.ws_modifier), `${orig.id}: ws_modifier parity mismatch`);
      assert.equal(orig.habitat, staged.habitat, `${orig.id}: habitat parity mismatch`);
      assert.deepEqual(orig.society_skills, staged.society_skills, `${orig.id}: society_skills parity mismatch`);
      assert.deepEqual(orig.traits, staged.traits, `${orig.id}: traits parity mismatch`);
      assert.deepEqual(
        orig.recommended_features,
        staged.recommended_features,
        `${orig.id}: recommended_features parity mismatch`
      );
    }
  });
});
