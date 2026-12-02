/**
 * @file parseInvocationV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 6 Chapter 4.00 Discipline Grimoires:
 *   - 4.00.Dimension.md (Dimension: Summoning 8, Teleport 8 = 16)
 *   - 4.00.Energy.md (Energy: Elemental 13, Force 12 = 25)
 *   - 4.00.Entropy.md (Entropy: Chaos 11, Order 13 = 24)
 *   - 4.00.Illusion.md (Illusion: Phantasm 11, Shadow 5 = 16)
 *   - 4.00.Matter.md (Matter: Enhancement 15, Transmutation 8 = 23)
 *   - 4.00.Mental.md (Mental: Projection 16, Sense 11 = 27)
 *
 * Reconciles all 131 Canonical Plane B Invocations across 6 Disciplines & 12 Foci
 * with untruncated Effect Descriptions, Scaling Functions, 5-Step Invocation Matrix parameters,
 * canonical LAW-20/LAW-52 Essence cost (`max(0, ceil((CR - 10) / 5))`, 0 KP), normalized
 * range/area/discipline_ids foreign keys, and preserved Folio recommendations & keywords.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  parseMarkdownAst,
  slugifyId,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

export const INVOCATION_V6_DOC_FILES = Object.freeze([
  { canonicalPath: 'operator/metaphysics/4.00.Dimension', relPath: 'docs/game_rules/operator/metaphysics/4.00.Dimension.md', discipline: 'Dimension' },
  { canonicalPath: 'operator/metaphysics/4.00.Energy', relPath: 'docs/game_rules/operator/metaphysics/4.00.Energy.md', discipline: 'Energy' },
  { canonicalPath: 'operator/metaphysics/4.00.Entropy', relPath: 'docs/game_rules/operator/metaphysics/4.00.Entropy.md', discipline: 'Entropy' },
  { canonicalPath: 'operator/metaphysics/4.00.Illusion', relPath: 'docs/game_rules/operator/metaphysics/4.00.Illusion.md', discipline: 'Illusion' },
  { canonicalPath: 'operator/metaphysics/4.00.Matter', relPath: 'docs/game_rules/operator/metaphysics/4.00.Matter.md', discipline: 'Matter' },
  { canonicalPath: 'operator/metaphysics/4.00.Mental', relPath: 'docs/game_rules/operator/metaphysics/4.00.Mental.md', discipline: 'Mental' },
]);

export const INVOCATION_CANONICAL_TO_LEGACY_ALIASES = Object.freeze({
  'energy::wind gust elemental': ['wind gust'],
  'energy::wind gust force': ['wind gust'],
  'entropy::dispel meta dispel magic': ['dispel magic', 'invocation-dispel-magic'],
  'entropy::protection': ['protection entropy', 'invocation-protection-entropy'],
  'matter::molecular seal arcane lock': ['arcane lock', 'invocation-arcane-lock'],
  'matter::protection': ['protection matter', 'invocation-protection-matter'],
  'mental::stun mind blast': ['stun', 'invocation-stun'],
});

const DISCIPLINE_DEFAULT_RECS = Object.freeze({
  Energy: {
    recommended_species: ['Draconian (Scaled Aeld)', 'Cyberform Human', 'Intellect Construct (Pure AI)', 'Alterian'],
    recommended_factions: ['The Alterian Enclave', 'Technological Faction Template', 'Dracon Dynasty'],
    recommended_origins: ['Research', 'Industrial', 'Enlightened'],
    recommended_occupations: ['Scholar', 'Specialist', 'Builder'],
    negative_keywords: 'clumsy brute, pure pacifist, anti-elemental, non-combatant',
  },
  Matter: {
    recommended_species: ['Biomechanical Synthetic', 'Doppelganger (Shifter)', 'Eakren (Corrupted Aberration)', 'Janissary (Gen-E)', 'Dwerg Human'],
    recommended_factions: ['Genetic Engineering Faction Template', 'The Mekan Collective', 'Dracon Dynasty', 'Technological Faction Template'],
    recommended_origins: ['Research', 'Industrial', 'Hostile', 'Colony'],
    recommended_occupations: ['Builder', 'Specialist', 'Adept', 'Scholar'],
    negative_keywords: 'pure illusion, intangible ghost, chaotic destruction, anti-craft',
  },
  Mental: {
    recommended_species: ['Alterian', 'Whisper', 'Sigal', 'Intellect Construct (Pure AI)', 'Doppelganger (Shifter)'],
    recommended_factions: ['The Alterian Enclave', 'The Ascendancy', 'Incorporated Planetary Syndication (The Syndicate)', 'Interstellar Diplomats Faction Template', 'Auluran Clans', 'Vajar Tribes'],
    recommended_origins: ['Research', 'Enlightened', 'Urban', 'Spacer'],
    recommended_occupations: ['Agent', 'Scholar', 'Representative', 'Scout'],
    negative_keywords: 'mindless brute, crude demolition, blind aggression, anti-intellectual',
  },
});

export function normalizeInvocationLookupKey(rawName = '') {
  return String(rawName || '')
    .toLowerCase()
    .replace(/\*+/g, '')
    .replace(/['’"]/g, '')
    .replace(/^\d+\\?\.\s*/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function cleanInvocationText(raw = '', { preserveFormatting = false } = {}) {
  let text = String(raw || '')
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/\\?\[([A-Z0-9._-]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1');

  text = unescapeGdocMarkdown(text)
    .replace(/&(?:apos|#39);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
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

/**
 * Canonical LAW-20 / LAW-52 Essence Cost formula:
 * CR 5-10 = 0 Essence | CR 11-15 = 1 | CR 16-20 = 2 | CR 21-25 = 3 | CR 26-30 = 4 | CR 31+ = 5+
 */
export function computeCanonicalInvocationEssence(cr = 15) {
  const numCr = Number(cr);
  if (!Number.isFinite(numCr)) return 1;
  return Math.max(0, Math.ceil((numCr - 10) / 5));
}

export function normalizeInvocationRangeId(rawRange = '', legacyRange = '') {
  const txt = String(rawRange || '').trim();
  const lead = txt.split(/[(,;]/)[0].trim().toLowerCase();

  if (/^(?:personal|self|touch|melee\s*touch|self\s*\/\s*touch)/i.test(lead)) return 'range-self-touch';
  if (/^close\b/i.test(lead)) return 'range-close';
  if (/^medium\b/i.test(lead)) return 'range-medium';
  if (/^long\b/i.test(lead)) return 'range-long';
  if (/^(?:extended|sight|line\s+of\s+sight|sensor|planetary|cosmic|interstellar)/i.test(lead)) {
    if (/planetary/i.test(lead)) return 'range-planetary';
    return 'range-line-of-sight';
  }
  if (/planar|extraplanar|interdimensional/i.test(lead)) return 'range-planar';
  if (/planetary/i.test(txt)) return 'range-planetary';
  if (/line\s+of\s+sight|sight|extended/i.test(txt)) return 'range-line-of-sight';
  if (/touch|personal|self/i.test(txt)) return 'range-self-touch';
  if (/close/i.test(txt)) return 'range-close';
  if (/medium/i.test(txt)) return 'range-medium';
  if (/long/i.test(txt)) return 'range-long';
  return legacyRange || 'range-close';
}

export function normalizeInvocationAreaId(rawArea = '', legacyArea = '') {
  const txt = String(rawArea || '').toLowerCase();

  if (/\bcone\b/i.test(txt)) return 'area-cone';
  if (/\bline\b|\bray\b|\bbeam\b/i.test(txt)) return 'area-line-ray';
  if (/\bwall\b|\bbarrier\b/i.test(txt)) return 'area-wall';
  if (/\bcylinder\b|\bcolumn\b/i.test(txt)) return 'area-cylinder';
  if (/\baura\b|\bemanation\b/i.test(txt)) return 'area-aura';
  if (/^\s*(?:personal|self|single\s+(?:creature|target|object|meal|damaged|unattended|bonded|point|doorway|arrival))/i.test(txt)) {
    return 'area-single-target';
  }
  if (/\bselective\b|\btargets?\s*\/\s*stage\b|\b\d+\s+creature/i.test(txt) && !/\b(?:radius|sphere|cube|burst)\b/i.test(txt)) {
    return 'area-selective';
  }

  // Radius / burst / cube sizing
  const feetMatch = txt.match(/(\d+)\s*(?:-\s*\d+\s*)?(?:ft|foot|feet)\b/i);
  if (feetMatch || /\b(?:radius|sphere|burst|cloud|zone|cube)\b/i.test(txt)) {
    const ft = feetMatch ? Number(feetMatch[1]) : 15;
    if (ft >= 40) return 'area-large-burst';
    if (ft >= 20) return 'area-medium-burst';
    return 'area-small-burst';
  }

  if (/\b(?:single|personal|self|touched|object|weapon|armor|meal|target|creature)\b/i.test(txt)) {
    return 'area-single-target';
  }
  return legacyArea || 'area-single-target';
}

export function buildLegacyInvocationIndex(legacyInvocations = []) {
  const byDiscAndName = new Map();
  const byId = new Map();
  const byName = new Map();

  for (const inv of legacyInvocations || []) {
    if (!inv || typeof inv !== 'object') continue;
    const idKey = String(inv.id || '').toLowerCase().trim();
    if (idKey) byId.set(idKey, inv);
    const discKey = String(inv.discipline || '').toLowerCase().trim();
    const normName = normalizeInvocationLookupKey(inv.name);
    if (discKey && normName) {
      byDiscAndName.set(`${discKey}::${normName}`, inv);
    }
    if (normName && !byName.has(normName)) {
      byName.set(normName, inv);
    }
  }

  return { byDiscAndName, byId, byName };
}

export function findLegacyInvocation(discipline = '', name = '', index) {
  const discLower = String(discipline || '').trim().toLowerCase();
  const normName = normalizeInvocationLookupKey(name);
  const discAndNameKey = `${discLower}::${normName}`;

  if (index.byDiscAndName.has(discAndNameKey)) return index.byDiscAndName.get(discAndNameKey);

  const aliases = INVOCATION_CANONICAL_TO_LEGACY_ALIASES[discAndNameKey] || [];
  for (const alias of aliases) {
    if (index.byId.has(alias)) return index.byId.get(alias);
    const k = `${discLower}::${normalizeInvocationLookupKey(alias)}`;
    if (index.byDiscAndName.has(k)) return index.byDiscAndName.get(k);
    if (index.byName.has(normalizeInvocationLookupKey(alias))) return index.byName.get(normalizeInvocationLookupKey(alias));
  }

  return index.byName.get(normName) || null;
}

/**
 * Parses top-level & indented bold-keyed bullets inside an Invocation section,
 * handling both `* **Key:** Val` and Google Docs bold-merged `* **Key:Val** rest`.
 */
function parseInvocationSectionBlocks(rawSectionText = '') {
  const lines = rawSectionText.replace(/\r\n/g, '\n').split('\n');
  let classification = '';
  const parameters = {};
  const effectParts = [];
  const scalingParts = [];
  const tableLines = [];

  let activeTop = null;
  let activeSub = null;

  for (const line of lines) {
    // Bold bullet key with either `**Key:** val` or `**Key:Val** rest`
    const bulletMatch = line.match(/^(\s*)[-*]\s+\*\*([A-Za-z][A-Za-z0-9\s/().,&-]+?):\s*([^*\n]*?)\*\*\s*(.*)$/);
    if (bulletMatch) {
      const indent = bulletMatch[1].length;
      const key = cleanInvocationText(bulletMatch[2]).trim();
      const val = cleanInvocationText(`${bulletMatch[3]} ${bulletMatch[4]}`.trim(), { preserveFormatting: true });
      const keyLower = key.toLowerCase();

      if (indent === 0) {
        activeTop = keyLower;
        activeSub = null;
        if (keyLower === 'classification') {
          classification = cleanInvocationText(`${bulletMatch[3]} ${bulletMatch[4]}`, { preserveFormatting: false });
        } else if (keyLower === 'effect description') {
          if (val) effectParts.push(val);
        } else if (keyLower.startsWith('scaling') || keyLower.startsWith('potential damage') || keyLower === 'critical') {
          if (val) scalingParts.push(`**${key}:** ${val}`);
        } else if (keyLower !== 'parameters') {
          parameters[keyLower] = val;
        }
      } else {
        activeSub = key;
        if (activeTop === 'parameters' || activeTop === null) {
          parameters[keyLower] = val;
        } else if (activeTop === 'effect description') {
          effectParts.push(`* **${key}:** ${val}`);
        } else if (activeTop.startsWith('scaling') || activeTop.startsWith('potential damage') || activeTop === 'critical') {
          scalingParts.push(`* **${key}:** ${val}`);
        }
      }
      continue;
    }

    const trimmed = line.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith('|')) {
      tableLines.push(cleanInvocationText(trimmed, { preserveFormatting: true }));
      continue;
    }

    if (trimmed.startsWith('```') || /^\*\*\d+\s+(?:[A-Z]|x)/.test(trimmed)) {
      continue;
    }

    const cleanedLine = cleanInvocationText(trimmed, { preserveFormatting: true });
    if (activeTop === 'effect description') {
      effectParts.push(cleanedLine);
    } else if (activeTop && (activeTop.startsWith('scaling') || activeTop.startsWith('potential damage') || activeTop === 'critical')) {
      scalingParts.push(cleanedLine);
    } else if (activeSub) {
      const prev = parameters[activeSub.toLowerCase()] || '';
      parameters[activeSub.toLowerCase()] = prev ? `${prev}\n${cleanedLine}` : cleanedLine;
    }
  }

  if (tableLines.length > 0) {
    scalingParts.push(tableLines.join('\n'));
  }

  return {
    classification,
    parameters,
    effectDescription: effectParts.join('\n').trim(),
    scalingText: scalingParts.join('\n').trim(),
  };
}

function buildInvocationBodyMarkdown({
  name,
  discipline,
  focus,
  classification,
  baseDiffText,
  castingTime,
  rangeText,
  areaText,
  duration,
  resistance,
  effectDescription,
  scalingText,
}) {
  const parts = [
    `# ${name}`,
    '',
    `**Discipline**: ${discipline} (${focus})  `,
    ...(classification ? [`**Classification**: ${classification}  `] : []),
    `**Base Difficulty**: ${baseDiffText}  `,
    `**Time**: ${castingTime}  `,
    `**Range**: ${rangeText}  `,
    `**Area**: ${areaText}  `,
    `**Duration**: ${duration}  `,
    `**Resistance**: ${resistance}`,
    '',
    '## Effect Description',
    effectDescription || '',
  ];

  if (scalingText) {
    parts.push('', '## Scaling & Tactical Mechanics', scalingText);
  }

  return parts.join('\n').trim();
}

function generateDefaultInvocationKeywords(name, discipline, focus, classification, description, legacy = null) {
  const existingKw = String(legacy?.keywords || '').trim();
  const existingNeg = String(legacy?.negative_keywords || '').trim();
  const defaults = DISCIPLINE_DEFAULT_RECS[discipline] || DISCIPLINE_DEFAULT_RECS.Energy;

  if (existingKw && existingNeg) {
    return { keywords: existingKw, negative_keywords: existingNeg };
  }

  const stopWords = new Set(['creates', 'channels', 'triggers', 'within', 'target', 'creature', 'object', 'stage', 'ranks']);
  const tokens = cleanInvocationText(`${name} ${classification} ${description}`, { preserveFormatting: false })
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !stopWords.has(w));
  const uniqueTokens = [...new Set([name.toLowerCase(), discipline.toLowerCase(), focus.toLowerCase(), 'invocation', ...tokens])].slice(0, 8);

  return {
    keywords: existingKw || uniqueTokens.join(', '),
    negative_keywords: existingNeg || defaults.negative_keywords,
  };
}

/**
 * Extracts all 131 Canonical Plane B Invocations from loaded Stage 2 markdown doc entries
 * (or directly from `docs/game_rules/operator/metaphysics/4.00.*.md` when `docEntries` is omitted).
 */
export function extractAllCanonicalInvocationsFromDocs(docEntries = null, legacyInvocations = []) {
  let entries = docEntries;
  if (!entries || entries.length === 0) {
    const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
    entries = INVOCATION_V6_DOC_FILES.map((cfg) => ({
      meta: {
        canonical_path: cfg.canonicalPath,
        name: `4.00.${cfg.discipline}`,
        queue_id: undefined,
        gdoc_id: undefined,
      },
      text: fs.readFileSync(path.join(rootDir, cfg.relPath), 'utf8'),
    }));
  }

  const legacyIndex = buildLegacyInvocationIndex(legacyInvocations);
  const cfgByPath = new Map(INVOCATION_V6_DOC_FILES.map((c) => [c.canonicalPath, c]));
  const invocations = [];
  const seen = new Set();

  for (const entry of entries) {
    const canonicalPath = entry?.meta?.canonical_path;
    const cfg = cfgByPath.get(canonicalPath);
    if (!cfg || !entry?.text) continue;

    const discipline = cfg.discipline;
    const discId = `metafocus-${discipline.toLowerCase()}`;
    const ast = parseMarkdownAst(entry.text);

    for (const sec of ast.sections) {
      if (sec.level < 2 || sec.level > 3) continue;
      const headingText = cleanInvocationText(sec.heading);
      const m = headingText.match(/^\d+\.\s+(.+)$/);
      if (!m) continue;

      const name = m[1].trim();
      const dedupeKey = `${discipline.toLowerCase()}::${name.toLowerCase()}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      const focusParent = (sec.headingPath || []).find((h) => /^[IVX]+\\?\.\s+/i.test(cleanInvocationText(h))) || '';
      const rawSectionText = sec.blocks.map((b) => b.text).join('\n');
      const parsed = parseInvocationSectionBlocks(rawSectionText);

      // Determine Focus name from Classification `(Focus)` first, fallback to section parent heading
      const focusFromClass = parsed.classification.match(/^[^(]+\(([^)]+)\)/)?.[1]?.trim();
      const focusFromHeading = cleanInvocationText(focusParent)
        .replace(/^[IVX]+\.\s+/, '')
        .replace(/\s*Invocations$/i, '')
        .trim();
      const focus = focusFromClass || focusFromHeading || discipline;
      const metaSkill = `${discipline}: ${focus}`;

      // Tags & role from Classification
      const classParts = parsed.classification.split('|').map((p) => p.trim());
      const role = classParts[1] || 'Utility';
      const tags = [...(parsed.classification.matchAll(/\[([^\]]+)\]/g))].map((tm) => tm[1].trim());

      const p = parsed.parameters;
      const baseDiffText = cleanInvocationText(p['base difficulty'] || 'CR 15', { preserveFormatting: false });
      const crMatch = baseDiffText.match(/\bCR\s*(\d+)/i);
      const cr = crMatch ? Number(crMatch[1]) : 15;
      const essenceCost = computeCanonicalInvocationEssence(cr);

      const castingTime = cleanInvocationText(
        p['time'] || p['casting time'] || p['action commitment'] || '1st/2nd+ Action on the LAW-45 Successive Action Track',
        { preserveFormatting: false }
      );
      const rangeText = cleanInvocationText(
        p['range'] || p['standard range'] || 'Close',
        { preserveFormatting: false }
      );
      const areaText = cleanInvocationText(
        p['area'] || p['area / target'] || p['target'] || p['target capacity'] || 'Single Target',
        { preserveFormatting: false }
      );
      const duration = cleanInvocationText(
        p['duration'] || 'Instantaneous',
        { preserveFormatting: false }
      );
      const resistance = cleanInvocationText(
        p['resistance'] || p['saving throw'] || 'None',
        { preserveFormatting: false }
      );

      const legacy = findLegacyInvocation(discipline, name, legacyIndex);
      const rangeId = normalizeInvocationRangeId(rangeText, legacy?.range);
      const areaId = normalizeInvocationAreaId(areaText, legacy?.area);

      const effectClean = cleanInvocationText(parsed.effectDescription, { preserveFormatting: false }) || `${name} invocation for ${discipline} (${focus}).`;
      const scalingFormatted = parsed.scalingText;
      const mechanicParts = [
        cleanInvocationText(parsed.effectDescription, { preserveFormatting: true }),
        scalingFormatted,
      ].filter(Boolean);
      const mechanic = mechanicParts.join('\n\n') || effectClean;

      const defaults = DISCIPLINE_DEFAULT_RECS[discipline] || DISCIPLINE_DEFAULT_RECS.Energy;
      const recSpecies = Array.isArray(legacy?.recommended_species) && legacy.recommended_species.length > 0
        ? legacy.recommended_species
        : defaults.recommended_species;
      const recFactions = Array.isArray(legacy?.recommended_factions) && legacy.recommended_factions.length > 0
        ? legacy.recommended_factions
        : defaults.recommended_factions;
      const recOrigins = Array.isArray(legacy?.recommended_origins) && legacy.recommended_origins.length > 0
        ? legacy.recommended_origins
        : defaults.recommended_origins;
      const recOccupations = Array.isArray(legacy?.recommended_occupations) && legacy.recommended_occupations.length > 0
        ? legacy.recommended_occupations
        : defaults.recommended_occupations;

      const { keywords, negative_keywords } = generateDefaultInvocationKeywords(
        name,
        discipline,
        focus,
        parsed.classification,
        effectClean,
        legacy
      );

      const body = buildInvocationBodyMarkdown({
        name,
        discipline,
        focus,
        classification: parsed.classification,
        baseDiffText,
        castingTime,
        rangeText,
        areaText,
        duration,
        resistance,
        effectDescription: cleanInvocationText(parsed.effectDescription, { preserveFormatting: true }),
        scalingText: scalingFormatted,
      });

      const level = Math.max(1, Math.min(6, Math.ceil(cr / 5) - 1));
      const strain = Math.max(1, Number(legacy?.costs?.strain ?? (essenceCost || 1)));

      const record = {
        id: slugifyId('inv', `${discipline}_${name}`),
        ...(legacy?.id ? { v5_id: legacy.id } : {}),
        name,
        category: 'invocations',
        invocation_type: 'Canonical Invocation',
        discipline,
        focus,
        metafocus: focus,
        meta_skill: metaSkill,
        discipline_ids: [discId],
        requisite_disciplines: [discId],
        classification: parsed.classification || `${discipline} (${focus})`,
        role,
        tags,
        level,
        cr,
        base_difficulty_text: baseDiffText,
        manifestation_dc: cr,
        baseDC: cr,
        design_dc: cr,
        purchase_cr: cr,
        purchase_dc: cr,
        essence_cost: essenceCost,
        focus_cost: essenceCost,
        karma_cost: 0,
        overchannel_burn_per_essence: 2,
        casting_time: castingTime,
        cast_time: castingTime,
        time: castingTime,
        range: rangeId,
        range_text: rangeText,
        area: areaId,
        area_text: areaText,
        duration,
        saving_throw: resistance,
        resistance,
        description: effectClean,
        desc: effectClean,
        mechanic,
        mechanics: mechanic,
        scaling: scalingFormatted,
        costs: {
          cp: 1,
          bp: legacy?.costs?.bp ?? Math.max(1, level * 2),
          credits: 0,
          nodes: 0,
          sockets: 0,
          strain,
          focus: essenceCost,
          ap: legacy?.costs?.ap ?? 2,
        },
        modifiers: Array.isArray(legacy?.modifiers) ? legacy.modifiers : [],
        recommended_species: recSpecies,
        recommended_factions: recFactions,
        recommended_origins: recOrigins,
        recommended_occupations: recOccupations,
        keywords,
        negative_keywords,
        body,
        full_text: body,
        queue_id: entry.meta?.queue_id,
        source_gdoc_id: entry.meta?.gdoc_id,
        canonical_path: canonicalPath,
        source_doc: canonicalPath,
        schema_version: 'v6.309',
        visibility: 'public',
      };

      invocations.push(attachDualKeyAliases(record, 'invocations'));
    }
  }

  return invocations;
}
