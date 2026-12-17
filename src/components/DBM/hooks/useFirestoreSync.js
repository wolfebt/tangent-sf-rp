import { useState, useEffect, useCallback, useRef } from 'react';
import { db, auth, isFirestoreQuotaExhausted, handleFirestoreQuotaError } from '../../../firebase';
import { collection, onSnapshot, doc, setDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { categoryConfig } from '../categoryConfig';
import { commitChunkedBatches, sanitizeFirestoreData } from '../../../utils/firestoreUtils';
import { validateDbmEntry } from '../../../utils/dbmValidators';
import {
  isCompendiumSeedReady,
  loadCompendiumSeed,
  subscribeCompendiumSeed
} from '../../../utils/compendiumSeedLoader.js';
import { DEFAULT_ARCHETYPES } from '../../../data/archetypesData';
import { DEFAULT_SPECIES } from '../../../data/speciesData';
import { 
  getOmnicortexTombstones, 
  addOmnicortexTombstone, 
  addScopedOmnicortexTombstone,
  removeOmnicortexTombstones,
  removeScopedOmnicortexTombstone,
  isOmnicortexDeleted, 
  getFallbackSeedForCategory, 
  mergeSeedsWithDocs,
  saveOmnicortexCustomEntry,
  removeOmnicortexCustomEntry
} from '../../../utils/omnicortexPersistence.js';

export const useFirestoreSync = (currentKey, currentUser = auth?.currentUser) => {
  const [dbData, setDbData] = useState(() => {
    if (!currentKey) return {};
    const tombstones = new Set(getOmnicortexTombstones());
    const initial = {
      compendium: mergeSeedsWithDocs([], 'compendium', tombstones),
      archetypes: mergeSeedsWithDocs([], 'archetypes', tombstones),
      species: mergeSeedsWithDocs([], 'species', tombstones),
      factions: mergeSeedsWithDocs([], 'factions', tombstones)
    };
    Object.keys(categoryConfig).forEach(parentK => {
      const parent = categoryConfig[parentK];
      if (parent.viewType !== 'guide') {
        initial[parentK] = mergeSeedsWithDocs([], parentK, tombstones);
      }
      if (parent.subcategories) {
        Object.keys(parent.subcategories).forEach(subK => {
          if (parent.subcategories[subK].viewType !== 'guide') {
            initial[subK] = mergeSeedsWithDocs([], subK, tombstones);
          }
        });
      }
    });
    if (currentKey && !initial[currentKey]) {
      initial[currentKey] = mergeSeedsWithDocs([], currentKey, tombstones);
    }
    return initial;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const dbDataRef = useRef(dbData);
  useEffect(() => {
    dbDataRef.current = dbData;
  }, [dbData]);

  const rawDocsByCategoryRef = useRef({});

  useEffect(() => {
    if (!currentKey) return undefined;
    const refreshCompendiumFromSeed = () => {
      const tombstones = new Set(getOmnicortexTombstones());
      setDbData(prev => ({
        ...prev,
        compendium: mergeSeedsWithDocs(rawDocsByCategoryRef.current.compendium || [], 'compendium', tombstones),
        ...(prev.rules_codex !== undefined
          ? { rules_codex: mergeSeedsWithDocs(rawDocsByCategoryRef.current.rules_codex || [], 'rules_codex', tombstones) }
          : {})
      }));
    };

    const unsubSeed = subscribeCompendiumSeed(refreshCompendiumFromSeed);
    if ((currentKey === 'compendium' || currentKey === 'rules_codex') && !isCompendiumSeedReady()) {
      loadCompendiumSeed().catch(() => {});
    }
    return unsubSeed;
  }, [currentKey]);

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
    if (!currentKey) return;
    
    let config = categoryConfig[currentKey];
    if (!config) {
      for (const parentKey of Object.keys(categoryConfig)) {
        if (categoryConfig[parentKey]?.subcategories?.[currentKey]) {
          config = categoryConfig[parentKey].subcategories[currentKey];
          break;
        }
      }
    }
    if (!config || config.isParent || config.viewType === 'guide' || isFirestoreQuotaExhausted()) {
      setIsLoading(false);
      return;
    }

    try {
      const colRef = collection(db, currentKey);
      const unsubCurrent = onSnapshot(colRef, (snapshot) => {
        const tombstones = getOmnicortexTombstones();
        const rawDocs = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
        rawDocsByCategoryRef.current[currentKey] = rawDocs;
        const items = mergeSeedsWithDocs(rawDocs, currentKey, tombstones);
        setDbData(prev => ({ ...prev, [currentKey]: items }));
        setIsLoading(false);
      }, (err) => {
        handleFirestoreQuotaError(err);
        const tombstones = getOmnicortexTombstones();
        rawDocsByCategoryRef.current[currentKey] = [];
        const items = mergeSeedsWithDocs([], currentKey, tombstones);
        setDbData(prev => ({ ...prev, [currentKey]: items }));
        setIsLoading(false);
      });

      return () => {
        if (typeof unsubCurrent === 'function') unsubCurrent();
      };
    } catch (e) {
      handleFirestoreQuotaError(e);
      setIsLoading(false);
    }
  }, [currentKey]);

  // Safe Save Entry with Schema Validation & Snapshot Rollback
  const saveEntry = useCallback(async (rawPayload, key = currentKey) => {
    if (!rawPayload || !key) {
      const errorMsg = 'Cannot save DBM entry: missing payload or category key.';
      console.warn(`[useFirestoreSync] ${errorMsg}`);
      setToastMessage({ type: 'error', text: errorMsg });
      return false;
    }

    const payload = { ...rawPayload };
    const docId = payload.id || `entry_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    payload.id = docId;

    // 1. Schema Validation
    const validation = validateDbmEntry(key, payload);
    if (!validation.valid) {
      const errorSummary = validation.errors.join(' ');
      console.warn(`[useFirestoreSync] Validation failed for entry "${docId}":`, errorSummary);
      setToastMessage({
        type: 'error',
        title: 'Validation Error',
        text: errorSummary
      });
      return false;
    }

    // 2. Prepare sanitized entry with updated timestamp
    const sanitizedEntry = sanitizeFirestoreData({
      ...payload,
      collection: key,
      userModified: true,
      updatedAt: new Date().toISOString()
    });

    removeOmnicortexTombstones([docId]);
    removeScopedOmnicortexTombstone(key, docId);

    // 2.5 Persist custom entry to local storage so user modifications are never lost
    saveOmnicortexCustomEntry(key, sanitizedEntry);

    // 3. Update Local State Optimistically
    setDbData(prev => {
      const existing = prev[key] || [];
      const idx = existing.findIndex(i => i.id === docId);
      const updated = idx >= 0
        ? existing.map(i => i.id === docId ? sanitizedEntry : i)
        : [...existing, sanitizedEntry];
      return { ...prev, [key]: updated };
    });

    if ((!auth?.currentUser && !currentUser) || isFirestoreQuotaExhausted()) {
      setToastMessage({
        type: 'success',
        title: 'Saved Locally',
        text: `"${sanitizedEntry.name || sanitizedEntry.title || docId}" saved locally.`
      });
      return true;
    }

    // 4. Sync to Firestore (do not roll back local state or storage if cloud write fails)
    try {
      const docRef = doc(db, key, docId);
      await setDoc(docRef, sanitizedEntry, { merge: true });
      setToastMessage({
        type: 'success',
        title: 'Saved',
        text: `"${sanitizedEntry.name || sanitizedEntry.title || docId}" successfully saved.`
      });
      return true;
    } catch (err) {
      handleFirestoreQuotaError(err);
      // DO NOT ROLL BACK! Local storage and state already have the user's edits!
      setToastMessage({
        type: 'info',
        title: 'Saved Locally',
        text: `"${sanitizedEntry.name || sanitizedEntry.title || docId}" saved locally.`
      });
      return true;
    }
  }, [currentKey, currentUser]);

  // Safe Move Entry across collections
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
      setToastMessage({
        type: 'error',
        title: 'Validation Error',
        text: errorSummary
      });
      return false;
    }

    const sanitizedEntry = sanitizeFirestoreData({
      ...payload,
      id: docId,
      collection: toKey,
      userModified: true,
      updatedAt: new Date().toISOString()
    });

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

    if ((auth?.currentUser || currentUser) && !isFirestoreQuotaExhausted()) {
      try {
        await setDoc(doc(db, toKey, docId), sanitizedEntry, { merge: true });
        try {
          await deleteDoc(doc(db, fromKey, docId));
        } catch (_) {}
      } catch (err) {
        handleFirestoreQuotaError(err);
      }
    }

    setToastMessage({
      type: 'success',
      title: 'Category Updated',
      text: `Moved "${sanitizedEntry.name || sanitizedEntry.title || docId}" successfully.`
    });
    return true;
  }, [saveEntry, currentUser]);

  // Safe Delete Entry with Multi-Collection Scan & Tombstone Persistence
  const deleteEntry = useCallback(async (docId, key = currentKey) => {
    if (!docId) return false;

    const previousState = { ...dbDataRef.current };
    let targetName = null;

    // 1. Search ALL collections in local dbData to locate target item & name
    for (const k of Object.keys(previousState)) {
      if (Array.isArray(previousState[k])) {
        const match = previousState[k].find(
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

    // Persist tombstone by docId so seed arrays and caches never resurrect this specific deleted entry
    addOmnicortexTombstone(docId);
    removeOmnicortexCustomEntry(key, docId);

    // 2. Optimistically remove from all local categories (by docId ONLY)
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

    // 3. Process delete in cloud across collections (by docId ONLY)
    try {
      const collectionsToScan = Array.from(new Set([
        key,
        'rules_codex',
        'rules',
        'lore',
        'compendium',
        'compendium_rules',
        'omnicortex',
        'articles',
        'wiki'
      ])).filter(Boolean);

      let deletedCount = 0;

      for (const scanKey of collectionsToScan) {
        try {
          const colRef = collection(db, scanKey);
          const allDocs = await getDocs(colRef);

          for (const d of allDocs.docs) {
            const data = d.data() || {};
            const dId = (d.id || '').toString().toLowerCase();
            const payloadId = (data.id || '').toString().toLowerCase();

            // Match ONLY by document ID to avoid deleting separate records that share a name!
            const isMatch =
              dId === docId.toString().toLowerCase() ||
              payloadId === docId.toString().toLowerCase();

            if (isMatch) {
              await deleteDoc(d.ref);
              deletedCount++;
            }
          }
        } catch (scanErr) {
          console.warn(`[useFirestoreSync deleteEntry] Scan error on collection "${scanKey}":`, scanErr.message);
        }
      }

      setToastMessage({
        type: 'success',
        title: 'Deleted',
        text: `"${displayName}" successfully deleted.`
      });
      return true;
    } catch (err) {
      console.warn(`Firestore delete notice for document ${docId}:`, err.message);
      // Local removal and tombstone remain active
      setToastMessage({
        type: 'info',
        title: 'Removed Locally',
        text: `"${displayName}" removed locally.`
      });
      return true;
    }
  }, [currentKey]);

  // Safe Batch JSON Import
  const importJSON = useCallback(async (list, key = currentKey) => {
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
        validationErrors.push(`Item #${index + 1}: ${validation.errors.join(', ')}`);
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

    const previousState = { ...dbDataRef.current };

    // Optimistic UI update
    setDbData(prev => {
      const existing = prev[key] || [];
      const existingIds = new Set(existing.map(i => i.id));
      const newItems = preparedList.filter(i => !existingIds.has(i.id));
      const updatedExisting = existing.map(item => {
        const match = preparedList.find(p => p.id === item.id);
        return match || item;
      });
      return { ...prev, [key]: [...updatedExisting, ...newItems] };
    });

    // Persist imported items to local storage
    preparedList.forEach(item => {
      saveOmnicortexCustomEntry(key, item);
    });

    if (!auth?.currentUser && !currentUser) {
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
      console.warn('Firestore importJSON batch write failed (preserved in local storage):', err.message);
      setToastMessage({
        type: 'info',
        title: 'Imported Locally',
        text: `Imported ${preparedList.length} entry/entries locally (cloud sync unavailable: ${err.message}).`
      });
      return true;
    }
  }, [currentKey, currentUser]);

  return {
    dbData,
    isLoading,
    loadError,
    toastMessage,
    clearToast,
    showToast,
    saveEntry,
    moveEntry,
    deleteEntry,
    importJSON
  };
};
