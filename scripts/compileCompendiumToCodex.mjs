#!/usr/bin/env node
/**
 * @file compileCompendiumToCodex.mjs
 * @description Phases 2–3 CLI Orchestrator for the 309-Document SSOT v6.309 Codex Compiler.
 *
 * Usage:
 *   node scripts/compileCompendiumToCodex.mjs --dry-run --from-cache
 *   node scripts/compileCompendiumToCodex.mjs --dry-run --only Q-104
 *   node scripts/compileCompendiumToCodex.mjs --dry-run --refresh-manifest
 */

import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { exportChangedCompendiumDocs, PROJECT_ROOT } from './stage1_exportDrive.mjs';
import { parseDocsToPlanes, writeStagedPlanes } from './stage2_parseEntities.mjs';
import { resolveLinksAndAliases } from './stage3_validateAndLink.mjs';

function runBastionStrictAudit(stagingDir) {
  const validatorPath = path.join(PROJECT_ROOT, 'scripts', 'bastion_validator.py');
  const pythonCandidates = process.platform === 'win32' ? ['python', 'python3'] : ['python3', 'python'];
  let lastErr = null;
  for (const pyCmd of pythonCandidates) {
    try {
      execFileSync(pyCmd, [validatorPath, '--strict', stagingDir], {
        stdio: 'inherit',
        windowsHide: true,
      });
      return;
    } catch (err) {
      lastErr = err;
      if (err && err.code === 'ENOENT') {
        continue;
      }
      throw err;
    }
  }
  throw lastErr || new Error('Python executable not found for bastion_validator.py');
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const onlyIdx = process.argv.indexOf('--only');
  const onlyQueueId = onlyIdx !== -1 ? process.argv[onlyIdx + 1] : null;
  const fromCache = args.has('--from-cache');
  const force = args.has('--force');
  const refreshManifest = args.has('--refresh-manifest');
  const skipValidator = args.has('--skip-validator');
  const isPublish = args.has('--publish');

  console.log('[1/3] Checking Stage 1 Drive delta cache against 309-Doc Manifest (Q-306)...');
  const exported = await exportChangedCompendiumDocs({
    onlyQueueId,
    force,
    skipDriveCheck: fromCache,
    refreshManifest,
  });
  console.log(
    `      Ready: ${exported.totalDocs} active doc(s) (${exported.updatedCount} exported, ${exported.cacheHits} cached).`
  );

  console.log('[2/3] Running Stage 2 Markdown AST & Plane A/B Entity Compiler...');
  const compiled = await parseDocsToPlanes(exported.files);
  const { stagingDir, summary } = await writeStagedPlanes(compiled);

  console.log(
    `      Plane A: ${summary.planeAChunkCount} RuleChunks (${summary.planeAPublicChunks} public, ${summary.planeAArchitectChunks} architect)`
  );

  if (!onlyQueueId) {
    console.log('\n=== Canonical Count Scorecard (SSOT v6.309) ===');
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

  console.log('\n[3/3] Running Stage 3 Cross-Link Hydration, Prose Hygiene & Q-305 Strict Audit...');
  const stage3 = await resolveLinksAndAliases(compiled, stagingDir);
  const rep = stage3.report;
  console.log(
    `      Links Scanned: ${rep.totalLinksScanned} | Active Doc ID: ${rep.resolvedByGdocId} | Label Fallback: ${rep.resolvedByLabelFallback} | Governance: ${rep.governanceLedgerLinks} | External Archive: ${rep.externalArchiveLinks} | Broken Active: ${rep.brokenActiveLinksCount}`
  );
  console.log(
    `      Duplicate IDs: ${rep.duplicateIdsCount} | Entity Refs Resolved: ${rep.resolvedEntityRefsCount} | Prose Normalizations: ${rep.proseNormalizationsApplied}`
  );

  if (rep.brokenActiveLinksCount > 0 || rep.duplicateIdsCount > 0) {
    console.error('[STAGE 3 AUDIT FAILED]', {
      brokenActiveLinks: rep.brokenActiveLinks.slice(0, 10),
      duplicateIds: rep.duplicateIds.slice(0, 10),
    });
    process.exit(1);
  }

  if (!skipValidator) {
    runBastionStrictAudit(stagingDir);
  }

  if (isPublish) {
    console.log(
      '\n[PUBLISH GATE] Stage 4 seed bundle & Firestore batch sync (stage4_publishCodex.mjs) are scheduled for Phases 4–5.'
    );
    return;
  }

  console.log(`\n[DRY-RUN COMPLETE] Stage 1–3 compilation & Q-305 strict audit passed cleanly. Output: ${stagingDir}`);
}

main().catch((err) => {
  console.error('[COMPILATION HALTED]', err);
  process.exit(1);
});
