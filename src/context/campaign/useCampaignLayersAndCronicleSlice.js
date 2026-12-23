import { useCallback, useEffect, useMemo, useRef } from 'react';
import { db } from '../../firebase';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { attachCreatorTag } from '../../utils/creatorUtils';
import { sanitizeFirestoreData } from '../../utils/firestoreUtils';
import { StorageService } from '../../services/storageService';
import { createDefaultCronicleState, applyCronicleDelta, applyBatchDeltas, cloneToWorkingCopy } from '../../services/cronicleService.js';
import { initCronicleVttBridge } from '../../services/cronicleVttBridge.js';
import { showToast } from '../ToastContext';
import { sanitizeElementDocId } from '../../utils/adeElementPersistence';
import { useAdeStore, evaluateConditionExpression } from '../../pages/Foundry/store/adeStore';
import {
  DEFAULT_NARRATIVE_LAYERS,
  normalizeStoryLayers,
  getNextChildScaleTier,
  stripTransientLayerFields,
  canSetParentStory,
  resolveNarrativeLayerStack
} from '../../utils/narrativeLayerGraph.js';
import {
  DEFAULT_CREATIVE_STATE,
  DEFAULT_UNIVERSE_STATE,
  LEGACY_DEFAULT_PROJECT_ID,
  getDefaultProjectId,
  markStoryIdDeleted,
  unmarkStoryIdDeleted
} from './campaignConstants';

export function useCampaignLayersAndCronicleSlice(shared) {
  const {
    universeState,
    setUniverseState,
    universeStateRef,
    storyCatalog,
    setStoryCatalog,
    storyCatalogRef,
    publicStoryCatalog,
    publicStoryCatalogRef,
    setAllElementsCatalog,
    elementsCatalogRef,
    allElementsCatalogRef,
    setActiveScenarioId,
    setActiveMapId,
    setIsDirty,
    isStoryReadOnlyRef,
    currentUser,
    currentUserRef,
    isSyncingFromFirestore,
    lastSyncedCloudUpdatedAtRef,
    debouncedSaveRef,
    treeHistoryRef,
    setLocalOnlyPausedState,
    setStoryReadOnlyState,
    setSyncConflict,
    actionsRef
  } = shared;

  const storyFlags = useAdeStore((s) => s.storyFlags);

  // Stabilize active story header fields so scenario/map/modifier mutations do not invalidate layerStack
  const activeStoryId = universeState?.id || null;
  const activeStoryName = universeState?.projectName || '';
  const activeStoryTitle = universeState?.title || '';
  const activeStoryAltName = universeState?.name || '';
  const activeNarrativeLayers = universeState?.narrativeLayers || null;

  const activeLayerHeader = useMemo(
    () =>
      activeStoryId
        ? {
            id: activeStoryId,
            projectName: activeStoryName,
            ...(activeStoryTitle ? { title: activeStoryTitle } : {}),
            ...(activeStoryAltName ? { name: activeStoryAltName } : {}),
            narrativeLayers: activeNarrativeLayers
          }
        : null,
    [activeStoryId, activeStoryName, activeStoryTitle, activeStoryAltName, activeNarrativeLayers]
  );

  // Keep reference to OTHER stories stable across auto-save updates to the active story
  const otherStoriesRef = useRef({ key: '', list: [] });
  const otherStoriesStable = useMemo(() => {
    const filtered = [];
    const seen = new Set();
    for (const s of storyCatalog || []) {
      if (s?.id && s.id !== activeStoryId && !seen.has(s.id)) {
        seen.add(s.id);
        filtered.push(s);
      }
    }
    for (const s of publicStoryCatalog || []) {
      if (s?.id && s.id !== activeStoryId && !seen.has(s.id)) {
        seen.add(s.id);
        filtered.push(s);
      }
    }
    const sig = filtered
      .map((s) => `${s.id}:${s.updatedAt || ''}:${s.projectName || ''}:${JSON.stringify(s.narrativeLayers || null)}`)
      .join('|');
    if (sig === otherStoriesRef.current.key) {
      return otherStoriesRef.current.list;
    }
    otherStoriesRef.current = { key: sig, list: filtered };
    return filtered;
  }, [storyCatalog, publicStoryCatalog, activeStoryId]);

  const availableStoriesPool = useMemo(() => {
    if (!activeLayerHeader) return otherStoriesStable;
    return [...otherStoriesStable, activeLayerHeader];
  }, [otherStoriesStable, activeLayerHeader]);

  const layerStackRef = useRef({ sig: '', value: null });
  const layerStack = useMemo(() => {
    const next = resolveNarrativeLayerStack(
      activeLayerHeader,
      availableStoriesPool,
      storyFlags,
      evaluateConditionExpression
    );
    const sig = JSON.stringify(next);
    if (sig === layerStackRef.current.sig && layerStackRef.current.value) {
      return layerStackRef.current.value;
    }
    layerStackRef.current = { sig, value: next };
    return next;
  }, [activeLayerHeader, availableStoriesPool, storyFlags]);

  // ── CRONICLE PERSISTENT MEMORY STATE MANAGEMENT ──
  const rawCronicle = universeState?.cronicle;
  const cronicle = useMemo(
    () => rawCronicle || createDefaultCronicleState(activeStoryName),
    [rawCronicle, activeStoryName]
  );

  const updateCronicle = useCallback((updates) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      return {
        ...prev,
        cronicle: { ...currentCronicle, ...updates, updatedAt: new Date().toISOString() }
      };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const updateWorkingMemory = useCallback((wmUpdates) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      return {
        ...prev,
        cronicle: {
          ...currentCronicle,
          workingMemory: { ...(currentCronicle.workingMemory || {}), ...wmUpdates },
          updatedAt: new Date().toISOString()
        }
      };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const applyCronicleDeltaAction = useCallback((delta) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      return { ...prev, cronicle: applyCronicleDelta(currentCronicle, delta) };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const stageCronicleDeltas = useCallback((newDeltas) => {
    if (isStoryReadOnlyRef.current) return;
    if (!Array.isArray(newDeltas) || newDeltas.length === 0) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      return {
        ...prev,
        cronicle: {
          ...currentCronicle,
          pendingDeltas: [...(currentCronicle.pendingDeltas || []), ...newDeltas],
          updatedAt: new Date().toISOString()
        }
      };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const stageCronicleDeltasRef = useRef(stageCronicleDeltas);
  stageCronicleDeltasRef.current = stageCronicleDeltas;

  const activeCronicleLocationIdRef = useRef('');
  activeCronicleLocationIdRef.current = rawCronicle?.workingMemory?.activeLocationId || '';

  useEffect(() => {
    const cleanup = initCronicleVttBridge({
      stageCronicleDeltas: (deltas) => stageCronicleDeltasRef.current(deltas),
      getActiveLocationId: () => activeCronicleLocationIdRef.current,
      onDeltaStaged: (delta) => {
        showToast(`⚡ CRONICLE Delta Proposed: ${delta.explanation || delta.action}`);
      }
    });
    return cleanup;
  }, []);

  const acceptPendingDelta = useCallback((deltaId) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      const targetDelta = (currentCronicle.pendingDeltas || []).find(d => d.id === deltaId);
      if (!targetDelta) return prev;
      return { ...prev, cronicle: applyCronicleDelta(currentCronicle, targetDelta) };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const acceptAllPendingDeltas = useCallback(() => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      const deltas = currentCronicle.pendingDeltas || [];
      if (deltas.length === 0) return prev;
      const nextCronicle = applyBatchDeltas(currentCronicle, deltas);
      return { ...prev, cronicle: { ...nextCronicle, pendingDeltas: [] } };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const rejectPendingDelta = useCallback((deltaId) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      return {
        ...prev,
        cronicle: {
          ...currentCronicle,
          pendingDeltas: (currentCronicle.pendingDeltas || []).filter(d => d.id !== deltaId),
          updatedAt: new Date().toISOString()
        }
      };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const clearPendingDeltas = useCallback(() => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      return {
        ...prev,
        cronicle: { ...currentCronicle, pendingDeltas: [], updatedAt: new Date().toISOString() }
      };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const cloneElementToCronicle = useCallback((element) => {
    if (isStoryReadOnlyRef.current || !element) return;
    setIsDirty(true);
    setUniverseState(prev => {
      const currentCronicle = prev.cronicle || createDefaultCronicleState(prev.projectName);
      const copy = cloneToWorkingCopy(element, prev.projectName);
      if (!copy) return prev;
      const personas = { ...(currentCronicle.personas || {}) };
      const locations = { ...(currentCronicle.locations || {}) };
      const workingCopies = { ...(currentCronicle.workingCopies || {}) };
      workingCopies[copy.id] = copy;
      if (copy.personaState) personas[copy.id] = copy.personaState;
      if (copy.locationState) locations[copy.id] = copy.locationState;
      return {
        ...prev,
        cronicle: { ...currentCronicle, personas, locations, workingCopies, updatedAt: new Date().toISOString() }
      };
    });
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  // ── STORY PROJECT CATALOG LIFECYCLE HELPERS ──
  const createNewStory = useCallback((name, description = '', layerOptions = {}) => {
    const user = currentUserRef.current;
    if (!user || isStoryReadOnlyRef.current) {
      showToast({ type: 'info', text: 'Sign in required to create or modify stories.' });
      return null;
    }
    const newId = `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const openImmediately = layerOptions?.openImmediately !== false;
    unmarkStoryIdDeleted(newId);
    const overviewElem = attachCreatorTag({
      id: `elem_${Date.now()}_1`,
      title: `${name || 'Story'} Overview`,
      type: 'Scenario',
      content: '<p>Welcome to your new story project. Add elements to build your narrative universe.</p>',
      linkedElements: [],
      assetHub: [],
      children: []
    }, localStorage.getItem('userHandle'), user);

    const normalizedLayers = normalizeStoryLayers({
      narrativeLayers: {
        ...DEFAULT_NARRATIVE_LAYERS,
        ...(layerOptions && typeof layerOptions === 'object' ? layerOptions : {})
      }
    });

    const rawStory = {
      id: newId,
      projectName: name || 'Untitled Story Project',
      description: description || '',
      scenarios: [overviewElem],
      maps: [],
      customAssets: { terrains: [], objects: [], chunks: [] },
      creativeState: { ...DEFAULT_CREATIVE_STATE },
      cronicle: createDefaultCronicleState(name || 'Untitled Story Project'),
      galleryModifiers: [],
      scripts: [],
      customTemplates: [],
      narrativeLayers: normalizedLayers,
      isPublic: false,
      updatedAt: new Date().toISOString()
    };
    const newStory = attachCreatorTag(rawStory, localStorage.getItem('userHandle'), user);

    setStoryCatalog(prev => {
      const updated = [newStory, ...prev.filter(s => s.id !== newId)];
      storyCatalogRef.current = updated;
      StorageService.setItem('tangent_story_catalog', updated);
      return updated;
    });

    if (user) {
      const payloadWithOwner = { ...newStory, ownerId: user.uid };
      setDoc(doc(db, 'user_stories', newId), sanitizeFirestoreData(payloadWithOwner)).catch(e => console.warn(e));
    }

    if (!openImmediately) return newStory;

    debouncedSaveRef.current?.cancel();
    treeHistoryRef.current?.reset([overviewElem]);
    isSyncingFromFirestore.current = true;
    lastSyncedCloudUpdatedAtRef.current = newStory.updatedAt;
    universeStateRef.current = newStory;
    setUniverseState(newStory);
    setStoryReadOnlyState(false);
    StorageService.setItem('tangent_universe_state', newStory);
    setActiveScenarioId(overviewElem.id);
    setActiveMapId(null);
    setIsDirty(false);
    setLocalOnlyPausedState(false);
    setSyncConflict(null);
    try {
      const store = useAdeStore.getState();
      store?.closeAllModals?.();
      store?.setEditingElement?.(null);
      store?.setStoryScope?.(newId);
    } catch {}
    return newStory;
  }, [
    currentUserRef,
    setStoryCatalog,
    storyCatalogRef,
    debouncedSaveRef,
    treeHistoryRef,
    isSyncingFromFirestore,
    lastSyncedCloudUpdatedAtRef,
    universeStateRef,
    setUniverseState,
    setStoryReadOnlyState,
    setActiveScenarioId,
    setActiveMapId,
    setIsDirty,
    setLocalOnlyPausedState,
    setSyncConflict
  ]);

  const openStory = useCallback((storyId) => {
    const currentCatalog = Array.isArray(storyCatalogRef.current) ? storyCatalogRef.current : storyCatalog;
    const currentPublicCatalog = Array.isArray(publicStoryCatalogRef.current) ? publicStoryCatalogRef.current : publicStoryCatalog;
    const target = currentCatalog.find(s => s.id === storyId) || currentPublicCatalog.find(s => s.id === storyId);
    if (!target) return false;
    const user = currentUserRef.current;
    const isLocalDoc = !target.ownerId || target.ownerId === 'local';
    const isOwner = Boolean(user && (isLocalDoc || target.ownerId === user.uid));
    debouncedSaveRef.current?.cancel();
    treeHistoryRef.current?.reset(target.scenarios || []);
    isSyncingFromFirestore.current = true;
    lastSyncedCloudUpdatedAtRef.current = target.updatedAt || null;
    universeStateRef.current = target;
    setUniverseState(target);
    if (user) {
      StorageService.setItem('tangent_universe_state', target);
    }
    setIsDirty(false);
    setLocalOnlyPausedState(false);
    setSyncConflict(null);
    setStoryReadOnlyState(!isOwner);
    try {
      const store = useAdeStore.getState();
      store?.closeAllModals?.();
      store?.setEditingElement?.(null);
      store?.setStoryScope?.(target.id);
    } catch {}
    setActiveScenarioId(target.scenarios?.length > 0 ? target.scenarios[0].id : null);
    setActiveMapId(target.maps?.length > 0 ? target.maps[0].id : null);
    return true;
  }, [
    storyCatalogRef,
    storyCatalog,
    publicStoryCatalogRef,
    publicStoryCatalog,
    currentUserRef,
    debouncedSaveRef,
    treeHistoryRef,
    isSyncingFromFirestore,
    lastSyncedCloudUpdatedAtRef,
    universeStateRef,
    setUniverseState,
    setIsDirty,
    setLocalOnlyPausedState,
    setSyncConflict,
    setStoryReadOnlyState,
    setActiveScenarioId,
    setActiveMapId
  ]);

  const closeStory = useCallback(() => {
    if (isStoryReadOnlyRef.current) return true;
    const curr = universeStateRef.current;
    const user = currentUserRef.current;
    if (curr && curr.scenarios) {
      actionsRef.current.saveAllElementsIndependently?.(curr.scenarios, user);
      actionsRef.current.saveAllMapsIndependently?.(curr.maps, user);
    }
    return true;
  }, [isStoryReadOnlyRef, universeStateRef, currentUserRef, actionsRef]);

  const deleteStoryProject = useCallback(async (storyId) => {
    const user = currentUserRef.current;
    if (!user || isStoryReadOnlyRef.current) {
      showToast({ type: 'info', text: 'Sign in required to create or modify stories.' });
      return false;
    }
    if (!storyId) return false;
    const currentCatalog = Array.isArray(storyCatalogRef.current) ? storyCatalogRef.current : storyCatalog;
    const currentPublicCatalog = Array.isArray(publicStoryCatalogRef.current) ? publicStoryCatalogRef.current : publicStoryCatalog;
    const target = currentCatalog.find(s => s.id === storyId) || currentPublicCatalog.find(s => s.id === storyId);
    if (target?.ownerId && target.ownerId !== 'local' && (!user || target.ownerId !== user.uid)) {
      showToast({ type: 'warning', text: 'Only the story owner can delete this project.' });
      return false;
    }

    markStoryIdDeleted(storyId);
    const isDeletingActive = universeStateRef.current?.id === storyId;
    if (isDeletingActive) {
      debouncedSaveRef.current?.cancel();
    }

    setAllElementsCatalog(prev => {
      const next = (prev || []).filter(el => el?.storyId !== storyId && el?.projectId !== storyId);
      StorageService.setItem('tangent_elements_catalog', next);
      return next;
    });

    const pruneDeletedLayerRefs = (list) =>
      (list || []).map((s) => {
        if (!s?.narrativeLayers) return s;
        const nl = s.narrativeLayers;
        const nextParent = nl.parentStoryId === storyId ? null : nl.parentStoryId;
        const nextParallel = Array.isArray(nl.parallelLayers) ? nl.parallelLayers.filter((m) => m?.storyId !== storyId) : [];
        const nextChild = Array.isArray(nl.childLayers) ? nl.childLayers.filter((m) => m?.storyId !== storyId) : [];
        if (
          nextParent === nl.parentStoryId &&
          nextParallel.length === (nl.parallelLayers || []).length &&
          nextChild.length === (nl.childLayers || []).length
        ) {
          return s;
        }
        return {
          ...s,
          narrativeLayers: { ...nl, parentStoryId: nextParent, parallelLayers: nextParallel, childLayers: nextChild }
        };
      });

    const remaining = pruneDeletedLayerRefs(currentCatalog.filter(s => s.id !== storyId));

    if (isDeletingActive) {
      useAdeStore.getState().closeAllModals?.();
      if (remaining.length > 0) {
        const nextStory = remaining[0];
        const isNextLocal = !nextStory.ownerId || nextStory.ownerId === 'local';
        const isOwner = user ? (isNextLocal || nextStory.ownerId === user.uid) : isNextLocal;
        treeHistoryRef.current?.reset(nextStory.scenarios || []);
        useAdeStore.getState().setStoryScope?.(nextStory.id);
        isSyncingFromFirestore.current = true;
        lastSyncedCloudUpdatedAtRef.current = nextStory.updatedAt || null;
        universeStateRef.current = nextStory;
        setUniverseState(nextStory);
        StorageService.setItem('tangent_universe_state', nextStory);
        setIsDirty(false);
        setLocalOnlyPausedState(false);
        setSyncConflict(null);
        setStoryReadOnlyState(!isOwner);
        setActiveScenarioId(nextStory.scenarios?.length > 0 ? nextStory.scenarios[0].id : null);
        setActiveMapId(nextStory.maps?.length > 0 ? nextStory.maps[0].id : null);
        storyCatalogRef.current = remaining;
        setStoryCatalog(remaining);
        StorageService.setItem('tangent_story_catalog', remaining);
      } else {
        const defaultIdForUser = getDefaultProjectId(user);
        const freshDefaultId =
          storyId === LEGACY_DEFAULT_PROJECT_ID || storyId === defaultIdForUser
            ? `proj_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`
            : defaultIdForUser;
        unmarkStoryIdDeleted(freshDefaultId);
        useAdeStore.getState().setStoryScope?.(freshDefaultId);
        const fallback = {
          ...DEFAULT_UNIVERSE_STATE,
          id: freshDefaultId,
          ...(user ? { ownerId: user.uid } : {}),
          updatedAt: new Date().toISOString()
        };
        treeHistoryRef.current?.reset(fallback.scenarios || []);
        isSyncingFromFirestore.current = true;
        lastSyncedCloudUpdatedAtRef.current = fallback.updatedAt;
        universeStateRef.current = fallback;
        setUniverseState(fallback);
        StorageService.setItem('tangent_universe_state', fallback);
        setIsDirty(false);
        setLocalOnlyPausedState(false);
        setSyncConflict(null);
        setStoryReadOnlyState(false);
        setActiveScenarioId(fallback.scenarios?.[0]?.id || null);
        setActiveMapId(null);
        storyCatalogRef.current = [fallback];
        setStoryCatalog([fallback]);
        StorageService.setItem('tangent_story_catalog', [fallback]);
      }

      if (typeof window !== 'undefined' && window.location.search.includes(storyId) && window.history.replaceState) {
        try {
          const url = new URL(window.location.href);
          if (url.searchParams.get('storyId') === storyId) {
            url.searchParams.delete('storyId');
            window.history.replaceState({}, '', url.pathname + url.search);
          }
        } catch {}
      }
    } else {
      storyCatalogRef.current = remaining;
      setStoryCatalog(remaining);
      StorageService.setItem('tangent_story_catalog', remaining);
      const activeId = universeStateRef.current?.id;
      const prunedActive = activeId ? remaining.find((s) => s?.id === activeId) : null;
      if (prunedActive && prunedActive !== universeStateRef.current) {
        universeStateRef.current = prunedActive;
        setUniverseState(prunedActive);
        StorageService.setItem('tangent_universe_state', prunedActive);
      }
    }

    if (user) {
      try {
        await deleteDoc(doc(db, 'user_stories', storyId));
      } catch (e) {
        console.warn('Failed to delete story doc from Firestore:', e);
      }
    }
  }, [
    storyCatalogRef,
    storyCatalog,
    publicStoryCatalogRef,
    publicStoryCatalog,
    currentUserRef,
    universeStateRef,
    debouncedSaveRef,
    setAllElementsCatalog,
    treeHistoryRef,
    isSyncingFromFirestore,
    lastSyncedCloudUpdatedAtRef,
    setUniverseState,
    setIsDirty,
    setLocalOnlyPausedState,
    setSyncConflict,
    setStoryReadOnlyState,
    setActiveScenarioId,
    setActiveMapId,
    setStoryCatalog
  ]);

  // ── MULTI-LAYER NARRATIVE COLLECTIONS (UP / SIDE / DOWN) ACTIONS ──
  const updateStoryLayers = useCallback((patch) => {
    if (isStoryReadOnlyRef.current) {
      showToast?.({ type: 'warning', text: 'Read-only story: clone or unlock project to modify narrative layers.' });
      return false;
    }
    if (!patch || typeof patch !== 'object') return false;
    let nextStorySnapshot = null;
    setUniverseState((prev) => {
      const currentLayers = normalizeStoryLayers(prev);
      const mergedLayers = normalizeStoryLayers({
        narrativeLayers: { ...currentLayers, ...patch }
      });
      nextStorySnapshot = { ...prev, narrativeLayers: mergedLayers, updatedAt: new Date().toISOString() };
      return nextStorySnapshot;
    });
    if (nextStorySnapshot) {
      setStoryCatalog((prev) => {
        const updated = (prev || []).map((s) => (s?.id === nextStorySnapshot.id ? nextStorySnapshot : s));
        storyCatalogRef.current = updated;
        StorageService.setItem('tangent_story_catalog', updated);
        return updated;
      });
      StorageService.setItem('tangent_universe_state', nextStorySnapshot);
    }
    setIsDirty(true);
    return true;
  }, [isStoryReadOnlyRef, setUniverseState, setStoryCatalog, storyCatalogRef, setIsDirty]);

  const setParentStory = useCallback((parentStoryId) => {
    const activeId = universeStateRef.current?.id;
    if (!activeId) return false;
    const candidateId = parentStoryId ? String(parentStoryId).trim() : null;
    if (!canSetParentStory(availableStoriesPool, activeId, candidateId)) {
      showToast?.({
        type: 'warning',
        text: 'Cannot link parent layer: selecting this story would create a circular ancestor loop.'
      });
      return false;
    }
    return updateStoryLayers({ parentStoryId: candidateId });
  }, [universeStateRef, availableStoriesPool, updateStoryLayers]);

  const mountParallelLayer = useCallback((storyId, options = {}) => {
    const activeId = universeStateRef.current?.id;
    const targetId = typeof storyId === 'string' ? storyId.trim() : '';
    if (!targetId || targetId === activeId) {
      showToast?.({ type: 'warning', text: 'Select a different story collection to mount in parallel.' });
      return false;
    }
    const currentLayers = normalizeStoryLayers(universeStateRef.current);
    const existing = Array.isArray(currentLayers.parallelLayers) ? currentLayers.parallelLayers : [];
    const nextMount = {
      storyId: targetId,
      ...(options.label ? { label: String(options.label).trim() } : {}),
      relation: options.relation || 'dimension',
      realmType: options.realmType || 'dream',
      active: options.active !== false,
      activationCondition: typeof options.activationCondition === 'string' ? options.activationCondition.trim() : '',
      includeElements: options.includeElements !== false,
      includeMaps: options.includeMaps !== false,
      priorityOffset: Number.isFinite(Number(options.priorityOffset)) ? Number(options.priorityOffset) : -6
    };
    const nextParallel = existing.some((m) => m.storyId === targetId)
      ? existing.map((m) => (m.storyId === targetId ? { ...m, ...nextMount } : m))
      : [...existing, nextMount];
    return updateStoryLayers({ parallelLayers: nextParallel });
  }, [universeStateRef, updateStoryLayers]);

  const unmountParallelLayer = useCallback((storyId) => {
    const currentLayers = normalizeStoryLayers(universeStateRef.current);
    const nextParallel = (currentLayers.parallelLayers || []).filter((m) => m.storyId !== storyId);
    return updateStoryLayers({ parallelLayers: nextParallel });
  }, [universeStateRef, updateStoryLayers]);

  const toggleParallelLayerActive = useCallback((storyId, active) => {
    const currentLayers = normalizeStoryLayers(universeStateRef.current);
    const nextParallel = (currentLayers.parallelLayers || []).map((m) =>
      m.storyId === storyId ? { ...m, active: active !== undefined ? Boolean(active) : !(m.active !== false) } : m
    );
    return updateStoryLayers({ parallelLayers: nextParallel });
  }, [universeStateRef, updateStoryLayers]);

  const mountChildLayer = useCallback((storyId, options = {}) => {
    const activeId = universeStateRef.current?.id;
    const targetId = typeof storyId === 'string' ? storyId.trim() : '';
    if (!targetId || targetId === activeId) {
      showToast?.({ type: 'warning', text: 'Cannot mount a story inside itself.' });
      return false;
    }
    const isAncestor = (layerStack?.up || []).some((u) => u.storyId === targetId);
    if (isAncestor) {
      showToast?.({ type: 'warning', text: 'Cannot mount an ancestor story as a child layer (cycle).' });
      return false;
    }
    const currentLayers = normalizeStoryLayers(universeStateRef.current);
    const existing = Array.isArray(currentLayers.childLayers) ? currentLayers.childLayers : [];
    const nextChildMount = {
      storyId: targetId,
      ...(options.label ? { label: String(options.label).trim() } : {}),
      includeElements: options.includeElements !== false,
      includeMaps: options.includeMaps !== false
    };
    const nextChildren = existing.some((m) => m.storyId === targetId)
      ? existing.map((m) => (m.storyId === targetId ? { ...m, ...nextChildMount } : m))
      : [...existing, nextChildMount];
    return updateStoryLayers({ childLayers: nextChildren });
  }, [universeStateRef, layerStack?.up, updateStoryLayers]);

  const unmountChildLayer = useCallback((storyId) => {
    const currentLayers = normalizeStoryLayers(universeStateRef.current);
    const nextChildren = (currentLayers.childLayers || []).filter((m) => m.storyId !== storyId);
    return updateStoryLayers({ childLayers: nextChildren });
  }, [universeStateRef, updateStoryLayers]);

  const createChildStory = useCallback((name, options = {}) => {
    if (!currentUserRef.current || isStoryReadOnlyRef.current) {
      showToast?.({ type: 'warning', text: 'Sign in required to create sub-stories.' });
      return null;
    }
    const parentStory = universeStateRef.current;
    const parentCfg = normalizeStoryLayers(parentStory);
    const childScale = options.scaleTier || getNextChildScaleTier(parentCfg.scaleTier);
    const childRealm = options.realmType || parentCfg.realmType || 'prime';
    const created = createNewStory(name || 'New Sub-Story', options.description || '', {
      scaleTier: childScale,
      realmType: childRealm,
      realmLabel: options.realmLabel || '',
      parentStoryId: parentStory?.id || null,
      openImmediately: options.openImmediately !== undefined ? Boolean(options.openImmediately) : true
    });
    if (created?.id && options.openImmediately === false) {
      mountChildLayer(created.id, { label: created.projectName });
    }
    return created;
  }, [isStoryReadOnlyRef, universeStateRef, createNewStory, mountChildLayer]);

  const promoteElementToLayer = useCallback(async (elementId, targetStoryId) => {
    if (isStoryReadOnlyRef.current || !elementId || !targetStoryId) return null;
    const sourceElem =
      (allElementsCatalogRef.current || []).find((e) => e && e.id === elementId) ||
      (elementsCatalogRef.current || []).find((e) => e && e.id === elementId);
    if (!sourceElem) return null;
    const targetStory = availableStoriesPool.find((s) => s?.id === targetStoryId);
    if (!targetStory) return null;
    const targetIsOwned =
      !targetStory.ownerId ||
      targetStory.ownerId === 'local' ||
      (currentUser && (targetStory.ownerId === currentUser.uid || targetStory.creatorId === currentUser.uid));
    if (!targetIsOwned) {
      showToast?.({ type: 'warning', text: 'Cannot promote element into a read-only story you do not own.' });
      return null;
    }
    const newId = sanitizeElementDocId(`elem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`);
    const promoted = attachCreatorTag(
      stripTransientLayerFields({
        ...sourceElem,
        id: newId,
        storyId: targetStoryId,
        overridesElementId: null,
        inheritedFromStoryId: null,
        layerSyncStatus: 'promoted',
        updatedAt: new Date().toISOString()
      }),
      localStorage.getItem('userHandle'),
      currentUser
    );
    const saved = await actionsRef.current.updateSavedElement?.(newId, promoted);
    if (saved) {
      showToast?.({
        type: 'success',
        text: `Promoted "${promoted.title || 'Element'}" to layer "${targetStory.projectName || targetStory.title || targetStoryId}".`
      });
    }
    return saved;
  }, [isStoryReadOnlyRef, allElementsCatalogRef, elementsCatalogRef, availableStoriesPool, currentUser, actionsRef]);

  return {
    availableStoriesPool,
    otherStoriesStable,
    activeLayerHeader,
    layerStack,
    cronicle,
    actions: {
      updateCronicle,
      updateWorkingMemory,
      applyCronicleDelta: applyCronicleDeltaAction,
      stageCronicleDeltas,
      acceptPendingDelta,
      acceptAllPendingDeltas,
      rejectPendingDelta,
      clearPendingDeltas,
      cloneElementToCronicle,
      createNewStory,
      openStory,
      closeStory,
      deleteStoryProject,
      updateStoryLayers,
      setParentStory,
      mountParallelLayer,
      unmountParallelLayer,
      toggleParallelLayerActive,
      mountChildLayer,
      unmountChildLayer,
      createChildStory,
      promoteElementToLayer
    }
  };
}
