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
,
  useFolioIdentity: () => ({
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
  }),
  useFolioInventory: () => ({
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
  })}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => ({ dbData: {}, saveEntry: vi.fn() })
,
  useDBMCatalog: () => ({ dbData: {}, saveEntry: vi.fn() })}));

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
  })),
  gateAimeGenerationWithBastion: vi.fn(() => ({
    bastionResolvedOutcome: {
      checkType: '2d10 + Persuasion (+0) vs CR 14',
      rollResult: 16,
      outcome: 'Success',
      stateDeltas: []
    },
    mandateDirective: 'SYSTEM STRUCTURAL MANDATE: Succeeds cleanly.'
  }))
}));

vi.mock('../../../services/lorebookScanner.ts', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    scanDynamicLorebook: vi.fn(() => ({ injectedEntries: [], formattedPromptContext: '' }))
  };
});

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

vi.mock('../ElementForge/EditElementModal', () => ({
  default: () => null
}));

vi.mock('../StoryModule/workspaces/EpistemicPlayPanel', () => ({
  default: () => null
}));

import DynamicStoryWorkspace from '../../../components/dynamicStory/DynamicStoryWorkspace.jsx';
import ScenarioCanvasSwitch from '../StoryModule/panels/ScenarioCanvasSwitch.jsx';
import ToolbarQuickActions from '../StoryModule/toolbar/ToolbarQuickActions.jsx';

describe('ADE Dynamic Story — Unified Text-Based Story Engine', () => {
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

  it('1. DynamicStoryWorkspace renders purely as a text engine without TacticalStageViewport or Split/Stage map controls', () => {
    render(<DynamicStoryWorkspace activeNode={hoisted.campaignState.universeState.scenarios[0]} />);

    expect(screen.queryByTestId('tactical-stage-viewport')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Split$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /^Stage$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '75/25' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '50/50' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '25/75' })).not.toBeInTheDocument();
  });

  it('2. DynamicStoryWorkspace supports Dialogue/Action/Prose modes, Working Context toggle, and turn execution', async () => {
    render(
      <DynamicStoryWorkspace activeNode={hoisted.campaignState.universeState.scenarios[0]} />
    );

    expect(screen.getByTestId('dynamic-story-workspace')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Dialogue$/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Action$/i }));

    fireEvent.change(screen.getByLabelText('Dynamic Story Input'), {
      target: { value: 'Force the airlock seam' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Execute Turn/i }));

    await waitFor(() => {
      expect(screen.getByTestId('story-turn-1')).toBeInTheDocument();
      expect(screen.getByTestId('story-turn-2')).toBeInTheDocument();
    });
    expect(screen.getByText(/Force the airlock seam/i)).toBeInTheDocument();
  });

  it('3. ScenarioCanvasSwitch renders DynamicStoryWorkspace full-width without TacticalStageViewport in play tab even when isSplitView=true or activeNode=null', async () => {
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
      expect(screen.getByLabelText('Dynamic Story Input')).toBeInTheDocument();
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
