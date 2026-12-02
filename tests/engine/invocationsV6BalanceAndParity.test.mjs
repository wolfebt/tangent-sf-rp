import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import {
  DEFAULT_INVOCATIONS,
  getEnrichedInvocationData,
} from '../../src/data/invocationsData.js';
import {
  computeCanonicalInvocationEssence,
  extractAllCanonicalInvocationsFromDocs,
  normalizeInvocationLookupKey,
} from '../../scripts/lib/parseInvocationV6Doc.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagedInvocationsPath = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets', 'invocations.json');

const EXPECTED_DISCIPLINE_COUNTS = Object.freeze({
  Dimension: 16,
  Energy: 25,
  Entropy: 24,
  Illusion: 16,
  Matter: 23,
  Mental: 27,
});

const CANONICAL_TO_LOCAL_ID_MAP = Object.freeze({
  inv_entropy_dispel_meta_dispel_magic: 'invocation-dispel-magic',
  inv_entropy_protection: 'invocation-protection-entropy',
  inv_matter_molecular_seal_arcane_lock: 'invocation-arcane-lock',
  inv_matter_protection: 'invocation-protection-matter',
  inv_mental_stun_mind_blast: 'invocation-stun',
});

test('SSOT v6.309 Stage 2 invocations (131) pass validator, LAW-20 Essence cost, and full hydration', () => {
  const staged = fs.existsSync(stagedInvocationsPath)
    ? JSON.parse(fs.readFileSync(stagedInvocationsPath, 'utf8'))
    : extractAllCanonicalInvocationsFromDocs(null, DEFAULT_INVOCATIONS);

  assert.equal(staged.length, 131, `Expected 131 staged canonical invocations, got ${staged.length}`);

  const discCounts = {};
  const fociSeen = new Set();

  for (const inv of staged) {
    const label = `Staged[${inv.id}]`;
    const res = evaluateAssetBuildCost(inv, 'invocations');
    assert.equal(res.status, 'valid', `${label}: validator failed (${res.statusLabel})`);
    assert.ok(String(inv.id || '').startsWith('inv_'), `${label}: id should start with inv_`);
    assert.ok(Object.hasOwn(EXPECTED_DISCIPLINE_COUNTS, inv.discipline), `${label}: invalid discipline '${inv.discipline}'`);
    assert.ok(inv.focus && inv.focus.trim().length > 0, `${label}: missing focus`);
    assert.ok(inv.meta_skill && inv.meta_skill.includes(inv.discipline), `${label}: invalid meta_skill '${inv.meta_skill}'`);
    assert.ok(Array.isArray(inv.discipline_ids) && inv.discipline_ids.length === 1, `${label}: expected 1 discipline_ids entry`);
    assert.equal(inv.karma_cost, 0, `${label}: LAW-20 requires karma_cost === 0`);
    assert.equal(
      inv.essence_cost,
      computeCanonicalInvocationEssence(inv.cr),
      `${label}: expected essence_cost ${computeCanonicalInvocationEssence(inv.cr)} for CR ${inv.cr}, got ${inv.essence_cost}`
    );
    assert.ok(inv.description && inv.description.trim().length >= 30, `${label}: short/missing description`);
    assert.notEqual(inv.description.length, 900, `${label}: description must not be 900-char truncated`);
    assert.ok(inv.mechanic && inv.mechanic.trim().length >= 30, `${label}: short/missing mechanic`);
    assert.ok(inv.body && inv.body.trim().length >= 120, `${label}: short/missing body`);
    assert.ok(inv.full_text && inv.full_text.trim().length >= 120, `${label}: short/missing full_text`);
    assert.ok(String(inv.range || '').startsWith('range-'), `${label}: invalid range FK '${inv.range}'`);
    assert.ok(String(inv.area || '').startsWith('area-'), `${label}: invalid area FK '${inv.area}'`);
    assert.ok(inv.duration && inv.duration.trim().length > 0, `${label}: missing duration`);
    assert.ok(inv.casting_time && inv.casting_time.trim().length > 0, `${label}: missing casting_time`);

    const combined = `${inv.description} ${inv.mechanic} ${inv.scaling || ''} ${inv.body} ${inv.range_text || ''} ${inv.area_text || ''} ${inv.duration} ${inv.casting_time}`;
    assert.ok(!/https?:\/\/docs\.google\.com/i.test(combined), `${label}: raw Google Docs URL leak`);
    assert.ok(!/&(?:apos|quot|amp|nbsp);/i.test(combined), `${label}: HTML entity leak`);

    discCounts[inv.discipline] = (discCounts[inv.discipline] || 0) + 1;
    fociSeen.add(`${inv.discipline}:${inv.focus}`);
  }

  assert.deepEqual(discCounts, EXPECTED_DISCIPLINE_COUNTS, 'Discipline counts must match Chapter 4.00 grimoires');
  assert.equal(fociSeen.size, 12, `Expected all 12 canonical Foci across 6 Disciplines, got ${fociSeen.size}`);
});

test('Local DEFAULT_INVOCATIONS (141) pass validator cleanly and maintain 100% parity with all 131 SSOT invocations', () => {
  assert.equal(DEFAULT_INVOCATIONS.length, 141, `Expected 141 local invocations, got ${DEFAULT_INVOCATIONS.length}`);

  const localById = new Map(DEFAULT_INVOCATIONS.map((i) => [String(i.id || '').toLowerCase(), i]));
  const localByDiscNorm = new Map(
    DEFAULT_INVOCATIONS.map((i) => [`${String(i.discipline || '').toLowerCase()}::${normalizeInvocationLookupKey(i.name)}`, i])
  );

  for (const inv of DEFAULT_INVOCATIONS) {
    const label = `Local[${inv.id}]`;
    const res = evaluateAssetBuildCost(inv, 'invocations');
    assert.equal(res.status, 'valid', `${label}: validator failed (${res.statusLabel})`);
    assert.notEqual(inv.name, inv.name.toUpperCase(), `${label}: legacy ALL-CAPS name still present ('${inv.name}')`);
    assert.ok(!/invocation for .* reality manipulation/i.test(inv.description || ''), `${label}: placeholder description still present`);
    assert.ok(inv.focus && inv.focus.trim().length > 0, `${label}: missing focus`);
    assert.ok(inv.mechanic && inv.mechanic.trim().length >= 25, `${label}: short/missing mechanic`);
    assert.ok(inv.body && inv.body.trim().length >= 60, `${label}: short/missing body`);
    assert.ok(inv.full_text && inv.full_text.trim().length >= 60, `${label}: short/missing full_text`);
    assert.ok(Array.isArray(inv.discipline_ids) && inv.discipline_ids.length > 0, `${label}: missing discipline_ids`);
  }

  // Spot-check alias enrichment
  const dispelEnriched = getEnrichedInvocationData('DISPEL MAGIC');
  assert.ok(dispelEnriched && dispelEnriched.id === 'invocation-dispel-magic');
  assert.equal(dispelEnriched.discipline, 'Entropy');

  const staged = fs.existsSync(stagedInvocationsPath)
    ? JSON.parse(fs.readFileSync(stagedInvocationsPath, 'utf8'))
    : extractAllCanonicalInvocationsFromDocs(null, DEFAULT_INVOCATIONS);

  for (const st of staged) {
    const mappedId = CANONICAL_TO_LOCAL_ID_MAP[st.id];
    const local =
      (mappedId && localById.get(mappedId)) ||
      localByDiscNorm.get(`${st.discipline.toLowerCase()}::${normalizeInvocationLookupKey(st.name)}`);
    assert.ok(local, `Missing local parity match for staged invocation '${st.name}' (${st.id})`);
    assert.equal(local.discipline, st.discipline, `Discipline mismatch on ${st.name}`);
    assert.equal(local.focus, st.focus, `Focus mismatch on ${st.name}`);
    assert.equal(local.cr, st.cr, `CR mismatch on ${st.name}`);
    assert.equal(local.essence_cost, st.essence_cost, `Essence cost mismatch on ${st.name}`);
    assert.deepEqual(local.discipline_ids, st.discipline_ids, `discipline_ids mismatch on ${st.name}`);
  }
});
