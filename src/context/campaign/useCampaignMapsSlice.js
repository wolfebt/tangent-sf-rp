import { useCallback, useEffect, useMemo, useRef } from 'react';
import { db } from '../../firebase';
import { doc, setDoc, deleteDoc } from 'firebase/firestore';
import { attachCreatorTag } from '../../utils/creatorUtils';
import { getEffectiveUserHandle } from '../../utils/personaValidationUtils';
import { commitChunkedBatches, sanitizeFirestoreData } from '../../utils/firestoreUtils';
import { StorageService } from '../../services/storageService';
import { sanitizeMapForSpectator } from '../../utils/spectatorSanitizer';
import { offloadMapBinaryFields } from '../../services/adeMediaStorageService';
import { showToast } from '../ToastContext';
import { useStageStore } from '../../pages/Foundry/Stage/stageStore';
import { resolveLayeredMapsCatalog } from '../../utils/narrativeLayerGraph.js';
import { formatExportFilename, resolveProjectId, stripStageManagedFromMapPatch } from './campaignConstants';

export function useCampaignMapsSlice(shared, layerStack, otherStoriesStable) {
  const {
    universeState,
    setUniverseState,
    universeStateRef,
    mapsCatalog,
    setMapsCatalog,
    mapsCatalogRef,
    activeMapId,
    setActiveMapId,
    isStoryReadOnly,
    isStoryReadOnlyRef,
    currentUser,
    currentUserRef
  } = shared;

  const activeStoryId = universeState?.id || null;
  const activeMaps = universeState?.maps;
  const activeStages = universeState?.stages;
  const activeCustomAssets = universeState?.customAssets;

  const activeMapsHeader = useMemo(
    () => (activeStoryId ? { id: activeStoryId, maps: Array.isArray(activeMaps) ? activeMaps : [] } : null),
    [activeStoryId, activeMaps]
  );

  const allMaps = useMemo(() => {
    const storiesForMaps = activeMapsHeader ? [...otherStoriesStable, activeMapsHeader] : otherStoriesStable;
    return resolveLayeredMapsCatalog({
      activeStory: activeMapsHeader,
      layerStack,
      mapsCatalog,
      allStories: storiesForMaps
    });
  }, [activeMapsHeader, layerStack, mapsCatalog, otherStoriesStable]);

  // Synchronize StageStore story scope whenever the active story/universe changes
  useEffect(() => {
    if (!activeStoryId) return;
    const stagesArr = Array.isArray(universeStateRef.current?.stages) ? universeStateRef.current.stages : [];
    const store = useStageStore.getState();
    if (typeof store?.setStoryScope === 'function') {
      store.setStoryScope(activeStoryId, stagesArr);
    }
  }, [activeStoryId, universeStateRef]);

  const saveAllMapsIndependently = useCallback(async (maps, user) => {
    if (!Array.isArray(maps) || maps.length === 0) return;

    const extractedMaps = maps.map(m => ({
      ...m,
      updatedAt: new Date().toISOString(),
      authorHandle: user ? getEffectiveUserHandle(user) : 'Local User',
      authorUid: user?.uid || 'local',
      creatorId: user?.uid || 'local',
      storyId: resolveProjectId(universeStateRef.current?.id, user)
    }));

    setMapsCatalog(prev => {
      const map = new Map(prev.map(item => [item.id, item]));
      extractedMaps.forEach(item => map.set(item.id, item));
      const updatedList = Array.from(map.values());
      StorageService.setItem('tangent_maps_catalog', updatedList);
      return updatedList;
    });

    if (user && db) {
      try {
        const preparedMaps = await Promise.all(
          extractedMaps.map(m => offloadMapBinaryFields(m, { userId: user.uid }))
        );
        const operations = [];
        preparedMaps.forEach(m => {
          operations.push({ ref: doc(db, 'story_maps', m.id), data: m, merge: true });
          if (m.isSpectatorLive === true) {
            const sanitizedSpectator = sanitizeMapForSpectator(m, user);
            if (sanitizedSpectator) {
              operations.push({ ref: doc(db, 'spectator_maps', m.id), data: sanitizedSpectator, merge: true });
            }
          }
        });
        await commitChunkedBatches(operations, 450);
      } catch (err) {
        console.warn('Chunked independent map write to Firestore failed:', err.message);
      }
    }
  }, [universeStateRef, setMapsCatalog]);

  const handleSaveActiveMap = useCallback(() => {
    const maps = universeStateRef.current?.maps || [];
    const currentMap = maps.find(m => m.id === activeMapId);
    if (!currentMap) return showToast({ type: 'warning', text: "No active map to save!" });
    const mapData = { type: "TangentMap", version: "2.0", map: currentMap };
    const blob = new Blob([JSON.stringify(mapData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = formatExportFilename(currentMap.title, 'map', 'json');
    a.click();
    URL.revokeObjectURL(url);
  }, [universeStateRef, activeMapId]);

  const handleLoadMap = useCallback((file) => {
    if (isStoryReadOnlyRef.current || !file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      if (isStoryReadOnlyRef.current) return;
      try {
        const data = JSON.parse(event.target.result);
        let mapToLoad = null;
        if (data.type === "TangentMap" && data.map) mapToLoad = data.map;
        else if (data.id && data.title) mapToLoad = data;
        if (mapToLoad) {
          setUniverseState(prev => {
            const exists = prev.maps.some(m => m.id === mapToLoad.id);
            return {
              ...prev,
              maps: exists ? prev.maps.map(m => m.id === mapToLoad.id ? mapToLoad : m) : [...prev.maps, mapToLoad]
            };
          });
          setActiveMapId(mapToLoad.id);
        } else {
          showToast({ type: 'error', text: "Invalid map file format." });
        }
      } catch (error) {
        console.error("Failed to load map file:", error);
        showToast({ type: 'error', text: "Invalid map file." });
      }
    };
    reader.readAsText(file);
  }, [isStoryReadOnlyRef, setUniverseState, setActiveMapId]);

  const addMap = useCallback((rawMap) => {
    if (isStoryReadOnlyRef.current) return;
    const newMap = attachCreatorTag(rawMap, localStorage.getItem('userHandle'), currentUserRef.current);
    setUniverseState(prev => {
      const existing = Array.isArray(prev.maps) ? prev.maps : [];
      if (newMap.id && existing.some(m => m.id === newMap.id)) return prev;
      return { ...prev, maps: [...existing, newMap] };
    });
    if (newMap?.id) {
      setMapsCatalog(prev => {
        const list = Array.isArray(prev) ? prev : [];
        if (list.some(m => m.id === newMap.id)) return list;
        const updatedList = [...list, newMap];
        StorageService.setItem('tangent_maps_catalog', updatedList);
        return updatedList;
      });
    }
    setActiveMapId(newMap.id);
  }, [isStoryReadOnlyRef, currentUserRef, setUniverseState, setMapsCatalog, setActiveMapId]);

  const updateMap = useCallback((id, updates) => {
    if (isStoryReadOnlyRef.current) return;
    const nowIso = new Date().toISOString();
    setUniverseState(prev => {
      const existingMaps = Array.isArray(prev.maps) ? prev.maps : [];
      const found = existingMaps.some(m => m.id === id);
      if (!found && updates && typeof updates === 'object') {
        const seedFromCatalog = mapsCatalogRef?.current?.find(m => m.id === id) || {};
        const sanitizedUpdates = stripStageManagedFromMapPatch(updates);
        return {
          ...prev,
          maps: [...existingMaps, { ...seedFromCatalog, ...sanitizedUpdates, id, updatedAt: nowIso }]
        };
      }
      return {
        ...prev,
        maps: existingMaps.map(m => {
          if (m.id !== id) return m;
          const resolved = stripStageManagedFromMapPatch(typeof updates === 'function' ? updates(m) : updates);
          return { ...m, ...(resolved || {}), updatedAt: nowIso };
        })
      };
    });
    setMapsCatalog(prev => {
      const list = Array.isArray(prev) ? prev : [];
      const idx = list.findIndex(m => m.id === id);
      let updatedList;
      if (idx === -1) {
        const seedFromProject = universeStateRef.current?.maps?.find(m => m.id === id);
        if (!seedFromProject) return list;
        const resolved = stripStageManagedFromMapPatch(typeof updates === 'function' ? updates(seedFromProject) : updates);
        updatedList = [...list, { ...seedFromProject, ...(resolved || {}), id, updatedAt: nowIso }];
      } else {
        updatedList = list.map(m => {
          if (m.id !== id) return m;
          const resolved = stripStageManagedFromMapPatch(typeof updates === 'function' ? updates(m) : updates);
          return { ...m, ...(resolved || {}), updatedAt: nowIso };
        });
      }
      StorageService.setItem('tangent_maps_catalog', updatedList);
      return updatedList;
    });
  }, [isStoryReadOnlyRef, setUniverseState, mapsCatalogRef, setMapsCatalog, universeStateRef]);

  const deleteMap = useCallback((id) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => ({ ...prev, maps: prev.maps.filter(m => m.id !== id) }));
    setMapsCatalog(prev => {
      const list = Array.isArray(prev) ? prev : [];
      const updatedList = list.filter(m => m.id !== id);
      if (updatedList.length !== list.length) StorageService.setItem('tangent_maps_catalog', updatedList);
      return updatedList;
    });
    setActiveMapId(prev => (prev === id ? null : prev));
  }, [isStoryReadOnlyRef, setUniverseState, setMapsCatalog, setActiveMapId]);

  const deleteSavedMap = useCallback(async (mapId) => {
    if (isStoryReadOnlyRef.current) return false;
    const targetMap = (mapsCatalogRef.current || []).find(m => m.id === mapId);
    if (
      targetMap &&
      ((targetMap.authorUid && targetMap.authorUid !== 'local' && targetMap.authorUid !== currentUser?.uid) ||
        (targetMap.ownerId && targetMap.ownerId !== 'local' && targetMap.ownerId !== currentUser?.uid))
    ) {
      return false;
    }
    setMapsCatalog(prev => {
      const updated = prev.filter(m => m.id !== mapId);
      StorageService.setItem('tangent_maps_catalog', updated);
      return updated;
    });
    if (currentUser && db) {
      try {
        await deleteDoc(doc(db, 'story_maps', mapId));
      } catch (e) {
        console.warn('Failed to delete map from cloud:', e);
      }
      deleteDoc(doc(db, 'spectator_maps', mapId)).catch(() => {});
    }
    return true;
  }, [isStoryReadOnlyRef, mapsCatalogRef, currentUser, setMapsCatalog]);

  const publishSpectatorMap = useCallback(async (mapId, mapOverride = null) => {
    if (isStoryReadOnlyRef.current || !currentUser || !mapId) return false;
    const localMaps = universeStateRef.current?.maps || [];
    const catalogMaps = mapsCatalogRef.current || [];
    const inLocalOnly = localMaps.some(m => m.id === mapId) && !catalogMaps.some(m => m.id === mapId);
    if (isStoryReadOnlyRef.current && inLocalOnly) return false;
    const targetMap = mapOverride || localMaps.find(m => m.id === mapId) || catalogMaps.find(m => m.id === mapId);
    if (!targetMap) return false;
    if (
      targetMap.authorUid &&
      targetMap.authorUid !== 'local' &&
      (!currentUser || targetMap.authorUid !== currentUser.uid)
    ) {
      return false;
    }

    const liveFlaggedMap = { ...targetMap, isSpectatorLive: true };
    if (localMaps.some(m => m.id === mapId) && !targetMap.isSpectatorLive && !isStoryReadOnlyRef.current) {
      setUniverseState(prev => ({
        ...prev,
        maps: (prev.maps || []).map(m => (m.id === mapId ? { ...m, isSpectatorLive: true } : m))
      }));
    }
    if (!catalogMaps.find(m => m.id === mapId)?.isSpectatorLive) {
      setMapsCatalog(prev => {
        const updated = prev.map(m => (m.id === mapId ? { ...m, isSpectatorLive: true } : m));
        StorageService.setItem('tangent_maps_catalog', updated);
        return updated;
      });
    }

    if (currentUser && db) {
      try {
        const preparedSpectatorMap = await offloadMapBinaryFields(liveFlaggedMap, { userId: currentUser.uid });
        const sanitized = sanitizeMapForSpectator(preparedSpectatorMap, currentUser);
        if (sanitized) {
          await setDoc(doc(db, 'spectator_maps', mapId), sanitizeFirestoreData(sanitized), { merge: true });
        }
        return true;
      } catch (err) {
        console.warn('Failed to publish sanitized spectator map:', err);
        return false;
      }
    }
    return true;
  }, [universeStateRef, mapsCatalogRef, isStoryReadOnlyRef, currentUser, setUniverseState, setMapsCatalog]);

  const lastSpectatorPublishSigRef = useRef(new Map());
  useEffect(() => {
    if (isStoryReadOnly || !currentUser || !db) return;
    const liveMaps = (activeMaps || []).filter(m => m?.id && m.isSpectatorLive);
    if (liveMaps.length === 0) return;

    const timer = setTimeout(() => {
      liveMaps.forEach((m) => {
        try {
          const sig = JSON.stringify({
            t: m.title, w: m.walls, o: m.objects, tok: m.tokens, ter: m.terrains,
            l: m.lights, f: m.fog, fe: m.fogEnabled, ln: m.lines, txt: m.texts,
            u: m.underlay, g: m.gridSize, gm: m.gridMode
          });
          if (lastSpectatorPublishSigRef.current.get(m.id) !== sig) {
            lastSpectatorPublishSigRef.current.set(m.id, sig);
            publishSpectatorMap(m.id, m);
          }
        } catch {}
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [activeMaps, isStoryReadOnly, currentUser, publishSpectatorMap]);

  const saveStageManifest = useCallback((manifest) => {
    if (isStoryReadOnlyRef.current || !manifest || !manifest.id) return;
    const nowIso = new Date().toISOString();
    const nextManifest = {
      ...manifest,
      storyId: manifest.storyId || universeStateRef.current?.id || 'default',
      updatedAt: nowIso
    };
    setUniverseState(prev => {
      const existing = Array.isArray(prev.stages) ? prev.stages : [];
      const idx = existing.findIndex(s => s && s.id === nextManifest.id);
      const nextStages = idx >= 0
        ? existing.map(s => (s && s.id === nextManifest.id ? nextManifest : s))
        : [...existing, nextManifest];
      return { ...prev, stages: nextStages, updatedAt: nowIso };
    });
  }, [isStoryReadOnlyRef, universeStateRef, setUniverseState]);

  const deleteStageManifest = useCallback((stageId) => {
    if (isStoryReadOnlyRef.current || !stageId) return;
    const nowIso = new Date().toISOString();
    setUniverseState(prev => ({
      ...prev,
      stages: (Array.isArray(prev.stages) ? prev.stages : []).filter(s => s && s.id !== stageId),
      updatedAt: nowIso
    }));
  }, [isStoryReadOnlyRef, setUniverseState]);

  // Custom Terrains, Objects, and Chunks
  const addCustomTerrain = useCallback((terrain) => {
    if (isStoryReadOnlyRef.current) return;
    const tagged = attachCreatorTag(terrain, localStorage.getItem('userHandle'), currentUserRef.current);
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [] };
      return { ...prev, customAssets: { ...custom, terrains: [...custom.terrains, { ...tagged, isCustom: true }] } };
    });
  }, [isStoryReadOnlyRef, currentUserRef, setUniverseState]);

  const updateCustomTerrain = useCallback((terrainId, updates) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [] };
      return { ...prev, customAssets: { ...custom, terrains: custom.terrains.map(t => t.id === terrainId ? { ...t, ...updates } : t) } };
    });
  }, [isStoryReadOnlyRef, setUniverseState]);

  const deleteCustomTerrain = useCallback((terrainId) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [] };
      return { ...prev, customAssets: { ...custom, terrains: custom.terrains.filter(t => t.id !== terrainId) } };
    });
  }, [isStoryReadOnlyRef, setUniverseState]);

  const addCustomObject = useCallback((obj) => {
    if (isStoryReadOnlyRef.current) return;
    const tagged = attachCreatorTag(obj, localStorage.getItem('userHandle'), currentUserRef.current);
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [] };
      return { ...prev, customAssets: { ...custom, objects: [...custom.objects, { ...tagged, isCustom: true }] } };
    });
  }, [isStoryReadOnlyRef, currentUserRef, setUniverseState]);

  const updateCustomObject = useCallback((objectId, updates) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [] };
      return { ...prev, customAssets: { ...custom, objects: custom.objects.map(o => o.id === objectId ? { ...o, ...updates } : o) } };
    });
  }, [isStoryReadOnlyRef, setUniverseState]);

  const deleteCustomObject = useCallback((objectId) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [] };
      return { ...prev, customAssets: { ...custom, objects: custom.objects.filter(o => o.id !== objectId) } };
    });
  }, [isStoryReadOnlyRef, setUniverseState]);

  const addCustomChunk = useCallback((chunk) => {
    if (isStoryReadOnlyRef.current) return;
    const tagged = attachCreatorTag(chunk, localStorage.getItem('userHandle'), currentUserRef.current);
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [], chunks: [] };
      return { ...prev, customAssets: { ...custom, chunks: [...(custom.chunks || []), { ...tagged, isCustom: true }] } };
    });
  }, [isStoryReadOnlyRef, currentUserRef, setUniverseState]);

  const updateCustomChunk = useCallback((chunkId, updates) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [], chunks: [] };
      return {
        ...prev,
        customAssets: {
          ...custom,
          chunks: (custom.chunks || []).map(c =>
            (c.chunkId === chunkId || c.id === chunkId) ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
          )
        }
      };
    });
  }, [isStoryReadOnlyRef, setUniverseState]);

  const deleteCustomChunk = useCallback((chunkId) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => {
      const custom = prev.customAssets || { terrains: [], objects: [], chunks: [] };
      return {
        ...prev,
        customAssets: { ...custom, chunks: (custom.chunks || []).filter(c => c.chunkId !== chunkId && c.id !== chunkId) }
      };
    });
  }, [isStoryReadOnlyRef, setUniverseState]);

  return {
    maps: activeMaps,
    stages: activeStages,
    customAssets: activeCustomAssets,
    allMaps,
    actions: {
      saveAllMapsIndependently,
      handleSaveActiveMap,
      handleLoadMap,
      addMap,
      updateMap,
      deleteMap,
      deleteSavedMap,
      publishSpectatorMap,
      saveStageManifest,
      deleteStageManifest,
      addCustomTerrain,
      updateCustomTerrain,
      deleteCustomTerrain,
      addCustomObject,
      updateCustomObject,
      deleteCustomObject,
      addCustomChunk,
      updateCustomChunk,
      deleteCustomChunk
    }
  };
}
