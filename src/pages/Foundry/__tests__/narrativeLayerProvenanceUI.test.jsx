import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const mockState = vi.hoisted(() => ({
  layerStack: {
    self: { storyId: 'story_self', title: 'Local Sector', direction: 'self', scaleTier: 'region', realmType: 'prime' },
    up: [{ storyId: 'story_up', title: 'Core Universe', direction: 'up', scaleTier: 'universe', realmType: 'prime', active: true }],
    side: [{ storyId: 'story_side', title: 'Dream Drift', direction: 'side', scaleTier: 'dimension', realmType: 'dream', active: true }],
    down: [{ storyId: 'story_down', title: 'Docking Bay 4', direction: 'down', scaleTier: 'site', realmType: 'prime', active: true }]
  },
  elements: [
    {
      id: 'el_self',
      title: 'Local Console',
      type: 'Property',
      content: 'Local deck terminal',
      layerDirection: 'self',
      isInheritedReadOnly: false
    },
    {
      id: 'el_up',
      title: 'Imperial Mandate',
      type: 'Faction',
      content: 'Inherited empire',
      layerDirection: 'up',
      sourceLayerTitle: 'Core Universe',
      sourceLayerScale: 'universe',
      isInheritedReadOnly: true
    },
    {
      id: 'el_side',
      title: 'Mirror Wraith',
      type: 'Persona',
      content: 'Parallel entity',
      layerDirection: 'side',
      sourceLayerTitle: 'Dream Drift',
      sourceLayerScale: 'dimension',
      isInheritedReadOnly: true
    },
    {
      id: 'el_down',
      title: 'Cargo Hatch',
      type: 'Scene',
      content: 'Sub-story site',
      layerDirection: 'down',
      sourceLayerTitle: 'Docking Bay 4',
      sourceLayerScale: 'site',
      isInheritedReadOnly: true
    }
  ]
}));

vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => ({
    elementsCatalog: mockState.elements,
    layerStack: mockState.layerStack,
    galleryModifiers: [],
    allMaps: [],
    mapsCatalog: [],
    maps: [],
    scenarios: [],
    isStoryReadOnly: false
  }),
  useCampaign: () => ({}),
  useStoryActions: () => ({
    undoScenarioTree: vi.fn(),
    redoScenarioTree: vi.fn(),
    deleteSavedElement: vi.fn(),
    updateSavedElement: vi.fn(),
    batchUpdateSavedElements: vi.fn(),
    addStory: vi.fn(),
    saveElementToCloud: vi.fn(),
    setActiveScenarioId: vi.fn()
  }),
  useCampaignStorage: () => ({ isStoryReadOnly: false, activeStoryId: 'story_self' }),
  useCampaignLayers: () => ({ layerStack: mockState.layerStack }),
  useCampaignElements: () => ({
    elementsCatalog: mockState.elements,
    galleryModifiers: [],
    isStoryReadOnly: false
  }),
  useCampaignScenarios: () => ({ scenarios: [], activeScenarioId: null }),
  useCampaignMaps: () => ({ allMaps: [], mapsCatalog: [], maps: [] })
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: {} })
,
  useDBMCatalog: () => ({ dbData: {} })}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({ roster: [], personaRoster: [], publicPersonas: [] })
,
  useFolioIdentity: () => ({ roster: [], personaRoster: [], publicPersonas: [] }),
  useFolioInventory: () => ({ roster: [], personaRoster: [], publicPersonas: [] })}));

vi.mock('../../../services/audioService', () => ({
  AudioService: { playTerminalBeep: vi.fn(), playCriticalChime: vi.fn() }
}));

vi.mock('../Stage/stageStore', () => ({
  useStageStore: () => ({
    stageManifest: { id: 'stage_1', title: 'Test Stage', mapId: '', storyId: '', anchors: [], encounters: [], macros: [] },
    updateStageManifest: vi.fn(),
    addAnchor: vi.fn(),
    updateAnchor: vi.fn(),
    removeAnchor: vi.fn()
  })
}));

import { ScenarioOutlinerRail } from '../StoryModule/ScenarioOutlinerTree';
import { StoryElementsDrawer } from '../MapMaker/map/StoryElementsDrawer';
import SetupTab from '../Stage/tabs/SetupTab';
import AnchorsTab from '../Stage/tabs/AnchorsTab';

describe('Wave D3 — Downstream Narrative Layers Provenance UI', () => {
  beforeEach(() => {
    localStorage.setItem('tangent_ade_elements_view_mode', 'flat_list');
  });

  it('ScenarioOutlinerRail shows layer filter bar & UP/SIDE/DOWN provenance badges and filters by direction', () => {
    render(
      <ScenarioOutlinerRail
        isTreeExpanded
        outlinerTab="elements"
        setOutlinerTab={vi.fn()}
        elementsCatalog={mockState.elements}
        activeScenarioId={null}
        setActiveScenarioId={vi.fn()}
        handleOpenAddModal={vi.fn()}
        setEditingModalElement={vi.fn()}
        setIsEditElementModalOpen={vi.fn()}
        outlinerElementTypeFilter="All"
        setOutlinerElementTypeFilter={vi.fn()}
        searchFilter=""
        setSearchFilter={vi.fn()}
        scenarios={[]}
        handleDeleteElement={vi.fn()}
        moveStory={vi.fn()}
        reorderRelativeScenario={vi.fn()}
        filteredOutlinerElements={mockState.elements}
        activeNode={null}
        handleInsertMention={vi.fn()}
        handleToggleLinkElement={vi.fn()}
      />
    );

    const filterBar = screen.getByTestId('outliner-layer-filter');
    expect(filterBar).toBeTruthy();
    expect(screen.getByTestId('layer-badge-up')).toBeTruthy();
    expect(screen.getByTestId('layer-badge-side')).toBeTruthy();
    expect(screen.getByTestId('layer-badge-down')).toBeTruthy();
    expect(screen.getByTestId('layer-badge-up').getAttribute('title')).toContain('Core Universe');

    // Filter strictly to UP layer
    fireEvent.click(screen.getByRole('button', { name: 'UP' }));
    expect(screen.getByText('Imperial Mandate')).toBeTruthy();
    expect(screen.queryByText('Local Console')).toBeNull();
    expect(screen.queryByText('Mirror Wraith')).toBeNull();
  });

  it('StoryElementsDrawer shows provenance badge and Inherited (Read-Only) label', () => {
    render(
      <StoryElementsDrawer
        showDrawer
        setShowDrawer={vi.fn()}
        onSummonElement={vi.fn()}
        onInspectElement={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /All Elements/i }));
    expect(screen.getByTestId('drawer-layer-badge-up').getAttribute('title')).toContain('Core Universe');
    expect(screen.getAllByText('Inherited (Read-Only)').length).toBeGreaterThanOrEqual(3);
  });

  it('SetupTab renders Mounted Narrative Layers summary strip', () => {
    render(
      <MemoryRouter>
        <SetupTab moduleHealth={{ score: 85 }} />
      </MemoryRouter>
    );

    const strip = screen.getByTestId('setup-mounted-layers');
    expect(strip).toBeTruthy();
    expect(strip.textContent).toContain('UP: Core Universe');
    expect(strip.textContent).toContain('SIDE: Dream Drift');
    expect(strip.textContent).toContain('DOWN: Docking Bay 4');
  });

  it('AnchorsTab marks inherited elements with UP/SIDE/DOWN provenance in the anchor selector', () => {
    render(
      <MemoryRouter>
        <AnchorsTab />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /New Anchor/i }));
    expect(screen.getByText(/Imperial Mandate.*\[UP: Core Universe\]/i)).toBeTruthy();
    expect(screen.getByText(/Mirror Wraith.*\[SIDE: Dream Drift\]/i)).toBeTruthy();
    expect(screen.getByText(/Cargo Hatch.*\[DOWN: Docking Bay 4\]/i)).toBeTruthy();
  });
});
