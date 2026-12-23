import { useCallback, useMemo } from 'react';
import { db } from '../../firebase';
import { doc, setDoc, collection, query, where, getDocs, deleteDoc } from 'firebase/firestore';
import { attachCreatorTag } from '../../utils/creatorUtils';
import { getEffectiveUserHandle } from '../../utils/personaValidationUtils';
import { commitChunkedBatches, sanitizeFirestoreData } from '../../utils/firestoreUtils';
import { StorageService } from '../../services/storageService';
import { offloadElementBinaryFields } from '../../services/adeMediaStorageService';
import { normalizeElementType } from '../../pages/Foundry/ElementForge/elementSchemas';
import { showToast } from '../ToastContext';
import { sanitizeElementDocId } from '../../utils/adeElementPersistence';
import { stripTransientLayerFields, resolveLayeredElementsCatalog } from '../../utils/narrativeLayerGraph.js';
import { flattenTree } from '../../utils/scenarioTreeEngine.js';
import { resolveProjectId } from './campaignConstants';

export function useCampaignElementsSlice(shared, layerStack, activeLayerHeader) {
  const {
    universeState,
    setUniverseState,
    universeStateRef,
    allElementsCatalog,
    setAllElementsCatalog,
    allElementsCatalogRef,
    publicElementsCatalog,
    setPublicElementsCatalog,
    elementsCatalogRef,
    setIsDirty,
    isStoryReadOnlyRef,
    currentUser,
    setCloudSyncStatus
  } = shared;

  const elementsCatalog = useMemo(() => {
    return resolveLayeredElementsCatalog({
      activeStory: activeLayerHeader,
      layerStack,
      allElementsCatalog,
      publicElementsCatalog
    });
  }, [activeLayerHeader, layerStack, allElementsCatalog, publicElementsCatalog]);
  elementsCatalogRef.current = elementsCatalog;

  const selfElementsCatalog = useMemo(() => {
    return (elementsCatalog || []).filter((el) => el && el.layerDirection === 'self');
  }, [elementsCatalog]);

  const rawGalleryModifiers = universeState?.galleryModifiers;
  const galleryModifiers = useMemo(
    () => (Array.isArray(rawGalleryModifiers) ? rawGalleryModifiers : []),
    [rawGalleryModifiers]
  );

  // Helper to ensure all elements in a tree have valid names/titles
  const enforceElementNames = useCallback((nodes) => {
    if (!Array.isArray(nodes)) return [];
    return nodes.map(node => {
      const cleanTitle = (node.title && node.title.trim())
        ? node.title.trim()
        : `Untitled ${node.type || 'Element'}`;
      return {
        ...node,
        title: cleanTitle,
        children: node.children ? enforceElementNames(node.children) : []
      };
    });
  }, []);

  // Recursively extract and save all elements independently into the elements catalog & Firestore
  const saveAllElementsIndependently = useCallback(async (scenariosTree, user) => {
    if (!Array.isArray(scenariosTree) || scenariosTree.length === 0) return;

    const flattened = flattenTree(scenariosTree);
    let extractedElements = flattened.map(node => {
      const cleanTitle = (node.title && node.title.trim()) ? node.title.trim() : `Untitled ${node.type || 'Element'}`;
      return {
        ...node,
        title: cleanTitle,
        updatedAt: new Date().toISOString(),
        authorHandle: user ? getEffectiveUserHandle(user) : 'Local User',
        authorUid: user?.uid || 'local',
        creatorId: user?.uid || 'local',
        storyId: resolveProjectId(universeStateRef.current?.id, user)
      };
    });

    if (user && db) {
      extractedElements = await Promise.all(
        extractedElements.map(elem => offloadElementBinaryFields(elem, { userId: user.uid }))
      );
    }

    setAllElementsCatalog(prev => {
      const map = new Map(prev.map(item => [item.id, item]));
      extractedElements.forEach(item => map.set(item.id, item));
      const updatedList = Array.from(map.values());
      StorageService.setItem('tangent_elements_catalog', updatedList);
      return updatedList;
    });

    if (user && db) {
      try {
        const operations = extractedElements.map(elem => ({
          ref: doc(db, 'story_elements', elem.id),
          data: elem,
          merge: true
        }));
        await commitChunkedBatches(operations, 450);
      } catch (err) {
        console.warn('Chunked independent element write to Firestore failed:', err.message);
      }
    }
  }, [universeStateRef, setAllElementsCatalog]);

  const loadPublicElements = useCallback(async () => {
    try {
      const publicElemsQuery = query(collection(db, 'story_elements'), where('isPublic', '==', true));
      const snap = await getDocs(publicElemsQuery);
      const publicElems = snap.docs
        .map(d => {
          const data = d.data();
          return { ...data, id: d.id, ...(data?.type ? { type: normalizeElementType(data.type) } : {}) };
        })
        .filter(e => e.isPublic === true);
      setPublicElementsCatalog(publicElems);
      return publicElems;
    } catch (err) {
      console.warn('Failed to fetch public community elements:', err);
      return [];
    }
  }, [setPublicElementsCatalog]);

  const toggleElementVisibility = useCallback(async (elementId, targetIsPublic) => {
    if (isStoryReadOnlyRef.current || !elementId) return false;
    const safeId = sanitizeElementDocId(elementId);
    const existing = (allElementsCatalogRef.current || []).find(e => e.id === safeId || e.id === elementId);
    if (!existing) return false;
    if (
      existing.authorUid &&
      existing.authorUid !== 'local' &&
      (!currentUser || (existing.authorUid !== currentUser.uid && existing.creatorId !== currentUser.uid))
    ) {
      return false;
    }
    const nextPublic = Boolean(targetIsPublic);
    const updatedElem = {
      ...existing,
      id: safeId,
      isPublic: nextPublic,
      storyId: existing.storyId ?? universeStateRef.current?.id ?? null,
      updatedAt: new Date().toISOString()
    };
    setAllElementsCatalog(prev => {
      const updated = prev.map(e => (e.id === safeId || e.id === elementId ? updatedElem : e));
      StorageService.setItem('tangent_elements_catalog', updated);
      return updated;
    });
    if (currentUser && db) {
      try {
        await setDoc(doc(db, 'story_elements', safeId), sanitizeFirestoreData({ isPublic: nextPublic, storyId: updatedElem.storyId, updatedAt: updatedElem.updatedAt }), { merge: true });
      } catch (err) {
        console.warn('Failed to update element visibility in cloud:', err);
      }
    }
    return true;
  }, [isStoryReadOnlyRef, allElementsCatalogRef, currentUser, universeStateRef, setAllElementsCatalog]);

  const saveElementToCloud = useCallback(async (elementNode) => {
    if (isStoryReadOnlyRef.current) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before saving elements to Cloud DB.' });
      return false;
    }
    if (!currentUser) {
      showToast({ type: 'warning', text: "Please login to save elements to Cloud DB." });
      return false;
    }
    if (!elementNode || !elementNode.id) return false;
    if (
      elementNode.authorUid &&
      elementNode.authorUid !== 'local' &&
      elementNode.authorUid !== currentUser.uid &&
      elementNode.creatorId !== currentUser.uid
    ) {
      return false;
    }
    try {
      setCloudSyncStatus('syncing');
      const safeId = sanitizeElementDocId(elementNode.id);
      const cleanElement = stripTransientLayerFields(elementNode);
      const taggedNode = attachCreatorTag(
        {
          ...cleanElement,
          id: safeId,
          storyId: cleanElement.storyId !== undefined ? cleanElement.storyId : (universeStateRef.current?.id || null),
          isPublic: Boolean(cleanElement.isPublic)
        },
        localStorage.getItem('userHandle'),
        currentUser
      );
      const offloadedNode = await offloadElementBinaryFields(taggedNode, { userId: currentUser.uid });
      const payload = {
        ...offloadedNode,
        updatedAt: new Date().toISOString(),
        authorHandle: getEffectiveUserHandle(currentUser),
        authorUid: currentUser.uid,
        creatorId: offloadedNode.creatorId || currentUser.uid
      };
      await setDoc(doc(db, 'story_elements', safeId), sanitizeFirestoreData(payload));
      setCloudSyncStatus('synced');
      showToast({ type: 'success', text: `Story Element "${elementNode.title || 'Untitled'}" saved to Cloud DB collection.` });
      return true;
    } catch (err) {
      console.error("Save element to Cloud DB failed:", err);
      setCloudSyncStatus('error');
      showToast({ type: 'error', text: `Failed to save element to Cloud DB: ${err.message}` });
      return false;
    }
  }, [isStoryReadOnlyRef, currentUser, universeStateRef, setCloudSyncStatus]);

  const loadElementsFromCloud = useCallback(async () => {
    if (!currentUser) {
      showToast({ type: 'warning', text: "Please login to access Cloud DB elements library." });
      return [];
    }
    try {
      setCloudSyncStatus('syncing');
      const colQuery = query(collection(db, 'story_elements'), where('authorUid', '==', currentUser.uid));
      const snap = await getDocs(colQuery);
      const elements = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      setCloudSyncStatus('synced');
      return elements;
    } catch (err) {
      console.error("Failed to load elements from Cloud DB:", err);
      setCloudSyncStatus('error');
      showToast({ type: 'error', text: `Failed to fetch Cloud DB elements: ${err.message}` });
      return [];
    }
  }, [currentUser, setCloudSyncStatus]);

  const deleteSavedElement = useCallback(async (elementId) => {
    if (isStoryReadOnlyRef.current) return false;
    const safeId = sanitizeElementDocId(elementId);
    const targetEl = (allElementsCatalogRef.current || []).find(e => e.id === safeId || e.id === elementId);
    if (
      targetEl &&
      targetEl.authorUid &&
      targetEl.authorUid !== 'local' &&
      (!currentUser || (targetEl.authorUid !== currentUser.uid && targetEl.creatorId !== currentUser.uid))
    ) {
      return false;
    }

    const removedIds = new Set([elementId, safeId].filter(Boolean));
    setAllElementsCatalog(prev => {
      const updated = prev.filter(e => !removedIds.has(e.id));
      StorageService.setItem('tangent_elements_catalog', updated);
      return updated;
    });
    setPublicElementsCatalog(prev => prev.filter(e => !removedIds.has(e.id)));

    if (!isStoryReadOnlyRef.current) {
      let modifiedUniverse = false;
      const stripHubEntries = (arr) => {
        if (!Array.isArray(arr)) return arr;
        const filtered = arr.filter(entry => {
          const eid = typeof entry === 'string' ? entry : entry?.assetId;
          return !removedIds.has(eid);
        });
        if (filtered.length !== arr.length) modifiedUniverse = true;
        return filtered;
      };
      const stripNodeLinks = (nodes) => {
        if (!Array.isArray(nodes)) return nodes;
        return nodes.map(node => {
          if (!node) return node;
          const nextLinked = Array.isArray(node.linkedElements) ? stripHubEntries(node.linkedElements) : node.linkedElements;
          const nextHub = Array.isArray(node.assetHub) ? stripHubEntries(node.assetHub) : node.assetHub;
          const nextChildren = Array.isArray(node.children) ? stripNodeLinks(node.children) : node.children;
          return {
            ...node,
            ...(nextLinked !== undefined ? { linkedElements: nextLinked } : {}),
            ...(nextHub !== undefined ? { assetHub: nextHub } : {}),
            ...(nextChildren !== undefined ? { children: nextChildren } : {})
          };
        });
      };

      setUniverseState(prev => {
        if (!prev) return prev;
        const nextScenarios = Array.isArray(prev.scenarios) ? stripNodeLinks(prev.scenarios) : prev.scenarios;
        const prevCreative = prev.creativeState || {};
        const nextCreativeLinked = Array.isArray(prevCreative.linkedElements)
          ? stripHubEntries(prevCreative.linkedElements)
          : prevCreative.linkedElements;
        const nextAssetLinks = Array.isArray(prev.assetLinks)
          ? prev.assetLinks.filter(l => l && !removedIds.has(l.source || l.fromId) && !removedIds.has(l.target || l.toId))
          : prev.assetLinks;
        if (Array.isArray(prev.assetLinks) && nextAssetLinks.length !== prev.assetLinks.length) {
          modifiedUniverse = true;
        }
        if (!modifiedUniverse) return prev;
        return {
          ...prev,
          scenarios: nextScenarios,
          ...(nextCreativeLinked !== prevCreative.linkedElements
            ? { creativeState: { ...prevCreative, linkedElements: nextCreativeLinked } }
            : {}),
          ...(nextAssetLinks !== prev.assetLinks ? { assetLinks: nextAssetLinks } : {}),
          updatedAt: new Date().toISOString()
        };
      });
      if (modifiedUniverse) setIsDirty(true);
    }

    if (currentUser) {
      try {
        await deleteDoc(doc(db, 'story_elements', safeId));
      } catch (e) {
        console.warn('Failed to delete element from Firestore:', e);
      }
    }
    return true;
  }, [isStoryReadOnlyRef, allElementsCatalogRef, currentUser, setAllElementsCatalog, setPublicElementsCatalog, setUniverseState, setIsDirty]);

  const updateSavedElement = useCallback(async (elementId, updates) => {
    if (isStoryReadOnlyRef.current || !elementId || !updates) return null;
    const safeId = sanitizeElementDocId(elementId);
    const existingElem = (allElementsCatalogRef.current || []).find(e => e.id === safeId || e.id === elementId);
    if (
      existingElem &&
      existingElem.authorUid &&
      existingElem.authorUid !== 'local' &&
      (!currentUser || (existingElem.authorUid !== currentUser.uid && existingElem.creatorId !== currentUser.uid))
    ) {
      return null;
    }
    const cleanUpdates = stripTransientLayerFields(updates);
    const resolvedStoryId =
      cleanUpdates.storyId !== undefined
        ? cleanUpdates.storyId
        : (existingElem?.storyId !== undefined ? existingElem.storyId : (universeStateRef.current?.id || null));
    const resolvedIsPublic =
      cleanUpdates.isPublic !== undefined ? Boolean(cleanUpdates.isPublic) : Boolean(existingElem?.isPublic);

    const taggedUpdates = attachCreatorTag(cleanUpdates, localStorage.getItem('userHandle'), currentUser);
    const updatedElem = existingElem
      ? attachCreatorTag(stripTransientLayerFields({
          ...existingElem,
          ...taggedUpdates,
          id: safeId,
          storyId: resolvedStoryId,
          isPublic: resolvedIsPublic,
          updatedAt: new Date().toISOString()
        }), localStorage.getItem('userHandle'), currentUser)
      : attachCreatorTag(stripTransientLayerFields({
          ...taggedUpdates,
          id: safeId,
          storyId: resolvedStoryId,
          isPublic: resolvedIsPublic,
          updatedAt: new Date().toISOString(),
          authorHandle: currentUser ? getEffectiveUserHandle(currentUser) : 'Local User',
          authorUid: currentUser?.uid || 'local',
          creatorId: taggedUpdates.creatorId || currentUser?.uid || 'local'
        }), localStorage.getItem('userHandle'), currentUser);

    setAllElementsCatalog(prev => {
      const exists = prev.some(e => e.id === safeId || e.id === elementId);
      const updated = exists
        ? prev.map(e => (e.id === safeId || e.id === elementId ? updatedElem : e))
        : [updatedElem, ...prev];
      StorageService.setItem('tangent_elements_catalog', updated);
      return updated;
    });

    if (!isStoryReadOnlyRef.current) {
      const containsId = (nodes) => {
        for (let n of nodes) {
          if (n.id === safeId || n.id === elementId) return true;
          if (n.children && containsId(n.children)) return true;
        }
        return false;
      };
      if (containsId(universeStateRef.current?.scenarios || [])) {
        setUniverseState(prev => {
          const updateTree = (nodes) =>
            nodes.map(node => {
              if (node.id === safeId || node.id === elementId) return { ...node, ...updates, id: safeId };
              if (node.children && node.children.length > 0) return { ...node, children: updateTree(node.children) };
              return node;
            });
          if (prev.scenarios && containsId(prev.scenarios)) {
            return { ...prev, scenarios: updateTree(prev.scenarios) };
          }
          return prev;
        });
        setIsDirty(true);
      }
    }

    if (currentUser && updatedElem) {
      try {
        const preparedElem = await offloadElementBinaryFields(updatedElem, { userId: currentUser.uid });
        await setDoc(doc(db, 'story_elements', safeId), sanitizeFirestoreData(preparedElem), { merge: true });
      } catch (e) {
        console.warn('Failed to update element in Firestore:', e);
      }
    }
    return updatedElem;
  }, [isStoryReadOnlyRef, allElementsCatalogRef, currentUser, universeStateRef, setAllElementsCatalog, setUniverseState, setIsDirty]);

  const batchUpdateSavedElements = useCallback(async (elementsList, { onProgress } = {}) => {
    if (isStoryReadOnlyRef.current || !Array.isArray(elementsList) || elementsList.length === 0) return [];
    const existingById = new Map();
    for (const item of allElementsCatalogRef.current || []) {
      if (item?.id) existingById.set(item.id, item);
    }
    const userHandle = localStorage.getItem('userHandle');
    const now = new Date().toISOString();
    const preparedMap = new Map();

    for (const rawElem of elementsList) {
      if (!rawElem || typeof rawElem !== 'object') continue;
      const rawId = rawElem.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const safeId = sanitizeElementDocId(rawId);
      const existingElem = existingById.get(safeId) || existingById.get(rawId);
      if (
        existingElem &&
        existingElem.authorUid &&
        existingElem.authorUid !== 'local' &&
        (!currentUser || (existingElem.authorUid !== currentUser.uid && existingElem.creatorId !== currentUser.uid))
      ) {
        continue;
      }
      const resolvedStoryId =
        rawElem.storyId !== undefined
          ? rawElem.storyId
          : (existingElem?.storyId !== undefined ? existingElem.storyId : (universeStateRef.current?.id || null));
      const resolvedIsPublic =
        rawElem.isPublic !== undefined ? Boolean(rawElem.isPublic) : Boolean(existingElem?.isPublic);
      const taggedUpdates = attachCreatorTag(rawElem, userHandle, currentUser);
      const updatedElem = existingElem
        ? attachCreatorTag({
            ...existingElem, ...taggedUpdates, id: safeId, storyId: resolvedStoryId, isPublic: resolvedIsPublic, updatedAt: now
          }, userHandle, currentUser)
        : attachCreatorTag({
            ...taggedUpdates, id: safeId, storyId: resolvedStoryId, isPublic: resolvedIsPublic, updatedAt: now,
            authorHandle: currentUser ? getEffectiveUserHandle(currentUser) : 'Local User',
            authorUid: currentUser?.uid || 'local',
            creatorId: taggedUpdates.creatorId || currentUser?.uid || 'local'
          }, userHandle, currentUser);
      preparedMap.set(safeId, updatedElem);
      existingById.set(safeId, updatedElem);
    }

    const preparedElements = Array.from(preparedMap.values());
    if (preparedElements.length === 0) return [];

    setAllElementsCatalog(prev => {
      const catalogMap = new Map(prev.map(e => [e.id, e]));
      for (const elem of preparedElements) catalogMap.set(elem.id, elem);
      const updated = Array.from(catalogMap.values());
      StorageService.setItem('tangent_elements_catalog', updated);
      return updated;
    });

    if (!isStoryReadOnlyRef.current) {
      const containsAnyId = (nodes) => {
        for (const n of nodes || []) {
          if (preparedMap.has(n.id)) return true;
          if (n.children && containsAnyId(n.children)) return true;
        }
        return false;
      };
      if (containsAnyId(universeStateRef.current?.scenarios || [])) {
        setUniverseState(prev => {
          const updateTree = (nodes) =>
            nodes.map(node => {
              const matched = preparedMap.get(node.id);
              const nextNode = matched ? { ...node, ...matched, id: node.id } : node;
              if (nextNode.children && nextNode.children.length > 0) return { ...nextNode, children: updateTree(nextNode.children) };
              return nextNode;
            });
          if (prev.scenarios && containsAnyId(prev.scenarios)) return { ...prev, scenarios: updateTree(prev.scenarios) };
          return prev;
        });
        setIsDirty(true);
      }
    }

    if (currentUser && db) {
      try {
        const offloadedElements = [];
        for (let i = 0; i < preparedElements.length; i += 25) {
          const slice = preparedElements.slice(i, i + 25);
          const processed = await Promise.all(slice.map(elem => offloadElementBinaryFields(elem, { userId: currentUser.uid })));
          offloadedElements.push(...processed);
        }
        const operations = offloadedElements.map(elem => ({ ref: doc(db, 'story_elements', elem.id), data: elem, merge: true }));
        await commitChunkedBatches(operations, 450, onProgress);
      } catch (e) {
        console.warn('Batch element update to Firestore failed:', e);
      }
    }

    return preparedElements;
  }, [isStoryReadOnlyRef, allElementsCatalogRef, currentUser, universeStateRef, setAllElementsCatalog, setUniverseState, setIsDirty]);

  // Story Gallery Situational & Temporary Modifier Management
  const addGalleryModifier = useCallback((modifier) => {
    if (isStoryReadOnlyRef.current || !modifier || typeof modifier !== 'object') return;
    const normalizedModifier = modifier.id
      ? modifier
      : { ...modifier, id: `mod_${Date.now()}_${Math.random().toString(36).slice(2, 7)}` };
    setUniverseState(prev => ({
      ...prev,
      galleryModifiers: [...(prev.galleryModifiers || []), normalizedModifier],
      updatedAt: new Date().toISOString()
    }));
    setIsDirty(true);
  }, [isStoryReadOnlyRef, setUniverseState, setIsDirty]);

  const updateGalleryModifier = useCallback((modifierId, patch) => {
    if (isStoryReadOnlyRef.current || !modifierId) return;
    setUniverseState(prev => ({
      ...prev,
      galleryModifiers: (prev.galleryModifiers || []).map(m => (m.id === modifierId ? { ...m, ...patch } : m)),
      updatedAt: new Date().toISOString()
    }));
    setIsDirty(true);
  }, [isStoryReadOnlyRef, setUniverseState, setIsDirty]);

  const deleteGalleryModifier = useCallback((modifierId) => {
    if (isStoryReadOnlyRef.current || !modifierId) return;
    setUniverseState(prev => ({
      ...prev,
      galleryModifiers: (prev.galleryModifiers || []).filter(m => m.id !== modifierId),
      updatedAt: new Date().toISOString()
    }));
    setIsDirty(true);
  }, [isStoryReadOnlyRef, setUniverseState, setIsDirty]);

  const toggleGalleryModifier = useCallback((modifierId) => {
    if (isStoryReadOnlyRef.current || !modifierId) return;
    setUniverseState(prev => ({
      ...prev,
      galleryModifiers: (prev.galleryModifiers || []).map(m => (m.id === modifierId ? { ...m, isActive: !m.isActive } : m)),
      updatedAt: new Date().toISOString()
    }));
    setIsDirty(true);
  }, [isStoryReadOnlyRef, setUniverseState, setIsDirty]);

  const setGalleryModifiers = useCallback((modifiers) => {
    if (isStoryReadOnlyRef.current) return;
    setUniverseState(prev => ({
      ...prev,
      galleryModifiers: Array.isArray(modifiers) ? modifiers : [],
      updatedAt: new Date().toISOString()
    }));
    setIsDirty(true);
  }, [isStoryReadOnlyRef, setUniverseState, setIsDirty]);

  return {
    elementsCatalog,
    selfElementsCatalog,
    galleryModifiers,
    actions: {
      enforceElementNames,
      saveAllElementsIndependently,
      loadPublicElements,
      toggleElementVisibility,
      saveElementToCloud,
      loadElementsFromCloud,
      deleteSavedElement,
      updateSavedElement,
      batchUpdateSavedElements,
      addGalleryModifier,
      updateGalleryModifier,
      deleteGalleryModifier,
      toggleGalleryModifier,
      setGalleryModifiers
    }
  };
}
