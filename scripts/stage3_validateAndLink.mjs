#!/usr/bin/env node
/**
 * @file stage3_validateAndLink.mjs
 * @description Phase 3 Stage 3 — Global Cross-Link Dictionary, Internal Codex Hyperlink
 * Hydration, Entity Reference Resolution, and Compile-Time SSOT v6.309 Prose Hygiene.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { DEFAULT_MANIFEST_PATH, PROJECT_ROOT } from './stage1_exportDrive.mjs';
import { DEFAULT_STAGING_DIR, stripInlineMarkdown } from './stage2_parseEntities.mjs';

const GOVERNANCE_LEDGERS = Object.freeze({
  '1iXufY2brYR875SGVLdcHqWUijtiTAkiFnLHJTC1TbBk': {
    queue_id: '00.98',
    name: '00.98 MASTER ERRATA & SYNCHRONIZATION LEDGER',
    route: '/compendium/00.98',
  },
  '15deu1Goxz2ByASwLlsUnj1l-05IBzkQ37kLSozb-yGM': {
    queue_id: '00.99',
    name: '00.99 MASTER CONSOLIDATION QUEUE & AUDIT TRACKER',
    route: '/compendium/00.99',
  },
});

const DATASET_ENTITY_BY_DOC_LINK_ENABLED = new Set([
  'species',
  'species_lineage',
  'factions',
  'origins',
  'occupations',
]);

const GDOC_MD_LINK_RE = /\[([^\]]+)\]\((https:\/\/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)[^)]*)\)/g;
const GDRIVE_FILE_LINK_RE = /\[([^\]]+)\]\((https:\/\/drive\.google\.com\/(?:file\/d|drive\/folders)\/([a-zA-Z0-9_-]+)[^)]*)\)/g;

export function normalizeLookupKey(raw = '') {
  return stripInlineMarkdown(String(raw || ''))
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function addLookupKey(map, rawKey, value) {
  const norm = normalizeLookupKey(rawKey);
  if (norm && !map.has(norm)) {
    map.set(norm, value);
  }
  const noPrefix = normalizeLookupKey(String(rawKey || '').replace(/^\d+\.\d+\.(?:Major\.|Impyrium\.|AeldProvidence\.|Humans\.)?/i, ''));
  if (noPrefix && !map.has(noPrefix)) {
    map.set(noPrefix, value);
  }
  const noLeadingThe = noPrefix.replace(/^the\s+/, '').trim();
  if (noLeadingThe && !map.has(noLeadingThe)) {
    map.set(noLeadingThe, value);
  }
}

/**
 * Builds the global bidirectional Cross-Link Dictionary across all 309 manifest docs and Plane B entities.
 */
export function buildCrossLinkIndex(manifestDocs = [], planeBDatasets = {}) {
  const byGdocId = {};
  const byDocName = new Map();
  const byEntityName = new Map();
  const duplicateIds = [];

  // Map primary doc -> 1-to-1 Plane B entity where applicable
  const docToEntity = new Map();
  for (const datasetKey of DATASET_ENTITY_BY_DOC_LINK_ENABLED) {
    const records = planeBDatasets[datasetKey] || [];
    for (const rec of records) {
      if (rec?.source_gdoc_id && !docToEntity.has(rec.source_gdoc_id)) {
        docToEntity.set(rec.source_gdoc_id, {
          dataset: datasetKey,
          id: rec.id,
          name: rec.name,
        });
      }
    }
  }

  for (const doc of manifestDocs) {
    const entityLink = docToEntity.get(doc.gdoc_id);
    const codexRoute = entityLink
      ? `/codex/${entityLink.dataset}/${entityLink.id}`
      : `/compendium/${String(doc.queue_id || doc.name).toLowerCase()}`;

    const entry = {
      gdoc_id: doc.gdoc_id,
      queue_id: doc.queue_id,
      name: doc.name,
      canonical_path: doc.canonical_path,
      volume: doc.volume,
      visibility: doc.plane_a_visibility,
      codex_route: codexRoute,
      target_dataset: entityLink?.dataset || null,
      target_id: entityLink?.id || null,
      source_gdoc_url: `https://docs.google.com/document/d/${doc.gdoc_id}/edit`,
    };

    byGdocId[doc.gdoc_id] = entry;
    addLookupKey(byDocName, doc.name, entry);
    addLookupKey(byDocName, path.basename(String(doc.canonical_path || '')), entry);
  }

  for (const [datasetKey, records] of Object.entries(planeBDatasets)) {
    if (!Array.isArray(records)) continue;
    const seenIds = new Set();
    for (const rec of records) {
      if (!rec || !rec.id) continue;
      if (seenIds.has(rec.id)) {
        duplicateIds.push(`${datasetKey}:${rec.id}`);
        continue;
      }
      seenIds.add(rec.id);

      const entityRef = {
        label: rec.name,
        dataset: datasetKey,
        id: rec.id,
        codex_route: `/codex/${datasetKey}/${rec.id}`,
        queue_id: rec.queue_id || '',
        source_gdoc_id: rec.source_gdoc_id || '',
      };

      addLookupKey(byEntityName, rec.name, entityRef);
      if (rec.designation && rec.designation !== rec.name) {
        addLookupKey(byEntityName, rec.designation, entityRef);
      }
      if (rec.raw_heading) {
        addLookupKey(byEntityName, rec.raw_heading, entityRef);
      }
    }
  }

  // Helpful canonical faction/species shorthands often used as link labels
  const shorthandAliases = [
    ['Syndicate', '1.04.Syndicate'],
    ['The Coalition', '1.04.Coalition'],
    ['Coalition', '1.04.Coalition'],
    ['Outworld', '1.04.Outworlds'],
    ['Outworlds', '1.04.Outworlds'],
    ['Impyrium', '1.04.Impyrium.Dominion'],
    ['Radiant Impyrium', '1.04.Impyrium.Radiant'],
    ['Dracon Dynasty', '1.04.DraconDynasty'],
    ['Entari Combine', '1.04.EntariCombine'],
    ['Mekan Collective', '1.04.MekanCollective'],
    ['Kitin Collective', '1.04.KitinCollective'],
    ['Auluran Clans', '1.04.AuluranClans'],
    ['Alterian Enclave', '1.04.AeldProvidence.AlterianEnclave'],
    ['Impyrium Ascendancy', '1.04.Impyrium.Ascendancy'],
    ['The Impyrium Ascendancy', '1.04.Impyrium.Ascendancy'],
    ['Aeld Providence', '1.04.AeldProvidence'],
    ['Vajar Tribes', '1.04.AeldProvidence.VajarTribes'],
    ['Draconian Order', '1.04.AeldProvidence.DraconianOrder'],
    ['Kovian Tribunal', '1.04.AeldProvidence.KovianTribunal'],
    ['Silvermoon Vanguard', '1.04.AeldProvidence.SilvermoonVanguard'],
    ['1.04.DraconDynasty', '1.04.DraconDynasty'],
    ['1.04.Syndicate', '1.04.Syndicate'],
    ['1.04.Coalition', '1.04.Coalition'],
    ['1.04.Outworlds', '1.04.Outworlds'],
    ['1.04.MekanCollective', '1.04.MekanCollective'],
    ['1.04.EntariCombine', '1.04.EntariCombine'],
    ['1.04.KitinCollective', '1.04.KitinCollective'],
    ['1.04.AuluranClans', '1.04.AuluranClans'],
    ['00.03', '00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE'],
    ['00.03 AESTHETICS — HI-FI INK IMAGE PROMPT ENGINE', '00.03 AESTHETICS — HI-FI CHROMA IMAGE PROMPT ENGINE'],
  ];

  for (const [alias, canonicalDocName] of shorthandAliases) {
    const targetDoc = byDocName.get(normalizeLookupKey(canonicalDocName));
    if (targetDoc) {
      addLookupKey(byDocName, alias, targetDoc);
    }
  }

  return {
    byGdocId,
    byDocName,
    byEntityName,
    duplicateIds,
    totalDocsIndexed: Object.keys(byGdocId).length,
    totalEntitiesIndexed: byEntityName.size,
  };
}

/**
 * Compile-time prose hygiene aligning staged payloads with SSOT v6.309 without mutating raw cache or /docs/game_rules.
 */
export function sanitizeStagedProse(text = '') {
  if (!text) return { text: '', normalizations: 0 };
  let out = String(text);
  let normalizations = 0;

  // 1. Repair stray `+$2` / `+\$2 Equipment Bonus` typo
  if (out.includes('$2')) {
    const replaced = out.replace(/\+\\?\$2\b/g, '+2');
    if (replaced !== out) {
      normalizations++;
      out = replaced;
    }
  }

  // 2. Replace legacy visual style tokens (CRISP / HI-FI CHROMA / HI-FI SKETCH -> HI-FI INK)
  const crispPhraseRe = /\b(?:Three-Mode\s+)?CRISP\s+(Matrix|visuals?|skins?|aesthetics?|prompts?|Semiotics|Token\s+Matrix|rendering|Visual\s+Synthesis)\b/gi;
  if (crispPhraseRe.test(out)) {
    out = out.replace(crispPhraseRe, (_, tail) => {
      normalizations++;
      return `HI-FI INK ${tail}`;
    });
  }
  const crispStandaloneRe = /\bCRISP\b/g;
  if (crispStandaloneRe.test(out)) {
    out = out.replace(crispStandaloneRe, () => {
      normalizations++;
      return 'HI-FI INK';
    });
  }
  const legacyChromaSketchRe = /\b(?:HI-?FI\s+CHROMA|HI-?FI\s+SKETCH)\b/gi;
  if (legacyChromaSketchRe.test(out)) {
    out = out.replace(legacyChromaSketchRe, () => {
      normalizations++;
      return 'HI-FI INK';
    });
  }

  // 3. Upgrade positive `8k` / `16k` and Photorealistic Cinematic Art tokens outside negative-prompt / zero-8k clauses
  const lines = out.split('\n');
  let modifiedLine = false;
  const replacePositive8k = (segment) =>
    segment
      .replace(/\bPhotorealistic\s+Cinematic\s+Art\b/gi, 'High-definition digital ink, lineless graphic novel aesthetic')
      .replace(/\b(?:4k|8k|16k)\s+raw\s+imagery\b/gi, 'HI-FI INK graphic novel art')
      .replace(/\b(?:8k|16k)\s+resolution\b/gi, 'high-definition digital ink')
      .replace(/\b16k\b/gi, 'HI-FI INK')
      .replace(/\b8k\b/gi, 'HI-FI INK');

  const cleanedLines = lines.map((line) => {
    const lower = line.toLowerCase();
    const negIdx = lower.indexOf('negative prompt');
    if (negIdx !== -1) {
      const beforeNeg = line.slice(0, negIdx);
      const afterNeg = line.slice(negIdx);
      const beforeLower = beforeNeg.toLowerCase();
      const beforeProhibits8k =
        beforeLower.includes('zero 8k') ||
        beforeLower.includes('never use 8k') ||
        beforeLower.includes('no 8k');
      if (!beforeProhibits8k && /\b(?:8k|16k)\b/i.test(beforeNeg)) {
        modifiedLine = true;
        normalizations++;
        return replacePositive8k(beforeNeg) + afterNeg;
      }
      return line;
    }

    const isProhibitionLine =
      lower.includes('doll-like, 8k, 16k') ||
      lower.includes('zero 8k') ||
      lower.includes('never use 8k') ||
      lower.includes('no 8k');
    if (isProhibitionLine) return line;

    if (/\b(?:8k|16k)\b/i.test(line)) {
      const next = replacePositive8k(line);
      if (next !== line) {
        modifiedLine = true;
        normalizations++;
        return next;
      }
    }
    return line;
  });
  if (modifiedLine) {
    out = cleanedLines.join('\n');
  }

  return { text: out, normalizations };
}

function isExternalArchiveLabelOrContext(label = '', surroundingLine = '') {
  const cleanLabel = stripInlineMarkdown(label);
  const lineLower = String(surroundingLine || '').toLowerCase();
  if (
    /archive\s+provenance|primary\s+consolidated\s+sources|upstream\s+archive|consolidated\s+codex|source\s+a\b|source\s+b\b|supplementary\s+treatise/i.test(
      lineLower
    )
  ) {
    return true;
  }
  // Known legacy Source B Doc naming conventions vs Clean-Edition module codes
  if (
    /^01\.02\./i.test(cleanLabel) ||
    /^1\.04\.?\s+(?:MINOR FACTIONS|FACTION\s+-)/i.test(cleanLabel) ||
    /^1\.\d+\s+(?:ORIGIN|OCCUPATION|SPECIES)\s+(?:-|GUIDELINES)/i.test(cleanLabel) ||
    /^99\.\s+TECHNOLOGY,\s+ARMOR\s+MATRIX/i.test(cleanLabel) ||
    /^06\.\s+Tangent\s+-/i.test(cleanLabel) ||
    /^05\.\s*(?:STAR ATLAS|Entity|BESTIARY|02\.Progenitor)/i.test(cleanLabel) ||
    /^04\.\s+THE RESONANCE/i.test(cleanLabel) ||
    /^Codex\s+1\.\d+/i.test(cleanLabel) ||
    /^(?:The Resonance, the Light and the Dark|1\.06\.|\.\.\.)/i.test(cleanLabel)
  ) {
    return true;
  }
  // If it lacks a Clean-Edition module prefix (`00.00`..`4.00`, `99.*`) and wasn't matched cleanly, treat as archive provenance
  if (!/^(?:00\.\d{2}|[1-4]\.\d{2}|0[2456]\.|99\.)/.test(cleanLabel)) {
    return true;
  }
  return false;
}

/**
 * Rewrites internal Compendium Google Doc links to Codex/Compendium routes while preserving provenance metadata.
 */
export function hydrateCrossLinksInText(text = '', linkIndex, contextId = '') {
  const stats = {
    totalLinksScanned: 0,
    resolvedByGdocId: 0,
    resolvedByLabelFallback: 0,
    governanceLedgerLinks: 0,
    externalArchiveLinks: 0,
    brokenActiveLinks: [],
  };

  if (!text) {
    return { hydratedText: '', crossLinks: [], stats };
  }

  const lines = String(text).split('\n');
  const crossLinksMap = new Map();

  const hydratedLines = lines.map((line) => {
    let updatedLine = line.replace(GDOC_MD_LINK_RE, (fullMatch, label, url, gdocId) => {
      stats.totalLinksScanned++;
      const cleanLabel = stripInlineMarkdown(label);

      // 1. Direct active 309-doc match by Google Doc ID
      const byId = linkIndex.byGdocId[gdocId];
      if (byId) {
        stats.resolvedByGdocId++;
        crossLinksMap.set(byId.codex_route, {
          label: cleanLabel || byId.name,
          codex_route: byId.codex_route,
          queue_id: byId.queue_id,
          target_dataset: byId.target_dataset,
          target_id: byId.target_id,
          source_gdoc_url: byId.source_gdoc_url,
          resolution: 'gdoc_id',
        });
        return `[${label}](${byId.codex_route})`;
      }

      // 2. Governance ledgers (00.98 / 00.99)
      const ledger = GOVERNANCE_LEDGERS[gdocId];
      if (ledger) {
        stats.governanceLedgerLinks++;
        crossLinksMap.set(ledger.route, {
          label: cleanLabel || ledger.name,
          codex_route: ledger.route,
          queue_id: ledger.queue_id,
          source_gdoc_url: url,
          resolution: 'governance_ledger',
        });
        return `[${label}](${ledger.route})`;
      }

      // 3. Fallback by label against 309 active docs or Plane B entity names (repairs truncated/typo IDs)
      const normLbl = normalizeLookupKey(cleanLabel);
      const docFallback = normLbl ? linkIndex.byDocName.get(normLbl) : null;
      if (docFallback) {
        stats.resolvedByLabelFallback++;
        crossLinksMap.set(docFallback.codex_route, {
          label: cleanLabel || docFallback.name,
          codex_route: docFallback.codex_route,
          queue_id: docFallback.queue_id,
          target_dataset: docFallback.target_dataset,
          target_id: docFallback.target_id,
          source_gdoc_url: docFallback.source_gdoc_url,
          original_url: url,
          resolution: 'label_fallback',
        });
        return `[${label}](${docFallback.codex_route})`;
      }

      const entityFallback = normLbl ? linkIndex.byEntityName.get(normLbl) : null;
      if (entityFallback) {
        stats.resolvedByLabelFallback++;
        crossLinksMap.set(entityFallback.codex_route, {
          label: cleanLabel || entityFallback.label,
          codex_route: entityFallback.codex_route,
          target_dataset: entityFallback.dataset,
          target_id: entityFallback.id,
          queue_id: entityFallback.queue_id,
          original_url: url,
          resolution: 'entity_label_fallback',
        });
        return `[${label}](${entityFallback.codex_route})`;
      }

      // 4. External Source A / Source B provenance links (intentional archive citations)
      if (isExternalArchiveLabelOrContext(cleanLabel, line)) {
        stats.externalArchiveLinks++;
        return fullMatch;
      }

      // 5. Truly broken active Compendium reference
      stats.brokenActiveLinks.push({
        contextId,
        label: cleanLabel,
        gdocId,
        url,
      });
      return fullMatch;
    });

    // Track Drive file/folder archive citations in metrics cleanly
    updatedLine.replace(GDRIVE_FILE_LINK_RE, () => {
      stats.totalLinksScanned++;
      stats.externalArchiveLinks++;
      return '';
    });

    return updatedLine;
  });

  return {
    hydratedText: hydratedLines.join('\n'),
    crossLinks: Array.from(crossLinksMap.values()),
    stats,
  };
}

/**
 * Resolves Plane B string reference lists (`recommended_features`, `essential_skills`, etc.)
 * into internal Omnicortex dataset route objects.
 */
export function resolveEntityReferenceList(values = [], linkIndex, preferredDatasets = []) {
  if (!Array.isArray(values) || values.length === 0) return [];
  const resolved = [];
  const seen = new Set();

  for (const rawVal of values) {
    const clean = stripInlineMarkdown(String(rawVal || '')).trim();
    if (!clean) continue;
    const norm = normalizeLookupKey(clean);
    if (!norm) continue;

    const hit = linkIndex.byEntityName.get(norm);
    if (hit && (!preferredDatasets.length || preferredDatasets.includes(hit.dataset))) {
      if (!seen.has(hit.id)) {
        seen.add(hit.id);
        resolved.push({
          label: clean,
          dataset: hit.dataset,
          id: hit.id,
          codex_route: hit.codex_route,
        });
      }
    }
  }
  return resolved;
}

/**
 * Main Stage 3 entrypoint: runs prose hygiene, cross-link hydration, and ID uniqueness verification
 * across staged Plane A and Plane B payloads and writes `crosslink_index.json` + `stage3_audit_report.json`.
 */
export async function resolveLinksAndAliases(
  compiled,
  stagingDir = DEFAULT_STAGING_DIR,
  manifestPath = DEFAULT_MANIFEST_PATH
) {
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  const manifestDocs = manifest.docs || [];

  const { planeAChunks = [], planeBDatasets = {}, summary = {} } = compiled;
  const linkIndex = buildCrossLinkIndex(manifestDocs, planeBDatasets);

  const report = {
    ssot_version: '6.309',
    audited_at: new Date().toISOString(),
    totalDocsIndexed: linkIndex.totalDocsIndexed,
    totalEntitiesIndexed: linkIndex.totalEntitiesIndexed,
    totalLinksScanned: 0,
    resolvedByGdocId: 0,
    resolvedByLabelFallback: 0,
    governanceLedgerLinks: 0,
    externalArchiveLinks: 0,
    brokenActiveLinksCount: 0,
    brokenActiveLinks: [],
    duplicateIdsCount: linkIndex.duplicateIds.length,
    duplicateIds: [...linkIndex.duplicateIds],
    resolvedEntityRefsCount: 0,
    proseNormalizationsApplied: 0,
  };

  function mergeStats(s) {
    report.totalLinksScanned += s.totalLinksScanned;
    report.resolvedByGdocId += s.resolvedByGdocId;
    report.resolvedByLabelFallback += s.resolvedByLabelFallback;
    report.governanceLedgerLinks += s.governanceLedgerLinks;
    report.externalArchiveLinks += s.externalArchiveLinks;
    if (s.brokenActiveLinks.length > 0) {
      report.brokenActiveLinks.push(...s.brokenActiveLinks);
    }
  }

  // 1. Check Plane A chunk uniqueness & hydrate links + prose hygiene
  const seenChunkIds = new Set();
  const hydratedChunks = planeAChunks.map((chunk) => {
    if (seenChunkIds.has(chunk.id)) {
      report.duplicateIds.push(`plane_a:${chunk.id}`);
      report.duplicateIdsCount++;
    }
    seenChunkIds.add(chunk.id);

    const isValidatorCodeChunk =
      String(chunk.citation || '').includes('99.Schema.BastionLinterAndValidator') ||
      chunk.category === 'schemas';
    const cleaned = isValidatorCodeChunk ? { text: chunk.text, normalizations: 0 } : sanitizeStagedProse(chunk.text);
    report.proseNormalizationsApplied += cleaned.normalizations;

    const { hydratedText, crossLinks, stats } = hydrateCrossLinksInText(cleaned.text, linkIndex, chunk.id);
    mergeStats(stats);

    return {
      ...chunk,
      text: cleaned.text,
      text_hydrated: hydratedText,
      ...(crossLinks.length ? { cross_links: crossLinks } : {}),
    };
  });

  // 2. Hydrate Plane B entities
  const hydratedDatasets = {};
  for (const [datasetKey, records] of Object.entries(planeBDatasets)) {
    if (!Array.isArray(records)) continue;
    hydratedDatasets[datasetKey] = records.map((rec) => {
      const next = { ...rec };
      const linksCollected = new Map();

      for (const field of ['description', 'effect', 'summary', 'overview', 'core_tenet']) {
        if (typeof next[field] === 'string' && next[field]) {
          const cleaned = sanitizeStagedProse(next[field]);
          report.proseNormalizationsApplied += cleaned.normalizations;
          next[field] = cleaned.text;

          const { hydratedText, crossLinks, stats } = hydrateCrossLinksInText(
            cleaned.text,
            linkIndex,
            `${datasetKey}:${rec.id}:${field}`
          );
          mergeStats(stats);
          if (hydratedText !== cleaned.text) {
            next[`${field}_hydrated`] = hydratedText;
          }
          for (const cl of crossLinks) {
            linksCollected.set(cl.codex_route, cl);
          }
        }
      }

      // Resolve structured feature/skill reference arrays
      const resolvedRefs = [
        ...resolveEntityReferenceList(next.recommended_features, linkIndex, ['features']),
        ...resolveEntityReferenceList(next.signature_features, linkIndex, ['features']),
        ...resolveEntityReferenceList(next.species_features, linkIndex, ['features', 'trait']),
        ...resolveEntityReferenceList(next.essential_skills, linkIndex, ['skills']),
        ...resolveEntityReferenceList(next.supporting_skills, linkIndex, ['skills']),
      ];
      if (resolvedRefs.length > 0) {
        next.resolved_refs = resolvedRefs;
        report.resolvedEntityRefsCount += resolvedRefs.length;
      }

      if (linksCollected.size > 0) {
        next.cross_links = Array.from(linksCollected.values());
      }
      return next;
    });
  }

  report.brokenActiveLinksCount = report.brokenActiveLinks.length;

  // 3. Persist hydrated staging payloads + crosslink index + Stage 3 audit report
  const datasetsDir = path.join(stagingDir, 'plane_b_datasets');
  await fs.mkdir(datasetsDir, { recursive: true });

  await fs.writeFile(
    path.join(stagingDir, 'plane_a_chunks.json'),
    JSON.stringify(hydratedChunks, null, 2) + '\n',
    'utf8'
  );

  for (const [datasetKey, records] of Object.entries(hydratedDatasets)) {
    await fs.writeFile(
      path.join(datasetsDir, `${datasetKey}.json`),
      JSON.stringify(records, null, 2) + '\n',
      'utf8'
    );
  }

  const serializableIndex = {
    ssot_version: '6.309',
    totalDocs: linkIndex.totalDocsIndexed,
    totalEntities: linkIndex.totalEntitiesIndexed,
    docsByGdocId: linkIndex.byGdocId,
    governanceLedgers: GOVERNANCE_LEDGERS,
  };
  await fs.writeFile(
    path.join(stagingDir, 'crosslink_index.json'),
    JSON.stringify(serializableIndex, null, 2) + '\n',
    'utf8'
  );

  await fs.writeFile(
    path.join(stagingDir, 'stage3_audit_report.json'),
    JSON.stringify(report, null, 2) + '\n',
    'utf8'
  );

  return {
    planeAChunks: hydratedChunks,
    planeBDatasets: hydratedDatasets,
    summary,
    report,
  };
}
