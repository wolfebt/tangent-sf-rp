import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { DEFAULT_FACTIONS } from '../../src/data/factionsData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagingDatasetsDir = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets');

function sumSkillPackageSP(pkg = []) {
  return (Array.isArray(pkg) ? pkg : []).reduce((acc, item) => {
    const m = String(item).match(/\(\s*\+?(\d+)\s*(?:SP)?\s*\)/i);
    return acc + (m ? Number(m[1]) : 0);
  }, 0);
}

function assertCleanFaction(fac, label, minBodyLength = 500) {
  const result = evaluateAssetBuildCost(fac, 'factions');
  assert.equal(
    result.status,
    'valid',
    `${label}: expected status === 'valid', got '${result.status}' (${result.statusLabel})`
  );
  assert.equal(
    result.statusLabel,
    '✓ FACTION PACKAGE VERIFIED',
    `${label}: expected statusLabel '✓ FACTION PACKAGE VERIFIED', got '${result.statusLabel}'`
  );
  for (const row of result.breakdown || []) {
    assert.equal(
      row.status,
      'valid',
      `${label}: breakdown row '${row.label}' has status '${row.status}' (${row.note})`
    );
  }

  const spSum = sumSkillPackageSP(fac.skill_package);
  assert.equal(spSum, 20, `${label}: skill_package SP sum expected 20, got ${spSum}`);

  assert.ok(
    Array.isArray(fac.traits) && fac.traits.length >= 2,
    `${label}: expected >= 2 traits, got ${JSON.stringify(fac.traits)}`
  );
  for (const trait of fac.traits) {
    assert.ok(
      !/^[\*\d\.\s\#\-]+/.test(String(trait || '')),
      `${label}: trait '${trait}' has stray leading markdown or numbering prefix`
    );
  }
  assert.ok(
    Array.isArray(fac.bonus_features) && fac.bonus_features.length >= 2,
    `${label}: expected >= 2 bonus_features, got ${JSON.stringify(fac.bonus_features)}`
  );
  assert.ok(
    Array.isArray(fac.recommended_features) && fac.recommended_features.length >= 6,
    `${label}: expected >= 6 recommended_features, got ${(fac.recommended_features || []).length}`
  );

  const wsNum = Number(fac.ws_modifier);
  const wmMatch = String(fac.wealth_modifier ?? '').match(/[+-]?\d+/);
  const wmNum = wmMatch ? Number(wmMatch[0]) : NaN;
  assert.ok(wsNum >= -4 && wsNum <= 8, `${label}: ws_modifier (${wsNum}) out of [-4, 8]`);
  assert.equal(wsNum, wmNum, `${label}: ws_modifier (${wsNum}) !== wealth_modifier (${fac.wealth_modifier})`);

  assert.ok(
    String(fac.description || '').trim().length > 30,
    `${label}: missing substantive description`
  );
  assert.ok(
    String(fac.body || '').trim().length >= minBodyLength,
    `${label}: body too short (${String(fac.body || '').length} < ${minBodyLength})`
  );
}

test('SSOT v6.309 Factions Package Completeness, Balance, and Parity', async (t) => {
  await t.test('1. Staged 42 Plane B factions pass package evaluation, 20-SP sum, traits, and prose completeness', () => {
    const stagedFactionsPath = path.join(stagingDatasetsDir, 'factions.json');
    assert.ok(fs.existsSync(stagedFactionsPath), 'Missing build/codex_staging/plane_b_datasets/factions.json');
    const stagedFactions = JSON.parse(fs.readFileSync(stagedFactionsPath, 'utf8'));
    assert.equal(stagedFactions.length, 42, `Expected 42 staged factions, got ${stagedFactions.length}`);

    for (const fac of stagedFactions) {
      assertCleanFaction(fac, `${fac.queue_id || fac.id} (${fac.name})`, 500);
    }
  });

  await t.test('2. All 43 local DEFAULT_FACTIONS pass package evaluation and v6 TL/ML/WS parity', () => {
    assert.equal(DEFAULT_FACTIONS.length, 43, `Expected 43 DEFAULT_FACTIONS, got ${DEFAULT_FACTIONS.length}`);

    const stagedFactions = JSON.parse(
      fs.readFileSync(path.join(stagingDatasetsDir, 'factions.json'), 'utf8')
    );
    const stagedByQueue = new Map(stagedFactions.map((f) => [f.queue_id, f]));

    for (const fac of DEFAULT_FACTIONS) {
      const minBody = fac.id === 'template-industrial' ? 300 : 500;
      assertCleanFaction(fac, `local ${fac.id} (${fac.name})`, minBody);

      if (fac.queue_id) {
        const staged = stagedByQueue.get(fac.queue_id);
        assert.ok(staged, `${fac.id}: missing staged counterpart for ${fac.queue_id}`);
        assert.equal(String(fac.tech_level), String(staged.tech_level), `${fac.id}: tech_level mismatch`);
        assert.equal(String(fac.meta_level), String(staged.meta_level), `${fac.id}: meta_level mismatch`);
        assert.equal(Number(fac.ws_modifier), Number(staged.ws_modifier), `${fac.id}: ws_modifier mismatch`);
      }
    }
  });
});
