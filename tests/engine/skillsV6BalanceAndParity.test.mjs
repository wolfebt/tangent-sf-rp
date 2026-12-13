import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { evaluateAssetBuildCost } from '../../src/pages/Codex/codexBuildCostValidator.js';
import { ALL_CANONICAL_SKILLS } from '../../src/data/skillsData.js';
import { getSkillCheckBreakdown } from '../../src/engines/tangentModifierEngine.js';
import {
  getSpeciesRecommendedMetaKeyAbility,
  resolveAttuneKeyAttribute,
} from '../../src/utils/metaKeyAbility.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '../..');
const stagingDatasetsDir = path.join(projectRoot, 'build', 'codex_staging', 'plane_b_datasets');

const CANONICAL_ATTR_PREFIXES = ['Strength', 'Agility', 'Stamina', 'Intellect', 'Wisdom', 'Charisma'];
const TITLE_CASE_DISCIPLINES = new Set([
  'Discipline: Dimension',
  'Discipline: Energy',
  'Discipline: Entropy',
  'Discipline: Illusion',
  'Discipline: Matter',
  'Discipline: Mental',
]);

function assertCleanSkill(skill, label, { isDiscipline = false, isFocus = false } = {}) {
  const res = evaluateAssetBuildCost(skill, 'skills');
  assert.equal(res.status, 'valid', `${label}: expected status === 'valid', got '${res.status}' (${res.statusLabel})`);
  assert.equal(
    res.statusLabel,
    '✓ BASE 0–20 + SPEC 0–10 (MAX 30) VERIFIED',
    `${label}: unexpected statusLabel '${res.statusLabel}'`
  );
  for (const row of res.breakdown || []) {
    assert.equal(row.status, 'valid', `${label}: breakdown row '${row.label}' failed (${row.value})`);
  }

  assert.ok(
    CANONICAL_ATTR_PREFIXES.some((a) => String(skill.governing_attribute || '').startsWith(a)),
    `${label}: invalid governing_attribute '${skill.governing_attribute}'`
  );
  assert.ok(String(skill.baseAttr || '').startsWith('attr-'), `${label}: missing baseAttr`);
  assert.ok(skill.type && String(skill.type).length > 0, `${label}: missing type`);
  assert.ok(skill.subtype && String(skill.subtype).length > 0, `${label}: missing subtype`);
  assert.ok(skill.description && skill.description.length >= 20, `${label}: missing description`);
  assert.ok(skill.mechanic && skill.mechanic.length >= 50, `${label}: missing mechanic`);
  assert.ok(skill.body && skill.body.length >= 400, `${label}: body too short (${skill.body?.length || 0})`);
  assert.ok(skill.full_text && skill.full_text.length >= 400, `${label}: full_text too short`);

  if (isDiscipline) {
    assert.ok(TITLE_CASE_DISCIPLINES.has(skill.name), `${label}: expected Title Case discipline name, got '${skill.name}'`);
    assert.equal(skill.trained_only, true, `${label}: Discipline must be trained_only=true`);
    assert.ok(Array.isArray(skill.foci) && skill.foci.length === 2, `${label}: expected 2 foci on Discipline`);
    assert.ok(Array.isArray(skill.specialty_details) && skill.specialty_details.length >= 7, `${label}: missing focus invocation details`);
  } else if (isFocus) {
    assert.equal(skill.trained_only, true, `${label}: Focus must be trained_only=true`);
    assert.ok(Array.isArray(skill.specialties) && skill.specialties.length >= 3, `${label}: expected >= 3 invocations`);
    assert.ok(Array.isArray(skill.specialty_details) && skill.specialty_details.length === skill.specialties.length, `${label}: specialty_details mismatch`);
  } else {
    assert.equal(skill.specialties?.length, 10, `${label}: expected exactly 10 specialties`);
    assert.equal(skill.specialty_details?.length, 10, `${label}: expected exactly 10 specialty_details`);
    for (const det of skill.specialty_details) {
      assert.ok(det.name && det.name.length > 0, `${label}: empty specialty name`);
      assert.ok(det.description && det.description.length > 5, `${label}: empty specialty description for '${det.name}'`);
    }
  }
}

test('Skills v6.309: All 88 Staged Plane B skills and 94 Local ALL_CANONICAL_SKILLS pass validation & parity', () => {
  const stagedPath = path.join(stagingDatasetsDir, 'skills.json');
  assert.ok(fs.existsSync(stagedPath), `Missing staged dataset ${stagedPath}`);
  const stagedSkills = JSON.parse(fs.readFileSync(stagedPath, 'utf8'));

  assert.equal(stagedSkills.length, 88, 'Expected exact 88 staged Plane B skills');
  assert.equal(ALL_CANONICAL_SKILLS.length, 94, 'Expected exact 94 local ALL_CANONICAL_SKILLS tracks');

  const stagedDisciplines = stagedSkills.filter((s) => s.subtype === 'discipline');
  assert.equal(stagedDisciplines.length, 6, 'Expected 6 staged Metaphysical Disciplines');

  for (const s of stagedSkills) {
    const isDiscipline = s.subtype === 'discipline';
    assertCleanSkill(s, `STAGED[${s.id}]`, { isDiscipline });
    assert.ok(!/Computers\s*\/\s*Computers/i.test(s.name), `STAGED[${s.id}]: duplicate Computers name`);
    assert.ok(!/computers_computers/i.test(s.id), `STAGED[${s.id}]: duplicate Computers id`);
  }

  for (const local of ALL_CANONICAL_SKILLS) {
    const isFocus = local.group === 'meta' && local.id !== 'meta-attune';
    assertCleanSkill(local, `LOCAL[${local.id}]`, { isFocus });
    assert.ok(/LAW-\d+/i.test(local.body), `LOCAL[${local.id}]: expected v6 LAW reference in body`);
  }

  // Verify 100% parity on all 82 shared base skills (81 non-meta + Attune)
  const stagedBase = stagedSkills.filter((s) => s.subtype !== 'discipline');
  assert.equal(stagedBase.length, 82, 'Expected 82 base staged skills (81 non-meta + Attune)');

  const localById = new Map(ALL_CANONICAL_SKILLS.map((s) => [s.id, s]));
  for (const st of stagedBase) {
    const local = localById.get(st.v5_id);
    assert.ok(local, `Missing local match for staged '${st.name}' (v5_id='${st.v5_id}')`);
    assert.equal(local.v6_id, st.id, `v6_id mismatch for '${local.id}'`);
    assert.equal(local.governing_attribute, st.governing_attribute, `governing_attribute mismatch for '${local.id}'`);
    assert.equal(local.group, st.type, `group/type mismatch for '${local.id}'`);
    assert.deepEqual(local.specialties, st.specialties, `specialties mismatch for '${local.id}'`);
  }

  // Regression spot checks
  const computers = stagedSkills.find((s) => s.id === 'skill_knowledge_computers');
  assert.ok(computers, 'Expected clean id skill_knowledge_computers');
  assert.equal(computers.name, 'Knowledge (Computers)');
  assert.equal(computers.v5_id, 'mental-computers');

  const piloting = stagedSkills.find((s) => s.id === 'skill_piloting');
  assert.ok(piloting);
  assert.equal(piloting.governing_attribute, 'Agility (AGI)');

  const sabotage = stagedSkills.find((s) => s.id === 'skill_knowledge_sabotage');
  assert.ok(sabotage);
  assert.equal(sabotage.v5_id, 'mental-sabotage');
  assert.equal(sabotage.governing_attribute, 'Intellect (INT)');

  const attune = stagedSkills.find((s) => s.id === 'skill_attune');
  assert.ok(attune);
  assert.equal(attune.governing_attribute, 'Wisdom (WIS)');
  assert.equal(attune.baseAttr, 'attr-wisdom');
  assert.deepEqual(attune.allowed_attributes, ['attr-wisdom', 'attr-intellect', 'attr-charisma']);
  assert.deepEqual(attune.governing_attribute_options, ['Wisdom (WIS)', 'Intellect (INT)', 'Charisma (CHA)']);
});

test('Skills v6.309: Zero primary Governing Attribute ordering mismatches across all 88 staged & 94 local skills', () => {
  const stagedPath = path.join(stagingDatasetsDir, 'skills.json');
  const stagedSkills = JSON.parse(fs.readFileSync(stagedPath, 'utf8'));
  const attrs = ['Strength', 'Agility', 'Stamina', 'Intellect', 'Wisdom', 'Charisma'];

  for (const [label, list] of [['STAGED', stagedSkills], ['LOCAL', ALL_CANONICAL_SKILLS]]) {
    for (const s of list) {
      const det = String(s.governing_attribute_detail || '');
      let bestAttr = null;
      let bestIdx = Infinity;
      for (const a of attrs) {
        const idx = det.search(new RegExp(`\\b${a}\\b`, 'i'));
        if (idx !== -1 && idx < bestIdx) {
          bestIdx = idx;
          bestAttr = a;
        }
      }
      if (bestAttr) {
        assert.ok(
          String(s.governing_attribute || '').startsWith(bestAttr),
          `${label}[${s.id}]: expected primary attribute '${bestAttr}' (earliest in '${det.slice(0, 80)}'), got '${s.governing_attribute}'`
        );
      }
    }
  }

  const localById = new Map(ALL_CANONICAL_SKILLS.map((s) => [s.id, s]));
  assert.equal(localById.get('meta-attune')?.governing_attribute, 'Wisdom (WIS)');
  assert.equal(localById.get('meta-attune')?.baseAttr, 'attr-wisdom');
  assert.deepEqual(localById.get('meta-attune')?.allowed_attributes, ['attr-wisdom', 'attr-intellect', 'attr-charisma']);
  assert.equal(localById.get('mental-alertness')?.governing_attribute, 'Wisdom (WIS)');
  assert.equal(localById.get('mental-medicine')?.governing_attribute, 'Intellect (INT)');
  assert.equal(localById.get('mental-medicine')?.subtype, 'core');
  assert.equal(localById.get('mental-medicine')?.skill_category, 'Mental (Core)');
  assert.equal(localById.get('mental-medicine')?.v6_id, 'skill_medicine');
  assert.equal(localById.get('mental-technology')?.governing_attribute, 'Intellect (INT)');
  assert.equal(localById.get('mental-technology')?.subtype, 'core');
  assert.equal(localById.get('mental-technology')?.skill_category, 'Mental (Core)');
  assert.equal(localById.get('mental-technology')?.v6_id, 'skill_technology');
  assert.equal(localById.get('mental-sabotage')?.governing_attribute, 'Intellect (INT)');
  assert.equal(localById.get('social-diplomacy')?.governing_attribute, 'Charisma (CHA)');
  assert.equal(localById.get('social-wind')?.governing_attribute, 'Charisma (CHA)');
});

test('Attune Multi-Attribute Key Ability (WIS default / INT / CHA) & Species-Guided Tradition Resolution', () => {
  // 1. Default without species -> Wisdom (WIS)
  assert.equal(getSpeciesRecommendedMetaKeyAbility('').attrKey, 'attr-wisdom');
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Tozen').attrKey, 'attr-wisdom');
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Dar').attrKey, 'attr-wisdom');

  // 2. Species with Arcane/Energy/Intellect affinity -> Intellect (INT)
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Alterian').attrKey, 'attr-intellect');
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Kovian').attrKey, 'attr-intellect');
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Impyrium Regi (Gen-E)').attrKey, 'attr-intellect');
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Sigal').attrKey, 'attr-intellect');

  // 3. Innate / Fey / Charisma-dominant species -> Charisma (CHA)
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Fey (Base)').attrKey, 'attr-charisma');
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Whisper').attrKey, 'attr-charisma');
  assert.equal(getSpeciesRecommendedMetaKeyAbility('Doppelganger (Shifter)').attrKey, 'attr-charisma');

  // 4. getSkillCheckBreakdown honors species guidance by default and explicit player override first
  const alterianDefault = getSkillCheckBreakdown('meta-attune', {
    'char-species': 'Alterian',
    'skill-meta-attune-rank': 6,
    'attr-wisdom': 1,
    'attr-intellect': 3,
    'attr-charisma': 0,
  });
  assert.equal(alterianDefault.baseAttrKey, 'attr-intellect');
  assert.equal(alterianDefault.baseAttrLabel, 'INT');
  assert.equal(alterianDefault.score, 9);

  const alterianOverrideCha = getSkillCheckBreakdown('meta-attune', {
    'char-species': 'Alterian',
    'skill-meta-attune-base': 'attr-charisma',
    'skill-meta-attune-rank': 6,
    'attr-wisdom': 1,
    'attr-intellect': 3,
    'attr-charisma': 4,
  });
  assert.equal(alterianOverrideCha.baseAttrKey, 'attr-charisma');
  assert.equal(alterianOverrideCha.baseAttrLabel, 'CHA');
  assert.equal(alterianOverrideCha.score, 10);

  const resolved = resolveAttuneKeyAttribute({ 'char-species': 'Fey (Base)' });
  assert.equal(resolved.attrKey, 'attr-charisma');
  assert.equal(resolved.isOverride, false);
});
