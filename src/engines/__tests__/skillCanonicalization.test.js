import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CANONICAL_SKILLS,
  resolveCanonicalOrCortexSkill,
  resolveAllCortexSkillsFromSpec,
  resolveCanonicalSkillAlias,
  BANNED_SKILL_CATEGORY_TOKENS
} from '../../data/skillsData.js';
import {
  applyArchetypeTransition,
  applySpeciesTransition,
  applyOccupationTransition,
  applyOriginTransition,
  applyFactionTransition,
  applyGuidedArchetypeChassis,
  removeOrDecrementSkill,
  reconcileCharacterSkillRanks,
  updateManualSkillRank
} from '../tangentIdentityEngine.js';
import { synthesizeCharacterWithBastion } from '../../services/bastionCharacterEngine.js';

describe('Skill Canonicalization & Cortex Resolution', () => {
  const firestoreStyleDbSkills = [
    { id: 'skill_acrobatics', name: 'Acrobatics', group: 'physical', baseAttr: 'attr-agility' },
    { id: 'skill_athletics', name: 'Athletics', group: 'physical', baseAttr: 'attr-strength' },
    { id: 'skill_armorer', name: 'Armorer', group: 'mental', subcategory: 'Vocations', baseAttr: 'attr-intellect' },
    { id: 'skill_technology', name: 'Technology', group: 'mental', subcategory: 'General', baseAttr: 'attr-intellect' },
    { id: 'skill_heavy_weapons', name: 'Heavy Weapons', group: 'combat', subcategory: 'Modern', baseAttr: 'attr-agility' },
    {
      id: 'mental-astrogation-x',
      v6_id: 'skill_astrogation_x',
      name: 'Astrogation (Deep Void)',
      group: 'mental',
      subcategory: 'Knowledges',
      baseAttr: 'attr-intellect'
    }
  ];

  it('resolves Firestore v6_id underscore keys and objects to canonical group-slug IDs', () => {
    assert.equal(resolveCanonicalOrCortexSkill('skill_acrobatics', firestoreStyleDbSkills)?.id, 'physical-acrobatics');
    assert.equal(resolveCanonicalOrCortexSkill('skill_heavy_weapons', firestoreStyleDbSkills)?.id, 'combat-heavy-weapons');
    assert.equal(
      resolveCanonicalOrCortexSkill({ id: 'skill_acrobatics', name: 'Acrobatics' }, firestoreStyleDbSkills)?.id,
      'physical-acrobatics'
    );
    assert.equal(resolveCanonicalSkillAlias('skill_acrobatics')?.id, 'physical-acrobatics');
  });

  it('resolves parenthetical wrappers, specialty annotations, OR expressions, and legacy aliases', () => {
    assert.equal(resolveCanonicalOrCortexSkill('Vocation (Armorer)')?.id, 'mental-armorer');
    assert.equal(resolveCanonicalOrCortexSkill('Knowledge (History)')?.id, 'mental-history');
    assert.equal(resolveCanonicalOrCortexSkill('Knowledge (Nature — Biology) (+5)')?.id, 'mental-nature');
    assert.equal(resolveCanonicalOrCortexSkill('Piloting (Ground/Atmospheric) (+3)')?.id, 'physical-piloting');
    assert.equal(resolveCanonicalOrCortexSkill('Discipline: Entropy (Order)')?.id, 'meta-order');
    assert.equal(
      resolveCanonicalOrCortexSkill('Melee or Unarmed (Combat) (+2)', [], { allowOrSplit: true })?.id,
      'combat-melee'
    );
    assert.equal(resolveCanonicalOrCortexSkill('Awareness')?.id, 'mental-alertness');
    assert.equal(resolveCanonicalOrCortexSkill('Ballistic Weapons')?.id, 'combat-ballistic');
  });

  it('resolves extra Cortex skills from dbData.skills and rejects bare category tokens or discipline containers', () => {
    const cortexExtra = resolveCanonicalOrCortexSkill('Astrogation (Deep Void)', firestoreStyleDbSkills);
    assert.equal(cortexExtra?.id, 'mental-astrogation-x');
    assert.equal(
      resolveCanonicalOrCortexSkill('skill_astrogation_x', firestoreStyleDbSkills)?.id,
      'mental-astrogation-x'
    );

    assert.equal(resolveCanonicalOrCortexSkill('Vocation (Any)'), null);
    assert.equal(resolveCanonicalOrCortexSkill('Knowledge'), null);
    assert.equal(resolveCanonicalOrCortexSkill('Discipline: Energy'), null);
    assert.equal(resolveCanonicalOrCortexSkill('Discipline: Mental'), null);
    assert.equal(BANNED_SKILL_CATEGORY_TOKENS.has('vocation'), true);
  });

  it('applyGuidedArchetypeChassis and applyArchetypeTransition never emit skill_*, vocation-*, or bare Vocation keys', () => {
    const db = {
      skills: firestoreStyleDbSkills,
      archetypes: [
        {
          id: 'arch-test-armorer',
          name: 'Test Armorer',
          primary_attribute: 'Intellect',
          secondary_attribute: 'Strength',
          essential_skills: [
            'Vocation (Armorer)',
            'Technology',
            'Knowledge (Appraisal)',
            'Melee',
            'Athletics',
            'Vocation (Any)'
          ],
          signature_traits: ['Jury-Rig']
        }
      ]
    };

    const draft = applyGuidedArchetypeChassis({
      strength: 0,
      agility: 0,
      stamina: 0,
      intellect: 0,
      wisdom: 0,
      charisma: 0,
      generalAllocations: { skills: {}, traits: [], features: [] },
      archetypeAllocations: { attributes: {}, skills: {}, traits: [], features: [] }
    }, db.archetypes[0], db);

    assert.equal(draft.generalAllocations.skills.Armorer, 6);
    assert.equal(draft.generalAllocations.skills.Technology, 6);
    assert.equal(draft.generalAllocations.skills.Appraisal, 6);
    assert.equal(draft.generalAllocations.skills.Vocation, undefined);
    assert.equal(draft.generalAllocations.skills.Knowledge, undefined);

    const transitioned = applyArchetypeTransition(
      { 'char-archetype': '', 'attr-intellect': 0, 'attr-strength': 0, traits: [] },
      'Test Armorer',
      db,
      { applyPreBuild: true }
    );

    const rankKeys = Object.keys(transitioned).filter(k => k.startsWith('skill-') && k.endsWith('-rank'));
    assert.equal(rankKeys.includes('skill-mental-armorer-rank'), true);
    assert.equal(rankKeys.includes('skill-mental-technology-rank'), true);
    assert.equal(rankKeys.includes('skill-mental-appraisal-rank'), true);
    assert.equal(rankKeys.includes('skill-physical-athletics-rank'), true);
    assert.equal(rankKeys.some(k => k.includes('skill_')), false);
    assert.equal(rankKeys.some(k => k.includes('vocation-')), false);
    assert.equal(rankKeys.includes('skill-vocation-rank'), false);

    const cleaned = removeOrDecrementSkill(
      { 'skill-skill_armorer-rank': 6, 'skill-mental-armorer-rank': 6 },
      'Vocation (Armorer)',
      6,
      firestoreStyleDbSkills
    );
    assert.equal(cleaned['skill-mental-armorer-rank'], undefined);
    assert.equal(cleaned['skill-skill_armorer-rank'], undefined);
  });

  it('resolveAllCortexSkillsFromSpec expands compound, discipline, and aliased pillar skill specs strictly to Cortex skills', () => {
    const canonIds = new Set(ALL_CANONICAL_SKILLS.map(s => s.id));
    const specs = [
      'Mechanics (+5)',
      'Finance (+3)',
      'Vocation (Manufacturing) (+4)',
      'Vocation (Courtesan / Hospitality) (+3)',
      'Vocation: Architect / Forge-Master / Soldier (+2)',
      'Discipline: Energy',
      'Discipline: Dimension',
      'Discipline: Energy or* Discipline: Matter (+2)',
      'Combat (1 or 2 Skills: Ballistic, Energy, or Melee)'
    ];

    specs.forEach((spec) => {
      const resolved = resolveAllCortexSkillsFromSpec(spec, ALL_CANONICAL_SKILLS);
      assert.ok(resolved.length > 0, `Expected Cortex expansion for "${spec}"`);
      resolved.forEach((sk) => {
        assert.equal(canonIds.has(sk.id), true, `"${spec}" resolved to unknown skill id "${sk.id}"`);
        assert.equal(BANNED_SKILL_CATEGORY_TOKENS.has(String(sk.id).toLowerCase()), false);
        assert.equal(BANNED_SKILL_CATEGORY_TOKENS.has(String(sk.name).toLowerCase()), false);
      });
    });

    assert.equal(resolveAllCortexSkillsFromSpec('Discipline: Energy', ALL_CANONICAL_SKILLS).some(s => s.id === 'meta-elemental'), true);
    assert.equal(resolveAllCortexSkillsFromSpec('Discipline: Dimension', ALL_CANONICAL_SKILLS).some(s => s.id === 'meta-teleport'), true);
    assert.equal(resolveAllCortexSkillsFromSpec('Combat (1 or 2 Skills: Ballistic, Energy, or Melee)', ALL_CANONICAL_SKILLS).length, 3);
  });

  it('tracks skillSources per pillar and removes only the leaving pillar contribution on switch or clear', () => {
    const seed = reconcileCharacterSkillRanks({
      'char-archetype': 'The Paladin',
      'char-species': 'Alterian',
      'char-origin': 'Frontier Colony',
      'char-faction': 'Star Guild',
      'char-occu': 'Soldier',
      archetypeAllocations: { attributes: {}, skills: { Melee: 4 }, traits: [], features: [] },
      speciesAllocations: { attributes: {}, skills: { Melee: 1 }, traits: [], features: [] },
      originAllocations: { skills: { Melee: 2 }, traits: [], features: [] },
      factionAllocations: { skills: { Melee: 1 }, traits: [], features: [] },
      occuAllocations: { skills: { Melee: 2 }, traits: [], features: [] },
      traits: [],
      features: [],
      skills: []
    }, ALL_CANONICAL_SKILLS);

    let char = updateManualSkillRank(seed, 'combat-melee', 11, ALL_CANONICAL_SKILLS);
    assert.equal(char['skill-combat-melee-rank'], 11);
    assert.deepStrictEqual(char.skillSources['combat-melee'], {
      archetype: 4,
      species: 1,
      origin: 2,
      faction: 1,
      occupation: 2,
      manual: 1
    });

    // Clear Occupation (-2) -> 9
    char = applyOccupationTransition(char, '', { skills: ALL_CANONICAL_SKILLS });
    assert.equal(char['skill-combat-melee-rank'], 9);
    assert.equal(char.skillSources['combat-melee'].occupation, undefined);
    assert.equal(char.skillSources['combat-melee'].manual, 1);

    // Clear Faction (-1) -> 8
    char = applyFactionTransition(char, '', { skills: ALL_CANONICAL_SKILLS });
    assert.equal(char['skill-combat-melee-rank'], 8);
    assert.equal(char.skillSources['combat-melee'].faction, undefined);

    // Clear Origin (-2) -> 6
    char = applyOriginTransition(char, '', { skills: ALL_CANONICAL_SKILLS });
    assert.equal(char['skill-combat-melee-rank'], 6);

    // Clear Species (-1) -> 5
    char = applySpeciesTransition(char, '', { skills: ALL_CANONICAL_SKILLS });
    assert.equal(char['skill-combat-melee-rank'], 5);

    // Clear Archetype (-4) -> only manual 1 remains
    char = applyArchetypeTransition(char, '', { skills: ALL_CANONICAL_SKILLS });
    assert.equal(char['skill-combat-melee-rank'], 1);
    assert.deepStrictEqual(char.skillSources['combat-melee'], { manual: 1 });

    // Remove manual rank -> skill disappears completely from rank, array, and ledger
    char = updateManualSkillRank(char, 'combat-melee', 0, ALL_CANONICAL_SKILLS);
    assert.equal(char['skill-combat-melee-rank'], undefined);
    assert.equal(char.skillSources['combat-melee'], undefined);
    assert.equal(char.skills.some(s => s.id === 'combat-melee'), false);
  });

  it('synthesizeCharacterWithBastion records Archetype skills in archetypeAllocations + skillSources and cleans them on switch', () => {
    const res = synthesizeCharacterWithBastion({
      prompt: 'Armored frontier vanguard soldier',
      preferredArchetype: 'The Armorer',
      preferredSpecies: 'Human',
      preferredFaction: 'Vanguard Defense Coalition',
      preferredOrigin: 'Forge-World',
      preferredOccupation: 'Soldier'
    });

    assert.equal(res.success, true);
    const char = res.character;
    assert.ok(Object.keys(char.archetypeAllocations?.skills || {}).length > 0, 'BASTION must populate archetypeAllocations.skills');
    assert.ok(Object.keys(char.skillSources || {}).length > 0, 'BASTION must populate skillSources ledger');

    const archSkillNames = Object.keys(char.archetypeAllocations.skills);
    const armorerOnlySkillName = archSkillNames.find(name => {
      const info = resolveCanonicalOrCortexSkill(name, ALL_CANONICAL_SKILLS);
      const src = info?.id ? char.skillSources?.[info.id] : null;
      return src && src.archetype > 0 && Object.keys(src).length === 1;
    });

    const cleared = applyArchetypeTransition(char, '', { skills: ALL_CANONICAL_SKILLS });
    assert.deepStrictEqual(cleared.archetypeAllocations.skills, {});
    if (armorerOnlySkillName) {
      const info = resolveCanonicalOrCortexSkill(armorerOnlySkillName, ALL_CANONICAL_SKILLS);
      assert.equal(cleared[`skill-${info.id}-rank`], undefined, 'Archetype-only skill must drop to undefined on clear');
    }
  });
});
