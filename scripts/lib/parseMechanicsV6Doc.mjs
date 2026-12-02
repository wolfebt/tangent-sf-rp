/**
 * @file parseMechanicsV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for the 12 Mandatory Mechanical Normalization Rules
 * in `docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md` (queue Q-001).
 *
 * Joins Part I (Alignment & Summary Matrix Table, Rule 01–Rule 12) with Part II Section I
 * (The 12 Mandatory Mechanical Normalization Rules, Rules 1–12), preserving exact `mech_rule_*` IDs
 * while hydrating `summary`, `description`, `rules_text`, `body`, `full_text`, `keywords`, and `negative_keywords`.
 */

import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  parseMarkdownAst,
  slugifyId,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

function cleanRuleText(raw = '') {
  return unescapeGdocMarkdown(String(raw || ''))
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&nbsp;/gi, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\\([()+&.#!-])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildNegativeKeywords(ruleNum, prohibited = '') {
  const cleanProhibited = cleanRuleText(prohibited);
  if (!cleanProhibited) return '';
  return cleanProhibited
    .replace(/\b(?:Never use|Never add|Never state|Never allow|Never charge|Never stack|Never emit|and)\b/gi, ',')
    .split(/[.;,]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2)
    .slice(0, 8)
    .join(', ');
}

function buildKeywords(domain, governanceScope) {
  const tokens = new Set(['bastion', 'rules', 'mechanics', 'normalization']);
  for (const w of `${domain} ${governanceScope}`.toLowerCase().split(/[^a-z0-9-]+/)) {
    if (w.length >= 4) tokens.add(w);
    if (tokens.size >= 14) break;
  }
  return [...tokens].join(', ');
}

/**
 * Extracts all 12 canonical BASTION Normalization Rules from `00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md`.
 */
export function extractAllCanonicalMechanicsFromDoc(entry) {
  if (!entry || !entry.text) return [];
  const ast = parseMarkdownAst(entry.text);

  // Part I Summary Matrix Table (Rule 01..Rule 12)
  const part1Map = new Map();
  for (const sec of ast.sections) {
    for (const blk of sec.blocks) {
      if (blk.type !== 'table' || !blk.table) continue;
      const tbl = blk.table;
      if (tbl.headers.some((h) => /Formula \/ Rule ID/i.test(h))) {
        for (const { record } of tbl.rows) {
          const ruleMatch = String(record['Formula / Rule ID'] || '').match(/Rule\s*0*(\d+)/i);
          if (!ruleMatch) continue;
          const ruleNum = parseInt(ruleMatch[1], 10);
          part1Map.set(ruleNum, {
            engineDomain: cleanRuleText(record['Engine Domain'] || ''),
            equation: cleanRuleText(record['Canonical Mathematical Equation / Invariant'] || ''),
            governanceScope: cleanRuleText(record['Primary Governance Scope'] || ''),
          });
        }
      }
    }
  }

  // Part II Section I: The 12 Mandatory Mechanical Normalization Rules
  const rules = [];
  const seen = new Set();

  for (const sec of ast.sections) {
    for (const blk of sec.blocks) {
      if (blk.type !== 'table' || !blk.table) continue;
      const tbl = blk.table;
      if (!tbl.headers.some((h) => /^Rule #$/i.test(h))) continue;

      for (const { record } of tbl.rows) {
        const rawNum = stripInlineMarkdown(record['Rule #'] || '');
        const ruleNum = parseInt(rawNum.replace(/\D+/g, ''), 10);
        const domain = cleanRuleText(record.Domain || '');
        if (!domain || !Number.isFinite(ruleNum)) continue;

        const id = slugifyId('mech_rule', `${rawNum}_${domain}`);
        if (seen.has(id)) continue;
        seen.add(id);

        const canonicalRule = cleanRuleText(record['Canonical Formula / Rule'] || '');
        const prohibited = cleanRuleText(record['Prohibited Legacy Terms'] || '');
        const p1 = part1Map.get(ruleNum) || {};
        const equation = p1.equation || canonicalRule;
        const governanceScope = p1.governanceScope || 'Core BASTION system mechanics.';

        const title = `Rule ${ruleNum}: ${domain}`;
        const summary = `${governanceScope} — Equation: ${equation}`;
        const description = `${canonicalRule}\n\nPrimary Governance Scope: ${governanceScope}`;
        const rulesText = `${canonicalRule}${prohibited ? `\n\nProhibited Legacy Terms: ${prohibited}` : ''}`;

        const fullBody = [
          `# ${title}`,
          '',
          `- **Rule ID:** Rule ${String(ruleNum).padStart(2, '0')}`,
          `- **Authority:** 00.02 BASTION CORE FORMULAS & ERRATA ENGINE (${entry.meta?.queue_id || 'Q-001'})`,
          `- **Primary Governance Scope:** ${governanceScope}`,
          '',
          '## Canonical Equation / Invariant',
          equation,
          '',
          '## Full Normalization Law',
          canonicalRule,
          ...(prohibited ? ['', '## Prohibited Legacy Guardrails', prohibited] : []),
        ].join('\n').trim();

        rules.push(
          attachDualKeyAliases(
            {
              id,
              rule_number: ruleNum,
              name: domain,
              title,
              category: 'mechanics',
              citation: `docs/game_rules/00.02 BASTION CORE FORMULAS & ERRATA ENGINE.md (${entry.meta?.queue_id || 'Q-001'})`,
              formula: canonicalRule,
              mechanic_formula: equation,
              governance_scope: governanceScope,
              prohibited,
              summary,
              description,
              rules_text: rulesText,
              body: fullBody,
              full_text: fullBody,
              keywords: buildKeywords(domain, governanceScope),
              negative_keywords: buildNegativeKeywords(ruleNum, prohibited),
              queue_id: entry.meta?.queue_id || 'Q-001',
              source_gdoc_id: entry.meta?.gdoc_id || '',
              canonical_path: entry.meta?.canonical_path || '00.02 BASTION CORE FORMULAS & ERRATA ENGINE',
              visibility: 'public',
            },
            'mechanics'
          )
        );
      }
    }
  }

  return rules;
}
