/**
 * @file adeElementSourceGrouping.test.jsx
 * @description Tests ADE element Source / Collection grouping, filtering, badges, and bulk assignment
 * across pure helpers and all ADE catalog views (ElementForge, Weaver ElementsTab, DashboardCatalogPanel, StoryElementsDrawer).
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within, waitFor } from '@testing-library/react';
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
          content: '<p>[[Amara Relay Platform]] in orbit.</p>',
          linkedElements: ['el_amara_1']
        }
      ],
      maps: [],
      galleryModifiers: [],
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
        id: 'el_amara_1',
        title: 'Amara Relay Platform',
        type: 'Setting',
        sourceCollection: 'Amara Collection',
        fields: {
          sourceCollection: 'Amara Collection',
          summary: 'High-orbit telemetry platform.'
        }
      },
      {
        id: 'el_amara_2',
        title: 'Amara Strike Carbine',
        type: 'Property',
        sourceCollection: 'Amara Collection',
        fields: {
          propertySubcategory: 'weaponry',
          sourceCollection: 'Amara Collection',
          oneLinePitch: 'Amara security carbine.'
        }
      },
      {
        id: 'el_local_unassigned',
        title: 'Generic Orbital Tug',
        type: 'Property',
        fields: {
          propertySubcategory: 'mecha',
          oneLinePitch: 'Unassigned utility tug.'
        }
      }
    ],
    mapsCatalog: [],
    galleryModifiers: [],
    publicElementsCatalog: [],
    loadPublicElements: vi.fn(async () => []),
    updateSavedElement: vi.fn(async () => true),
    batchUpdateSavedElements: vi.fn(async (items) => items),
    deleteSavedElement: vi.fn(async () => true),
    toggleElementVisibility: vi.fn(),
    openStory: vi.fn(),
    createNewStory: vi.fn(),
    deleteStoryProject: vi.fn(),
    updateStory: vi.fn(),
    setActiveMapId: vi.fn(),
    deleteMap: vi.fn(),
    deleteSavedMap: vi.fn(),
    isStoryReadOnly: false
  },
  dbmState: {
    dbData: {
      weaponry: [
        {
          id: 'wpn_cortex_1',
          name: 'Cortex Pulse Rifle',
          tech_level: 4,
          description: 'Standard OmniCortex rifle.'
        }
      ],
      setting: [
        {
          id: 'set_cortex_1',
          name: 'Cortex Orbital Dock',
          description: 'Standard OmniCortex dock.'
        }
      ]
    },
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
  getElementSourceCollection,
  resolveElementSourceGroup,
  groupElementsBySource,
  extractElementsCatalogFacets,
  filterAndSortElements,
  matchesElementSearch
} from '../Weaver/tabs/elementsCatalogFilters';
import { ElementForge } from '../ElementForge/ElementForge';
import ElementsTab from '../Weaver/tabs/ElementsTab';
import DashboardCatalogPanel from '../Dashboard/DashboardCatalogPanel';
import { StoryElementsDrawer } from '../MapMaker/map/StoryElementsDrawer';
import { useADEStore } from '../store/adeStore';

describe('ADE Element Source / Collection Grouping & Filtering', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    useADEStore.getState().setActiveElementType('Property');
    useADEStore.getState().setActivePropertySubcategory('all');
  });

  afterEach(() => {
    cleanup();
  });

  it('1. pure helpers resolve collections, group ordering, facets, search, and filtering accurately', () => {
    const sample = [
      { id: 'c1', title: 'Cortex Rifle', type: 'Property', isCortexAsset: true, sourceOrigin: 'omnicortex' },
      { id: 'f1', title: 'Folio Hero', type: 'Persona', isFolioPersona: true, sourceOrigin: 'folio' },
      { id: 'l1', title: 'Parent Setting', type: 'Setting', layerDirection: 'up', sourceLayerId: 's_up', sourceLayerTitle: 'Galactic Sector', isInheritedReadOnly: true },
      { id: 'm1', title: 'Module Tug', type: 'Property' },
      { id: 'a1', title: 'Amara Relay', type: 'Setting', sourceCollection: 'Amara Collection' },
      { id: 'p1', title: 'Shared Relic', type: 'Property', isPublicShared: true }
    ];

    expect(getElementSourceCollection(sample[4])).toBe('Amara Collection');
    expect(getElementSourceCollection(sample[3])).toBe('');
    expect(matchesElementSearch(sample[4], 'amara collection')).toBe(true);

    expect(resolveElementSourceGroup(sample[4])).toMatchObject({
      id: 'col:amara collection',
      label: 'Amara Collection',
      kind: 'collection',
      priority: 0
    });

    const groups = groupElementsBySource(sample);
    expect(groups.map((g) => g.label)).toEqual([
      'Amara Collection',
      'Story Module',
      'Galactic Sector',
      'Persona Folio',
      'OmniCortex / Codex',
      'Public / Shared'
    ]);

    const facets = extractElementsCatalogFacets(sample);
    expect(facets.sourceCollections).toEqual([{ id: 'Amara Collection', label: 'Amara Collection', count: 1 }]);

    const filtered = filterAndSortElements(sample, { filterSourceCollections: ['amara collection'] });
    expect(filtered.map((e) => e.id)).toEqual(['a1']);

    const sortedBySource = filterAndSortElements(sample, { sortBy: 'source_group' });
    expect(sortedBySource.map((e) => e.id)).toEqual(['a1', 'm1', 'l1', 'f1', 'c1', 'p1']);
  });

  it('2. ElementForge groups elements by source in Card and Table views, filters by collection chip, and bulk-assigns collections', async () => {
    render(<ElementForge hideSidebar />);

    // Collection chip appears in Source filter bar
    const collectionChip = screen.getByRole('button', { name: /Amara Collection/i });
    expect(collectionChip).toBeInTheDocument();

    // Toggle Group by Source on
    const groupBtn = screen.getByRole('button', { name: /Group by Source/i });
    expect(groupBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(groupBtn);
    expect(groupBtn).toHaveAttribute('aria-pressed', 'true');

    // Renders dedicated Amara Collection group before Story Module & OmniCortex / Codex
    const amaraGroup = screen.getByTestId('source-group-col:amara collection');
    const moduleGroup = screen.getByTestId('source-group-module');
    const cortexGroup = screen.getByTestId('source-group-cortex');
    expect(within(amaraGroup).getByText('Amara Strike Carbine')).toBeInTheDocument();
    expect(within(moduleGroup).getByText('Generic Orbital Tug')).toBeInTheDocument();
    expect(within(cortexGroup).getByText('Cortex Pulse Rifle')).toBeInTheDocument();

    // Collapsing Amara group hides its items
    const amaraHeaderBtn = within(amaraGroup).getByRole('button', { name: /Amara Collection/i });
    fireEvent.click(amaraHeaderBtn);
    expect(amaraHeaderBtn).toHaveAttribute('aria-expanded', 'false');
    expect(within(amaraGroup).queryByText('Amara Strike Carbine')).not.toBeInTheDocument();
    fireEvent.click(amaraHeaderBtn);
    expect(within(amaraGroup).getByText('Amara Strike Carbine')).toBeInTheDocument();

    // Switching to Table Directory View still shows grouped sections
    fireEvent.click(screen.getByRole('button', { name: /Table Directory View/i }));
    expect(within(screen.getByTestId('source-group-col:amara collection')).getByRole('table')).toBeInTheDocument();

    // Clicking collection filter chip narrows to Amara Collection only
    fireEvent.click(collectionChip);
    expect(screen.getByTestId('source-group-col:amara collection')).toBeInTheDocument();
    expect(screen.queryByTestId('source-group-cortex')).not.toBeInTheDocument();
    fireEvent.click(collectionChip);

    // Bulk Assign Source Collection modal updates selected Story Module elements
    fireEvent.click(screen.getByRole('button', { name: /Assign Source/i }));
    const dialog = screen.getByRole('dialog', { name: /Assign Source Collection/i });
    fireEvent.change(within(dialog).getByLabelText(/Target Source \/ Collection Name/i), {
      target: { value: 'Amara Collection' }
    });
    const tugCheckbox = within(dialog).getByRole('checkbox', { name: /Generic Orbital Tug/i });
    fireEvent.click(tugCheckbox);
    fireEvent.click(within(dialog).getByRole('button', { name: /Assign "Amara Collection" \(1\)/i }));

    await waitFor(() => {
      expect(hoisted.campaignState.batchUpdateSavedElements).toHaveBeenCalledTimes(1);
    });
    const [updatedItems] = hoisted.campaignState.batchUpdateSavedElements.mock.calls[0];
    expect(updatedItems).toHaveLength(1);
    expect(updatedItems[0].id).toBe('el_local_unassigned');
    expect(updatedItems[0].sourceCollection).toBe('Amara Collection');
    expect(updatedItems[0].fields.sourceCollection).toBe('Amara Collection');
  });

  it('3. Weaver ElementsTab toggles Group by Source across Card and List views', () => {
    render(
      <ElementsTab
        activeNode={hoisted.campaignState.universeState.scenarios[0]}
        onToggleElementLink={vi.fn()}
      />
    );

    const groupBtn = screen.getByRole('button', { name: /Group by Source/i });
    fireEvent.click(groupBtn);
    expect(groupBtn).toHaveAttribute('aria-pressed', 'true');

    const amaraGroup = screen.getByTestId('source-group-col:amara collection');
    expect(within(amaraGroup).getByText('Amara Relay Platform')).toBeInTheDocument();
    expect(within(amaraGroup).getByText('Amara Strike Carbine')).toBeInTheDocument();
    expect(screen.getByTestId('source-group-folio')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /List View/i }));
    expect(within(screen.getByTestId('source-group-col:amara collection')).getByRole('table')).toBeInTheDocument();
  });

  it('4. DashboardCatalogPanel Elements tab groups by source and filters by Source Collection facet', () => {
    render(<DashboardCatalogPanel />);

    fireEvent.click(screen.getByRole('button', { name: /^Elements$/i }));
    const groupBtn = screen.getByRole('button', { name: /Group by Source/i });
    fireEvent.click(groupBtn);
    expect(groupBtn).toHaveAttribute('aria-pressed', 'true');

    const amaraGroup = screen.getByTestId('source-group-col:amara collection');
    expect(within(amaraGroup).getByText('Amara Relay Platform')).toBeInTheDocument();

    // Open Filters popover and filter by Source Collection -> Amara Collection
    fireEvent.click(screen.getByRole('button', { name: /^Filters$/i }));
    const amaraCheckbox = screen.getByRole('checkbox', { name: /Amara Collection/i });
    fireEvent.click(amaraCheckbox);

    expect(screen.getByTestId('source-group-col:amara collection')).toBeInTheDocument();
    expect(screen.queryByTestId('source-group-cortex')).not.toBeInTheDocument();
  });

  it('5. StoryElementsDrawer in Map Maker toggles Group by Source', () => {
    render(
      <StoryElementsDrawer
        showDrawer
        setShowDrawer={vi.fn()}
        onSummonElement={vi.fn()}
        onInspectElement={vi.fn()}
      />
    );

    // Switch to All Elements slot so Amara + Cortex items are all visible
    fireEvent.click(screen.getByRole('button', { name: /All Elements/i }));

    const groupBtn = screen.getByRole('button', { name: /Group by Source/i });
    fireEvent.click(groupBtn);
    expect(groupBtn).toHaveAttribute('aria-pressed', 'true');

    const amaraGroup = screen.getByTestId('source-group-col:amara collection');
    expect(within(amaraGroup).getByText('Amara Relay Platform')).toBeInTheDocument();
  });
});
