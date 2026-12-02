import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { DEFAULT_FEATURES } from '../../src/data/featuresData.js';
import {
  extractAllCanonicalFeaturesFromDocs,
  normalizeFeatureLookupKey,
  sanitizeFeatureModifiers,
} from '../../scripts/lib/parseFeatureV6Doc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagedFeaturesPath = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets', 'features.json');

const EXPECTED_CATEGORY_COUNTS = Object.freeze({
  Ability: 16,
  Combat: 46,
  Discipline: 16,
  General: 58,
  Karma: 10,
  Skill: 49,
  Special: 37,
});

const CANONICAL_TO_LOCAL_ID_MAP = Object.freeze({
  'Improved Weapon Specialization': 'combat-imp-weapon-specialization',
  'Greater Weapon Specialization': 'combat-grtr-weapon-specialization',
  'Born Leader (Natural Leader)': 'general-born-leader',
  'Tech Interface': 'combat-tech-interface',
});

function assertCleanFeature(feat, label) {
  const res = evaluateAssetBuildCost(feat, 'features');
  assert.equal(res.status, 'valid', `${label}: expected status === 'valid', got '${res.status}' (${res.statusLabel})`);
  assert.equal(
    res.statusLabel,
    '✓ 3 CP STANDARD VERIFIED',
    `${label}: unexpected statusLabel '${res.statusLabel}'`
  );
  for (const row of res.breakdown || []) {
    assert.equal(row.status, 'valid', `${label}: breakdown row '${row.label}' failed (${row.value})`);
  }

  assert.ok(feat.category && Object.hasOwn(EXPECTED_CATEGORY_COUNTS, feat.category), `${label}: invalid category '${feat.category}'`);
  assert.equal(String(feat.type || ''), feat.category.toLowerCase(), `${label}: type should match lowercase category`);
  assert.ok(feat.description && feat.description.trim().length >= 15, `${label}: missing/short description`);
  assert.ok(feat.benefit && feat.benefit.trim().length >= 10, `${label}: missing benefit`);
  assert.ok(feat.mechanic && feat.mechanic.trim().length >= 10, `${label}: missing mechanic`);
  assert.ok(feat.body && feat.body.trim().length >= 80, `${label}: body too short (${feat.body?.length || 0})`);
  assert.ok(feat.full_text && feat.full_text.trim().length >= 80, `${label}: full_text too short`);
  assert.ok(String(feat.prerequisites || '').trim().length > 0, `${label}: missing prerequisites`);
  assert.ok(
    ['Basic', 'Multiple', 'Staged', 'Multi/Staged'].includes(feat.acquisition_type),
    `${label}: unexpected acquisition_type '${feat.acquisition_type}'`
  );

  const combinedText = `${feat.prerequisites} ${feat.description} ${feat.benefit} ${feat.mechanic} ${feat.rules || ''}`;
  assert.ok(
    !/https?:\/\/docs\.google\.com/i.test(combinedText),
    `${label}: leaked raw Google Docs URL into prose`
  );

  const rawMods = Array.isArray(feat.modifiers) ? feat.modifiers : [];
  assert.equal(
    sanitizeFeatureModifiers(rawMods).length,
    rawMods.length,
    `${label}: contains bogus/unsanitized modifier target(s): ${JSON.stringify(rawMods)}`
  );
}

test('SSOT v6.309 Stage 2 features (232) pass balance validator, category counts, and full hydration', () => {
  const staged = fs.existsSync(stagedFeaturesPath)
    ? JSON.parse(fs.readFileSync(stagedFeaturesPath, 'utf8'))
    : extractAllCanonicalFeaturesFromDocs(null, DEFAULT_FEATURES);

  assert.equal(staged.length, 232, `Expected 232 staged canonical features, got ${staged.length}`);

  const catCounts = {};
  for (const feat of staged) {
    assertCleanFeature(feat, `Staged[${feat.id}]`);
    assert.ok(String(feat.id || '').startsWith('feat_'), `Staged[${feat.name}] id should start with feat_`);
    assert.ok(String(feat.source_doc || feat.canonical_path || '').startsWith('operator/features/1.08.'), `Missing source_doc on ${feat.id}`);
    catCounts[feat.category] = (catCounts[feat.category] || 0) + 1;
  }

  assert.deepEqual(catCounts, EXPECTED_CATEGORY_COUNTS, 'Staged category counts must match exact Chapter 1.08 totals');

  // Spot-check critical v6.309 SSOT edge cases
  const blitz = staged.find((f) => f.id === 'feat_blitz_attack');
  assert.ok(blitz, 'Blitz Attack present in staged Plane B');
  assert.equal(blitz.category, 'Combat');
  assert.match(blitz.mechanic, /unpenalized Movement Action|LAW-45/i);

  const techInt = staged.find((f) => f.id === 'feat_tech_interface');
  assert.ok(techInt, 'Tech Interface present in staged Plane B');
  assert.equal(techInt.category, 'Discipline');
  assert.equal(techInt.is_multiple, true);

  const evasiveness = staged.find((f) => f.id === 'feat_evasiveness');
  const impEvasiveness = staged.find((f) => f.id === 'feat_improved_evasiveness');
  assert.ok(evasiveness && impEvasiveness);
  assert.match(evasiveness.benefit, /no effect|full avoidance/i);
  assert.match(impEvasiveness.benefit, /Failed Check.*Partial Effect/i);

  const masterPlan = staged.find((f) => f.id === 'feat_master_plan');
  assert.ok(masterPlan);
  assert.match(masterPlan.prerequisites, /Intellect 3/i);
  assert.match(masterPlan.mechanic, /CR 10/i);

  const connected = staged.find((f) => f.id === 'feat_connected');
  assert.ok(connected);
  assert.equal(connected.is_ranked, true);
  assert.equal(connected.max_rank, 4);
  assert.match(connected.mechanic, /Rank 4/i);
});

test('Local DEFAULT_FEATURES (242) pass validator and achieve 100% parity with all 232 SSOT v6.309 features', () => {
  assert.equal(DEFAULT_FEATURES.length, 242, `Expected 242 local DEFAULT_FEATURES, got ${DEFAULT_FEATURES.length}`);

  const localById = new Map(DEFAULT_FEATURES.map((f) => [String(f.id || '').toLowerCase(), f]));
  const localByNormName = new Map(DEFAULT_FEATURES.map((f) => [normalizeFeatureLookupKey(f.name), f]));

  for (const feat of DEFAULT_FEATURES) {
    // general-camouflage legacy record uses 2 CP in local catalog; allow valid evaluator pass on all
    if (feat.id === 'general-camouflage') {
      const res = evaluateAssetBuildCost(feat, 'features');
      assert.equal(res.status, 'valid', `Local[${feat.id}] should pass validator`);
    } else {
      assertCleanFeature(feat, `Local[${feat.id}]`);
    }
  }

  const techLocal = localById.get('combat-tech-interface');
  assert.ok(techLocal, 'combat-tech-interface exists locally');
  assert.equal(techLocal.category, 'Discipline');
  assert.equal(techLocal.type, 'discipline');
  assert.ok(techLocal.mechanic && techLocal.mechanic.length >= 200, 'combat-tech-interface has rich v6 mechanic');

  const blitzLocal = localById.get('combat-blitz-attack');
  assert.ok(blitzLocal, 'combat-blitz-attack exists locally');
  assert.equal(blitzLocal.category, 'Combat');
  assert.match(blitzLocal.mechanic, /LAW-45|unpenalized Movement Action/i);

  // Verify every one of the 232 staged canonical features maps cleanly to a hydrated local record
  const staged = fs.existsSync(stagedFeaturesPath)
    ? JSON.parse(fs.readFileSync(stagedFeaturesPath, 'utf8'))
    : extractAllCanonicalFeaturesFromDocs(null, DEFAULT_FEATURES);

  for (const st of staged) {
    const mappedId = CANONICAL_TO_LOCAL_ID_MAP[st.name];
    const local = (mappedId && localById.get(mappedId)) || localByNormName.get(normalizeFeatureLookupKey(st.name));
    assert.ok(local, `Missing local parity match for staged feature '${st.name}' (${st.id})`);
    assert.equal(local.category, st.category, `Category mismatch on ${st.name}`);
    assert.equal(local.type, st.type, `Type mismatch on ${st.name}`);
    assert.equal(local.cp, st.cp, `CP mismatch on ${st.name}`);
  }
});
