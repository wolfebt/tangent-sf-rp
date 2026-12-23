/**
 * @file adePerformanceAndLayoutOverhaul.test.jsx
 * @description Regression & performance architecture tests for the ADE Overhaul:
 *   1. Scoped projection (buildScopedAdeCatalogByType), lightweight projection gate, and on-demand hydrateAdeElement
 *   2. Fast computeAdeCategoryCounts + O(1) buildActiveScenarioLinkIndex / isElementLinkedUsingIndex
 *   3. ElementsTab windowed progressive batching (PAGE_BATCH_SIZE = 36 + Show More pagination)
 *   4. ADENavRail grouped Build/Run sections & click-only expansion (never hover ambush)
 *   5. Persistent ADETopToolbar across Hub/Graph + adeStore Graph Studio persistence state
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  dbData: {
    modular_characters: [
      { id: 'mcm_1', name: 'Vex Kestrel', role: 'Infiltrator', tier: 2, faction: 'syn_1' }
    ],
    species: [
      { id: 'sp_1', name: 'Krynn', oneLinePitch: 'Crystalline telepaths.' }
    ],
    weaponry: [
      { id: 'wp_1', name: 'Arc Carbine', damage: '2d8' }
    ],
    synthesis: [
      { id: 'syn_1', name: 'Obsidian Syndicate', category: 'Faction', description: 'Orbital cabal' }
    ]
  },
  folioRoster: [
    { 'character-doc-id': 'fol_1', 'char-name': 'Captain Orin', 'char-occupation': 'Pilot' }
  ],
  campaignState: {
    universeState: {
      id: 'story_perf_1',
      projectName: 'Echoes of Helios',
      scenarios: [
        {
          id: 'sc_1',
          title: 'Opening Breach',
          type: 'Scene',
          content: '<p>Meet [[Agent 01]] near <span data-entity-id="el_38">Beacon</span>.</p>',
          linkedElements: ['el_02'],
          assetHub: [{ assetId: 'el_05', role: 'ally' }]
        }
      ],
      maps: [],
      cronicle: { pendingDeltas: [] }
    },
    storyCatalog: [{ id: 'story_perf_1', projectName: 'Echoes of Helios', scenarios: [{ id: 'sc_1' }] }],
    elementsCatalog: Array.from({ length: 48 }, (_, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      return {
        id: `el_${num}`,
        title: `Agent ${num}`,
        type: 'Persona',
        fields: { oneLinePitch: `Operative #${num}` }
      };
    }),
    mapsCatalog: [],
    isStoryReadOnly: false,
    updateStory: vi.fn(),
    setUniverseState: vi.fn(),
    addSavedElement: vi.fn(),
    updateSavedElement: vi.fn(),
    deleteSavedElement: vi.fn(),
    setActiveScenarioId: vi.fn()
  }
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn()
  }
}));

vi.mock('../../../context/CampaignContext', () => ({
  useStory: () => hoisted.campaignState,
  useCampaign: () => hoisted.campaignState,
  useStoryActions: () => hoisted.campaignState,
  useCampaignStorage: () => hoisted.campaignState,
  useCampaignScenarios: () => hoisted.campaignState,
  useCampaignElements: () => hoisted.campaignState,
  useCampaignMaps: () => hoisted.campaignState,
  useCampaignLayers: () => hoisted.campaignState
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: hoisted.dbData })
,
  useDBMCatalog: () => ({ dbData: hoisted.dbData })}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({
    roster: hoisted.folioRoster,
    personaRoster: hoisted.folioRoster,
    publicPersonas: []
  })
,
  useFolioIdentity: () => ({
    roster: hoisted.folioRoster,
    personaRoster: hoisted.folioRoster,
    publicPersonas: []
  }),
  useFolioInventory: () => ({
    roster: hoisted.folioRoster,
    personaRoster: hoisted.folioRoster,
    publicPersonas: []
  })}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));

import {
  buildScopedAdeCatalogByType,
  hydrateAdeElement
} from '../../../utils/cortex/cortexToAdeProjector.js';
import {
  computeAdeCategoryCounts,
  buildActiveScenarioLinkIndex,
  isElementLinkedUsingIndex
} from '../hooks/useUnifiedAdeCatalog.js';
import { useAdeStore } from '../store/adeStore';
import ElementsTab from '../Weaver/tabs/ElementsTab.jsx';
import { ADENavRail } from '../StoryModule/ADENavRail.jsx';
import ADETopToolbar from '../StoryModule/ADETopToolbar.jsx';

describe('ADE Performance, Unified Layout & Graph State Overhaul', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAdeStore.getState().setIsNavRailExpanded(false);
    useAdeStore.getState().setGraphScopeMode('active_scene');
    useAdeStore.getState().setGraphSelectedIdsForStory('story_perf_1', []);
  });

  afterEach(() => {
    cleanup();
  });

  it('1. Scoped projector skips unrelated collections/enrichment and hydrateAdeElement hydrates on demand', () => {
    const scopedPersonas = buildScopedAdeCatalogByType({
      adeType: 'Persona',
      elementsCatalog: [],
      dbData: hoisted.dbData,
      folioRoster: hoisted.folioRoster,
      publicPersonas: [],
      skipSynthesisEnrichment: true
    });

    // Only Persona records (1 MCM + 1 Folio), never Species or Property/Weaponry
    expect(scopedPersonas.length).toBe(2);
    expect(scopedPersonas.every((e) => e.type === 'Persona')).toBe(true);
    expect(scopedPersonas.every((e) => e.isLightweightProjection === true)).toBe(true);

    const mcmLight = scopedPersonas.find((e) => e.id.includes('mcm_1'));
    expect(mcmLight).toBeTruthy();

    const hydrated = hydrateAdeElement(mcmLight, hoisted.dbData);
    expect(hydrated.isLightweightProjection).toBeFalsy();
    expect(hydrated.title).toBe('Vex Kestrel');
  });

  it('2. computeAdeCategoryCounts tallies categories & buildActiveScenarioLinkIndex checks links in O(1)', () => {
    const counts = computeAdeCategoryCounts({
      elementsCatalog: [{ id: 'loc_custom', title: 'Dock 4', type: 'Setting' }],
      dbData: hoisted.dbData,
      folioRoster: hoisted.folioRoster,
      publicPersonas: []
    });

    expect(counts.categoryCountsMap.Persona).toBe(2); // mcm_1 + fol_1
    expect(counts.categoryCountsMap.Species).toBe(1); // sp_1
    expect(counts.categoryCountsMap.Property).toBe(1); // wp_1
    expect(counts.categoryCountsMap.Setting).toBe(1); // loc_custom
    expect(counts.unifiedTotalCount).toBe(5);

    const idx = buildActiveScenarioLinkIndex(hoisted.campaignState.universeState.scenarios[0]);
    expect(isElementLinkedUsingIndex({ id: 'el_01', title: 'Agent 01' }, idx)).toBe(true); // [[Agent 01]]
    expect(isElementLinkedUsingIndex({ id: 'el_02', title: 'Agent 02' }, idx)).toBe(true); // linkedElements
    expect(isElementLinkedUsingIndex({ id: 'el_05', title: 'Agent 05' }, idx)).toBe(true); // assetHub
    expect(isElementLinkedUsingIndex({ id: 'el_38', title: 'Beacon' }, idx)).toBe(true);   // data-entity-id
    expect(isElementLinkedUsingIndex({ id: 'el_44', title: 'Agent 44' }, idx)).toBe(false);
  });

  it('3. ElementsTab batches rendering to 36 initial cards and expands progressively via Show More', () => {
    const activeNode = hoisted.campaignState.universeState.scenarios[0];
    render(
      <ElementsTab
        activeNode={activeNode}
        onInsertMention={vi.fn()}
        onOpenForge={vi.fn()}
        onEditElement={vi.fn()}
      />
    );

    // 48 elements + 1 MCM + 1 Folio = 50 Personas -> capped at 36 on first paint
    expect(screen.getByText('Agent 01')).toBeInTheDocument();
    expect(screen.queryByText('Agent 48')).not.toBeInTheDocument();

    const showMoreBtn = screen.getByRole('button', { name: /Show More/i });
    expect(showMoreBtn).toBeInTheDocument();
    fireEvent.click(showMoreBtn);

    expect(screen.getByText('Agent 48')).toBeInTheDocument();
  });

  it('4. ADENavRail displays grouped Build/Run sections and only expands on explicit toggle click', () => {
    render(
      <ADENavRail
        activeView="mission_control"
        onSwitchView={vi.fn()}
        isTreeExpanded={false}
        onToggleTreeExpanded={vi.fn()}
        onOpenGuide={vi.fn()}
      />
    );

    const rail = screen.getByRole('navigation', { name: /ADE Studio Navigation Rail/i });
    expect(useAdeStore.getState().isNavRailExpanded).toBe(false);

    // Hover must not expand the rail or render expanded item labels
    fireEvent.mouseEnter(rail);
    expect(useAdeStore.getState().isNavRailExpanded).toBe(false);
    expect(screen.queryByText('Story Weaver')).not.toBeInTheDocument();

    // Clicking Expand Navigation Rail reveals grouped Build & Run full labels
    fireEvent.click(screen.getByRole('button', { name: /Expand Navigation Rail/i }));
    expect(useAdeStore.getState().isNavRailExpanded).toBe(true);
    expect(screen.getByText('BUILD')).toBeInTheDocument();
    expect(screen.getByText('RUN')).toBeInTheDocument();
    expect(screen.getByText('Story Weaver')).toBeInTheDocument();
    expect(screen.getByText('Story & Asset Graph')).toBeInTheDocument();
  });

  it('5. ADETopToolbar renders consolidated Stage & Tools inside Studio menu on workspace views and adeStore tracks per-story Graph scope', () => {
    const onSwitchView = vi.fn();
    const onToggleCompiler = vi.fn();
    render(
      <MemoryRouter>
        <ADETopToolbar
          activeView="graph"
          onSwitchView={onSwitchView}
          onSelectScenarioWorkspaceTab={vi.fn()}
          onSelectScenario={vi.fn()}
          onToggleCompiler={onToggleCompiler}
          onTogglePrintModal={vi.fn()}
          onToggleArtistHub={vi.fn()}
          onToggleCronicle={vi.fn()}
          onToggleSettings={vi.fn()}
          onToggleGuide={vi.fn()}
          onToggleCatalog={vi.fn()}
          onToggleRightDock={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Echoes of Helios/i }).length).toBeGreaterThanOrEqual(1);
    const studioBtn = screen.getByRole('button', { name: /Studio Menu/i });
    expect(studioBtn).toBeInTheDocument();

    fireEvent.click(studioBtn);
    expect(screen.getByRole('menuitem', { name: /Perspective Mode/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /Stage Compiler/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /The Stage VTT \(In-Situ\)/i })).toBeInTheDocument();

    // Store tracks Graph Studio defaults and per-story selection
    expect(useAdeStore.getState().graphScopeMode).toBe('active_scene');
    useAdeStore.getState().setGraphScopeMode('selected');
    useAdeStore.getState().setGraphSelectedIdsForStory('story_perf_1', ['el_01', 'el_02']);
    expect(useAdeStore.getState().graphScopeMode).toBe('selected');
    expect(useAdeStore.getState().graphSelectedIdsByStory.story_perf_1).toEqual(['el_01', 'el_02']);
  });
});
