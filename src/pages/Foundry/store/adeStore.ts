/**
 * @file adeStore.ts
 * @description Centralized Zustand state store for the Adventure Development Environment (ADE).
 * Manages studio mode (Development vs Running Live), viewport split configuration,
 * guide rail sections, workspace views, tabs, cockpit decks, and active modal overlays.
 * Enhanced with devtools and persist middleware for persistent user layout preferences.
 */

import { create } from 'zustand';
import { devtools, persist, createJSONStorage } from 'zustand/middleware';
import type { AdeElementRecord, AdePreflightTelemetry } from '../../../types/ade';
import type { GuidedEditorMode } from '../../../types/guidedForge';
import { STORAGE_KEYS } from '../../../constants/storageKeys.ts';

export type StudioMode = 'development' | 'live_session';
export type PerspectiveMode = 'architect' | 'operator';
export type AdePillar = 'mission_control' | 'narrative' | 'dynamic_story' | 'stage' | 'maps' | 'scripts' | 'assets' | 'live_director';
export type AdeView = 'mission_control' | 'scenarios' | 'dynamicStory' | 'stage' | 'control-panel' | 'interactive' | 'graph' | 'gallery' | 'elements' | 'catalog' | 'map' | 'scripts';

/**
 * Derives the canonical ADE pillar corresponding to an active ADE workspace view.
 */
export function derivePillarForView(view: AdeView): AdePillar {
  switch (view) {
    case 'mission_control':
      return 'mission_control';
    case 'scenarios':
    case 'graph':
      return 'narrative';
    case 'dynamicStory':
    case 'interactive':
      return 'dynamic_story';
    case 'stage':
      return 'stage';
    case 'map':
      return 'maps';
    case 'scripts':
      return 'scripts';
    case 'elements':
    case 'gallery':
    case 'catalog':
      return 'assets';
    case 'control-panel':
      return 'live_director';
    default:
      return 'mission_control';
  }
}
export type GraphScopeMode = 'active_scene' | 'connected' | 'selected';
export type ViewportSplit = 'side_by_side' | 'canvas_only' | 'story_only' | 'story_full' | 'canvas_full';
export type WeaverWorkspaceTab = 'write' | 'brainstorm' | 'gems' | 'elements' | 'graph' | 'play' | 'weaver' | 'manuscript' | 'outline' | 'genesis' | 'tactical' | 'stage' | 'interactive' | 'gallery';
export type StoryWorkspaceTab = WeaverWorkspaceTab;
export type StageWorkspaceTab = 'setup' | 'anchors' | 'flow' | 'environment' | 'encounters' | 'scripts' | 'run';
export type CockpitDeck = 'inspector' | 'tactical' | 'elements' | 'aime';
export type CronicleDeckMode = 'living_memory' | 'scratchbook';
export type ElementSeedTab = 'spark' | 'blueprint' | 'dbm';

export type AdeModalKey = 
  | 'catalog'
  | 'gems'
  | 'cronicle'
  | 'compiler'
  | 'guide'
  | 'settings'
  | 'extractor'
  | 'editElement'
  | 'print'
  | 'artistHub'
  | 'floatingAime'
  | 'moduleExport'
  | 'moduleImport'
  | 'commandPalette'
  | 'layers';

export type PreflightTelemetry = AdePreflightTelemetry;

export interface StoryFlagRecord {
  key: string;
  value: boolean | number | string;
  scope: 'global' | 'scenario' | 'operative';
  scenarioId?: string;
  lastUpdated: number;
}

export interface LorebookConfig {
  maxTokens: number;             // Configurable lore injection ceiling (default 1200)
  maxRecursionPasses: number;    // Capped at 1 to 3 passes (default 3)
  enableRecursiveScanning: boolean;
  enablePrefixCaching: boolean;
  includeUpLayers?: boolean;
  includeSideLayers?: boolean;
  includeDownLayers?: boolean;
  layerPriorityModifiers?: {
    self: number;
    down: number;
    side: number;
    up: number;
  };
}

export interface ADEStoreState {
  studioMode: StudioMode;
  perspectiveMode: PerspectiveMode;
  activePillar: AdePillar;
  activeView: AdeView;
  storyWorkspaceTab: StoryWorkspaceTab;
  stageWorkspaceTab: StageWorkspaceTab;
  activeElementType: string;
  activePropertySubcategory: string;
  activePersonaSource: string;
  activeMetaphysicsSubcategory: string;
  viewportSplit: ViewportSplit;
  activeCockpitDeck: CockpitDeck;
  isDrawerOpen: boolean;
  isNavRailExpanded: boolean;
  isTreeExpanded: boolean;
  isRightDockOpen: boolean;
  isSplitView: boolean;
  graphScopeMode: GraphScopeMode;
  graphSelectedIdsByStory: Record<string, string[]>;
  editingElement: AdeElementRecord | null;
  elementEditorMode: GuidedEditorMode;
  elementEditorInitialSeed: ElementSeedTab | null;
  cronicleInitialMode: CronicleDeckMode;
  preflightTelemetry: PreflightTelemetry;
  modals: Record<AdeModalKey, boolean>;
  pendingAimePrefillPrompt: string | null;

  // Story Flag Ledger & Dynamic Lorebook Architecture
  activeStoryScopeId: string;
  storyFlagsByStory: Record<string, Record<string, StoryFlagRecord>>;
  storyFlags: Record<string, StoryFlagRecord>;
  lorebookConfig: LorebookConfig;

  // Actions
  setStudioMode: (mode: StudioMode) => void;
  setPerspectiveMode: (mode: PerspectiveMode) => void;
  togglePerspectiveMode: () => void;
  setActivePillar: (pillar: AdePillar) => void;
  setActiveView: (view: AdeView) => void;
  setStoryWorkspaceTab: (tab: StoryWorkspaceTab) => void;
  setStageWorkspaceTab: (tab: StageWorkspaceTab) => void;
  setActiveElementType: (type: string) => void;
  setActivePropertySubcategory: (subcat: string) => void;
  setActivePersonaSource: (source: string) => void;
  setActiveMetaphysicsSubcategory: (subcat: string) => void;
  setViewportSplit: (split: ViewportSplit) => void;
  setActiveCockpitDeck: (deck: CockpitDeck) => void;
  setIsDrawerOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  toggleDrawer: () => void;
  setIsNavRailExpanded: (val: boolean | ((prev: boolean) => boolean)) => void;
  toggleNavRailExpanded: () => void;
  setIsTreeExpanded: (val: boolean | ((prev: boolean) => boolean)) => void;
  toggleTreeExpanded: () => void;
  setIsRightDockOpen: (val: boolean | ((prev: boolean) => boolean)) => void;
  toggleRightDock: () => void;
  setIsSplitView: (val: boolean | ((prev: boolean) => boolean)) => void;
  toggleSplitView: () => void;
  setGraphScopeMode: (mode: GraphScopeMode) => void;
  setGraphSelectedIdsForStory: (storyId: string | null | undefined, ids: string[]) => void;
  setEditingElement: (element: AdeElementRecord | null) => void;
  setElementEditorMode: (mode: GuidedEditorMode) => void;
  openGuidedElementCreator: (options?: {
    element?: AdeElementRecord | null;
    type?: string;
    mode?: GuidedEditorMode;
    seedTab?: ElementSeedTab | null;
  }) => void;
  setCronicleInitialMode: (mode: CronicleDeckMode) => void;
  setPreflightTelemetry: (telemetry: PreflightTelemetry) => void;
  setModal: (key: AdeModalKey, open: boolean) => void;
  toggleModal: (key: AdeModalKey) => void;
  closeAllModals: () => void;
  setPendingAimePrefillPrompt: (prompt: string | null) => void;
  consumePendingAimePrefillPrompt: () => string | null;

  // Story Flag Ledger & Dynamic Lorebook Actions
  setStoryScope: (storyId?: string | null) => void;
  setStoryFlag: (key: string, value: boolean | number | string, scope?: 'global' | 'scenario' | 'operative', scenarioId?: string) => void;
  getStoryFlag: (key: string, defaultValue?: any) => any;
  incrementStoryFlag: (key: string, delta?: number) => void;
  removeStoryFlag: (key: string) => void;
  resetScenarioFlags: (scenarioId: string) => void;
  clearActiveStoryFlags: (storyId?: string | null) => void;
  evaluateStoryCondition: (conditionExpr?: string) => boolean;
  setLorebookConfig: (config: Partial<LorebookConfig>) => void;
}

/**
 * Safely evaluates story condition expressions against active story flags without eval.
 */
export function evaluateConditionExpression(
  expr: string | undefined | null,
  flags: Record<string, StoryFlagRecord> | Record<string, any> = {}
): boolean {
  if (!expr || typeof expr !== 'string' || !expr.trim()) return true;

  const trimmed = expr.trim();

  // Logical disjunction (||)
  if (trimmed.includes('||')) {
    const parts = trimmed.split('||');
    return parts.some(p => evaluateConditionExpression(p, flags));
  }

  // Logical conjunction (&&)
  if (trimmed.includes('&&')) {
    const parts = trimmed.split('&&');
    return parts.every(p => evaluateConditionExpression(p, flags));
  }

  // Comparison operators: ===, ==, !==, !=, >=, <=, >, <
  const compRegex = /^\s*([a-zA-Z0-9_.-]+)\s*(===|==|!==|!=|>=|<=|>|<)\s*(.+?)\s*$/;
  const match = trimmed.match(compRegex);

  if (match) {
    const [, leftKey = '', op = '==', rawRight = ''] = match;
    if (!leftKey) return false;
    const flagEntry = flags[leftKey];
    const leftVal = flagEntry !== undefined 
      ? (typeof flagEntry === 'object' && flagEntry !== null && 'value' in flagEntry ? flagEntry.value : flagEntry) 
      : undefined;

    let rightVal: any = rawRight.trim();
    if (rightVal === 'true') rightVal = true;
    else if (rightVal === 'false') rightVal = false;
    else if (rightVal === 'null' || rightVal === 'undefined') rightVal = undefined;
    else if (!isNaN(Number(rightVal)) && !rightVal.startsWith('"') && !rightVal.startsWith("'")) {
      rightVal = Number(rightVal);
    } else {
      rightVal = rightVal.replace(/^['"]|['"]$/g, '');
    }

    switch (op) {
      case '==':
      case '===':
        return leftVal == rightVal;
      case '!=':
      case '!==':
        return leftVal != rightVal;
      case '>':
        return Number(leftVal) > Number(rightVal);
      case '>=':
        return Number(leftVal) >= Number(rightVal);
      case '<':
        return Number(leftVal) < Number(rightVal);
      case '<=':
        return Number(leftVal) <= Number(rightVal);
      default:
        return false;
    }
  }

  // Negation: !flagKey
  if (trimmed.startsWith('!')) {
    const key = trimmed.slice(1).trim();
    const entry = flags[key];
    const val = entry !== undefined ? (typeof entry === 'object' && entry !== null && 'value' in entry ? entry.value : entry) : false;
    return !Boolean(val);
  }

  // Direct truthiness check: flagKey
  const entry = flags[trimmed];
  const val = entry !== undefined ? (typeof entry === 'object' && entry !== null && 'value' in entry ? entry.value : entry) : false;
  return Boolean(val);
}

export const useADEStore = create<ADEStoreState>()(
  devtools(
    persist(
      (set, get) => ({
        studioMode: 'development',
        perspectiveMode: 'architect',
        activePillar: 'mission_control',
        activeView: 'mission_control',
        storyWorkspaceTab: 'weaver',
        stageWorkspaceTab: 'setup',
        activeElementType: 'Persona',
        activePropertySubcategory: 'all',
        activePersonaSource: 'all',
        activeMetaphysicsSubcategory: 'all',
        viewportSplit: 'side_by_side',
        activeCockpitDeck: 'inspector',
        isDrawerOpen: true,
        isNavRailExpanded: false,
        isTreeExpanded: true,
        isRightDockOpen: true,
        isSplitView: false,
        graphScopeMode: 'active_scene',
        graphSelectedIdsByStory: {},
        editingElement: null,
        elementEditorMode: 'guided',
        elementEditorInitialSeed: null,
        cronicleInitialMode: 'living_memory',
        preflightTelemetry: {
          score: 100,
          issues: [],
          warnings: []
        },
        modals: {
          catalog: false,
          gems: false,
          cronicle: false,
          compiler: false,
          guide: false,
          settings: false,
          extractor: false,
          editElement: false,
          print: false,
          artistHub: false,
          floatingAime: false,
          moduleExport: false,
          moduleImport: false,
          commandPalette: false,
          layers: false
        },
        pendingAimePrefillPrompt: null,
        activeStoryScopeId: 'default',
        storyFlagsByStory: {},
        storyFlags: {},
        lorebookConfig: {
          maxTokens: 1200,
          maxRecursionPasses: 3,
          enableRecursiveScanning: true,
          enablePrefixCaching: true,
          includeUpLayers: true,
          includeSideLayers: true,
          includeDownLayers: true,
          layerPriorityModifiers: {
            self: 0,
            down: -4,
            side: -6,
            up: -10
          }
        },

        // Studio mode: when transitioning to live_session, collapse outliner tree to maximize tactical canvas/stage area
        setStudioMode: (mode) => set({
          studioMode: mode,
          ...(mode === 'live_session' ? { isTreeExpanded: false } : {})
        }),

        setPerspectiveMode: (mode) => set({ perspectiveMode: mode }),
        togglePerspectiveMode: () => set((state) => ({ 
          perspectiveMode: state.perspectiveMode === 'architect' ? 'operator' : 'architect' 
        })),
        setActivePillar: (pillar) => set({ activePillar: pillar }),
        setActiveView: (view) => set({
          activeView: view,
          activePillar: derivePillarForView(view)
        }),
        setStoryWorkspaceTab: (tab) => set({ storyWorkspaceTab: tab }),
        setStageWorkspaceTab: (tab) => set({ stageWorkspaceTab: tab }),
        setActiveElementType: (type) => set({
          activeElementType:
            (type === 'Item' || type === 'Technology' || type === 'Technology Forge')
              ? 'Property'
              : (type === 'Invocation' || type === 'Invocations')
              ? 'Metaphysics'
              : type,
          ...(type === 'Technology' || type === 'Technology Forge' ? { activePropertySubcategory: 'technology' } : {}),
          ...(type === 'Invocation' || type === 'Invocations' ? { activeMetaphysicsSubcategory: 'invocations' } : {})
        }),
        setActivePropertySubcategory: (subcat) => set({ activePropertySubcategory: subcat || 'all' }),
        setActivePersonaSource: (source) => set({ activePersonaSource: source || 'all' }),
        setActiveMetaphysicsSubcategory: (subcat) => set({ activeMetaphysicsSubcategory: subcat || 'all' }),
        setViewportSplit: (split) => set({ viewportSplit: split }),
        setActiveCockpitDeck: (deck) => set({ activeCockpitDeck: deck }),
        setIsDrawerOpen: (val) => set((state) => ({
          isDrawerOpen: typeof val === 'function' ? val(state.isDrawerOpen) : val
        })),
        toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
        setIsNavRailExpanded: (val) => set((state) => ({
          isNavRailExpanded: typeof val === 'function' ? val(state.isNavRailExpanded) : val
        })),
        toggleNavRailExpanded: () => set((state) => ({ isNavRailExpanded: !state.isNavRailExpanded })),
        setIsTreeExpanded: (val) => set((state) => ({
          isTreeExpanded: typeof val === 'function' ? val(state.isTreeExpanded) : val
        })),
        toggleTreeExpanded: () => set((state) => ({ isTreeExpanded: !state.isTreeExpanded })),
        setIsRightDockOpen: (val) => set((state) => ({
          isRightDockOpen: typeof val === 'function' ? val(state.isRightDockOpen) : val
        })),
        toggleRightDock: () => set((state) => ({ isRightDockOpen: !state.isRightDockOpen })),
        setIsSplitView: (val) => set((state) => ({
          isSplitView: typeof val === 'function' ? val(state.isSplitView) : val
        })),
        toggleSplitView: () => set((state) => ({ isSplitView: !state.isSplitView })),
        setGraphScopeMode: (mode) => set({ graphScopeMode: mode }),
        setGraphSelectedIdsForStory: (storyId, ids) => set((state) => {
          const key = (typeof storyId === 'string' && storyId.trim()) ? storyId.trim() : (state.activeStoryScopeId || 'default');
          const safeIds = Array.isArray(ids) ? Array.from(new Set(ids.filter(Boolean))) : [];
          return {
            graphSelectedIdsByStory: {
              ...(state.graphSelectedIdsByStory || {}),
              [key]: safeIds
            }
          };
        }),
        setEditingElement: (element) => set((state) => {
          const isBlank =
            element &&
            !element.title &&
            !element.content &&
            Object.keys(element.fields || {}).length === 0;
          return {
            editingElement: element,
            ...(element ? { elementEditorMode: isBlank ? 'guided' : 'sheet' } : {}),
            modals: { ...state.modals, editElement: Boolean(element) }
          };
        }),
        setElementEditorMode: (mode) => set({ elementEditorMode: mode }),
        openGuidedElementCreator: (options = {}) => set((state) => {
          const resolvedType = options.type || options.element?.type || state.activeElementType || 'Persona';
          const resolvedElement: AdeElementRecord = options.element || {
            id: `elem_${Date.now()}`,
            title: '',
            type: resolvedType,
            content: '',
            fields: {}
          };
          const resolvedMode: GuidedEditorMode =
            options.mode ||
            (options.element && options.element.title ? 'sheet' : 'guided');

          return {
            activeElementType: resolvedElement.type || resolvedType,
            editingElement: resolvedElement,
            elementEditorMode: resolvedMode,
            elementEditorInitialSeed: options.seedTab ?? 'spark',
            modals: { ...state.modals, editElement: true }
          };
        }),
        setCronicleInitialMode: (mode) => set({ cronicleInitialMode: mode }),
        setPreflightTelemetry: (telemetry) => set({ preflightTelemetry: telemetry }),

        setModal: (key, open) => set((state) => ({
          modals: { ...state.modals, [key]: open }
        })),

        toggleModal: (key) => set((state) => ({
          modals: { ...state.modals, [key]: !state.modals[key] }
        })),

        closeAllModals: () => set((state) => ({
          modals: Object.keys(state.modals).reduce((acc, k) => {
            acc[k as AdeModalKey] = false;
            return acc;
          }, {} as Record<AdeModalKey, boolean>)
        })),
        setPendingAimePrefillPrompt: (prompt) => set({ pendingAimePrefillPrompt: prompt || null }),
        consumePendingAimePrefillPrompt: () => {
          const val = get().pendingAimePrefillPrompt;
          if (val !== null) set({ pendingAimePrefillPrompt: null });
          return val;
        },

        // Story Flag Ledger & Dynamic Lorebook Actions
        setStoryScope: (storyId) => set((state) => {
          const nextScopeId = (typeof storyId === 'string' && storyId.trim()) ? storyId.trim() : 'default';
          if (state.activeStoryScopeId === nextScopeId) return {};
          const prevFlags = state.storyFlags || {};
          const updatedByStory = {
            ...(state.storyFlagsByStory || {}),
            ...(Object.keys(prevFlags).length > 0 || state.storyFlagsByStory?.[state.activeStoryScopeId]
              ? { [state.activeStoryScopeId]: prevFlags }
              : {})
          };
          const nextFlags = updatedByStory[nextScopeId] || {};
          return {
            activeStoryScopeId: nextScopeId,
            storyFlagsByStory: updatedByStory,
            storyFlags: nextFlags
          };
        }),

        setStoryFlag: (key, value, scope = 'global', scenarioId) => set((state) => {
          const scopeId = state.activeStoryScopeId || 'default';
          const nextFlags = {
            ...state.storyFlags,
            [key]: {
              key,
              value,
              scope,
              ...(scenarioId !== undefined ? { scenarioId } : {}),
              lastUpdated: Date.now()
            }
          };
          return {
            storyFlags: nextFlags,
            storyFlagsByStory: {
              ...(state.storyFlagsByStory || {}),
              [scopeId]: nextFlags
            }
          };
        }),

        getStoryFlag: (key, defaultValue = undefined) => {
          const entry = get().storyFlags[key];
          return entry !== undefined ? entry.value : defaultValue;
        },

        incrementStoryFlag: (key, delta = 1) => set((state) => {
          const scopeId = state.activeStoryScopeId || 'default';
          const current = state.storyFlags[key];
          const prevVal = typeof current?.value === 'number' ? current.value : 0;
          const nextFlags = {
            ...state.storyFlags,
            [key]: {
              key,
              value: prevVal + delta,
              scope: current?.scope || 'global',
              ...(current?.scenarioId !== undefined ? { scenarioId: current.scenarioId } : {}),
              lastUpdated: Date.now()
            }
          };
          return {
            storyFlags: nextFlags,
            storyFlagsByStory: {
              ...(state.storyFlagsByStory || {}),
              [scopeId]: nextFlags
            }
          };
        }),

        removeStoryFlag: (key) => set((state) => {
          const scopeId = state.activeStoryScopeId || 'default';
          const next = { ...state.storyFlags };
          delete next[key];
          return {
            storyFlags: next,
            storyFlagsByStory: {
              ...(state.storyFlagsByStory || {}),
              [scopeId]: next
            }
          };
        }),

        resetScenarioFlags: (scenarioId) => set((state) => {
          const scopeId = state.activeStoryScopeId || 'default';
          const next = { ...state.storyFlags };
          for (const [k, v] of Object.entries(next)) {
            if (v.scenarioId === scenarioId) {
              delete next[k];
            }
          }
          return {
            storyFlags: next,
            storyFlagsByStory: {
              ...(state.storyFlagsByStory || {}),
              [scopeId]: next
            }
          };
        }),

        clearActiveStoryFlags: (storyId) => set((state) => {
          const targetScopeId =
            typeof storyId === 'string' && storyId.trim()
              ? storyId.trim()
              : (state.activeStoryScopeId || 'default');
          const nextByStory = { ...(state.storyFlagsByStory || {}) };
          delete nextByStory[targetScopeId];
          const isCurrentScope = targetScopeId === (state.activeStoryScopeId || 'default');
          return {
            storyFlagsByStory: nextByStory,
            ...(isCurrentScope ? { storyFlags: {} } : {})
          };
        }),

        evaluateStoryCondition: (conditionExpr) => {
          return evaluateConditionExpression(conditionExpr, get().storyFlags);
        },

        setLorebookConfig: (cfg) => set((state) => ({
          lorebookConfig: {
            ...state.lorebookConfig,
            ...cfg
          }
        }))
      }),
      {
        name: STORAGE_KEYS.ADE_LAYOUT_PREFS,
        partialize: (state) => ({
          isDrawerOpen: state.isDrawerOpen,
          isNavRailExpanded: state.isNavRailExpanded,
          isTreeExpanded: state.isTreeExpanded,
          isRightDockOpen: state.isRightDockOpen,
          isSplitView: state.isSplitView,
          graphScopeMode: state.graphScopeMode,
          graphSelectedIdsByStory: state.graphSelectedIdsByStory,
          viewportSplit: state.viewportSplit,
          perspectiveMode: state.perspectiveMode,
          activeCockpitDeck: state.activeCockpitDeck,
          activeStoryScopeId: state.activeStoryScopeId,
          storyFlagsByStory: state.storyFlagsByStory,
          storyFlags: state.storyFlags,
          lorebookConfig: state.lorebookConfig,
        }),
        storage: createJSONStorage(() => {
          if (typeof window !== 'undefined' && window.localStorage) {
            return window.localStorage;
          }
          const memoryStore = new Map<string, string>();
          return {
            getItem: (name: string) => memoryStore.get(name) ?? null,
            setItem: (name: string, value: string) => { memoryStore.set(name, value); },
            removeItem: (name: string) => { memoryStore.delete(name); },
          };
        }),
      }
    ),
    { name: 'ADEStore' }
  )
);

export const useAdeStore = useADEStore;
