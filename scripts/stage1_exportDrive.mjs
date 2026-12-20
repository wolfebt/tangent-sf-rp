#!/usr/bin/env node
/**
 * @file stage1_exportDrive.mjs
 * @description Phase 2 Stage 1 — Manifest-driven Google Drive readonly exporter
 * and SHA-256 delta cache for the 310 Active Clean-Edition Compendium modules.
 *
 * Strictly uses `gdrive readonly` CLI commands (NEVER mutates Google Drive).
 */

import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '..');

export const COMPENDIUM_ROOT_FOLDER_ID = '1aix5ttJaEf4txu8R_wq-FPEpSI2E4vJ3';
export const DEFAULT_MANIFEST_PATH = path.join(PROJECT_ROOT, 'scripts', 'compendiumManifest.json');
export const DEFAULT_CACHE_DIR = path.join(PROJECT_ROOT, '.cache', 'compendium_raw');
export const LOCK_FILENAME = 'manifest_lock.json';

const WINDOWS_GDRIVE_CMD =
  'C:\\Users\\Tangent\\.gemini\\config\\plugins\\gdrive\\skills\\gdrive\\scripts\\gdrive.cmd';

const GOVERNANCE_LEDGER_NAMES = new Set([
  '00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER',
  '00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER',
  'Tangent SF RP — Complete Google Gemini Rules, Skills & Compendium Compilation (SSOT v6)',
]);

const FOLDER_MIME = 'application/vnd.google-apps.folder';
const GDOC_MIME = 'application/vnd.google-apps.document';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sha256Hex(content) {
  return crypto.createHash('sha256').update(content).digest('hex');
}

export async function runGdriveReadonly(args, { timeoutMs = 45000, retries = 2 } = {}) {
  const safeArgs = ['readonly', ...args];
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const { stdout } = await execFileAsync('gdrive', safeArgs, {
        timeout: timeoutMs,
        maxBuffer: 25 * 1024 * 1024,
        windowsHide: true,
      });
      return stdout;
    } catch (err) {
      lastError = err;
      if (err && err.code === 'ENOENT' && process.platform === 'win32') {
        try {
          const { stdout } = await execFileAsync('cmd.exe', ['/d', '/s', '/c', WINDOWS_GDRIVE_CMD, ...safeArgs], {
            timeout: timeoutMs,
            maxBuffer: 25 * 1024 * 1024,
            windowsHide: true,
          });
          return stdout;
        } catch (cmdErr) {
          lastError = cmdErr;
        }
      }
      if (attempt < retries) {
        await sleep(500 * (attempt + 1));
      }
    }
  }
  throw new Error(`gdrive readonly ${args.join(' ')} failed: ${lastError?.message || lastError}`);
}

export async function listDriveFolderJson(folderId) {
  const raw = await runGdriveReadonly(['ls', folderId, '--max', '0', '--json']);
  const trimmed = String(raw || '').trim();
  if (!trimmed || trimmed === 'null') return [];
  const parsed = JSON.parse(trimmed);
  return Array.isArray(parsed) ? parsed : [];
}

export async function getDriveFileInfoJson(fileId) {
  const raw = await runGdriveReadonly(['info', fileId, '--json']);
  return JSON.parse(String(raw || '{}').trim());
}

export async function exportDriveDocToMd(fileId, outFilePath) {
  await fs.mkdir(path.dirname(outFilePath), { recursive: true });
  await runGdriveReadonly(['export', fileId, outFilePath, '--format', 'md']);
  const text = await fs.readFile(outFilePath, 'utf8');
  return text;
}

/**
 * Classifies a Compendium document's volume, Plane A category/visibility, and Plane B datasets
 * per TANGENT_CODEX_ENGINE_INGESTION_MASTER_PLAN.md Section 2 & 2.1.
 */
export function classifyCompendiumDoc(canonicalPath, name = '') {
  const p = String(canonicalPath || '').replace(/\\/g, '/');
  const lowerPath = p.toLowerCase();
  const baseName = name || p.split('/').pop() || '';
  const lowerName = baseName.toLowerCase();

  // Root-level modules (./)
  if (!p.includes('/')) {
    if (baseName.startsWith('00.02')) {
      return {
        volume: 'root',
        plane_a_category: 'core-formulas',
        plane_a_visibility: 'public',
        plane_b_datasets: ['mechanics'],
      };
    }
    if (baseName.startsWith('00.03')) {
      return {
        volume: 'root',
        plane_a_category: 'aesthetics',
        plane_a_visibility: 'public',
        plane_b_datasets: [],
      };
    }
    return {
      volume: 'root',
      plane_a_category: 'governance-routing',
      plane_a_visibility: 'public',
      plane_b_datasets: [],
    };
  }

  // Volume I: operator/ (100% public)
  if (lowerPath.startsWith('operator/')) {
    if (lowerPath.includes('1.00 introduction') || lowerPath.includes('operator/introduction/')) {
      return {
        volume: 'operator',
        plane_a_category: lowerName.includes('glossary') ? 'glossary' : 'introduction',
        plane_a_visibility: 'public',
        plane_b_datasets: ['mechanics', 'universe'],
      };
    }
    if (lowerPath.includes('1.01 character creation') || lowerPath.includes('operator/character_creation/')) {
      return {
        volume: 'operator',
        plane_a_category: 'character-creation',
        plane_a_visibility: 'public',
        plane_b_datasets: ['mechanics', 'traits'],
      };
    }
    if (lowerPath.includes('1.02 archetypes') || lowerPath.includes('operator/archetypes/')) {
      const datasets = lowerName.includes('signaturefeatures')
        ? ['features', 'archetypes']
        : ['archetypes'];
      return {
        volume: 'operator',
        plane_a_category: 'archetypes',
        plane_a_visibility: 'public',
        plane_b_datasets: datasets,
      };
    }
    if (lowerPath.includes('1.03 species') || lowerPath.includes('operator/species/')) {
      return {
        volume: 'operator',
        plane_a_category: 'species',
        plane_a_visibility: 'public',
        plane_b_datasets: ['species', 'species_lineage'],
      };
    }
    if (lowerPath.includes('1.04 factions') || lowerPath.includes('operator/factions/')) {
      return {
        volume: 'operator',
        plane_a_category: 'factions',
        plane_a_visibility: 'public',
        plane_b_datasets: ['factions', 'societies'],
      };
    }
    if (lowerPath.includes('1.05 origins') || lowerPath.includes('operator/origins/')) {
      return {
        volume: 'operator',
        plane_a_category: 'origins',
        plane_a_visibility: 'public',
        plane_b_datasets: ['origins', 'setting'],
      };
    }
    if (lowerPath.includes('1.06 occupations') || lowerPath.includes('operator/occupations/')) {
      return {
        volume: 'operator',
        plane_a_category: 'occupations',
        plane_a_visibility: 'public',
        plane_b_datasets: ['occupations'],
      };
    }
    if (lowerPath.includes('1.07 skills') || lowerPath.includes('operator/skills/')) {
      return {
        volume: 'operator',
        plane_a_category: 'skills',
        plane_a_visibility: 'public',
        plane_b_datasets: ['skills'],
      };
    }
    if (lowerPath.includes('1.08 features') || lowerPath.includes('operator/features/')) {
      return {
        volume: 'operator',
        plane_a_category: 'features',
        plane_a_visibility: 'public',
        plane_b_datasets: ['features'],
      };
    }
    if (lowerPath.includes('1.09 hindrances') || lowerPath.includes('operator/hindrances/')) {
      return {
        volume: 'operator',
        plane_a_category: 'hindrances',
        plane_a_visibility: 'public',
        plane_b_datasets: ['disadvantages'],
      };
    }
    if (lowerPath.includes('1.10 scaling')) {
      return {
        volume: 'operator',
        plane_a_category: 'scaling',
        plane_a_visibility: 'public',
        plane_b_datasets: ['species_size', 'mechanics'],
      };
    }
    if (lowerPath.includes('2.00 economatrix') || lowerPath.includes('operator/economatrix/')) {
      return {
        volume: 'operator',
        plane_a_category: 'economatrix',
        plane_a_visibility: 'public',
        plane_b_datasets: [
          'augmentations',
          'gear',
          'weaponry',
          'armoring',
          'mecha',
          'architecture',
          'other',
        ],
      };
    }
    if (lowerPath.includes('3.00 combat') || lowerPath.includes('operator/combat/')) {
      return {
        volume: 'operator',
        plane_a_category: 'combat',
        plane_a_visibility: 'public',
        plane_b_datasets: ['mechanics'],
      };
    }
    if (lowerPath.includes('4.00 metaphysics') || lowerPath.includes('operator/metaphysics/')) {
      return {
        volume: 'operator',
        plane_a_category: 'metaphysics',
        plane_a_visibility: 'public',
        plane_b_datasets: ['invocations', 'disciplines'],
      };
    }
    return {
      volume: 'operator',
      plane_a_category: 'operator-misc',
      plane_a_visibility: 'public',
      plane_b_datasets: [],
    };
  }

  // Volume II: architect/ (explicit epistemic split)
  if (lowerName.includes('gm guidelines')) {
    return {
      volume: 'architect',
      plane_a_category: 'architect/gm-guidelines',
      plane_a_visibility: 'architect',
      plane_b_datasets: ['mechanics', 'scene'],
    };
  }
  if (lowerName.includes('02 economy and wealth')) {
    return {
      volume: 'architect',
      plane_a_category: 'economatrix-euft',
      plane_a_visibility: 'split',
      plane_b_datasets: ['mechanics', 'universe'],
    };
  }
  if (lowerName.includes('unifiedfieldtheory')) {
    return {
      volume: 'architect',
      plane_a_category: 'economatrix-euft',
      plane_a_visibility: 'public',
      plane_b_datasets: ['mechanics'],
    };
  }
  if (lowerName.includes('interstellartrade')) {
    return {
      volume: 'architect',
      plane_a_category: 'architect/trade',
      plane_a_visibility: 'architect',
      plane_b_datasets: ['mechanics', 'universe'],
    };
  }
  if (lowerName.includes('cosmicentities')) {
    return {
      volume: 'architect',
      plane_a_category: 'architect/cosmic-entities',
      plane_a_visibility: 'split',
      plane_b_datasets: ['modular_characters', 'universe'],
    };
  }
  if (lowerPath.includes('architect/99. metaphysics') || lowerPath.includes('architect/metaphysics/')) {
    if (lowerName.includes('theresonance') || lowerName === '99. metaphysics') {
      return {
        volume: 'architect',
        plane_a_category: 'metaphysics-forge',
        plane_a_visibility: 'split',
        plane_b_datasets: lowerName.includes('theresonance')
          ? ['philosophy', 'mechanics']
          : ['philosophy', 'gear', 'mechanics'],
      };
    }
    if (lowerName.includes('metatech')) {
      return {
        volume: 'architect',
        plane_a_category: 'metaphysics-forge',
        plane_a_visibility: 'public',
        plane_b_datasets: ['gear', 'meta-tech'],
      };
    }
    return {
      volume: 'architect',
      plane_a_category: 'metaphysics-forge',
      plane_a_visibility: 'public',
      plane_b_datasets: ['mechanics', 'invocations'],
    };
  }
  if (lowerPath.includes('architect/99. modular character matrix') || lowerPath.includes('architect/characters/')) {
    return {
      volume: 'architect',
      plane_a_category: 'architect/mcm',
      plane_a_visibility: 'architect',
      plane_b_datasets: ['modular_characters', 'special_abilities'],
    };
  }
  if (lowerPath.includes('architect/99. modular companion matrix') || lowerPath.includes('architect/companions/')) {
    return {
      volume: 'architect',
      plane_a_category: 'companions',
      plane_a_visibility: 'public',
      plane_b_datasets: ['companions'],
    };
  }
  if (lowerName.includes('99. modular faction matrix')) {
    return {
      volume: 'architect',
      plane_a_category: 'architect/factions',
      plane_a_visibility: 'split',
      plane_b_datasets: ['factions', 'societies'],
    };
  }
  if (lowerPath.includes('architect/99. modular planetary matrix') || lowerPath.includes('architect/planetary/')) {
    let vis = 'public';
    if (lowerName.includes('hazardsandencounters')) vis = 'architect';
    else if (lowerName.includes('modular planetary matrix')) vis = 'split';
    return {
      volume: 'architect',
      plane_a_category: 'planetary-atlas',
      plane_a_visibility: vis,
      plane_b_datasets: ['planetary_design', 'world', 'setting'],
    };
  }
  if (lowerPath.includes('architect/99. modular species matrix') || lowerPath.includes('architect/species/')) {
    let vis = 'public';
    let datasets = ['species_type', 'species_movement', 'trait', 'species'];
    if (lowerName.includes('dragonscodex')) {
      vis = 'architect';
      datasets = ['modular_characters', 'species'];
    } else if (lowerName.includes('modular species matrix')) {
      vis = 'split';
    } else if (lowerName.includes('chassisandmovement')) {
      datasets = ['species_type', 'species_movement'];
    } else if (lowerName.includes('traitsanddisadvantages')) {
      datasets = ['trait'];
    }
    return {
      volume: 'architect',
      plane_a_category: 'species-forge',
      plane_a_visibility: vis,
      plane_b_datasets: datasets,
    };
  }
  if (lowerPath.includes('architect/99. technology') || lowerPath.includes('architect/technology/')) {
    let datasets = ['mechanics'];
    if (lowerPath.includes('/weaponry/')) datasets = ['weaponry'];
    else if (lowerPath.includes('/armor/')) datasets = ['armoring'];
    else if (lowerPath.includes('/augmentations/')) datasets = ['augmentations'];
    else if (lowerPath.includes('/mecha/')) datasets = ['mecha'];
    else if (lowerPath.includes('/architecture/')) datasets = ['architecture'];
    else if (lowerPath.includes('/equipment/')) datasets = ['gear'];
    else if (lowerName.includes('99. technology')) {
      datasets = ['augmentations', 'gear', 'weaponry', 'armoring', 'mecha', 'architecture', 'mechanics'];
    }
    return {
      volume: 'architect',
      plane_a_category: 'technology-forge',
      plane_a_visibility: 'public',
      plane_b_datasets: datasets,
    };
  }
  if (lowerPath.includes('architect/schemas/')) {
    return {
      volume: 'architect',
      plane_a_category: 'schemas',
      plane_a_visibility: 'public',
      plane_b_datasets: [],
    };
  }

  return {
    volume: 'architect',
    plane_a_category: 'architect/misc',
    plane_a_visibility: 'architect',
    plane_b_datasets: [],
  };
}

/**
 * Recursively walks TANGENT_RP_CONSOLIDATED_COMPENDIUM returning all active native Google Docs
 * (excluding governance ledgers 00.98 and 00.99).
 */
export async function walkCompendiumDriveTree(rootFolderId = COMPENDIUM_ROOT_FOLDER_ID) {
  const docs = [];
  const foldersWalked = [];

  async function walkFolder(folderId, prefix = '') {
    foldersWalked.push(prefix || '.');
    const items = await listDriveFolderJson(folderId);
    const subfolders = [];

    for (const item of items) {
      if (item.mimeType === FOLDER_MIME) {
        subfolders.push(item);
        continue;
      }
      if (GOVERNANCE_LEDGER_NAMES.has(item.name)) {
        continue;
      }
      if (item.mimeType !== GDOC_MIME) {
        continue;
      }
      const canonicalPath = prefix ? `${prefix}/${item.name}` : item.name;
      const meta = classifyCompendiumDoc(canonicalPath, item.name);
      docs.push({
        gdoc_id: item.id,
        name: item.name,
        canonical_path: canonicalPath,
        modifiedTime: item.modifiedTime || '',
        sizeBytes: Number(item.size || 0),
        ...meta,
      });
    }

    // Recurse into child folders in deterministic sorted order with bounded parallelism (4)
    subfolders.sort((a, b) => a.name.localeCompare(b.name));
    const batchSize = 4;
    for (let i = 0; i < subfolders.length; i += batchSize) {
      const slice = subfolders.slice(i, i + batchSize);
      await Promise.all(
        slice.map((sf) => walkFolder(sf.id, prefix ? `${prefix}/${sf.name}` : sf.name))
      );
    }
  }

  await walkFolder(rootFolderId, '');
  docs.sort((a, b) => a.canonical_path.localeCompare(b.canonical_path));
  return { docs, foldersWalkedCount: foldersWalked.length };
}

/**
 * Extracts canonical Queue ID (`Q-001`..`Q-308` or `00.03`) from exported Markdown headers
 * (with fallback to 00.00 MASTER CODEX INDEX link map if needed).
 */
export function extractQueueIdFromMarkdown(mdText = '', docName = '', gdocId = '', indexQueueMap = {}) {
  if (String(docName || '').startsWith('00.03')) {
    return '00.03';
  }

  const unescaped = String(mdText || '')
    .replace(/\\([\-_.[\]()*#+=!~>])/g, '$1')
    .replace(/\\&(?:apos|#39);/g, "'")
    .replace(/\\&quot;/g, '"')
    .replace(/\\&amp;/g, '&')
    .replace(/\\&/g, '&')
    .replace(/[`*]/g, '');

  const lines = unescaped.split(/\r?\n/).slice(0, 20);
  for (const line of lines) {
    if (
      /^\s*[\*\-]?\s*(?:Parent|Upstream|Sibling|Authoritative|Cross-|Governing|Ancestral|Consolidated Codex|Polity, Guild)/i.test(
        line
      )
    ) {
      continue;
    }
    const match =
      line.match(
        /(?:Compendium Queue ID|Consolidation Queue ID|Queue ID|Queue Item|Queue Roster ID|Compendium Classification|Document Classification|Queue Track|Module Queue|Roster Classification)[^:\n]*:\s*(?:Queue Item\s*)?(Q-\d{3})\b/i
      ) ||
      line.match(
        /\((Q-\d{3})\s*(?:—|-|\|)\s*\[(?:CORE|CLEAN|CHAPTER|SPECIES|FACTION|BACKGROUND|ECONOMATRIX|COMBAT|METAPHYSICS|ARCHITECT|TECHNOLOGY|COMPANION)/i
      );
    if (match && match[1]) {
      return match[1].toUpperCase();
    }
  }

  if (indexQueueMap && gdocId && indexQueueMap[gdocId]) {
    return indexQueueMap[gdocId];
  }

  return '';
}

/**
 * Parses `Q-###` hints from 00.00 MASTER CODEX INDEX for cross-verification.
 */
export function parseIndexQueueHints(indexMdText = '') {
  const clean = String(indexMdText || '').replace(/\\([\-_.[\]()*#+=!~>])/g, '$1');
  const byDocId = {};
  const re = /\[([^\]]+)\]\(https:\/\/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)\/edit[^)]*\)\s*\((Q-\d{3})\b/g;
  let match;
  while ((match = re.exec(clean)) !== null) {
    byDocId[match[2]] = match[3].toUpperCase();
  }
  return byDocId;
}

export function sanitizeCacheRelPath(canonicalPath) {
  const parts = String(canonicalPath || 'doc').split('/').filter(Boolean);
  const safeParts = parts.map((seg) => seg.replace(/[<>:"|?*]/g, '_').trim());
  const fileName = safeParts.pop() || 'doc';
  return path.join(...safeParts, `${fileName}.md`);
}

function queueSortKey(q) {
  if (q === '00.03') return 1.5;
  const m = /^Q-(\d{3})$/.exec(String(q || ''));
  return m ? Number(m[1]) : 9999;
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }

  const runners = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(runners);
  return results;
}

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/**
 * Main Stage 1 entrypoint.
 * Exports changed Google Docs using SHA-256 + modifiedTime delta cache and writes compendiumManifest.json.
 */
export async function exportChangedCompendiumDocs({
  manifestPath = DEFAULT_MANIFEST_PATH,
  cacheDir = DEFAULT_CACHE_DIR,
  onlyQueueId = null,
  force = false,
  skipDriveCheck = false,
  refreshManifest = false,
  concurrency = 6,
  quiet = false,
} = {}) {
  await fs.mkdir(cacheDir, { recursive: true });
  const lockPath = path.join(cacheDir, LOCK_FILENAME);
  let lockMap = {};
  if (await fileExists(lockPath)) {
    try {
      lockMap = JSON.parse(await fs.readFile(lockPath, 'utf8'));
    } catch {
      lockMap = {};
    }
  }

  let existingManifest = null;
  if (await fileExists(manifestPath)) {
    try {
      existingManifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
    } catch {
      existingManifest = null;
    }
  }

  let targetDocs = [];

  if (skipDriveCheck) {
    if (!existingManifest || !Array.isArray(existingManifest.docs) || existingManifest.docs.length === 0) {
      throw new Error(`--from-cache requested but manifest is missing/empty at ${manifestPath}`);
    }
    targetDocs = existingManifest.docs;
  } else if (onlyQueueId && existingManifest?.docs?.length) {
    const normalizedOnly = onlyQueueId.toUpperCase();
    const matchDoc = existingManifest.docs.find((d) => String(d.queue_id).toUpperCase() === normalizedOnly);
    if (!matchDoc) {
      throw new Error(`Queue ID "${onlyQueueId}" not found in ${manifestPath}`);
    }
    const info = await getDriveFileInfoJson(matchDoc.gdoc_id);
    targetDocs = [{ ...matchDoc, modifiedTime: info.modifiedTime || matchDoc.modifiedTime }];
  } else if (!existingManifest || refreshManifest || force) {
    if (!quiet) console.log('      Walking live Drive tree (TANGENT_RP_CONSOLIDATED_COMPENDIUM)...');
    const tree = await walkCompendiumDriveTree(COMPENDIUM_ROOT_FOLDER_ID);
    const prevById = new Map((existingManifest?.docs || []).map((d) => [d.gdoc_id, d]));
    targetDocs = tree.docs.map((d) => ({
      ...(prevById.get(d.gdoc_id) || {}),
      ...d,
    }));
  } else {
    // Fast delta check against existing manifest using Drive tree timestamps
    const tree = await walkCompendiumDriveTree(COMPENDIUM_ROOT_FOLDER_ID);
    const prevById = new Map(existingManifest.docs.map((d) => [d.gdoc_id, d]));
    targetDocs = tree.docs.map((d) => ({
      ...(prevById.get(d.gdoc_id) || {}),
      ...d,
    }));
  }

  // Filter single doc if --only passed alongside skipDriveCheck/refreshManifest
  const scopedDocs = onlyQueueId
    ? targetDocs.filter((d) => String(d.queue_id || '').toUpperCase() === onlyQueueId.toUpperCase())
    : targetDocs;

  let updatedCount = 0;
  let cacheHits = 0;
  const files = [];

  if (skipDriveCheck) {
    let indexHints = {};
    if (refreshManifest) {
      const indexDoc = scopedDocs.find((d) => d.name === '00.00 MASTER CODEX INDEX');
      if (indexDoc) {
        const indexPath = path.join(cacheDir, indexDoc.cache_rel_path || sanitizeCacheRelPath(indexDoc.canonical_path));
        if (await fileExists(indexPath)) {
          indexHints = parseIndexQueueHints(await fs.readFile(indexPath, 'utf8'));
        }
      }
    }
    for (const doc of scopedDocs) {
      const rel = doc.cache_rel_path || sanitizeCacheRelPath(doc.canonical_path);
      const localPath = path.join(cacheDir, rel);
      if (!(await fileExists(localPath))) {
        throw new Error(`Cached file missing for ${doc.canonical_path}: ${localPath}`);
      }
      const mdText = await fs.readFile(localPath, 'utf8');
      cacheHits++;
      const extractedQueue = refreshManifest
        ? extractQueueIdFromMarkdown(mdText, doc.name, doc.gdoc_id, indexHints)
        : '';
      const meta = refreshManifest ? classifyCompendiumDoc(doc.canonical_path, doc.name) : {};
      files.push({
        ...doc,
        ...meta,
        queue_id: extractedQueue || doc.queue_id || '',
        cache_rel_path: rel,
        localPath,
        sha256: sha256Hex(mdText),
      });
    }
    if (refreshManifest && !onlyQueueId) {
      const manifestDocs = files
        .map((f) => ({
          queue_id: f.queue_id,
          gdoc_id: f.gdoc_id,
          name: f.name,
          canonical_path: f.canonical_path,
          volume: f.volume,
          plane_a_category: f.plane_a_category,
          plane_a_visibility: f.plane_a_visibility,
          plane_b_datasets: f.plane_b_datasets,
          cache_rel_path: f.cache_rel_path.replace(/\\/g, '/'),
          modifiedTime: f.modifiedTime,
        }))
        .sort((a, b) => {
          const ka = queueSortKey(a.queue_id);
          const kb = queueSortKey(b.queue_id);
          if (ka !== kb) return ka - kb;
          return a.canonical_path.localeCompare(b.canonical_path);
        });
      await fs.writeFile(
        manifestPath,
        JSON.stringify(
          {
            ssot_version: '6.310',
            source_folder_id: COMPENDIUM_ROOT_FOLDER_ID,
            generated_at: new Date().toISOString(),
            total_active_docs: manifestDocs.length,
            docs: manifestDocs,
          },
          null,
          2
        ) + '\n',
        'utf8'
      );
    }
  } else {
    const exportedEntries = await runPool(scopedDocs, concurrency, async (doc) => {
      const rel = doc.cache_rel_path || sanitizeCacheRelPath(doc.canonical_path);
      const localPath = path.join(cacheDir, rel);
      const locked = lockMap[doc.gdoc_id];
      const hasFile = await fileExists(localPath);
      const unchanged =
        !force &&
        hasFile &&
        locked &&
        locked.modifiedTime &&
        doc.modifiedTime &&
        locked.modifiedTime === doc.modifiedTime;

      if (unchanged) {
        cacheHits++;
        return {
          ...doc,
          cache_rel_path: rel,
          localPath,
          sha256: locked.sha256 || sha256Hex(await fs.readFile(localPath, 'utf8')),
          wasUpdated: false,
        };
      }

      const mdText = await exportDriveDocToMd(doc.gdoc_id, localPath);
      const hash = sha256Hex(mdText);
      updatedCount++;
      return {
        ...doc,
        cache_rel_path: rel,
        localPath,
        sha256: hash,
        wasUpdated: true,
      };
    });

    // Resolve queue IDs cleanly from cached Markdown + Q-306 hints
    const indexDoc = exportedEntries.find((d) => d.name === '00.00 MASTER CODEX INDEX');
    let indexHints = {};
    if (indexDoc && (await fileExists(indexDoc.localPath))) {
      indexHints = parseIndexQueueHints(await fs.readFile(indexDoc.localPath, 'utf8'));
    }

    for (const entry of exportedEntries) {
      const mdText = await fs.readFile(entry.localPath, 'utf8');
      const extractedQueue = extractQueueIdFromMarkdown(mdText, entry.name, entry.gdoc_id, indexHints);
      const resolvedQueue = extractedQueue || entry.queue_id || '';
      entry.queue_id = resolvedQueue;
      lockMap[entry.gdoc_id] = {
        modifiedTime: entry.modifiedTime,
        sha256: entry.sha256,
        cache_rel_path: entry.cache_rel_path,
        queue_id: resolvedQueue,
        exportedAt: new Date().toISOString(),
      };
      files.push(entry);
    }

    await fs.writeFile(lockPath, JSON.stringify(lockMap, null, 2) + '\n', 'utf8');

    // Update compendiumManifest.json on full run
    if (!onlyQueueId) {
      const manifestDocs = files
        .map((f) => ({
          queue_id: f.queue_id,
          gdoc_id: f.gdoc_id,
          name: f.name,
          canonical_path: f.canonical_path,
          volume: f.volume,
          plane_a_category: f.plane_a_category,
          plane_a_visibility: f.plane_a_visibility,
          plane_b_datasets: f.plane_b_datasets,
          cache_rel_path: f.cache_rel_path.replace(/\\/g, '/'),
          modifiedTime: f.modifiedTime,
        }))
        .sort((a, b) => {
          const ka = queueSortKey(a.queue_id);
          const kb = queueSortKey(b.queue_id);
          if (ka !== kb) return ka - kb;
          return a.canonical_path.localeCompare(b.canonical_path);
        });

      const manifestObj = {
        ssot_version: '6.310',
        source_folder_id: COMPENDIUM_ROOT_FOLDER_ID,
        generated_at: new Date().toISOString(),
        total_active_docs: manifestDocs.length,
        docs: manifestDocs,
      };
      await fs.writeFile(manifestPath, JSON.stringify(manifestObj, null, 2) + '\n', 'utf8');
    }
  }

  return {
    totalDocs: files.length,
    updatedCount,
    cacheHits,
    manifestPath,
    cacheDir,
    files,
  };
}

// Allow standalone CLI execution: node scripts/stage1_exportDrive.mjs [--force] [--refresh-manifest] [--only Q-###]
const isMain = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMain) {
  const args = new Set(process.argv.slice(2));
  const onlyIdx = process.argv.indexOf('--only');
  const onlyQueueId = onlyIdx !== -1 ? process.argv[onlyIdx + 1] : null;
  exportChangedCompendiumDocs({
    onlyQueueId,
    force: args.has('--force'),
    skipDriveCheck: args.has('--from-cache'),
    refreshManifest: args.has('--refresh-manifest'),
  })
    .then((res) => {
      console.log(
        `[Stage 1 Complete] ${res.totalDocs} active docs ready (${res.updatedCount} exported, ${res.cacheHits} cached). Manifest: ${res.manifestPath}`
      );
    })
    .catch((err) => {
      console.error('[Stage 1 Failed]', err);
      process.exit(1);
    });
}
