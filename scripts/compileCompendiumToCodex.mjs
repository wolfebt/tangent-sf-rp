#!/usr/bin/env node
/**
 * @file compileCompendiumToCodex.mjs
 * @description Phase 2 CLI Orchestrator for the 309-Document SSOT v6.309 Codex Compiler.
 *
 * Usage:
 *   node scripts/compileCompendiumToCodex.mjs --dry-run --from-cache
 *   node scripts/compileCompendiumToCodex.mjs --dry-run --only Q-104
 *   node scripts/compileCompendiumToCodex.mjs --dry-run --refresh-manifest
 */

import path from 'node:path';
import { exportChangedCompendiumDocs } from './stage1_exportDrive.mjs';
import { parseDocsToPlanes, writeStagedPlanes } from './stage2_parseEntities.mjs';

async function main() {
  const args = new Set(process.argv.slice(2));
  const onlyIdx = process.argv.indexOf('--only');
  const onlyQueueId = onlyIdx !== -1 ? process.argv[onlyIdx + 1] : null;
  const fromCache = args.has('--from-cache');
  const force = args.has('--force');
  const refreshManifest = args.has('--refresh-manifest');
  const isPublish = args.has('--publish');

  console.log('[1/2] Checking Stage 1 Drive delta cache against 309-Doc Manifest (Q-306)...');
  const exported = await exportChangedCompendiumDocs({
    onlyQueueId,
    force,
    skipDriveCheck: fromCache,
    refreshManifest,
  });
  console.log(
    `      Ready: ${exported.totalDocs} active doc(s) (${exported.updatedCount} exported, ${exported.cacheHits} cached).`
  );

  console.log('[2/2] Running Stage 2 Markdown AST & Plane A/B Entity Compiler...');
  const compiled = await parseDocsToPlanes(exported.files);
  const { stagingDir, summary } = await writeStagedPlanes(compiled);

  console.log(
    `      Plane A: ${summary.planeAChunkCount} RuleChunks (${summary.planeAPublicChunks} public, ${summary.planeAArchitectChunks} architect)`
  );
  console.log(`      Staged to: ${stagingDir}`);

  if (!onlyQueueId) {
    console.log('\n=== Phase 2 Canonical Count Scorecard (SSOT v6.309) ===');
    for (const [datasetKey, row] of Object.entries(summary.targetComparison)) {
      const badge = row.match ? 'PASS' : 'MISS';
      console.log(
        `  [${badge}] ${datasetKey.padEnd(18)} ${String(row.actual).padStart(4)} / ${String(row.expected).padStart(4)}`
      );
    }

    if (!summary.allTargetsMatched) {
      const missed = Object.entries(summary.targetComparison)
        .filter(([, r]) => !r.match)
        .map(([k, r]) => `${k} (${r.actual} != ${r.expected})`);
      console.error(`\n[SCORECARD MISMATCH] ${missed.join(', ')}`);
      process.exit(1);
    }
  }

  if (isPublish) {
    console.log(
      '\n[PUBLISH GATE] Stage 3 cross-link hydration (stage3_validateAndLink.mjs) and Stage 4 Firestore batch sync (stage4_publishCodex.mjs) are scheduled for Phases 3–4.'
    );
    return;
  }

  console.log('\n[DRY-RUN COMPLETE] Stage 1–2 compilation verified cleanly.');
}

main().catch((err) => {
  console.error('[COMPILATION HALTED]', err);
  process.exit(1);
});
