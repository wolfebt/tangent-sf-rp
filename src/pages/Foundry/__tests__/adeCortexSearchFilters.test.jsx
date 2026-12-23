/**
 * @file adeCortexSearchFilters.test.jsx
 * @description Integration & unit test suite verifying OmniCortex DBM Search & Filters parity
 * across all ADE catalogs:
 *   1. elementsCatalogFilters pure helpers (Directives, Railguards, Types, Modifiers facets & sorting)
 *   2. ElementForge (Search & Filters toggle, Dynamic Filter Options, Active Filter Gems persistence & Clear All)
 *   3. DashboardCatalogPanel (Elements tab immediate search, dynamic Type/Source/TL/Tags/Directives facets, gems, tab reset)
 *   4. SituationalModifiersManager (Search & Filters toggle, Category/Source/Status/Duration facets & gems)
 *   5. StoryElementsDrawer (Map Maker story palette search, dynamic Filters popover & Active Filter Gems)
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  navigateMock: vi.fn(),
  toastMock: vi.fn(),
  confirmMock: vi.fn(async () => true),
  campaignState: {
    universeState: {
      id: 'story_amara',
      projectName: 'Void Crash: Amara',
      scenarios: [
        {
          id: 'sc_1',
          title: 'Airlock Breach',
          type: 'Scene',
          content: '<p>[[Plasma Arc Lance]] in play.</p>',
          linkedElements: ['prop_plasma']
        }
      ],
      maps: [
        {
          id: 'map_dock',
          title: 'Docking Ring Seven',
          gridType: 'Hex',
          gridSize: 50,
          width: 2400,
          height: 1800
        }
      ],
      galleryModifiers: [
        {
          id: 'mod_surge',
          name: 'Coronal Interference Field',
          category: 'environmental',
          sourceType: 'location',
          sourceName: 'Amara Corona',
          description: 'Disrupts long-range sensors',
          isTemporary: true,
          remainingRounds: 3,
          targetScope: 'all',
          isActive: true,
          effects: { techMod: -2 }
        },
        {
          id: 'mod_overcharge',
          name: 'Aetheric Overcharge Aura',
          category: 'metaphysic',
          sourceType: 'person',
          sourceName: 'Kaelen Voss',
          description: 'Boosts invocation output',
          isTemporary: false,
          targetScope: 'all',
          isActive: false,
          effects: { metaphysicMod: 3 }
        }
      ],
      stageManifests: [],
      creativeState: { gems: [] },
      customTemplates: []
    },
    storyCatalog: [
      {
        id: 'story_amara',
        projectName: 'Void Crash: Amara',
        scenarios: [{ id: 'sc_1' }]
      }
    ],
    elementsCatalog: [
      {
        id: 'prop_plasma',
        title: 'Plasma Arc Lance',
        type: 'Property',
        tags: ['heavy-arms'],
        fields: {
          propertySubcategory: 'weaponry',
          techLevel: '6',
          metaLevel: '2',
          keywords: 'arc-discharge, armor-piercing',
          negative_keywords: 'non-lethal',
          oneLinePitch: 'High-energy thermal lance.'
        },
        updatedAt: '2026-12-01T00:00:00.000Z'
      },
      {
        id: 'prop_shield',
        title: 'Phase Barrier Emitter',
        type: 'Property',
        tags: ['defensive'],
        fields: {
          propertySubcategory: 'armor',
          techLevel: '5',
          keywords: 'kinetic-dampener',
          negative_keywords: 'melee-only',
          oneLinePitch: 'Personal phase deflection field.'
        },
        updatedAt: '2026-12-02T00:00:00.000Z'
      },
      {
        id: 'scene_bridge',
        title: 'Vesper Shadow Bridge',
        type: 'Scene',
        tags: ['orbital', 'bridge'],
        fields: {
          techLevel: '4',
          keywords: 'zero-g',
          negative_keywords: 'gravity-well',
          summary: 'Retrofitted courier command deck.'
        }
      },
      {
        id: 'scene_airlock',
        title: 'Derelict Airlock Four',
        type: 'Scene',
        tags: ['hull'],
        fields: {
          techLevel: '3',
          keywords: 'depressurized',
          summary: 'Shattered outer docking collar.'
        }
      }
    ],
    mapsCatalog: [
      {
        id: 'map_dock',
        title: 'Docking Ring Seven',
        gridType: 'Hex',
        gridSize: 50,
        width: 2400,
        height: 1800
      }
    ],
    galleryModifiers: [
      {
        id: 'mod_surge',
        name: 'Coronal Interference Field',
        category: 'environmental',
        sourceType: 'location',
        sourceName: 'Amara Corona',
        description: 'Disrupts long-range sensors',
        isTemporary: true,
        remainingRounds: 3,
        targetScope: 'all',
        isActive: true,
        effects: { techMod: -2 }
      },
      {
        id: 'mod_overcharge',
        name: 'Aetheric Overcharge Aura',
        category: 'metaphysic',
        sourceType: 'person',
        sourceName: 'Kaelen Voss',
        description: 'Boosts invocation output',
        isTemporary: false,
        targetScope: 'all',
        isActive: false,
        effects: { metaphysicMod: 3 }
      }
    ],
    publicElementsCatalog: [],
    loadPublicElements: vi.fn(async () => []),
    updateSavedElement: vi.fn(),
    batchUpdateSavedElements: vi.fn(),
    deleteSavedElement: vi.fn(),
    toggleElementVisibility: vi.fn(),
    openStory: vi.fn(),
    createNewStory: vi.fn(),
    deleteStoryProject: vi.fn(),
    addGalleryModifier: vi.fn(),
    updateGalleryModifier: vi.fn(),
    deleteGalleryModifier: vi.fn(),
    toggleGalleryModifier: vi.fn(),
    setActiveMapId: vi.fn(),
    deleteMap: vi.fn(),
    deleteSavedMap: vi.fn(),
    isStoryReadOnly: false
  },
  dbmState: {
    dbData: {},
    saveEntry: vi.fn(),
    deleteEntry: vi.fn()
  },
  folioState: {
    roster: [
      {
        id: 'folio_1',
        'character-doc-id': 'folio_1',
        'char-name': 'Kaelen Voss',
        'char-species': 'Human',
        'char-occu': 'Vanguard'
      }
    ],
    personaRoster: [
      {
        id: 'folio_1',
        'character-doc-id': 'folio_1',
        'char-name': 'Kaelen Voss',
        'char-species': 'Human',
        'char-occu': 'Vanguard'
      }
    ],
    publicPersonas: [],
    publicCatalog: [],
    saveCurrentToRoster: vi.fn(),
    switchRosterCharacter: vi.fn()
  }
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => hoisted.navigateMock
}));

vi.mock('react-quill-new', () => ({
  default: ({ value, onChange }) => (
    <textarea value={value || ''} onChange={(e) => onChange?.(e.target.value)} />
  )
}));

vi.mock('../../../services/audioService', () => ({
  default: { playTerminalBeep: vi.fn(), playCriticalChime: vi.fn(), playCombatHit: vi.fn() },
  AudioService: { playTerminalBeep: vi.fn(), playCriticalChime: vi.fn(), playCombatHit: vi.fn() }
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: hoisted.toastMock,
  useToast: () => ({ toast: hoisted.toastMock })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => hoisted.confirmMock,
  showConfirm: hoisted.confirmMock
}));

vi.mock('../../../utils/confirmationUtils', () => ({
  confirmTypedDeletion: vi.fn(async () => true)
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ currentUser: { uid: 'uid_amara' }, isAdmin: false, userHandle: 'Lanaran' })
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => hoisted.dbmState
,
  useDBMCatalog: () => hoisted.dbmState}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => hoisted.folioState
,
  useFolioIdentity: () => hoisted.folioState,
  useFolioInventory: () => hoisted.folioState}));

vi.mock('../../../context/CampaignContext', () => {
  const get = () => ({
    ...hoisted.campaignState,
    scenarios: hoisted.campaignState?.scenarios ?? hoisted.campaignState?.universeState?.scenarios ?? [],
    maps: hoisted.campaignState?.maps ?? hoisted.campaignState?.universeState?.maps ?? []
  });
  return {
    useStory: get,
    useCampaign: get,
    useStoryActions: get,
    useCampaignStorage: get,
    useCampaignScenarios: get,
    useCampaignElements: get,
    useCampaignMaps: get,
    useCampaignLayers: get,
    formatExportFilename: (t) => `${t || 'export'}.md`
  };
});

vi.mock('../../../components/StoryFoundry/ArtistHubModal', () => ({
  ArtistHubModal: () => null
}));
vi.mock('../../../components/StoryFoundry/AimeGuidanceFlyout', () => ({
  AimeGuidanceFlyout: () => null
}));
vi.mock('../../../components/StoryFoundry/FolderOrganizerModal', () => ({
  default: () => null
}));
vi.mock('../../../services/customFolderService', () => ({
  getFolders: () => [],
  getItemFolderAssignments: () => ({}),
  assignItemToFolder: vi.fn(),
  moveItemInFolder: vi.fn(),
  sortContentItems: (items) => items || [],
  FOLDERS_UPDATE_EVENT: 'tangent-folders-updated'
}));

import {
  getElementDirectives,
  getElementRailguards,
  extractElementsCatalogFacets,
  filterAndSortElements,
  extractModifierFacets,
  filterAndSortModifiers
} from '../Weaver/tabs/elementsCatalogFilters';
import { ElementForge } from '../ElementForge/ElementForge';
import DashboardCatalogPanel from '../Dashboard/DashboardCatalogPanel';
import SituationalModifiersManager from '../Stage/components/SituationalModifiersManager';
import { StoryElementsDrawer } from '../MapMaker/map/StoryElementsDrawer';
import { useADEStore } from '../store/adeStore';

describe('ADE Catalogs — OmniCortex DBM Search & Dynamic Multi-Select Filters', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    useADEStore.getState().setActiveElementType('Property');
    useADEStore.getState().setActivePropertySubcategory('all');
  });

  afterEach(() => {
    cleanup();
  });

  it('1. elementsCatalogFilters extracts directives, railguards, types, and modifier facets cleanly', () => {
    const elements = hoisted.campaignState.elementsCatalog;
    expect(getElementDirectives(elements[0])).toEqual(['arc-discharge', 'armor-piercing']);
    expect(getElementRailguards(elements[0])).toEqual(['non-lethal']);

    const facets = extractElementsCatalogFacets(elements);
    expect(facets.types.map((t) => t.id)).toEqual(['Property', 'Scene']);
    expect(facets.directives.some((d) => d.id === 'arc-discharge')).toBe(true);
    expect(facets.railguards.some((r) => r.id === 'non-lethal')).toBe(true);

    const byDirective = filterAndSortElements(elements, { filterDirectives: ['arc-discharge'] });
    expect(byDirective.map((e) => e.id)).toEqual(['prop_plasma']);

    const byRailguard = filterAndSortElements(elements, { filterRailguards: ['melee-only'] });
    expect(byRailguard.map((e) => e.id)).toEqual(['prop_shield']);

    const byUpdated = filterAndSortElements(elements.slice(0, 2), { sortBy: 'updated' });
    expect(byUpdated[0].id).toBe('prop_shield');

    const byOrigin = filterAndSortElements(
      [
        { id: 'c', title: 'Cortex', isCortexAsset: true },
        { id: 'p', title: 'Pinned', isPinnedToModule: true },
        { id: 'l', title: 'Local' }
      ],
      { sortBy: 'origin' }
    );
    expect(byOrigin.map((e) => e.id)).toEqual(['p', 'l', 'c']);

    const mods = hoisted.campaignState.galleryModifiers;
    const modFacets = extractModifierFacets(mods, new Set(['mod_surge']));
    expect(modFacets.categories.map((c) => c.id)).toEqual(['environmental', 'metaphysic']);
    expect(modFacets.statuses).toEqual([
      { id: 'active', label: 'Active', count: 1 },
      { id: 'inactive', label: 'Inactive', count: 1 }
    ]);

    const filteredMods = filterAndSortModifiers(
      mods,
      { filterStatuses: ['inactive'], filterDurations: ['permanent'] },
      new Set(['mod_surge'])
    );
    expect(filteredMods.map((m) => m.id)).toEqual(['mod_overcharge']);
  });

  it('2. ElementForge provides collapsible Search & Filters drawer, Directives/Railguards facets, and persistent Active Filter Gems', () => {
    render(<ElementForge hideSidebar />);

    const searchToggle = screen.getByRole('button', { name: /Search & Filters/i });
    expect(searchToggle).toHaveAttribute('aria-expanded', 'false');

    // Open drawer and open Dynamic Filter Options popover
    fireEvent.click(searchToggle);
    expect(searchToggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByPlaceholderText(/Search property/i)).toBeInTheDocument();

    const filtersBtn = screen.getByRole('button', { name: /^Filters$/i });
    fireEvent.click(filtersBtn);
    expect(screen.getByText('Dynamic Filter Options')).toBeInTheDocument();
    expect(screen.getByText('Directives (+Keywords)')).toBeInTheDocument();
    expect(screen.getByText('Railguards (-Keywords)')).toBeInTheDocument();

    // Filter by directive 'arc-discharge'
    const directiveCheckbox = screen.getByRole('checkbox', { name: /arc-discharge/i });
    fireEvent.click(directiveCheckbox);

    expect(screen.getByText('Plasma Arc Lance')).toBeInTheDocument();
    expect(screen.queryByText('Phase Barrier Emitter')).not.toBeInTheDocument();

    // Collapse drawer -> Active Filter Gems persist
    fireEvent.click(searchToggle);
    expect(searchToggle).toHaveAttribute('aria-expanded', 'false');

    const gemsBar = screen.getByTestId('forge-active-filter-gems');
    expect(gemsBar).toHaveTextContent('+arc-discharge');
    expect(gemsBar).toHaveTextContent('Showing 1 of 2 property elements');

    // Clear All restores both elements and removes gems bar
    fireEvent.click(within(gemsBar).getByRole('button', { name: /Clear All Filters/i }));
    expect(screen.getByText('Phase Barrier Emitter')).toBeInTheDocument();
    expect(screen.queryByTestId('forge-active-filter-gems')).not.toBeInTheDocument();
  });

  it('3. DashboardCatalogPanel keeps Filter elements input ready, exposes Cortex facets & gems, and clears tab facets on switch', () => {
    render(<DashboardCatalogPanel />);

    // Switch to Elements tab
    fireEvent.click(screen.getByRole('button', { name: /^Elements$/i }));
    expect(screen.getByPlaceholderText('Filter elements...')).toBeInTheDocument();

    const filtersBtn = screen.getByRole('button', { name: /^Filters$/i });
    fireEvent.click(filtersBtn);
    expect(screen.getByText('Dynamic Filter Options')).toBeInTheDocument();
    expect(screen.getByText('Element Type')).toBeInTheDocument();
    expect(screen.getByText('Directives (+Keywords)')).toBeInTheDocument();

    // Filter to Scene only
    fireEvent.click(screen.getByRole('checkbox', { name: /Scene/i }));
    expect(screen.getByText('Vesper Shadow Bridge')).toBeInTheDocument();
    expect(screen.queryByText('Plasma Arc Lance')).not.toBeInTheDocument();

    const gemsBar = screen.getByTestId('dashboard-active-filter-gems');
    expect(gemsBar).toHaveTextContent('Scene');

    // Switch to Maps tab -> element facet clears cleanly
    fireEvent.click(screen.getByRole('button', { name: /^Maps$/i }));
    expect(screen.queryByTestId('dashboard-active-filter-gems')).not.toBeInTheDocument();
    expect(screen.getByText('Docking Ring Seven')).toBeInTheDocument();
  });

  it('4. SituationalModifiersManager integrates Cortex Search & Filters popover and Active Filter Gems bar', () => {
    render(<SituationalModifiersManager boundModifierIds={['mod_surge']} onToggleStageBinding={vi.fn()} />);

    const toggleBtn = screen.getByRole('button', { name: /Search & Filters/i });
    fireEvent.click(toggleBtn);

    const filtersBtn = screen.getByRole('button', { name: /^Filters$/i });
    fireEvent.click(filtersBtn);
    expect(screen.getByText('Source Type')).toBeInTheDocument();
    expect(screen.getByText('Stage Binding')).toBeInTheDocument();

    // Filter by Active status pill
    fireEvent.click(screen.getByRole('button', { name: /^Active \(1\)$/i }));
    expect(screen.getByText('Coronal Interference Field')).toBeInTheDocument();
    expect(screen.queryByText('Aetheric Overcharge Aura')).not.toBeInTheDocument();

    const gemsBar = screen.getByTestId('modifiers-active-filter-gems');
    expect(gemsBar).toHaveTextContent('Active');

    // Remove gem restores both modifiers
    fireEvent.click(within(gemsBar).getByLabelText('Remove status filter Active'));
    expect(screen.getByText('Aetheric Overcharge Aura')).toBeInTheDocument();
  });

  it('5. StoryElementsDrawer integrates Cortex Search & Filters popover and map-drawer-active-filter-gems', () => {
    render(
      <StoryElementsDrawer
        showDrawer
        setShowDrawer={vi.fn()}
        onSummonElement={vi.fn()}
        onInspectElement={vi.fn()}
      />
    );

    const searchInput = screen.getByPlaceholderText('Search story arcs, personas, scenes, clues...');
    expect(searchInput).toBeInTheDocument();

    const filtersBtn = screen.getByRole('button', { name: /^Filters$/i });
    fireEvent.click(filtersBtn);
    expect(screen.getByText('Dynamic Filter Options')).toBeInTheDocument();
    expect(screen.getByText('Directives (+Keywords)')).toBeInTheDocument();

    // Filter by tag 'orbital' inside Scene slot
    fireEvent.click(screen.getByRole('checkbox', { name: /orbital/i }));
    expect(screen.getByText('Vesper Shadow Bridge')).toBeInTheDocument();
    expect(screen.queryByText('Derelict Airlock Four')).not.toBeInTheDocument();

    const gemsBar = screen.getByTestId('map-drawer-active-filter-gems');
    expect(gemsBar).toHaveTextContent('orbital');

    fireEvent.click(within(gemsBar).getByRole('button', { name: /Clear All Filters/i }));
    expect(screen.getByText('Derelict Airlock Four')).toBeInTheDocument();
    expect(screen.queryByTestId('map-drawer-active-filter-gems')).not.toBeInTheDocument();
  });
});
