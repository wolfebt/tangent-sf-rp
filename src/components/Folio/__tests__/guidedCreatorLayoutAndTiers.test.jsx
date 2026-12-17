/**
 * @file guidedCreatorLayoutAndTiers.test.jsx
 * @description Vitest suite for Persona Guided Creator sortable pillar lists, occupation deduplication,
 * combined ML/TL tier parity + baseline downgrade controls, and Step 7/8 multi-select modals.
 */

import React, { useState } from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  applyGuidedCharacterMock: vi.fn(async () => true)
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({
    applyGuidedCharacter: hoisted.applyGuidedCharacterMock
  })
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    currentUser: null,
    userHandle: 'tester',
    loginWithGoogle: vi.fn()
  })
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));

vi.mock('../../../firebase', () => ({
  db: {}
}));

vi.mock('firebase/firestore', () => ({
  collection: vi.fn(() => ({})),
  getDocs: vi.fn(async () => ({ empty: true, forEach: () => {} }))
}));

import GuidedCreatorModal, { mergeAndDeduplicateCatalog } from '../modals/GuidedCreatorModal.jsx';
import { SortablePillarList, formatNonBaselineTierTags } from '../shared/SortablePillarList.jsx';
import {
  TraitMultiselectPulldown,
  FeatureMultiselectPulldown,
  SkillPoolRankPulldown
} from '../shared/IdentityPoolPulldown.jsx';
import { resolveIdentityPillarsSettingLevels } from '../../../engines/tangentIdentityEngine.js';

describe('Persona Guided Creator Rework: Sortable Lists, Dedup, ML/TL Tiers & Multi-Select Modals', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('mergeAndDeduplicateCatalog eliminates duplicate Occupation entries across differing cloud doc IDs and sorts A-Z', () => {
    const defaults = [
      { id: 'occ-soldier', name: 'Soldier', professional_skills: ['Melee', 'Ballistic'], traits: ['Grit'] },
      { id: 'occ-engineer', name: 'Engineer', professional_skills: ['Mechanic', 'Technology'], traits: ['Tinker'] }
    ];
    const cloudDuplicates = [
      { id: 'cloud_soldier_v1', name: 'Soldier', description: 'Cloud Soldier description', tech_level: 4 },
      { id: 'cloud_soldier_v2', name: '  soldier  ', meta_level: 2 },
      { id: 'cloud_medic', name: 'Combat Medic', professional_skills: ['Medicine'], traits: ['Triage'] }
    ];

    const merged = mergeAndDeduplicateCatalog(defaults, cloudDuplicates);

    expect(merged.map(o => o.name)).toEqual(['Combat Medic', 'Engineer', 'Soldier']);
    const soldier = merged.find(o => o.name === 'Soldier');
    expect(soldier.description).toBe('Cloud Soldier description');
    expect(soldier.professional_skills).toEqual(['Melee', 'Ballistic']);
    expect(soldier.tech_level).toBe(4);
    expect(soldier.meta_level).toBe(2);
  });

  it('formatNonBaselineTierTags emits TL/ML badges only when differing from baseline 3 and SortablePillarList sorts cleanly', () => {
    expect(formatNonBaselineTierTags({ name: 'Standard', tech_level: 3, meta_level: 3 }).tags).toEqual([]);
    expect(formatNonBaselineTierTags({ name: 'Custom', tech_level: 4, meta_level: 2 }).tags).toEqual([
      { axis: 'TL', value: 4, isUpgrade: true },
      { axis: 'ML', value: 2, isUpgrade: false }
    ]);

    const onSelectRow = vi.fn();
    const rows = [
      { id: 'sp-b', name: 'Zedrian', cp_cost: 15, tech_level: 4, meta_level: 3 },
      { id: 'sp-a', name: 'Alterian', cp_cost: 5, tech_level: 3, meta_level: 4 },
      { id: 'sp-c', name: 'Human', cp_cost: 0, tech_level: 3, meta_level: 3 }
    ];

    render(
      <SortablePillarList
        caption="Test Species Table"
        items={rows}
        getRowKey={(r) => r.id}
        isRowSelected={(r) => r.id === 'sp-a'}
        onSelectRow={onSelectRow}
        columns={[
          { key: 'name', label: 'Species', sortValue: (r) => r.name, render: (r) => r.name },
          { key: 'cp_cost', label: 'Cost', type: 'number', sortValue: (r) => r.cp_cost, render: (r) => `${r.cp_cost} CP` },
          {
            key: 'tier',
            label: 'Tier',
            sortable: false,
            render: (r) => {
              const { tags } = formatNonBaselineTierTags(r);
              return tags.map(t => <span key={t.axis}>{t.axis}{t.value}</span>);
            }
          }
        ]}
      />
    );

    const tbody = screen.getByRole('table').querySelector('tbody');
    const getRowOrder = () => Array.from(tbody.querySelectorAll('tr')).map(tr => tr.textContent);

    // Default ascending by Name: Alterian, Human, Zedrian
    expect(getRowOrder()[0]).toContain('Alterian');
    expect(getRowOrder()[1]).toContain('Human');
    expect(getRowOrder()[2]).toContain('Zedrian');

    // Only non-3 axes render tags: TL4 on Zedrian, ML4 on Alterian, none on Human (never TL3/ML3)
    expect(screen.getByText('TL4')).toBeInTheDocument();
    expect(screen.getByText('ML4')).toBeInTheDocument();
    expect(screen.queryByText('TL3')).not.toBeInTheDocument();
    expect(screen.queryByText('ML3')).not.toBeInTheDocument();

    // Sort by Cost ascending -> Human (0), Alterian (5), Zedrian (15); click again -> descending
    const costBtn = screen.getByRole('button', { name: 'Cost' });
    fireEvent.click(costBtn);
    expect(getRowOrder()[0]).toContain('Human');
    expect(getRowOrder()[2]).toContain('Zedrian');

    fireEvent.click(costBtn);
    expect(getRowOrder()[0]).toContain('Zedrian');
    expect(getRowOrder()[2]).toContain('Human');

    fireEvent.click(screen.getByRole('button', { name: /Alterian/i }));
    expect(onSelectRow).toHaveBeenCalledWith(expect.objectContaining({ id: 'sp-a' }));
  });

  it('resolveIdentityPillarsSettingLevels computes individual highest TL & ML across pillars and GuidedCreator defaults to Highest Combined with Baseline Downgrade / Remain at Par options', async () => {
    // 1. Engine check: Pillar A (TL4, ML2) + Pillar B (TL2, ML4) => Combined TL4 / ML4
    const customDb = {
      species: [{ id: 'sp-1', name: 'Cyborg Kin', tech_level: 4, meta_level: 2 }],
      factions: [{ id: 'fac-1', name: 'Void Order', tech_level: 2, meta_level: 4 }]
    };
    const combined = resolveIdentityPillarsSettingLevels(
      { 'char-species': 'Cyborg Kin', 'char-faction': 'Void Order' },
      customDb
    );
    expect(combined.baseTechLevel).toBe(4);
    expect(combined.baseMetaLevel).toBe(4);

    // 2. UI check inside GuidedCreatorModal: Alterian (TL3, ML4) + Auluran Clans (TL4, ML4) or Synthoid / Tech-heavy + Arcane
    render(<GuidedCreatorModal isOpen={true} onClose={vi.fn()} />);

    // Step 2: Select a Species with TL4 / ML1 or TL3 / ML4 -> use Synthoid or Alterian
    fireEvent.click(screen.getByText('Species'));
    const speciesSearch = screen.getByPlaceholderText(/Search by name, TL\/ML/i);
    fireEvent.change(speciesSearch, { target: { value: 'Alterian' } });
    fireEvent.click(screen.getByRole('button', { name: /Alterian/i }));

    // Step 3: Select Faction with TL4 (e.g. Terran Confederation or Auluran Clans)
    fireEvent.click(screen.getByText('Origin & Faction'));
    const factionSearch = screen.getByPlaceholderText(/Search factions/i);
    fireEvent.change(factionSearch, { target: { value: 'Auluran' } });
    fireEvent.click(screen.getByRole('button', { name: /Auluran/i }));

    // Step 6: Setting Tiers — verify default is Highest Combined TL4 / ML4
    fireEvent.click(screen.getByText('Setting Tiers'));
    expect(screen.getByText('TL4 / ML4')).toBeInTheDocument();
    expect(screen.getByText(/Pillar Shifts from Baseline/i)).toBeInTheDocument();

    const downgradeBtn = screen.getByRole('button', { name: /Downgrade to Baseline \(TL3 \/ ML3\)/i });
    const parBtns = screen.getAllByRole('button', { name: /Remain at Par \(TL4 \/ ML4\)/i });
    expect(parBtns.length).toBeGreaterThanOrEqual(1);

    // Downgrade to Baseline (TL3 / ML3 · 0 CP)
    fireEvent.click(downgradeBtn);
    expect(screen.getByText('TL3 / ML3')).toBeInTheDocument();

    // Remain at Par switches back to TL4 / ML4
    fireEvent.click(parBtns[0]);
    expect(screen.getByText('TL4 / ML4')).toBeInTheDocument();

    // Downgrade again and finalize to confirm Baseline TL3 / ML3 is preserved in payload
    fireEvent.click(downgradeBtn);
    fireEvent.click(screen.getByText('Review'));
    expect(screen.getAllByText(/Downgraded to Baseline/i)).toHaveLength(2);
  });

  it('Step 7 Trait/Feature pools and Step 8 Skill pools in modal presentation open native <dialog>, sort items, and support multi-select', () => {
    const TraitHarness = () => {
      const [selected, setSelected] = useState([]);
      return (
        <TraitMultiselectPulldown
          title="Test Trait Pool"
          maxSelectable={2}
          selectedTraits={selected}
          recommendedTraits={['Zebra Trait', 'Alpha Trait', 'Middle Trait']}
          allTraits={[
            { id: 't-z', name: 'Zebra Trait', trait_tier: 'Basic', description: 'Last alphabetically' },
            { id: 't-a', name: 'Alpha Trait', trait_tier: 'Basic', description: 'First alphabetically' },
            { id: 't-m', name: 'Middle Trait', trait_tier: 'Advanced', description: 'Middle alphabetically' }
          ]}
          onToggleTrait={(name) => setSelected(prev => [...prev, name])}
          onRemoveTrait={(name) => setSelected(prev => prev.filter(x => x !== name))}
          presentation="modal"
        />
      );
    };

    render(<TraitHarness />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Select Traits/i }));
    const traitDialog = screen.getByRole('dialog');
    expect(traitDialog).toBeInTheDocument();

    // Check alphabetical sorting inside modal (Alpha -> Middle -> Zebra)
    const dialogText = traitDialog.textContent;
    expect(dialogText.indexOf('Alpha Trait')).toBeLessThan(dialogText.indexOf('Middle Trait'));
    expect(dialogText.indexOf('Middle Trait')).toBeLessThan(dialogText.indexOf('Zebra Trait'));

    // Multi-select two traits without closing until Done
    fireEvent.click(within(traitDialog).getByText('Alpha Trait'));
    fireEvent.click(within(traitDialog).getByText('Zebra Trait'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(within(traitDialog).getByRole('button', { name: 'Done' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Alpha Trait')).toBeInTheDocument();
    expect(screen.getByText('Zebra Trait')).toBeInTheDocument();

    cleanup();

    const FeatureHarness = () => {
      const [selected, setSelected] = useState([]);
      return (
        <FeatureMultiselectPulldown
          title="Test Feature Pool"
          maxSelectable={2}
          selectedFeatures={selected}
          recommendedFeatures={['Omega Feat', 'Beta Feat']}
          allFeatures={[
            { id: 'f-o', name: 'Omega Feat', category: 'General', description: 'O' },
            { id: 'f-b', name: 'Beta Feat', category: 'Combat', description: 'B' }
          ]}
          onToggleFeature={(name) => setSelected(prev => [...prev, name])}
          onRemoveFeature={(name) => setSelected(prev => prev.filter(x => x !== name))}
          presentation="modal"
        />
      );
    };

    render(<FeatureHarness />);
    fireEvent.click(screen.getByRole('button', { name: /Select Features/i }));
    const featDialog = screen.getByRole('dialog');
    expect(featDialog.textContent.indexOf('Beta Feat')).toBeLessThan(featDialog.textContent.indexOf('Omega Feat'));
    fireEvent.click(within(featDialog).getByText('Beta Feat'));
    fireEvent.click(within(featDialog).getByRole('button', { name: 'Done' }));
    expect(screen.getByText('Beta Feat')).toBeInTheDocument();

    cleanup();

    const SkillHarness = () => {
      const [alloc, setAlloc] = useState({});
      return (
        <SkillPoolRankPulldown
          title="Test Skill Pool"
          maxSP={20}
          allocatedSkills={alloc}
          recommendedSkills={['Stealth', 'Alertness', 'Melee']}
          onUpdateRank={(name, newRank) => setAlloc(prev => ({ ...prev, [name]: newRank }))}
          onRemoveSkill={(name) => setAlloc(prev => {
            const copy = { ...prev };
            delete copy[name];
            return copy;
          })}
          presentation="modal"
        />
      );
    };

    render(<SkillHarness />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Allocate Skills/i }));
    const skillDialog = screen.getByRole('dialog');
    expect(skillDialog.textContent.indexOf('Alertness')).toBeLessThan(skillDialog.textContent.indexOf('Melee'));
    expect(skillDialog.textContent.indexOf('Melee')).toBeLessThan(skillDialog.textContent.indexOf('Stealth'));

    fireEvent.click(within(skillDialog).getByRole('button', { name: /Select Alertness/i }));
    fireEvent.click(within(skillDialog).getByRole('button', { name: /Select Stealth/i }));
    fireEvent.click(within(skillDialog).getByRole('button', { name: 'Done' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Alertness')).toBeInTheDocument();
    expect(screen.getByText('Stealth')).toBeInTheDocument();
  });
});
