import { useCallback } from 'react';
import { db } from '../../firebase';
import { collection, doc, deleteDoc, getDocs } from 'firebase/firestore';
import { categoryConfig } from '../../components/DBM/categoryConfig';
import { commitChunkedBatches } from '../../utils/firestoreUtils';
import { DEFAULT_SPECIES_TYPES } from '../../data/speciesTypesData';
import { ALL_SPECIES_TRAITS, ALL_PILLAR_TRAITS } from '../../data/speciesTraitsData';
import { DEFAULT_SPECIES_DISADVANTAGES } from '../../data/speciesDisadvantagesData';
import { DEFAULT_SPECIES_SIZES } from '../../data/speciesSizeData';
import { DEFAULT_SPECIES_MOVEMENT } from '../../data/speciesMovementData';
import {
  getHeavySeedSync,
  getSpeciesLineagesSync,
  resolveSpeciesLineageNameSafe,
  loadAllHeavyOmnicortexSeeds
} from '../../utils/omnicortexSeedLoader.js';
import {
  loadCompendiumCatalog,
  removeOmnicortexCustomEntry,
  removeOmnicortexTombstones,
  mergeSeedsWithDocs
} from '../../utils/omnicortexPersistence.js';

export const useDbmCloudSyncActions = ({ setDbData, latestDbDataRef, showToast, importJSON }) => {
  // Sync all Canonical Compendium Articles to Firestore Cloud (and purge legacy non-canonical articles)
  const syncCanonicalCompendium = useCallback(async () => {
    try {
      const seed = await loadCompendiumCatalog();
      const canonicalIds = new Set(seed.map(item => item.id));
      showToast({ type: 'info', title: 'Syncing...', text: `Syncing ${seed.length} canonical articles to cloud...` });
      const operations = seed.map(item => ({
        ref: doc(db, 'compendium', item.id),
        data: {
          ...item,
          updatedAt: new Date().toISOString()
        },
        merge: true
      }));

      try {
        const snap = await getDocs(collection(db, 'compendium'));
        for (const d of snap.docs) {
          if (!canonicalIds.has(d.id)) {
            await deleteDoc(doc(db, 'compendium', d.id));
          }
        }
      } catch (cleanupErr) {
        console.warn('[DBMContext] Could not purge legacy compendium docs:', cleanupErr);
      }

      await commitChunkedBatches(operations, 450);
      showToast({
        type: 'success',
        title: 'Compendium Synced',
        text: `All ${seed.length} canonical articles successfully synced to Firestore.`
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncCanonicalCompendium failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not sync compendium to Firestore.'
      });
      return false;
    }
  }, [showToast]);

  // Sync all Canonical Species to Firestore Cloud
  const syncCanonicalSpecies = useCallback(async () => {
    try {
      await loadAllHeavyOmnicortexSeeds();
      const DEFAULT_SPECIES = getHeavySeedSync('species');
      const SPECIES_LINEAGES = getSpeciesLineagesSync();
      showToast({ type: 'info', title: 'Syncing...', text: `Syncing ${DEFAULT_SPECIES.length} canonical species to cloud...` });
      const activeLineages = latestDbDataRef.current?.species_lineage?.length
        ? latestDbDataRef.current.species_lineage
        : SPECIES_LINEAGES;
      removeOmnicortexCustomEntry('species', 'species-aeld-celestine');
      removeOmnicortexCustomEntry('species', 'species-aeld-nocturne');
      const resolvedSpeciesList = DEFAULT_SPECIES.map(item => {
        removeOmnicortexCustomEntry('species', item.id);
        return {
          ...item,
          parent_species: resolveSpeciesLineageNameSafe(item, activeLineages) || item.parent_species,
          updatedAt: new Date().toISOString()
        };
      });
      setDbData(prev => ({
        ...prev,
        species: mergeSeedsWithDocs(resolvedSpeciesList, 'species')
      }));
      const operations = resolvedSpeciesList.map(item => ({
        ref: doc(db, 'species', item.id),
        data: item,
        merge: true
      }));

      await commitChunkedBatches(operations, 450);
      try {
        await deleteDoc(doc(db, 'species', 'species-aeld-celestine'));
        await deleteDoc(doc(db, 'species', 'species-aeld-nocturne'));
      } catch (_) {}
      showToast({
        type: 'success',
        title: 'Species Synced',
        text: `All ${DEFAULT_SPECIES.length} canonical species successfully synced to Firestore.`
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncCanonicalSpecies failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not sync species to Firestore.'
      });
      return false;
    }
  }, [setDbData, latestDbDataRef, showToast]);

  // Sync all Canonical Factions to Firestore Cloud
  const syncCanonicalFactions = useCallback(async () => {
    try {
      await loadAllHeavyOmnicortexSeeds();
      const DEFAULT_FACTIONS = getHeavySeedSync('factions');
      showToast({ type: 'info', title: 'Syncing...', text: `Syncing ${DEFAULT_FACTIONS.length} canonical factions to cloud...` });

      const canonicalIdentifiers = DEFAULT_FACTIONS.flatMap(f => [
        f.id,
        f.name,
        f.title
      ]).filter(Boolean);
      removeOmnicortexTombstones(canonicalIdentifiers);

      setDbData(prev => {
        const existing = prev['factions'] || [];
        const existingIds = new Set();
        existing.forEach(i => {
          const iId = (i?.id || '').toString().toLowerCase().trim();
          const iv5 = (i?.v5_id || '').toString().toLowerCase().trim();
          const iv6 = (i?.v6_id || '').toString().toLowerCase().trim();
          if (iId) existingIds.add(iId);
          if (iv5) existingIds.add(iv5);
          if (iv6) existingIds.add(iv6);
        });
        const missing = DEFAULT_FACTIONS.filter(f => {
          const fId = (f.id || '').toString().toLowerCase().trim();
          const fv6 = (f.v6_id || '').toString().toLowerCase().trim();
          const fv5 = (f.v5_id || '').toString().toLowerCase().trim();
          return !(fId && existingIds.has(fId)) && !(fv6 && existingIds.has(fv6)) && !(fv5 && existingIds.has(fv5));
        });
        return {
          ...prev,
          factions: [...existing, ...missing]
        };
      });

      const operations = DEFAULT_FACTIONS.map(item => ({
        ref: doc(db, 'factions', item.id),
        data: {
          ...item,
          updatedAt: new Date().toISOString()
        },
        merge: true
      }));

      await commitChunkedBatches(operations, 450);
      showToast({
        type: 'success',
        title: 'Factions Synced',
        text: `All ${DEFAULT_FACTIONS.length} canonical factions successfully synced to Firestore.`
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncCanonicalFactions failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not sync factions to Firestore.'
      });
      return false;
    }
  }, [setDbData, showToast]);

  // Sync all Canonical Origins to Firestore Cloud
  const syncCanonicalOrigins = useCallback(async () => {
    try {
      await loadAllHeavyOmnicortexSeeds();
      const DEFAULT_ORIGINS = getHeavySeedSync('origins');
      showToast({ type: 'info', title: 'Syncing...', text: `Syncing ${DEFAULT_ORIGINS.length} canonical origins to cloud...` });
      const operations = DEFAULT_ORIGINS.map(item => ({
        ref: doc(db, 'origins', item.id),
        data: {
          ...item,
          updatedAt: new Date().toISOString()
        },
        merge: true
      }));

      await commitChunkedBatches(operations, 450);
      showToast({
        type: 'success',
        title: 'Origins Synced',
        text: `All ${DEFAULT_ORIGINS.length} canonical origins successfully synced to Firestore.`
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncCanonicalOrigins failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not sync origins to Firestore.'
      });
      return false;
    }
  }, [showToast]);

  // Sync all Canonical Occupations to Firestore Cloud
  const syncCanonicalOccupations = useCallback(async () => {
    try {
      await loadAllHeavyOmnicortexSeeds();
      const DEFAULT_OCCUPATIONS = getHeavySeedSync('occupations');
      showToast({ type: 'info', title: 'Syncing...', text: `Syncing ${DEFAULT_OCCUPATIONS.length} canonical occupations to cloud...` });
      const operations = DEFAULT_OCCUPATIONS.map(item => ({
        ref: doc(db, 'occupations', item.id),
        data: {
          ...item,
          updatedAt: new Date().toISOString()
        },
        merge: true
      }));

      await commitChunkedBatches(operations, 450);
      showToast({
        type: 'success',
        title: 'Occupations Synced',
        text: `All ${DEFAULT_OCCUPATIONS.length} canonical occupations successfully synced to Firestore.`
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncCanonicalOccupations failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not sync occupations to Firestore.'
      });
      return false;
    }
  }, [showToast]);

  // Sync all Canonical Invocations to Firestore Cloud
  const syncCanonicalInvocations = useCallback(async () => {
    try {
      await loadAllHeavyOmnicortexSeeds();
      const DEFAULT_INVOCATIONS = getHeavySeedSync('invocations');
      showToast({ type: 'info', title: 'Syncing...', text: `Syncing ${DEFAULT_INVOCATIONS.length} canonical invocations to cloud...` });
      const operations = DEFAULT_INVOCATIONS.map(item => ({
        ref: doc(db, 'invocations', item.id),
        data: {
          ...item,
          updatedAt: new Date().toISOString()
        },
        merge: true
      }));

      await commitChunkedBatches(operations, 450);
      showToast({
        type: 'success',
        title: 'Invocations Synced',
        text: `All ${DEFAULT_INVOCATIONS.length} canonical invocations successfully synced to Firestore.`
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncCanonicalInvocations failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not sync invocations to Firestore.'
      });
      return false;
    }
  }, [showToast]);

  // Sync all 5 foundational recommendation datasets to Firestore Cloud
  const syncCanonicalAllRecommendations = useCallback(async () => {
    try {
      showToast({ type: 'info', title: 'Syncing All Recommendations...', text: 'Syncing species, factions, origins, occupations, and invocations...' });
      await syncCanonicalSpecies();
      await syncCanonicalFactions();
      await syncCanonicalOrigins();
      await syncCanonicalOccupations();
      await syncCanonicalInvocations();
      showToast({
        type: 'success',
        title: 'Full Recommendations Synced',
        text: 'All canonical recommendation and guidance directives successfully synced to Firestore.'
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncCanonicalAllRecommendations failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not complete full recommendations sync.'
      });
      return false;
    }
  }, [showToast, syncCanonicalSpecies, syncCanonicalFactions, syncCanonicalOrigins, syncCanonicalOccupations, syncCanonicalInvocations]);

  // Sync Master Species Matrix (Types, Sizes, Movements, Traits, Disadvantages, Species) to Firestore Cloud
  const syncMasterSpeciesMatrix = useCallback(async () => {
    try {
      showToast({
        type: 'info',
        title: 'Syncing Species Matrix...',
        text: 'Syncing complete Canonical Species Matrix (Types, Sizes, Movement, Traits, Disadvantages, Species) to cloud...'
      });

      await loadAllHeavyOmnicortexSeeds();
      const DEFAULT_SPECIES = getHeavySeedSync('species');
      const SPECIES_LINEAGES = getSpeciesLineagesSync();
      const operations = [];

      const activeLineages = latestDbDataRef.current?.species_lineage?.length
        ? latestDbDataRef.current.species_lineage
        : SPECIES_LINEAGES;

      activeLineages.forEach(item => {
        operations.push({
          ref: doc(db, 'species_lineage', item.id),
          data: { ...item, updatedAt: new Date().toISOString() },
          merge: true
        });
      });

      DEFAULT_SPECIES_TYPES.forEach(item => {
        operations.push({
          ref: doc(db, 'species_type', item.id),
          data: { ...item, updatedAt: new Date().toISOString() },
          merge: true
        });
      });

      DEFAULT_SPECIES_SIZES.forEach(item => {
        operations.push({
          ref: doc(db, 'species_size', item.id),
          data: { ...item, updatedAt: new Date().toISOString() },
          merge: true
        });
      });

      DEFAULT_SPECIES_MOVEMENT.forEach(item => {
        operations.push({
          ref: doc(db, 'species_movement', item.id),
          data: { ...item, updatedAt: new Date().toISOString() },
          merge: true
        });
      });

      ALL_SPECIES_TRAITS.forEach(item => {
        operations.push({
          ref: doc(db, 'trait', item.id),
          data: { ...item, updatedAt: new Date().toISOString() },
          merge: true
        });
      });
      ALL_PILLAR_TRAITS.forEach(item => {
        operations.push({
          ref: doc(db, 'traits', item.id),
          data: { ...item, updatedAt: new Date().toISOString() },
          merge: true
        });
      });

      DEFAULT_SPECIES_DISADVANTAGES.forEach(item => {
        operations.push({
          ref: doc(db, 'disadvantages', item.id),
          data: { ...item, updatedAt: new Date().toISOString() },
          merge: true
        });
      });

      DEFAULT_SPECIES.forEach(item => {
        operations.push({
          ref: doc(db, 'species', item.id),
          data: {
            ...item,
            parent_species: resolveSpeciesLineageNameSafe(item, activeLineages) || item.parent_species,
            updatedAt: new Date().toISOString()
          },
          merge: true
        });
      });

      await commitChunkedBatches(operations, 450);
      showToast({
        type: 'success',
        title: 'Species Matrix Synced',
        text: `Successfully synced ${operations.length} species matrix records to Firestore Cloud!`
      });
      return true;
    } catch (err) {
      console.error('[DBMContext] syncMasterSpeciesMatrix failed:', err);
      showToast({
        type: 'error',
        title: 'Sync Failed',
        text: err.message || 'Could not sync species matrix to Firestore.'
      });
      return false;
    }
  }, [latestDbDataRef, showToast]);

  // Master Database Backup Export & Restore Import
  // Reads latestDbDataRef.current so DBMSyncContext value stays stable across dbData snapshot updates.
  const handleExportMasterJSON = useCallback(async () => {
    try {
      const currentDbData = latestDbDataRef.current || {};
      const allKeys = Object.keys(categoryConfig).filter(
        k => !categoryConfig[k].isParent && categoryConfig[k].viewType !== 'guide' && categoryConfig[k].viewType !== 'tool' && !categoryConfig[k].isVirtualTool
      );
      const masterCollections = {};

      for (const colKey of allKeys) {
        if (currentDbData[colKey] && currentDbData[colKey].length > 0) {
          masterCollections[colKey] = currentDbData[colKey];
        } else {
          try {
            const snap = await getDocs(collection(db, colKey));
            masterCollections[colKey] = snap.docs.map(d => ({ ...d.data(), id: d.id }));
          } catch (e) {
            masterCollections[colKey] = [];
          }
        }
      }

      const backup = {
        type: 'OmnicortexMasterDatabase',
        version: '2.0',
        exportedAt: new Date().toISOString(),
        collections: masterCollections
      };

      const dataStr = JSON.stringify(backup, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `omnicortex_universe_master_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast({ type: 'success', text: 'Master Database backup exported successfully.' });
    } catch (err) {
      console.error('Master Export error:', err);
      showToast({ type: 'error', text: 'Failed to export Master Database: ' + err.message });
    }
  }, [latestDbDataRef, showToast]);

  const handleImportMasterJSON = useCallback((e) => {
    const file = e?.target?.files?.[0] || e;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const collections = parsed.collections || (parsed.type === 'OmnicortexMasterDatabase' ? parsed : null);
        if (!collections) {
          showToast({ type: 'error', text: "Invalid master database format. Expected 'collections' map." });
          return;
        }
        let totalCount = 0;
        for (const [colKey, items] of Object.entries(collections)) {
          if (Array.isArray(items) && items.length > 0) {
            await importJSON(items, colKey);
            totalCount += items.length;
          }
        }
        showToast({ type: 'success', text: `Successfully imported Master Backup (${totalCount} entries across ${Object.keys(collections).length} collections)!` });
      } catch (err) {
        console.error('Master Import error:', err);
        showToast({ type: 'error', text: 'Invalid Master JSON file format.' });
      }
    };
    reader.readAsText(file);
    if (e?.target) e.target.value = '';
  }, [importJSON, showToast]);

  return {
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
  };
};
