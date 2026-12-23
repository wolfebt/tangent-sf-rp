import React, { useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { auth } from '../firebase';
import { normalizeElementType } from '../pages/Foundry/ElementForge/elementSchemas';
import { TreeHistoryManager } from '../utils/scenarioTreeEngine.js';
import {
  StoryContext,
  StoryActionsContext,
  CampaignStorageContext,
  CampaignScenariosContext,
  CampaignElementsContext,
  CampaignMapsContext,
  CampaignLayersContext,
  DEFAULT_UNIVERSE_STATE,
  LEGACY_DEFAULT_PROJECT_ID,
  formatExportFilename,
  getDefaultProjectId,
  resolveProjectId
} from './campaign/campaignConstants';
import { useCampaignLayersAndCronicleSlice } from './campaign/useCampaignLayersAndCronicleSlice';
import { useCampaignElementsSlice } from './campaign/useCampaignElementsSlice';
import { useCampaignMapsSlice } from './campaign/useCampaignMapsSlice';
import { useCampaignScenariosSlice } from './campaign/useCampaignScenariosSlice';
import { useCampaignStorageSlice } from './campaign/useCampaignStorageSlice';

export { formatExportFilename, LEGACY_DEFAULT_PROJECT_ID, getDefaultProjectId, resolveProjectId };

const EMPTY_ARRAY = Object.freeze([]);

export const useStory = () => useContext(StoryContext) || {};
export const useCampaign = useStory;
export const useStoryActions = () => useContext(StoryActionsContext) || {};
export const useCampaignActions = useStoryActions;
export const useCampaignStorage = () => useContext(CampaignStorageContext) || {};
export const useCampaignScenarios = () => useContext(CampaignScenariosContext) || {};
export const useCampaignElements = () => useContext(CampaignElementsContext) || {};
export const useCampaignMaps = () => useContext(CampaignMapsContext) || {};
export const useCampaignLayers = () => useContext(CampaignLayersContext) || {};

export const StoryProvider = ({ children }) => {
  const [universeState, setUniverseState] = useState(() => {
    try {
      const saved = localStorage.getItem('tangent_universe_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.id) parsed.id = LEGACY_DEFAULT_PROJECT_ID;
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse saved universe state from localStorage:', e);
    }
    return DEFAULT_UNIVERSE_STATE;
  });

  const [storyCatalog, setStoryCatalog] = useState(() => {
    try {
      const saved = localStorage.getItem('tangent_story_catalog');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse story catalog from localStorage:', e);
    }
    return [DEFAULT_UNIVERSE_STATE];
  });

  const [mapsCatalog, setMapsCatalog] = useState(() => {
    try {
      const saved = localStorage.getItem('tangent_maps_catalog');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to parse maps catalog from localStorage:', e);
    }
    return [];
  });

  const [allElementsCatalog, setAllElementsCatalog] = useState(() => {
    try {
      const saved = localStorage.getItem('tangent_elements_catalog');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map(e => (e && e.type ? { ...e, type: normalizeElementType(e.type) } : e));
        }
      }
    } catch (e) {
      console.warn('Failed to parse elements catalog from localStorage:', e);
    }
    return [];
  });

  const [publicElementsCatalog, setPublicElementsCatalog] = useState([]);
  const [publicStoryCatalog, setPublicStoryCatalog] = useState([]);
  const [activeScenarioId, setActiveScenarioId] = useState(null);
  const [activeMapId, setActiveMapId] = useState(null);
  const [isDirty, setIsDirty] = useState(false);
  const [isStoryReadOnly, setIsStoryReadOnly] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => auth?.currentUser || null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState('offline');
  const [saveStatus, setSaveStatus] = useState('idle');
  const [lastSavedTimestamp, setLastSavedTimestamp] = useState(null);
  const [saveError, setSaveError] = useState(null);
  const [lastCloudSavedAt, setLastCloudSavedAt] = useState(null);
  const [syncConflict, setSyncConflict] = useState(null);
  const [isLocalOnlyPaused, setIsLocalOnlyPaused] = useState(false);

  const isGuest = !currentUser;
  const effectiveIsStoryReadOnly = Boolean(isStoryReadOnly || isGuest);
  const canModifyStory = Boolean(currentUser && !isStoryReadOnly);
  const effectiveStoryCatalog = currentUser ? storyCatalog : EMPTY_ARRAY;
  const effectiveAllElementsCatalog = currentUser ? allElementsCatalog : EMPTY_ARRAY;
  const effectiveMapsCatalog = currentUser ? mapsCatalog : EMPTY_ARRAY;

  const isSyncingFromFirestore = useRef(false);
  const lastSyncedCloudUpdatedAtRef = useRef(null);
  const debouncedSaveRef = useRef(null);
  const treeHistoryRef = useRef(new TreeHistoryManager([]));
  const isDirtyRef = useRef(isDirty);
  const isStoryReadOnlyRef = useRef(effectiveIsStoryReadOnly);
  const isLocalOnlyPausedRef = useRef(isLocalOnlyPaused);
  const universeStateRef = useRef(universeState);
  const storyCatalogRef = useRef(effectiveStoryCatalog);
  const publicStoryCatalogRef = useRef(publicStoryCatalog);
  const mapsCatalogRef = useRef(effectiveMapsCatalog);
  const allElementsCatalogRef = useRef(effectiveAllElementsCatalog);
  const elementsCatalogRef = useRef([]);
  const currentUserRef = useRef(currentUser);
  const actionsRef = useRef({});

  isStoryReadOnlyRef.current = effectiveIsStoryReadOnly;
  allElementsCatalogRef.current = effectiveAllElementsCatalog;
  storyCatalogRef.current = effectiveStoryCatalog;
  mapsCatalogRef.current = effectiveMapsCatalog;
  currentUserRef.current = currentUser;

  useEffect(() => {
    isDirtyRef.current = isDirty;
    isStoryReadOnlyRef.current = effectiveIsStoryReadOnly;
    isLocalOnlyPausedRef.current = isLocalOnlyPaused;
    universeStateRef.current = universeState;
    storyCatalogRef.current = effectiveStoryCatalog;
    publicStoryCatalogRef.current = publicStoryCatalog;
    mapsCatalogRef.current = effectiveMapsCatalog;
    currentUserRef.current = currentUser;
  }, [isDirty, effectiveIsStoryReadOnly, isLocalOnlyPaused, universeState, effectiveStoryCatalog, publicStoryCatalog, effectiveMapsCatalog, currentUser]);

  const setLocalOnlyPausedState = useCallback((val) => {
    const resolved = Boolean(val);
    isLocalOnlyPausedRef.current = resolved;
    setIsLocalOnlyPaused(resolved);
  }, []);

  const setStoryReadOnlyState = useCallback((val) => {
    const resolved = typeof val === 'function' ? Boolean(val(isStoryReadOnlyRef.current)) : Boolean(val);
    isStoryReadOnlyRef.current = resolved;
    setIsStoryReadOnly(resolved);
  }, []);

  const guardedSetUniverseState = useCallback((updater) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(updater);
  }, []);

  const shared = useMemo(() => ({
    universeState, setUniverseState, universeStateRef,
    storyCatalog: effectiveStoryCatalog, setStoryCatalog, storyCatalogRef,
    publicStoryCatalog, setPublicStoryCatalog, publicStoryCatalogRef,
    mapsCatalog: effectiveMapsCatalog, setMapsCatalog, mapsCatalogRef,
    allElementsCatalog: effectiveAllElementsCatalog, setAllElementsCatalog, allElementsCatalogRef,
    publicElementsCatalog, setPublicElementsCatalog, elementsCatalogRef,
    activeScenarioId, setActiveScenarioId,
    activeMapId, setActiveMapId,
    isDirty, setIsDirty, isDirtyRef,
    isStoryReadOnly: effectiveIsStoryReadOnly, isGuest, canModifyStory,
    setIsStoryReadOnly, isStoryReadOnlyRef,
    isLocalOnlyPaused, setIsLocalOnlyPaused, isLocalOnlyPausedRef,
    currentUser, setCurrentUser, currentUserRef,
    cloudSyncStatus, setCloudSyncStatus,
    saveStatus, setSaveStatus,
    lastSavedTimestamp, setLastSavedTimestamp,
    saveError, setSaveError,
    lastCloudSavedAt, setLastCloudSavedAt,
    syncConflict, setSyncConflict,
    isSyncingFromFirestore, lastSyncedCloudUpdatedAtRef,
    debouncedSaveRef, treeHistoryRef,
    setLocalOnlyPausedState, setStoryReadOnlyState, actionsRef
  }), [
    universeState, effectiveStoryCatalog, publicStoryCatalog, effectiveMapsCatalog,
    effectiveAllElementsCatalog, publicElementsCatalog, activeScenarioId, activeMapId,
    isDirty, effectiveIsStoryReadOnly, isGuest, canModifyStory, isLocalOnlyPaused, currentUser,
    cloudSyncStatus, saveStatus, lastSavedTimestamp, saveError,
    lastCloudSavedAt, syncConflict, setLocalOnlyPausedState, setStoryReadOnlyState
  ]);

  const layersSlice = useCampaignLayersAndCronicleSlice(shared);
  const elementsSlice = useCampaignElementsSlice(shared, layersSlice.layerStack, layersSlice.activeLayerHeader);
  const mapsSlice = useCampaignMapsSlice(shared, layersSlice.layerStack, layersSlice.otherStoriesStable);
  const scenariosSlice = useCampaignScenariosSlice(shared);
  const storageSlice = useCampaignStorageSlice(shared);

  actionsRef.current = {
    setUniverseState: guardedSetUniverseState,
    setIsDirty,
    setActiveScenarioId,
    setActiveMapId,
    setSyncConflict,
    setIsStoryReadOnly: setStoryReadOnlyState,
    setSaveStatus,
    ...storageSlice.actions,
    ...scenariosSlice.actions,
    ...elementsSlice.actions,
    ...mapsSlice.actions,
    ...layersSlice.actions
  };

  const stableActions = useMemo(() => {
    const wrapped = {};
    for (const key of Object.keys(actionsRef.current)) {
      wrapped[key] = (...args) => actionsRef.current[key](...args);
    }
    return wrapped;
  }, []);

  const storageValue = useMemo(() => ({
    ...stableActions,
    activeStoryId: universeState?.id || null,
    projectName: universeState?.projectName || universeState?.title || '',
    storyCatalog: effectiveStoryCatalog,
    publicStoryCatalog,
    lastCloudSavedAt,
    isDirty,
    cloudSyncStatus,
    syncConflict,
    isStoryReadOnly: effectiveIsStoryReadOnly,
    isGuest,
    canModifyStory,
    saveStatus,
    lastSavedTimestamp,
    saveError,
    isLocalOnlyPaused
  }), [
    stableActions, universeState?.id, universeState?.projectName, universeState?.title,
    effectiveStoryCatalog, publicStoryCatalog, lastCloudSavedAt,
    isDirty, cloudSyncStatus, syncConflict, effectiveIsStoryReadOnly, isGuest, canModifyStory,
    saveStatus, lastSavedTimestamp, saveError, isLocalOnlyPaused
  ]);

  const scenariosValue = useMemo(() => ({
    ...stableActions,
    scenarios: scenariosSlice.scenarios,
    creativeState: scenariosSlice.creativeState,
    dynamicStorySessions: scenariosSlice.dynamicStorySessions,
    activeScenarioId: scenariosSlice.activeScenarioId,
    canUndoScenarioTree: scenariosSlice.canUndoScenarioTree,
    canRedoScenarioTree: scenariosSlice.canRedoScenarioTree,
    isStoryReadOnly: effectiveIsStoryReadOnly,
    isGuest,
    canModifyStory
  }), [
    stableActions, scenariosSlice.scenarios, scenariosSlice.creativeState,
    scenariosSlice.dynamicStorySessions, scenariosSlice.activeScenarioId,
    scenariosSlice.canUndoScenarioTree, scenariosSlice.canRedoScenarioTree,
    effectiveIsStoryReadOnly, isGuest, canModifyStory
  ]);

  const elementsValue = useMemo(() => ({
    ...stableActions,
    elementsCatalog: elementsSlice.elementsCatalog,
    selfElementsCatalog: elementsSlice.selfElementsCatalog,
    allElementsCatalog: effectiveAllElementsCatalog,
    publicElementsCatalog,
    galleryModifiers: elementsSlice.galleryModifiers,
    isStoryReadOnly: effectiveIsStoryReadOnly,
    isGuest,
    canModifyStory
  }), [
    stableActions, elementsSlice.elementsCatalog, elementsSlice.selfElementsCatalog,
    effectiveAllElementsCatalog, publicElementsCatalog, elementsSlice.galleryModifiers,
    effectiveIsStoryReadOnly, isGuest, canModifyStory
  ]);

  const mapsValue = useMemo(() => ({
    ...stableActions,
    maps: mapsSlice.maps,
    stages: mapsSlice.stages,
    customAssets: mapsSlice.customAssets,
    mapsCatalog: effectiveMapsCatalog,
    allMaps: mapsSlice.allMaps,
    activeMapId,
    isStoryReadOnly: effectiveIsStoryReadOnly,
    isGuest,
    canModifyStory
  }), [
    stableActions, mapsSlice.maps, mapsSlice.stages, mapsSlice.customAssets,
    effectiveMapsCatalog, mapsSlice.allMaps, activeMapId, effectiveIsStoryReadOnly, isGuest, canModifyStory
  ]);

  const layersValue = useMemo(() => ({
    ...stableActions,
    layerStack: layersSlice.layerStack,
    cronicle: layersSlice.cronicle,
    availableStoriesPool: layersSlice.availableStoriesPool,
    isStoryReadOnly: effectiveIsStoryReadOnly,
    isGuest,
    canModifyStory
  }), [
    stableActions, layersSlice.layerStack, layersSlice.cronicle,
    layersSlice.availableStoriesPool, effectiveIsStoryReadOnly, isGuest, canModifyStory
  ]);

  const value = useMemo(() => ({
    ...stableActions,
    universeState,
    layerStack: layersSlice.layerStack,
    galleryModifiers: elementsSlice.galleryModifiers,
    storyCatalog: effectiveStoryCatalog,
    elementsCatalog: elementsSlice.elementsCatalog,
    selfElementsCatalog: elementsSlice.selfElementsCatalog,
    allElementsCatalog: effectiveAllElementsCatalog,
    publicElementsCatalog,
    mapsCatalog: effectiveMapsCatalog,
    allMaps: mapsSlice.allMaps,
    lastCloudSavedAt,
    isDirty,
    cronicle: layersSlice.cronicle,
    cloudSyncStatus,
    syncConflict,
    activeScenarioId,
    activeMapId,
    canUndoScenarioTree: scenariosSlice.canUndoScenarioTree,
    canRedoScenarioTree: scenariosSlice.canRedoScenarioTree,
    isStoryReadOnly: effectiveIsStoryReadOnly,
    isGuest,
    canModifyStory,
    publicStoryCatalog,
    saveStatus,
    lastSavedTimestamp,
    saveError,
    isLocalOnlyPaused
  }), [
    stableActions, universeState, layersSlice.layerStack, elementsSlice.galleryModifiers,
    effectiveStoryCatalog, elementsSlice.elementsCatalog, elementsSlice.selfElementsCatalog,
    effectiveAllElementsCatalog, publicElementsCatalog, effectiveMapsCatalog, mapsSlice.allMaps,
    lastCloudSavedAt, isDirty, layersSlice.cronicle, cloudSyncStatus, syncConflict,
    activeScenarioId, activeMapId, scenariosSlice.canUndoScenarioTree,
    scenariosSlice.canRedoScenarioTree, effectiveIsStoryReadOnly, isGuest, canModifyStory, publicStoryCatalog,
    saveStatus, lastSavedTimestamp, saveError, isLocalOnlyPaused
  ]);

  return (
    <StoryActionsContext.Provider value={stableActions}>
      <CampaignStorageContext.Provider value={storageValue}>
        <CampaignScenariosContext.Provider value={scenariosValue}>
          <CampaignElementsContext.Provider value={elementsValue}>
            <CampaignMapsContext.Provider value={mapsValue}>
              <CampaignLayersContext.Provider value={layersValue}>
                <StoryContext.Provider value={value}>
                  {children}
                </StoryContext.Provider>
              </CampaignLayersContext.Provider>
            </CampaignMapsContext.Provider>
          </CampaignElementsContext.Provider>
        </CampaignScenariosContext.Provider>
      </CampaignStorageContext.Provider>
    </StoryActionsContext.Provider>
  );
};

export const CampaignProvider = StoryProvider;
