/**
 * @file interactivePlayTextEngine.test.jsx
 * @description Regression suite verifying ADE Interactive Play operates as a clean
 * text-based interactive story engine without map/TacticalStageViewport/split clutter:
 *   1. InteractiveStoryStudio renders without TacticalStageViewport or Split/Stage/ratio controls
 *   2. InteractiveStoryStudio switches between Story and Book reading modes, collapses Vitals & Modifiers in <details>, and exposes Begin Scene
 *   3. ScenarioCanvasSwitch renders InteractiveStoryStudio full-width without TacticalStageViewport when scenarioWorkspaceTab="play" even when isSplitView=true or activeNode=null
 *   4. ToolbarQuickActions hides Split and COCKPIT buttons in Interactive Play while keeping them in Story Weaver (write)
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  navigateMock: vi.fn(),
  streamContentMock: vi.fn(async ({ onChunk }) => {
    const payload = JSON.stringify({
      narrative: 'Emergency bulkheads groan as amber warning strobes sweep the corridor.',
      gate: {
        prompt: 'What is the operator next move?',
        options: [
          { id: '1', text: 'Force the airlock seam', skillCheck: 'Might CR 12' },
          { id: '2', text: 'Bypass the access relay', skillCheck: 'Slicing CR 13' },
          { id: '3', text: 'Listen for patrol footsteps', skillCheck: 'Alertness CR 11' }
        ]
      }
    });
    onChunk?.(payload);
    return payload;
  }),
  campaignState: {
    universeState: {
      id: 'story_text_play',
      projectName: 'Orbital Drift',
      scenarios: [
        {
          id: 'sc_1',
          title: 'Docking Bay 7',
          type: 'Scene',
          content: '<p>Frost clings to the pressurized hatch.</p>',
          fields: { readAloud: 'Frost clings to the pressurized hatch.' },
          children: []
        }
      ],
      maps: [{ id: 'map_1', title: 'Docking Grid' }],
      creativeState: { gems: [] },
      galleryModifiers: []
    },
    elementsCatalog: [],
    updateStory: vi.fn(),
    setActiveScenarioId: vi.fn(),
    getActiveGemsText: vi.fn(() => 'Hard Sci-Fi'),
    updateSavedElement: vi.fn(),
    deleteSavedElement: vi.fn(),
    isStoryReadOnly: false
  },
  adeState: {
    studioMode: 'development',
    perspectiveMode: 'architect',
    storyFlags: {},
    lorebookConfig: { maxTokens: 1200, maxRecursionPasses: 3 },
    modals: { floatingAime: false },
    viewportSplit: 'side_by_side',
    setViewportSplit: vi.fn(),
    setModal: vi.fn(),
    setStoryFlag: vi.fn()
  }
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => hoisted.navigateMock
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn(),
    playCombatHit: vi.fn(),
    startAmbientDrone: vi.fn(),
    stopAmbientDrone: vi.fn()
  }
}));

vi.mock('../../../context/CampaignContext', () => ({
  useCampaign: () => hoisted.campaignState,
  useStory: () => hoisted.campaignState
}));

vi.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({ isAdmin: false, currentUser: null, userHandle: 'operator' })
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => ({
    roster: [
      {
        'character-doc-id': 'op_1',
        'char-name': 'Kira Vale',
        'char-species': 'Human',
        'char-archetype': 'Vanguard',
        current_health: 28,
        max_health: 30,
        current_vitality: 25,
        max_vitality: 30,
        'current-shields': 15,
        'max-shields': 15
      }
    ],
    characterData: {
      'character-doc-id': 'op_1',
      'char-name': 'Kira Vale',
      'char-species': 'Human',
      'char-archetype': 'Vanguard',
      current_health: 28,
      max_health: 30,
      current_vitality: 25,
      max_vitality: 30,
      'current-shields': 15,
      'max-shields': 15
    },
    applyVTTStatusConditions: vi.fn(),
    recordTrackedModification: vi.fn(),
    updateCharacterHealth: vi.fn(),
    updateCharacterVitality: vi.fn(),
    updateCharacterStructure: vi.fn(),
    saveCurrentToRoster: vi.fn()
  })
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: {}, saveEntry: vi.fn() })
}));

vi.mock('../../../context/ConfirmContext', () => ({
  showConfirm: vi.fn(async () => true)
}));

vi.mock('../../../services/aimeService.js', () => ({
  streamContent: (...args) => hoisted.streamContentMock(...args),
  generateContent: vi.fn(async () => 'No anomalies detected.'),
  calculateVramTelemetry: vi.fn(() => ({ badge: 'AUTO LOD', fits8GbVram: true, gqaSavingsMb: 120 }))
}));

vi.mock('../../../services/ade/adeEngineBridge.ts', () => ({
  adjudicateActionCheck: vi.fn(() => ({
    systemIntent: 'EXECUTE_SUCCESS',
    diceSummary: { formula: '2d10 (7+6=13) + Mod 6 = 19 vs CR 12' },
    narrativeBounds: { prescribedOutcome: 'Succeeds cleanly.', requiredSensoryCues: [] },
    mechanicalOutcomes: {}
  }))
}));

vi.mock('../../../services/lorebookScanner.ts', () => ({
  scanDynamicLorebook: vi.fn(() => ({ injectedEntries: [], formattedPromptContext: '' }))
}));

vi.mock('../store/adeStore', () => {
  const hook = (selector) => (typeof selector === 'function' ? selector(hoisted.adeState) : hoisted.adeState);
  hook.getState = () => hoisted.adeState;
  return {
    useAdeStore: hook,
    useADEStore: hook,
    evaluateConditionExpression: () => true
  };
});

vi.mock('../store/adeStore.ts', () => {
  const hook = (selector) => (typeof selector === 'function' ? selector(hoisted.adeState) : hoisted.adeState);
  hook.getState = () => hoisted.adeState;
  return {
    useAdeStore: hook,
    useADEStore: hook,
    evaluateConditionExpression: () => true
  };
});

vi.mock('../StoryModule/panels/TacticalStageViewport', () => ({
  default: () => <div data-testid="tactical-stage-viewport">TacticalStageViewport</div>
}));

vi.mock('../Weaver/WeaverWorkspace', () => ({
  default: () => <div data-testid="weaver-workspace">WeaverWorkspace</div>
}));

vi.mock('../StoryModule/workspaces/OsrControlPanelDeck', () => ({
  default: () => <div data-testid="osr-deck">OsrControlPanelDeck</div>
}));

vi.mock('../StoryModule/panels/LorebookDossierModal', () => ({
  default: () => null
}));

vi.mock('../ElementForge/EditElementModal', () => ({
  default: () => null
}));

import { InteractiveStoryStudio } from '../StoryModule/workspaces/InteractiveStoryStudio.jsx';
import ScenarioCanvasSwitch from '../StoryModule/panels/ScenarioCanvasSwitch.jsx';
import ToolbarQuickActions from '../StoryModule/toolbar/ToolbarQuickActions.jsx';

describe('ADE Interactive Play — Text-Based Interactive Story Engine', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
    hoisted.adeState.perspectiveMode = 'architect';
    hoisted.campaignState.isStoryReadOnly = false;
  });

  afterEach(() => {
    cleanup();
  });

  it('1. InteractiveStoryStudio renders purely as a text engine without TacticalStageViewport or Split/Stage map controls', () => {
    render(<InteractiveStoryStudio activeNode={hoisted.campaignState.universeState.scenarios[0]} />);

    expect(screen.queryByTestId('tactical-stage-viewport')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Split$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Stage$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '75/25' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '50/50' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '25/75' })).not.toBeInTheDocument();
  });

  it('2. InteractiveStoryStudio switches Story/Book modes, collapses Vitals & Modifiers by default, and advances on Begin Scene', async () => {
    const { container } = render(
      <InteractiveStoryStudio activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    const detailsEl = container.querySelector('details');
    expect(detailsEl).toBeInTheDocument();
    expect(detailsEl.open).toBe(false);
    expect(screen.getByText(/Vitals & Modifiers/i)).toBeInTheDocument();

    // Switch to Book reading mode and back to Story reading mode
    fireEvent.click(screen.getByRole('button', { name: /^Book$/i }));
    expect(screen.getByText(/Chapter Opening Briefing/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Story$/i }));
    const beginBtn = screen.getByRole('button', { name: /Begin Scene/i });
    expect(beginBtn).toBeInTheDocument();

    fireEvent.click(beginBtn);
    await waitFor(() => {
      expect(screen.getByText(/Emergency bulkheads groan/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Force the airlock seam/i)).toBeInTheDocument();
  });

  it('3. ScenarioCanvasSwitch renders Interactive Play full-width without TacticalStageViewport in play tab even when isSplitView=true or activeNode=null', async () => {
    const { rerender } = render(
      <ScenarioCanvasSwitch
        activeNode={hoisted.campaignState.universeState.scenarios[0]}
        scenarioWorkspaceTab="play"
        setScenarioWorkspaceTab={vi.fn()}
        isSplitView={true}
        setIsSplitView={vi.fn()}
        perspectiveMode="architect"
        universeState={hoisted.campaignState.universeState}
        setActiveScenarioId={vi.fn()}
        allAvailableMaps={[]}
      />
    );

    expect(screen.getByTestId('weaver-workspace')).toBeInTheDocument();
    expect(screen.queryByTestId('tactical-stage-viewport')).not.toBeInTheDocument();

    rerender(
      <ScenarioCanvasSwitch
        activeNode={null}
        scenarioWorkspaceTab="play"
        setScenarioWorkspaceTab={vi.fn()}
        isSplitView={true}
        setIsSplitView={vi.fn()}
        perspectiveMode="architect"
        universeState={hoisted.campaignState.universeState}
        setActiveScenarioId={vi.fn()}
        allAvailableMaps={[]}
      />
    );

    await waitFor(() => {
      expect(screen.getByPlaceholderText('Declare operator action...')).toBeInTheDocument();
    });
    expect(screen.queryByTestId('tactical-stage-viewport')).not.toBeInTheDocument();
  });

  it('4. ToolbarQuickActions hides Split and COCKPIT buttons in Interactive Play but shows them in Story Weaver write mode', () => {
    const { rerender } = render(
      <ToolbarQuickActions
        activeView="scenarios"
        scenarioWorkspaceTab="play"
        isSplitView={false}
        setIsSplitView={vi.fn()}
        isRightDockOpen={true}
        onToggleRightDock={vi.fn()}
      />
    );

    expect(screen.queryByTitle(/Dual-Pane Split/i)).not.toBeInTheDocument();
    expect(screen.queryByTitle(/Cockpit Dock/i)).not.toBeInTheDocument();

    rerender(
      <ToolbarQuickActions
        activeView="scenarios"
        scenarioWorkspaceTab="write"
        isSplitView={false}
        setIsSplitView={vi.fn()}
        isRightDockOpen={true}
        onToggleRightDock={vi.fn()}
      />
    );

    expect(screen.getByTitle(/Dual-Pane Split/i)).toBeInTheDocument();
    expect(screen.getByTitle(/Cockpit Dock/i)).toBeInTheDocument();
  });
});
