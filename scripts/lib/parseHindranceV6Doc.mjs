/**
 * @file parseHindranceV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 3 Chapter 1.09 Hindrance Directory modules:
 *   - 1.09.Physical.md (6 Physical & Sensory Hindrance families)
 *   - 1.09.MentalAndPsychological.md (11 Mental, Psychological & Metaphysical Hindrance families)
 *   - 1.09.SocialAndBackground.md (9 Social, Background & Resource Hindrance families)
 *
 * Reconciles all 26 Canonical Plane B Hindrances with complete untruncated descriptions,
 * severity tiers, tier costs, mechanics, LAW-34 cap-exemption flags, Part III field mitigations,
 * LAW-13/LAW-24 AP buy-off rules, and sanitized Folio modifiers.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import { enrichItemWithModifiers } from '../../src/engines/tangentModifierEngine.js';
import {
  parseMarkdownAst,
  slugifyId,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

export const HINDRANCE_V6_DOC_FILES = Object.freeze([
  {
    canonicalPath: 'operator/hindrances/1.09.Physical',
    relPath: 'docs/game_rules/operator/hindrances/1.09.Physical.md',
    domain: 'Physical',
    hLevel: 2,
  },
  {
    canonicalPath: 'operator/hindrances/1.09.MentalAndPsychological',
    relPath: 'docs/game_rules/operator/hindrances/1.09.MentalAndPsychological.md',
    domain: 'Mental & Psychological',
    hLevel: 2,
  },
  {
    canonicalPath: 'operator/hindrances/1.09.SocialAndBackground',
    relPath: 'docs/game_rules/operator/hindrances/1.09.SocialAndBackground.md',
    domain: 'Social & Background',
    hLevel: 3,
  },
]);

export const HINDRANCE_CANONICAL_TO_LEGACY_ALIASES = Object.freeze({
  'technologically impaired (low tech)': ['technologically impaired', 'disadvantage-technologically-impaired'],
  'metaphysically impaired (low meta)': ['metaphysically impaired', 'disadvantage-metaphysically-impaired'],
});

const BOGUS_HINDRANCE_MODIFIER_TARGET_RE =
  /^(?:you|your|and|the|a|an|that|this|all|or|for|with|from|to|until|if|unless|gain|take|start|spend|reduce|applies|suffers|cp\s+personal)\b/i;

const VALID_LONG_MODIFIER_TARGETS = new Set([
  'Physical Attribute (Strength, Agility, or Stamina)',
]);

/**
 * Filters out prose sentence fragments accidentally extracted as modifier targets while keeping
 * genuine skill, save, defense, initiative, karma pool, WS, and status condition targets.
 */
export function sanitizeHindranceModifiers(mods = []) {
  if (!Array.isArray(mods)) return [];
  return mods.filter((m) => {
    if (!m || typeof m !== 'object') return false;
    const target = String(m.target || '').trim();
    if (!target) return false;
    if (VALID_LONG_MODIFIER_TARGETS.has(target)) return true;
    if (target.length > 34) return false;
    if (BOGUS_HINDRANCE_MODIFIER_TARGET_RE.test(target) && !/^(?:all\s+checks|all\s+skills|all\s+actions)$/i.test(target)) {
      return false;
    }
    return true;
  });
}

export function normalizeHindranceLookupKey(rawName = '') {
  return String(rawName || '')
    .toLowerCase()
    .replace(/\*+/g, '')
    .replace(/['’"]/g, '')
    .replace(/^\d+\\?\.\s*/, '')
    .replace(/\((?:low\s+tech|low\s+meta)\)/gi, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function cleanHindranceText(raw = '', { preserveFormatting = false } = {}) {
  let text = String(raw || '')
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/\\?\[([A-Z0-9._-]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1');

  text = unescapeGdocMarkdown(text)
    .replace(/&nbsp;/gi, ' ')
    .replace(/\[\[+/g, '[')
    .replace(/\]\]+/g, ']')
    .replace(/\(\s*\[([^\]]+)\]\s*\)/g, '($1)')
    .replace(/[ \t]+\n/g, '\n');

  if (!preserveFormatting) {
    text = text
      .replace(/`([^`]*)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/[ \t]+/g, ' ');
  }

  return text
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function buildLegacyHindranceIndex(legacyItems = []) {
  const byKey = new Map();
  for (const item of legacyItems || []) {
    if (!item || typeof item !== 'object') continue;
    const keys = [
      String(item.id || '').toLowerCase().trim(),
      normalizeHindranceLookupKey(item.id),
      normalizeHindranceLookupKey(item.name),
      normalizeHindranceLookupKey(String(item.id || '').replace(/^(?:hindrance|disadvantage)[-_]/i, '')),
    ].filter(Boolean);
    for (const k of keys) {
      if (!byKey.has(k)) byKey.set(k, item);
    }
  }
  return byKey;
}

export function findLegacyHindrance(name = '', legacyIndex = new Map()) {
  const nameLower = String(name || '').trim().toLowerCase();
  const candidates = [
    normalizeHindranceLookupKey(name),
    ...(HINDRANCE_CANONICAL_TO_LEGACY_ALIASES[nameLower] || []).map((a) => normalizeHindranceLookupKey(a)),
  ].filter(Boolean);

  for (const key of candidates) {
    if (legacyIndex.has(key)) return legacyIndex.get(key);
  }
  return null;
}

function extractPart3CountermeasuresMap(rawText = '') {
  const ast = parseMarkdownAst(rawText);
  const map = new Map();

  for (const sec of ast.sections) {
    for (const block of sec.blocks) {
      if (block.type !== 'table' || !block.table) continue;
      const headers = block.table.headers || [];
      const famCol = headers.find((h) => /hindrance family/i.test(h));
      if (!famCol) continue;
      const mitCol = headers.find((h) => /mitigation|countermeasure|workaround/i.test(h));
      const buyCol = headers.find((h) => /buy-off/i.test(h));

      for (const { record } of block.table.rows) {
        const rawFam = cleanHindranceText(stripInlineMarkdown(record[famCol] || ''));
        const famName = rawFam.replace(/^\d+\.\s*/, '').replace(/\s*\([^)]*CP[^)]*\)\s*$/i, '').trim();
        if (!famName) continue;
        map.set(normalizeHindranceLookupKey(famName), {
          mitigation: cleanHindranceText(record[mitCol] || ''),
          buyoff_rule: cleanHindranceText(record[buyCol] || ''),
        });
      }
    }
  }

  // Fallback scan for split tables where a markdown table separator interrupted numbered rows (e.g. 1.09.Physical Part III rows 5-6)
  for (const line of String(rawText || '').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|')) continue;
    const cells = trimmed.split('|').slice(1, -1).map((c) => cleanHindranceText(stripInlineMarkdown(c)));
    if (cells.length < 3) continue;
    const rowMatch = cells[0].match(/^\d+\.\s+(.+?)(?:\s*\([^)]*CP[^)]*\))?$/i);
    if (!rowMatch) continue;
    const key = normalizeHindranceLookupKey(rowMatch[1]);
    if (key && !map.has(key)) {
      map.set(key, {
        mitigation: cells[1] || '',
        buyoff_rule: cells[2] || '',
      });
    }
  }

  return map;
}

function parseCpValueSummary(cpValueLine = '') {
  const clean = cleanHindranceText(cpValueLine, { preserveFormatting: false });
  const isCapExempt = /cap[-\s]?exempt|choice\s*bank/i.test(clean);

  // Extract explicit numeric CP tiers (e.g. "3 / 6 / 9 CP", "5 CP or 10 CP", "1 to 10 CP", "2+ CP (2 / 4 / 6 CP)")
  let tierCosts = [];
  const parenPart = clean.match(/\(([^)]*\d+\s*CP[^)]*)\)/i)?.[1];
  const scanTarget = /\d+\s*(?:\/|,)\s*\d+/.test(parenPart || '') ? parenPart : clean;

  if (/1\s+to\s+10\s*CP/i.test(clean)) {
    tierCosts = [1, 2, 3, 5, 7, 8, 10];
  } else {
    const matches = [...scanTarget.matchAll(/(\d+)\s*(?:\+)?\s*(?=CP|\s*\/|\s*or|\s*$|\s*\()/gi)];
    const nums = matches.map((m) => Number(m[1])).filter((n) => Number.isFinite(n) && n > 0 && n <= 30);
    tierCosts = [...new Set(nums)].sort((a, b) => a - b);
  }

  if (tierCosts.length === 0) {
    const fallbackMatches = [...clean.matchAll(/(\d+)\s*\+?\s*CP\b/gi)];
    tierCosts = [...new Set(fallbackMatches.map((m) => Number(m[1])).filter((n) => n > 0))].sort((a, b) => a - b);
  }
  if (tierCosts.length === 0) tierCosts = [2];

  const minRefund = tierCosts[0];
  let severity = '';
  if (isCapExempt) {
    severity = `Choice-Bank (${tierCosts.join(' / ')} CP Cap-Exempt)`;
  } else if (/variable/i.test(clean) || /1\s+to\s+10\s*CP/i.test(clean)) {
    severity = 'Variable (1–10 CP)';
  } else if (tierCosts.length === 1) {
    severity = `Fixed (${minRefund} CP)`;
  } else {
    severity = `Multi-Tier (${tierCosts.join(' / ')} CP)`;
  }

  return {
    cpLabel: clean.replace(/`+/g, '').trim(),
    isCapExempt,
    tierCosts,
    minRefund,
    severity,
  };
}

function parseSeverityTiersFromLines(blockLines = []) {
  const tiers = [];

  for (let i = 0; i < blockLines.length; i++) {
    const line = blockLines[i];
    const subMatch = line.match(/^\s{2,}[-*]\s+\*\*([^*]+?):?\*\*:?\s*(.*)$/);
    if (!subMatch) continue;

    const headerRaw = cleanHindranceText(subMatch[1]).replace(/:$/, '').trim();
    const restText = cleanHindranceText(subMatch[2], { preserveFormatting: true });

    // Match tier headings carrying a CP amount, e.g. "Minor (3 CP)", "Child (10 CP — ...)", "10 CP (-1 Tech Level...)", "1 to 2 CP"
    const cpInHeader = headerRaw.match(/(\d+)\s*CP\b/i);
    if (!cpInHeader) continue;

    // Collect nested "* Effect:" or third-level lines right underneath this tier bullet
    const detailLines = restText ? [restText] : [];
    for (let j = i + 1; j < blockLines.length; j++) {
      const nextLine = blockLines[j];
      if (/^[-*]\s+\*\*/.test(nextLine) || /^\s{2,}[-*]\s+\*\*/.test(nextLine)) {
        // Stop unless it is an indented Effect / sub-effect line at depth >= 4
        if (/^\s{4,}[-*]\s+/.test(nextLine)) {
          detailLines.push(cleanHindranceText(nextLine.trim().replace(/^[-*]\s+/, ''), { preserveFormatting: true }));
          continue;
        }
        break;
      }
      if (/^#{1,4}\s+/.test(nextLine)) break;
      const trimmed = nextLine.trim();
      if (trimmed) detailLines.push(cleanHindranceText(trimmed, { preserveFormatting: true }));
    }

    tiers.push({
      label: headerRaw.replace(/`+/g, '').trim(),
      cp: Number(cpInHeader[1]),
      text: detailLines.join(' ').trim(),
    });
  }

  return tiers;
}

function parseTopLevelHindranceBullets(blockLines = []) {
  const sections = [];
  let current = null;

  for (const line of blockLines) {
    const topMatch = line.match(/^[-*]\s+\*\*([^*]+?):?\*\*:?\s*(.*)$/);
    if (topMatch) {
      if (current) sections.push(current);
      current = {
        label: cleanHindranceText(topMatch[1]).replace(/:$/, '').trim(),
        rawLines: [topMatch[2] || ''],
      };
    } else if (current) {
      current.rawLines.push(line);
    }
  }
  if (current) sections.push(current);

  let cpValueLine = '';
  let subCategory = '';
  let description = '';
  const extraMechParts = [];

  for (const sec of sections) {
    const labelLower = sec.label.toLowerCase();
    const cleanedFormatted = cleanHindranceText(sec.rawLines.join('\n'), { preserveFormatting: true });
    const cleanedPlain = cleanHindranceText(sec.rawLines.join(' '), { preserveFormatting: false });

    if (labelLower.startsWith('cp value')) {
      cpValueLine = cleanedPlain;
    } else if (labelLower.startsWith('category')) {
      subCategory = cleanedPlain;
    } else if (labelLower.startsWith('description')) {
      // Preserve full prose + nested bullets cleanly, keeping intro paragraph separate from tier sub-bullets if appropriate
      const firstParaLines = [];
      for (const l of sec.rawLines) {
        if (/^\s{2,}[-*]\s+/.test(l)) break;
        if (l.trim()) firstParaLines.push(cleanHindranceText(l, { preserveFormatting: false }));
      }
      description = firstParaLines.join(' ').trim() || cleanedPlain;

      // Capture nested tier lines inside Description as mechanical tier rules too
      const subLines = sec.rawLines.filter((l) => /^\s{2,}[-*]\s+/.test(l));
      if (subLines.length > 0) {
        extraMechParts.push(
          '### Tiers & Effects\n' +
            subLines.map((l) => `- ${cleanHindranceText(l.trim().replace(/^[-*]\s+/, ''), { preserveFormatting: true })}`).join('\n')
        );
      }
    } else if (labelLower.startsWith('canonical ') || labelLower.startsWith('karmic debt')) {
      extraMechParts.push(`**${sec.label}:**\n${cleanedFormatted}`);
    } else if (labelLower.startsWith('mechanic')) {
      extraMechParts.push(cleanedFormatted);
    }
  }

  return {
    cpValueLine,
    subCategory,
    description,
    mechanic: extraMechParts.filter(Boolean).join('\n\n'),
  };
}

function buildHindranceBodyMarkdown({
  name,
  domain,
  subCategory,
  cpLabel,
  disadvantageType,
  description,
  mechanic,
  rules,
}) {
  const parts = [
    `# ${name}`,
    '',
    `**Category**: Hindrances & Disadvantages (${domain})  `,
    `**Disadvantage Type**: ${disadvantageType}  `,
    `**CP Granted**: ${cpLabel}  `,
    `**Classification**: ${subCategory || domain}`,
    '',
    '## Description',
    description || '',
    '',
    '## Mechanics & Severity',
    mechanic || description || '',
  ];

  if (rules) {
    parts.push('', '## Special Rules & Buy-Off', rules);
  }

  return parts.join('\n').trim();
}

function generateDefaultHindranceKeywords(name, domain, description, legacy = null) {
  const existingKw = String(legacy?.keywords || '').trim();
  const existingNeg = String(legacy?.negative_keywords || '').trim();
  if (existingKw && existingNeg) {
    return { keywords: existingKw, negative_keywords: existingNeg };
  }

  const stopWords = new Set(['character', 'suffers', 'granted', 'within', 'their', 'which', 'under', 'every', 'without', 'through']);
  const tokens = cleanHindranceText(`${name} ${description}`, { preserveFormatting: false })
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !stopWords.has(w));
  const uniqueTokens = [...new Set([name.toLowerCase(), 'hindrance', 'penalty', domain.toLowerCase(), ...tokens])].slice(0, 7);

  return {
    keywords: existingKw || uniqueTokens.join(', '),
    negative_keywords: existingNeg || 'perfection, flawless, unyielding, invulnerable',
  };
}

/**
 * Extracts all 26 Canonical Plane B Hindrances from loaded Stage 2 markdown doc entries
 * (or directly from `docs/game_rules/operator/hindrances/*.md` when `docEntries` is omitted).
 */
export function extractAllCanonicalHindrancesFromDocs(docEntries = null, legacyHindrances = []) {
  let entries = docEntries;
  if (!entries || entries.length === 0) {
    const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
    entries = HINDRANCE_V6_DOC_FILES.map((cfg) => ({
      meta: { canonical_path: cfg.canonicalPath, queue_id: undefined, gdoc_id: undefined },
      text: fs.readFileSync(path.join(rootDir, cfg.relPath), 'utf8'),
    }));
  }

  const byPath = new Map(entries.map((e) => [e?.meta?.canonical_path, e]));
  const legacyIndex = buildLegacyHindranceIndex(legacyHindrances);
  const results = [];

  for (const cfg of HINDRANCE_V6_DOC_FILES) {
    const entry = byPath.get(cfg.canonicalPath);
    if (!entry?.text) continue;

    const rawText = entry.text.replace(/\r\n/g, '\n');
    const lines = rawText.split('\n');
    const part3Map = extractPart3CountermeasuresMap(rawText);
    const headingRe = new RegExp(`^#{${cfg.hLevel}}\\s+(.+?)\\s*$`);

    for (let i = 0; i < lines.length; i++) {
      const hm = lines[i].match(headingRe);
      if (!hm) continue;

      const rawHeading = cleanHindranceText(hm[1]);
      const nameMatch = rawHeading.match(/^\d+\.\s+(.+)$/);
      if (!nameMatch) continue;
      const name = nameMatch[1].trim();

      const blockLines = [];
      for (let j = i + 1; j < lines.length; j++) {
        if (/^#{1,3}\s+/.test(lines[j])) {
          const nextLevel = lines[j].match(/^#+/)[0].length;
          if (nextLevel <= cfg.hLevel) break;
        }
        blockLines.push(lines[j]);
      }

      const parsed = parseTopLevelHindranceBullets(blockLines);
      const cpMeta = parseCpValueSummary(parsed.cpValueLine);
      const severityTiers = parseSeverityTiersFromLines(blockLines);
      const normKey = normalizeHindranceLookupKey(name);
      const part3 = part3Map.get(normKey) || { mitigation: '', buyoff_rule: '' };
      const legacy = findLegacyHindrance(name, legacyIndex);

      const disadvantageType = cpMeta.isCapExempt ? 'Choice-Bank Hindrance (Cap-Exempt)' : 'Personal Hindrance';
      const capSummary = cpMeta.isCapExempt
        ? 'LAW-34 Choice-Bank Exemption: Grants +10 / +20 / +30 CP and is 100% exempt from the +10 CP Personal Hindrance creation cap.'
        : 'LAW-26 / LAW-24 Governance: Personal Hindrances are capped at +10 CP cumulative creation bonus (+15 CP solely in tragic campaigns); post-creation buy-off costs 1 AP per 1 CP actually gained.';

      const rules = [
        capSummary,
        part3.mitigation ? `**Field Mitigation:** ${part3.mitigation}` : '',
        part3.buyoff_rule ? `**Permanent Buy-Off (LAW-24):** ${part3.buyoff_rule}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');

      const mechanic = parsed.mechanic || parsed.description;
      const { keywords, negative_keywords } = generateDefaultHindranceKeywords(
        name,
        cfg.domain,
        parsed.description,
        legacy
      );

      const body = buildHindranceBodyMarkdown({
        name,
        domain: cfg.domain,
        subCategory: parsed.subCategory || cfg.domain,
        cpLabel: cpMeta.cpLabel || `${cpMeta.minRefund} CP`,
        disadvantageType,
        description: parsed.description,
        mechanic,
        rules,
      });

      const baseRecord = {
        id: slugifyId('hindrance', name),
        ...(legacy?.id ? { v5_id: legacy.id } : {}),
        code: legacy?.code || slugifyId('', name),
        name,
        category: 'disadvantages',
        domain: cfg.domain,
        sub_category: parsed.subCategory || cfg.domain,
        disadvantage_type: disadvantageType,
        classification: cfg.domain,
        type: cfg.domain,
        severity: cpMeta.severity,
        cp_label: cpMeta.cpLabel,
        cp_granted_label: cpMeta.cpLabel,
        cp_refund: cpMeta.minRefund,
        refundCP: cpMeta.minRefund,
        refundBP: cpMeta.minRefund,
        cp_granted: cpMeta.minRefund,
        cp: -cpMeta.minRefund,
        bp: -cpMeta.minRefund,
        costs: { cp: -cpMeta.minRefund, bp: -cpMeta.minRefund },
        cap_exempt: cpMeta.isCapExempt,
        severity_tiers: severityTiers,
        tier_costs: cpMeta.tierCosts,
        prerequisite: 'None',
        desc: parsed.description,
        description: parsed.description,
        mechanic,
        mechanics: mechanic,
        mitigation: part3.mitigation,
        buyoff_rule: part3.buyoff_rule,
        rules,
        special_rules: rules,
        modifiers: Array.isArray(legacy?.modifiers) && legacy.modifiers.length > 0 ? legacy.modifiers : [],
        keywords,
        negative_keywords,
        body,
        full_text: body,
        queue_id: entry.meta?.queue_id,
        source_gdoc_id: entry.meta?.gdoc_id,
        canonical_path: cfg.canonicalPath,
        source_doc: cfg.canonicalPath,
        schema_version: 'v6.309',
        visibility: 'public',
      };

      const enriched = enrichItemWithModifiers(baseRecord, legacy || {});
      const cleanMods = sanitizeHindranceModifiers(
        Array.isArray(enriched?.modifiers) && enriched.modifiers.length > 0
          ? enriched.modifiers
          : baseRecord.modifiers
      );
      const validModDescSet = new Set(cleanMods.map((m) => String(m.description || '').toLowerCase()).filter(Boolean));
      const cleanNotesList = (Array.isArray(enriched?.notesList) ? enriched.notesList : []).filter((line) => {
        const str = String(line || '');
        if (!/^\[(?:Modifier|Penalty)\]/i.test(str)) return true;
        if (cleanMods.length === 0) return false;
        return cleanMods.some(
          (m) =>
            (m.description && str.toLowerCase().includes(String(m.description).toLowerCase())) ||
            (m.target && str.toLowerCase().includes(String(m.target).toLowerCase()))
        );
      });

      results.push(
        attachDualKeyAliases(
          {
            ...baseRecord,
            modifiers: cleanMods,
            notes: cleanNotesList.join('\n'),
            notesList: cleanNotesList,
          },
          'disadvantages'
        )
      );
    }
  }

  return results;
}
