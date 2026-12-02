/**
 * @file parseArchetypeV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for Chapter 1.02 Archetype division modules
 * (`1.02.Sentinels`, `1.02.Operatives`, `1.02.Visionaries`, `1.02.Savants`) and `1.02.SignatureFeatures`.
 * Combines Part I Matrix Chassis data (Primary/Secondary attributes, 4 Essential @ Rank 6,
 * 6 Supporting @ Rank 3, 2 Recommended Signature Features), Part II Unabridged Profile prose
 * (Summary, Flavor, Quote, Core Concept, Key Attributes, Tactical Role), Section II Signature Feature
 * mechanics (`1.02.SignatureFeatures`), and legacy FK-validated relational pillars from DEFAULT_ARCHETYPES.
 */

import { ALL_CANONICAL_SKILLS, resolveCanonicalSkillAlias } from '../../src/data/skillsData.js';
import { parseMarkdownAst, stripInlineMarkdown, unescapeGdocMarkdown } from '../stage2_parseEntities.mjs';

export const DIVISION_TO_SPHERE = Object.freeze({
  Sentinels: 'Sentinels (The Stabilizers)',
  Operatives: 'Operatives (The Artisans)',
  Visionaries: 'Visionaries (The Idealists)',
  Savants: 'Savants (The Rationals)',
});

export const CANONICAL_ATTRIBUTES = Object.freeze([
  'Intellect',
  'Wisdom',
  'Charisma',
  'Strength',
  'Agility',
  'Stamina',
]);

const CANONICAL_SKILL_LOOKUP = new Map(
  ALL_CANONICAL_SKILLS.map((s) => [s.name.toLowerCase().trim(), s.name])
);

const ARCHETYPE_SKILL_FALLBACKS = Object.freeze({
  intimidation: ['Intimidate'],
  pilot: ['Piloting'],
  linguistics: ['Language'],
  languages: ['Language'],
  'animal handling': ['Handler'],
  'creature handling': ['Handler'],
  endurance: ['Athletics'],
  etiquette: ['Diplomacy'],
  social: ['Diplomacy'],
  combat: ['Melee', 'Ranged'],
  'combat (any)': ['Melee', 'Ranged'],
  'combat (melee)': ['Melee'],
  'combat (ranged)': ['Ranged'],
  'combat (pistol)': ['Ranged'],
  'combat (pistols)': ['Ranged'],
  'combat (rifle)': ['Ranged'],
  'combat (rifle/pistol)': ['Ranged'],
  'combat (melee/pistol)': ['Melee', 'Ranged'],
  'combat (melee/ranged)': ['Melee', 'Ranged'],
  'combat (melee/heavy)': ['Melee', 'Heavy Weapons'],
  'combat (heavy)': ['Heavy Weapons'],
  'combat (gunnery)': ['Heavy Weapons'],
  'combat (sniper or blades)': ['Ranged', 'Melee'],
  'expression (any)': ['Acting'],
  expression: ['Acting'],
  dimension: ['Metaphysics'],
  'dimension)': ['Metaphysics'],
  'discipline: dimension': ['Metaphysics'],
  'discipline: energy': ['Metaphysics'],
  'discipline: entropy': ['Chaos'],
  'discipline (divination)': ['Metaphysics'],
  law: ['Academics'],
  'knowledge (law)': ['Academics'],
  'knowledge (law/streetwise)': ['Academics', 'Streetwise'],
  'knowledge (xenology)': ['Science'],
  'knowledge (biology)': ['Science'],
  'knowledge (astrophysics)': ['Science'],
  'knowledge (geology)': ['Science'],
  'knowledge (ecosystems)': ['Nature'],
  'vocation (administration)': ['Administrator'],
  'vocation (management)': ['Administrator'],
  'vocation (farming/laborer)': ['Farmer', 'Laborer'],
  'vocation (general)': ['Laborer'],
});

/**
 * Strip em-dash specialty annotations and resolve single or "A or B" archetype skill tokens
 * to canonical skill names in ALL_CANONICAL_SKILLS.
 */
export function normalizeArchetypeRecommendedSkills(rawList = [], fallbackList = []) {
  const out = [];
  const seen = new Set();

  const resolveSingle = (rawToken) => {
    if (!rawToken || typeof rawToken !== 'string') return [];
    const cleaned = rawToken
      .replace(/\s*\([+-]\d+\)\s*$/, '')
      .replace(/\s*[—–-]\s*[^()]*?(?:Specialty|focus)/gi, '')
      .replace(/\(\s*\)/g, '')
      .trim();
    const low = cleaned.toLowerCase();
    if (!low) return [];

    if (CANONICAL_SKILL_LOOKUP.has(low)) return [CANONICAL_SKILL_LOOKUP.get(low)];
    if (ARCHETYPE_SKILL_FALLBACKS[low]) return ARCHETYPE_SKILL_FALLBACKS[low];

    const inner = low.match(/\(([^)]+)\)/);
    const innerKey = inner ? inner[1].replace(/\s*[—–-].*$/, '').trim() : '';
    const prefixKey = low.replace(/\s*\([^)]*\)/g, '').trim();

    if (innerKey && CANONICAL_SKILL_LOOKUP.has(innerKey)) {
      return [CANONICAL_SKILL_LOOKUP.get(innerKey)];
    }
    if (innerKey && ARCHETYPE_SKILL_FALLBACKS[innerKey]) {
      return ARCHETYPE_SKILL_FALLBACKS[innerKey];
    }
    if (CANONICAL_SKILL_LOOKUP.has(prefixKey)) {
      return [CANONICAL_SKILL_LOOKUP.get(prefixKey)];
    }
    if (ARCHETYPE_SKILL_FALLBACKS[prefixKey]) {
      return ARCHETYPE_SKILL_FALLBACKS[prefixKey];
    }

    const viaAlias =
      resolveCanonicalSkillAlias(low) ||
      (innerKey && resolveCanonicalSkillAlias(innerKey)) ||
      resolveCanonicalSkillAlias(prefixKey);
    if (viaAlias?.name) return [viaAlias.name];
    return [];
  };

  for (const raw of rawList) {
    if (!raw || typeof raw !== 'string') continue;
    // Handle parenthetical "or" like "Vocation (Mechanic or Salvager)" or "Singing or String (Expression)"
    const expanded = String(raw)
      .replace(/\bVocation\s*\(([^)]+?)\s+or\s+([^)]+?)\)/gi, '$1 or $2')
      .replace(/\(\s*or\s+([^)]+)\)/gi, ' or $1')
      .replace(/\s*\(Expression\)/gi, '')
      .split(/\s+\bor\b\s+|\s*\/\s*/i)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const part of expanded) {
      for (const sName of resolveSingle(part)) {
        if (sName && !seen.has(sName)) {
          seen.add(sName);
          out.push(sName);
        }
      }
    }
  }

  if (out.length === 0 && Array.isArray(fallbackList)) {
    for (const fb of fallbackList) {
      for (const sName of resolveSingle(fb)) {
        if (sName && !seen.has(sName)) {
          seen.add(sName);
          out.push(sName);
        }
      }
    }
  }

  return out;
}

/**
 * Normalize composite or parenthetical attribute expressions (e.g. "Strength or Agility",
 * "Intellect (+5 Perc)") to one of the 6 canonical BASTION attributes.
 */
export function normalizeCanonicalAttribute(rawStr = '') {
  const cleaned = stripInlineMarkdown(unescapeGdocMarkdown(rawStr))
    .replace(/\([^)]*\)/g, ' ')
    .trim();
  const candidates = cleaned.split(/\s+\bor\b\s+|\s*\/\s*|,/i).map((s) => s.trim());
  for (const cand of candidates) {
    const found = CANONICAL_ATTRIBUTES.find((attr) =>
      cand.toLowerCase().startsWith(attr.toLowerCase())
    );
    if (found) return found;
  }
  const fallback = CANONICAL_ATTRIBUTES.find((attr) =>
    cleaned.toLowerCase().includes(attr.toLowerCase())
  );
  return fallback || 'Intellect';
}

/**
 * Parse Section II mechanized tables from `1.02.SignatureFeatures.md`.
 * Returns Map<lowercaseName, { name, prerequisite, benefit, notes }>.
 */
export function parseSignatureFeaturesCatalog(sigFeatMarkdown = '') {
  const map = new Map();
  const unescaped = unescapeGdocMarkdown(sigFeatMarkdown);
  for (const rawLine of unescaped.split('\n')) {
    const line = rawLine.trim();
    if (!line.startsWith('|')) continue;
    const cols = line
      .split('|')
      .slice(1, -1)
      .map((c) => stripInlineMarkdown(c));
    if (cols.length < 4) continue;
    const [name, prerequisite, benefit, notes] = cols;
    if (!name || /^feature name$/i.test(name) || /^:?-+:?$/.test(name)) continue;
    map.set(name.toLowerCase(), {
      name,
      prerequisite: prerequisite || 'None',
      benefit: benefit || '',
      notes: notes || 'General',
    });
  }
  return map;
}

function splitCleanList(raw = '') {
  return stripInlineMarkdown(unescapeGdocMarkdown(raw))
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Extract flavor prose and mantra quote from italicized Part II paragraph lines.
 */
function parseFlavorAndQuote(blocks = []) {
  let summary = '';
  let flavor = '';
  let quote = '';

  for (const block of blocks) {
    if (block.type !== 'paragraph') continue;
    const raw = unescapeGdocMarkdown(block.text || '').trim();
    if (!raw) continue;

    // Split paragraphs where both plain summary and italicized flavor/quote sit together
    const subLines = raw
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    for (const sub of subLines) {
      if (sub.startsWith('*') && sub.endsWith('*') && !sub.startsWith('**')) {
        let inner = sub.slice(1, -1).trim();
        // Extract trailing "quote" inside the same italic block (with or without internal *...* markers)
        const qMatch = inner.match(/(?:^|\s)[*_]?"([^"]+)"[_*]?\s*$/);
        if (qMatch && !quote) {
          quote = `"${qMatch[1].replace(/\s+/g, ' ').trim()}"`;
          inner = inner.slice(0, qMatch.index).trim();
        }
        const cleanFlavor = stripInlineMarkdown(inner);
        if (cleanFlavor && !flavor) flavor = cleanFlavor;
      } else if (!summary) {
        summary = stripInlineMarkdown(sub);
      }
    }
  }

  return { summary, flavor, quote };
}

function parsePart2Bullets(blocks = []) {
  const fields = {};
  for (const block of blocks) {
    if (block.type !== 'list' && block.type !== 'paragraph') continue;
    const text = unescapeGdocMarkdown(block.text || '');
    for (const rawLine of text.split('\n')) {
      const line = rawLine.trim();
      if (!/^[*-]\s+/.test(line)) continue;
      const m = line.match(/^[*-]\s+\*\*([^:*]+?):?\*\*:?\s*(.+)$/);
      if (!m) continue;
      const key = stripInlineMarkdown(m[1]).replace(/:$/, '').trim().toLowerCase();
      fields[key] = stripInlineMarkdown(m[2]).replace(/\.$/, '').trim();
    }
  }
  return fields;
}

function getField(fields, pattern) {
  for (const [k, v] of Object.entries(fields)) {
    if (pattern.test(k)) return v;
  }
  return '';
}

function buildArchetypeMarkdownBody({
  archetypeNumber,
  name,
  sphere,
  division,
  summary,
  flavor,
  quote,
  coreConcept,
  keyAttributes,
  primaryAttribute,
  secondaryAttribute,
  essentialSkills,
  supportingSkills,
  signatureFeaturesDetail,
  recommendedOccupations,
  recommendedOrigins,
  recommendedFactions,
  tacticalRole,
}) {
  const lines = [
    `# ${name} [Archetype ${String(archetypeNumber).padStart(2, '0')} of 100]`,
    '',
  ];
  if (summary) {
    lines.push(summary, '');
  }
  if (flavor) {
    lines.push(`*${flavor}*`, '');
  }
  if (quote) {
    lines.push(`> *${quote}*`, '');
  }

  lines.push(
    `## 80-CP Archetype Chassis (${division} — ${sphere})`,
    '',
    `- **Core Concept:** ${coreConcept}`,
    `- **Key Attributes (25 CP):** ${keyAttributes || `${primaryAttribute} (+3 Primary — 15 CP), ${secondaryAttribute} (+2 Secondary — 10 CP)`}`,
    `- **Essential Skills (4 at Rank 6 — 24 CP):** ${essentialSkills.join(', ')}`,
    `- **Supporting Skills (6 at Rank 3 — 18 CP):** ${supportingSkills.join(', ')}`,
    `- **Recommended Signature Features (2 CP each in 13-CP Feature & Trait Budget):** ${signatureFeaturesDetail.map((d) => d.name).join(', ')}`,
    `- **Recommended Occupations:** ${recommendedOccupations.join(', ')}`,
    `- **Recommended Origins:** ${recommendedOrigins.join(', ')}`,
    `- **Recommended Factions:** ${recommendedFactions.join(', ')}`,
    `- **Tactical Role:** ${tacticalRole}`,
  );

  if (signatureFeaturesDetail.length > 0) {
    lines.push('', '## Recommended Signature Features (1.02.SignatureFeatures)');
    for (const sf of signatureFeaturesDetail) {
      lines.push(
        '',
        `### ${sf.name} (2 CP Recommended / 3 CP Standard)`,
        `- **Prerequisite:** ${sf.prerequisite || 'None'}`,
        `- **Classification:** ${sf.notes || 'General'}`,
        `- **Benefit / Effect:** ${sf.benefit}`
      );
    }
  }

  return lines.join('\n').trim();
}

/**
 * Extract all 25 canonical archetypes from a v6.309 1.02 Division Markdown doc entry.
 */
export function extractCanonicalArchetypesFromDivision(
  entry,
  { legacyByName = new Map(), sigFeatureMap = new Map() } = {}
) {
  const rawMd = entry?.text ?? entry?.rawMarkdown ?? '';
  if (!rawMd) return [];

  const canonicalPath = entry?.meta?.canonical_path || '';
  const division = canonicalPath.split('/').pop().replace(/^1\.02\./, '').trim();
  const sphere = DIVISION_TO_SPHERE[division] || 'Sentinels (The Stabilizers)';
  const ast = parseMarkdownAst(rawMd);

  // Build Part II detail lookup keyed by 2-3 digit number prefix
  const part2ByNum = new Map();
  for (const sec of ast.sections) {
    const cleanHeading = stripInlineMarkdown(unescapeGdocMarkdown(sec.heading || ''));
    const hm = cleanHeading.match(/^(\d{1,3})\.\s+(.+?)\s+\[ARCHETYPE\s+(\d+)\s+of\s+100\]/i);
    if (!hm) continue;
    const archNum = Number(hm[3] || hm[1]);
    const { summary, flavor, quote } = parseFlavorAndQuote(sec.blocks);
    const fields = parsePart2Bullets(sec.blocks);

    part2ByNum.set(archNum, {
      summary,
      flavor,
      quote,
      core_concept: getField(fields, /^core concept$/i),
      key_attributes: getField(fields, /^key attributes$/i),
      recommended_occupations_prose: getField(fields, /^recommended occupations$/i),
      recommended_origins_prose: getField(fields, /^recommended origins$/i),
      recommended_factions_prose: getField(fields, /^recommended factions$/i),
      tactical_role: getField(fields, /^tactical role$/i),
    });
  }

  const part1Idx = ast.sections.findIndex((s) => /Part I\b/i.test(s.heading));
  if (part1Idx === -1) return [];
  const tblSec = ast.sections.slice(part1Idx).find((s) => s.blocks.some((b) => b.type === 'table'));
  const tbl = tblSec?.blocks.find((b) => b.type === 'table')?.table;
  if (!tbl) return [];

  const results = [];

  for (const { record } of tbl.rows) {
    const numRaw = stripInlineMarkdown(record['#'] || record['# (Div #)'] || '');
    const numMatch = numRaw.match(/\d+/);
    const archetypeNumber = numMatch ? Number(numMatch[0]) : 0;
    const part1Name = stripInlineMarkdown(record['Archetype'] || '');
    if (!part1Name || !archetypeNumber) continue;

    const legacyMeta = legacyByName.get(part1Name.toLowerCase().trim()) || null;
    const name = legacyMeta?.name || part1Name;

    const attrRaw = record['Attributes (+3 Pri / +2 Sec)'] || '';
    const [rawPri = '', rawSec = ''] = attrRaw.split('/').map((s) => s.trim());
    const primaryAttribute = normalizeCanonicalAttribute(rawPri);
    let secondaryAttribute = normalizeCanonicalAttribute(rawSec);
    if (secondaryAttribute === primaryAttribute) {
      secondaryAttribute =
        CANONICAL_ATTRIBUTES.find((a) => a !== primaryAttribute) || 'Wisdom';
    }

    const essKey = Object.keys(record).find((k) => /Essential Skills/i.test(k));
    const supKey = Object.keys(record).find((k) => /Supporting Skills/i.test(k));
    const sigKey = Object.keys(record).find((k) => /Signature Features/i.test(k));

    const essentialSkills = splitCleanList(record[essKey] || '');
    const supportingSkills = splitCleanList(record[supKey] || '');
    const signatureFeatures = splitCleanList(record[sigKey] || '');

    const signatureFeaturesDetail = signatureFeatures.map((sfName) => {
      const hit = sigFeatureMap.get(sfName.toLowerCase());
      return (
        hit || {
          name: sfName,
          prerequisite: 'None',
          benefit: `${name} Signature Feature (${sfName}).`,
          notes: 'General',
        }
      );
    });

    const p2 = part2ByNum.get(archetypeNumber) || {};
    const summary = p2.summary || legacyMeta?.summary || '';
    const flavor = p2.flavor || legacyMeta?.flavor || '';
    const quote = p2.quote || legacyMeta?.quote || '';
    const coreConcept = p2.core_concept || legacyMeta?.core_concept || '';
    const tacticalRole = p2.tactical_role || legacyMeta?.tactical_role || '';
    const keyAttributes =
      p2.key_attributes ||
      `${primaryAttribute} (+3 Primary — 15 CP), ${secondaryAttribute} (+2 Secondary — 10 CP)`;

    const recommendedSpecies = Array.isArray(legacyMeta?.recommended_species)
      ? legacyMeta.recommended_species
      : [];
    const recommendedFactions = Array.isArray(legacyMeta?.recommended_factions)
      ? legacyMeta.recommended_factions
      : [];
    const recommendedOrigins = Array.isArray(legacyMeta?.recommended_origins)
      ? legacyMeta.recommended_origins
      : [];
    const recommendedOccupations = Array.isArray(legacyMeta?.recommended_occupations)
      ? legacyMeta.recommended_occupations
      : [];
    const recommendedFeatures = Array.isArray(legacyMeta?.recommended_features)
      ? legacyMeta.recommended_features
      : ['general-quick', 'ability-iron-will'];
    const recommendedSkills = normalizeArchetypeRecommendedSkills(
      essentialSkills,
      legacyMeta?.recommended_skills || []
    );

    const descParts = [summary];
    if (flavor) descParts.push(`*${flavor}*`);
    if (quote) descParts.push(`_${quote}_`);
    const description = descParts.filter(Boolean).join('\n\n');

    const body = buildArchetypeMarkdownBody({
      archetypeNumber,
      name,
      sphere,
      division,
      summary,
      flavor,
      quote,
      coreConcept,
      keyAttributes,
      primaryAttribute,
      secondaryAttribute,
      essentialSkills,
      supportingSkills,
      signatureFeaturesDetail,
      recommendedOccupations: recommendedOccupations.length > 0 ? recommendedOccupations : [p2.recommended_occupations_prose].filter(Boolean),
      recommendedOrigins: recommendedOrigins.length > 0 ? recommendedOrigins : [p2.recommended_origins_prose].filter(Boolean),
      recommendedFactions: recommendedFactions.length > 0 ? recommendedFactions : [p2.recommended_factions_prose].filter(Boolean),
      tacticalRole,
    });

    results.push({
      archetype_number: archetypeNumber,
      name,
      division,
      sphere,
      category: 'archetypes',
      cp: 80,
      cp_chassis: 80,
      bp_chassis: 80,
      costs: { cp: 80, bp: 80 },
      is_optional_guidance: true,
      v5_id: legacyMeta?.id || '',
      primary_attribute: primaryAttribute,
      secondary_attribute: secondaryAttribute,
      key_attributes: keyAttributes,
      essential_skills: essentialSkills,
      supporting_skills: supportingSkills,
      recommended_skills: recommendedSkills,
      signature_features: signatureFeatures,
      signature_traits: signatureFeatures,
      traits: signatureFeatures,
      signature_features_detail: signatureFeaturesDetail,
      recommended_features: recommendedFeatures,
      core_concept: coreConcept,
      tactical_role: tacticalRole,
      summary,
      flavor,
      quote,
      description,
      body,
      full_text: body,
      recommended_species: recommendedSpecies,
      recommended_factions: recommendedFactions,
      recommended_origins: recommendedOrigins,
      recommended_occupations: recommendedOccupations,
      ...(Array.isArray(legacyMeta?.faction_subdivisions) && legacyMeta.faction_subdivisions.length > 0
        ? { faction_subdivisions: legacyMeta.faction_subdivisions }
        : {}),
      keywords: legacyMeta?.keywords || '',
      negative_keywords: legacyMeta?.negative_keywords || '',
      modifiers: Array.isArray(legacyMeta?.modifiers) ? legacyMeta.modifiers : [],
    });
  }

  return results;
}
