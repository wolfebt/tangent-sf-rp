/**
 * @file skillSanitizationAndTab.test.jsx
 * @description Vitest verification suite for sanitizeCharacterSkills and SkillsTab Omnicortex deduplication.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  folioState: {
    characterData: {},
    updateField: vi.fn(),
    handleDeleteSkill: vi.fn(),
    handleUpdateSpecialization: vi.fn(),
    handleDeleteSpecialization: vi.fn(),
    isInActiveGame: false,
    isGMConfirmed: false,
    isLocked: false,
    isPlayerOverride: false,
    getSkillBreakdown: null,
    computedModifiers: { activeSkillModifiers: [], activeEquipmentModifiers: [], activeTraitModifiers: [] },
    getAttrTotal: vi.fn(() => 0)
  },
  dbmState: {
    dbData: {
      skills: [
        { id: 'skill_acrobatics', name: 'Acrobatics', group: 'physical', baseAttr: 'attr-agility' },
        {
          id: 'mental-astrogation-x',
          v6_id: 'skill_astrogation_x',
          name: 'Astrogation (Deep Void)',
          group: 'mental',
          subcategory: 'Knowledges',
          baseAttr: 'attr-intellect'
        }
      ]
    }
  }
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => hoisted.folioState
}));

vi.mock('../../../context/folio/FolioIdentityContext', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useFolioIdentity: () => hoisted.folioState
  };
});

vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => hoisted.folioState
}));

vi.mock('../../../context/folio/FolioVitalsContext', () => ({
  useFolioVitals: () => hoisted.folioState
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => hoisted.dbmState,
  useDBMCatalog: () => hoisted.dbmState,
  useDBMSync: () => hoisted.dbmState
}));

vi.mock('../../../context/DiceContext', () => ({
  useDice: () => ({ openDiceRoller: vi.fn() })
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ isAdmin: false })
}));

import { sanitizeCharacterSkills } from '../../../context/folio/FolioIdentityContext.jsx';
import SkillsTab from '../tabs/SkillsTab.jsx';
import { expandSkillGroupPatterns } from '../shared/IdentityPoolPulldown.jsx';
import { ALL_CANONICAL_SKILLS, resolveCanonicalOrCortexSkill } from '../../../data/skillsData.js';
import { DEFAULT_SPECIES } from '../../../data/speciesData.js';
import { DEFAULT_ORIGINS } from '../../../data/originsData.js';
import { DEFAULT_FACTIONS } from '../../../data/factionsData.js';
import { DEFAULT_OCCUPATIONS } from '../../../data/occupationsData.js';
import { DEFAULT_ARCHETYPES } from '../../../data/archetypesData.js';

describe('Persona Folio Skill Sanitization & SkillsTab Cortex Deduplication', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.folioState.characterData = {};
  });

  afterEach(() => {
    cleanup();
  });

  it('sanitizeCharacterSkills heals skill_*, knowledge-*, vocation-*, alias, wrong-group, and name-duplicate keys while keeping genuine custom skills', () => {
    const dbSkills = [
      { id: 'skill_acrobatics', name: 'Acrobatics', group: 'physical', baseAttr: 'attr-agility' },
      { id: 'mental-astrogation-x', v6_id: 'skill_astrogation_x', name: 'Astrogation (Deep Void)', group: 'mental', subcategory: 'Knowledges', baseAttr: 'attr-intellect' }
    ];

    const dirty = {
      'char-name': 'Vesper Vance',
      'skill-skill_acrobatics-rank': 4,
      'skill-skill_acrobatics-name': 'Acrobatics',
      'skill-knowledge-history-rank': 3,
      'skill-knowledge-history-name': 'Knowledge (History)',
      'skill-vocation-armorer-rank': 5,
      'skill-vocation-armorer-name': 'Vocation (Armorer)',
      'skill-endurance-rank': 2,
      'skill-mental-acrobatics-rank': 6,
      'skill-physical-custom-dup-rank': 4,
      'skill-physical-custom-dup-name': 'Acrobatics',
      'skill-skill_astrogation_x-rank': 3,
      'skill-vocation-rank': 4,
      'skill-mental-quantum-origami-rank': 5,
      'skill-mental-quantum-origami-name': 'Quantum Origami',
      specializations: [
        { id: 'spec_1', name: 'Zero-G Flip', baseSkillId: 'skill_acrobatics', rank: 2 }
      ]
    };

    const healed = sanitizeCharacterSkills(dirty, dbSkills);

    // Consolidated into canonical group-slug keys
    expect(healed['skill-physical-acrobatics-rank']).toBe(6);
    expect(healed['skill-mental-history-rank']).toBe(3);
    expect(healed['skill-mental-armorer-rank']).toBe(5);
    expect(healed['skill-physical-athletics-rank']).toBe(2);
    expect(healed['skill-mental-astrogation-x-rank']).toBe(3);

    // Duplicate & phantom keys stripped
    expect(healed['skill-skill_acrobatics-rank']).toBeUndefined();
    expect(healed['skill-knowledge-history-rank']).toBeUndefined();
    expect(healed['skill-vocation-armorer-rank']).toBeUndefined();
    expect(healed['skill-endurance-rank']).toBeUndefined();
    expect(healed['skill-mental-acrobatics-rank']).toBeUndefined();
    expect(healed['skill-physical-custom-dup-rank']).toBeUndefined();
    expect(healed['skill-skill_astrogation_x-rank']).toBeUndefined();
    expect(healed['skill-vocation-rank']).toBeUndefined();

    // Specialization re-pointed to canonical ID
    expect(healed.specializations[0].baseSkillId).toBe('physical-acrobatics');

    // Genuine custom skill preserved
    expect(healed['skill-mental-quantum-origami-rank']).toBe(5);
    expect(healed['skill-mental-quantum-origami-name']).toBe('Quantum Origami');
  });

  it('SkillsTab recognizes dbData.skills entries and does not render Cortex duplicates in Custom Skills sections', () => {
    hoisted.folioState.characterData = {
      'char-name': 'Kaelen Voss',
      // Polluted keys that shouldn't appear as custom skills
      'skill-skill_acrobatics-rank': 4,
      'skill-skill_acrobatics-name': 'Acrobatics',
      'skill-knowledge-history-rank': 3,
      'skill-physical-custom-acro-dup-rank': 2,
      'skill-physical-custom-acro-dup-name': 'Acrobatics',
      // Extra Cortex skill stored via Firestore v6_id
      'skill-skill_astrogation_x-rank': 3,
      // Genuine custom skill
      'skill-mental-quantum-origami-rank': 5,
      'skill-mental-quantum-origami-name': 'Quantum Origami',
      'skill-mental-quantum-origami-subcategory': 'Custom Crafts'
    };

    render(<SkillsTab />);

    // Expand all categories to inspect rendered skill rows
    fireEvent.click(screen.getByText('Expand All'));

    // Acrobatics should appear cleanly once in Physical Skills, with NO "Custom Physical Skills" section created
    expect(screen.queryByText('Custom Physical Skills')).not.toBeInTheDocument();

    // Extra Cortex skill "Astrogation (Deep Void)" should appear under Mental -> Knowledges
    expect(screen.getAllByText('Astrogation (Deep Void)').length).toBeGreaterThanOrEqual(1);

    // Genuine custom skill should still render under Custom Mental Skills (or its subcategory)
    expect(screen.getAllByText('Quantum Origami').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Custom Mental Skills')).toBeInTheDocument();
  });

  it('expandSkillGroupPatterns never fabricates Custom entries across all 5 canonical default pillar catalogs', () => {
    const canonIds = new Set(ALL_CANONICAL_SKILLS.map(s => s.id));
    const catalogs = [
      { label: 'Species', list: DEFAULT_SPECIES, fields: ['recommended_skills', 'skills', 'skill_packages', 'skill_package'] },
      { label: 'Origins', list: DEFAULT_ORIGINS, fields: ['society_skills', 'recommended_skills', 'skills'] },
      { label: 'Factions', list: DEFAULT_FACTIONS, fields: ['recommended_skills', 'skills'] },
      { label: 'Occupations', list: DEFAULT_OCCUPATIONS, fields: ['professional_skills', 'recommended_skills', 'skills'] },
      { label: 'Archetypes', list: DEFAULT_ARCHETYPES, fields: ['essential_skills', 'recommended_skills'] }
    ];

    catalogs.forEach(({ label, list, fields }) => {
      list.forEach((pillar) => {
        const specs = fields.flatMap(f => (Array.isArray(pillar[f]) ? pillar[f] : []));
        if (specs.length === 0) return;
        const { items } = expandSkillGroupPatterns(specs, ALL_CANONICAL_SKILLS);
        items.forEach((item) => {
          expect(item.sourceTag).not.toBe('Custom');
          const canon = resolveCanonicalOrCortexSkill(item.id || item.name, ALL_CANONICAL_SKILLS);
          expect(canon, `${label} "${pillar.name}" produced unmapped skill "${item.name || item.id}"`).not.toBeNull();
          expect(canonIds.has(canon.id)).toBe(true);
        });
      });
    });
  });

  it('SkillsTab renders Archetype granted skills pane and skillSources breakdown for active skills', () => {
    hoisted.folioState.characterData = {
      'char-name': 'Soren Kael',
      'char-archetype': 'The Armorer',
      'skill-mental-armorer-rank': 8,
      archetypeAllocations: { attributes: {}, skills: { Armorer: 6 }, traits: [], features: [] },
      occuAllocations: { skills: { Armorer: 2 }, traits: [], features: [] },
      skillSources: {
        'mental-armorer': { archetype: 6, occupation: 2 }
      }
    };

    render(<SkillsTab />);

    // Granted Skills card shows Archetype pool count & card
    expect(screen.getByText(/Granted Skills/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Expand All'));
    const armorerRankInputs = screen.getAllByDisplayValue('8');
    expect(armorerRankInputs.some(el => String(el.getAttribute('title') || '').includes('Sources: Archetype +6, Occupation +2'))).toBe(true);
  });
});
