/**
 * @file parseOriginV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for Chapter 1.05 Origin modules (`Q-161..Q-171`).
 * Extracts calibrated EUFT WS modifiers, habitats, 20-SP Society Skills, 10 Curated
 * Recommended Features (-1 CP), full unified Source A + Source B Origin Traits
 * (narrative + mechanics), and unabridged v6 Markdown bodies.
 */

import { stripInlineMarkdown, unescapeGdocMarkdown } from '../stage2_parseEntities.mjs';

export const V5_TO_V6_ORIGIN_QUEUE_MAP = Object.freeze({
  'origin-agricultural': 'Q-161',
  'origin-aquatic': 'Q-162',
  'origin-colony': 'Q-163',
  'origin-enlightened': 'Q-164',
  'origin-hostile': 'Q-165',
  'origin-industrial': 'Q-166',
  'origin-leisure': 'Q-167',
  'origin-militaristic': 'Q-168',
  'origin-research': 'Q-169',
  'origin-spacer': 'Q-170',
  'origin-urban': 'Q-171',
});

export const QUEUE_TO_V5_ORIGIN_ID = Object.freeze(
  Object.fromEntries(Object.entries(V5_TO_V6_ORIGIN_QUEUE_MAP).map(([k, v]) => [v, k]))
);

/**
 * Canonical 1.05 ORIGINS (Q-160) EUFT Wealth Modifier & Habitat calibration.
 */
export const ORIGIN_CALIBRATION_TABLE = Object.freeze({
  'Q-161': { ws_modifier: 0, habitat: 'Planetary Biome' },
  'Q-162': { ws_modifier: 1, habitat: 'Aquatic & Oceanic' },
  'Q-163': { ws_modifier: 0, habitat: 'Frontier Outpost' },
  'Q-164': { ws_modifier: 2, habitat: 'Sanctuary & Arcane' },
  'Q-165': { ws_modifier: 0, habitat: 'Death World & Extreme' },
  'Q-166': { ws_modifier: 2, habitat: 'Industrial Heavy' },
  'Q-167': { ws_modifier: 3, habitat: 'Resort & Paradise' },
  'Q-168': { ws_modifier: 0, habitat: 'Military Stronghold' },
  'Q-169': { ws_modifier: 2, habitat: 'Science & Laboratory' },
  'Q-170': { ws_modifier: 1, habitat: 'Deep Void & Station' },
  'Q-171': { ws_modifier: 1, habitat: 'Sprawl & Arcology' },
});

function slugifyTraitId(name = '') {
  return String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function cleanBulletValue(cleanText, labelPattern) {
  for (const line of cleanText.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('*')) continue;
    const m = trimmed.match(/^\*\s+\*\*([^:*]+?):?\*\*:?\s*(.+)$/);
    if (!m) continue;
    const key = stripInlineMarkdown(m[1]).replace(/:$/, '').trim();
    if (labelPattern.test(key)) {
      return stripInlineMarkdown(m[2]).trim();
    }
  }
  return '';
}

function cleanSocietySkillCell(rawCell = '') {
  // Strip markdown links first so `[1.07.Physical](https://...)` -> `1.07.Physical`,
  // while keeping linked skill names like `[Knowledge (Physics) & Knowledge (Science)](https://...)`.
  let text = stripInlineMarkdown(rawCell)
    .replace(/\(\s*LAW-\d+[^)]*\)/gi, '')
    .replace(/\(\s*standalone Core Mental Skill[^)]*\)/gi, '')
    .replace(/\(\s*[\d.]+\s*[^)]*\)/g, '')
    .replace(/\(\s*Source\s+[AB][^)]*\)/gi, '')
    .replace(/\(\s*Codex[^)]*\)/gi, '')
    .replace(/\([^)]*\bspecs?\b[^)]*\)/gi, '')
    .replace(/\(\s*when\s+Awakened[^)]*\)/gi, '')
    .replace(/\s*\u2014\s*or\s+Open\s+ANY[\s\S]*$/i, '')
    .replace(/\s*--\s*or\s+Open\s+ANY[\s\S]*$/i, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  const results = [];
  const pushUnique = (val) => {
    const cleaned = String(val || '')
      .replace(/^[,;\s&]+|[,;\s&]+$/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (cleaned && !results.includes(cleaned)) {
      results.push(cleaned);
    }
  };

  // Handle "Athletics — and Physical (Any)" / "Diplomacy — and Social (Any)"
  if (/\s+[\u2014\-]+\s+and\s+/i.test(text)) {
    const parts = text.split(/\s+[\u2014\-]+\s+and\s+/i);
    for (const part of parts) {
      for (const expanded of cleanSocietySkillCell(part)) {
        pushUnique(expanded);
      }
    }
    return results;
  }

  // Handle "Attune and Metafocus Discipline Skills"
  if (/^Attune\s+and\s+Metafocus/i.test(text)) {
    pushUnique('Attune');
    pushUnique('Metafocus Discipline');
    return results;
  }

  // Handle "Any 1 Combat Skill"
  if (/^Any\s+\d+\s+Combat\s+Skill/i.test(text)) {
    pushUnique('Combat (Any)');
    return results;
  }

  // Handle "Knowledge (Physics) & Knowledge (Science) — or Knowledge: Any"
  if (text.includes(' & ')) {
    const ampParts = text
      .replace(/\s*[\u2014\-]+\s*or\s+Knowledge:\s*Any/i, '')
      .split(/\s*&\s*/);
    for (const part of ampParts) {
      pushUnique(part);
    }
    return results;
  }

  // Handle "Vocation (...)"
  if (/^Vocation\b/i.test(text)) {
    if (/\bVocation\s*(?:\(\s*Any\s*\)|:\s*Any)/i.test(text)) {
      pushUnique('Vocation (Any)');
      return results;
    }
    const vm = text.match(/^Vocation\s*\(([^)]+)\)/i);
    if (vm) {
      const inner = vm[1]
        .replace(/[\u2014\-]+\s*or\s+Open[\s\S]*$/i, '')
        .replace(/:[\s\S]*$/, '')
        .trim();
      const subs = inner.split(',').map((s) => s.trim()).filter(Boolean);
      if (subs.length > 0 && subs.length <= 4) {
        subs.forEach((sub) => pushUnique(`Vocation (${sub})`));
        return results;
      }
    }
    pushUnique('Vocation (Any)');
    return results;
  }

  // Handle "Knowledge (A, B, C)" (and any trailing ", Technology" / "and Medicine")
  const km = text.match(/^Knowledge\s*\(([^)]+)\)/i);
  if (km) {
    const inner = km[1].replace(/\s*[\u2014\-]+\s*or\s+Knowledge:\s*Any/i, '').trim();
    const subs = inner.split(',').map((s) => s.trim()).filter(Boolean);
    for (const sub of subs) {
      pushUnique(`Knowledge (${sub})`);
    }
    const rest = text
      .slice(km[0].length)
      .replace(/\s*[\u2014\-]+\s*or\s+Knowledge[\s\S]*$/i, '')
      .replace(/^\s*(?:,|&|\band\b)\s*/i, '')
      .trim();
    if (rest) {
      for (const extra of cleanSocietySkillCell(rest)) {
        pushUnique(extra);
      }
    }
    return results;
  }

  pushUnique(text);
  return results;
}

function extractSocietySkillsFromText(cleanText) {
  const secMatch = cleanText.match(
    /^#{2,3}\s+\*{0,3}2\.?\s+Canonical Society Skills[\s\S]*?(?=\r?\n#{2,3}\s+\*{0,3}3\.?\s+Curated Origin Recommended Features|(?![\s\S]))/im
  );
  if (!secMatch) return [];

  const skills = [];
  for (const line of secMatch[0].split('\n')) {
    const rowMatch = line.match(/^\|\s*([^|\n]+?)\s*\|/);
    if (!rowMatch) continue;
    const rawCell = rowMatch[1].trim();
    if (!rawCell || /^:/.test(rawCell) || /^Eligible Society Skill/i.test(rawCell)) continue;
    for (const sk of cleanSocietySkillCell(rawCell)) {
      if (sk && !skills.includes(sk)) {
        skills.push(sk);
      }
    }
  }
  return skills;
}

const COMPOUND_FEATURE_NAMES = new Set([
  'Benefit (Equipment)',
  'Benefit (Status)',
  'Benefit (Wealth)',
  'Benefit (Authority)',
  'Companion (Beast)',
  'Life Support (Aquatic)',
  'Life Support (Vacuum)',
  'Sense (Magic)',
  'Skill Specialization (Vocation)',
]);

function cleanRecommendedFeatureCell(rawCell = '') {
  let text = stripInlineMarkdown(rawCell).trim();
  if (!text || /^Open\b/i.test(text)) return '';

  // Remove inline progression chains / LAW notes / Codex aliases / DR notes
  text = text
    .replace(/\(\s*\u2192[^)]*\)/g, '')
    .replace(/\(\s*LAW-\d+[^)]*\)/gi, '')
    .replace(/\(\s*Codex:[^)]*\)/gi, '')
    .replace(/\(\s*\+?\d+\s*Max KP[^)]*\)/gi, '')
    .replace(/\(\s*DR\s+\d+[^)]*\)/gi, '')
    .replace(/\(\s*2d10[^)]*\)/gi, '')
    .replace(/\(\s*via\s+[^)]*\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // Handle "Born Leader / Natural Leader" -> keep intact or "Researcher / Scholar" -> keep intact
  if (COMPOUND_FEATURE_NAMES.has(text)) {
    return text;
  }

  // Handle Resistance (Poison, Disease, or Radiation)
  if (/^Resistance\s*\(/i.test(text)) {
    return text;
  }

  // Handle Skill Focus (...) -> clean canonical 'Skill Focus'
  if (/^Skill Focus\s*\(/i.test(text)) {
    return 'Skill Focus';
  }

  // Any remaining trailing parenthetical examples on single-word features if not in compound allowlist:
  // e.g. Life Support (Aquatic), Companion (Beast) were caught above; strip stray trailing parens just in case
  return text.replace(/\(\s*\)/g, '').trim();
}

function extractRecommendedFeaturesFromText(cleanText) {
  const secMatch = cleanText.match(
    /^#{2,3}\s+\*{0,3}3\.?\s+Curated Origin Recommended Features[\s\S]*?(?=\r?\n#{2,3}\s+\*{0,3}4\.?\s+Typical Playable Archetypes|(?![\s\S]))/im
  );
  if (!secMatch) return [];

  const features = [];
  for (const line of secMatch[0].split('\n')) {
    const rowMatch = line.match(/^\|\s*([^|\n]+?)\s*\|/);
    if (!rowMatch) continue;
    const rawCell = rowMatch[1].trim();
    if (!rawCell || /^:/.test(rawCell) || /^Recommended Feature/i.test(rawCell)) continue;
    const cleaned = cleanRecommendedFeatureCell(rawCell);
    if (cleaned && !features.includes(cleaned)) {
      features.push(cleaned);
    }
  }
  return features;
}

const ORIGIN_TRAIT_MINOR_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'by', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'with'
]);
const ORIGIN_TRAIT_ACRONYMS = new Set([
  'AI', 'EMP', 'EVA', 'FTL', 'HUD', 'IP', 'PR', 'SP', 'SR', 'TL', 'ML', 'WS', 'CP', 'CR', 'UDU', 'VI', 'VIP'
]);

function cleanOriginTraitHeading(rawHeading = '') {
  let title = stripInlineMarkdown(rawHeading)
    .replace(/^[\*\#\-\d\.\\\s]+/, '')
    .replace(/\s*\(\s*Source\s+[AB][^)]*\)\s*/gi, ' ')
    .replace(/\*+/g, '')
    .replace(/:$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (title === title.toUpperCase() && /[A-Z]/.test(title)) {
    const words = title.split(/\s+/);
    title = words
      .map((w, idx) => {
        if (ORIGIN_TRAIT_ACRONYMS.has(w)) return w;
        const lower = w.toLowerCase();
        if (idx > 0 && ORIGIN_TRAIT_MINOR_WORDS.has(lower)) return lower;
        return lower
          .split('-')
          .map((seg, sIdx) => {
            if (!seg) return seg;
            if ((idx > 0 || sIdx > 0) && ORIGIN_TRAIT_MINOR_WORDS.has(seg)) return seg;
            return seg.replace(/(^|[/])([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
          })
          .join('-');
      })
      .join(' ');
  }
  return title;
}

function extractTraitsFromPartIII(cleanText) {
  const partMatch = cleanText.match(
    /^#{1,2}\s+\*{0,3}Part\s+III[^\n]*\r?\n([\s\S]*?)(?=\r?\n#{1,2}\s+\*{0,3}Part\s+IV|(?![\s\S]))/im
  );
  if (!partMatch) return { traits: [], traits_detail: [] };

  const block = partMatch[1];
  const headingMatches = [...block.matchAll(/^#{2,3}\s+\*{0,3}(.+?)\*{0,3}\s*$/gm)];
  const traits = [];
  const traitsDetail = [];

  for (let i = 0; i < headingMatches.length; i++) {
    const match = headingMatches[i];
    const rawTitle = match[1];
    if (/EUFT|Equipment Reference|Selection\s*&|Selection\s+and/i.test(rawTitle)) continue;

    const cleanName = cleanOriginTraitHeading(rawTitle);
    if (!cleanName || /^[\*\d\.\s\#\-]+/.test(cleanName)) continue;

    const startIdx = match.index + match[0].length;
    const endIdx = i + 1 < headingMatches.length ? headingMatches[i + 1].index : block.length;
    const sectionBody = block.slice(startIdx, endIdx);

    const descMatch = sectionBody.match(
      /^(?:\*|\d+\.)\s+\*{0,3}Narrative Upbringing:\*{0,3}\s*(.+)$/im
    );
    const mechMatch = sectionBody.match(
      /^(?:\*|\d+\.)\s+\*{0,3}Canonical Mechanical Benefit:\*{0,3}\s*(.+)$/im
    );

    const description = descMatch ? stripInlineMarkdown(descMatch[1]).trim() : '';
    const mechanic = mechMatch ? stripInlineMarkdown(mechMatch[1]).trim() : '';

    if (!description && !mechanic) continue;
    if (traits.includes(cleanName)) continue;

    traits.push(cleanName);
    traitsDetail.push({
      id: `trait-${slugifyTraitId(cleanName)}`,
      name: cleanName,
      tier: 'Basic',
      classification: 'Origin Trait',
      description,
      desc: description,
      mechanic,
      mechanics: mechanic,
      cpCost: 1,
      rules: 'Origin Trait (2 Free at 0 CP; +1 CP extra).',
    });
  }

  return { traits, traits_detail: traitsDetail };
}

function extractWsTextFromHeader(cleanText) {
  const lineMatch = cleanText.match(
    /^\*\s+\*\*EUFT Starting Wealth Score Modifier:\s*\*{0,3}\s*([^\n]+)/im
  );
  if (!lineMatch) return '';
  const cleaned = stripInlineMarkdown(lineMatch[1]).trim();
  const parenMatch = cleaned.match(/\(([^)]+(?:\([^)]+\)[^)]*)*)\)\s*$/);
  return parenMatch ? parenMatch[1].trim() : cleaned;
}

/**
 * Extracts a canonical v6.309 Origin record from a parsed Stage 1 entry
 * (`Q-161`–`Q-171`) merged with relational metadata from `legacyMeta`.
 */
export function extractCanonicalOriginV6(entry, legacyMeta = {}) {
  const queueId = entry?.meta?.queue_id || legacyMeta.queue_id || '';
  const v5Id = QUEUE_TO_V5_ORIGIN_ID[queueId] || legacyMeta.id || '';
  const calibration = ORIGIN_CALIBRATION_TABLE[queueId] || {
    ws_modifier: Number(legacyMeta.ws_modifier ?? 0),
    habitat: legacyMeta.habitat || 'Planetary Biome',
  };

  const cleanText = unescapeGdocMarkdown(entry?.text ?? entry?.rawMarkdown ?? '').trim();
  const h1Match = cleanText.match(/^#\s+(.+)$/m);
  const h1 = h1Match ? stripInlineMarkdown(h1Match[1]) : '';

  const classVal = cleanBulletValue(cleanText, /^Origin Classification$/i);
  const rawName = (classVal || legacyMeta.name || entry?.meta?.name?.replace(/^1\.05\./, '') || '')
    .replace(/^\d+\.\s*/, '')
    .split('(')[0]
    .trim();
  const name = legacyMeta.name || rawName || h1;

  const overview = cleanBulletValue(cleanText, /^Planetary Upbringing Overview$/i) || legacyMeta.overview || '';
  const execSummary = cleanBulletValue(cleanText, /^Focus Statement$/i);
  const description = overview || execSummary || legacyMeta.description || '';
  const economicContext = extractWsTextFromHeader(cleanText) || legacyMeta.economic_context || '';

  const societySkills = extractSocietySkillsFromText(cleanText);
  const recommendedFeatures = extractRecommendedFeaturesFromText(cleanText);
  const { traits, traits_detail } = extractTraitsFromPartIII(cleanText);

  const wsNum = Number(calibration.ws_modifier ?? 0);
  const wealthModifier = `+${wsNum} WS`;

  return {
    name,
    v5_id: v5Id || undefined,
    queue_id: queueId || undefined,
    category: 'origins',
    habitat: calibration.habitat || legacyMeta.habitat || 'Planetary Biome',
    ws_modifier: wsNum,
    wealth_modifier: wealthModifier,
    economic_context: economicContext,
    skill_points: 20,
    free_skill_ranks: 20,
    free_background_traits: 2,
    recommended_feature_discount_cp: 1,
    cp: 0,
    costs: { cp: 0, bp: 0 },
    society_skills: societySkills.length > 0 ? societySkills : (legacyMeta.society_skills || []),
    recommended_skills: societySkills.length > 0 ? societySkills : (legacyMeta.society_skills || []),
    recommended_features: recommendedFeatures.length > 0 ? recommendedFeatures : (legacyMeta.recommended_features || []),
    traits: traits.length > 0 ? traits : (legacyMeta.traits || []),
    traits_detail: traits_detail.length > 0 ? traits_detail : (legacyMeta.traits_detail || []),
    archetypes: Array.isArray(legacyMeta.archetypes) ? legacyMeta.archetypes : [],
    recommended_species: Array.isArray(legacyMeta.recommended_species) ? legacyMeta.recommended_species : [],
    recommended_factions: Array.isArray(legacyMeta.recommended_factions) ? legacyMeta.recommended_factions : [],
    recommended_occupations: Array.isArray(legacyMeta.recommended_occupations) ? legacyMeta.recommended_occupations : [],
    keywords: legacyMeta.keywords || '',
    negative_keywords: legacyMeta.negative_keywords || '',
    modifiers: Array.isArray(legacyMeta.modifiers) ? legacyMeta.modifiers : [],
    overview,
    description,
    body: cleanText,
    full_text: cleanText,
  };
}
