#!/usr/bin/env node
/**
 * @file export-unity-forge-bridge.mjs
 * @description Deterministic SSOT exporter bridging OmniCortex / Persona Folio / ADE
 * to the Blender 5.3.1 + FreeCAD + Unity 6.7 LTS 3D Forge pipeline.
 *
 * Modes:
 *   --slice                       Export curated slice (or full catalog when config.mode === 'full')
 *   --entity <category>:<id>      Export a single OmniCortex entity brief to Inbox\Briefs\
 *   --folio <path/to/folio.json>  Export a Persona Folio JSON brief to Inbox\Briefs\
 *
 * Optional overrides:
 *   --config <path>               Custom slice config JSON
 *   --out-sandbox <dir>           Override Unity SANDBOX root
 *   --out-briefs <dir>            Override C:\3D_Unity_Inbox\Briefs directory
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_WEAPONRY } from '../src/data/weaponryData.js';
import { DEFAULT_ARMORING } from '../src/data/armoringData.js';
import { DEFAULT_MECHA } from '../src/data/mechaData.js';
import { DEFAULT_SPECIES } from '../src/data/speciesData.js';
import { DEFAULT_FACTIONS } from '../src/data/factionsData.js';
import { DEFAULT_ARCHITECTURE } from '../src/data/architectureData.js';
import { DEFAULT_AUGMENTATIONS } from '../src/data/augmentationsData.js';
import {
  FORGE_3D_SCHEMA_VERSION,
  FORGE_3D_COMPENDIUM_VERSION,
  build3dForgeBrief,
  sanitizeForUnityLaw62
} from '../src/services/forge3dBriefService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_CONFIG_PATH = path.join(__dirname, 'unity_campaign_slice.config.json');
const RULES_DIR = path.join(REPO_ROOT, 'src', 'data', 'omnicortex', 'rules');

const DATASETS = {
  weaponry: DEFAULT_WEAPONRY,
  armoring: DEFAULT_ARMORING,
  mecha: DEFAULT_MECHA,
  species: DEFAULT_SPECIES,
  factions: DEFAULT_FACTIONS,
  architecture: DEFAULT_ARCHITECTURE,
  augmentations: DEFAULT_AUGMENTATIONS
};

const FORBIDDEN_PATTERNS = [
  /\b1?d20\b/i,
  /\bDexterity\b/i,
  /\bConstitution\b/i,
  /\bDC\s+\d+/i
];

function parseArgs(argv) {
  const args = { slice: false, entity: null, folio: null, config: DEFAULT_CONFIG_PATH, outSandbox: null, outBriefs: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--slice') args.slice = true;
    else if (a === '--entity' && argv[i + 1]) args.entity = argv[++i];
    else if (a === '--folio' && argv[i + 1]) args.folio = argv[++i];
    else if (a === '--config' && argv[i + 1]) args.config = path.resolve(argv[++i]);
    else if (a === '--out-sandbox' && argv[i + 1]) args.outSandbox = path.resolve(argv[++i]);
    else if (a === '--out-briefs' && argv[i + 1]) args.outBriefs = path.resolve(argv[++i]);
  }
  if (!args.entity && !args.folio) args.slice = true;
  return args;
}

function assertLaw62Clean(label, jsonString) {
  if (
    !jsonString.includes(`"compendiumVersion": "${FORGE_3D_COMPENDIUM_VERSION}"`) &&
    !jsonString.includes(`"compendiumVersion":"${FORGE_3D_COMPENDIUM_VERSION}"`)
  ) {
    throw new Error(`[Compliance] ${label} is missing compendiumVersion "${FORGE_3D_COMPENDIUM_VERSION}".`);
  }
  for (const rx of FORBIDDEN_PATTERNS) {
    const m = jsonString.match(rx);
    if (m) {
      throw new Error(`[Compliance] Forbidden legacy term "${m[0]}" (${rx}) leaked into ${label}.`);
    }
  }
}

function writeJsonVerified(filepath, obj) {
  fs.mkdirSync(path.dirname(filepath), { recursive: true });
  const json = JSON.stringify(obj, null, 2) + '\n';
  assertLaw62Clean(path.basename(filepath), json);
  fs.writeFileSync(filepath, json, 'utf8');
  return json.length;
}

function parseFrontmatterSimple(rawMd) {
  const fm = {};
  let body = rawMd;
  if (rawMd.startsWith('---')) {
    const end = rawMd.indexOf('\n---', 3);
    if (end !== -1) {
      const header = rawMd.slice(3, end);
      body = rawMd.slice(end + 4).trim();
      for (const line of header.split(/\r?\n/)) {
        const idx = line.indexOf(':');
        if (idx === -1) continue;
        const k = line.slice(0, idx).trim();
        const v = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
        if (k) fm[k] = v;
      }
    }
  }
  return { fm, body };
}

function compileRulesSlice() {
  if (!fs.existsSync(RULES_DIR)) return [];
  const files = fs.readdirSync(RULES_DIR).filter((f) => f.endsWith('.md')).sort();
  const rules = [];
  for (const file of files) {
    const full = path.join(RULES_DIR, file);
    const raw = fs.readFileSync(full, 'utf8');
    const { fm, body } = parseFrontmatterSimple(raw);
    const stem = file.replace(/\.md$/i, '');
    const headingMatch = body.match(/^#\s+(.+)$/m);
    const title = sanitizeForUnityLaw62(fm.title || fm.name || (headingMatch ? headingMatch[1] : stem));
    const plainLines = body
      .replace(/^#+\s+.+$/gm, '')
      .replace(/```[\s\S]*?```/g, '')
      .replace(/\|[^\n]+\|/g, '')
      .replace(/[*_`>#-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const summary = sanitizeForUnityLaw62(plainLines).slice(0, 260);
    const keywords = sanitizeForUnityLaw62(fm.keywords || '')
      .split(/[,;]+/)
      .map((k) => k.trim())
      .filter(Boolean)
      .slice(0, 10);

    rules.push({
      ruleId: stem,
      title,
      category: sanitizeForUnityLaw62(fm.category || fm.subcategory || 'Core Rule'),
      summary,
      keywords
    });
  }
  return rules;
}

function findRecordById(category, id) {
  const list = DATASETS[category];
  if (!list) return null;
  const target = String(id).trim().toLowerCase();
  return list.find((r) => String(r.id || '').toLowerCase() === target) || null;
}

function run() {
  const args = parseArgs(process.argv.slice(2));
  const config = JSON.parse(fs.readFileSync(args.config, 'utf8'));
  const sandboxRoot = args.outSandbox || config.unitySandboxRoot || 'D:/UNITY/Projects/SANDBOX';
  const briefsDir = args.outBriefs || config.inboxBriefsDir || 'C:/3D_Unity_Inbox/Briefs';
  const rawDataDir = path.join(sandboxRoot, 'Assets', '_Tangent', 'RawData~');

  if (args.entity) {
    const colon = args.entity.indexOf(':');
    if (colon === -1) {
      throw new Error(`Invalid --entity "${args.entity}". Expected <category>:<id> (e.g. weaponry:grav-pulse-rifle).`);
    }
    const category = args.entity.slice(0, colon).trim().toLowerCase();
    const id = args.entity.slice(colon + 1).trim();
    const record = findRecordById(category, id);
    if (!record) {
      throw new Error(`Entity "${id}" not found in OmniCortex category "${category}".`);
    }
    const brief = build3dForgeBrief({ sourceSystem: 'OmniCortex', categoryKey: category, record });
    const outPath = path.join(briefsDir, `${brief.assetId}.3d-brief.json`);
    writeJsonVerified(outPath, brief);
    console.log(`[FORGE] Exported single brief -> ${outPath} (${brief.unityCategory}, ${brief.recommendedPipeline})`);
    return;
  }

  if (args.folio) {
    const folioPath = path.resolve(args.folio);
    const record = JSON.parse(fs.readFileSync(folioPath, 'utf8'));
    const brief = build3dForgeBrief({ sourceSystem: 'PersonaFolio', categoryKey: 'Persona', record });
    const outPath = path.join(briefsDir, `${brief.assetId}.3d-brief.json`);
    writeJsonVerified(outPath, brief);
    console.log(`[FORGE] Exported Persona Folio brief -> ${outPath} (${brief.unityCategory}, ${brief.recommendedPipeline})`);
    return;
  }

  // --slice mode
  const isFull = String(config.mode || 'curated').toLowerCase() === 'full';
  const briefs = [];
  const missing = [];
  const countsByCategory = {};

  for (const [category, dataset] of Object.entries(DATASETS)) {
    let selected;
    if (isFull) {
      selected = dataset;
    } else {
      const wantedIds = Array.isArray(config.entities?.[category]) ? config.entities[category] : [];
      selected = [];
      for (const id of wantedIds) {
        const rec = findRecordById(category, id);
        if (rec) selected.push(rec);
        else missing.push(`${category}:${id}`);
      }
    }
    countsByCategory[category] = selected.length;
    for (const rec of selected) {
      briefs.push(build3dForgeBrief({ sourceSystem: 'OmniCortex', categoryKey: category, record: rec }));
    }
  }

  if (missing.length > 0) {
    throw new Error(`[FORGE] Slice config references unknown OmniCortex ID(s): ${missing.join(', ')}`);
  }

  const catalogPayload = {
    schemaVersion: FORGE_3D_SCHEMA_VERSION,
    compendiumVersion: FORGE_3D_COMPENDIUM_VERSION,
    sliceId: isFull ? 'full-omnicortex' : config.sliceId || 'void-crash-core',
    mode: isFull ? 'full' : 'curated',
    generatedAtUtc: new Date().toISOString(),
    entityCount: briefs.length,
    countsByCategory,
    entities: briefs
  };

  const catalogPath = path.join(rawDataDir, 'omnicortex_forge_catalog.json');
  const catalogBytes = writeJsonVerified(catalogPath, catalogPayload);

  // Rules slice index
  const rules = config.includeCoreRules === false ? [] : compileRulesSlice();
  const rulesPayload = {
    schemaVersion: FORGE_3D_SCHEMA_VERSION,
    compendiumVersion: FORGE_3D_COMPENDIUM_VERSION,
    sliceId: catalogPayload.sliceId,
    generatedAtUtc: catalogPayload.generatedAtUtc,
    ruleCount: rules.length,
    rules
  };
  const rulesPath = path.join(rawDataDir, 'omnicortex_rules_slice.json');
  const rulesBytes = writeJsonVerified(rulesPath, rulesPayload);

  // Write individual briefs under Inbox\Briefs\Catalog\ (does not touch user-dropped root briefs)
  const catalogBriefsDir = path.join(briefsDir, 'Catalog');
  fs.mkdirSync(catalogBriefsDir, { recursive: true });
  for (const brief of briefs) {
    writeJsonVerified(path.join(catalogBriefsDir, `${brief.assetId}.3d-brief.json`), brief);
  }

  // Initialize asset_manifest.json if missing (never clobber existing entries)
  const manifestPath = path.join(rawDataDir, 'asset_manifest.json');
  if (!fs.existsSync(manifestPath)) {
    const manifestPayload = {
      schemaVersion: FORGE_3D_SCHEMA_VERSION,
      compendiumVersion: FORGE_3D_COMPENDIUM_VERSION,
      updatedAtUtc: new Date().toISOString(),
      entries: []
    };
    writeJsonVerified(manifestPath, manifestPayload);
  } else {
    const existingRaw = fs.readFileSync(manifestPath, 'utf8');
    assertLaw62Clean('asset_manifest.json', existingRaw);
  }

  console.log(
    `[FORGE] Export complete (${catalogPayload.sliceId}, ${FORGE_3D_COMPENDIUM_VERSION}): ` +
      `${briefs.length} entities (${catalogBytes} B), ${rules.length} rules (${rulesBytes} B), ` +
      `0 legacy-term violations.`
  );
  console.log(`[FORGE] Catalog -> ${catalogPath}`);
  console.log(`[FORGE] Rules   -> ${rulesPath}`);
  console.log(`[FORGE] Briefs  -> ${catalogBriefsDir}`);
}

run();
