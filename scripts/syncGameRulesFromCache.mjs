#!/usr/bin/env node
/**
 * @file syncGameRulesFromCache.mjs
 * @description Synchronizes all 309 active SSOT v6.309 Markdown documents from
 * `.cache/compendium_raw/` (driven by `scripts/compendiumManifest.json`) into
 * `docs/game_rules/**`, purges obsolete pre-v6 Markdown files, refreshes vendored
 * schema validators in `docs/game_rules/architect/schemas/`, and optionally
 * publishes `src/data/compendiumSeed.json` into the Firestore `compendium` collection.
 *
 * Usage:
 *   node scripts/syncGameRulesFromCache.mjs
 *   node scripts/syncGameRulesFromCache.mjs --publish-compendium-firestore
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '..');
export const MANIFEST_PATH = path.join(PROJECT_ROOT, 'scripts', 'compendiumManifest.json');
export const CACHE_DIR = path.join(PROJECT_ROOT, '.cache', 'compendium_raw');
export const GAME_RULES_DIR = path.join(PROJECT_ROOT, 'docs', 'game_rules');
export const COMPENDIUM_SEED_PATH = path.join(PROJECT_ROOT, 'src', 'data', 'compendiumSeed.json');
export const SSOT_VERSION = '6.309';

async function listMarkdownFilesRecursive(dir, base = dir) {
  const results = [];
  let entries = [];
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return results;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await listMarkdownFilesRecursive(full, base)));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.md')) {
      results.push(path.relative(base, full).replace(/\\/g, '/'));
    }
  }
  return results;
}

async function pruneEmptyDirs(dir, isRoot = true) {
  let entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      await pruneEmptyDirs(path.join(dir, entry.name), false);
    }
  }
  if (!isRoot) {
    entries = await fs.readdir(dir);
    if (entries.length === 0) {
      await fs.rmdir(dir);
    }
  }
}

export async function syncGameRulesFromCache() {
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  const docs = Array.isArray(manifest.docs) ? manifest.docs : [];
  if (docs.length === 0) {
    throw new Error('scripts/compendiumManifest.json contains 0 docs');
  }

  const targetRelPathsLower = new Set(
    docs.map((doc) => String(doc.cache_rel_path || '').replace(/\\/g, '/').replace(/^\/+/, '').toLowerCase()).filter(Boolean)
  );

  // Purge obsolete pre-v6 Markdown files FIRST (case-insensitive for Windows NTFS)
  const existingMdFiles = await listMarkdownFilesRecursive(GAME_RULES_DIR);
  const removed = [];
  for (const existingRel of existingMdFiles) {
    if (!targetRelPathsLower.has(existingRel.toLowerCase())) {
      await fs.unlink(path.join(GAME_RULES_DIR, existingRel));
      removed.push(existingRel);
    }
  }

  await pruneEmptyDirs(GAME_RULES_DIR, true);

  let written = 0;
  for (const doc of docs) {
    const relPath = String(doc.cache_rel_path || '').replace(/\\/g, '/').replace(/^\/+/, '');
    if (!relPath) {
      throw new Error(`Manifest entry missing cache_rel_path: ${JSON.stringify(doc)}`);
    }
    const srcPath = path.join(CACHE_DIR, relPath);
    const destPath = path.join(GAME_RULES_DIR, relPath);

    const content = await fs.readFile(srcPath, 'utf8');
    await fs.mkdir(path.dirname(destPath), { recursive: true });
    await fs.writeFile(destPath, content, 'utf8');
    written++;
  }

  // Refresh vendored Q-300..Q-305 artifacts inside docs/game_rules/architect/schemas/
  const schemasDir = path.join(GAME_RULES_DIR, 'architect', 'schemas');
  await fs.mkdir(schemasDir, { recursive: true });
  await fs.copyFile(
    path.join(PROJECT_ROOT, 'scripts', 'bastion_validator.py'),
    path.join(schemasDir, 'bastion_validator.py')
  );
  await fs.copyFile(
    path.join(PROJECT_ROOT, 'src', 'schemas', 'bastionSchemasV6.json'),
    path.join(schemasDir, 'schemas.json')
  );

  return {
    written,
    removedCount: removed.length,
    removedFiles: removed,
    schemasRefreshed: ['architect/schemas/bastion_validator.py', 'architect/schemas/schemas.json'],
  };
}

export async function publishCompendiumSeedToFirestore(db, options = {}) {
  const articles = JSON.parse(await fs.readFile(COMPENDIUM_SEED_PATH, 'utf8'));
  if (!Array.isArray(articles) || articles.length === 0) {
    throw new Error('src/data/compendiumSeed.json is empty');
  }

  const isoNow = options.nowIso || new Date().toISOString();
  const colRef = db.collection('compendium');
  const existingSnap = await colRef.get();
  const existingDocs = new Map();
  for (const docSnap of existingSnap.docs || []) {
    existingDocs.set(docSnap.id, docSnap.data());
  }

  const incomingIds = new Set();
  const batchOpLimit = 100;
  const batchByteLimit = 4 * 1024 * 1024; // Keep well under Firestore's 10 MiB WriteBatch payload ceiling
  let batch = db.batch();
  let opsInBatch = 0;
  let bytesInBatch = 0;
  let batchesCommitted = 0;
  let upsertedCount = 0;
  let protectedSkipped = 0;
  let softArchivedCount = 0;

  const commitIfNeeded = async (force = false) => {
    if (opsInBatch === 0) return;
    if (force || opsInBatch >= batchOpLimit || bytesInBatch >= batchByteLimit) {
      await batch.commit();
      batchesCommitted++;
      batch = db.batch();
      opsInBatch = 0;
      bytesInBatch = 0;
    }
  };

  const enqueuePayload = async (docRef, payload) => {
    const payloadBytes = Buffer.byteLength(JSON.stringify(payload), 'utf8');
    if (opsInBatch > 0 && (opsInBatch >= batchOpLimit || bytesInBatch + payloadBytes >= batchByteLimit)) {
      await commitIfNeeded(true);
    }
    batch.set(docRef, payload, { merge: true });
    opsInBatch++;
    bytesInBatch += payloadBytes;
    await commitIfNeeded(false);
  };

  const isUserCustom = (docId, data) => {
    if (!data || typeof data !== 'object') return false;
    if (String(docId).startsWith('entry_')) return true;
    if (data.is_custom === true || data.isCustom === true || data.homebrew === true) return true;
    if (data.createdBy || data.ownerId || data.userId || data.uid || data.authorId) return true;
    if (data._compendium?.source && data._compendium.source !== 'official_compendium') return true;
    return false;
  };

  for (const article of articles) {
    const docId = String(article?.id || '').trim();
    if (!docId) continue;
    incomingIds.add(docId);

    const existing = existingDocs.get(docId);
    if (existing && isUserCustom(docId, existing)) {
      protectedSkipped++;
      continue;
    }

    const payload = {
      ...article,
      id: docId,
      status: 'canonical',
      ssot_version: SSOT_VERSION,
      _compendium: {
        source: 'official_compendium',
        ssot_version: SSOT_VERSION,
        synced_at: isoNow,
      },
    };
    await enqueuePayload(colRef.doc(docId), payload);
    upsertedCount++;
  }

  for (const [existingId, existingData] of existingDocs.entries()) {
    if (incomingIds.has(existingId)) continue;
    if (isUserCustom(existingId, existingData)) {
      protectedSkipped++;
      continue;
    }
    if (existingData?.status === 'deprecated_v5') continue;

    await enqueuePayload(colRef.doc(existingId), {
      status: 'deprecated_v5',
      deprecated_at: isoNow,
      _compendium: {
        ...(existingData?._compendium || {}),
        source: 'official_compendium',
        deprecated_by_version: SSOT_VERSION,
        deprecated_at: isoNow,
      },
    });
    softArchivedCount++;
  }

  await commitIfNeeded(true);

  return {
    incomingCount: incomingIds.size,
    upsertedCount,
    protectedSkipped,
    softArchivedCount,
    batchesCommitted,
  };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const publishFirestore = args.has('--publish-compendium-firestore');

  if (!publishFirestore) {
    console.log('[1/2] Syncing 309 cached SSOT v6.309 docs into docs/game_rules/**...');
    const res = await syncGameRulesFromCache();
    console.log(
      `[COMPLETE] Wrote ${res.written} active .md files, removed ${res.removedCount} obsolete pre-v6 .md files, refreshed 2 schema files.`
    );
    return;
  }

  console.log('[FIRESTORE COMPENDIUM] Publishing src/data/compendiumSeed.json to collection `compendium`...');
  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore } = await import('firebase-admin/firestore');
  if (getApps().length === 0) {
    initializeApp({ projectId: 'tangent-rpg-dbm' });
  }
  const db = getFirestore();
  const res = await publishCompendiumSeedToFirestore(db);
  console.log('[FIRESTORE COMPENDIUM COMPLETE]', JSON.stringify(res));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((err) => {
    console.error('[SYNC GAME RULES FAILED]', err);
    process.exit(1);
  });
}
