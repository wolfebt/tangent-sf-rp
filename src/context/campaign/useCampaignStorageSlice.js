import { useCallback, useEffect, useRef } from 'react';
import { db, auth } from '../../firebase';
import { doc, setDoc, onSnapshot, collection, query, where, getDocs, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { attachCreatorTag } from '../../utils/creatorUtils';
import { createDebouncedSaver } from '../../utils/debounceUtils';
import { sanitizeFirestoreData } from '../../utils/firestoreUtils';
import { StorageService } from '../../services/storageService';
import { offloadMapBinaryFields, offloadElementBinaryFields } from '../../services/adeMediaStorageService';
import { normalizeElementType } from '../../pages/Foundry/ElementForge/elementSchemas';
import { createDefaultCronicleState } from '../../services/cronicleService.js';
import { showToast } from '../ToastContext';
import { showConfirm } from '../ConfirmContext';
import { sanitizeElementDocId } from '../../utils/adeElementPersistence';
import { useAdeStore } from '../../pages/Foundry/store/adeStore';
import {
  DEFAULT_CREATIVE_STATE,
  DEFAULT_UNIVERSE_STATE,
  LEGACY_DEFAULT_PROJECT_ID,
  formatExportFilename,
  getDefaultProjectId,
  getDeletedStoryIds,
  resolveProjectId,
  unmarkStoryIdDeleted
} from './campaignConstants';

export function useCampaignStorageSlice(shared) {
  const {
    universeState,
    setUniverseState,
    universeStateRef,
    setStoryCatalog,
    storyCatalogRef,
    setPublicStoryCatalog,
    setMapsCatalog,
    setAllElementsCatalog,
    allElementsCatalogRef,
    setActiveScenarioId,
    setActiveMapId,
    isDirty,
    setIsDirty,
    isDirtyRef,
    isStoryReadOnly,
    isStoryReadOnlyRef,
    isLocalOnlyPaused,
    isLocalOnlyPausedRef,
    currentUser,
    setCurrentUser,
    currentUserRef,
    cloudSyncStatus,
    setCloudSyncStatus,
    saveStatus,
    setSaveStatus,
    lastSavedTimestamp,
    setLastSavedTimestamp,
    saveError,
    setSaveError,
    lastCloudSavedAt,
    setLastCloudSavedAt,
    syncConflict,
    setSyncConflict,
    isSyncingFromFirestore,
    lastSyncedCloudUpdatedAtRef,
    debouncedSaveRef,
    treeHistoryRef,
    setLocalOnlyPausedState,
    setStoryReadOnlyState,
    actionsRef
  } = shared;

  const isInitialMount = useRef(true);
  const lastAutoSaveErrorToastRef = useRef({ at: 0, msg: '' });
  const prevAuthUidRef = useRef(auth?.currentUser?.uid || null);

  // Asynchronous StorageService hydration on initial mount (signed-in users only)
  useEffect(() => {
    if (!auth?.currentUser) return undefined;
    let isMounted = true;
    async function hydrateCacheFromStorage() {
      try {
        const [cachedUniverse, cachedStories, cachedMaps, cachedElements] = await Promise.all([
          StorageService.getItem('tangent_universe_state'),
          StorageService.getItem('tangent_story_catalog'),
          StorageService.getItem('tangent_maps_catalog'),
          StorageService.getItem('tangent_elements_catalog')
        ]);
        if (!isMounted) return;

        if (cachedUniverse && cachedUniverse.id && !getDeletedStoryIds().has(cachedUniverse.id)) {
          const activeUser = currentUserRef.current;
          const resolvedId = resolveProjectId(cachedUniverse.id, activeUser);
          const normalizedCached =
            resolvedId !== cachedUniverse.id &&
            (!cachedUniverse.ownerId || cachedUniverse.ownerId === 'local' || cachedUniverse.ownerId === activeUser?.uid)
              ? { ...cachedUniverse, id: resolvedId, ...(activeUser?.uid ? { ownerId: activeUser.uid } : {}) }
              : cachedUniverse;
          isSyncingFromFirestore.current = true;
          if (normalizedCached.updatedAt) lastSyncedCloudUpdatedAtRef.current = normalizedCached.updatedAt;
          setUniverseState(prev => {
            if (!prev || prev.id === LEGACY_DEFAULT_PROJECT_ID || prev.id === getDefaultProjectId(activeUser) || !prev.scenarios?.length) {
              return normalizedCached;
            }
            return prev;
          });
        }

        if (Array.isArray(cachedStories) && cachedStories.length > 0) {
          const deletedIds = getDeletedStoryIds();
          const filteredCachedStories = cachedStories.filter(s => s && !deletedIds.has(s.id));
          if (filteredCachedStories.length > 0) setStoryCatalog(filteredCachedStories);
        }
        if (Array.isArray(cachedMaps) && cachedMaps.length > 0) setMapsCatalog(cachedMaps);
        if (Array.isArray(cachedElements) && cachedElements.length > 0) {
          setAllElementsCatalog(cachedElements.map(e => (e && e.type ? { ...e, type: normalizeElementType(e.type) } : e)));
        }
      } catch (err) {
        console.warn('[CampaignContext] Failed to hydrate local cache from StorageService:', err);
      }
    }
    hydrateCacheFromStorage();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    const scopeId = universeState?.id || 'default';
    try { useAdeStore.getState()?.setStoryScope?.(scopeId); } catch {}
  }, [universeState?.id]);

  // Auth listener with full logout memory & local cache wipe
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      const prevUid = prevAuthUidRef.current;
      const nextUid = user?.uid || null;
      setCurrentUser(user);
      if (!user) {
        if (prevUid) {
          debouncedSaveRef.current?.cancel();
          treeHistoryRef.current?.reset([]);
          isSyncingFromFirestore.current = false;
          lastSyncedCloudUpdatedAtRef.current = null;
          universeStateRef.current = DEFAULT_UNIVERSE_STATE;
          storyCatalogRef.current = [];
          allElementsCatalogRef.current = [];
          setUniverseState(DEFAULT_UNIVERSE_STATE);
          setStoryCatalog([]);
          setAllElementsCatalog([]);
          setMapsCatalog([]);
          setActiveScenarioId(null);
          setActiveMapId(null);
          setIsDirty(false);
          setSyncConflict(null);
          setStoryReadOnlyState(false);
          try {
            localStorage.removeItem('tangent_universe_state');
            localStorage.removeItem('tangent_story_catalog');
            localStorage.removeItem('tangent_maps_catalog');
            localStorage.removeItem('tangent_elements_catalog');
          } catch {}
          if (typeof StorageService?.removeItem === 'function') {
            StorageService.removeItem('tangent_universe_state');
            StorageService.removeItem('tangent_story_catalog');
            StorageService.removeItem('tangent_maps_catalog');
            StorageService.removeItem('tangent_elements_catalog');
          }
        }
        setLocalOnlyPausedState(false);
        setCloudSyncStatus('offline');
        setSaveStatus('offline');
        prevAuthUidRef.current = null;
        return;
      }
      prevAuthUidRef.current = nextUid;
      const targetDefaultId = getDefaultProjectId(user);
      const curr = universeStateRef.current;
      if (curr && curr.id === LEGACY_DEFAULT_PROJECT_ID && (!curr.ownerId || curr.ownerId === 'local' || curr.ownerId === user.uid)) {
        const migrated = { ...curr, id: targetDefaultId, ownerId: user.uid };
        isSyncingFromFirestore.current = true;
        universeStateRef.current = migrated;
        setUniverseState(migrated);
        StorageService.setItem('tangent_universe_state', migrated);
      }
      setStoryCatalog((prev) => {
        if (!Array.isArray(prev)) return prev;
        let changed = false;
        const next = prev.map((entry) => {
          if (entry && entry.id === LEGACY_DEFAULT_PROJECT_ID && (!entry.ownerId || entry.ownerId === 'local' || entry.ownerId === user.uid)) {
            changed = true;
            return { ...entry, id: targetDefaultId, ownerId: user.uid };
          }
          return entry;
        });
        if (changed) {
          storyCatalogRef.current = next;
          StorageService.setItem('tangent_story_catalog', next);
          return next;
        }
        return prev;
      });
    });
    return () => unsub();
  }, [setCurrentUser, setLocalOnlyPausedState, setCloudSyncStatus, setSaveStatus, universeStateRef, isSyncingFromFirestore, setUniverseState, setStoryCatalog, storyCatalogRef]);

  // Fetch all Cloud DB Story Projects, Elements & Maps Catalog on Auth
  useEffect(() => {
    if (!currentUser) {
      setCloudSyncStatus('offline');
      return;
    }
    setCloudSyncStatus('syncing');

    const storiesQuery = query(collection(db, 'user_stories'), where('ownerId', '==', currentUser.uid));
    getDocs(storiesQuery).then((snap) => {
      const deletedIds = getDeletedStoryIds();
      const stories = snap.docs.map(d => ({ ...d.data(), id: d.id })).filter(s => !deletedIds.has(s.id));
      if (stories.length > 0) {
        setStoryCatalog(prev => {
          const map = new Map(prev.filter(s => !deletedIds.has(s.id)).map(s => [s.id, s]));
          stories.forEach(s => map.set(s.id, s));
          const merged = Array.from(map.values());
          StorageService.setItem('tangent_story_catalog', merged);
          return merged;
        });
      }
    }).catch(e => console.warn('Failed to load user stories from cloud:', e));

    const elementsQuery = query(collection(db, 'story_elements'), where('authorUid', '==', currentUser.uid));
    getDocs(elementsQuery).then((snap) => {
      const elems = snap.docs.map(d => {
        const data = d.data();
        return { ...data, id: d.id, ...(data?.type ? { type: normalizeElementType(data.type) } : {}) };
      });
      if (elems.length > 0) {
        setAllElementsCatalog(prev => {
          const map = new Map(prev.map(e => [e.id, e]));
          elems.forEach(e => map.set(e.id, e));
          const merged = Array.from(map.values());
          StorageService.setItem('tangent_elements_catalog', merged);
          return merged;
        });
      }
    }).catch(e => console.warn('Failed to load elements catalog from cloud:', e));

    const mapsQuery = query(collection(db, 'story_maps'), where('authorUid', '==', currentUser.uid));
    getDocs(mapsQuery).then((snap) => {
      const maps = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      if (maps.length > 0) {
        setMapsCatalog(prev => {
          const map = new Map(prev.map(e => [e.id, e]));
          maps.forEach(e => map.set(e.id, e));
          const merged = Array.from(map.values());
          StorageService.setItem('tangent_maps_catalog', merged);
          return merged;
        });
      }
    }).catch(e => console.warn('Failed to load maps catalog from cloud:', e));
  }, [currentUser, setCloudSyncStatus, setStoryCatalog, setAllElementsCatalog, setMapsCatalog]);

  // Real-time Firestore Subscription for the Active Story Project
  useEffect(() => {
    if (!currentUser || !universeState?.id) {
      if (!currentUser) setCloudSyncStatus('offline');
      return;
    }
    const activeStoryId = universeState.id;
    if (activeStoryId === LEGACY_DEFAULT_PROJECT_ID && (!universeState?.ownerId || universeState.ownerId !== currentUser.uid)) {
      return;
    }
    const storyDocRef = doc(db, 'user_stories', activeStoryId);
    const unsub = onSnapshot(storyDocRef, (snap) => {
      if (isLocalOnlyPausedRef.current || snap.metadata.hasPendingWrites) return;
      if (snap.exists()) {
        const firestoreData = snap.data();
        if (isSyncingFromFirestore.current) return;
        if (lastSyncedCloudUpdatedAtRef.current && firestoreData.updatedAt === lastSyncedCloudUpdatedAtRef.current) {
          setCloudSyncStatus('synced');
          return;
        }
        if (universeStateRef.current?.updatedAt && firestoreData.updatedAt === universeStateRef.current.updatedAt) {
          lastSyncedCloudUpdatedAtRef.current = firestoreData.updatedAt;
          setCloudSyncStatus('synced');
          return;
        }
        const remoteTime = firestoreData.updatedAt ? new Date(firestoreData.updatedAt).getTime() : 0;
        const lastSyncedTime = lastSyncedCloudUpdatedAtRef.current ? new Date(lastSyncedCloudUpdatedAtRef.current).getTime() : 0;
        if (remoteTime <= lastSyncedTime && lastSyncedTime > 0) {
          setCloudSyncStatus('synced');
          return;
        }
        if (isDirtyRef.current && lastSyncedTime > 0 && remoteTime > lastSyncedTime) {
          console.warn('[StoryFoundry] Remote story document updated while local edits exist:', activeStoryId);
          setCloudSyncStatus('conflict');
          setSyncConflict({
            type: 'remote_update',
            cloudData: firestoreData,
            localData: universeStateRef.current,
            cloudUpdatedAt: firestoreData.updatedAt || 'Unknown',
            localUpdatedAt: universeStateRef.current?.updatedAt || 'Unknown'
          });
          return;
        }
        debouncedSaveRef.current?.cancel();
        isSyncingFromFirestore.current = true;
        lastSyncedCloudUpdatedAtRef.current = firestoreData.updatedAt || new Date().toISOString();
        setUniverseState(firestoreData);
        setIsDirty(false);
        setCloudSyncStatus('synced');
        setLastCloudSavedAt(new Date().toLocaleTimeString());
      } else {
        setCloudSyncStatus('synced');
      }
    }, (err) => {
      console.warn('[StoryFoundry] Firestore story listener error:', err.message);
      setCloudSyncStatus('error');
    });
    return () => unsub();
  }, [currentUser, universeState?.id, universeState?.ownerId]);

  // Check URL query parameters for direct story view (?storyId=STORY_ID)
  useEffect(() => {
    const targetStoryId = new URLSearchParams(window.location.search).get('storyId');
    if (!targetStoryId) return;
    getDoc(doc(db, 'user_stories', targetStoryId)).then((snap) => {
      if (!snap.exists()) {
        showToast({ type: 'warning', text: 'Requested story project was not found.' });
        return;
      }
      const storyData = snap.data();
      const isLocalDoc = !storyData.ownerId || storyData.ownerId === 'local';
      const isOwner = Boolean(currentUser && (isLocalDoc || storyData.ownerId === currentUser.uid));
      if (storyData.isPublic || isOwner) {
        debouncedSaveRef.current?.cancel();
        treeHistoryRef.current?.reset(storyData.scenarios || []);
        isSyncingFromFirestore.current = true;
        lastSyncedCloudUpdatedAtRef.current = storyData.updatedAt || null;
        universeStateRef.current = storyData;
        setUniverseState(storyData);
        if (currentUser) {
          StorageService.setItem('tangent_universe_state', storyData);
        }
        setIsDirty(false);
        setLocalOnlyPausedState(false);
        setSyncConflict(null);
        setStoryReadOnlyState(!isOwner);
        setActiveScenarioId(storyData.scenarios?.length > 0 ? storyData.scenarios[0].id : null);
        setActiveMapId(storyData.maps?.length > 0 ? storyData.maps[0].id : null);
      } else {
        showToast({ type: 'warning', text: 'This story project is private.' });
      }
    }).catch((err) => console.warn('Failed to load public story project:', err));
  }, [currentUser]);

  const confirmIfDirty = useCallback(async (actionCallback, customMsg) => {
    if (isDirtyRef.current) {
      const msg = customMsg || `Warning: You have unsaved or modified fields in your current story project ("${universeStateRef.current?.projectName || 'Untitled'}"). Creating or opening a new story will clear out the current active workspace. Do you want to proceed?`;
      const ok = await showConfirm({ title: 'Unsaved Changes', message: msg, confirmLabel: 'Proceed', danger: true });
      if (!ok) return false;
    }
    if (typeof actionCallback === 'function') actionCallback();
    return true;
  }, [isDirtyRef, universeStateRef]);

  const offloadScenarioTree = useCallback(async (nodes = [], userId) => {
    return Promise.all(
      (nodes || []).map(async (node) => {
        const offloadedNode = await offloadElementBinaryFields(node, { userId });
        if (Array.isArray(offloadedNode.children) && offloadedNode.children.length > 0) {
          return { ...offloadedNode, children: await offloadScenarioTree(offloadedNode.children, userId) };
        }
        return offloadedNode;
      })
    );
  }, []);

  const patchOffloadedUrlsIntoUniverseState = useCallback((preparedMaps, preparedScenarios, rawMaps = [], rawScenarios = []) => {
    if (isStoryReadOnlyRef.current) return;
    const mapsChanged = JSON.stringify(preparedMaps) !== JSON.stringify(rawMaps || []);
    const scenariosChanged = JSON.stringify(preparedScenarios) !== JSON.stringify(rawScenarios || []);
    if (!mapsChanged && !scenariosChanged) return;

    const mapById = new Map((preparedMaps || []).map(m => [m.id, m]));
    const urlMapFromTree = new Map();
    const collectUrls = (nodes = []) => {
      nodes.forEach(n => {
        if (n?.id) urlMapFromTree.set(n.id, n);
        if (Array.isArray(n?.children)) collectUrls(n.children);
      });
    };
    collectUrls(preparedScenarios);
    const patchTreeUrls = (nodes = []) =>
      nodes.map(n => {
        const p = urlMapFromTree.get(n.id);
        const patchedChildren = Array.isArray(n.children) ? patchTreeUrls(n.children) : [];
        if (!p) return { ...n, children: patchedChildren };
        const patchedFields = (n.fields && typeof n.fields === 'object' && p.fields && typeof p.fields === 'object')
          ? {
              ...n.fields,
              ...(typeof p.fields.imageUrl === 'string' && p.fields.imageUrl.startsWith('http') ? { imageUrl: p.fields.imageUrl } : {}),
              ...(typeof p.fields.portraitUrl === 'string' && p.fields.portraitUrl.startsWith('http') ? { portraitUrl: p.fields.portraitUrl } : {}),
              ...(typeof p.fields.tokenUrl === 'string' && p.fields.tokenUrl.startsWith('http') ? { tokenUrl: p.fields.tokenUrl } : {})
            }
          : n.fields;
        return {
          ...n,
          ...(typeof p.imageUrl === 'string' && p.imageUrl.startsWith('http') ? { imageUrl: p.imageUrl } : {}),
          ...(typeof p.portraitUrl === 'string' && p.portraitUrl.startsWith('http') ? { portraitUrl: p.portraitUrl } : {}),
          ...(typeof p.avatarUrl === 'string' && p.avatarUrl.startsWith('http') ? { avatarUrl: p.avatarUrl } : {}),
          ...(typeof p.tokenUrl === 'string' && p.tokenUrl.startsWith('http') ? { tokenUrl: p.tokenUrl } : {}),
          ...(patchedFields !== undefined ? { fields: patchedFields } : {}),
          children: patchedChildren
        };
      });
    setUniverseState(prev => ({
      ...prev,
      ...(mapsChanged ? { maps: (prev.maps || []).map(m => mapById.get(m.id) || m) } : {}),
      ...(scenariosChanged ? { scenarios: patchTreeUrls(prev.scenarios || []) } : {})
    }));
  }, [isStoryReadOnlyRef, setUniverseState]);

  const executeCloudSave = useCallback(async (stateToSave) => {
    if (isStoryReadOnlyRef.current) return false;
    if (isLocalOnlyPausedRef.current) {
      setCloudSyncStatus('offline');
      setSaveStatus('offline');
      return false;
    }
    if (!stateToSave?.id) return false;
    if (stateToSave.ownerId && stateToSave.ownerId !== 'local' && currentUser && stateToSave.ownerId !== currentUser.uid) return false;
    if (!currentUser) {
      setCloudSyncStatus('offline');
      setSaveStatus('offline');
      return false;
    }
    setSaveStatus('saving');
    setCloudSyncStatus('syncing');
    setSaveError(null);

    try {
      const currentProjectId = resolveProjectId(stateToSave.id, currentUser);
      const savedUpdatedAt = stateToSave.updatedAt || new Date().toISOString();
      const [preparedMaps, preparedScenarios] = await Promise.all([
        Promise.all((stateToSave.maps || []).map(m => offloadMapBinaryFields(m, { userId: currentUser.uid }))),
        offloadScenarioTree(stateToSave.scenarios || [], currentUser.uid)
      ]);
      patchOffloadedUrlsIntoUniverseState(preparedMaps, preparedScenarios, stateToSave.maps, stateToSave.scenarios);
      const payload = { ...stateToSave, maps: preparedMaps, scenarios: preparedScenarios, id: currentProjectId, updatedAt: savedUpdatedAt };
      lastSyncedCloudUpdatedAtRef.current = payload.updatedAt;
      await Promise.all([
        setDoc(doc(db, 'user_stories', currentProjectId), sanitizeFirestoreData({ ...payload, ownerId: currentUser.uid }), { merge: true }),
        actionsRef.current.saveAllElementsIndependently?.(preparedScenarios, currentUser),
        actionsRef.current.saveAllMapsIndependently?.(preparedMaps, currentUser)
      ]);
      lastSyncedCloudUpdatedAtRef.current = payload.updatedAt;
      setSaveStatus('saved');
      setCloudSyncStatus('synced');
      const now = Date.now();
      setLastSavedTimestamp(now);
      setLastCloudSavedAt(new Date(now).toLocaleTimeString());
      if (!debouncedSaveRef.current?.isPending()) setIsDirty(false);
    } catch (err) {
      console.error('[CampaignContext] Cloud save failure:', err);
      const msg = err?.message || 'Failed to sync with cloud.';
      setSaveStatus('error');
      setCloudSyncStatus('error');
      setSaveError(msg);
      const now = Date.now();
      if (now - lastAutoSaveErrorToastRef.current.at > 30000 || lastAutoSaveErrorToastRef.current.msg !== msg) {
        lastAutoSaveErrorToastRef.current = { at: now, msg };
        showToast({ type: 'error', text: `Cloud auto-save failed: ${msg}. Local copy preserved.` });
      }
      throw err;
    }
  }, [currentUser, offloadScenarioTree, patchOffloadedUrlsIntoUniverseState, actionsRef, isStoryReadOnlyRef, isLocalOnlyPausedRef, setCloudSyncStatus, setSaveStatus, setSaveError, lastSyncedCloudUpdatedAtRef, setLastSavedTimestamp, setLastCloudSavedAt, debouncedSaveRef, setIsDirty]);

  useEffect(() => {
    debouncedSaveRef.current = createDebouncedSaver(executeCloudSave, 1500);
    return () => { debouncedSaveRef.current?.cancel(); };
  }, [executeCloudSave, debouncedSaveRef]);

  const triggerSave = useCallback((overrideImmediate = false) => {
    if (isStoryReadOnlyRef.current || isLocalOnlyPausedRef.current || !universeStateRef.current?.id) return Promise.resolve();
    setSaveStatus('unsaved');
    setIsDirty(true);
    return overrideImmediate ? debouncedSaveRef.current?.flush() : debouncedSaveRef.current?.(universeStateRef.current);
  }, [isStoryReadOnlyRef, isLocalOnlyPausedRef, universeStateRef, setSaveStatus, setIsDirty, debouncedSaveRef]);

  const forceSaveNow = useCallback(async () => {
    if (isStoryReadOnlyRef.current) return false;
    if (debouncedSaveRef.current?.isPending()) return await debouncedSaveRef.current.flush();
    if (universeStateRef.current) return await executeCloudSave(universeStateRef.current);
  }, [isStoryReadOnlyRef, debouncedSaveRef, universeStateRef, executeCloudSave]);

  // Auto-persist active universe state (signed-in writable users only)
  useEffect(() => {
    if (isInitialMount.current) { isInitialMount.current = false; return; }
    if (isSyncingFromFirestore.current) { isSyncingFromFirestore.current = false; return; }
    if (isStoryReadOnly || !currentUser || syncConflict) return;

    const currentProjectId = resolveProjectId(universeState.id, currentUser);
    unmarkStoryIdDeleted(currentProjectId);
    const updatedState = { ...universeState, id: currentProjectId, updatedAt: new Date().toISOString() };
    StorageService.setItem('tangent_universe_state', updatedState);
    setStoryCatalog(prev => {
      const exists = prev.some(s => s.id === currentProjectId);
      const updatedCatalog = exists ? prev.map(s => s.id === currentProjectId ? updatedState : s) : [...prev, updatedState];
      storyCatalogRef.current = updatedCatalog;
      StorageService.setItem('tangent_story_catalog', updatedCatalog);
      return updatedCatalog;
    });
    if (!currentUser || isLocalOnlyPaused) {
      setCloudSyncStatus('offline');
      setSaveStatus('offline');
      return;
    }
    setSaveStatus('unsaved');
    setIsDirty(true);
    debouncedSaveRef.current?.(updatedState);
  }, [universeState, isStoryReadOnly, currentUser, syncConflict, isLocalOnlyPaused]);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (debouncedSaveRef.current?.isPending()) {
        debouncedSaveRef.current.flush();
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      debouncedSaveRef.current?.flush();
    };
  }, [debouncedSaveRef]);

  const pushUniverseToCloud = useCallback(async (options = {}) => {
    if (isStoryReadOnlyRef.current) return false;
    if (!currentUser) {
      if (options.showSuccessAlert !== false) showToast({ type: 'warning', text: "Please login to push data to Cloud DB." });
      return false;
    }
    try {
      setCloudSyncStatus('syncing');
      setSaveStatus('saving');
      const currentProjectId = resolveProjectId(universeStateRef.current?.id, currentUser);
      const userStoryDoc = doc(db, 'user_stories', currentProjectId);
      if (!options.force) {
        const snap = await getDoc(userStoryDoc);
        if (snap.exists()) {
          const cloudData = snap.data();
          const cloudUpdatedAt = cloudData.updatedAt;
          if (cloudUpdatedAt && lastSyncedCloudUpdatedAtRef.current) {
            if (new Date(cloudUpdatedAt).getTime() > new Date(lastSyncedCloudUpdatedAtRef.current).getTime()) {
              setSyncConflict({
                type: 'push_conflict',
                cloudData,
                localData: universeStateRef.current,
                cloudUpdatedAt,
                localUpdatedAt: universeStateRef.current?.updatedAt || new Date().toISOString()
              });
              setCloudSyncStatus('conflict');
              setSaveStatus('unsaved');
              return false;
            }
          }
        }
      }
      setLocalOnlyPausedState(false);
      const updatedTime = new Date().toISOString();
      const currentState = universeStateRef.current;
      const [preparedMaps, preparedScenarios] = await Promise.all([
        Promise.all((currentState.maps || []).map(m => offloadMapBinaryFields(m, { userId: currentUser.uid }))),
        offloadScenarioTree(currentState.scenarios || [], currentUser.uid)
      ]);
      patchOffloadedUrlsIntoUniverseState(preparedMaps, preparedScenarios, currentState.maps, currentState.scenarios);
      const updatedState = { ...currentState, maps: preparedMaps, scenarios: preparedScenarios, id: currentProjectId, updatedAt: updatedTime };
      await Promise.all([
        setDoc(userStoryDoc, sanitizeFirestoreData({ ...updatedState, ownerId: currentUser.uid }), { merge: true }),
        actionsRef.current.saveAllElementsIndependently?.(preparedScenarios, currentUser),
        actionsRef.current.saveAllMapsIndependently?.(preparedMaps, currentUser)
      ]);
      lastSyncedCloudUpdatedAtRef.current = updatedTime;
      setSyncConflict(null);
      setSaveStatus('saved');
      setCloudSyncStatus('synced');
      setIsDirty(false);
      const now = Date.now();
      setLastSavedTimestamp(now);
      setLastCloudSavedAt(new Date(now).toLocaleTimeString());
      if (options.showSuccessAlert !== false) showToast({ type: 'success', text: "Story project successfully pushed to Cloud DB." });
      return true;
    } catch (err) {
      console.error("Failed to push to Cloud DB:", err);
      setSaveStatus('error');
      setCloudSyncStatus('error');
      setSaveError(err.message || 'Failed to push to Cloud DB');
      showToast({ type: 'error', text: `Cloud DB Push failed: ${err.message}` });
      return false;
    }
  }, [currentUser, offloadScenarioTree, patchOffloadedUrlsIntoUniverseState, actionsRef, isStoryReadOnlyRef, setCloudSyncStatus, setSaveStatus, universeStateRef, lastSyncedCloudUpdatedAtRef, setSyncConflict, setLocalOnlyPausedState, setIsDirty, setLastSavedTimestamp, setLastCloudSavedAt, setSaveError]);

  const triggerStorySave = useCallback(() => {
    if (isStoryReadOnlyRef.current) return;
    if (debouncedSaveRef.current?.isPending()) debouncedSaveRef.current.flush();
    else if (isDirtyRef.current) pushUniverseToCloud({ showSuccessAlert: false, force: false });
  }, [isStoryReadOnlyRef, debouncedSaveRef, isDirtyRef, pushUniverseToCloud]);

  const pullUniverseFromCloud = useCallback(async () => {
    if (!currentUser) {
      showToast({ type: 'warning', text: "Please login to pull data from Cloud DB." });
      return false;
    }
    try {
      setCloudSyncStatus('syncing');
      const currentProjectId = resolveProjectId(universeStateRef.current?.id, currentUser);
      const snap = await getDoc(doc(db, 'user_stories', currentProjectId));
      if (snap.exists()) {
        const firestoreData = snap.data();
        debouncedSaveRef.current?.cancel();
        treeHistoryRef.current?.reset(firestoreData.scenarios || []);
        isSyncingFromFirestore.current = true;
        lastSyncedCloudUpdatedAtRef.current = firestoreData.updatedAt || new Date().toISOString();
        setUniverseState(firestoreData);
        setLocalOnlyPausedState(false);
        setSyncConflict(null);
        setIsDirty(false);
        setCloudSyncStatus('synced');
        setLastCloudSavedAt(new Date().toLocaleTimeString());
        showToast({ type: 'success', text: "Story project successfully pulled from Cloud DB." });
        return true;
      }
      showToast({ type: 'warning', text: "No Cloud DB document found for this story project." });
      setCloudSyncStatus('synced');
      return false;
    } catch (err) {
      console.error("Failed to pull from Cloud DB:", err);
      setCloudSyncStatus('error');
      showToast({ type: 'error', text: `Cloud DB Pull failed: ${err.message}` });
      return false;
    }
  }, [currentUser, setCloudSyncStatus, universeStateRef, debouncedSaveRef, treeHistoryRef, isSyncingFromFirestore, lastSyncedCloudUpdatedAtRef, setUniverseState, setLocalOnlyPausedState, setSyncConflict, setIsDirty, setLastCloudSavedAt]);

  const resolveConflictOverwrite = useCallback(() => pushUniverseToCloud({ force: true, showSuccessAlert: true }), [pushUniverseToCloud]);
  const resolveConflictPull = useCallback(() => pullUniverseFromCloud(), [pullUniverseFromCloud]);
  const resolveConflictCancel = useCallback(() => {
    debouncedSaveRef.current?.cancel();
    setLocalOnlyPausedState(true);
    setSyncConflict(null);
    setCloudSyncStatus('offline');
    setSaveStatus('offline');
    showToast({ type: 'info', text: 'Cloud sync paused (local-only mode). Use Push or Pull to resume.' });
  }, [debouncedSaveRef, setLocalOnlyPausedState, setSyncConflict, setCloudSyncStatus, setSaveStatus]);

  const toggleStoryVisibility = useCallback(async (storyId, targetIsPublic) => {
    if (isStoryReadOnlyRef.current) return false;
    const target = storyCatalogRef.current.find(s => s.id === storyId) || (universeStateRef.current?.id === storyId ? universeStateRef.current : null);
    if (target?.ownerId && target.ownerId !== 'local' && (!currentUser || target.ownerId !== currentUser.uid)) return false;
    setStoryCatalog(prev => {
      const updated = prev.map(s => s.id === storyId ? { ...s, isPublic: targetIsPublic } : s);
      StorageService.setItem('tangent_story_catalog', updated);
      return updated;
    });
    if (universeStateRef.current?.id === storyId) {
      setUniverseState(prev => ({ ...prev, isPublic: targetIsPublic }));
    }
    if (currentUser) {
      try {
        await setDoc(doc(db, 'user_stories', storyId), sanitizeFirestoreData({ isPublic: targetIsPublic, ownerId: currentUser.uid }), { merge: true });
      } catch (err) {
        console.warn('Failed to update story visibility in cloud:', err);
      }
    }
    return true;
  }, [isStoryReadOnlyRef, storyCatalogRef, universeStateRef, currentUser, setStoryCatalog, setUniverseState]);

  const loadPublicStories = useCallback(async () => {
    try {
      const snap = await getDocs(query(collection(db, 'user_stories'), where('isPublic', '==', true)));
      const publicStories = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(s => s.isPublic === true);
      setPublicStoryCatalog(publicStories);
      return publicStories;
    } catch (err) {
      console.warn('Failed to fetch public community stories:', err);
      return [];
    }
  }, [setPublicStoryCatalog]);

  const clonePublicStory = useCallback((storyToClone) => {
    if (!auth?.currentUser) {
      showToast({ type: 'info', text: 'Sign in required to clone public stories.' });
      return null;
    }
    const source = storyToClone || universeStateRef.current;
    const newId = `proj_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const ownerUid = currentUser ? currentUser.uid : 'local';
    const elementIdMap = {};
    const sourceElems = [
      ...(Array.isArray(source.elements) ? source.elements : []),
      ...(allElementsCatalogRef.current || []).filter(e => e && e.storyId && e.storyId === source.id)
    ];
    const clonedElements = [];
    const seenSourceElIds = new Set();
    for (const el of sourceElems) {
      if (!el || !el.id || seenSourceElIds.has(el.id)) continue;
      seenSourceElIds.add(el.id);
      const clonedElId = `elem_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      elementIdMap[el.id] = clonedElId;
      clonedElements.push(attachCreatorTag({
        ...el, id: clonedElId, storyId: newId, isPublic: false, authorUid: ownerUid, creatorId: ownerUid, updatedAt: new Date().toISOString()
      }, localStorage.getItem('userHandle'), currentUser));
    }
    const remapHubEntry = (entry) => {
      if (typeof entry === 'string') return elementIdMap[entry] || entry;
      if (entry && typeof entry === 'object') return { ...entry, assetId: elementIdMap[entry.assetId] || entry.assetId };
      return entry;
    };
    const cloneScenarioTree = (nodes) => Array.isArray(nodes) ? nodes.map(sc => sc ? {
      ...sc,
      id: `scen_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      storyId: newId,
      ownerId: ownerUid,
      createdBy: ownerUid,
      ...(Array.isArray(sc.linkedElements) ? { linkedElements: sc.linkedElements.map(id => elementIdMap[id] || id) } : {}),
      ...(Array.isArray(sc.assetHub) ? { assetHub: sc.assetHub.map(remapHubEntry) } : {}),
      ...(Array.isArray(sc.children) ? { children: cloneScenarioTree(sc.children) } : {})
    } : sc) : [];

    const clonedScenarios = cloneScenarioTree(source.scenarios);
    const clonedMaps = Array.isArray(source.maps)
      ? source.maps.map(m => m ? { ...m, id: `map_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`, storyId: newId, ownerId: ownerUid, createdBy: ownerUid, creatorId: ownerUid, authorUid: ownerUid } : m)
      : [];
    const sourceCreative = source.creativeState || {};
    const rawStory = {
      ...source, id: newId, projectName: `${source.projectName || 'Untitled Story'} (Copy)`, isPublic: false,
      ownerId: ownerUid, createdBy: ownerUid, authorId: ownerUid, gmId: ownerUid, scenarios: clonedScenarios, maps: clonedMaps,
      creativeState: { ...sourceCreative, ...(Array.isArray(sourceCreative.linkedElements) ? { linkedElements: sourceCreative.linkedElements.map(remapHubEntry) } : {}) },
      updatedAt: new Date().toISOString()
    };
    delete rawStory.elements;
    const newStory = attachCreatorTag(rawStory, localStorage.getItem('userHandle'), currentUser);

    if (clonedElements.length > 0) {
      setAllElementsCatalog(prev => {
        const updated = [...clonedElements, ...prev];
        StorageService.setItem('tangent_elements_catalog', updated);
        return updated;
      });
    }
    debouncedSaveRef.current?.cancel();
    treeHistoryRef.current?.reset(newStory.scenarios || []);
    isSyncingFromFirestore.current = false;
    lastSyncedCloudUpdatedAtRef.current = newStory.updatedAt;
    universeStateRef.current = newStory;
    setUniverseState(newStory);
    StorageService.setItem('tangent_universe_state', newStory);
    setStoryReadOnlyState(false);
    setIsDirty(false);
    setLocalOnlyPausedState(false);
    setSyncConflict(null);
    setActiveScenarioId(clonedScenarios[0]?.id || null);
    setActiveMapId(clonedMaps[0]?.id || null);
    try {
      const store = useAdeStore.getState();
      store?.closeAllModals?.();
      store?.setEditingElement?.(null);
      store?.setStoryScope?.(newId);
    } catch {}
    setStoryCatalog(prev => {
      const updated = [newStory, ...prev.filter(s => s.id !== newId)];
      StorageService.setItem('tangent_story_catalog', updated);
      return updated;
    });
    if (currentUser) setDoc(doc(db, 'user_stories', newId), sanitizeFirestoreData(newStory)).catch(e => console.warn(e));
    if (window.history.replaceState) {
      window.history.replaceState({ path: `${window.location.protocol}//${window.location.host}${window.location.pathname}` }, '', `${window.location.protocol}//${window.location.host}${window.location.pathname}`);
    }
    showToast({ type: 'success', text: `Successfully cloned "${source.projectName}" to your ADE Studio catalog.` });
  }, [universeStateRef, currentUser, allElementsCatalogRef, setAllElementsCatalog, debouncedSaveRef, treeHistoryRef, isSyncingFromFirestore, lastSyncedCloudUpdatedAtRef, setUniverseState, setStoryReadOnlyState, setIsDirty, setLocalOnlyPausedState, setSyncConflict, setActiveScenarioId, setActiveMapId, setStoryCatalog]);

  const handleClearUniverse = useCallback(async () => {
    if (isStoryReadOnlyRef.current) return false;
    const currentProjectId = resolveProjectId(universeStateRef.current?.id, currentUser);
    debouncedSaveRef.current?.cancel();
    setLocalOnlyPausedState(false);
    treeHistoryRef.current?.reset(DEFAULT_UNIVERSE_STATE.scenarios || []);
    useAdeStore.getState()?.clearActiveStoryFlags?.(currentProjectId);
    await StorageService.removeItem('tangent_universe_state');
    const resetState = {
      ...DEFAULT_UNIVERSE_STATE, id: currentProjectId, ...(currentUser ? { ownerId: currentUser.uid } : {}), updatedAt: new Date().toISOString()
    };
    setUniverseState(resetState);
    setActiveScenarioId(null);
    setActiveMapId(null);
    setIsDirty(false);
    if (currentUser) {
      try {
        await setDoc(doc(db, 'user_stories', currentProjectId), sanitizeFirestoreData({ ...resetState, ownerId: currentUser.uid }));
      } catch (err) {
        console.warn('Firestore universe clear failed:', err.message);
      }
    }
    return true;
  }, [isStoryReadOnlyRef, universeStateRef, currentUser, debouncedSaveRef, setLocalOnlyPausedState, treeHistoryRef, setUniverseState, setActiveScenarioId, setActiveMapId, setIsDirty]);

  const handleSaveLocal = useCallback(() => {
    const curr = universeStateRef.current;
    const blob = new Blob([JSON.stringify({ type: "TangentUniverse", version: "2.0", data: curr }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = formatExportFilename(curr?.projectName, 'universe', 'json');
    a.click();
    URL.revokeObjectURL(url);
    setIsDirty(false);
  }, [universeStateRef, setIsDirty]);

  const handleLoadLocal = useCallback((file) => {
    if (!auth?.currentUser || isStoryReadOnlyRef.current) {
      showToast({ type: 'info', text: 'Sign in required to import story files.' });
      return;
    }
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (["TangentUniverse", "TangentStory", "TangentCampaign", "TangentStoryProject"].includes(data.type)) {
          const loadedData = data.data || data;
          const loadedStories = loadedData.scenarios || loadedData.stories || [];
          const projectTitle = loadedData.projectName || 'Tangent Universe';
          const custom = loadedData.customAssets || {};
          const nextUniverse = {
            id: loadedData.id || `proj_${Date.now()}`,
            projectName: projectTitle,
            description: loadedData.description || '',
            scenarios: loadedStories,
            maps: loadedData.maps || [],
            customAssets: {
              terrains: Array.isArray(custom.terrains) ? custom.terrains : [],
              objects: Array.isArray(custom.objects) ? custom.objects : [],
              chunks: Array.isArray(custom.chunks) ? custom.chunks : []
            },
            creativeState: loadedData.creativeState || { ...DEFAULT_CREATIVE_STATE },
            cronicle: loadedData.cronicle || createDefaultCronicleState(projectTitle),
            galleryModifiers: Array.isArray(loadedData.galleryModifiers) ? loadedData.galleryModifiers : [],
            customTemplates: Array.isArray(loadedData.customTemplates) ? loadedData.customTemplates : [],
            scripts: Array.isArray(loadedData.scripts) ? loadedData.scripts : [],
            isPublic: Boolean(loadedData.isPublic),
            updatedAt: loadedData.updatedAt || new Date().toISOString()
          };
          debouncedSaveRef.current?.cancel();
          treeHistoryRef.current?.reset(loadedStories);
          setSyncConflict?.(null);
          isLocalOnlyPausedRef.current = false;
          lastSyncedCloudUpdatedAtRef.current = loadedData.updatedAt || null;
          setUniverseState(nextUniverse);
          setStoryReadOnlyState(false);
          const embeddedElements = Array.isArray(loadedData.elements)
            ? loadedData.elements
            : (Array.isArray(loadedData.elementsCatalog) ? loadedData.elementsCatalog : []);
          if (embeddedElements.length > 0) {
            setAllElementsCatalog((prev) => {
              const map = new Map((prev || []).map((el) => [el.id, el]));
              embeddedElements.forEach((el) => {
                if (!el || typeof el !== 'object') return;
                const eid = sanitizeElementDocId(el.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
                map.set(eid, { ...el, id: eid, storyId: nextUniverse.id });
              });
              return Array.from(map.values());
            });
          }
          if (loadedData.maps?.length > 0) setActiveMapId(loadedData.maps[0].id);
          if (loadedStories.length > 0) setActiveScenarioId(loadedStories[0].id);
          setIsDirty(false);
        } else {
          showToast({ type: 'error', text: "Invalid project file format." });
        }
      } catch (error) {
        console.error("Failed to load project:", error);
        showToast({ type: 'error', text: "Invalid project file." });
      }
    };
    reader.readAsText(file);
  }, [debouncedSaveRef, treeHistoryRef, setSyncConflict, isLocalOnlyPausedRef, lastSyncedCloudUpdatedAtRef, setUniverseState, setStoryReadOnlyState, setAllElementsCatalog, setActiveMapId, setActiveScenarioId, setIsDirty]);

  const updateProjectName = useCallback((name) => {
    if (isStoryReadOnlyRef.current) return;
    setIsDirty(true);
    setUniverseState(prev => ({ ...prev, projectName: name }));
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  const updateUniverseMetadata = useCallback((patch) => {
    if (isStoryReadOnlyRef.current || !patch || typeof patch !== 'object') return;
    setIsDirty(true);
    setUniverseState(prev => ({ ...prev, ...patch, updatedAt: new Date().toISOString() }));
  }, [isStoryReadOnlyRef, setIsDirty, setUniverseState]);

  return {
    cloudSyncStatus,
    saveStatus,
    lastSavedTimestamp,
    saveError,
    lastCloudSavedAt,
    syncConflict,
    isLocalOnlyPaused,
    isDirty,
    isStoryReadOnly,
    actions: {
      confirmIfDirty,
      pushUniverseToCloud,
      pullUniverseFromCloud,
      triggerStorySave,
      triggerSave,
      forceSaveNow,
      resolveConflictOverwrite,
      resolveConflictPull,
      resolveConflictCancel,
      toggleStoryVisibility,
      loadPublicStories,
      clonePublicStory,
      handleClearUniverse,
      handleSaveLocal,
      handleLoadLocal,
      updateProjectName,
      updateUniverseMetadata
    }
  };
}
