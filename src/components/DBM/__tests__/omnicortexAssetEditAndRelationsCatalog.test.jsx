/**
 * @file omnicortexAssetEditAndRelationsCatalog.test.jsx
 * @description Regression tests verifying:
 * 1. AssetStudio edits and preserves sub-categories (e.g., Gear Category) and field changes on Commit.
 * 2. AssetStudio supports reassigning/moving an asset across OmniCortex collections via moveEntry.
 * 3. AssetStudio populates source-backed <select> dropdowns (e.g., availability, augmentation type).
 * 4. UnifiedRelationalSelectorModal uses Cortex dbData.factions without raw Firestore duplicates.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  dbmState: {
    dbData: {},
    saveEntry: vi.fn(async () => true),
    moveEntry: vi.fn(async () => true),
    deleteEntry: vi.fn(async () => true)
  },
  getDocsMock: vi.fn(async () => ({ empty: true, docs: [] }))
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => hoisted.dbmState,
  useDBMCatalog: () => hoisted.dbmState,
  useDBMSync: () => hoisted.dbmState
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ currentUser: { uid: 'test-admin' }, isAdmin: true, isGM: true, userRole: 'Architect' })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({})
}));

vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => ({})
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn(),
  useToast: () => ({ toast: vi.fn() })
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playErrorSound: vi.fn(),
    playCriticalChime: vi.fn()
  }
}));

vi.mock('../../../firebase', () => ({
  db: {},
  auth: { currentUser: { uid: 'test-admin' } }
}));

vi.mock('firebase/firestore', () => ({
  collection: vi.fn((_, name) => ({ path: name })),
  getDocs: (...args) => hoisted.getDocsMock(...args),
  setDoc: vi.fn(async () => {}),
  deleteDoc: vi.fn(async () => {}),
  doc: vi.fn((_, col, id) => ({ path: `${col}/${id}` })),
  onSnapshot: vi.fn(() => () => {})
}));

vi.mock('../../../pages/Codex/CodexAiSynthesizerModal', () => ({
  CodexAiSynthesizerModal: () => null
}));

vi.mock('../../../pages/Codex/CodexIngestionModal', () => ({
  CodexIngestionModal: () => null
}));

import { AssetStudio } from '../../Codex/AssetStudio';
import { UnifiedRelationalSelectorModal } from '../UnifiedRelationalSelectorModal';
import { getMatrixById } from '../../../pages/Codex/codexConfig';
import { categoryConfig } from '../categoryConfig';

describe('OmniCortex AssetStudio Editing & Species Relations Factions Catalog', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    try {
      localStorage.clear();
    } catch {}
    vi.stubGlobal('requestAnimationFrame', (cb) => {
      cb(0);
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    vi.stubGlobal('ResizeObserver', class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
    hoisted.dbmState.saveEntry = vi.fn(async () => true);
    hoisted.dbmState.moveEntry = vi.fn(async () => true);
    hoisted.getDocsMock.mockResolvedValue({ empty: true, docs: [] });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('allows changing an existing Gear asset category & description and commits preserved property fields', async () => {
    const saveEntrySpy = vi.fn(async () => true);
    const gearItem = {
      id: 'gear-scanner-1',
      name: 'Multispectral Field Scanner',
      category: 'Electronics',
      size: 'Small',
      tech_level: 3,
      meta_level: 0,
      craft_dc: 16,
      costs: { credits: 800, bp: 0 },
      availability: 'Common',
      description: 'Original scanner description.'
    };
    const dbData = {
      gear: [gearItem],
      gear_category: [
        { id: 'gc_elec', name: 'Electronics' },
        { id: 'gc_tac', name: 'Tactical Utility' }
      ],
      availability: [
        { id: 'avail_common', name: 'Common' },
        { id: 'avail_rare', name: 'Rare' }
      ],
      factions: [
        { id: 'faction-syndicate', name: 'The Syndicate' }
      ]
    };

    render(
      <AssetStudio
        isOpen={true}
        isModal={false}
        currentKey="gear"
        currentConfig={categoryConfig.gear}
        matrix={getMatrixById('equipment')}
        initialData={gearItem}
        selectedItem={gearItem}
        dbData={dbData}
        saveEntry={saveEntrySpy}
        isAdmin={true}
      />
    );

    const categorySelect = screen.getByRole('combobox', { name: 'Gear Category' });
    expect(categorySelect).toHaveValue('Electronics');
    fireEvent.change(categorySelect, { target: { value: 'Tactical Utility' } });
    expect(categorySelect).toHaveValue('Tactical Utility');

    const availabilitySelect = screen.getByRole('combobox', { name: 'Market Availability' });
    expect(Array.from(availabilitySelect.options).map(o => o.value)).toContain('Rare');
    fireEvent.change(availabilitySelect, { target: { value: 'Rare' } });

    const descInput = screen.getByDisplayValue('Original scanner description.');
    fireEvent.change(descInput, { target: { value: 'Updated tactical scanner profile.' } });

    fireEvent.click(screen.getByRole('button', { name: /Commit to Omnicortex/i }));

    await waitFor(() => {
      expect(saveEntrySpy).toHaveBeenCalledTimes(1);
    });

    const [savedPayload, targetCol] = saveEntrySpy.mock.calls[0];
    expect(targetCol).toBe('gear');
    expect(savedPayload.category).toBe('Tactical Utility');
    expect(savedPayload.availability).toBe('Rare');
    expect(savedPayload.description).toBe('Updated tactical scanner profile.');
    expect(savedPayload.craft_dc).toBe(16);
    expect(savedPayload.costs.credits).toBe(800);
    expect(savedPayload.userModified).toBe(true);
  });

  it('allows moving an existing asset to a different OmniCortex collection via moveEntry without losing edits', async () => {
    const moveEntrySpy = vi.fn(async () => true);
    const onCategoryMovedSpy = vi.fn();
    const gearItem = {
      id: 'gear-relic-compass',
      name: 'Precursor Astrolabe',
      category: 'Electronics',
      tech_level: 4,
      meta_level: 2,
      craft_dc: 20,
      costs: { credits: 2560, bp: 0 },
      description: 'Ancient star-navigation artifact.'
    };

    render(
      <AssetStudio
        isOpen={true}
        isModal={false}
        currentKey="gear"
        currentConfig={categoryConfig.gear}
        matrix={getMatrixById('equipment')}
        initialData={gearItem}
        selectedItem={gearItem}
        dbData={{ gear: [gearItem], other: [] }}
        saveEntry={vi.fn(async () => true)}
        moveEntry={moveEntrySpy}
        onCategoryMoved={onCategoryMovedSpy}
        isAdmin={true}
      />
    );

    const collectionSelect = screen.getByLabelText('Omnicortex Category / Collection');
    expect(collectionSelect).toHaveValue('gear');
    fireEvent.change(collectionSelect, { target: { value: 'other' } });
    expect(collectionSelect).toHaveValue('other');

    // Existing edits and name must stay intact after changing collection
    expect(screen.getByDisplayValue('Precursor Astrolabe')).toBeInTheDocument();
    const descInput = screen.getByDisplayValue('Ancient star-navigation artifact.');
    fireEvent.change(descInput, { target: { value: 'Reclassified as a rare relic.' } });

    fireEvent.click(screen.getByRole('button', { name: /Commit to Omnicortex/i }));

    await waitFor(() => {
      expect(moveEntrySpy).toHaveBeenCalledTimes(1);
    });

    const [movedPayload, fromCol, toCol] = moveEntrySpy.mock.calls[0];
    expect(fromCol).toBe('gear');
    expect(toCol).toBe('other');
    expect(movedPayload.collection).toBe('other');
    expect(movedPayload.description).toBe('Reclassified as a rare relic.');
    expect(movedPayload.userModified).toBe(true);
    expect(onCategoryMovedSpy).toHaveBeenCalledWith('other', movedPayload);
  });

  it('UnifiedRelationalSelectorModal uses Cortex dbData.factions directly and deduplicates v5/v6/name duplicates', async () => {
    // Simulate Firestore returning noisy legacy + deprecated_v5 + v6 duplicates
    hoisted.getDocsMock.mockResolvedValueOnce({
      empty: false,
      docs: [
        {
          id: 'faction-auluran-clans',
          data: () => ({ name: 'Auluran Clans', status: 'deprecated_v5' })
        },
        {
          id: 'faction-stale-extra',
          data: () => ({ name: 'Duplicate Cloud Ghost' })
        }
      ]
    });

    const cortexFactions = [
      {
        id: 'faction-auluran-clans',
        v6_id: 'faction_1_04_auluranclans',
        name: 'Auluran Clans',
        faction_type: 'Major Polity',
        description: 'Legacy seed entry.'
      },
      {
        id: 'faction_1_04_auluranclans',
        v5_id: 'faction-auluran-clans',
        name: 'The Auluran Clans / The Auluran Collective',
        faction_type: 'Major Polity',
        description: 'Canonical v6 Cortex entry.',
        _compendium: { source: 'official_compendium', ssot_version: '6.309' }
      },
      {
        id: 'faction_1_04_coalition',
        name: 'Coalition of Independent Worlds',
        faction_type: 'Major Polity',
        description: 'Frontier coalition.'
      },
      {
        id: 'faction_1_04_coalition_dup',
        name: 'Coalition of Independent Worlds',
        faction_type: 'Major Polity',
        description: 'Accidental name duplicate.'
      }
    ];

    localStorage.setItem('tangent_catalog_view_mode', 'cards');
    render(
      <UnifiedRelationalSelectorModal
        isOpen={true}
        onClose={vi.fn()}
        sourceCollection="factions"
        fieldKey="recommended_factions"
        fieldLabel="Recommended Factions"
        dbData={{ factions: cortexFactions }}
        onSelect={vi.fn()}
      />
    );

    // Must NOT have overwritten Cortex catalog with Firestore ghost doc
    expect(hoisted.getDocsMock).not.toHaveBeenCalled();
    expect(screen.queryByText('Duplicate Cloud Ghost')).toBeNull();

    // v5 + v6 Auluran pair must collapse to the single canonical v6 Cortex entry
    expect(screen.getByText('The Auluran Clans / The Auluran Collective')).toBeInTheDocument();
    expect(screen.queryByText('Auluran Clans')).toBeNull();

    // Exact name duplicate must appear only once
    expect(screen.getAllByText('Coalition of Independent Worlds')).toHaveLength(1);
    expect(screen.getByText(/\(2 records available\)/i)).toBeInTheDocument();
  });
});
