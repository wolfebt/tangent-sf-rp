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
  philosophy: 20,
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
      const curTrim = lines[i].trim();
      if (!curTrim || /^(?:#{1,6}\s+|\||```|>|(?:[\*\-]|\d+\.)\s+)/.test(curTrim)) {
        break;
      }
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

  for (const entry of docEntries) {
    if (!entry.text) continue;
    const ast = parseMarkdownAst(entry.text);
    const fields = extractBulletFields(entry.text);
    const h1 = ast.sections.find((s) => s.level === 1)?.heading || entry.meta.name;

    if (
      entry.meta.canonical_path === 'operator/1.03 SPECIES' ||
      LINEAGE_HUB_BASENAMES.has(entry.meta.name)
    ) {
      const cleanName = h1.replace(/^1\.03\.?/i, '').split('—')[0].trim() || entry.meta.name;
      speciesLineage.push(
        attachDualKeyAliases(
          {
            id: slugifyId('lineage', entry.meta.name),
            name: cleanName,
            full_title: h1,
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: entry.meta.canonical_path,
            cp: parseIntegerFromText(findMatchingValue(fields, /cp cost|straight-cp/i)),
            focus_statement: findMatchingValue(fields, /focus statement/i),
            description: extractSectionText(ast, /overview|heritage|description/i).slice(0, 1200),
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

      const cleanTitle = h1.replace(/^\*+\s*/, '').replace(/^1\.03\.[^\s]+\s*—\s*/i, '').trim() || entry.meta.name;
      const lineageFolder = entry.meta.canonical_path.split('/')[2] || 'xeno';
      const attrRaw = findMatchingValue(fields, /ability modifiers|attribute modifiers/i) || matrixRow?.['Attribute Modifiers (+5 CP / -5 CP)'] || '';

      species.push(
        attachDualKeyAliases(
          {
            id: slugifyId('species', entry.meta.name),
            name: cleanTitle,
            lineage: lineageFolder,
            ancestral_lineage: findMatchingValue(fields, /ancestral lineage/i),
            classification: findMatchingValue(fields, /^classification$/i) || 'Humanoid',
            size: findMatchingValue(fields, /^size$/i) || 'Medium',
            movement: findMatchingValue(fields, /^movement$/i),
            homeworld: findMatchingValue(fields, /^homeworld$/i),
            stigma: findMatchingValue(fields, /^stigma$/i),
            tech_level: findMatchingValue(fields, /^tech level$/i),
            meta_level: findMatchingValue(fields, /^meta level$/i),
            cp: cpVal ?? 0,
            attributes: extractAttributeModsMap(attrRaw),
            species_skills_raw: findMatchingValue(fields, /^skills/i),
            species_features: splitListValues(findMatchingValue(fields, /^species features/i)),
            recommended_features: splitListValues(findMatchingValue(fields, /^recommended features/i)),
            recommended_feature_discount_cp: 1,
            description: extractSectionText(ast, /canonical .* profile|unabridged description/i).slice(0, 1200),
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

  for (const entry of docEntries) {
    if (!divisionFiles.has(entry.meta.canonical_path) || !entry.text) continue;
    const ast = parseMarkdownAst(entry.text);
    const division = path.basename(entry.meta.canonical_path).replace('1.02.', '');

    // Build Part II detail lookup keyed by number prefix (e.g. "01", "26", "51", "76")
    const part2ByNum = new Map();
    for (const sec of ast.sections) {
      const m = sec.heading.match(/^(\d{2,3})\.\s+([^\[]+)/);
      if (m) {
        const num = String(Number(m[1])).padStart(2, '0');
        const fields = extractBulletFields(sec.blocks.map((b) => b.text).join('\n'));
        part2ByNum.set(num, {
          core_concept: findMatchingValue(fields, /core concept/i),
          recommended_factions: splitListValues(findMatchingValue(fields, /recommended factions/i)),
          recommended_origins: splitListValues(findMatchingValue(fields, /recommended origins/i)),
          recommended_occupations: splitListValues(findMatchingValue(fields, /recommended occupations/i)),
          tactical_role: findMatchingValue(fields, /tactical role/i),
          summary: sec.blocks[0]?.type === 'paragraph' ? stripInlineMarkdown(sec.blocks[0].text) : '',
        });
      }
    }

    const part1Idx = ast.sections.findIndex((s) => /Part I\b/i.test(s.heading));
    if (part1Idx === -1) continue;
    const tblSec = ast.sections.slice(part1Idx).find((s) => s.blocks.some((b) => b.type === 'table'));
    const tbl = tblSec?.blocks.find((b) => b.type === 'table')?.table;
    if (!tbl) continue;

    for (const { record } of tbl.rows) {
      const numRaw = record['#'] || record['# (Div #)'] || '';
      const numMatch = numRaw.match(/\d+/);
      const archNum = numMatch ? String(Number(numMatch[0])).padStart(2, '0') : '';
      const name = stripInlineMarkdown(record['Archetype'] || '');
      if (!name) continue;

      const attrRaw = record['Attributes (+3 Pri / +2 Sec)'] || '';
      const [priAttr = '', secAttr = ''] = attrRaw.split('/').map((s) => s.trim());
      const essKey = Object.keys(record).find((k) => /Essential Skills/i.test(k));
      const supKey = Object.keys(record).find((k) => /Supporting Skills/i.test(k));
      const sigKey = Object.keys(record).find((k) => /Signature Features/i.test(k));
      const detail = part2ByNum.get(archNum) || {};

      archetypes.push(
        attachDualKeyAliases(
          {
            id: slugifyId('archetype', name),
            archetype_number: Number(archNum || 0),
            name,
            division,
            cp: 80,
            is_optional_guidance: true,
            primary_attribute: priAttr,
            secondary_attribute: secAttr,
            essential_skills: splitListValues(record[essKey] || ''),
            supporting_skills: splitListValues(record[supKey] || ''),
            signature_features: splitListValues(record[sigKey] || ''),
            ...detail,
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

  return archetypes;
}

function extractSociologicalPillars(docEntries) {
  const factions = [];
  const origins = [];
  const occupations = [];

  for (const entry of docEntries) {
    if (!entry.text) continue;
    const p = entry.meta.canonical_path;
    const ast = parseMarkdownAst(entry.text);
    const fields = extractBulletFields(entry.text);
    const h1 = ast.sections.find((s) => s.level === 1)?.heading || entry.meta.name;

    if (p.startsWith('operator/factions/') && p !== 'operator/1.04 FACTIONS') {
      const name = h1.replace(/^1\.04\.[^\s]+\s*—\s*/i, '').replace(/\([^)]*WS[^)]*\)\s*$/i, '').trim();
      const wsRaw = findMatchingValue(fields, /wealth score|euft starting/i) || h1;
      factions.push(
        attachDualKeyAliases(
          {
            id: slugifyId('faction', entry.meta.name),
            name,
            designation: findMatchingValue(fields, /official designation/i) || name,
            archetype: findMatchingValue(fields, /^archetype$/i),
            is_secondary: p.includes('/secondary/'),
            ws_modifier: parseIntegerFromText(wsRaw) ?? 0,
            free_skill_ranks: 20,
            free_background_traits: 2,
            recommended_feature_discount_cp: 1,
            cp: 0,
            faction_traits_raw: findMatchingValue(fields, /two free faction traits/i),
            recommended_features: splitListValues(findMatchingValue(fields, /recommended features/i)),
            description: extractSectionText(ast, /detailed faction description|overview/i).slice(0, 1200),
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: p,
            visibility: 'public',
          },
          'factions'
        )
      );
    } else if (p.startsWith('operator/origins/')) {
      const name =
        findMatchingValue(fields, /origin classification/i).replace(/^\d+\.\s*/, '').split('(')[0].trim() ||
        entry.meta.name.replace(/^1\.05\./, '');
      const wsRaw = findMatchingValue(fields, /wealth score/i) || h1;
      origins.push(
        attachDualKeyAliases(
          {
            id: slugifyId('origin', name),
            name,
            ws_modifier: parseIntegerFromText(wsRaw) ?? 0,
            free_skill_ranks: 20,
            free_background_traits: 2,
            recommended_feature_discount_cp: 1,
            cp: 0,
            overview: findMatchingValue(fields, /planetary upbringing overview/i),
            description: extractSectionText(ast, /executive summary|profile/i).slice(0, 1200),
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: p,
            visibility: 'public',
          },
          'origins'
        )
      );
    } else if (p.startsWith('operator/occupations/')) {
      const name =
        findMatchingValue(fields, /occupation designation/i).replace(/^\d+\.\s*/, '').split('(')[0].trim() ||
        entry.meta.name.replace(/^1\.06\./, '');
      const wsRaw = findMatchingValue(fields, /base wealth score|euft base wealth/i) || h1;
      occupations.push(
        attachDualKeyAliases(
          {
            id: slugifyId('occupation', name),
            name,
            base_ws: parseIntegerFromText(wsRaw) ?? 0,
            free_skill_ranks: 20,
            free_background_traits: 2,
            recommended_feature_discount_cp: 1,
            cp: 0,
            description: extractSectionText(ast, /sociological career/i).slice(0, 1200),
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
  const baseSkillDocs = new Map([
    ['operator/skills/1.07.Physical', { macro: 'Physical', hLevel: 2 }],
    ['operator/skills/1.07.Mental.Core', { macro: 'Mental (Core)', hLevel: 2 }],
    ['operator/skills/1.07.Mental.Knowledge', { macro: 'Mental (Knowledge)', hLevel: 2 }],
    ['operator/skills/1.07.Mental.Knowledge.N_T', { macro: 'Mental (Knowledge)', hLevel: 2 }],
    ['operator/skills/1.07.Mental.Vocation.A_C', { macro: 'Mental (Vocation)', hLevel: 2 }],
    ['operator/skills/1.07.Mental.Vocation.C_G', { macro: 'Mental (Vocation)', hLevel: 2 }],
    ['operator/skills/1.07.Mental.Vocation.H_W', { macro: 'Mental (Vocation)', hLevel: 2 }],
    ['operator/skills/1.07.Social.Manipulation', { macro: 'Social (Manipulation)', hLevel: 2 }],
    ['operator/skills/1.07.Social.Expression', { macro: 'Social (Expression)', hLevel: 2 }],
    ['operator/skills/1.07.Social.Expression.O_W', { macro: 'Social (Expression)', hLevel: 2 }],
    ['operator/skills/1.07.Combat', { macro: 'Combat', hLevel: 3 }],
  ]);

  for (const entry of docEntries) {
    if (!entry.text) continue;
    const cfg = baseSkillDocs.get(entry.meta.canonical_path);
    if (cfg) {
      const ast = parseMarkdownAst(entry.text);
      for (const sec of ast.sections) {
        if (sec.level !== cfg.hLevel) continue;
        const m = sec.heading.match(/^\d+\.\s+(.+)$/);
        if (!m) continue;
        const rawTitle = m[1].trim();
        // Format canonical Vocation / Knowledge prefix if parenthetical tag exists
        const parenMatch = rawTitle.match(/^([^(]+)\s*\(([^)]+)\)$/);
        let canonicalName = rawTitle;
        if (parenMatch) {
          const inner = parenMatch[2].trim();
          canonicalName = inner.includes(':')
            ? inner.replace(/^(Knowledge|Vocation|Combat|Expression|Manipulation):\s*/i, (_, prefix) =>
                prefix === 'Knowledge' || prefix === 'Vocation' ? `${prefix} (` : ''
              )
            : rawTitle;
          if (/^(Knowledge|Vocation)\s+\([^)]+$/.test(canonicalName)) {
            canonicalName += ')';
          }
          if (/^(Combat|Expression|Manipulation):/i.test(inner)) {
            canonicalName = parenMatch[1].trim();
          }
        }
        const fields = extractBulletFields(sec.blocks.map((b) => b.text).join('\n'));
        skills.push(
          attachDualKeyAliases(
            {
              id: slugifyId('skill', canonicalName),
              name: canonicalName,
              raw_heading: rawTitle,
              category: cfg.macro,
              governing_attribute: findMatchingValue(fields, /governing attribute|key ability/i),
              cp_per_rank: 1,
              creation_cap_rank: 11,
              max_base_rank: 20,
              max_specialized_rank: 30,
              description: sec.blocks.map((b) => stripInlineMarkdown(b.text)).join('\n').slice(0, 600),
              queue_id: entry.meta.queue_id,
              source_gdoc_id: entry.meta.gdoc_id,
              canonical_path: entry.meta.canonical_path,
              visibility: 'public',
            },
            'skills'
          )
        );
      }
      continue;
    }

    if (entry.meta.canonical_path === 'operator/skills/1.07.Metaphysics') {
      const ast = parseMarkdownAst(entry.text);
      const seenMeta = new Set();
      let inSectionB = false;
      for (const sec of ast.sections) {
        if (sec.level === 2 && /Section B/i.test(sec.heading)) inSectionB = true;
        if (sec.level === 2 && /Section C/i.test(sec.heading)) inSectionB = false;
        if (sec.level === 3 && /^1\.\s+Attune\b/i.test(sec.heading)) {
          seenMeta.add('Attune');
          skills.push(
            attachDualKeyAliases(
              {
                id: slugifyId('skill', 'Attune'),
                name: 'Attune',
                category: 'Metafocus',
                governing_attribute: 'Wisdom (WIS)',
                cp_per_rank: 1,
                creation_cap_rank: 11,
                queue_id: entry.meta.queue_id,
                source_gdoc_id: entry.meta.gdoc_id,
                canonical_path: entry.meta.canonical_path,
                visibility: 'public',
              },
              'skills'
            )
          );
        }
        if (inSectionB && sec.level === 3) {
          const dm = sec.heading.match(/^\d+\.\s+(.+)$/);
          if (dm && !seenMeta.has(dm[1].trim())) {
            const discName = `Discipline: ${dm[1].trim()}`;
            seenMeta.add(dm[1].trim());
            const fields = extractBulletFields(sec.blocks.map((b) => b.text).join('\n'));
            skills.push(
              attachDualKeyAliases(
                {
                  id: slugifyId('skill', `meta_${dm[1].trim()}`),
                  name: discName,
                  category: 'Metafocus',
                  foci: splitListValues(findMatchingValue(fields, /^foci$/i)),
                  governing_attribute: 'INT / WIS / CHA',
                  cp_per_rank: 1,
                  queue_id: entry.meta.queue_id,
                  source_gdoc_id: entry.meta.gdoc_id,
                  canonical_path: entry.meta.canonical_path,
                  visibility: 'public',
                },
                'skills'
              )
            );
          }
        }
      }
    }
  }

  return skills;
}

function extractFeatures(docEntries) {
  const features = [];
  const masterFiles = new Map([
    ['operator/features/1.08.AbilityFeatures', { tableRe: /Table 1\.08\.01-A/i, category: 'Ability' }],
    ['operator/features/1.08.CombatFeatures', { tableRe: /Table 1\.08\.02-A/i, category: 'Combat' }],
    ['operator/features/1.08.DisciplineFeatures', { tableRe: /Table 1\.08\.04-A/i, category: 'Discipline' }],
    ['operator/features/1.08.GeneralFeatures', { tableRe: /Table 1\.08\.05-A/i, category: 'General' }],
    ['operator/features/1.08.KarmaFeatures', { tableRe: /Table 1\.08\.07-A/i, category: 'Karma' }],
    ['operator/features/1.08.SkillFeatures', { tableRe: /Table 1\.08\.08-A/i, category: 'Skill' }],
    ['operator/features/1.08.SpecialFeatures', { tableRe: /Table 1\.08\.10-A/i, category: 'Special' }],
  ]);

  const seenNames = new Set();

  for (const entry of docEntries) {
    const cfg = masterFiles.get(entry.meta.canonical_path);
    if (!cfg || !entry.text) continue;

    const ast = parseMarkdownAst(entry.text);
    const startIdx = ast.sections.findIndex((s) => cfg.tableRe.test(s.heading));
    if (startIdx === -1) continue;

    // Look in the matched section (and immediate Table B subheading if DisciplineFeatures) for first Feature Name table
    const searchSlice = ast.sections.slice(startIdx, startIdx + 3);
    let targetTable = null;
    for (const s of searchSlice) {
      const tblBlock = s.blocks.find(
        (b) => b.type === 'table' && b.table && b.table.headers.some((h) => /feature name/i.test(h))
      );
      if (tblBlock) {
        targetTable = tblBlock.table;
        break;
      }
    }
    if (!targetTable) continue;

    for (const { record } of targetTable.rows) {
      const nameKey = targetTable.headers.find((h) => /feature name/i.test(h));
      const preKey = targetTable.headers.find((h) => /prerequisite/i.test(h));
      const benKey = targetTable.headers.find((h) => /benefit|effect/i.test(h));
      const spKey = targetTable.headers.find((h) => /special|notes|module/i.test(h));

      const rawName = stripInlineMarkdown(record[nameKey] || '');
      if (!rawName || seenNames.has(rawName.toLowerCase())) continue;
      seenNames.add(rawName.toLowerCase());

      const specialNotes = record[spKey] || '';
      const isApex = /\bapex\b|6\s*cp/i.test(specialNotes);

      features.push(
        attachDualKeyAliases(
          {
            id: slugifyId('feat', rawName),
            name: rawName,
            category: cfg.category,
            cp: isApex ? 6 : 3,
            recommended_cp: isApex ? 5 : 2,
            prerequisites: record[preKey] || 'None',
            effect: record[benKey] || '',
            special: specialNotes,
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: entry.meta.canonical_path,
            visibility: 'public',
          },
          'features'
        )
      );
    }
  }

  return features;
}

function extractDisadvantages(docEntries) {
  const disadvantages = [];
  const docCfg = new Map([
    ['operator/hindrances/1.09.Physical', { domain: 'Physical', hLevel: 2 }],
    ['operator/hindrances/1.09.MentalAndPsychological', { domain: 'Mental & Psychological', hLevel: 2 }],
    ['operator/hindrances/1.09.SocialAndBackground', { domain: 'Social & Background', hLevel: 3 }],
  ]);

  for (const entry of docEntries) {
    const cfg = docCfg.get(entry.meta.canonical_path);
    if (!cfg || !entry.text) continue;
    const ast = parseMarkdownAst(entry.text);

    for (const sec of ast.sections) {
      if (sec.level !== cfg.hLevel) continue;
      const m = sec.heading.match(/^\d+\.\s+(.+)$/);
      if (!m) continue;
      const name = m[1].trim();
      const bodyText = sec.blocks.map((b) => stripInlineMarkdown(b.text)).join('\n');
      const cpMatch = bodyText.match(/(\+?\d+)\s*(?:to\s*\+?\d+)?\s*CP\b/i);
      const cpRefund = cpMatch ? Number(cpMatch[1].replace('+', '')) : 2;
      const capExempt = /cap[-\s]?exempt|exempt from the \+10 CP/i.test(bodyText);

      disadvantages.push(
        attachDualKeyAliases(
          {
            id: slugifyId('hindrance', name),
            name,
            domain: cfg.domain,
            cp: -Math.abs(cpRefund),
            cp_refund: Math.abs(cpRefund),
            cap_exempt: capExempt,
            description: bodyText.slice(0, 800),
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: entry.meta.canonical_path,
            visibility: 'public',
          },
          'disadvantages'
        )
      );
    }
  }

  return disadvantages;
}

function extractInvocations(docEntries) {
  const invocations = [];
  const seen = new Set();

  for (const entry of docEntries) {
    if (!entry.meta.canonical_path.startsWith('operator/metaphysics/') || !entry.text) continue;
    if (entry.meta.name.includes('SensoryManifestations')) continue;

    const discipline = entry.meta.name.replace(/^4\.00\./, '').trim();
    const ast = parseMarkdownAst(entry.text);

    for (const sec of ast.sections) {
      if (sec.level < 2 || sec.level > 3) continue;
      const m = sec.heading.match(/^\d+\.\s+(.+)$/);
      if (!m) continue;
      const name = m[1].trim();
      const focusParent = sec.headingPath.find((h) => /^[IVX]+\.\s+/.test(h)) || discipline;
      const key = `${discipline.toLowerCase()}::${name.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const blockText = sec.blocks.map((b) => stripInlineMarkdown(b.text)).join('\n');
      const fields = extractBulletFields(sec.blocks.map((b) => b.text).join('\n'));
      const crMatch = blockText.match(/\bCR\s*(\d+)/i);
      const essMatch = blockText.match(/(\d+)\s*Essence\b/i);

      invocations.push(
        attachDualKeyAliases(
          {
            id: slugifyId('inv', `${discipline}_${name}`),
            name,
            discipline,
            focus: focusParent.replace(/^[IVX]+\.\s+/, '').replace(/\s*Invocations$/i, '').trim(),
            cr: crMatch ? Number(crMatch[1]) : 15,
            essence_cost: essMatch ? Number(essMatch[1]) : 1,
            karma_cost: 0,
            overchannel_burn_per_essence: 2,
            range: findMatchingValue(fields, /^range$/i),
            duration: findMatchingValue(fields, /^duration$/i),
            saving_throw: findMatchingValue(fields, /saving throw|defense|save/i),
            description: blockText.slice(0, 900),
            queue_id: entry.meta.queue_id,
            source_gdoc_id: entry.meta.gdoc_id,
            canonical_path: entry.meta.canonical_path,
            visibility: 'public',
          },
          'invocations'
        )
      );
    }
  }

  return invocations;
}

function extractPhilosophy(docEntries) {
  const entry = docEntries.find((d) => d.meta.canonical_path === 'architect/metaphysics/04.TheResonance');
  if (!entry || !entry.text) return [];
  const ast = parseMarkdownAst(entry.text);
  const matrixSec = ast.sections.find((s) => /2\.2\.1\./.test(s.heading));
  const tbl = matrixSec?.blocks.find((b) => b.type === 'table')?.table;
  if (!tbl) return [];

  return tbl.rows
    .map(({ record }) => {
      const nameKey = tbl.headers.find((h) => /doctrine|theology/i.test(h));
      const facKey = tbl.headers.find((h) => /faction|adherents/i.test(h));
      const tenKey = tbl.headers.find((h) => /tenet/i.test(h));
      const oriKey = tbl.headers.find((h) => /orientation|governance/i.test(h));
      const name = stripInlineMarkdown(record[nameKey] || '');
      if (!name) return null;

      return attachDualKeyAliases(
        {
          id: slugifyId('philosophy', name),
          name,
          adherents: record[facKey] || '',
          core_tenet: record[tenKey] || '',
          resonance_orientation: record[oriKey] || '',
          queue_id: entry.meta.queue_id,
          source_gdoc_id: entry.meta.gdoc_id,
          canonical_path: entry.meta.canonical_path,
          visibility: 'public',
        },
        'philosophy'
      );
    })
    .filter(Boolean);
}

function extractWorlds(docEntries) {
  const entry = docEntries.find((d) => d.meta.canonical_path === 'architect/planetary/04.00.StarAtlasAndGazetteer');
  if (!entry || !entry.text) return [];
  const ast = parseMarkdownAst(entry.text);
  const gazSec = ast.sections.find((s) => /II\.\s*MASTER 43-WORLD TWP GAZETTEER/i.test(s.heading));
  const tbl = gazSec?.blocks.find((b) => b.type === 'table')?.table;
  if (!tbl) return [];

  return tbl.rows
    .map(({ record }) => {
      const name = stripInlineMarkdown(record['World / Megastructure'] || '');
      if (!name) return null;
      const twp = stripInlineMarkdown(record['9-Digit TWP String'] || '');
      const twpParts = twp.split(':').map((p) => p.trim());
      const tlVal = twpParts[7] !== undefined ? Number(twpParts[7]) : null;
      const mlVal = twpParts[8] !== undefined ? Number(twpParts[8]) : null;
      const lawVal = twpParts[6] !== undefined ? Number(twpParts[6]) : null;
      const tradeTags = splitListValues(record['Derived Trade Codes'] || '');
      const capStr = record['Native Market Cap (LAW-56)'] || '';
      const capCr = parseIntegerFromText(capStr) ?? (tlVal !== null && !Number.isNaN(tlVal) ? tlVal * 5 + 10 : null);

      return attachDualKeyAliases(
        {
          id: slugifyId('world', name),
          name,
          controlling_polity: record['Controlling Polity / Sector'] || '',
          twp,
          tech_level: tlVal,
          meta_level: mlVal,
          law_level: lawVal,
          gravity_biome: record['Gravity & Primary Biome / Chassis'] || '',
          trade_tags: tradeTags,
          market_cap_cr: capCr,
          market_cap_label: capStr,
          queue_id: entry.meta.queue_id,
          source_gdoc_id: entry.meta.gdoc_id,
          canonical_path: entry.meta.canonical_path,
          visibility: 'public',
        },
        'world'
      );
    })
    .filter(Boolean);
}

function extractMechanicsLaws(docEntries) {
  const entry = docEntries.find((d) => d.meta.canonical_path === '00.02 BASTION CORE FORMULAS & ERRATA ENGINE');
  if (!entry || !entry.text) return [];
  const ast = parseMarkdownAst(entry.text);
  const rules = [];
  const seen = new Set();

  for (const sec of ast.sections) {
    for (const blk of sec.blocks) {
      if (blk.type !== 'table' || !blk.table) continue;
      const tbl = blk.table;
      if (tbl.headers.some((h) => /^Rule #$/i.test(h))) {
        for (const { record } of tbl.rows) {
          const num = record['Rule #'] || '';
          const domain = record['Domain'] || '';
          if (!domain) continue;
          const id = slugifyId('mech_rule', `${num}_${domain}`);
          if (seen.has(id)) continue;
          seen.add(id);
          rules.push(
            attachDualKeyAliases(
              {
                id,
                rule_number: parseIntegerFromText(num),
                name: domain,
                formula: record['Canonical Formula / Rule'] || '',
                prohibited: record['Prohibited Legacy Terms'] || '',
                queue_id: entry.meta.queue_id,
                source_gdoc_id: entry.meta.gdoc_id,
                canonical_path: entry.meta.canonical_path,
                visibility: 'public',
              },
              'mechanics'
            )
          );
        }
      } else if (tbl.headers.some((h) => /^Formula$/i.test(h) || /^Domain$/i.test(h))) {
        const nameKey = tbl.headers.find((h) => /domain|formula/i.test(h));
        for (const { record } of tbl.rows) {
          const name = record['Domain'] || record[nameKey] || '';
          if (!name) continue;
          const id = slugifyId('mech_formula', name);
          if (seen.has(id)) continue;
          seen.add(id);
          rules.push(
            attachDualKeyAliases(
              {
                id,
                name,
                formula: record['Deterministic Formula / Equation'] || record['Canonical Formula / Rule'] || '',
                summary: record['Mathematical Governance'] || '',
                queue_id: entry.meta.queue_id,
                source_gdoc_id: entry.meta.gdoc_id,
                canonical_path: entry.meta.canonical_path,
                visibility: 'public',
              },
              'mechanics'
            )
          );
        }
      }
    }
  }
  return rules;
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
  const speciesSize = extractSimpleTableDataset(
    byPath.get('operator/1.10 SCALING'),
    /size.*table|14-tier|universal size/i,
    'species_size',
    'size',
    /size|category|tier/i
  );
  const companions = extractSimpleTableDataset(
    byPath.get('architect/companions/99.Companion.FormPackages'),
    /form packages|summary/i,
    'companions',
    'companion_form',
    /form|package|name/i
  );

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
    ssot_version: '6.309',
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
