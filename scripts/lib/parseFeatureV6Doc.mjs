/**
 * @file parseFeatureV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 10 Chapter 1.08 Feature Compendium modules:
 *   - 1.08.AbilityFeatures.md (16 Ability Features)
 *   - 1.08.CombatFeatures.md + 1.08.CombatFeatures.D_W.md (46 Combat Features)
 *   - 1.08.DisciplineFeatures.md (16 Discipline Features)
 *   - 1.08.GeneralFeatures.md + 1.08.GeneralFeatures.N_Z.md (58 General & Superhuman Features)
 *   - 1.08.KarmaFeatures.md (10 Karma Features)
 *   - 1.08.SkillFeatures.md + 1.08.SkillFeatures.M_Z.md (49 Skill Features)
 *   - 1.08.SpecialFeatures.md (37 Special Features)
 *
 * Reconciles the exact 232 Canonical Plane B Features with full unabridged Part II descriptions,
 * prerequisites, benefits/mechanics, special rules, acquisition progression modes, and structured
 * Folio modifiers (`enrichItemWithModifiers` + preserved hand-authored legacy modifiers).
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

export const FEATURE_V6_DOC_FILES = Object.freeze([
  { canonicalPath: 'operator/features/1.08.AbilityFeatures', relPath: 'docs/game_rules/operator/features/1.08.AbilityFeatures.md', category: 'Ability', masterTableRe: /Table 1\.08\.01-A/i },
  { canonicalPath: 'operator/features/1.08.CombatFeatures', relPath: 'docs/game_rules/operator/features/1.08.CombatFeatures.md', category: 'Combat', masterTableRe: /Table 1\.08\.02-A/i },
  { canonicalPath: 'operator/features/1.08.CombatFeatures.D_W', relPath: 'docs/game_rules/operator/features/1.08.CombatFeatures.D_W.md', category: 'Combat', supplementalTableRe: /Table 1\.08\.03-A/i },
  { canonicalPath: 'operator/features/1.08.DisciplineFeatures', relPath: 'docs/game_rules/operator/features/1.08.DisciplineFeatures.md', category: 'Discipline', masterTableRe: /Table 1\.08\.04-A/i },
  { canonicalPath: 'operator/features/1.08.GeneralFeatures', relPath: 'docs/game_rules/operator/features/1.08.GeneralFeatures.md', category: 'General', masterTableRe: /Table 1\.08\.05-A/i },
  { canonicalPath: 'operator/features/1.08.GeneralFeatures.N_Z', relPath: 'docs/game_rules/operator/features/1.08.GeneralFeatures.N_Z.md', category: 'General', supplementalTableRe: /Table 1\.08\.06-A/i },
  { canonicalPath: 'operator/features/1.08.KarmaFeatures', relPath: 'docs/game_rules/operator/features/1.08.KarmaFeatures.md', category: 'Karma', masterTableRe: /Table 1\.08\.07-A/i },
  { canonicalPath: 'operator/features/1.08.SkillFeatures', relPath: 'docs/game_rules/operator/features/1.08.SkillFeatures.md', category: 'Skill', masterTableRe: /Table 1\.08\.08-A/i },
  { canonicalPath: 'operator/features/1.08.SkillFeatures.M_Z', relPath: 'docs/game_rules/operator/features/1.08.SkillFeatures.M_Z.md', category: 'Skill' },
  { canonicalPath: 'operator/features/1.08.SpecialFeatures', relPath: 'docs/game_rules/operator/features/1.08.SpecialFeatures.md', category: 'Special', masterTableRe: /Table 1\.08\.10-A/i },
]);

/**
 * Legacy v5/local ID & name aliases for renamed or consolidated v6.309 canonical features.
 */
export const FEATURE_CANONICAL_TO_LEGACY_ALIASES = Object.freeze({
  'improved weapon specialization': ['imp. weapon specialization', 'combat-imp-weapon-specialization'],
  'greater weapon specialization': ['grtr. weapon specialization', 'combat-grtr-weapon-specialization'],
  'born leader (natural leader)': ['born leader', 'general-born-leader', 'natural leader', 'general-natural-leader'],
  'sense, uncontrolled': ['sense uncontrolled', 'special-sense-uncontrolled'],
  'tech interface': ['combat-tech-interface'],
  'underworld connections': ['general-underworld-connections', 'connected'],
});

const BOGUS_MODIFIER_TARGET_RE =
  /^(?:you|your|and|the|a|an|unless|d\s+(?:from|bonus)|cp\s+added|melee\s+strike|versatile\s+source|for\s+transport|starships|interior\s+access)\b/i;

/**
 * Filters out prose sentence fragments accidentally extracted as modifier targets while keeping
 * genuine skill, save, defense, combat, and domain targets (e.g. "All Skills", "Defense", "Alertness").
 */
export function sanitizeFeatureModifiers(mods = []) {
  if (!Array.isArray(mods)) return [];
  return mods.filter((m) => {
    if (!m || typeof m !== 'object') return false;
    const target = String(m.target || '').trim();
    if (!target || target.length > 32) return false;
    if (BOGUS_MODIFIER_TARGET_RE.test(target)) return false;
    return true;
  });
}

const NON_FEATURE_HEADING_RE =
  /^(?:PART\s+|Table\s+|Section\s+|Introduction|Overview|Appendix|1\.08\b|Master\s+\d|Master\s+Queue|Category|Purchasing|Stacking|Cross-Domain|Ability Feature Acquisition|Combat Action Economy|Superhuman Biological|Complete Unabridged|Benefit\b.+Matrix)/i;

export function normalizeFeatureLookupKey(rawName = '') {
  return String(rawName || '')
    .toLowerCase()
    .replace(/\*+/g, '')
    .replace(/['’"]/g, '')
    .replace(/^\d+\\?\.\s*/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Cleans Google Docs markdown escapes, HTML entities, and hyperlinks into plain readable text
 * without losing bold emphasis or structured bullets when preserveFormatting is true.
 */
export function cleanFeatureText(raw = '', { preserveFormatting = false } = {}) {
  let text = unescapeGdocMarkdown(String(raw || ''))
    .replace(/&nbsp;/gi, ' ')
    .replace(/\\</g, '<')
    .replace(/\\>/g, '>')
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)/g, '$1')
    .replace(/(\*Rank\s+\d+:\*)\*\*/gi, '$1 **')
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

/**
 * Cleans prerequisite strings by resolving doc links and stripping parenthetical SSOT doc citations
 * such as "(1.08.GeneralFeatures Q-212)" or "(1.07.Social.Expression Q-202)" while keeping rule text.
 */
export function cleanFeaturePrerequisites(raw = '') {
  let text = cleanFeatureText(raw, { preserveFormatting: false });
  if (!text) return 'None';

  text = text
    .replace(/\((?:[0-9]{1,2}\.[0-9]{2}[^)]*|Q-\d+[^)]*)\)/gi, '')
    .replace(/\bQ-\d+\b/gi, '')
    .replace(/\s+([,;:.])/g, '$1')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text || /^[-—–]+$/.test(text) || /^none$/i.test(text)) return 'None';
  return text;
}

/**
 * Builds a fast lookup index over existing DEFAULT_FEATURES so v5_id, keywords,
 * negative_keywords, hand-authored modifiers, and truncated fallbacks are preserved.
 */
export function buildLegacyFeatureIndex(legacyFeatures = []) {
  const byKey = new Map();

  for (const item of legacyFeatures || []) {
    if (!item || typeof item !== 'object') continue;
    const keys = [
      normalizeFeatureLookupKey(item.id),
      normalizeFeatureLookupKey(item.name),
      normalizeFeatureLookupKey(String(item.id || '').replace(/^(?:feat|feature|ability|combat|discipline|general|karma|skill|special|sensory|physical)[-_]/i, '')),
    ].filter(Boolean);
    for (const k of keys) {
      if (!byKey.has(k)) byKey.set(k, item);
    }
  }

  return byKey;
}

export function findLegacyFeature(featureName = '', legacyIndex = new Map()) {
  const nameLower = String(featureName || '').trim().toLowerCase();
  const candidates = [
    normalizeFeatureLookupKey(featureName),
    ...(FEATURE_CANONICAL_TO_LEGACY_ALIASES[nameLower] || []).map((a) => normalizeFeatureLookupKey(a)),
  ].filter(Boolean);

  for (const key of candidates) {
    if (legacyIndex.has(key)) return legacyIndex.get(key);
  }
  return null;
}

/**
 * Extracts table rows from the target summary table in an SSOT markdown module.
 */
function extractSummaryTableRows(markdownText = '', tableRe, category, canonicalPath) {
  if (!markdownText || !tableRe) return [];
  const ast = parseMarkdownAst(markdownText);
  const startIdx = ast.sections.findIndex((s) => tableRe.test(s.heading));
  if (startIdx === -1) return [];

  const searchSlice = ast.sections.slice(startIdx, startIdx + 3);
  let targetTable = null;
  for (const sec of searchSlice) {
    const tblBlock = sec.blocks.find(
      (b) => b.type === 'table' && b.table && b.table.headers.some((h) => /feature name/i.test(h))
    );
    if (tblBlock) {
      targetTable = tblBlock.table;
      break;
    }
  }
  if (!targetTable) return [];

  const nameKey = targetTable.headers.find((h) => /feature name/i.test(h));
  const preKey = targetTable.headers.find((h) => /prerequisite/i.test(h));
  const benKey = targetTable.headers.find((h) => /benefit|effect/i.test(h));
  const spKey = targetTable.headers.find((h) => /special|notes|module|category/i.test(h));

  return targetTable.rows
    .map(({ record }) => {
      const name = cleanFeatureText(stripInlineMarkdown(record[nameKey] || ''));
      if (!name) return null;
      return {
        name,
        category,
        canonicalPath,
        tablePrerequisite: cleanFeaturePrerequisites(record[preKey] || 'None'),
        tableEffect: cleanFeatureText(record[benKey] || ''),
        tableNotes: cleanFeatureText(record[spKey] || ''),
      };
    })
    .filter(Boolean);
}

/**
 * Parses Part II unabridged feature profiles from all 10 1.08.*.md documents.
 */
export function extractPart2FeatureProfiles(docEntries = []) {
  const profiles = new Map();

  for (const entry of docEntries) {
    const rawText = entry?.text || '';
    if (!rawText) continue;

    const lines = rawText.replace(/\r\n/g, '\n').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const headingMatch = lines[i].match(/^(#{2,4})\s+(.+?)\s*$/);
      if (!headingMatch) continue;

      const cleanedHeading = cleanFeatureText(headingMatch[2])
        .replace(/^\d+\.\s+/, '')
        .trim();

      if (!cleanedHeading || NON_FEATURE_HEADING_RE.test(cleanedHeading)) continue;

      const blockLines = [];
      for (let j = i + 1; j < lines.length; j++) {
        if (/^#{1,4}\s+/.test(lines[j])) break;
        blockLines.push(lines[j]);
      }

      // Trim trailing dividers and continuation footers
      while (blockLines.length > 0) {
        const tail = blockLines[blockLines.length - 1].trim();
        if (!tail || tail === '---' || /^\*?\s*Continued in\b/i.test(tail)) {
          blockLines.pop();
        } else {
          break;
        }
      }

      const rawBlock = blockLines.join('\n').trim();
      if (!rawBlock || /^\|/.test(rawBlock)) continue;

      const parsedBullets = parseProfileBullets(blockLines);
      if (!parsedBullets.description && !parsedBullets.benefit && !parsedBullets.mechanic) continue;

      const key = normalizeFeatureLookupKey(cleanedHeading);
      const existing = profiles.get(key);
      if (!existing || rawBlock.length > existing.rawBlock.length) {
        profiles.set(key, {
          name: cleanedHeading,
          rawBlock,
          ...parsedBullets,
        });
      }
    }
  }

  return profiles;
}

/**
 * Parses both bolded (`* **Key:** val`) and unbolded (`* Key: val`) top-level bullets plus indented sub-bullets.
 */
function parseProfileBullets(blockLines = []) {
  const sections = [];
  let current = null;

  for (const line of blockLines) {
    const topMatch = line.match(/^[-*]\s+\*\*([^*]+?):?\*\*:?\s*(.*)$/) ||
      line.match(/^[-*]\s+([A-Z][A-Za-z0-9\s/&().,-]+?):\s+(.*)$/);

    if (topMatch) {
      if (current) sections.push(current);
      current = {
        label: cleanFeatureText(topMatch[1]).replace(/:$/, '').trim(),
        lines: [topMatch[2].trim()],
      };
    } else if (current) {
      const trimmed = line.trim();
      if (trimmed) {
        // Normalize indented sub-bullets slightly while keeping structure
        const isSubBullet = /^\s{2,}[-*]\s+/.test(line);
        current.lines.push(isSubBullet ? `  * ${trimmed.replace(/^[-*]\s+/, '')}` : trimmed);
      }
    }
  }
  if (current) sections.push(current);

  let description = '';
  let prerequisite = '';
  const benefitParts = [];
  const mechanicParts = [];
  const specialParts = [];
  const purposeParts = [];

  for (const sec of sections) {
    const labelLower = sec.label.toLowerCase();
    const joinedFormatted = cleanFeatureText(sec.lines.join('\n'), { preserveFormatting: true });
    const joinedPlain = cleanFeatureText(sec.lines.join(' '), { preserveFormatting: false });
    if (!joinedFormatted) continue;

    if (labelLower === 'description') {
      description = joinedPlain;
    } else if (labelLower.startsWith('prerequisite')) {
      prerequisite = cleanFeaturePrerequisites(joinedPlain);
    } else if (labelLower.startsWith('benefit')) {
      benefitParts.push(joinedFormatted);
    } else if (labelLower.startsWith('mechanic')) {
      mechanicParts.push(
        labelLower === 'mechanics' ? joinedFormatted : `**${sec.label}:** ${joinedFormatted}`
      );
    } else if (labelLower.startsWith('purpose')) {
      purposeParts.push(joinedFormatted);
    } else if (
      labelLower.startsWith('special') ||
      labelLower.startsWith('starting focus') ||
      labelLower.startsWith('channeling limit') ||
      labelLower.startsWith('enhanced metaphysical') ||
      labelLower.startsWith('meta perception') ||
      labelLower.startsWith('acoustic limitation') ||
      labelLower.startsWith('biological drawback') ||
      labelLower.startsWith('ceiling limit') ||
      labelLower.startsWith('combat restriction') ||
      labelLower.startsWith('activation cost') ||
      labelLower === 'note' ||
      labelLower === 'example'
    ) {
      const cleanLabel = sec.label
        .replace(/^Special[:\s]*/i, '')
        .replace(/^\((.+)\)$/, '$1')
        .replace(/\.$/, '')
        .trim();
      if (/^special/i.test(labelLower) && (!cleanLabel || /^(?:multiple|ranked|ranked\s*&\s*multiple)$/i.test(cleanLabel))) {
        specialParts.push(cleanLabel ? `**${cleanLabel}:** ${joinedFormatted}` : joinedFormatted);
      } else if (/^special/i.test(labelLower)) {
        specialParts.push(`**Special (${cleanLabel}):** ${joinedFormatted}`);
      } else {
        specialParts.push(`**${sec.label}:** ${joinedFormatted}`);
      }
    }
  }

  const benefit = benefitParts.join('\n\n');
  const combinedMechanic = [benefit, ...mechanicParts].filter(Boolean).join('\n\n');
  const rules = [...specialParts, ...(purposeParts.length ? [`**Purpose:** ${purposeParts.join(' ')}`] : [])]
    .filter(Boolean)
    .join('\n\n');

  return {
    description,
    prerequisite,
    benefit,
    mechanic: combinedMechanic,
    rules,
    specialRaw: specialParts.join('\n'),
  };
}

function inferFeatureAcquisitionFlags({ name = '', rules = '', specialNotes = '', benefit = '', legacy = null }) {
  const combined = `${specialNotes}\n${rules}\n${benefit}`;
  const isApex = /\bapex\b|6\s*cp/i.test(specialNotes);

  let isMultiple = Boolean(
    legacy?.is_multiple ||
      legacy?.multi ||
      /\bSpecial\s*[:(]?\s*(?:Multiple|Ranked\s*&\s*Multiple)\b|\b\[?Multiple\]?\b|\bpurchased multiple times\b|\bper weapon type\b|\bseparately for\b|\bper qualifying category\b/i.test(combined)
  );

  let isRanked = Boolean(
    legacy?.is_ranked ||
      legacy?.staged ||
      /\bRanked\b|\bRank 1\b.*\bRank 2\b|\bStaged\b|\bAttune Stages?\s+1[–-]6\b/i.test(combined)
  );

  // Connected is explicitly Ranked 1-4 (per SSOT and tests) rather than independent multiple purchases
  if (/^connected$/i.test(name.trim())) {
    isRanked = true;
    isMultiple = false;
  }

  // Extract explicit max rank if stated (e.g. "Ranks 1–4", "Rank 1..4", "Attune Stages 1-6")
  let maxRank = legacy?.max_rank;
  const rangeMatch = combined.match(/\b(?:Ranks?|Stages?)\s+1\s*[–—-]\s*(\d+)\b/i);
  if (/^companion$/i.test(name.trim())) {
    maxRank = 5;
  } else if (rangeMatch) {
    maxRank = Number(rangeMatch[1]) || maxRank;
  } else if (/max(?:imum)?\s*rank\s*(?:is|=|:)?\s*(\d+)/i.test(combined)) {
    maxRank = Number(combined.match(/max(?:imum)?\s*rank\s*(?:is|=|:)?\s*(\d+)/i)[1]) || maxRank;
  } else if (/^connected$/i.test(name.trim())) {
    maxRank = 4;
  } else if (isRanked && !maxRank) {
    maxRank = 5;
  }

  const acquisitionType =
    isMultiple && isRanked
      ? 'Multi/Staged'
      : isRanked
        ? 'Staged'
        : isMultiple
          ? 'Multiple'
          : 'Basic';

  return {
    cp: isApex ? 6 : 3,
    recommended_cp: isApex ? 5 : 2,
    is_ranked: isRanked,
    staged: isRanked,
    max_rank: isRanked ? maxRank : undefined,
    is_multiple: isMultiple,
    multi: isMultiple,
    repeatable: Boolean(isMultiple || isRanked),
    acquisition_type: acquisitionType,
    feature_mode: acquisitionType,
  };
}

function buildFeatureBodyMarkdown({
  name,
  category,
  cp,
  recommendedCp,
  prerequisites,
  description,
  mechanic,
  rules,
}) {
  const parts = [
    `# ${name}`,
    '',
    `**Category**: ${category} Features  `,
    `**Cost**: ${cp} CP (${recommendedCp} CP if Suggested Feature, minimum 1 CP)  `,
    `**Prerequisite**: ${prerequisites || 'None'}`,
    '',
    '## Description',
    description || '',
    '',
    '## Mechanics & Benefit',
    mechanic || '',
  ];

  if (rules) {
    parts.push('', '## Special Rules', rules);
  }

  return parts.join('\n').trim();
}

function generateDefaultKeywords(name, category, description, legacy = null) {
  const existingKw = String(legacy?.keywords || '').trim();
  const existingNeg = String(legacy?.negative_keywords || '').trim();

  if (existingKw && existingNeg) {
    return { keywords: existingKw, negative_keywords: existingNeg };
  }

  const stopWords = new Set(['character', 'gains', 'gain', 'with', 'that', 'this', 'from', 'into', 'when', 'your', 'the', 'and', 'for', 'without', 'per', 'round']);
  const tokens = cleanFeatureText(`${name} ${description}`, { preserveFormatting: false })
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !stopWords.has(w));
  const uniqueTokens = [...new Set([name.toLowerCase(), category.toLowerCase(), 'special-feature', ...tokens])].slice(0, 7);

  const negByCat = {
    Ability: 'fragile, vulnerable, compromised-save',
    Combat: 'pacifist, feeble, untrained-civilian',
    Discipline: 'unawakened, mundane, null-resonance',
    General: 'incompetent, untrained, vulnerable',
    Karma: 'jinxed, luckless, deterministic',
    Skill: 'unskilled, amateur, inept',
    Special: 'mundane, baseline-only, ordinary',
  };

  return {
    keywords: existingKw || uniqueTokens.join(', '),
    negative_keywords: existingNeg || negByCat[category] || 'incompetent, untrained, vulnerable',
  };
}

/**
 * Extracts all 232 Canonical Plane B Features from loaded Stage 2 markdown doc entries
 * (or directly from `docs/game_rules/operator/features/*.md` when `docEntries` is omitted).
 */
export function extractAllCanonicalFeaturesFromDocs(docEntries = null, legacyFeatures = []) {
  let entries = docEntries;
  if (!entries || entries.length === 0) {
    const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
    entries = FEATURE_V6_DOC_FILES.map((cfg) => ({
      meta: {
        canonical_path: cfg.canonicalPath,
        queue_id: undefined,
        gdoc_id: undefined,
      },
      text: fs.readFileSync(path.join(rootDir, cfg.relPath), 'utf8'),
    }));
  }

  const byPath = new Map(entries.map((e) => [e?.meta?.canonical_path, e]));
  const legacyIndex = buildLegacyFeatureIndex(legacyFeatures);
  const part2Profiles = extractPart2FeatureProfiles(
    FEATURE_V6_DOC_FILES.map((cfg) => byPath.get(cfg.canonicalPath)).filter(Boolean)
  );

  // Supplemental tables (1.08.CombatFeatures.D_W & 1.08.GeneralFeatures.N_Z) carry updated wording for Part II subsets
  const supplementalRows = new Map();
  for (const cfg of FEATURE_V6_DOC_FILES) {
    if (!cfg.supplementalTableRe) continue;
    const entry = byPath.get(cfg.canonicalPath);
    if (!entry?.text) continue;
    const rows = extractSummaryTableRows(entry.text, cfg.supplementalTableRe, cfg.category, cfg.canonicalPath);
    for (const r of rows) {
      supplementalRows.set(normalizeFeatureLookupKey(r.name), r);
    }
  }

  const results = [];
  const seenNames = new Set();

  for (const cfg of FEATURE_V6_DOC_FILES) {
    if (!cfg.masterTableRe) continue;
    const entry = byPath.get(cfg.canonicalPath);
    if (!entry?.text) continue;

    const rows = extractSummaryTableRows(entry.text, cfg.masterTableRe, cfg.category, cfg.canonicalPath);
    for (const row of rows) {
      const normKey = normalizeFeatureLookupKey(row.name);
      if (!row.name || seenNames.has(normKey)) continue;
      seenNames.add(normKey);

      const sup = supplementalRows.get(normKey);
      const profile = part2Profiles.get(normKey);
      const legacy = findLegacyFeature(row.name, legacyIndex);

      const effectivePrereqTable = cleanFeaturePrerequisites(sup?.tablePrerequisite || row.tablePrerequisite || 'None');
      const effectiveEffectTable = cleanFeatureText(sup?.tableEffect || row.tableEffect || '');
      const rawNotesTable = cleanFeatureText(sup?.tableNotes || row.tableNotes || '');
      const effectiveNotesTable = /^(?:Part\s+[IVX]+\b.*|Q-\d+\b.*)$/i.test(rawNotesTable) ? '' : rawNotesTable;

      // Handle known SSOT Evasiveness / Improved Evasiveness Part II heading merge cleanly
      let description = profile?.description || cleanFeatureText(legacy?.description || '');
      let prerequisites = profile?.prerequisite || effectivePrereqTable || cleanFeaturePrerequisites(legacy?.prerequisites || 'None');
      let benefit = profile?.benefit || '';
      let mechanic = profile?.mechanic || '';
      let rules = profile?.rules || cleanFeatureText(legacy?.rules || '', { preserveFormatting: true });

      if (normKey === 'evasiveness') {
        benefit = effectiveEffectTable
          ? `${effectiveEffectTable}. If you succeed on a Resistance Check that normally imposes a partial effect (such as half damage), you instead suffer no effect (0 damage).`
          : cleanFeatureText(legacy?.mechanic || '', { preserveFormatting: true });
        mechanic = benefit;
        rules = cleanFeatureText(
          legacy?.rules ||
            '**Multiple:** Select separately for Reflex (Lightning Reflexes), Fortitude (Great Fortitude), or Willpower (Iron Will).',
          { preserveFormatting: true }
        );
      } else if (normKey === 'improved evasiveness') {
        description =
          profile?.description ||
          cleanFeatureText(legacy?.description || '') ||
          'Even when failing a Resistance Check, the character minimizes the incoming trauma.';
        prerequisites = effectivePrereqTable || 'Evasiveness (matching category)';
        const evasProfile = part2Profiles.get('evasiveness');
        benefit =
          evasProfile?.benefit ||
          effectiveEffectTable ||
          cleanFeatureText(legacy?.mechanic || '', { preserveFormatting: true });
        mechanic = benefit;
        rules =
          evasProfile?.rules ||
          cleanFeatureText(legacy?.rules || '', { preserveFormatting: true }) ||
          '**Multiple:** Must match the Resistance Save category (Reflex, Fortitude, or Willpower) of an already-owned Evasiveness selection.';
      } else if (!benefit && !mechanic) {
        // 19 Combat D..W features truncated in SSOT D_W Part II: synthesize from Table 1.08.03-A + legacy description/rules
        benefit = effectiveEffectTable || cleanFeatureText(legacy?.mechanic || '', { preserveFormatting: true });
        mechanic = benefit;
        if (!description) {
          description = cleanFeatureText(legacy?.description || '') || effectiveEffectTable;
        }
        if (effectiveNotesTable && !rules.toLowerCase().includes(effectiveNotesTable.toLowerCase())) {
          rules = [rules, `**Notes:** ${effectiveNotesTable}`].filter(Boolean).join('\n\n');
        }
      } else if (normKey === 'master plan' && !mechanic) {
        benefit = effectiveEffectTable || cleanFeatureText(legacy?.mechanic || '', { preserveFormatting: true });
        mechanic = cleanFeatureText(legacy?.mechanic || '', { preserveFormatting: true }).replace(/\*\*Logic Check\*\*/gi, '**Reason Check**') || benefit;
        rules = effectiveNotesTable ? `**Notes:** ${effectiveNotesTable}` : '';
      }

      if (!description) {
        description = cleanFeatureText(legacy?.description || '') || effectiveEffectTable || row.name;
      }
      if (!benefit) {
        benefit = effectiveEffectTable || cleanFeatureText(mechanic, { preserveFormatting: false }) || description;
      }
      if (!mechanic) {
        mechanic = benefit;
      }

      const flags = inferFeatureAcquisitionFlags({
        name: row.name,
        rules,
        specialNotes: `${effectiveNotesTable} ${profile?.specialRaw || ''}`,
        benefit: mechanic,
        legacy,
      });

      const { keywords, negative_keywords } = generateDefaultKeywords(row.name, cfg.category, description, legacy);

      const body = buildFeatureBodyMarkdown({
        name: row.name,
        category: cfg.category,
        cp: flags.cp,
        recommendedCp: flags.recommended_cp,
        prerequisites,
        description,
        mechanic,
        rules,
      });

      const baseRecord = {
        id: slugifyId('feat', row.name),
        ...(legacy?.id ? { v5_id: legacy.id } : {}),
        name: row.name,
        category: cfg.category,
        type: cfg.category.toLowerCase(),
        cp: flags.cp,
        bp: flags.cp,
        recommended_cp: flags.recommended_cp,
        costs: {
          cp: flags.cp,
          bp: flags.cp,
          credits: 0,
          nodes: 0,
          sockets: 0,
          strain: 0,
          focus: 0,
          ap: 0,
        },
        prerequisites,
        prerequisite: prerequisites,
        prerequisite_text: prerequisites,
        description,
        benefit: cleanFeatureText(benefit, { preserveFormatting: false }),
        effect: effectiveEffectTable || cleanFeatureText(benefit, { preserveFormatting: false }),
        mechanic,
        mechanics: mechanic,
        rules,
        special: rules || effectiveNotesTable,
        special_rules: rules,
        is_ranked: flags.is_ranked,
        staged: flags.staged,
        ...(flags.max_rank !== undefined ? { max_rank: flags.max_rank } : {}),
        is_multiple: flags.is_multiple,
        multi: flags.multi,
        repeatable: flags.repeatable,
        acquisition_type: flags.acquisition_type,
        feature_mode: flags.feature_mode,
        modifiers: Array.isArray(legacy?.modifiers) && legacy.modifiers.length > 0 ? legacy.modifiers : [],
        ...(legacy?.modifier_options ? { modifier_options: legacy.modifier_options } : {}),
        ...(legacy?.recommended_tl !== undefined ? { recommended_tl: legacy.recommended_tl } : {}),
        ...(legacy?.recommended_ml !== undefined ? { recommended_ml: legacy.recommended_ml } : {}),
        keywords,
        negative_keywords,
        body,
        full_text: body,
        queue_id: entry.meta?.queue_id,
        source_gdoc_id: entry.meta?.gdoc_id,
        canonical_path: sup?.canonicalPath || cfg.canonicalPath,
        source_doc: sup?.canonicalPath || cfg.canonicalPath,
        schema_version: 'v6.309',
        visibility: 'public',
      };

      const enriched = enrichItemWithModifiers(baseRecord, legacy || {});
      const cleanModifiers = sanitizeFeatureModifiers(
        Array.isArray(enriched?.modifiers) && enriched.modifiers.length > 0
          ? enriched.modifiers
          : baseRecord.modifiers
      );
      results.push(
        attachDualKeyAliases(
          {
            ...baseRecord,
            modifiers: cleanModifiers,
            notes: enriched?.notes || '',
            notesList: Array.isArray(enriched?.notesList) ? enriched.notesList : [],
          },
          'features'
        )
      );
    }
  }

  return results;
}
