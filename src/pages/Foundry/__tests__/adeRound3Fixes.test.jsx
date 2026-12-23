import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, renderHook } from '@testing-library/react';

const {
  mockStepNpcPatrols,
  mockEvaluateSentryVision,
  mockVttEmit,
  mockBroadcastDoorToggle,
  mockSetStoryFlag,
  mockEvaluateStoryCondition,
  mockExecuteWithActions,
  mockUpdateMap,
  mockSetActiveMapId,
  mockSetActiveScenarioId
} = vi.hoisted(() => ({
  mockStepNpcPatrols: vi.fn((tokens) =>
    tokens.map((t, idx) => ({
      ...t,
      x: (t.x || 0) + 25 * (idx + 1),
      y: (t.y || 0) + 15 * (idx + 1),
      script: { ...(t.script || {}), currentWaypointIndex: 1, isReversing: false }
    }))
  ),
  mockEvaluateSentryVision: vi.fn(() => null),
  mockVttEmit: vi.fn(),
  mockBroadcastDoorToggle: vi.fn(),
  mockSetStoryFlag: vi.fn(),
  mockEvaluateStoryCondition: vi.fn(() => true),
  mockExecuteWithActions: vi.fn(async () => ({
    actions: [{ type: 'toggle_door', wallId: 'wall-airlock-1' }]
  })),
  mockUpdateMap: vi.fn(),
  mockSetActiveMapId: vi.fn(),
  mockSetActiveScenarioId: vi.fn()
}));

vi.mock('../../../services/reactiveVttService', () => ({
  stepNpcPatrols: mockStepNpcPatrols,
  evaluateSentryVision: mockEvaluateSentryVision
}));

vi.mock('../../../utils/vttEventBus', () => ({
  VttEventBus: {
    on: vi.fn(() => () => {}),
    emit: mockVttEmit
  }
}));

vi.mock('../../../services/audioService', () => ({
  AudioService: {
    playTerminalBeep: vi.fn(),
    playCriticalChime: vi.fn(),
    playDieRoll: vi.fn(),
    playHitImpact: vi.fn()
  }
}));

vi.mock('../../../services/vttMultiplayerSyncService', () => ({
  getVttMultiplayerSync: () => ({
    broadcastDoorToggle: mockBroadcastDoorToggle,
    broadcastTokenMove: vi.fn(),
    broadcastTokenVitals: vi.fn(),
    broadcastChatCard: vi.fn()
  })
}));

vi.mock('../../../services/proAudioMixerService', () => ({
  proAudioMixerService: {
    playCue: vi.fn(async () => {})
  }
}));

vi.mock('../../../engine/scripting/QuickJSSandbox', () => ({
  QuickJSSandbox: class {
    executeWithActions(...args) {
      return mockExecuteWithActions(...args);
    }
  }
}));

vi.mock('../../../pages/Foundry/store/adeStore', () => {
  const state = {
    storyFlags: {},
    setStoryFlag: mockSetStoryFlag,
    evaluateStoryCondition: mockEvaluateStoryCondition,
    openModal: vi.fn()
  };
  const hook = (selector) => (typeof selector === 'function' ? selector(state) : state);
  hook.getState = () => state;
  return { useADEStore: hook, useAdeStore: hook };
});

vi.mock('../../../pages/Foundry/Stage/stageStore', () => {
  const state = {
    stageManifest: null,
    updateEnvironment: vi.fn()
  };
  const hook = (selector) => (typeof selector === 'function' ? selector(state) : state);
  hook.getState = () => state;
  return { useStageStore: hook };
});

vi.mock('../../../engine/state/VolatileSharder.ts', () => {
  const state = {
    ephemeralData: {},
    updatePosition: vi.fn(),
    updatePositionsBatch: vi.fn(),
    loadStaticEntity: vi.fn(),
    removeEntity: vi.fn(),
    applyDamage: vi.fn(),
    addActiveEffect: vi.fn()
  };
  const hook = (selector) => (typeof selector === 'function' ? selector(state) : state);
  hook.getState = () => state;
  return { useEngineStore: hook };
});

vi.mock('../../../engine/state/VolatileSharder', () => {
  const state = {
    ephemeralData: {},
    updatePosition: vi.fn(),
    updatePositionsBatch: vi.fn(),
    loadStaticEntity: vi.fn(),
    removeEntity: vi.fn(),
    applyDamage: vi.fn(),
    addActiveEffect: vi.fn()
  };
  const hook = (selector) => (typeof selector === 'function' ? selector(state) : state);
  hook.getState = () => state;
  return { useEngineStore: hook };
});

vi.mock('../../../context/CampaignContext', () => {
  const state = () => ({
    universeState: { id: 'proj_r3', projectName: 'Round 3 Ops', maps: [] },
    maps: [],
    allMaps: [],
    activeStoryId: 'proj_r3',
    updateMap: mockUpdateMap,
    deleteMap: vi.fn(),
    isStoryReadOnly: false,
    isDirty: false,
    syncStatus: 'idle',
    lastSavedAt: null
  });
  return {
    useCampaign: state,
    useStory: state,
    useStoryActions: state,
    useCampaignStorage: state,
    useCampaignScenarios: state,
    useCampaignElements: state,
    useCampaignMaps: state,
    useCampaignLayers: state,
    formatExportFilename: (name) => `${name || 'export'}.json`
  };
});

vi.mock('../../../context/ToastContext', () => ({
  showToast: vi.fn()
}));

vi.mock('../../../context/ConfirmContext', () => ({
  useConfirm: () => vi.fn(async () => true)
}));

import { useStageRaycast } from '../../../components/VTT/stage/useStageRaycast';
import { useStageTriggerEngine } from '../../../components/VTT/stage/useStageTriggerEngine';
import { StageBreadcrumbTabs } from '../../../components/VTT/stage/StageBreadcrumbTabs';

describe('ADE Round 3 Regression Suite', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('useStageRaycast uses updatePositionsBatch once per patrol tick instead of N updatePosition calls', () => {
    vi.useFakeTimers();
    const updatePosition = vi.fn();
    const updatePositionsBatch = vi.fn();

    renderHook(() =>
      useStageRaycast({
        isMultiplayerSimActive: false,
        isSimulationPaused: false,
        currentMapTokens: [
          { id: 'patrol-1', x: 100, y: 100, script: { type: 'patrol', waypoints: [{ x: 100, y: 100 }, { x: 200, y: 200 }] } },
          { id: 'patrol-2', x: 300, y: 300, script: { type: 'patrol', waypoints: [{ x: 300, y: 300 }, { x: 400, y: 400 }] } }
        ],
        engineStore: { updatePosition, updatePositionsBatch }
      })
    );

    vi.advanceTimersByTime(1600);

    expect(updatePositionsBatch).toHaveBeenCalledTimes(1);
    expect(updatePositionsBatch.mock.calls[0][0]).toHaveLength(2);
    expect(updatePosition).not.toHaveBeenCalled();
  });

  it('useStageTriggerEngine toggles doors both open and closed via TOGGLE_DOOR and RUN_MACRO toggle_door', async () => {
    const compiledStage = {
      stageId: 'stage-door-test',
      anchors: [{ id: 'anc-door', kind: 'region', pos: { x: 100, y: 100, w: 80, h: 80 } }],
      triggers: [
        {
          id: 'trig-toggle-open',
          name: 'Toggle Airlock',
          anchorId: 'anc-door',
          on: 'manual',
          actions: [{ type: 'TOGGLE_DOOR', wallId: 'wall-airlock-1' }]
        },
        {
          id: 'trig-macro-door',
          name: 'Macro Toggle Airlock',
          anchorId: 'anc-door',
          on: 'manual',
          actions: [{ type: 'RUN_MACRO', macroId: 'macro-door' }]
        }
      ],
      macros: [{ id: 'macro-door', code: 'StageAPI.toggleDoor("wall-airlock-1")' }]
    };

    const currentMapClosed = {
      id: 'map-1',
      walls: [{ id: 'wall-airlock-1', isDynamic: true, isOpen: false }]
    };

    const { result, rerender } = renderHook(
      ({ mapObj }) =>
        useStageTriggerEngine({
          compiledStage,
          liveTokens: [],
          currentMap: mapObj,
          updateMap: mockUpdateMap,
          setActiveMapId: mockSetActiveMapId,
          setActiveScenarioId: mockSetActiveScenarioId,
          enabled: true
        }),
      { initialProps: { mapObj: currentMapClosed } }
    );

    // 1. Closed wall toggles -> open
    result.current.executeTrigger(compiledStage.triggers[0]);
    expect(mockVttEmit).toHaveBeenCalledWith(
      'stage-bulkhead-toggled',
      expect.objectContaining({ wallId: 'wall-airlock-1', isOpen: true, doorState: 'open' })
    );
    expect(mockBroadcastDoorToggle).toHaveBeenCalledWith('wall-airlock-1', true, 'open');

    // 2. Open wall toggles via RUN_MACRO -> closed
    vi.clearAllMocks();
    rerender({
      mapObj: { id: 'map-1', walls: [{ id: 'wall-airlock-1', isDynamic: true, isOpen: true }] }
    });
    result.current.executeTrigger(compiledStage.triggers[1]);
    await Promise.resolve();
    await Promise.resolve();

    expect(mockVttEmit).toHaveBeenCalledWith(
      'stage-bulkhead-toggled',
      expect.objectContaining({ wallId: 'wall-airlock-1', isOpen: false, doorState: 'closed' })
    );
    expect(mockBroadcastDoorToggle).toHaveBeenCalledWith('wall-airlock-1', false, 'closed');
  });

  it('StageBreadcrumbTabs exposes Chunk Studio button and emits open-chunk-studio', () => {
    render(
      <StageBreadcrumbTabs
        currentMapId="map-1"
        onSelectMap={vi.fn()}
        allMaps={[{ id: 'map-1', name: 'Sector 1', tokens: [], walls: [] }]}
        isArchitectRole={true}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /FILE/i }));
    const chunkBtn = screen.getByText(/Chunk Studio & Modular Builder/i);
    fireEvent.click(chunkBtn);

    expect(mockVttEmit).toHaveBeenCalledWith('open-chunk-studio');
  });
});
