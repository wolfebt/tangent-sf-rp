/**
 * @file pullFromMcmQuickAssemble.test.jsx
 * @description Regression tests for PullFromMcmModal Quick-Assemble workflow:
 *   1. Deduplicated Competency Roles (zero duplicate PascalCase alias options).
 *   2. All 5-Pillar Identity fields render as Cortex asset <select> controls (never open text inputs)
 *      and exclude deprecated_v5 records.
 *   3. Selecting live Cortex Species/Archetype/Occupation/Origin/Faction (including Synthetics)
 *      updates preview and passes canonical Cortex names + isSynthetic into importMcmCharacterToFolio.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  importMcmCharacterToFolioMock: vi.fn(async (entry) => ({
    id: 'folio_pulled_1',
    'character-doc-id': 'folio_pulled_1',
    'char-name': entry?.name || 'Pulled Persona'
  })),
  saveEntryMock: vi.fn(async () => true),
  dbmState: {
    dbData: null
  }
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({
    dbData: hoisted.dbmState.dbData,
    saveEntry: hoisted.saveEntryMock
  }),
  useDBMCatalog: () => ({
    dbData: hoisted.dbmState.dbData
  }),
  useDBMSync: () => ({
    saveEntry: hoisted.saveEntryMock
  })
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({
    importMcmCharacterToFolio: hoisted.importMcmCharacterToFolioMock,
    exportCurrentCharacterToMcm: vi.fn(),
    characterData: {}
  })
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({
    importMcmCharacterToFolio: hoisted.importMcmCharacterToFolioMock,
    exportCurrentCharacterToMcm: vi.fn(),
    characterData: {}
  })
}));

vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => ({ story: { elementsCatalog: [] } })
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    getMuted: () => true
  }
}));

import PullFromMcmModal from '../modals/PullFromMcmModal.jsx';
import { DEFAULT_SPECIES } from '../../../data/speciesData.js';
import { DEFAULT_ARCHETYPES } from '../../../data/archetypesData.js';
import { DEFAULT_OCCUPATIONS } from '../../../data/occupationsData.js';
import { DEFAULT_ORIGINS } from '../../../data/originsData.js';
import { DEFAULT_FACTIONS } from '../../../data/factionsData.js';
import { COMPETENCY_ROLES } from '../../../constants/index.js';

describe('PullFromMcmModal Quick-Assemble Role Dedup & 5-Pillar Cortex Selectors', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.dbmState.dbData = null;
  });

  afterEach(() => {
    cleanup();
  });

  it('1. renders Competency Role selector without alias duplicates', () => {
    render(<PullFromMcmModal isOpen={true} onClose={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /Quick-Assemble New MCM Persona/i }));

    const roleSelect = screen.getByLabelText('Competency Role');
    const optionTexts = within(roleSelect)
      .getAllByRole('option')
      .map((opt) => opt.textContent?.trim());

    const canonicalCount = Object.entries(COMPETENCY_ROLES).filter(([k, r]) => r && r.id === k).length;
    expect(optionTexts.length).toBe(canonicalCount);
    expect(new Set(optionTexts).size).toBe(optionTexts.length);

    expect(optionTexts.filter((t) => t?.includes('Socialite / Envoy / Broker'))).toHaveLength(1);
    expect(optionTexts.filter((t) => t?.includes('The Spy'))).toHaveLength(1);
    expect(optionTexts.filter((t) => t?.includes('The Healer'))).toHaveLength(1);
    expect(optionTexts.filter((t) => t?.includes('Biochemist / Combat Medic'))).toHaveLength(1);
  });

  it('2. renders all 5-Pillar Identity controls as live Cortex <select> dropdowns excluding deprecated_v5 entries', () => {
    const liveSpecies = [
      ...DEFAULT_SPECIES,
      { id: 'species-custom-v6', name: 'Solaris Construct (Custom)', parent_species: 'Synthetics (Artificial Lifeforms)' },
      { id: 'species-old-v5', name: 'Obsolete Legacy Species', status: 'deprecated_v5' }
    ];
    const liveFactions = [
      ...DEFAULT_FACTIONS,
      { id: 'faction-v6-custom', name: 'Helios Orbital Directorate', faction_classification: 'Custom Factions' }
    ];

    hoisted.dbmState.dbData = {
      modular_characters: [],
      species: liveSpecies,
      archetypes: DEFAULT_ARCHETYPES,
      occupations: DEFAULT_OCCUPATIONS,
      origins: DEFAULT_ORIGINS,
      factions: liveFactions
    };

    render(<PullFromMcmModal isOpen={true} onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /Quick-Assemble New MCM Persona/i }));

    const speciesSelect = screen.getByLabelText('Species');
    const archetypeSelect = screen.getByLabelText('Archetype');
    const occupationSelect = screen.getByLabelText('Occupation');
    const originSelect = screen.getByLabelText('Origin');
    const factionSelect = screen.getByLabelText('Faction');

    [speciesSelect, archetypeSelect, occupationSelect, originSelect, factionSelect].forEach((el) => {
      expect(el.tagName).toBe('SELECT');
    });

    const speciesOptions = within(speciesSelect).getAllByRole('option').map((o) => o.textContent);
    expect(speciesOptions).toContain('Solaris Construct (Custom)');
    expect(speciesOptions).not.toContain('Obsolete Legacy Species');

    const factionOptions = within(factionSelect).getAllByRole('option').map((o) => o.textContent);
    expect(factionOptions).toContain('Helios Orbital Directorate');
  });

  it('3. selecting Synthetic Cortex Species and Faction computes Structure Points and passes canonical Cortex pillars on pull', async () => {
    const onPulledCharacter = vi.fn();
    const firstArchetype = DEFAULT_ARCHETYPES[0]?.name || 'The Armorer';

    hoisted.dbmState.dbData = {
      modular_characters: [],
      species: DEFAULT_SPECIES,
      archetypes: DEFAULT_ARCHETYPES,
      occupations: DEFAULT_OCCUPATIONS,
      origins: DEFAULT_ORIGINS,
      factions: DEFAULT_FACTIONS
    };

    render(<PullFromMcmModal isOpen={true} onClose={vi.fn()} onPulledCharacter={onPulledCharacter} />);
    fireEvent.click(screen.getByRole('button', { name: /Quick-Assemble New MCM Persona/i }));

    fireEvent.change(screen.getByLabelText('Species'), { target: { value: 'Android' } });
    fireEvent.change(screen.getByLabelText('Archetype'), { target: { value: firstArchetype } });
    fireEvent.change(screen.getByLabelText('Occupation'), { target: { value: 'Agent' } });
    fireEvent.change(screen.getByLabelText('Origin'), { target: { value: 'Colony' } });
    fireEvent.change(screen.getByLabelText('Faction'), { target: { value: 'Coalition of Independent Worlds' } });
    fireEvent.change(screen.getByLabelText('Competency Role'), { target: { value: 'spy' } });

    fireEvent.click(screen.getByRole('button', { name: /Pull & Expand in Folio/i }));

    await waitFor(() => expect(hoisted.importMcmCharacterToFolioMock).toHaveBeenCalledTimes(1));
    const pulledEntry = hoisted.importMcmCharacterToFolioMock.mock.calls[0][0];

    expect(pulledEntry.species).toBe('Android');
    expect(pulledEntry.isSynthetic).toBe(true);
    expect(pulledEntry.structurePoints).toBeGreaterThan(0);
    expect(pulledEntry.archetype).toBe(firstArchetype);
    expect(pulledEntry.occupation).toBe('Agent');
    expect(pulledEntry.origin).toBe('Colony');
    expect(pulledEntry.faction).toBe('Coalition of Independent Worlds');
    expect(pulledEntry.competencyRole).toBe('spy');
  });
});
