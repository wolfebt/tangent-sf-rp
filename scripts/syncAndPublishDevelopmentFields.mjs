#!/usr/bin/env node
/**
 * @file syncAndPublishDevelopmentFields.mjs
 * @description Stages and optionally publishes all 51 non-Plane-B Omnicortex Development Fields
 * (all keys in DEVELOPMENT_FIELDS_REGISTRY except `species_lineage` and `species_size`, which
 * are compiled & published by `compileCompendiumToCodex.mjs`) into SSOT v6.309 Firestore.
 *
 * Usage:
 *   node scripts/syncAndPublishDevelopmentFields.mjs --dry-run
 *   node scripts/syncAndPublishDevelopmentFields.mjs --publish --emulator
 *   node scripts/syncAndPublishDevelopmentFields.mjs --publish --production
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEVELOPMENT_FIELDS_REGISTRY } from '../src/components/DBM/categoryConfig.js';
import { getFallbackSeedForCategory } from '../src/utils/omnicortexPersistence.js';
import { attachDualKeyAliases } from '../src/utils/compendiumAdapter.js';
import { syncPlaneBToFirestore } from './stage4_publishCodex.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const PROJECT_ROOT = path.resolve(__dirname, '..');
export const DEV_STAGING_DIR = path.join(PROJECT_ROOT, 'build', 'codex_staging', 'dev_fields_staging');
export const PLANE_B_DEV_KEYS = new Set(['species_lineage', 'species_size']);

export const DEV_LEGACY_LEAK_RE =
  /\b(Difficulty Class|Build Points|vanta-black|Vanta-Black|docs\.google\.com|Action Points?|Q-\d{3}|Hit Points|\bHP\b)\b|\bDC\s*\d+|\b\d+\s*BP\b/i;

export async function stageDevelopmentFields(stagingDir = DEV_STAGING_DIR) {
  const datasetsDir = path.join(stagingDir, 'plane_b_datasets');
  await fs.mkdir(datasetsDir, { recursive: true });

  const targetFields = DEVELOPMENT_FIELDS_REGISTRY.filter((f) => !PLANE_B_DEV_KEYS.has(f.key));
  const datasets = {};
  const leaks = [];
  const emptyKeys = [];

  for (const field of targetFields) {
    const rawItems = getFallbackSeedForCategory(field.key) || [];
    if (rawItems.length === 0) {
      emptyKeys.push(field.key);
    }

    const normalized = rawItems.map((item) => {
      const record = attachDualKeyAliases(
        {
          ...item,
          category: item.category || field.key,
          visibility: item.visibility || 'public',
        },
        field.key
      );
      const textBlob = [
        record.name,
        record.description,
        record.mechanic,
        record.mechanics,
        record.body,
        record.rules,
        record.effect,
        record.notes,
        record.note,
      ]
        .filter(Boolean)
        .join('\n');
      const leakMatch = textBlob.match(DEV_LEGACY_LEAK_RE);
      if (leakMatch) {
        leaks.push({ key: field.key, id: record.id, match: leakMatch[0] });
      }
      return record;
    });

    datasets[field.key] = normalized;
    await fs.writeFile(
      path.join(datasetsDir, `${field.key}.json`),
      JSON.stringify(normalized, null, 2) + '\n',
      'utf8'
    );
  }

  return {
    stagingDir,
    datasetsCount: Object.keys(datasets).length,
    totalEntities: Object.values(datasets).reduce((sum, arr) => sum + arr.length, 0),
    emptyKeys,
    leaks,
    datasets,
  };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const isPublish = args.has('--publish');
  const isProduction = args.has('--production');
  const isEmulator = args.has('--emulator');

  const staged = await stageDevelopmentFields();
  console.log(
    `[DEV FIELDS] Staged ${staged.datasetsCount} collections (${staged.totalEntities} entities) -> ${staged.stagingDir}`
  );

  if (staged.emptyKeys.length > 0) {
    console.error('[DEV FIELDS ERROR] Empty collections detected:', staged.emptyKeys);
    process.exit(1);
  }
  if (staged.leaks.length > 0) {
    console.error('[DEV FIELDS ERROR] Legacy text leaks detected:', staged.leaks.slice(0, 15));
    process.exit(1);
  }
  console.log('[DEV FIELDS] Pre-flight check passed: 0 empty collections, 0 legacy leaks.');

  if (!isPublish) {
    console.log('[DEV FIELDS DRY-RUN COMPLETE]');
    return;
  }

  if (isEmulator) {
    process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
  }
  const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST;
  if (!emulatorHost && !isProduction) {
    throw new Error('[DEV FIELDS SAFETY GATE] Pass --production or --emulator with --publish.');
  }

  const target = emulatorHost
    ? `firestore_emulator(${emulatorHost})`
    : 'firestore_production(tangent-rpg-dbm)';

  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore } = await import('firebase-admin/firestore');
  if (getApps().length === 0) {
    initializeApp({ projectId: 'tangent-rpg-dbm' });
  }
  const db = getFirestore();

  const receipt = await syncPlaneBToFirestore(staged.stagingDir, db, {
    archiveLegacyV5: true,
    batchSize: 500,
    datasets: staged.datasets,
  });

  const receiptPayload = {
    ssot_version: '6.309',
    published_at: new Date().toISOString(),
    target,
    ...receipt,
  };
  await fs.writeFile(
    path.join(staged.stagingDir, 'dev_fields_receipt_v6_309.json'),
    JSON.stringify(receiptPayload, null, 2) + '\n',
    'utf8'
  );

  console.log(
    `[DEV FIELDS PUBLISHED] (${target}) upserted=${receipt.upsertedCount}/${receipt.entityCount}, batches=${receipt.batchesCommitted}, protectedHomebrewSkipped=${receipt.protectedHomebrewSkipped}, softArchived=${receipt.softArchivedCount}`
  );
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isEntrypoint) {
  main().catch((err) => {
    console.error('[DEV FIELDS HALTED]', err);
    process.exit(1);
  });
}
