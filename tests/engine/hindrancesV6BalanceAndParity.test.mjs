import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import {
  DEFAULT_SPECIES_DISADVANTAGES,
  getEnrichedHindranceData,
} from '../../src/data/speciesDisadvantagesData.js';
import {
  extractAllCanonicalHindrancesFromDocs,
  normalizeHindranceLookupKey,
  sanitizeHindranceModifiers,
} from '../../scripts/lib/parseHindranceV6Doc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagedDisadvPath = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets', 'disadvantages.json');

const EXPECTED_DOMAIN_COUNTS = Object.freeze({
  Physical: 6,
  'Mental & Psychological': 11,
  'Social & Background': 9,
});

const CANONICAL_TO_LOCAL_ID_MAP = Object.freeze({
  hindrance_technologically_impaired_low_tech: 'disadvantage-technologically-impaired',
  hindrance_metaphysically_impaired_low_meta: 'disadvantage-metaphysically-impaired',
});

test('SSOT v6.309 Stage 2 hindrances (26) pass validator, cap_exempt rules, buy-offs, and full hydration', () => {
  const staged = fs.existsSync(stagedDisadvPath)
    ? JSON.parse(fs.readFileSync(stagedDisadvPath, 'utf8'))
    : extractAllCanonicalHindrancesFromDocs(null, DEFAULT_SPECIES_DISADVANTAGES);

  assert.equal(staged.length, 26, `Expected 26 staged canonical hindrances, got ${staged.length}`);

  const domainCounts = {};
  const capExemptIds = [];

  for (const item of staged) {
    const label = `Staged[${item.id}]`;
    const res = evaluateAssetBuildCost(item, 'disadvantages');
    assert.equal(res.status, 'valid', `${label}: validator failed (${res.statusLabel})`);
    assert.ok(String(item.id || '').startsWith('hindrance_'), `${label}: id should start with hindrance_`);
    assert.ok(Object.hasOwn(EXPECTED_DOMAIN_COUNTS, item.domain), `${label}: invalid domain '${item.domain}'`);
    assert.ok(item.cp < 0 && item.cp_refund > 0, `${label}: expected negative cp / positive cp_refund`);
    assert.ok(item.description && item.description.trim().length >= 30, `${label}: short/missing description`);
    assert.notEqual(item.description.length, 800, `${label}: description must not be 800-char truncated`);
    assert.ok(item.mechanic && item.mechanic.trim().length >= 30, `${label}: short/missing mechanic`);
    assert.ok(item.body && item.body.trim().length >= 120, `${label}: short/missing body`);
    assert.ok(item.full_text && item.full_text.trim().length >= 120, `${label}: short/missing full_text`);
    assert.ok(item.severity && item.severity.trim().length > 0, `${label}: missing severity`);
    assert.ok(item.rules && item.rules.trim().length >= 20, `${label}: missing rules`);
    assert.ok(item.buyoff_rule && item.buyoff_rule.trim().length >= 20, `${label}: missing Part III buyoff_rule`);

    const combined = `${item.description} ${item.mechanic} ${item.rules} ${item.mitigation || ''} ${item.buyoff_rule} ${item.body}`;
    assert.ok(!/https?:\/\/docs\.google\.com/i.test(combined), `${label}: raw Google Docs URL leak`);

    const mods = Array.isArray(item.modifiers) ? item.modifiers : [];
    assert.equal(
      sanitizeHindranceModifiers(mods).length,
      mods.length,
      `${label}: contains bogus/unsanitized modifier target`
    );

    domainCounts[item.domain] = (domainCounts[item.domain] || 0) + 1;
    if (item.cap_exempt) capExemptIds.push(item.id);
  }

  assert.deepEqual(domainCounts, EXPECTED_DOMAIN_COUNTS, 'Domain counts must match Chapter 1.09 modules (6 + 11 + 9 = 26)');
  assert.deepEqual(
    capExemptIds.sort(),
    ['hindrance_metaphysically_impaired_low_meta', 'hindrance_technologically_impaired_low_tech'],
    'Only Low Meta and Low Tech Choice-Bank hindrances should have cap_exempt === true'
  );

  const minority = staged.find((d) => d.id === 'hindrance_minority');
  assert.ok(minority);
  assert.equal(minority.cap_exempt, false, 'Minority must NOT be cap_exempt');
  assert.equal(minority.cp, -2);
});

test('Local DEFAULT_SPECIES_DISADVANTAGES (49) pass validator with zero 0-CP refunds and 100% parity with all 26 SSOT hindrances', () => {
  assert.equal(DEFAULT_SPECIES_DISADVANTAGES.length, 49, `Expected 49 local disadvantages, got ${DEFAULT_SPECIES_DISADVANTAGES.length}`);

  const localById = new Map(DEFAULT_SPECIES_DISADVANTAGES.map((d) => [String(d.id || '').toLowerCase(), d]));
  const localByNorm = new Map(DEFAULT_SPECIES_DISADVANTAGES.map((d) => [normalizeHindranceLookupKey(d.name), d]));

  for (const item of DEFAULT_SPECIES_DISADVANTAGES) {
    const label = `Local[${item.id}]`;
    const res = evaluateAssetBuildCost(item, 'disadvantages');
    assert.equal(res.status, 'valid', `${label}: validator failed (${res.statusLabel})`);
    assert.ok(Number(item.refundCP) > 0, `${label}: refundCP must be > 0 (got ${item.refundCP})`);
    assert.ok(Number(item.cp) < 0, `${label}: cp must be < 0 (got ${item.cp})`);
    assert.ok(item.description && item.description.trim().length >= 8, `${label}: missing description`);
    assert.ok(item.mechanic && item.mechanic.trim().length >= 15, `${label}: missing mechanic`);
    assert.ok(item.body && item.body.trim().length > 50, `${label}: missing body`);
  }

  // Species Disadvantage exempt from 1-6 CP Personal limit (-9 CP Limbless)
  const limbless = localById.get('disadvantage-species-limbless');
  assert.ok(limbless);
  assert.equal(limbless.cap_exempt, true);
  assert.equal(evaluateAssetBuildCost(limbless, 'disadvantages').status, 'valid');

  // Newly added Choice-Bank hindrance
  const lowMeta = localById.get('disadvantage-metaphysically-impaired');
  assert.ok(lowMeta, 'disadvantage-metaphysically-impaired exists locally');
  assert.equal(lowMeta.cap_exempt, true);
  assert.deepEqual(lowMeta.tier_costs, [10, 20, 30]);
  assert.equal(lowMeta.cp, -10);

  // Alias enrichment test
  const techEnriched = getEnrichedHindranceData('Technologically Impaired');
  assert.ok(techEnriched && techEnriched.id === 'disadvantage-technologically-impaired');
  assert.equal(techEnriched.cap_exempt, true);

  const staged = fs.existsSync(stagedDisadvPath)
    ? JSON.parse(fs.readFileSync(stagedDisadvPath, 'utf8'))
    : extractAllCanonicalHindrancesFromDocs(null, DEFAULT_SPECIES_DISADVANTAGES);

  for (const st of staged) {
    const mappedId = CANONICAL_TO_LOCAL_ID_MAP[st.id];
    const local = (mappedId && localById.get(mappedId)) || localByNorm.get(normalizeHindranceLookupKey(st.name));
    assert.ok(local, `Missing local parity match for staged hindrance '${st.name}' (${st.id})`);
    assert.equal(local.domain, st.domain, `Domain mismatch on ${st.name}`);
    assert.equal(Boolean(local.cap_exempt), Boolean(st.cap_exempt), `cap_exempt mismatch on ${st.name}`);
    assert.equal(local.cp, st.cp, `CP mismatch on ${st.name}`);
  }
});
