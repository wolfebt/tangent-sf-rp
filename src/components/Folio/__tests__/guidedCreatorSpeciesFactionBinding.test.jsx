/**
 * @file guidedCreatorSpeciesFactionBinding.test.jsx
 * @description Regression tests ensuring Guided Creator -> Persona Folio resolves Species and
 *   Factions strictly to live Cortex entries (never false "Custom Species" / "Custom Faction"
 *   inputs), emits zero traits/features when Species/Faction are unselected, and never leaks
 *   Adaptive Features or Toxic Resistance onto Synthetics.
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';

const hoisted = vi.hoisted(() => ({
  applyGuidedCharacterMock: vi.fn(async () => true),
  folioState: {
    characterData: {},
    updateField: vi.fn(),
    applyArchetypeChassis: vi.fn(),
    applySpeciesAdjustments: vi.fn(),
    economyBreakdown: null,
    calculateFullSpeciesCost: null,
    allocatePoolSkillRank: vi.fn(),
    togglePoolTrait: vi.fn(),
    removePoolTrait: vi.fn(),
    togglePoolFeature: vi.fn(),
    removePoolFeature: vi.fn(),
    allocatePoolAttribute: vi.fn(),
    isLocked: false,
    isPlayerOverride: false,
    triggerSave: vi.fn(),
    saveCurrentToRoster: vi.fn(),
    setActiveTab: vi.fn()
  },
  dbmState: {
    dbData: null
  }
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({
    ...hoisted.folioState,
    applyGuidedCharacter: hoisted.applyGuidedCharacterMock
  })
}));

vi.mock('../../../context/folio/FolioIdentityContext', () => ({
  useFolioIdentity: () => ({
    ...hoisted.folioState,
    applyGuidedCharacter: hoisted.applyGuidedCharacterMock
  })
}));

vi.mock('../../../context/folio/FolioStatsContext', () => ({
  useFolioStats: () => hoisted.folioState
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => hoisted.dbmState,
  useDBMCatalog: () => hoisted.dbmState,
  useDBMSync: () => hoisted.dbmState
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    currentUser: null,
    userHandle: 'tester',
    loginWithGoogle: vi.fn()
  })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  showConfirm: vi.fn(async () => true),
  useConfirm: () => vi.fn(async () => true)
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

vi.mock('../../../firebase', () => ({
  db: {}
}));

vi.mock('firebase/firestore', () => ({
  collection: vi.fn(() => ({})),
  getDocs: vi.fn(async () => ({ empty: true, forEach: () => {} })),
  onSnapshot: vi.fn(() => () => {})
}));

import GuidedCreatorModal from '../modals/GuidedCreatorModal.jsx';
import IdentityTab from '../tabs/IdentityTab.jsx';
import { DEFAULT_SPECIES } from '../../../data/speciesData.js';
import { DEFAULT_FACTIONS } from '../../../data/factionsData.js';
import { DEFAULT_ORIGINS } from '../../../data/originsData.js';
import { DEFAULT_OCCUPATIONS } from '../../../data/occupationsData.js';
import { DEFAULT_ARCHETYPES } from '../../../data/archetypesData.js';
import { DEFAULT_FEATURES } from '../../../data/featuresData.js';
import { ALL_CANONICAL_TRAITS } from '../../../data/speciesTraitsData.js';
import { findCanonicalCatalogItem } from '../../../engines/tangentIdentityEngine.js';
import { extractPillarFeatureSets, getPillarFeatureRecommendations } from '../../../utils/pillarRecommendations.js';
import { derivePillarTraitsAndFeatures } from '../../../services/bastionCharacterEngine.js';

describe('Guided Creator -> Folio Cortex Species/Faction Binding & Trait Isolation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    hoisted.applyGuidedCharacterMock.mockResolvedValue(true);
    hoisted.folioState.characterData = {};
    hoisted.dbmState.dbData = null;
  });

  afterEach(() => {
    cleanup();
  });

  it('1. Guided Creator -> IdentityTab binds live Cortex Species & Faction without falling into Custom mode', async () => {
    const baseBiomech = DEFAULT_SPECIES.find(s => s.id === 'species-synthetic-biomechanical');
    const baseSyndicate = DEFAULT_FACTIONS.find(f => f.id === 'faction-syndicate');
    expect(baseBiomech).toBeTruthy();
    expect(baseSyndicate).toBeTruthy();

    // Simulate live DBMContext / Firestore Cortex records whose display names use v6/cloud naming variants
    const liveSpecies = DEFAULT_SPECIES.map(s =>
      s.id === 'species-synthetic-biomechanical'
        ? { ...s, name: 'Biomechanical (Bio-Printed Synthetic)' }
        : s
    );
    const liveFactions = DEFAULT_FACTIONS.map(f =>
      f.id === 'faction-syndicate'
        ? { ...f, name: 'The Incorporated Planetary Syndication' }
        : f
    );

    hoisted.dbmState.dbData = {
      species: liveSpecies,
      factions: liveFactions,
      origins: DEFAULT_ORIGINS,
      occupations: DEFAULT_OCCUPATIONS,
      archetypes: DEFAULT_ARCHETYPES,
      features: DEFAULT_FEATURES,
      traits: ALL_CANONICAL_TRAITS,
      trait: ALL_CANONICAL_TRAITS
    };

    render(<GuidedCreatorModal isOpen={true} onClose={vi.fn()} />);

    // Navigate to Step 2 (Species) & select the live Cortex synthetic entry
    fireEvent.click(screen.getByText('Species'));
    const speciesTable = screen.getByRole('table', { name: 'Species & Transhuman Lineages' });
    fireEvent.click(within(speciesTable).getByText('Biomechanical (Bio-Printed Synthetic)'));

    // Navigate to Step 3 (Origin & Faction) & select the live Cortex faction entry
    fireEvent.click(screen.getByText('Origin & Faction'));
    const factionTable = screen.getByRole('table', { name: 'Faction Allegiances' });
    fireEvent.click(within(factionTable).getByText('The Incorporated Planetary Syndication'));

    // Navigate to Step 10 (Review) & finalize
    fireEvent.click(screen.getByText('Review'));
    fireEvent.click(screen.getByRole('button', { name: /Finalize & Deploy to Folio/i }));

    await waitFor(() => expect(hoisted.applyGuidedCharacterMock).toHaveBeenCalledTimes(1));
    const createdPayload = hoisted.applyGuidedCharacterMock.mock.calls[0][0];

    expect(createdPayload['char-species']).toBe('Biomechanical (Bio-Printed Synthetic)');
    expect(createdPayload['char-faction']).toBe('The Incorporated Planetary Syndication');

    cleanup();

    // Render IdentityTab with the created payload -> open Species & Faction configurators and confirm neither enters Custom mode
    hoisted.folioState.characterData = createdPayload;
    render(
      <MemoryRouter>
        <IdentityTab />
      </MemoryRouter>
    );

    // Open Species configurator card
    fireEvent.click(screen.getByText('Biomechanical (Bio-Printed Synthetic)'));
    expect(screen.queryByText(/Custom Species:/i)).not.toBeInTheDocument();
    expect(screen.getByTitle('Quick select species from list')).toHaveValue('Biomechanical (Bio-Printed Synthetic)');

    // Switch to Faction configurator card via Confirm & Close then clicking Faction summary card
    fireEvent.click(screen.getByRole('button', { name: /Confirm & Close/i }));
    fireEvent.click(screen.getByText('The Incorporated Planetary Syndication'));
    expect(screen.queryByText(/Custom Faction:/i)).not.toBeInTheDocument();
    expect(screen.getByTitle('Quick select faction from list')).toHaveValue('The Incorporated Planetary Syndication');

    cleanup();

    // Even if a legacy seed name or v6_name is handed off ('Biomechanical Synthetic' / 'Alien Enclave'), IdentityTab still binds to Cortex (never Custom)
    hoisted.folioState.characterData = {
      ...createdPayload,
      'char-species': 'Biomechanical Synthetic',
      'char-faction': 'Alien Enclave'
    };
    render(
      <MemoryRouter>
        <IdentityTab />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText('Biomechanical Synthetic'));
    expect(screen.queryByText(/Custom Species:/i)).not.toBeInTheDocument();
    expect(screen.getByTitle('Quick select species from list')).toHaveValue('Biomechanical (Bio-Printed Synthetic)');

    fireEvent.click(screen.getByRole('button', { name: /Confirm & Close/i }));
    fireEvent.click(screen.getByText('Alien Enclave'));
    expect(screen.queryByText(/Custom Faction:/i)).not.toBeInTheDocument();
    expect(screen.getByTitle('Quick select faction from list')).toHaveValue('Alien Faction Template');
  });

  it('2. Unselected Species & Faction in Guided Creator unlock no pillar pools and emit zero traits/features', async () => {
    render(<GuidedCreatorModal isOpen={true} onClose={vi.fn()} />);

    // Jump straight to Step 7 (Traits & Features) with no pillars selected
    fireEvent.click(screen.getByText('Traits & Features'));

    expect(screen.getByText(/No species selected — select a Species/i)).toBeInTheDocument();
    expect(screen.getByText(/No origin selected — select an Origin/i)).toBeInTheDocument();
    expect(screen.getByText(/No faction selected — select a Faction/i)).toBeInTheDocument();
    expect(screen.getByText(/No occupation selected — select an Occupation/i)).toBeInTheDocument();
    expect(screen.queryByText(/Inherent Biological Traits/i)).not.toBeInTheDocument();

    // Jump to Review & finalize with unselected Species and Faction
    fireEvent.click(screen.getByText('Review'));
    fireEvent.click(screen.getByRole('button', { name: /Finalize & Deploy to Folio/i }));

    await waitFor(() => expect(hoisted.applyGuidedCharacterMock).toHaveBeenCalledTimes(1));
    const createdPayload = hoisted.applyGuidedCharacterMock.mock.calls[0][0];

    expect(createdPayload['char-species']).toBe('');
    expect(createdPayload['char-faction']).toBe('');
    expect(createdPayload.traits).toEqual([]);
    expect(createdPayload.features).toEqual([]);
    expect(createdPayload.speciesAllocations).toEqual({ attributes: {}, skills: {}, traits: [], features: [] });
    expect(createdPayload.factionAllocations).toEqual({ skills: {}, traits: [], features: [] });
  });

  it('3. Synthetic species never leak Adaptive Features or Toxic Resistance via pillar recommendations or trait derivation', () => {
    const toxicResistanceFeat = DEFAULT_FEATURES.find(f => f.id === 'ability-toxic-resistance');
    expect(toxicResistanceFeat).toBeTruthy();

    const syntheticTargets = [
      'Android',
      'Biomechanical Synthetic',
      'Protocol (Task Automaton)',
      'Skin (Infiltrator Synthetic)'
    ];

    for (const speciesName of syntheticTargets) {
      const charData = { 'char-species': speciesName, 'char-faction': '' };
      const sets = extractPillarFeatureSets(charData);
      const recs = getPillarFeatureRecommendations(toxicResistanceFeat, sets, charData);
      expect(recs, `Toxic Resistance must not be recommended for ${speciesName}`).toEqual([]);

      const spObj = DEFAULT_SPECIES.find(s => s.name === speciesName);
      const facNoExplicitTraits = {
        id: 'test-faction-no-traits',
        name: 'Test Free Station',
        keywords: 'synthetic, spacer'
      };
      const derived = derivePillarTraitsAndFeatures({
        species: spObj,
        faction: facNoExplicitTraits,
        traitsList: ALL_CANONICAL_TRAITS
      });

      const traitNames = derived.traits.map(t => t.name.toLowerCase());
      expect(traitNames, `Adaptive Features must not leak onto ${speciesName}`).not.toContain('adaptive features');
      expect(traitNames, `Toxic Resistance must not leak onto ${speciesName}`).not.toContain('toxic resistance');
      expect(traitNames, `Toxin Resistance must not leak onto ${speciesName}`).not.toContain('toxin resistance');
      expect(traitNames).toContain('synthetic base traits');

      if (speciesName === 'Biomechanical Synthetic') {
        expect(traitNames).toContain('adaptive aspects');
      }
    }
  });

  it('4. findCanonicalCatalogItem resolves valid aliases/v6_names and rejects custom/substring lookalikes', () => {
    expect(findCanonicalCatalogItem('species', 'Human')?.name).toBe('Human (Base)');
    expect(findCanonicalCatalogItem('species', 'Biomechanical (Bio-Printed Synthetic)')?.id).toBe('species-synthetic-biomechanical');
    expect(findCanonicalCatalogItem('factions', 'Alien Enclave')?.id).toBe('template-alien');
    expect(findCanonicalCatalogItem('factions', 'The Syndicate')?.id).toBe('faction-syndicate');

    expect(findCanonicalCatalogItem('species', 'Synthetic Humanoid')).toBeNull();
    expect(findCanonicalCatalogItem('species', 'Custom Bio-Synth')).toBeNull();
    expect(findCanonicalCatalogItem('factions', 'Free Synthetics')).toBeNull();
  });
});
