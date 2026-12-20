#!/usr/bin/env node
/**
 * @file stage2_parseEntities.mjs
 * @description Phase 2 Stage 2 — Deterministic Google Docs Markdown AST & Pipe-Table Compiler.
 * Compiles cached Clean-Edition Markdown modules into:
 *   - Plane A: Section-level `RuleChunk[]` with repeated-header chunking on >4,000-char tables,
 *              `mech-*` algebraic formula tagging, and `[Architect Notes]` `-note` isolation.
 *   - Plane B: Canonical Omnicortex dataset JSON records wrapped in `attachDualKeyAliases()`
 *              from `src/utils/compendiumAdapter.js`.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { attachDualKeyAliases } from '../src/utils/compendiumAdapter.js';
import { DEFAULT_SPECIES } from '../src/data/speciesData.js';
import { DEFAULT_ARCHETYPES } from '../src/data/archetypesData.js';
import { DEFAULT_FACTIONS } from '../src/data/factionsData.js';
import { DEFAULT_ORIGINS } from '../src/data/originsData.js';
import { DEFAULT_OCCUPATIONS } from '../src/data/occupationsData.js';
import { ALL_CANONICAL_SKILLS } from '../src/data/skillsData.js';
import { DEFAULT_FEATURES } from '../src/data/featuresData.js';
import { DEFAULT_SPECIES_DISADVANTAGES } from '../src/data/speciesDisadvantagesData.js';
import { DEFAULT_INVOCATIONS } from '../src/data/invocationsData.js';
import { DEFAULT_SPECIES_SIZES } from '../src/data/speciesSizeData.js';
import { ALL_SPECIES_TRAITS, ALL_PILLAR_TRAITS } from '../src/data/speciesTraitsData.js';
import { DEFAULT_WEAPONRY } from '../src/data/weaponryData.js';
import { DEFAULT_ARMORING } from '../src/data/armoringData.js';
import { DEFAULT_GEAR } from '../src/data/gearData.js';
import { DEFAULT_AUGMENTATIONS } from '../src/data/augmentationsData.js';
import { DEFAULT_OTHER_PROPERTY } from '../src/data/otherPropertyData.js';
import { DEFAULT_MECHA } from '../src/data/mechaData.js';
import { DEFAULT_ARCHITECTURE } from '../src/data/architectureData.js';
import { extractAllCanonicalMechaFromDocs } from './lib/parseMechaV6Doc.mjs';
import { LINEAGE_HUB_V6_MECHANICS, SPECIES_V6_MECHANICS } from './data/canonicalSpeciesV6Mechanics.mjs';
import {
  extractCanonicalArchetypesFromDivision,
  parseSignatureFeaturesCatalog,
} from './lib/parseArchetypeV6Doc.mjs';
import { extractCanonicalSkillsFromDoc } from './lib/parseSkillV6Doc.mjs';
import { extractAllCanonicalFeaturesFromDocs } from './lib/parseFeatureV6Doc.mjs';
import { extractAllCanonicalHindrancesFromDocs } from './lib/parseHindranceV6Doc.mjs';
import { extractAllCanonicalInvocationsFromDocs } from './lib/parseInvocationV6Doc.mjs';
import { extractAllCanonicalPhilosophiesFromDoc } from './lib/parsePhilosophyV6Doc.mjs';
import { extractAllCanonicalWorldsFromDoc } from './lib/parseWorldV6Doc.mjs';
import { extractAllCanonicalMechanicsFromDoc } from './lib/parseMechanicsV6Doc.mjs';
import { extractAllCanonicalSpeciesSizesFromDocs } from './lib/parseSpeciesSizeV6Doc.mjs';
import { buildCanonicalTraitDatasets } from './lib/parseSpeciesTraitsV6Doc.mjs';
import { extractCanonicalFactionV6, QUEUE_TO_V5_FACTION_ID } from './lib/parseFactionV6Doc.mjs';
import { extractCanonicalOriginV6, QUEUE_TO_V5_ORIGIN_ID } from './lib/parseOriginV6Doc.mjs';
import { extractCanonicalOccupationV6, QUEUE_TO_V5_OCCUPATION_ID } from './lib/parseOccupationV6Doc.mjs';
import { DEFAULT_CACHE_DIR, DEFAULT_MANIFEST_PATH, PROJECT_ROOT } from './stage1_exportDrive.mjs';

export const DEFAULT_STAGING_DIR = path.join(PROJECT_ROOT, 'build', 'codex_staging');

export const PHASE2_CANONICAL_TARGETS = Object.freeze({
  species: 83,
  species_lineage: 12,
  archetypes: 100,
  factions: 42,
  origins: 11,
  occupations: 13,
  skills: 88,
  features: 232,
  disadvantages: 26,
  invocations: 131,
  philosophy: 24,
  world: 43,
});

const LINEAGE_HUB_BASENAMES = new Set([
  '1.03 SPECIES',
  '1.03.Aeld (Aeld Base Heritage)',
  '1.03.Asi (Asi Base Heritage)',
  '1.03.Aulurans (Auluran Base Heritage)',
  '1.03.Humans (Human Base Heritage & Offshoot Overview)',
  '1.03.Humans.GenE (Engineered Human Base Heritage)',
  '1.03.Kannid (Kannid Base Heritage)',
  '1.03.Kitin (Kitin Base Heritage)',
  '1.03.Orll (Orll Base Heritage)',
  '1.03.Progenitors (Progenitor Base Heritage)',
  "1.03.ShaNor (Sha'Nor Base Heritage)",
  '1.03.Synthetics (Synthetic Base Heritage)',
]);

const ARCHITECT_SPLIT_HEADING_RE =
  /\[architect\s*notes?(?:\s*&\s*railguards)?\]|\barchitect\s+(?:review|notes|secrets|gm\s+hooks?|adversary\s+tactics)\b|\bgm[\s-]only\b/i;

const FORMULA_DOC_RE =
  /(?:00\.02 BASTION|1\.01|1\.10 SCALING|3\.00|02\.Economy\.UnifiedFieldTheory|99\.Tech\.|99\. METAPHYSICS)/i;

/**
 * Normalizes Google Docs `--format md` backslash escapes and HTML entities without losing Markdown links.
 */
export function unescapeGdocMarkdown(mdText = '') {
  return String(mdText || '')
    .replace(/\r\n/g, '\n')
    .replace(/\\&(?:apos|#39);/g, "'")
    .replace(/\\&quot;/g, '"')
    .replace(/\\&amp;/g, '&')
    .replace(/\\&lt;/g, '<')
    .replace(/\\&gt;/g, '>')
    .replace(/\\&/g, '&')
    .replace(/\\([\-_.[\]()*#+=!~>`{}])/g, '$1');
}

/**
 * Strips inline Markdown links/emphasis for clean entity field values and titles.
 */
export function stripInlineMarkdown(text = '') {
  return String(text || '')
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\\\|/g, '|')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugifyId(prefix, rawName = '') {
  const clean = stripInlineMarkdown(rawName)
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const pfx = String(prefix || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return pfx ? `${pfx}_${clean || 'entry'}` : clean || 'entry';
}

function splitTableRowCells(line = '') {
  const trimmed = String(line || '').trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let buf = '';
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === '\\' && i + 1 < trimmed.length && trimmed[i + 1] === '|') {
      buf += '|';
      i++;
      continue;
    }
    if (ch === '|') {
      cells.push(buf.trim());
      buf = '';
    } else {
      buf += ch;
    }
  }
  cells.push(buf.trim());
  return cells;
}

function isPipeTableSeparator(line = '') {
  const trimmed = String(line || '').trim();
  if (!trimmed.startsWith('|')) return false;
  const cells = splitTableRowCells(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

/**
 * Parses a Markdown pipe table block (`string[]`) into `{ headers, rows, rawLines, headerLine, sepLine, dataLines }`.
 */
export function parsePipeTable(lines = []) {
  const cleanLines = lines.map((l) => String(l || '').trimEnd()).filter((l) => l.trim().startsWith('|'));
  if (cleanLines.length < 2) return null;

  const sepIdx = cleanLines.findIndex((l, idx) => idx >= 1 && isPipeTableSeparator(l));
  if (sepIdx === -1) return null;

  const headerLine = cleanLines[sepIdx - 1];
  const sepLine = cleanLines[sepIdx];
  const dataLines = cleanLines.slice(sepIdx + 1).filter((l) => !isPipeTableSeparator(l));
  const headers = splitTableRowCells(headerLine).map((h) => stripInlineMarkdown(h));

  const rows = dataLines.map((rowLine) => {
    const rawCells = splitTableRowCells(rowLine);
    const cells = rawCells.map((c) => stripInlineMarkdown(c));
    const record = {};
    headers.forEach((h, i) => {
      const key = h || `col_${i}`;
      record[key] = cells[i] ?? '';
      record[`_raw_${key}`] = rawCells[i] ?? '';
    });
    return { record, cells, rawCells };
  });

  return { headers, rows, rawLines: cleanLines, headerLine, sepLine, dataLines };
}

/**
 * Splits oversized pipe tables (>4,000 chars) into <=25-row chunks preserving table header + separator row.
 */
export function chunkLargePipeTable(headerLine, sepLine, dataLines = [], maxChars = 4000, maxRows = 25) {
  const fullBlock = [headerLine, sepLine, ...dataLines].join('\n');
  if (fullBlock.length <= maxChars && dataLines.length <= maxRows) {
    return [fullBlock];
  }

  const chunks = [];
  let currentRows = [];
  const prefix = `${headerLine}\n${sepLine}`;

  for (const row of dataLines) {
    const nextLen =
      prefix.length +
      1 +
      currentRows.reduce((acc, r) => acc + r.length + 1, 0) +
      row.length;
    if (currentRows.length > 0 && (currentRows.length >= maxRows || nextLen > maxChars)) {
      chunks.push([headerLine, sepLine, ...currentRows].join('\n'));
      currentRows = [];
    }
    currentRows.push(row);
  }
  if (currentRows.length > 0) {
    chunks.push([headerLine, sepLine, ...currentRows].join('\n'));
  }
  return chunks.length ? chunks : [fullBlock];
}

/**
 * Parses normalized Markdown into sections & blocks (never splitting paragraphs or tables mid-block).
 */
export function parseMarkdownAst(rawMdText = '') {
  const normalized = unescapeGdocMarkdown(rawMdText);
  const lines = normalized.split('\n');

  const sections = [];
  const headingStack = [];

  const createSection = (level = 1, heading = 'Overview', headingLine = '') => ({
    level,
    heading,
    headingPath: [...headingStack.map((h) => h.title)],
    headingLine,
    blocks: [],
  });

  let current = createSection(0, 'Document Header', '');
  sections.push(current);

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const cleanTitle = stripInlineMarkdown(headingMatch[2]);
      while (headingStack.length > 0 && headingStack[headingStack.length - 1].level >= level) {
        headingStack.pop();
      }
      headingStack.push({ level, title: cleanTitle });
      current = createSection(level, cleanTitle, line);
      sections.push(current);
      i++;
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) {
      i++;
      continue;
    }

    // Pipe table block
    if (trimmed.startsWith('|')) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const parsed = parsePipeTable(tableLines);
      if (parsed) {
        current.blocks.push({ type: 'table', text: tableLines.join('\n'), table: parsed });
      } else {
        current.blocks.push({ type: 'paragraph', text: tableLines.join('\n') });
      }
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const codeLines = [line];
      i++;
      while (i < lines.length) {
        codeLines.push(lines[i]);
        if (lines[i].trim().startsWith('```')) {
          i++;
          break;
        }
        i++;
      }
      current.blocks.push({ type: 'code', text: codeLines.join('\n') });
      continue;
    }

    // Bullet / numbered list block
    if (/^(?:[\*\-]|\d+\.)\s+/.test(trimmed)) {
      const listLines = [];
      while (i < lines.length) {
        const curTrim = lines[i].trim();
        if (!curTrim) break;
        if (/^(?:#{1,6}\s+|\||```)/.test(curTrim)) break;
        listLines.push(lines[i]);
        i++;
      }
      current.blocks.push({ type: 'list', text: listLines.join('\n'), lines: listLines });
      continue;
    }

    // Blockquote block
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i]);
        i++;
      }
      current.blocks.push({ type: 'blockquote', text: quoteLines.join('\n') });
      continue;
    }

    // Paragraph block
    const paraLines = [];
    while (i < lines.length) {
      const curRaw = lines[i];
      const curTrim = curRaw.trim();
      if (!curTrim || /^#{1,6}\s+/.test(curRaw) || /^(?:\||```|>|(?:[\*\-]|\d+\.)\s+)/.test(curTrim)) {
        break;
      }
      paraLines.push(curRaw);
      i++;
    }
    if (paraLines.length === 0) {
      paraLines.push(lines[i]);
      i++;
    }
    current.blocks.push({ type: 'paragraph', text: paraLines.join('\n') });
  }

  return { normalized, sections: sections.filter((s) => s.blocks.length > 0 || s.level > 0) };
}

function extractFormulaFromText(text = '') {
  const lines = String(text || '').split('\n');
  const formulas = [];
  for (const rawLine of lines) {
    const clean = stripInlineMarkdown(rawLine).replace(/^\*\s*/, '').trim();
    if (!clean || clean.length > 220) continue;
    if (
      /(?:=|<=|>=)\s*(?:2d10|10\s*\*\s*4\^|floor\(|ceil\(|max\(|highest|5\s*x|5\s*\*|12\s*\+|sta\s*\+\s*5|wis\s*\+\s*5|int\s*\+\s*wis)/i.test(
        clean
      ) ||
      /^(?:formula|equation|base_5|value|stability|active save|passive save|shield mp|armor dr|overchannel)/i.test(
        clean
      )
    ) {
      formulas.push(clean);
    }
  }
  return formulas.slice(0, 3).join(' | ');
}

/**
 * Emits Plane A `RuleChunk` objects from a single Compendium Markdown document.
 * Splits at H2/H3 boundaries, chunks large pipe tables (>4000 chars -> 25 rows with header repeat),
 * assigns `mech-*` formula chunks, and marks `[Architect Notes]` sections as `-note` with `visibility: 'architect'`.
 */
export function emitPlaneAChunks(docMeta, rawMdText) {
  const ast = parseMarkdownAst(rawMdText);
  const chunks = [];
  const docSlug = slugifyId('', docMeta.name || docMeta.canonical_path);
  const isFormulaDoc = FORMULA_DOC_RE.test(docMeta.name || docMeta.canonical_path || '');

  // Group H4 subsections into their parent H2/H3 section so RAG keeps cohesive chunks
  const groupedSections = [];
  for (const sec of ast.sections) {
    if (sec.level >= 4 && groupedSections.length > 0 && !ARCHITECT_SPLIT_HEADING_RE.test(sec.heading)) {
      const prev = groupedSections[groupedSections.length - 1];
      prev.blocks.push({ type: 'paragraph', text: `#### ${sec.heading}` });
      prev.blocks.push(...sec.blocks);
      continue;
    }
    groupedSections.push({ ...sec, blocks: [...sec.blocks] });
  }

  let seq = 0;
  for (const sec of groupedSections) {
    if (sec.blocks.length === 0) continue;
    seq++;

    const fullHeadingPath = sec.headingPath.length ? sec.headingPath.join(' > ') : sec.heading;
    const isNoteSection =
      ARCHITECT_SPLIT_HEADING_RE.test(fullHeadingPath) ||
      sec.blocks.some(
        (b) => b.type === 'blockquote' && /\[architect\s*notes?/i.test(b.text)
      );

    let visibility = 'public';
    if (docMeta.plane_a_visibility === 'architect' || isNoteSection) {
      visibility = 'architect';
    } else if (docMeta.plane_a_visibility === 'split') {
      visibility = isNoteSection ? 'architect' : 'public';
    }

    // Separate oversized pipe tables cleanly without splitting rows mid-table
    const blockGroups = [];
    let currentBlocks = [];
    for (const blk of sec.blocks) {
      if (blk.type === 'table' && blk.table && blk.text.length > 4000) {
        if (currentBlocks.length > 0) {
          blockGroups.push(currentBlocks.map((b) => b.text).join('\n\n'));
          currentBlocks = [];
        }
        const tableChunks = chunkLargePipeTable(
          blk.table.headerLine,
          blk.table.sepLine,
          blk.table.dataLines,
          4000,
          25
        );
        for (const tc of tableChunks) {
          blockGroups.push(tc);
        }
      } else {
        currentBlocks.push(blk);
      }
    }
    if (currentBlocks.length > 0) {
      blockGroups.push(currentBlocks.map((b) => b.text).join('\n\n'));
    }

    for (let partIdx = 0; partIdx < blockGroups.length; partIdx++) {
      const partText = blockGroups[partIdx].trim();
      if (!partText) continue;

      const formula = isFormulaDoc || /LAW-\d+/i.test(partText) ? extractFormulaFromText(partText) : '';
      const isMech = Boolean(formula) || docMeta.plane_a_category === 'core-formulas';
      const baseId = `${isMech ? 'mech' : 'rule'}-${docSlug}-${seq}${partIdx > 0 ? `-p${partIdx + 1}` : ''}`;
      const chunkId = isNoteSection ? `${baseId}-note` : baseId;

      const tags = Array.from(
        new Set(
          [
            docMeta.plane_a_category,
            docMeta.volume,
            docMeta.queue_id,
            visibility === 'architect' ? 'architect-only' : 'player-legal',
            isMech ? 'formula' : null,
            ...(docMeta.plane_b_datasets || []),
          ].filter(Boolean)
        )
      );

      chunks.push({
        id: chunkId,
        title:
          blockGroups.length > 1
            ? `${docMeta.name} — ${sec.heading} (Part ${partIdx + 1}/${blockGroups.length})`
            : `${docMeta.name} — ${sec.heading}`,
        category: docMeta.plane_a_category,
        citation: docMeta.canonical_path,
        formula: formula || undefined,
        text: partText,
        tags,
        status: 'approved',
        visibility,
        source_gdoc_id: docMeta.gdoc_id,
        queue_id: docMeta.queue_id,
      });
    }
  }

  return chunks;
}

// ============================================================================
// PLANE B DETERMINISTIC ENTITY EXTRACTORS
// ============================================================================

function parseIntegerFromText(raw = '') {
  const m = String(raw || '').match(/[+-]?\d+/);
  return m ? Number(m[0]) : null;
}

function splitListValues(raw = '') {
  return stripInlineMarkdown(raw)
    .split(/,(?![^()]*\))/)
    .map((s) => s.trim())
    .filter((s) => s && !/^none$/i.test(s));
}

function extractBulletFields(mdText = '') {
  const normalized = unescapeGdocMarkdown(mdText);
  const fields = {};
  const lines = normalized.split('\n');
  for (const line of lines) {
    const m = line.match(/^\s*[\*\-]\s+\*\*([^*:\n]+):?\*\*:?\s*(.*)$/);
    if (!m) continue;
    const key = stripInlineMarkdown(m[1]).replace(/:$/, '').trim();
    const val = stripInlineMarkdown(m[2]);
    if (key && !(key in fields)) {
      fields[key] = val;
    }
  }
  return fields;
}

function extractSectionText(ast, headingRegex) {
  const hit = ast.sections.find((s) => headingRegex.test(s.heading));
  if (!hit) return '';
  return hit.blocks.map((b) => stripInlineMarkdown(b.text)).join('\n').trim();
}

function findMatchingValue(fields, keyRegex) {
  for (const [k, v] of Object.entries(fields)) {
    if (keyRegex.test(k)) return v;
  }
  return '';
}

function extractAttributeModsMap(raw = '') {
  const mods = {};
  const clean = stripInlineMarkdown(raw);
  const re = /([+-]\d+)\s+(Strength|Agility|Stamina|Intellect|Wisdom|Charisma|STR|AGI|STA|INT|WIS|CHA)\b/gi;
  let m;
  while ((m = re.exec(clean)) !== null) {
    const attrKey = m[2].slice(0, 3).toUpperCase();
    mods[attrKey] = Number(m[1]);
  }
  return mods;
}

function extractSpeciesAndLineageRecords(docEntries) {
  const species = [];
  const speciesLineage = [];
  const v5ById = new Map((DEFAULT_SPECIES || []).map((s) => [s.id, s]));

  for (const entry of docEntries) {
    if (!entry.text) continue;
    const ast = parseMarkdownAst(entry.text);
    const fields = extractBulletFields(entry.text);
    const h1 = ast.sections.find((s) => s.level === 1)?.heading || entry.meta.name;
    const cleanBody = unescapeGdocMarkdown(entry.text);
    const cleanLineageBody = cleanBody
      .replace(/\[([^\]]+)\]\(https?:\/\/(?:docs|drive)\.google\.com\/[^)]+\)/g, '$1')
      .replace(/\(Q-\d{3}(?:\s*[-–—]\s*([^)]+))?\)/g, (_, rest) => (rest ? `(${rest.trim()})` : ''))
      .replace(/\bQ-\d{3}\b/g, '')
      .replace(/\bvanta[\s-]black\b/gi, 'void black')
      .replace(/\s{2,}/g, ' ');

    if (
      entry.meta.canonical_path === 'operator/1.03 SPECIES' ||
      LINEAGE_HUB_BASENAMES.has(entry.meta.name)
    ) {
      const cleanName = h1.replace(/^1\.03\.?/i, '').split('—')[0].trim() || entry.meta.name;
      const mech = LINEAGE_HUB_V6_MECHANICS[entry.meta.queue_id] || null;
      const fallbackCp = parseIntegerFromText(findMatchingValue(fields, /cp cost|straight-cp/i)) ?? 0;
      const resolvedCp = mech ? mech.cp : fallbackCp;

      speciesLineage.push(
        attachDualKeyAliases(
          {
            id: slugifyId('lineage', entry.meta.name),
            name: mech?.name || cleanName,
            full_title: h1,
            lineage_id: mech?.lineage_id || '',
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: entry.meta.canonical_path,
            base_chassis: mech?.base_chassis || '',
            inherent_traits: mech?.inherent_traits || '',
            subspecies: mech?.subspecies || '',
            mechanic: mech?.mechanic || '',
            type: mech?.type || ['species_type-humanoid'],
            species_type: mech?.species_type || ['species_type-humanoid'],
            size: mech?.size || ['Medium'],
            species_size: mech?.species_size || ['Medium'],
            movement: mech?.movement || ['species_movement-bipedal'],
            movement_modes: mech?.movement_modes || ['species_movement-bipedal'],
            traits: mech?.traits || [],
            species_traits: mech?.species_traits || [],
            trait: mech?.trait || [],
            disadvantages: mech?.disadvantages || [],
            inherent_features: mech?.inherent_features || [],
            bonus_features: mech?.bonus_features ?? 0,
            bonus_recommended_features: mech?.bonus_recommended_features ?? 0,
            attributes: mech?.attributes || {},
            inherent_attribute_modifiers: mech?.inherent_attribute_modifiers || [],
            bonus_attribute_points: mech?.bonus_attribute_points ?? 0,
            bonus_skills: mech?.bonus_skills ?? 0,
            modifiers: mech?.modifiers || [],
            stigma: mech?.stigma || 'None',
            social_stigma: mech?.social_stigma || 'None',
            stigma_notes: mech?.stigma_notes || '',
            note: mech?.note || '',
            tech_level: mech?.tech_level ?? '3',
            meta_level: mech?.meta_level ?? '3',
            cp: resolvedCp,
            bp: resolvedCp,
            cp_cost: resolvedCp,
            costs: { cp: resolvedCp, bp: resolvedCp },
            focus_statement: findMatchingValue(fields, /focus statement/i) || '',
            description:
              mech?.description ||
              extractSectionText(ast, /overview|heritage|description/i).slice(0, 1200) ||
              '',
            body: cleanLineageBody,
            visibility: 'public',
          },
          'species_lineage'
        )
      );
      continue;
    }

    if (entry.meta.canonical_path.startsWith('operator/species/')) {
      const cpRaw = findMatchingValue(fields, /^cp cost/i);
      let cpVal = parseIntegerFromText(cpRaw);
      const breakdownSec = ast.sections.find((s) => /breakdown matrix/i.test(s.heading));
      let matrixRow = null;
      if (breakdownSec) {
        const tbl = breakdownSec.blocks.find((b) => b.type === 'table')?.table;
        if (tbl && tbl.rows[0]) {
          matrixRow = tbl.rows[0].record;
          if (cpVal === null) {
            cpVal = parseIntegerFromText(matrixRow['Net CP Cost'] || '');
          }
        }
      }

      const cleanTitle =
        h1.replace(/^\*+\s*/, '').replace(/^1\.03\.[^\s]+\s*—\s*/i, '').trim() || entry.meta.name;
      const lineageFolder = entry.meta.canonical_path.split('/')[2] || 'xeno';
      const attrRaw =
        findMatchingValue(fields, /ability modifiers|attribute modifiers/i) ||
        matrixRow?.['Attribute Modifiers (+5 CP / -5 CP)'] ||
        '';
      const mech = SPECIES_V6_MECHANICS[entry.meta.queue_id] || null;
      const legacyMeta = mech?.v5_id ? v5ById.get(mech.v5_id) : null;
      const resolvedCp = mech ? mech.cp : (cpVal ?? 0);

      species.push(
        attachDualKeyAliases(
          {
            id: slugifyId('species', entry.meta.name),
            v5_id: mech?.v5_id || '',
            name: mech?.name || cleanTitle,
            title: mech?.title || mech?.name || cleanTitle,
            lineage: lineageFolder,
            parent_species: mech?.parent_species || lineageFolder,
            ancestral_lineage: findMatchingValue(fields, /ancestral lineage/i) || mech?.parent_species || '',
            classification:
              findMatchingValue(fields, /^classification$/i) ||
              (mech?.type?.[0] || 'Humanoid'),
            type: mech?.type || ['species_type-humanoid'],
            species_type: mech?.species_type || ['species_type-humanoid'],
            size: mech?.size || ['Medium'],
            species_size: mech?.species_size || ['Medium'],
            movement: mech?.movement || ['species_movement-bipedal'],
            movement_modes: mech?.movement_modes || ['species_movement-bipedal'],
            speeds: mech?.speeds || findMatchingValue(fields, /^movement$/i) || '30 ft (10 m) Groundspeed',
            reach: mech?.reach || '5 ft',
            senses: mech?.senses || '',
            immunities: mech?.immunities || '',
            attributes: mech?.attributes || extractAttributeModsMap(attrRaw),
            inherent_attribute_modifiers: mech?.inherent_attribute_modifiers || [],
            bonus_attribute_points: mech?.bonus_attribute_points ?? 0,
            specific_skill_bonuses: mech?.specific_skill_bonuses || [],
            bonus_skills: mech?.bonus_skills ?? 0,
            bonus_skill_choices: mech?.bonus_skill_choices || [],
            species_skills_raw:
              mech?.species_skills_raw || findMatchingValue(fields, /^skills/i) || '0 Fixed Ranks',
            traits: mech?.traits || [],
            species_traits: mech?.species_traits || [],
            trait: mech?.trait || [],
            disadvantages: mech?.disadvantages || [],
            inherent_features: mech?.inherent_features || [],
            bonus_features: mech?.bonus_features ?? 0,
            bonus_recommended_features: mech?.bonus_recommended_features ?? 0,
            bonus_feature_choices: mech?.bonus_feature_choices || [],
            recommended_features:
              mech?.recommended_features || splitListValues(findMatchingValue(fields, /^recommended features/i)),
            recommended_feature_discount_cp: 1,
            modifiers: mech?.modifiers || [],
            stigma: mech?.stigma || findMatchingValue(fields, /^stigma$/i) || 'None',
            social_stigma: mech?.social_stigma || mech?.stigma || 'None',
            stigma_notes: mech?.stigma_notes || '',
            tl_note: mech?.tl_note || '',
            ml_note: mech?.ml_note || '',
            size_notes: mech?.size_notes || '',
            movement_notes: mech?.movement_notes || '',
            cp_note: mech?.cp_note || '',
            tech_level: mech?.tech_level ?? findMatchingValue(fields, /^tech level$/i) ?? '3',
            meta_level: mech?.meta_level ?? findMatchingValue(fields, /^meta level$/i) ?? '3',
            tl: mech?.tl ?? mech?.tech_level ?? '3',
            ml: mech?.ml ?? mech?.meta_level ?? '3',
            homeworld: mech?.homeworld || findMatchingValue(fields, /^homeworld$/i) || 'Unknown',
            cp: resolvedCp,
            bp: resolvedCp,
            cp_cost: resolvedCp,
            costs: { cp: resolvedCp, bp: resolvedCp },
            description:
              mech?.description ||
              extractSectionText(ast, /canonical .* profile|unabridged description/i).slice(0, 1200) ||
              '',
            body: cleanBody,
            recommended_factions: Array.isArray(legacyMeta?.recommended_factions)
              ? legacyMeta.recommended_factions
              : [],
            recommended_origins: Array.isArray(legacyMeta?.recommended_origins)
              ? legacyMeta.recommended_origins
              : [],
            recommended_occupations: Array.isArray(legacyMeta?.recommended_occupations)
              ? legacyMeta.recommended_occupations
              : [],
            keywords: legacyMeta?.keywords || '',
            negative_keywords: legacyMeta?.negative_keywords || '',
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: entry.meta.canonical_path,
            visibility: 'public',
          },
          'species'
        )
      );
    }
  }

  return { species, speciesLineage };
}

function extractArchetypes(docEntries) {
  const archetypes = [];
  const divisionFiles = new Set([
    'operator/archetypes/1.02.Sentinels',
    'operator/archetypes/1.02.Operatives',
    'operator/archetypes/1.02.Visionaries',
    'operator/archetypes/1.02.Savants',
  ]);

  const sfEntry = docEntries.find(
    (e) => e?.meta?.canonical_path === 'operator/archetypes/1.02.SignatureFeatures'
  );
  const sigFeatureMap = parseSignatureFeaturesCatalog(sfEntry?.text || '');
  const legacyByName = new Map(
    (DEFAULT_ARCHETYPES || []).map((a) => [String(a.name || '').toLowerCase().trim(), a])
  );

  for (const entry of docEntries) {
    if (!divisionFiles.has(entry.meta.canonical_path) || !entry.text) continue;
    const records = extractCanonicalArchetypesFromDivision(entry, {
      legacyByName,
      sigFeatureMap,
    });
    for (const rec of records) {
      archetypes.push(
        attachDualKeyAliases(
          {
            id: slugifyId('archetype', rec.name),
            ...rec,
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: entry.meta.canonical_path,
            visibility: 'public',
          },
          'archetypes'
        )
      );
    }
  }

  archetypes.sort((a, b) => (a.archetype_number || 0) - (b.archetype_number || 0));
  return archetypes;
}

function extractSociologicalPillars(docEntries) {
  const factions = [];
  const origins = [];
  const occupations = [];
  const legacyFactionsById = new Map((DEFAULT_FACTIONS || []).map((f) => [f.id, f]));
  const legacyOriginsById = new Map((DEFAULT_ORIGINS || []).map((o) => [o.id, o]));
  const legacyOccupationsById = new Map((DEFAULT_OCCUPATIONS || []).map((o) => [o.id, o]));

  for (const entry of docEntries) {
    if (!entry.text) continue;
    const p = entry.meta.canonical_path;
    const ast = parseMarkdownAst(entry.text);
    const fields = extractBulletFields(entry.text);
    const h1 = ast.sections.find((s) => s.level === 1)?.heading || entry.meta.name;

    if (p.startsWith('operator/factions/') && p !== 'operator/1.04 FACTIONS') {
      const legacyId = QUEUE_TO_V5_FACTION_ID[entry.meta.queue_id] || '';
      const legacyMeta = legacyId ? legacyFactionsById.get(legacyId) : null;
      const canonical = extractCanonicalFactionV6(entry, legacyMeta);
      factions.push(
        attachDualKeyAliases(
          {
            id: slugifyId('faction', entry.meta.name),
            v5_id: legacyId,
            ...canonical,
          },
          'factions'
        )
      );
    } else if (p.startsWith('operator/origins/')) {
      const legacyId = QUEUE_TO_V5_ORIGIN_ID[entry.meta.queue_id] || '';
      const legacyMeta = legacyId ? legacyOriginsById.get(legacyId) : null;
      const canonical = extractCanonicalOriginV6(entry, legacyMeta);
      origins.push(
        attachDualKeyAliases(
          {
            id: slugifyId('origin', canonical.name),
            v5_id: legacyId,
            ...canonical,
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: p,
            visibility: 'public',
          },
          'origins'
        )
      );
    } else if (p.startsWith('operator/occupations/')) {
      const legacyId = QUEUE_TO_V5_OCCUPATION_ID[entry.meta.queue_id] || '';
      const legacyMeta = legacyId ? legacyOccupationsById.get(legacyId) : null;
      const canonical = extractCanonicalOccupationV6(entry, legacyMeta);
      occupations.push(
        attachDualKeyAliases(
          {
            id: slugifyId('occupation', canonical.name),
            v5_id: legacyId,
            ...canonical,
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: p,
            visibility: 'public',
          },
          'occupations'
        )
      );
    }
  }

  return { factions, origins, occupations };
}

function extractSkills(docEntries) {
  const skills = [];
  const legacyByName = new Map();
  for (const s of ALL_CANONICAL_SKILLS || []) {
    if (s?.name) {
      legacyByName.set(String(s.name).toLowerCase().trim(), s);
    }
  }

  for (const entry of docEntries) {
    const p = entry?.meta?.canonical_path;
    if (!p || !entry.text) continue;
    if (!p.startsWith('operator/skills/1.07.')) continue;

    const extracted = extractCanonicalSkillsFromDoc(entry, legacyByName);
    for (const rec of extracted) {
      skills.push(attachDualKeyAliases(rec, 'skills'));
    }
  }

  return skills;
}

function extractFeatures(docEntries) {
  return extractAllCanonicalFeaturesFromDocs(docEntries, DEFAULT_FEATURES);
}

function extractDisadvantages(docEntries) {
  return extractAllCanonicalHindrancesFromDocs(docEntries, DEFAULT_SPECIES_DISADVANTAGES);
}

function extractInvocations(docEntries) {
  return extractAllCanonicalInvocationsFromDocs(docEntries, DEFAULT_INVOCATIONS);
}

function extractPhilosophy(docEntries) {
  const entry = docEntries.find((d) => d.meta.canonical_path === 'architect/metaphysics/04.TheResonance');
  if (!entry || !entry.text) return [];
  return extractAllCanonicalPhilosophiesFromDoc(entry, docEntries);
}

function extractWorlds(docEntries) {
  const entry = docEntries.find((d) => d.meta.canonical_path === 'architect/planetary/04.00.StarAtlasAndGazetteer');
  if (!entry || !entry.text) return [];
  return extractAllCanonicalWorldsFromDoc(entry);
}

function extractMechanicsLaws(docEntries) {
  const entry = docEntries.find((d) => d.meta.canonical_path === '00.02 BASTION CORE FORMULAS & ERRATA ENGINE');
  if (!entry || !entry.text) return [];
  return extractAllCanonicalMechanicsFromDoc(entry);
}

function extractSimpleTableDataset(entry, headingRe, datasetKey, idPrefix, nameColRe, visibility = 'public') {
  if (!entry || !entry.text) return [];
  const ast = parseMarkdownAst(entry.text);
  const sec = headingRe ? ast.sections.find((s) => headingRe.test(s.heading)) : ast.sections[0];
  const tbl = sec?.blocks.find((b) => b.type === 'table')?.table;
  if (!tbl) return [];
  const nameKey = tbl.headers.find((h) => nameColRe.test(h)) || tbl.headers[0];
  return tbl.rows
    .map(({ record }) => {
      const name = stripInlineMarkdown(record[nameKey] || '');
      if (!name) return null;
      return attachDualKeyAliases(
        {
          id: slugifyId(idPrefix, name),
          name,
          columns: Object.fromEntries(tbl.headers.map((h) => [h, record[h] ?? ''])),
          queue_id: entry.meta.queue_id,
          source_gdoc_id: entry.meta.gdoc_id,
          canonical_path: entry.meta.canonical_path,
          visibility,
        },
        datasetKey
      );
    })
    .filter(Boolean);
}

/**
 * Extracts all Plane B structured datasets from loaded document entries.
 */
export function extractPlaneBEntities(docEntries = []) {
  const { species, speciesLineage } = extractSpeciesAndLineageRecords(docEntries);
  const archetypes = extractArchetypes(docEntries);
  const { factions, origins, occupations } = extractSociologicalPillars(docEntries);
  const skills = extractSkills(docEntries);
  const features = extractFeatures(docEntries);
  const disadvantages = extractDisadvantages(docEntries);
  const invocations = extractInvocations(docEntries);
  const philosophy = extractPhilosophy(docEntries);
  const world = extractWorlds(docEntries);
  const mechanics = extractMechanicsLaws(docEntries);

  const byPath = new Map(docEntries.map((d) => [d.meta.canonical_path, d]));
  const speciesSize = extractAllCanonicalSpeciesSizesFromDocs(docEntries, DEFAULT_SPECIES_SIZES);
  const { trait, traits } = buildCanonicalTraitDatasets(docEntries, ALL_SPECIES_TRAITS, ALL_PILLAR_TRAITS);
  const companions = extractSimpleTableDataset(
    byPath.get('architect/companions/99.Companion.FormPackages'),
    /form packages|summary/i,
    'companions',
    'companion_form',
    /form|package|name/i
  );

  const normalizePropertyDataset = (items = [], datasetKey) =>
    (items || []).map((item) =>
      attachDualKeyAliases(
        {
          ...item,
          visibility: item?.visibility || 'public',
        },
        datasetKey
      )
    );

  const hasAllMechaDocs =
    byPath.has('operator/economatrix/2.00.Mecha') &&
    byPath.has('operator/economatrix/2.00.Mecha.MilitaryAndAerospace') &&
    byPath.has('operator/economatrix/2.00.Mecha.NauticalAndWalkers');

  const mecha = hasAllMechaDocs
    ? extractAllCanonicalMechaFromDocs(docEntries, DEFAULT_MECHA)
    : normalizePropertyDataset(DEFAULT_MECHA, 'mecha');

  const weaponry = normalizePropertyDataset(DEFAULT_WEAPONRY, 'weaponry');
  const armoring = normalizePropertyDataset(DEFAULT_ARMORING, 'armoring');
  const gear = normalizePropertyDataset(DEFAULT_GEAR, 'gear');
  const augmentations = normalizePropertyDataset(DEFAULT_AUGMENTATIONS, 'augmentations');
  const other = normalizePropertyDataset(DEFAULT_OTHER_PROPERTY, 'other');
  const architecture = normalizePropertyDataset(DEFAULT_ARCHITECTURE, 'architecture');

  const datasets = {
    species,
    species_lineage: speciesLineage,
    archetypes,
    factions,
    origins,
    occupations,
    skills,
    features,
    disadvantages,
    invocations,
    philosophy,
    world,
    mechanics,
    ...(weaponry.length ? { weaponry } : {}),
    ...(armoring.length ? { armoring } : {}),
    ...(gear.length ? { gear } : {}),
    ...(augmentations.length ? { augmentations } : {}),
    ...(other.length ? { other } : {}),
    ...(mecha.length ? { mecha } : {}),
    ...(architecture.length ? { architecture } : {}),
    ...(trait.length ? { trait } : {}),
    ...(traits.length ? { traits } : {}),
    ...(speciesSize.length ? { species_size: speciesSize } : {}),
    ...(companions.length ? { companions } : {}),
  };

  return datasets;
}

/**
 * Loads cached Markdown files for manifest docs, compiles Plane A + Plane B,
 * and returns staged artifacts ready for `writeStagedPlanes` or inspection.
 */
export async function parseDocsToPlanes(
  docFiles = [],
  { manifestPath = DEFAULT_MANIFEST_PATH, cacheDir = DEFAULT_CACHE_DIR } = {}
) {
  let manifestDocs = docFiles;
  if (!manifestDocs || manifestDocs.length === 0) {
    const m = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
    manifestDocs = m.docs || [];
  }

  const loadedEntries = [];
  const planeAChunks = [];

  for (const docMeta of manifestDocs) {
    const localPath = docMeta.localPath || path.join(cacheDir, docMeta.cache_rel_path);
    const text = await fs.readFile(localPath, 'utf8');
    loadedEntries.push({ meta: docMeta, localPath, text });
    const chunks = emitPlaneAChunks(docMeta, text);
    planeAChunks.push(...chunks);
  }

  const planeBDatasets = extractPlaneBEntities(loadedEntries);
  const publicChunks = planeAChunks.filter((c) => c.visibility !== 'architect').length;
  const architectChunks = planeAChunks.length - publicChunks;

  const targetComparison = {};
  for (const [k, expected] of Object.entries(PHASE2_CANONICAL_TARGETS)) {
    const actual = (planeBDatasets[k] || []).length;
    targetComparison[k] = { expected, actual, match: actual === expected };
  }

  const summary = {
    ssot_version: '6.310',
    compiled_at: new Date().toISOString(),
    totalDocs: loadedEntries.length,
    planeAChunkCount: planeAChunks.length,
    planeAPublicChunks: publicChunks,
    planeAArchitectChunks: architectChunks,
    planeBCounts: Object.fromEntries(
      Object.entries(planeBDatasets).map(([k, arr]) => [k, arr.length])
    ),
    targetComparison,
    allTargetsMatched: Object.values(targetComparison).every((x) => x.match),
  };

  return { planeAChunks, planeBDatasets, summary };
}

/**
 * Writes compiled Plane A and Plane B outputs into `build/codex_staging/`.
 */
export async function writeStagedPlanes(
  { planeAChunks, planeBDatasets, summary },
  stagingDir = DEFAULT_STAGING_DIR
) {
  const datasetsDir = path.join(stagingDir, 'plane_b_datasets');
  await fs.mkdir(datasetsDir, { recursive: true });

  await fs.writeFile(
    path.join(stagingDir, 'plane_a_chunks.json'),
    JSON.stringify(planeAChunks, null, 2) + '\n',
    'utf8'
  );

  for (const [key, records] of Object.entries(planeBDatasets)) {
    await fs.writeFile(
      path.join(datasetsDir, `${key}.json`),
      JSON.stringify(records, null, 2) + '\n',
      'utf8'
    );
  }

  await fs.writeFile(
    path.join(stagingDir, 'compile_summary.json'),
    JSON.stringify(summary, null, 2) + '\n',
    'utf8'
  );

  return { stagingDir, summary };
}
