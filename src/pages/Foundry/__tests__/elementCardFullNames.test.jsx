/**
 * @file elementCardFullNames.test.jsx
 * @description Regression suite verifying all ADE element & scenario cards display complete,
 * untruncated names (never using truncate, line-clamp-1, or whitespace-nowrap on card titles):
 *   1. ScenarioOutlinerRail (Scenario TreeNode + World Elements card in Scenes, Arcs & Custom)
 *   2. ScenarioCockpitDockPanel (World Elements tab)
 *   3. StoryElementsDrawer (Map Maker story elements palette)
 *   4. WeaverGraphTab (Multiselect element selector rows + canvas asset cards)
 *   5. GraphNodeCard (Scenario Branching Flowchart node cards)
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const LONG_TITLE = 'SM-A01: THE TRENCH RUN (REVISED — BASTION v6 SCENE PROTOCOL)';
const LONG_ELEMENT_TITLE = 'SM-A02: RIG KAPPA SABOTAGE (REVISED — BASTION v6 SCENE PROTOCOL)';

const hoisted = vi.hoisted(() => ({
  campaignState: {
    universeState: {
      id: 'story_full_names',
      projectName: 'Trench Protocol',
      scenarios: [
        {
          id: 'sc_long_1',
          title: 'SM-A01: THE TRENCH RUN (REVISED — BASTION v6 SCENE PROTOCOL)',
          type: 'Adventure',
          content: '<p>[[SM-A02: RIG KAPPA SABOTAGE (REVISED — BASTION v6 SCENE PROTOCOL)]]</p>',
          fields: { readAloud: 'Briefing.' }
        }
      ],
      maps: [],
      assetLinks: [],
      assetGraphPositions: {},
      cronicle: { pendingDeltas: [] }
    },
    elementsCatalog: [
      {
        id: 'el_long_2',
        title: 'SM-A02: RIG KAPPA SABOTAGE (REVISED — BASTION v6 SCENE PROTOCOL)',
        type: 'Adventure',
        content: 'Detailed encounter brief.',
        fields: { description: 'Detailed encounter brief.' }
      }
    ],
    mapsCatalog: [],
    isStoryReadOnly: false,
    undoScenarioTree: vi.fn(),
    redoScenarioTree: vi.fn(),
    deleteSavedElement: vi.fn(),
    updateSavedElement: vi.fn(),
    batchUpdateSavedElements: vi.fn(),
    addStory: vi.fn(),
    setUniverseState: vi.fn(),
    setActiveScenarioId: vi.fn(),
    setActiveMapId: vi.fn(),
    getActiveGemsText: vi.fn(() => '')
  },
  adeState: {
    perspectiveMode: 'architect',
    setEditingElement: vi.fn()
  }
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn()
  }
}));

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
    useCampaignLayers: get
  };
});

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: {} })
,
  useDBMCatalog: () => ({ dbData: {} })}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({ roster: [], personaRoster: [], publicPersonas: [] })
,
  useFolioIdentity: () => ({ roster: [], personaRoster: [], publicPersonas: [] }),
  useFolioInventory: () => ({ roster: [], personaRoster: [], publicPersonas: [] })}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ currentUser: null })
}));

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));

vi.mock('../../../utils/confirmationUtils', () => ({
  confirmTypedDeletion: vi.fn(async () => false)
}));

vi.mock('../store/adeStore', () => {
  const hook = (selector) => (typeof selector === 'function' ? selector(hoisted.adeState) : hoisted.adeState);
  hook.getState = () => hoisted.adeState;
  return {
    useAdeStore: hook,
    useADEStore: hook
  };
});

vi.mock('../StoryModule/workspaces/VisualStoryGraph', () => ({
  default: () => <div data-testid="visual-story-graph" />
}));

vi.mock('../../../components/Tactical/panels/DraggablePanel', () => ({
  default: ({ title, children }) => (
    <div data-testid="draggable-panel">
      <div>{title}</div>
      {children}
    </div>
  )
}));

vi.mock('../ElementForge/ElementSelectorModal', () => ({
  ElementSelectorModal: () => null
}));

vi.mock('../ElementForge/components/NpcScriptBuilder', () => ({
  NpcScriptBuilder: () => null
}));

vi.mock('../ElementForge/components/AimeThreeTierStack', () => ({
  default: () => null
}));

vi.mock('../../../components/StoryFoundry/AimeGuidanceButton', () => ({
  AimeGuidanceButton: () => null
}));

vi.mock('../../../components/StoryFoundry/AimeGuidanceFlyout', () => ({
  AimeGuidanceFlyout: () => null
}));

vi.mock('../AIME/AIMEChatBox', () => ({
  default: () => null
}));

import { ScenarioOutlinerRail } from '../StoryModule/ScenarioOutlinerTree.jsx';
import { ScenarioCockpitDockPanel } from '../StoryModule/ScenarioCockpitDock.jsx';
import { StoryElementsDrawer } from '../MapMaker/map/StoryElementsDrawer.jsx';
import WeaverGraphTab from '../Weaver/tabs/WeaverGraphTab.jsx';
import { GraphNodeCard } from '../StoryModule/workspaces/graph/GraphNodeCard.jsx';

const assertNoTruncationClasses = (el) => {
  expect(el).not.toHaveClass('truncate');
  expect(el).not.toHaveClass('line-clamp-1');
  expect(el).not.toHaveClass('whitespace-nowrap');
};

describe('All ADE element cards show complete untruncated names', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    global.requestAnimationFrame = (cb) => {
      cb();
      return 1;
    };
  });

  afterEach(() => {
    cleanup();
  });

  it('1. ScenarioOutlinerRail renders full Scenario TreeNode and World Element card titles without truncation', () => {
    const { rerender } = render(
      <ScenarioOutlinerRail
        isTreeExpanded={true}
        outlinerTab="scenarios"
        setOutlinerTab={vi.fn()}
        elementsCatalog={hoisted.campaignState.elementsCatalog}
        activeScenarioId="sc_long_1"
        setActiveScenarioId={vi.fn()}
        handleOpenAddModal={vi.fn()}
        setEditingModalElement={vi.fn()}
        setIsEditElementModalOpen={vi.fn()}
        outlinerElementTypeFilter="All"
        setOutlinerElementTypeFilter={vi.fn()}
        searchFilter=""
        setSearchFilter={vi.fn()}
        scenarios={hoisted.campaignState.universeState.scenarios}
        handleDeleteElement={vi.fn()}
        moveStory={vi.fn()}
        reorderRelativeScenario={vi.fn()}
        filteredOutlinerElements={hoisted.campaignState.elementsCatalog}
        activeNode={hoisted.campaignState.universeState.scenarios[0]}
        handleInsertMention={vi.fn()}
        handleToggleLinkElement={vi.fn()}
        onSwitchView={vi.fn()}
      />
    );

    const scenarioTitle = screen.getByText(LONG_TITLE);
    assertNoTruncationClasses(scenarioTitle);

    rerender(
      <ScenarioOutlinerRail
        isTreeExpanded={true}
        outlinerTab="elements"
        setOutlinerTab={vi.fn()}
        elementsCatalog={hoisted.campaignState.elementsCatalog}
        activeScenarioId="sc_long_1"
        setActiveScenarioId={vi.fn()}
        handleOpenAddModal={vi.fn()}
        setEditingModalElement={vi.fn()}
        setIsEditElementModalOpen={vi.fn()}
        outlinerElementTypeFilter="All"
        setOutlinerElementTypeFilter={vi.fn()}
        searchFilter=""
        setSearchFilter={vi.fn()}
        scenarios={hoisted.campaignState.universeState.scenarios}
        handleDeleteElement={vi.fn()}
        moveStory={vi.fn()}
        reorderRelativeScenario={vi.fn()}
        filteredOutlinerElements={hoisted.campaignState.elementsCatalog}
        activeNode={hoisted.campaignState.universeState.scenarios[0]}
        handleInsertMention={vi.fn()}
        handleToggleLinkElement={vi.fn()}
        onSwitchView={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('Scenes, Arcs & Custom'));
    const elemTitle = screen.getByText(LONG_ELEMENT_TITLE);
    assertNoTruncationClasses(elemTitle);
  });

  it('2. ScenarioCockpitDockPanel World Elements cards display complete names without truncation', () => {
    render(
      <ScenarioCockpitDockPanel
        isRightDockOpen={true}
        onToggleRightDock={vi.fn()}
        dockTab="elements"
        setDockTab={vi.fn()}
        activeNode={hoisted.campaignState.universeState.scenarios[0]}
        updateStory={vi.fn()}
        handleDeleteElement={vi.fn()}
        deleteSavedElement={vi.fn()}
        elementsCatalog={hoisted.campaignState.elementsCatalog}
        handleToggleLinkElement={vi.fn()}
        linkedMap={null}
        allAvailableMaps={[]}
        setActiveMapId={vi.fn()}
        setScenarioWorkspaceTab={vi.fn()}
        mapFileInputRef={{ current: null }}
        handleCreateNewMapForElement={vi.fn()}
        elementSearch=""
        setElementSearch={vi.fn()}
        selectedElementTypeFilter="All"
        setSelectedElementTypeFilter={vi.fn()}
        filteredCatalog={hoisted.campaignState.elementsCatalog}
        handleInsertMention={vi.fn()}
        setEditingModalElement={vi.fn()}
        setIsEditElementModalOpen={vi.fn()}
        onSwitchView={vi.fn()}
        universeState={hoisted.campaignState.universeState}
      />
    );

    const elemTitle = screen.getByText(LONG_ELEMENT_TITLE);
    assertNoTruncationClasses(elemTitle);
  });

  it('3. StoryElementsDrawer renders complete element names without truncation', () => {
    render(
      <StoryElementsDrawer
        showDrawer={true}
        setShowDrawer={vi.fn()}
        onSummonElement={vi.fn()}
        onInspectElement={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /All Elements/i }));
    const elemTitle = screen.getByText(LONG_ELEMENT_TITLE);
    assertNoTruncationClasses(elemTitle);
  });

  it('4. WeaverGraphTab renders complete names in multiselect list and canvas asset cards without truncation', () => {
    const { container } = render(
      <WeaverGraphTab activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    const cards = Array.from(container.querySelectorAll('.asset-graph-card'));
    const matchingCard = cards.find((c) => Boolean(c.querySelector(`[title="${LONG_ELEMENT_TITLE}"]`)));
    expect(matchingCard).toBeTruthy();
    const cardTitle = matchingCard.querySelector(`[title="${LONG_ELEMENT_TITLE}"]`);
    expect(cardTitle).toBeInTheDocument();
    assertNoTruncationClasses(cardTitle);

    fireEvent.click(screen.getByRole('button', { name: /Elements/i }));
    const picker = screen.getByRole('complementary', { name: /Asset Graph Element Selector/i });
    const pickerTitle = within(picker).getByText(LONG_ELEMENT_TITLE);
    assertNoTruncationClasses(pickerTitle);
  });

  it('5. GraphNodeCard renders complete scenario node titles without truncation', () => {
    render(
      <GraphNodeCard
        node={hoisted.campaignState.universeState.scenarios[0]}
        pos={{ x: 100, y: 100 }}
        onSelect={vi.fn()}
        onMouseDown={vi.fn()}
      />
    );

    const nodeTitle = screen.getByText(LONG_TITLE);
    assertNoTruncationClasses(nodeTitle);
  });

  it('6. ScenarioOutlinerRail Wiki Tree uses a block scroll container with pinned forge footer and non-shrinking category accordions', () => {
    render(
      <ScenarioOutlinerRail
        isTreeExpanded={true}
        outlinerTab="elements"
        setOutlinerTab={vi.fn()}
        elementsCatalog={hoisted.campaignState.elementsCatalog}
        activeScenarioId="sc_long_1"
        setActiveScenarioId={vi.fn()}
        handleOpenAddModal={vi.fn()}
        setEditingModalElement={vi.fn()}
        setIsEditElementModalOpen={vi.fn()}
        outlinerElementTypeFilter="All"
        setOutlinerElementTypeFilter={vi.fn()}
        searchFilter=""
        setSearchFilter={vi.fn()}
        scenarios={hoisted.campaignState.universeState.scenarios}
        handleDeleteElement={vi.fn()}
        moveStory={vi.fn()}
        reorderRelativeScenario={vi.fn()}
        filteredOutlinerElements={hoisted.campaignState.elementsCatalog}
        activeNode={hoisted.campaignState.universeState.scenarios[0]}
        handleInsertMention={vi.fn()}
        handleToggleLinkElement={vi.fn()}
        onSwitchView={vi.fn()}
      />
    );

    const scrollContainer = screen.getByTestId('outliner-elements-scroll');
    expect(scrollContainer).toHaveClass('overflow-y-auto', 'min-h-0');
    expect(scrollContainer).not.toHaveClass('flex-col');

    const forgeButton = screen.getByRole('button', { name: /Open Full Element Forge/i });
    expect(scrollContainer).not.toContainElement(forgeButton);

    const personasLabel = screen.getByText('Personas & NPCs');
    const categoryWrapper = personasLabel.closest('div.shrink-0');
    expect(categoryWrapper).toBeInTheDocument();
  });
});
