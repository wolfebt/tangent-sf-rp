import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { db, auth, isFirestoreQuotaExhausted, handleFirestoreQuotaError } from '../../firebase';
import { collection, onSnapshot, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { categoryConfig } from '../../components/DBM/categoryConfig';
import { commitChunkedBatches, sanitizeFirestoreData } from '../../utils/firestoreUtils';
import { validateDbmEntry } from '../../utils/dbmValidators';
import {
  HEAVY_SEED_CAT_KEYS,
  getHeavySeedSync,
  getSpeciesLineagesSync,
  resolveSpeciesLineageNameSafe,
  isHeavySeedsReady as checkHeavySeedsReady,
  loadAllHeavyOmnicortexSeeds
} from '../../utils/omnicortexSeedLoader.js';
import {
  loadCompendiumCatalog,
  getOmnicortexCustomEntries,
  saveOmnicortexCustomEntry,
  removeOmnicortexCustomEntry,
  getOmnicortexTombstones,
  addOmnicortexTombstone,
  addScopedOmnicortexTombstone,
  removeOmnicortexTombstones,
  removeScopedOmnicortexTombstone,
  clearOmnicortexTombstones,
  filterInitialData,
  mergeSeedsWithDocs
} from '../../utils/omnicortexPersistence.js';
import {
  SYNCED_CAT_KEYS,
  hydrateSectionItemsWithFallback,
  buildInitialDbData
} from './dbmFallbackSeeds.js';
import { useDbmCloudSyncActions } from './useDbmCloudSyncActions.js';

const DBMCatalogContext =
  globalThis.__TANGENT_DBM_CATALOG_CONTEXT__ ||
  (globalThis.__TANGENT_DBM_CATALOG_CONTEXT__ = createContext(null));

const DBMSyncContext =
  globalThis.__TANGENT_DBM_SYNC_CONTEXT__ ||
  (globalThis.__TANGENT_DBM_SYNC_CONTEXT__ = createContext(null));

export const useDBMCatalog = () => useContext(DBMCatalogContext) || {};
export const useDBMSync = () => useContext(DBMSyncContext) || {};

export const DBMCatalogProvider = ({ children }) => {
  const [dbData, setDbData] = useState(buildInitialDbData);
  const [currentUser, setCurrentUser] = useState(auth?.currentUser || null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [isHeavySeedsReady, setIsHeavySeedsReady] = useState(() => checkHeavySeedsReady());

  const latestDbDataRef = useRef(dbData);
  const rawSnapshotDocsRef = useRef({});
  useEffect(() => {
    latestDbDataRef.current = dbData;
  }, [dbData]);

  const clearToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const showToast = useCallback((toast) => {
    if (typeof toast === 'string') {
      setToastMessage({ type: 'info', text: toast });
    } else {
      setToastMessage(toast);
    }
  }, []);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, user => {
      setCurrentUser(user);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (isFirestoreQuotaExhausted()) {
      setIsLoading(false);
      return;
    }

    const unsubs = [];
    let pendingCount = SYNCED_CAT_KEYS.length;
    let cancelled = false;

    const cleanupAll = () => {
      cancelled = true;
      while (unsubs.length > 0) {
        const u = unsubs.pop();
        if (typeof u === 'function') {
          try { u(); } catch (_) {}
        }
      }
    };

    SYNCED_CAT_KEYS.forEach(catK => {
      if (cancelled || isFirestoreQuotaExhausted()) return;
      try {
        const refCol = collection(db, catK);
        const unsubRef = onSnapshot(
          refCol,
          (snapshot) => {
            if (cancelled) return;
            const tombstones = getOmnicortexTombstones();
            const rawDocs = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
            rawSnapshotDocsRef.current[catK] = rawDocs;
            const items = hydrateSectionItemsWithFallback(
              mergeSeedsWithDocs(rawDocs, catK, tombstones),
              catK
            );

            setDbData(prev => ({
              ...prev,
              [catK]: items
            }));
            pendingCount--;
            if (pendingCount <= 0) {
              setIsLoading(false);
            }
          },
          (err) => {
            if (handleFirestoreQuotaError(err)) {
              cleanupAll();
              setIsLoading(false);
              return;
            }
            const tombstones = getOmnicortexTombstones();
            const items = hydrateSectionItemsWithFallback(
              mergeSeedsWithDocs([], catK, tombstones),
              catK
            );
            setDbData(prev => ({ ...prev, [catK]: items }));
            pendingCount--;
            if (pendingCount <= 0) {
              setIsLoading(false);
            }
          }
        );
        unsubs.push(unsubRef);
      } catch (e) {
        if (handleFirestoreQuotaError(e)) {
          cleanupAll();
          setIsLoading(false);
          return;
        }
        const tombstones = getOmnicortexTombstones();
        const items = hydrateSectionItemsWithFallback(
          mergeSeedsWithDocs([], catK, tombstones),
          catK
        );
        setDbData(prev => ({ ...prev, [catK]: items }));
        pendingCount--;
        if (pendingCount <= 0) {
          setIsLoading(false);
        }
      }
    });

    return () => {
      cleanupAll();
    };
  }, []);

  const ensureCompendiumLoaded = useCallback(async () => {
    const seed = await loadCompendiumCatalog();
    if (latestDbDataRef.current.compendium?.length === seed.length && seed.length > 0) {
      return latestDbDataRef.current.compendium;
    }
    const tombstones = getOmnicortexTombstones();
    setDbData(prev => {
      const merged = mergeSeedsWithDocs(prev.compendium || [], 'compendium', tombstones);
      return { ...prev, compendium: merged };
    });
    return seed;
  }, []);

  const ensureHeavySeedsLoaded = useCallback(async () => {
    const loaded = await loadAllHeavyOmnicortexSeeds();
    if (!loaded) return false;
    const tombstones = getOmnicortexTombstones();
    const syncedSet = new Set(SYNCED_CAT_KEYS);
    setDbData(prev => {
      const next = { ...prev };
      for (const k of HEAVY_SEED_CAT_KEYS) {
        if (syncedSet.has(k)) {
          const rawDocs = rawSnapshotDocsRef.current[k] || [];
          next[k] = hydrateSectionItemsWithFallback(
            mergeSeedsWithDocs(rawDocs, k, tombstones),
            k
          );
        } else {
          const seeded = filterInitialData(getHeavySeedSync(k), k);
          next[k] = seeded.length > 0 ? seeded : (prev[k] || []);
        }
      }
      return next;
    });
    setIsHeavySeedsReady(true);
    return true;
  }, []);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      /^\/(dbm|codex|folio|roster|foundry|ade|stage|vtt)/i.test(window.location.pathname || '')
    ) {
      ensureHeavySeedsLoaded();
    }
  }, [ensureHeavySeedsLoaded]);

  // Safe Save Entry with Local Persistence, Schema Validation & Cloud Sync
  const saveEntry = useCallback(async (rawPayload, key) => {
    if (!rawPayload || !key) {
      const errorMsg = 'Cannot save DBM entry: missing payload or category key.';
      console.warn(`[DBMContext] ${errorMsg}`);
      setToastMessage({ type: 'error', text: errorMsg });
      return false;
    }

    const payload = { ...rawPayload };
    const docId = payload.id || `entry_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    payload.id = docId;

    if (key === 'species') {
      const activeLineages = latestDbDataRef.current?.species_lineage?.length
        ? latestDbDataRef.current.species_lineage
        : getSpeciesLineagesSync();
      payload.parent_species = resolveSpeciesLineageNameSafe(payload, activeLineages) || payload.parent_species;
    } else if (key === 'species_lineage') {
      const speciesLineageSeeds = getSpeciesLineagesSync();
      const prevLineages = latestDbDataRef.current?.species_lineage?.length
        ? latestDbDataRef.current.species_lineage
        : speciesLineageSeeds;
      const prevLin = prevLineages.find(l => (l.id || '').toString().toLowerCase() === docId.toString().toLowerCase());
      const seedLin = speciesLineageSeeds.find(l => (l.id || '').toString().toLowerCase() === docId.toString().toLowerCase());
      payload.aliases = Array.from(new Set([
        ...(seedLin?.aliases || []),
        ...(prevLin?.aliases || []),
        ...(Array.isArray(payload.aliases) ? payload.aliases : []),
        seedLin?.name,
        prevLin?.name,
        payload.name
      ].filter(Boolean)));
    }

    const validation = validateDbmEntry(key, payload);
    if (!validation.valid) {
      const errorSummary = validation.errors.join(' ');
      console.warn(`[DBMContext] Validation failed for entry "${docId}":`, errorSummary);
      setToastMessage({
        type: 'error',
        title: 'Validation Error',
        text: errorSummary
      });
      return false;
    }

    const sanitizedEntry = {
      ...payload,
      collection: key,
      userModified: true,
      updatedAt: new Date().toISOString()
    };

    removeOmnicortexTombstones([docId]);
    removeScopedOmnicortexTombstone(key, docId);
    saveOmnicortexCustomEntry(key, sanitizedEntry);

    setDbData(prev => {
      const existing = prev[key] || [];
      const idx = existing.findIndex(i => (i.id || '').toString().toLowerCase() === docId.toString().toLowerCase());
      const updated = idx >= 0
        ? existing.map(i => (i.id || '').toString().toLowerCase() === docId.toString().toLowerCase() ? sanitizedEntry : i)
        : [...existing, sanitizedEntry];

      if (key === 'species_lineage') {
        const customSpeciesMap = getOmnicortexCustomEntries()['species'] || {};
        const updatedSpecies = (prev.species || []).map(sp => {
          const resolvedParent = resolveSpeciesLineageNameSafe(sp, updated) || sp.parent_species;
          if (sp.parent_species === resolvedParent && (!sp.lineage || sp.lineage === resolvedParent)) {
            return sp;
          }
          const nextSp = {
            ...sp,
            parent_species: resolvedParent,
            ...(sp.lineage !== undefined ? { lineage: resolvedParent } : {})
          };
          const spId = (sp.id || '').toString().toLowerCase().trim();
          if (spId && customSpeciesMap[spId]) {
            saveOmnicortexCustomEntry('species', nextSp);
          }
          return nextSp;
        });
        return { ...prev, [key]: updated, species: updatedSpecies };
      }

      return { ...prev, [key]: updated };
    });

    let permissionDenied = false;
    let cloudSynced = false;
    if ((auth.currentUser || currentUser) && !isFirestoreQuotaExhausted()) {
      try {
        const docRef = doc(db, key, docId);
        const cleanPayload = sanitizeFirestoreData(sanitizedEntry);
        await setDoc(docRef, cleanPayload, { merge: true });
        cloudSynced = true;
      } catch (err) {
        const errCode = String(err?.code || '').toLowerCase();
        const errMsg = String(err?.message || '').toLowerCase();
        permissionDenied = errCode === 'permission-denied' || errMsg.includes('permission') || errMsg.includes('insufficient permissions');
        handleFirestoreQuotaError(err);
        if (permissionDenied) {
          console.warn(`[DBMContext] Cloud OmniCortex write blocked by permissions for "${key}/${docId}"; kept local override.`);
        }
      }
    }

    const displayTitle = sanitizedEntry.name || sanitizedEntry.title || docId;
    if (permissionDenied) {
      setToastMessage({
        type: 'info',
        title: 'Saved Locally',
        text: `"${displayTitle}" saved locally.`
      });
      return {
        ok: true,
        id: docId,
        cloudSynced: false,
        permissionDenied: true,
        localOnly: true
      };
    }

    setToastMessage({
      type: 'success',
      title: cloudSynced ? 'Saved' : 'Saved Locally',
      text: `"${displayTitle}" successfully saved${cloudSynced ? '' : ' locally'}.`
    });
    return true;
  }, [currentUser]);

  const moveEntry = useCallback(async (rawPayload, fromKey, toKey) => {
    if (!rawPayload || !toKey) {
      setToastMessage({ type: 'error', text: 'Cannot move DBM entry: missing payload or target category.' });
      return false;
    }
    if (!fromKey || fromKey === toKey) {
      return saveEntry(rawPayload, toKey);
    }

    const payload = { ...rawPayload };
    const docId = payload.id || `entry_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    payload.id = docId;

    const validation = validateDbmEntry(toKey, payload);
    if (!validation.valid) {
      const errorSummary = validation.errors.join(' ');
      console.warn(`[DBMContext] Move validation failed for "${docId}" -> "${toKey}":`, errorSummary);
      setToastMessage({
        type: 'error',
        title: 'Validation Error',
        text: errorSummary
      });
      return false;
    }

    const sanitizedEntry = {
      ...payload,
      id: docId,
      collection: toKey,
      userModified: true,
      updatedAt: new Date().toISOString()
    };

    removeOmnicortexCustomEntry(fromKey, docId);
    addScopedOmnicortexTombstone(fromKey, docId);
    removeScopedOmnicortexTombstone(toKey, docId);
    removeOmnicortexTombstones([docId]);
    saveOmnicortexCustomEntry(toKey, sanitizedEntry);

    setDbData(prev => {
      const sourceList = (prev[fromKey] || []).filter(
        i => (i.id || '').toString().toLowerCase() !== docId.toString().toLowerCase()
      );
      const targetExisting = prev[toKey] || [];
      const targetIdx = targetExisting.findIndex(
        i => (i.id || '').toString().toLowerCase() === docId.toString().toLowerCase()
      );
      const targetList = targetIdx >= 0
        ? targetExisting.map((i, idx) => (idx === targetIdx ? sanitizedEntry : i))
        : [...targetExisting, sanitizedEntry];
      return {
        ...prev,
        [fromKey]: sourceList,
        [toKey]: targetList
      };
    });

    if ((auth.currentUser || currentUser) && !isFirestoreQuotaExhausted()) {
      try {
        await setDoc(doc(db, toKey, docId), sanitizeFirestoreData(sanitizedEntry), { merge: true });
        try {
          await deleteDoc(doc(db, fromKey, docId));
        } catch (_) {}
      } catch (err) {
        handleFirestoreQuotaError(err);
      }
    }

    const toLabel = categoryConfig[toKey]?.label || toKey;
    setToastMessage({
      type: 'success',
      title: 'Category Updated',
      text: `Moved "${sanitizedEntry.name || sanitizedEntry.title || docId}" to ${toLabel}.`
    });
    return true;
  }, [saveEntry, currentUser]);

  const saveItem = useCallback(async (key, rawPayload) => {
    return saveEntry(rawPayload, key);
  }, [saveEntry]);

  // Targeted Delete Entry with Tombstone Persistence (zero getDocs collection scans)
  const deleteEntry = useCallback(async (docId, key) => {
    if (!docId) return false;

    const previousSnapshot = latestDbDataRef.current;
    let targetName = null;

    for (const k of Object.keys(previousSnapshot)) {
      if (Array.isArray(previousSnapshot[k])) {
        const match = previousSnapshot[k].find(
          i => i.id === docId || (i.name && i.name.toString().toLowerCase() === docId.toString().toLowerCase())
        );
        if (match) {
          targetName = (match.name || match.title || '').trim();
          break;
        }
      }
    }
    if (!targetName && typeof docId === 'string' && docId.trim()) {
      targetName = docId.trim();
    }

    const displayName = targetName || docId;

    addOmnicortexTombstone(docId);
    removeOmnicortexCustomEntry(key, docId);

    setDbData(prev => {
      const nextState = { ...prev };
      Object.keys(nextState).forEach(k => {
        if (Array.isArray(nextState[k])) {
          nextState[k] = nextState[k].filter(i =>
            i.id !== docId &&
            i.id?.toString().toLowerCase() !== docId.toString().toLowerCase()
          );
        }
      });
      return nextState;
    });

    if (auth.currentUser || currentUser) {
      try {
        if (key) {
          await deleteDoc(doc(db, key, docId));
        }
        if (key === 'compendium') {
          try {
            await deleteDoc(doc(db, 'rules_codex', docId));
          } catch (_) {
            // Optional legacy mirror may not contain the document
          }
        }
      } catch (err) {
        console.warn(`[DBMContext] Cloud delete notice for "${docId}" in "${key}":`, err.message);
      }
    }

    setToastMessage({
      type: 'success',
      title: 'Deleted',
      text: `"${displayName}" successfully removed.`
    });
    return true;
  }, [currentUser]);

  const importJSON = useCallback(async (list, key) => {
    if (!Array.isArray(list) || list.length === 0 || !key) {
      setToastMessage({ type: 'warning', text: 'No entries to import.' });
      return false;
    }

    const preparedList = [];
    const validationErrors = [];

    list.forEach((item, index) => {
      const docId = item.id || `entry_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const candidate = {
        ...item,
        id: docId,
        updatedAt: new Date().toISOString()
      };
      const validation = validateDbmEntry(key, candidate);
      if (!validation.valid) {
        validationErrors.push(`Item #${index + 1} (${candidate.name || 'Unnamed'}): ${validation.errors.join(', ')}`);
      } else {
        preparedList.push(candidate);
      }
    });

    if (preparedList.length === 0) {
      setToastMessage({
        type: 'error',
        title: 'Import Validation Failed',
        text: validationErrors.slice(0, 3).join(' | ')
      });
      return false;
    }

    preparedList.forEach(item => {
      saveOmnicortexCustomEntry(key, item);
    });

    setDbData(prev => {
      const existing = prev[key] || [];
      const existingIds = new Set(existing.map(i => (i.id || '').toString().toLowerCase()));
      const newItems = preparedList.filter(i => !existingIds.has((i.id || '').toLowerCase()));
      const updatedExisting = existing.map(item => {
        const match = preparedList.find(p => (p.id || '').toString().toLowerCase() === (item.id || '').toString().toLowerCase());
        return match || item;
      });
      const updatedList = [...updatedExisting, ...newItems];
      if (key === 'species_lineage') {
        const updatedSpecies = (prev.species || []).map(sp => {
          const resolvedParent = resolveSpeciesLineageNameSafe(sp, updatedList) || sp.parent_species;
          if (sp.parent_species === resolvedParent && (!sp.lineage || sp.lineage === resolvedParent)) {
            return sp;
          }
          return {
            ...sp,
            parent_species: resolvedParent,
            ...(sp.lineage !== undefined ? { lineage: resolvedParent } : {})
          };
        });
        return { ...prev, [key]: updatedList, species: updatedSpecies };
      }
      return { ...prev, [key]: updatedList };
    });

    if (!auth.currentUser && !currentUser) {
      setToastMessage({
        type: 'success',
        text: `Imported ${preparedList.length} item(s) locally.`
      });
      return true;
    }

    try {
      const operations = preparedList.map(item => ({
        ref: doc(db, key, item.id),
        data: sanitizeFirestoreData(item),
        merge: true
      }));
      await commitChunkedBatches(operations, 450);
      setToastMessage({
        type: 'success',
        title: 'Import Complete',
        text: `Successfully imported ${preparedList.length} entry/entries.`
      });
      return true;
    } catch (err) {
      console.warn('[DBMContext] importJSON batch write failed:', err);
      setToastMessage({
        type: 'info',
        title: 'Import Complete (Local)',
        text: `Imported ${preparedList.length} entries locally (cloud sync offline).`
      });
      return true;
    }
  }, [currentUser]);

  const {
    syncCanonicalCompendium,
    syncCanonicalSpecies,
    syncCanonicalFactions,
    syncCanonicalOrigins,
    syncCanonicalOccupations,
    syncCanonicalInvocations,
    syncCanonicalAllRecommendations,
    syncMasterSpeciesMatrix,
    handleExportMasterJSON,
    handleImportMasterJSON
  } = useDbmCloudSyncActions({ setDbData, latestDbDataRef, showToast, importJSON });

  const catalogValue = useMemo(() => ({
    dbData,
    isLoading,
    loadError,
    isHeavySeedsReady,
    ensureHeavySeedsLoaded,
    ensureCompendiumLoaded,
    loadCompendiumCatalog
  }), [dbData, isLoading, loadError, isHeavySeedsReady, ensureHeavySeedsLoaded, ensureCompendiumLoaded]);

  const syncValue = useMemo(() => ({
    toastMessage,
    clearToast,
    showToast,
    saveEntry,
    moveEntry,
    saveItem,
    deleteEntry,
    importJSON,
    syncCanonicalCompendium,
    syncCanonicalSpecies,
    syncCanonicalFactions,
    syncCanonicalOrigins,
    syncCanonicalOccupations,
    syncCanonicalInvocations,
    syncCanonicalAllRecommendations,
    syncMasterSpeciesMatrix,
    removeOmnicortexTombstones,
    clearOmnicortexTombstones,
    clearTombstonesForCategory: clearOmnicortexTombstones,
    handleExportMasterJSON,
    handleImportMasterJSON
  }), [
    toastMessage,
    clearToast,
    showToast,
    saveEntry,
    moveEntry,
    saveItem,
    deleteEntry,
    importJSON,
    syncCanonicalCompendium,
    syncCanonicalSpecies,
    syncCanonicalFactions,
    syncCanonicalOrigins,
    syncCanonicalOccupations,
    syncCanonicalInvocations,
    syncCanonicalAllRecommendations,
    syncMasterSpeciesMatrix,
    handleExportMasterJSON,
    handleImportMasterJSON
  ]);

  return (
    <DBMCatalogContext.Provider value={catalogValue}>
      <DBMSyncContext.Provider value={syncValue}>
        {children}
      </DBMSyncContext.Provider>
    </DBMCatalogContext.Provider>
  );
};
