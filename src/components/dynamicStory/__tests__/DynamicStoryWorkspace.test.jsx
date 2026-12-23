/**
 * @file DynamicStoryWorkspace.test.jsx
 * @description Integration & UI regression tests for ADE Dynamic Story:
 *   1. Top-tier ADENavRail workspace order: WEAVER -> ELEMENT FORGE -> DYNAMIC STORY -> MAP -> STAGE (no Interactive Play)
 *   2. DynamicStoryWorkspace mode toggle, OOC steering ephemerality, locked BASTION 2d10 gate into AIME,
 *      inline turn editing, Branch From Here isolation, Working Context Drawer edits, and ZERO writes to global DBM/Folio
 */

import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom/vitest';

const hoisted = vi.hoisted(() => ({
  generateContentMock: vi.fn(),
  saveEntryMock: vi.fn(),
  deleteEntryMock: vi.fn(),
  saveCurrentToRosterMock: vi.fn(),
  updateCharacterHealthMock: vi.fn(),
  applyVTTStatusConditionsMock: vi.fn(),
  updateStoryMock: vi.fn(),
  updateSavedElementMock: vi.fn(),
  deleteSavedElementMock: vi.fn(),
  adeState: {
    perspectiveMode: 'architect',
    isNavRailExpanded: true,
    activeElementType: 'Persona',
    activePropertySubcategory: 'all',
    activePersonaSource: 'all',
    activeMetaphysicsSubcategory: 'all',
    setActiveElementType: vi.fn(),
    setActivePropertySubcategory: vi.fn(),
    setActivePersonaSource: vi.fn(),
    setActiveMetaphysicsSubcategory: vi.fn()
  },
  campaignState: null,
  dbmState: null,
  folioState: null
}));

hoisted.campaignState = {
  universeState: {
    id: 'camp_ui_test',
    projectName: 'Relay Station Omega',
    scenarios: [
      {
        id: 'sc_dock_1',
        title: 'Docking Ring 4',
        type: 'Scene',
        content: 'Amber strobes sweep across the relay corridor.',
        fields: { readAloud: 'Amber strobes sweep across the relay corridor.' }
      }
    ],
    creativeState: {
      guidance: {
        genre: 'Hard Science Fantasy',
        tone: 'Taut Noir',
        pacing: 'Measured',
        pov: 'Third Person Limited'
      }
    }
  },
  elementsCatalog: [
    {
      id: 'el_persona_kestrel',
      title: 'Kestrel',
      type: 'Persona',
      scope: 'entity',
      triggers: ['Kestrel'],
      stickyTurns: 4,
      cooldown: 2,
      priority: 100,
      fields: { description: 'Signal broker guarding the relay key.' }
    }
  ],
  activeScenarioId: 'sc_dock_1',
  setActiveScenarioId: vi.fn(),
  updateStory: hoisted.updateStoryMock,
  updateSavedElement: hoisted.updateSavedElementMock,
  deleteSavedElement: hoisted.deleteSavedElementMock,
  isStoryReadOnly: false
};

hoisted.dbmState = {
  dbData: {},
  saveEntry: hoisted.saveEntryMock,
  deleteEntry: hoisted.deleteEntryMock
};

hoisted.folioState = {
  roster: [],
  personaRoster: [],
  saveCurrentToRoster: hoisted.saveCurrentToRosterMock,
  updateCharacterHealth: hoisted.updateCharacterHealthMock,
  applyVTTStatusConditions: hoisted.applyVTTStatusConditionsMock
};

vi.mock('../../../firebase', () => ({
  db: {},
  auth: { currentUser: null }
}));

vi.mock('../../../utils/cortexAdeAssetBridge', () => ({
  buildUnifiedAdeCatalog: () => []
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn(),
    playCombatHit: vi.fn()
  }
}));

vi.mock('../../../services/aimeService.js', () => ({
  generateContent: (...args) => hoisted.generateContentMock(...args)
}));

vi.mock('../../../context/CampaignContext', () => ({
  useCampaign: () => hoisted.campaignState,
  useStory: () => hoisted.campaignState,
  useStoryActions: () => hoisted.campaignState,
  useCampaignStorage: () => hoisted.campaignState,
  useCampaignScenarios: () => hoisted.campaignState,
  useCampaignElements: () => hoisted.campaignState,
  useCampaignMaps: () => hoisted.campaignState,
  useCampaignLayers: () => hoisted.campaignState
}));

vi.mock('../../../context/DBMContext', () => ({
  useDBM: () => hoisted.dbmState,
  useDBMCatalog: () => hoisted.dbmState,
  useDBMNav: () => hoisted.dbmState
}));

vi.mock('../../../context/FolioContext', () => ({
  useFolio: () => hoisted.folioState,
  useFolioIdentity: () => hoisted.folioState,
  useFolioInventory: () => hoisted.folioState
}));

vi.mock('../../../pages/Foundry/store/adeStore', () => ({
  evaluateConditionExpression: () => true,
  useAdeStore: Object.assign(
    (selector) => (typeof selector === 'function' ? selector(hoisted.adeState) : hoisted.adeState),
    {
      getState: () => hoisted.adeState
    }
  )
}));

import ADENavRail from '../../../pages/Foundry/StoryModule/ADENavRail';
import DynamicStoryWorkspace from '../DynamicStoryWorkspace';
import { assembleWorkingContext, buildPartitionedStoryPrompt } from '../../../engine/story/workingContextAssembler.ts';
import { resolveNarrativeLayerStack } from '../../../utils/narrativeLayerGraph.js';

describe('ADE Dynamic Story — Navigation & Bicameral Workspace', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    hoisted.generateContentMock.mockResolvedValue(
      'Kestrel: [whispers] (tucks the relay key deeper) You can inspect the manifest, nothing more.'
    );
  });

  afterEach(() => {
    cleanup();
  });

  it('1. ADENavRail orders grouped Build/Run workspaces (WEAVER -> ELEMENTS -> GRAPH -> MAP, STAGE -> DYNAMIC) without Interactive Play', () => {
    const onSwitchView = vi.fn();
    render(
      <MemoryRouter>
        <ADENavRail
          activeView="dynamicStory"
          onSwitchView={onSwitchView}
          isMobileOpen={true}
        />
      </MemoryRouter>
    );

    const rail = screen.getByRole('navigation', { name: 'ADE Studio Navigation Rail' });
    const fullText = rail.textContent || '';

    const idxWeaver = fullText.indexOf('WEAVER');
    const idxElements = fullText.indexOf('ELEMENTS');
    const idxGraph = fullText.indexOf('GRAPH');
    const idxMap = fullText.indexOf('MAP');
    const idxStage = fullText.indexOf('STAGE');
    const idxDynamic = fullText.indexOf('DYNAMIC');

    expect(idxWeaver).toBeGreaterThan(-1);
    expect(idxElements).toBeGreaterThan(idxWeaver);
    expect(idxGraph).toBeGreaterThan(idxElements);
    expect(idxMap).toBeGreaterThan(idxGraph);
    expect(idxStage).toBeGreaterThan(idxMap);
    expect(idxDynamic).toBeGreaterThan(idxStage);
    expect(screen.queryByText('Interactive Play')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('DYNAMIC'));
    expect(onSwitchView).toHaveBeenCalledWith('dynamicStory');
  });

  it('2. DynamicStoryWorkspace gates AIME behind BASTION, isolates OOC steering & branches, edits Working Context, and makes zero global SSOT writes', async () => {
    render(<DynamicStoryWorkspace />);

    // Verify Working Context Drawer is visible with standalone working copy lock & 25% lore budget
    expect(screen.getByTestId('working-context-drawer')).toBeInTheDocument();
    expect(screen.getByText(/STANDALONE WORKING COPY/i)).toBeInTheDocument();
    expect(screen.getByTestId('lore-budget-readout')).toBeInTheDocument();

    // Switch mode to Action, enter OOC steering + player action mentioning Kestrel
    fireEvent.click(screen.getByRole('button', { name: 'Action' }));
    fireEvent.change(screen.getByLabelText('OOC Steering'), {
      target: { value: 'Conceal the damaged relay key.' }
    });
    fireEvent.change(screen.getByLabelText('Dynamic Story Input'), {
      target: { value: 'I persuade Kestrel to unlock the relay hatch.' }
    });

    fireEvent.click(screen.getByRole('button', { name: /Execute Turn/i }));

    await waitFor(() => {
      expect(hoisted.generateContentMock).toHaveBeenCalledTimes(1);
    });

    const [sentPrompt, sentOpts] = hoisted.generateContentMock.mock.calls[0];
    expect(sentPrompt).toContain('LOCKED BASTION MECHANICAL RESOLUTION');
    expect(sentPrompt).toContain('SYSTEM STRUCTURAL MANDATE');
    expect(sentPrompt).toContain('Conceal the damaged relay key.');
    expect(sentOpts.systemInstruction).toContain('ROLE 1: AIME-Narrator');
    expect(sentOpts.systemInstruction).toContain('ROLE 2: Gem-NPC');
    expect(sentOpts.systemInstruction).toContain('ROLE 3: Gem-Director');

    // Both Turn 1 (Player) and Turn 2 (AIME) appear; OOC steering is cleared & absent from canon
    expect(screen.getByTestId('story-turn-1')).toBeInTheDocument();
    expect(screen.getByTestId('story-turn-2')).toBeInTheDocument();
    expect(screen.getByTestId('story-turn-1').textContent).not.toContain('Conceal the damaged relay key.');
    expect(screen.getByLabelText('OOC Steering').value).toBe('');

    // Edit Turn 2 inline and Branch From Here
    const editButtons = screen.getAllByRole('button', { name: 'Edit' });
    fireEvent.click(editButtons[1]);
    fireEvent.change(screen.getByLabelText('Edit Turn 2'), {
      target: { value: 'Kestrel: [sighs] Fine, the relay key is in locker 4.' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save Edit' }));
    expect(screen.getByTestId('story-turn-2').textContent).toContain('locker 4');

    const branchButtons = screen.getAllByRole('button', { name: 'Branch From Here' });
    fireEvent.click(branchButtons[0]);
    expect(screen.getByText(/Branched isolated timeline from Turn 1/i)).toBeInTheDocument();

    // Adjust a Scene Meter in the Working Context Drawer
    fireEvent.click(screen.getByRole('button', { name: 'Increase Threat Clock' }));

    // Zero writes to global DBM, Persona Folio, or global story element SSOT
    expect(hoisted.saveEntryMock).not.toHaveBeenCalled();
    expect(hoisted.deleteEntryMock).not.toHaveBeenCalled();
    expect(hoisted.saveCurrentToRosterMock).not.toHaveBeenCalled();
    expect(hoisted.updateCharacterHealthMock).not.toHaveBeenCalled();
    expect(hoisted.applyVTTStatusConditionsMock).not.toHaveBeenCalled();
    expect(hoisted.updateSavedElementMock).not.toHaveBeenCalled();
    expect(hoisted.deleteSavedElementMock).not.toHaveBeenCalled();
  });

  it('3. assembleWorkingContext weights self > down > side > up within 25% budget and injects layer stack summary into prompt', () => {
    const univ = {
      id: 'story_univ',
      projectName: 'Tangent Universe',
      narrativeLayers: { scaleTier: 'universe', realmType: 'prime', layerAxioms: 'Void jump requires beacon lock.' }
    };
    const dream = {
      id: 'story_dream',
      projectName: 'Dream Veil',
      narrativeLayers: { scaleTier: 'dimension', realmType: 'dream', layerAxioms: 'Thoughts reshape corridors.' }
    };
    const city = {
      id: 'story_city',
      projectName: 'Spire City',
      narrativeLayers: {
        scaleTier: 'city',
        realmType: 'prime',
        parentStoryId: 'story_univ',
        parallelLayers: [{ storyId: 'story_dream', relation: 'dimension', realmType: 'dream', active: true }]
      }
    };
    const layerStack = resolveNarrativeLayerStack(city, [univ, dream, city]);

    const workingCopies = [
      {
        id: 'wc_up',
        sourceElementId: 'el_up',
        title: 'Beacon Axiom',
        type: 'Custom',
        scope: 'entity',
        triggers: ['corridor'],
        priority: 50,
        layerDirection: 'up',
        sourceLayerTitle: 'Tangent Universe',
        sourceLayerScale: 'universe',
        layerPriorityOffset: -10,
        fields: { description: 'Global beacon rule.' }
      },
      {
        id: 'wc_side',
        sourceElementId: 'el_side',
        title: 'Dream Echo',
        type: 'Custom',
        scope: 'entity',
        triggers: ['corridor'],
        priority: 50,
        layerDirection: 'side',
        sourceLayerTitle: 'Dream Veil',
        sourceLayerRealm: 'dream',
        layerPriorityOffset: -6,
        fields: { description: 'Dream echo shimmer.' }
      },
      {
        id: 'wc_self',
        sourceElementId: 'el_self',
        title: 'Corridor Guard',
        type: 'Persona',
        scope: 'entity',
        triggers: ['corridor'],
        priority: 50,
        layerDirection: 'self',
        sourceLayerTitle: 'Spire City',
        layerPriorityOffset: 0,
        fields: { description: 'Local Spire sentinel.' }
      }
    ];

    const { payload } = assembleWorkingContext({
      campaignId: 'story_city',
      playerInput: 'I step into the corridor.',
      workingCopies,
      layerStack,
      activeContextBudgetTokens: 2000
    });

    expect(payload.tokenBudget.maxLoreTokens).toBe(500);
    expect(payload.tokenBudget.loreTokensUsed).toBeLessThanOrEqual(500);
    expect(payload.activeElements.map((e) => e.assetId)).toEqual(['el_self', 'el_side', 'el_up']);

    const promptSpec = buildPartitionedStoryPrompt(payload, {
      playerInput: 'I step into the corridor.',
      sceneTitle: 'Spire Corridor'
    });
    expect(promptSpec.userPrompt).toContain('NARRATIVE LAYER STACK & ACTIVE REALMS');
    expect(promptSpec.userPrompt).toContain('Void jump requires beacon lock.');
    expect(promptSpec.userPrompt).toContain('layer=side (Dream Veil)');

    const filtered = assembleWorkingContext({
      campaignId: 'story_city',
      playerInput: 'I step into the corridor.',
      workingCopies,
      layerStack,
      layerFilters: { up: false, side: true, down: true }
    });
    expect(filtered.payload.activeElements.some((e) => e.assetId === 'el_up')).toBe(false);
    expect(filtered.payload.activeElements.some((e) => e.assetId === 'el_side')).toBe(true);
  });
});
