#!/usr/bin/env node
/**
 * @file stage4_publishCodex.mjs
 * @description Stage 4: Plane A v6 RAG Seed Bundle & Plane B Idempotent Firestore Sync (SSOT v6.309).
 *
 * Deliverables:
 *   1. Generates `public/data/compendium_seed_v6.json` with TF-IDF vocabulary (<= 6000 terms)
 *      and sparse normalized chunk vectors for all 5,675 Plane A RuleChunks.
 *   2. Performs atomic 500-op WriteBatch upserts across OMNICORTEX_DATASETS Firestore collections
 *      with strict Homebrew & Campaign Protection (`_compendium.source !== 'official_compendium'`
 *      or `is_custom === true` are never overwritten or pruned; stale official records are
 *      soft-archived as `status: 'deprecated_v5'`).
 *   3. Emits `build/codex_staging/ingestion_receipt_v6_309.json`.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '..');
export const DEFAULT_SEED_OUTPUT_PATH = path.join(PROJECT_ROOT, 'public', 'data', 'compendium_seed_v6.json');
export const SSOT_VERSION = '6.309';
export const MAX_V6_VOCABULARY_DIM = 6000;
export const FIRESTORE_MAX_BATCH_SIZE = 500;

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'they', 'them', 'when', 'where',
  'which', 'while', 'into', 'onto', 'upon', 'over', 'under', 'about', 'after',
  'before', 'between', 'through', 'during', 'without', 'within', 'their', 'there',
  'these', 'those', 'have', 'has', 'had', 'were', 'was', 'are', 'been', 'being',
  'can', 'could', 'would', 'should', 'will', 'shall', 'may', 'might', 'must',
  'does', 'did', 'not', 'only', 'also', 'than', 'then', 'very', 'some', 'such',
  'each', 'every', 'any', 'all', 'both', 'more', 'most', 'other', 'your', 'you',
  'its', 'per', 'use', 'used', 'using', 'via', 'one', 'two', 'see', 'may'
]);

const DATASET_COLLECTION_MAP = {
  species: 'species',
  features: 'features',
  skills: 'skills',
  disadvantages: 'disadvantages',
  factions: 'factions',
  occupations: 'occupations',
  invocations: 'invocations',
  augmentations: 'augmentations',
  gear: 'gear',
  weaponry: 'weaponry',
  armoring: 'armoring',
  mecha: 'mecha',
  architecture: 'architecture',
  other: 'other',
  origins: 'origins',
  archetypes: 'archetypes',
  traits: 'traits',
  trait: 'trait',
  disciplines: 'disciplines',
  mechanics: 'mechanics',
  species_lineage: 'species_lineage',
  species_type: 'species_type',
  species_size: 'species_size',
  species_movement: 'species_movement',
  companions: 'companions',
  modular_characters: 'modular_characters',
  special_abilities: 'special_abilities',
  'meta-tech': 'gear',
  planetary_design: 'planetary_design',
  world: 'world',
  universe: 'universe',
  setting: 'setting',
  philosophy: 'philosophy',
  scene: 'scene',
  societies: 'societies',
  prerequisite: 'prerequisite',
  modifier: 'modifier',
  technology: 'technology',
  economatrix: 'economatrix',
  rules: 'rules',
  synthesis: 'synthesis',
  augmentation_type: 'augmentation_type',
  body_location: 'body_location',
  area: 'area',
  effect: 'effect',
  range: 'range',
  target: 'target',
  critical_effect: 'critical_effect',
  critical_success_effect: 'critical_success_effect',
  critical_failure_effect: 'critical_failure_effect',
  conditions: 'conditions',
  damage_types: 'damage_types',
  maneuvers: 'maneuvers',
  gear_category: 'gear_category',
  availability: 'availability',
  creator: 'creator',
  design: 'design',
  component: 'component',
  classification: 'classification',
  material: 'material',
  resistance: 'resistance',
  mode: 'mode',
  special: 'special',
  society_agriculture: 'society_agriculture',
  society_architecture: 'society_architecture',
  society_biotechnology: 'society_biotechnology',
  society_commerce: 'society_commerce',
  society_communication: 'society_communication',
  society_computation: 'society_computation',
  society_devices: 'society_devices',
  society_education: 'society_education',
  society_energy: 'society_energy',
  society_manufacturing: 'society_manufacturing',
  society_materials: 'society_materials',
  society_medicine: 'society_medicine',
  society_meta_sciences: 'society_meta_sciences',
  society_science: 'society_science',
  society_society: 'society_society',
  society_synthetic_intelligence: 'society_synthetic_intelligence',
  society_synthetics: 'society_synthetics',
  society_transportation: 'society_transportation',
  society_weaponry: 'society_weaponry',
};

export function resolveTargetCollection(datasetKey) {
  return DATASET_COLLECTION_MAP[datasetKey] || datasetKey;
}

export function tokenizeForRag(text) {
  if (!text) return [];
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9_\-\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && w.length > 2 && !STOPWORDS.has(w) && !/^\d{3,}$/.test(w));
}

function buildWeightedTermCounts(chunk) {
  const counts = new Map();
  let totalWeight = 0;

  const addTokens = (tokens, weight) => {
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      counts.set(t, (counts.get(t) || 0) + weight);
      totalWeight += weight;
    }
  };

  addTokens(tokenizeForRag(chunk.title), 2);
  addTokens(tokenizeForRag(Array.isArray(chunk.tags) ? chunk.tags.join(' ') : ''), 2);
  if (chunk.formula) addTokens(tokenizeForRag(chunk.formula), 2);
  addTokens(tokenizeForRag(chunk.text_hydrated || chunk.text), 1);

  return { counts, totalWeight };
}

/**
 * Compiles `build/codex_staging/plane_a_chunks.json` into a TF-IDF sparse-indexed
 * bundle at `public/data/compendium_seed_v6.json`.
 */
export async function buildCompendiumSeedV6(stagingDir, options = {}) {
  const chunksPath = path.join(stagingDir, 'plane_a_chunks.json');
  const rawChunks = JSON.parse(await fs.readFile(chunksPath, 'utf8'));
  const outputPath = options.seedOutputPath || DEFAULT_SEED_OUTPUT_PATH;
  const maxVocabDim = Math.min(options.maxVocabDim || MAX_V6_VOCABULARY_DIM, MAX_V6_VOCABULARY_DIM);

  const chunkTermMaps = new Array(rawChunks.length);
  const docFreq = new Map();
  const totalTermScore = new Map();

  for (let idx = 0; idx < rawChunks.length; idx++) {
    const { counts, totalWeight } = buildWeightedTermCounts(rawChunks[idx]);
    chunkTermMaps[idx] = { counts, totalWeight };
    for (const [term, tf] of counts.entries()) {
      docFreq.set(term, (docFreq.get(term) || 0) + 1);
      totalTermScore.set(term, (totalTermScore.get(term) || 0) + tf);
    }
  }

  const N = Math.max(1, rawChunks.length);
  const maxDf = Math.floor(N * 0.85);
  const rankedTerms = Array.from(docFreq.entries())
    .map(([term, df]) => {
      const idf = Math.log(1 + N / (1 + df));
      const dfPenalty = df > maxDf ? 0.2 : (df === 1 ? 0.65 : 1.0);
      const score = (totalTermScore.get(term) || 0) * idf * dfPenalty;
      return { term, df, idf, score };
    })
    .sort((a, b) => b.score - a.score || a.term.localeCompare(b.term))
    .slice(0, maxVocabDim);

  const vocabulary = rankedTerms.map((t) => t.term);
  const vocabIndex = new Map(vocabulary.map((term, i) => [term, i]));
  const vocabIdf = new Map(rankedTerms.map((t) => [t.term, t.idf]));

  let publicChunks = 0;
  let architectChunks = 0;
  let mechFormulaChunks = 0;

  const compactChunks = rawChunks.map((chunk, idx) => {
    const visibility = chunk.visibility === 'architect' ? 'architect' : 'public';
    if (visibility === 'architect') architectChunks++;
    else publicChunks++;
    if (typeof chunk.id === 'string' && chunk.id.startsWith('mech-') && chunk.formula) {
      mechFormulaChunks++;
    }

    const { counts, totalWeight } = chunkTermMaps[idx];
    const indices = [];
    const values = [];
    let normSq = 0;

    if (totalWeight > 0) {
      const invLen = 1 / totalWeight;
      for (const [term, tf] of counts.entries()) {
        const termIdx = vocabIndex.get(term);
        if (termIdx === undefined) continue;
        const idf = vocabIdf.get(term) || 1;
        const weight = tf * invLen * idf;
        if (weight > 0) {
          indices.push(termIdx);
          values.push(weight);
          normSq += weight * weight;
        }
      }
    }

    const norm = Math.sqrt(normSq);
    const normalizedValues = norm > 0
      ? values.map((v) => Math.round((v / norm) * 10000) / 10000)
      : [];

    // Sort indices ascending for deterministic output
    const paired = indices.map((termIdx, pos) => [termIdx, normalizedValues[pos]]).sort((a, b) => a[0] - b[0]);
    const sortedIndices = paired.map((p) => p[0]);
    const sortedValues = paired.map((p) => p[1]);

    const compact = {
      id: chunk.id,
      category: chunk.category || 'lore',
      title: chunk.title || chunk.id,
      citation: chunk.citation || '',
      text: chunk.text_hydrated || chunk.text || '',
      tags: Array.isArray(chunk.tags) ? chunk.tags : [],
      visibility,
      status: chunk.status || 'canonical',
      queue_id: chunk.queue_id || null,
      source_gdoc_id: chunk.source_gdoc_id || null,
      sparse: {
        i: sortedIndices,
        v: sortedValues,
        n: norm > 0 ? 1 : 0,
      },
    };
    if (chunk.formula) compact.formula = chunk.formula;
    return compact;
  });

  const bundle = {
    ssot_version: SSOT_VERSION,
    generated_at: new Date().toISOString(),
    totalChunks: compactChunks.length,
    publicChunks,
    architectChunks,
    mechFormulaChunks,
    vocabulary,
    chunks: compactChunks,
  };

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  const serialized = JSON.stringify(bundle);
  await fs.writeFile(outputPath, serialized, 'utf8');

  return {
    outputPath,
    seedFileBytes: Buffer.byteLength(serialized, 'utf8'),
    ruleChunkCount: compactChunks.length,
    publicChunkCount: publicChunks,
    architectChunkCount: architectChunks,
    mechFormulaChunkCount: mechFormulaChunks,
    vocabularySize: vocabulary.length,
    bundle,
  };
}

/**
 * Authoritative official-compendium ownership check.
 * Only documents explicitly tagged `_compendium.source === 'official_compendium'`
 * and NOT marked custom (`is_custom !== true`) may be overwritten or soft-archived.
 */
const LEGACY_PRE_V6_SEED_PREFIXES = [
  'species-',
  'species_lineage-',
  'species_size-',
  'archetype-',
  'faction-',
  'template-',
  'origin-',
  'occupation-',
  'combat-',
  'physical-',
  'mental-',
  'social-',
  'meta-',
  'ability-',
  'feature-',
  'feat-',
  'defensive-',
  'discipline-',
  'general-',
  'karma-',
  'sensory-',
  'special-',
  'disadvantage-',
  'invocation-',
  'philosophy-',
  'world-',
  'mech-',
  'skill-',
  'trait-',
  'advantage-',
  'area-',
  'aug_type-',
  'avail-',
  'class-',
  'commodity_',
  'comp-',
  'condition-',
  'creator-',
  'crisp-',
  'crit-',
  'crit_',
  'damage-',
  'design-',
  'effect-',
  'focused-',
  'gear_cat-',
  'gear_category-',
  'learning-',
  'loc-',
  'maneuver-',
  'mat-',
  'metafocus-',
  'metaphysics-',
  'mod-',
  'mode-',
  'movement-',
  'pace-',
  'prereq-',
  'range-',
  'res-',
  'rule-',
  'soc-',
  'society-',
  'society_',
  'spec-',
  'species_',
  'synthesis-',
  'target-',
  'technology_',
  'time-',
  'transposed-',
];

export function isOfficialCompendiumDoc(existingData) {
  if (!existingData || typeof existingData !== 'object') return false;
  if (existingData.is_custom === true || existingData.isCustom === true || existingData.homebrew === true) {
    return false;
  }
  return existingData._compendium?.source === 'official_compendium';
}

/**
 * Strictly opt-in legacy pre-v6 official seed detector (for `--archive-legacy-v5` cutover).
 * Protects all user/custom entries (`entry_*`, timestamped `*_17...`, uid-stamped, `is_custom`, or explicit non-official source).
 */
export function isLegacyPreV6OfficialDoc(docId, existingData) {
  if (!docId || !existingData || typeof existingData !== 'object') return false;
  const idStr = String(docId).trim();
  if (!idStr || idStr.startsWith('entry_') || /_\d{10,}/.test(idStr)) return false;
  if (
    existingData.is_custom === true ||
    existingData.isCustom === true ||
    existingData.homebrew === true ||
    existingData.createdBy ||
    existingData.ownerId ||
    existingData.userId ||
    existingData.uid ||
    existingData.authorId
  ) {
    return false;
  }
  if (existingData._compendium?.source) {
    return existingData._compendium.source === 'official_compendium';
  }
  return LEGACY_PRE_V6_SEED_PREFIXES.some((prefix) => idStr.startsWith(prefix));
}

export function isProtectedHomebrewDoc(existingData) {
  if (!existingData || typeof existingData !== 'object') return false;
  return !isOfficialCompendiumDoc(existingData);
}

/**
 * Loads all compiled Plane B JSON arrays from `stagingDir/plane_b_datasets`.
 */
export async function loadStagedPlaneBDatasets(stagingDir) {
  const planeBDir = path.join(stagingDir, 'plane_b_datasets');
  let entries = [];
  try {
    entries = await fs.readdir(planeBDir, { withFileTypes: true });
  } catch {
    return {};
  }

  const datasets = {};
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.json')) continue;
    const datasetKey = entry.name.replace(/\.json$/i, '');
    const raw = await fs.readFile(path.join(planeBDir, entry.name), 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      datasets[datasetKey] = parsed;
    }
  }
  return datasets;
}

/**
 * Synchronizes all compiled Plane B datasets into Firestore using atomic 500-op batches.
 * Preserves 100% of player/Architect homebrew records and soft-archives stale official docs.
 */
export async function syncPlaneBToFirestore(stagingDir, db, options = {}) {
  const datasets = options.datasets || await loadStagedPlaneBDatasets(stagingDir);
  const batchLimit = Math.min(Math.max(1, options.batchSize || FIRESTORE_MAX_BATCH_SIZE), FIRESTORE_MAX_BATCH_SIZE);
  const isoNow = options.nowIso || new Date().toISOString();

  let currentBatch = db.batch();
  let opsInBatch = 0;
  let batchesCommitted = 0;

  const commitBatch = async () => {
    if (opsInBatch === 0) return;
    await currentBatch.commit();
    batchesCommitted++;
    currentBatch = db.batch();
    opsInBatch = 0;
  };

  const enqueueSet = async (docRef, data) => {
    currentBatch.set(docRef, data, { merge: true });
    opsInBatch++;
    if (opsInBatch >= batchLimit) {
      await commitBatch();
    }
  };

  let entityCount = 0;
  let upsertedCount = 0;
  let protectedHomebrewSkipped = 0;
  let softArchivedCount = 0;
  const collections = {};

  for (const [datasetKey, items] of Object.entries(datasets)) {
    const collectionName = resolveTargetCollection(datasetKey);
    const colRef = db.collection(collectionName);
    const existingSnap = await colRef.get();
    const existingDocs = new Map();

    const docsArray = Array.isArray(existingSnap?.docs) ? existingSnap.docs : [];
    for (const snapDoc of docsArray) {
      const data = typeof snapDoc.data === 'function' ? snapDoc.data() : snapDoc.data;
      existingDocs.set(snapDoc.id, data);
    }

    const incomingIds = new Set();
    let colUpserted = 0;
    let colProtectedSkipped = 0;
    let colSoftArchived = 0;

    for (const rawItem of items) {
      const docId = String(rawItem?.id || '').trim();
      if (!docId) continue;
      incomingIds.add(docId);
      entityCount++;

      const existingData = existingDocs.get(docId);
      const canUpgradeLegacy = options.archiveLegacyV5 === true && isLegacyPreV6OfficialDoc(docId, existingData);
      if (existingData && isProtectedHomebrewDoc(existingData) && !canUpgradeLegacy) {
        protectedHomebrewSkipped++;
        colProtectedSkipped++;
        continue;
      }

      const payload = {
        ...rawItem,
        id: docId,
        status: rawItem.status || 'canonical',
        _compendium: {
          ...(rawItem._compendium || {}),
          source: 'official_compendium',
          ssot_version: SSOT_VERSION,
          dataset_key: datasetKey,
          synced_at: isoNow,
        },
      };

      await enqueueSet(colRef.doc(docId), payload);
      upsertedCount++;
      colUpserted++;
    }

    if (!options.skipDeprecationArchive) {
      for (const [existingId, existingData] of existingDocs.entries()) {
        if (incomingIds.has(existingId)) continue;
        const canArchiveLegacy = options.archiveLegacyV5 === true && isLegacyPreV6OfficialDoc(existingId, existingData);
        if (!isOfficialCompendiumDoc(existingData) && !canArchiveLegacy) {
          protectedHomebrewSkipped++;
          colProtectedSkipped++;
          continue;
        }
        if (existingData?.status === 'deprecated_v5') {
          continue;
        }

        await enqueueSet(colRef.doc(existingId), {
          status: 'deprecated_v5',
          deprecated_at: isoNow,
          _compendium: {
            ...(existingData._compendium || {}),
            source: 'official_compendium',
            deprecated_by_version: SSOT_VERSION,
            deprecated_at: isoNow,
          },
        });
        softArchivedCount++;
        colSoftArchived++;
      }
    }

    collections[collectionName] = {
      datasetKey,
      incomingCount: incomingIds.size,
      upsertedCount: colUpserted,
      protectedHomebrewSkipped: colProtectedSkipped,
      softArchivedCount: colSoftArchived,
    };
  }

  await commitBatch();

  return {
    entityCount,
    upsertedCount,
    batchesCommitted,
    protectedHomebrewSkipped,
    softArchivedCount,
    collections,
  };
}

/**
 * Full Stage 4 orchestrator: writes `public/data/compendium_seed_v6.json`,
 * optionally syncs Plane B to Firestore (Emulator or explicit --production),
 * and writes `build/codex_staging/ingestion_receipt_v6_309.json`.
 */
export async function publishSeedAndFirestore(stagingDir, options = {}) {
  const seedResult = options.skipSeed
    ? {
        outputPath: options.seedOutputPath || DEFAULT_SEED_OUTPUT_PATH,
        seedFileBytes: 0,
        ruleChunkCount: 0,
        publicChunkCount: 0,
        architectChunkCount: 0,
        mechFormulaChunkCount: 0,
        vocabularySize: 0,
      }
    : await buildCompendiumSeedV6(stagingDir, options);

  const allDatasets = await loadStagedPlaneBDatasets(stagingDir);
  let datasets = allDatasets;
  if (Array.isArray(options.datasetKeys) && options.datasetKeys.length > 0) {
    const filtered = {};
    for (const key of options.datasetKeys) {
      if (!Object.prototype.hasOwnProperty.call(allDatasets, key)) {
        throw new Error(`[STAGE 4 ERROR] Requested dataset '${key}' not found in staged datasets (${Object.keys(allDatasets).join(', ')})`);
      }
      filtered[key] = allDatasets[key];
    }
    datasets = filtered;
  }
  const stagedEntityCount = Object.values(datasets).reduce((acc, arr) => acc + arr.length, 0);

  let firestoreResult = {
    entityCount: stagedEntityCount,
    upsertedCount: 0,
    batchesCommitted: 0,
    protectedHomebrewSkipped: 0,
    softArchivedCount: 0,
    collections: Object.fromEntries(
      Object.entries(datasets).map(([k, v]) => [resolveTargetCollection(k), { datasetKey: k, incomingCount: v.length, upsertedCount: 0, protectedHomebrewSkipped: 0, softArchivedCount: 0 }])
    ),
  };

  let target = 'seed_only';

  if (!options.seedOnly && !options.dryRunPublish) {
    let db = options.db || null;
    if (!db) {
      if (options.emulator) {
        process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
      }

      const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST;
      if (!emulatorHost && !options.allowProduction) {
        throw new Error(
          '[STAGE 4 SAFETY GATE] Refusing to write to production Firestore without --production or FIRESTORE_EMULATOR_HOST / --emulator.'
        );
      }

      target = emulatorHost ? `firestore_emulator(${emulatorHost})` : 'firestore_production(tangent-rpg-dbm)';

      const { initializeApp, getApps } = await import('firebase-admin/app');
      const { getFirestore } = await import('firebase-admin/firestore');
      if (getApps().length === 0) {
        initializeApp({ projectId: options.projectId || 'tangent-rpg-dbm' });
      }
      db = getFirestore();
    } else {
      target = options.targetLabel || 'firestore_test_double';
    }

    firestoreResult = await syncPlaneBToFirestore(stagingDir, db, { ...options, datasets });
  } else if (options.dryRunPublish) {
    target = 'dry_run_publish';
  }

  const receipt = {
    ssot_version: SSOT_VERSION,
    published_at: new Date().toISOString(),
    target,
    ...(Array.isArray(options.datasetKeys) && options.datasetKeys.length > 0
      ? { filteredDatasets: options.datasetKeys }
      : {}),
    seedOutputPath: path.relative(PROJECT_ROOT, seedResult.outputPath).replace(/\\/g, '/'),
    seedFileBytes: seedResult.seedFileBytes,
    ruleChunkCount: seedResult.ruleChunkCount,
    publicChunkCount: seedResult.publicChunkCount,
    architectChunkCount: seedResult.architectChunkCount,
    mechFormulaChunkCount: seedResult.mechFormulaChunkCount,
    vocabularySize: seedResult.vocabularySize,
    ...firestoreResult,
  };

  const receiptPath = path.join(stagingDir, 'ingestion_receipt_v6_309.json');
  await fs.writeFile(receiptPath, JSON.stringify(receipt, null, 2), 'utf8');

  return receipt;
}
