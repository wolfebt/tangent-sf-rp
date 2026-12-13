/**
 * @file parseOccupationV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for Chapter 1.06 Occupation modules (`Q-173..Q-185`).
 * Extracts calibrated EUFT Base WS, career field, 20-SP Professional Skills, Dual-Access
 * Recommended Features (canonical Feature Category + curated 1.08 Signature Features),
 * unified Universal + Career-Specific Occupational Traits, and unabridged v6 Markdown bodies.
 */

import { stripInlineMarkdown, unescapeGdocMarkdown } from '../stage2_parseEntities.mjs';

export const V5_TO_V6_OCCUPATION_QUEUE_MAP = Object.freeze({
  'occupation-adept': 'Q-173',
  'occupation-agent': 'Q-174',
  'occupation-builder': 'Q-175',
  'occupation-citizen': 'Q-176',
  'occupation-criminal': 'Q-177',
  'occupation-drifter': 'Q-178',
  'occupation-entertainer': 'Q-179',
  'occupation-merchant': 'Q-180',
  'occupation-representative': 'Q-181',
  'occupation-scholar': 'Q-182',
  'occupation-scout': 'Q-183',
  'occupation-soldier': 'Q-184',
  'occupation-specialist': 'Q-185',
});

export const QUEUE_TO_V5_OCCUPATION_ID = Object.freeze(
  Object.fromEntries(Object.entries(V5_TO_V6_OCCUPATION_QUEUE_MAP).map(([k, v]) => [v, k]))
);

/**
 * Canonical 1.06 OCCUPATIONS (Q-172) EUFT Base WS, Career Field & Category Discount calibration.
 */
export const OCCUPATION_CALIBRATION_TABLE = Object.freeze({
  'Q-173': { base_ws: 4, field: 'Arcane & Psionic', feature_category: 'Discipline Features' },
  'Q-174': { base_ws: 2, field: 'Covert & Espionage', feature_category: 'General Features' },
  'Q-175': { base_ws: 3, field: 'Engineering & Crafting', feature_category: 'Skill Features' },
  'Q-176': { base_ws: 2, field: 'Civil & Domestic', feature_category: 'General Features' },
  'Q-177': { base_ws: 4, field: 'Underworld & Illicit', feature_category: 'Skill Features' },
  'Q-178': { base_ws: 1, field: 'Frontier & Exploration', feature_category: 'General Features' },
  'Q-179': { base_ws: 5, field: 'Arts & Performance', feature_category: 'Skill Features' },
  'Q-180': { base_ws: 5, field: 'Commerce & Trade', feature_category: 'Skill Features' },
  'Q-181': { base_ws: 6, field: 'Politics & Diplomacy', feature_category: 'Skill Features' },
  'Q-182': { base_ws: 3, field: 'Science & Academics', feature_category: 'Skill Features' },
  'Q-183': { base_ws: 1, field: 'Recon & Wilderness', feature_category: 'General Features' },
  'Q-184': { base_ws: 1, field: 'Military & Combat', feature_category: 'Combat Features' },
  'Q-185': { base_ws: 3, field: 'High-Tech & Tactics', feature_category: 'Skill Features' },
});

const UNIVERSAL_TRAIT_NAMES = new Set([
  'Background',
  'Trade Tools',
  'High Pay',
  'Professionalism',
]);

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

function cleanProfSkillCell(rawCell = '') {
  let text = stripInlineMarkdown(rawCell)
    .replace(/`/g, '')
    .replace(/\(\s*LAW-\d+[^)]*\)/gi, '')
    .replace(/\(\s*(?:Core Mental Skill|7 Canonical Skills|(?:19|20) Theoretical Domains|27 Practiced Careers|Optional)[^)]*\)/gi, '')
    .replace(/\(\s*(?:[\d.]+\s*[^\)]*)\)/g, '')
    .replace(/\[incl\.\s*([^\]]+)\]/gi, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!text) return [];
  if (/^Eligible\s+/i.test(text)) return [];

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

  if (/^\d+\s+Social,\s*Vocation,\s*or\s*Investigation/i.test(text)) {
    pushUnique('Social (Any)');
    pushUnique('Vocation (Any)');
    pushUnique('Knowledge (Investigation)');
    return results;
  }
  if (/^\d+\s+Knowledge\s+or\s+Vocation/i.test(text) || /^\d+\s+Chosen\s+Knowledge/i.test(text)) {
    pushUnique('Knowledge (Any)');
    pushUnique('Vocation (Any)');
    return results;
  }
  if (/^Any\s+Vocation\s+Skills/i.test(text) || /^Vocation Skills/i.test(text) || /^All\s+\d*\s*Canonical\s+Vocations/i.test(text)) {
    pushUnique('Vocation (Any)');
    return results;
  }
  if (/^Core\s+Mental\s*&\s*\d+\s*Canonical\s+Knowledges/i.test(text) || /^All\s+(?:\d+\s+)?Knowledge\s+Skills/i.test(text) || /^Knowledge\s+Skills/i.test(text)) {
    pushUnique('Knowledge (Any)');
    if (/\bMedicine\b/i.test(text)) pushUnique('Medicine');
    if (/\bTechnology\b/i.test(text)) pushUnique('Technology');
    return results;
  }
  if (/^Standalone\s+(Medicine|Technology)$/i.test(text)) {
    const m = text.match(/^Standalone\s+(Medicine|Technology)$/i);
    pushUnique(m[1][0].toUpperCase() + m[1].slice(1).toLowerCase());
    return results;
  }
  if (/^Social Manipulation\s*&\s*Expression/i.test(text)) {
    pushUnique('Social (Any)');
    pushUnique('Expression (Any)');
    return results;
  }
  if (/^Non-Combat\s+Physical\s+Skills/i.test(text) || /^Physical\s+Skills/i.test(text)) {
    pushUnique('Physical (Any)');
    return results;
  }
  if (/^Awakened\s+Civic\s+Metaphysics/i.test(text)) {
    pushUnique('Attune');
    return results;
  }
  if (/^All\s+Expression\s+Skills/i.test(text)) {
    pushUnique('Expression (Any)');
    return results;
  }
  if (/^All\s+Social\s+Manipulation\s+Skills/i.test(text)) {
    pushUnique('Social (Any)');
    return results;
  }
  if (/^All\s+\d*\s*Combat\s+Skills/i.test(text)) {
    pushUnique('Combat (Any)');
    return results;
  }
  if (/^Declared\s+Cyber\s*\/\s*Media/i.test(text)) {
    pushUnique('Computers');
    pushUnique('Expression (Any)');
    return results;
  }
  if (/^Academics\b/i.test(text)) {
    pushUnique('Academics');
    return results;
  }

  // Handle "Knowledge (Physics) & Knowledge (Science)"
  if (text.includes(' & ')) {
    for (const part of text.split(/\s*&\s*/)) {
      for (const expanded of cleanProfSkillCell(part)) {
        pushUnique(expanded);
      }
    }
    return results;
  }

  // Handle "Knowledge (A, B, C)"
  const km = text.match(/^Knowledge\s*\(([^)]+)\)/i);
  if (km) {
    const subs = km[1].split(',').map((s) => s.trim()).filter(Boolean);
    for (const sub of subs) {
      pushUnique(`Knowledge (${sub})`);
    }
    return results;
  }

  // Handle "Vocation (A, B, C)"
  const vm = text.match(/^Vocation\s*\(([^)]+)\)/i);
  if (vm) {
    const subs = vm[1].split(',').map((s) => s.trim()).filter(Boolean);
    for (const sub of subs) {
      pushUnique(`Vocation (${sub})`);
    }
    return results;
  }

  pushUnique(text);
  return results;
}

function extractProfSkillsFromText(cleanText, queueId) {
  if (queueId === 'Q-178') {
    return ['Piloting', 'Knowledge (Survival)', 'Knowledge (Any)', 'Vocation (Any)'];
  }

  const secMatch = cleanText.match(
    /^#{2,3}\s+\*{0,3}2\.?\s+[^\n]*Professional Skills[\s\S]*?(?=\r?\n#{2,3}\s+\*{0,3}3\.?\s+|(?![\s\S]))/im
  );
  if (!secMatch) return [];

  const skills = [];
  for (const line of secMatch[0].split('\n')) {
    const rowMatch = line.match(/^\|\s*([^|\n]+?)\s*\|/);
    if (!rowMatch) continue;
    const rawCell = rowMatch[1].trim();
    if (!rawCell || /^:/.test(rawCell) || /^Eligible\s+/i.test(rawCell)) continue;
    for (const sk of cleanProfSkillCell(rawCell)) {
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
  let text = stripInlineMarkdown(rawCell).replace(/`/g, '').trim();
  if (!text || /^All\b/i.test(text) || /^Open\b/i.test(text)) return '';

  text = text
    .replace(/\(\s*Cross-Category Staple\s*\)/gi, '')
    .replace(/\(\s*\u2192[^)]*\)/g, '')
    .replace(/\(\s*LAW-\d+[^)]*\)/gi, '')
    .replace(/\(\s*Codex:[^)]*\)/gi, '')
    .replace(/\(\s*\+?\d+\s*Max KP[^)]*\)/gi, '')
    .replace(/\(\s*DR\s+\d+[^)]*\)/gi, '')
    .replace(/\(\s*2d10[^)]*\)/gi, '')
    .replace(/\(\s*via\s+[^)]*\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (COMPOUND_FEATURE_NAMES.has(text)) return text;
  if (/^Skill Focus\s*\(/i.test(text)) return 'Skill Focus';
  if (/^Discipline Focus\s*\(/i.test(text)) return 'Discipline Focus';

  return text.replace(/\(\s*\)/g, '').trim();
}

function extractRecommendedFeaturesFromText(cleanText, categoryName) {
  const secMatch = cleanText.match(
    /^#{2,3}\s+\*{0,3}3\.?\s+Dual-Access Recommended Features[\s\S]*?(?=\r?\n#{2,3}\s+\*{0,3}4\.?\s+|(?![\s\S]))/im
  );
  const features = categoryName ? [categoryName] : [];
  if (!secMatch) return features;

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

const OCCUPATION_TRAIT_MINOR_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'by', 'for', 'from', 'in', 'of', 'on', 'or', 'the', 'to', 'with'
]);
const OCCUPATION_TRAIT_ACRONYMS = new Set([
  'AI', 'EMP', 'EVA', 'FTL', 'HUD', 'IP', 'PR', 'SP', 'SR', 'TL', 'ML', 'WS', 'CP', 'CR', 'UDU', 'VI', 'VIP'
]);

function cleanOccupationTraitTitle(rawTitle = '') {
  let title = stripInlineMarkdown(rawTitle)
    .replace(/`/g, '')
    .replace(/^[\*\#\-\d\.\\\s]+/, '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\*+/g, '')
    .replace(/:$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (title === title.toUpperCase() && /[A-Z]/.test(title)) {
    const words = title.split(/\s+/);
    title = words
      .map((w, idx) => {
        if (OCCUPATION_TRAIT_ACRONYMS.has(w)) return w;
        const lower = w.toLowerCase();
        if (idx > 0 && OCCUPATION_TRAIT_MINOR_WORDS.has(lower)) return lower;
        return lower.replace(/(^|[-/])([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
      })
      .join(' ');
  }
  return title;
}

function isNonTraitSectionTitle(title = '') {
  return /^(?:Selection|Unified\s+|Universal\s+Common|Specialized\s+(?:[A-Za-z]+\s+)*Traits\b|Track\s+[AB]|Corporate\s+Track|Worker\s+Track|Career\s+Context|Unabridged\s+Career|Canonical\s+Mechanical|Deterministic\s+EUFT|EUFT|Equipment\s+Reference)/i.test(
    title
  );
}

function extractTraitsFromPartIII(cleanText) {
  const partMatch = cleanText.match(
    /^#{1,2}\s+\*{0,3}Part\s+III[^\n]*\r?\n([\s\S]*?)(?=\r?\n#{1,2}\s+\*{0,3}Part\s+IV|(?![\s\S]))/im
  );
  if (!partMatch) return { traits: [], traits_detail: [] };

  let block = partMatch[1];
  // Cut off trailing EUFT Equipment table section in Part III
  const euftCutoff = block.search(/^#{2,3}\s+\*{0,3}(?:\d+\.?\s+)?(?:[^\n]*(?:EUFT|Equipment Reference))/im);
  if (euftCutoff >= 0) {
    block = block.slice(0, euftCutoff);
  }

  const lines = block.split(/\r?\n/);
  const markers = [];

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Format A: Heading `## **1. Background (...) **` or `### **1. Background (...) **`
    const headingMatch = trimmed.match(/^#{2,3}\s+\*{0,3}(\d+\.?\s+.+?)\*{0,3}\s*$/);
    if (headingMatch) {
      const candidate = cleanOccupationTraitTitle(headingMatch[1]);
      if (candidate && !isNonTraitSectionTitle(candidate)) {
        markers.push({ idx, name: candidate });
      }
      continue;
    }

    // Format B: Top-level bullet or numbered item (`* **1. Background (...):**`, `1. **Background (...):**`, or `* **8. Cool (Source A &** Q-172 **Hub):**`)
    // Must not be indented (sub-bullets use leading spaces)
    if (/^\s+/.test(line)) continue;
    const strippedBullet = trimmed.replace(/^(?:\*\s+|\d+\.\s+)/, '');
    const startsWithBold = trimmed !== strippedBullet && /^\*\*/.test(strippedBullet);
    if (startsWithBold) {
      const plainLine = stripInlineMarkdown(strippedBullet).replace(/`/g, '').trim();
      if (!/^(?:Selection|Corporate Track|Worker Track|Unabridged|Career Context|Canonical Mechanical)/i.test(plainLine)) {
        const candidate = cleanOccupationTraitTitle(plainLine);
        if (candidate && !isNonTraitSectionTitle(candidate)) {
          markers.push({ idx, name: candidate });
        }
      }
    }
  }

  const traits = [];
  const traitsDetail = [];

  for (let i = 0; i < markers.length; i++) {
    const { idx, name } = markers[i];
    const endIdx = i + 1 < markers.length ? markers[i + 1].idx : lines.length;
    const sliceText = lines.slice(idx + 1, endIdx).join('\n');

    const descMatch = sliceText.match(
      /(?:\*|\d+\.)\s+\*{0,3}(?:Unabridged Career Description|Career Context)[^:]*:\*{0,3}\s*(.+)$/im
    );
    const mechMatch = sliceText.match(
      /(?:\*|\d+\.)\s+\*{0,3}Canonical Mechanical Benefit[^:]*:\*{0,3}\s*(.+)$/im
    );

    const description = descMatch ? stripInlineMarkdown(descMatch[1]).replace(/`/g, '').trim() : '';
    const mechanic = mechMatch ? stripInlineMarkdown(mechMatch[1]).replace(/`/g, '').trim() : '';

    if (!description && !mechanic) continue;
    if (traits.includes(name)) continue;

    traits.push(name);
    traitsDetail.push({
      id: `trait-${slugifyTraitId(name)}`,
      name,
      tier: UNIVERSAL_TRAIT_NAMES.has(name) ? 'Common' : 'Basic',
      classification: 'Occupational Trait',
      description,
      desc: description,
      mechanic,
      mechanics: mechanic,
      cpCost: 1,
      rules: 'Occupational Trait (2 Free at 0 CP; +1 CP / 1 AP extra).',
    });
  }

  return { traits, traits_detail: traitsDetail };
}

function extractBaseWsTextFromHeader(cleanText) {
  const lineMatch = cleanText.match(
    /^\*\s+\*\*EUFT Base Wealth Score:\s*\*{0,3}\s*([^\n]+)/im
  );
  if (!lineMatch) return '';
  const cleaned = stripInlineMarkdown(lineMatch[1]).replace(/`/g, '').trim();
  const parenMatch = cleaned.match(/\(([^)]+(?:\([^)]+\)[^)]*)*)\)\s*$/);
  return parenMatch ? parenMatch[1].trim() : cleaned;
}

/**
 * Extracts a canonical v6.309 Occupation record from a parsed Stage 1 entry
 * (`Q-173`–`Q-185`) merged with relational metadata from `legacyMeta`.
 */
export function extractCanonicalOccupationV6(entry, legacyMeta = {}) {
  const queueId = entry?.meta?.queue_id || legacyMeta.queue_id || '';
  const v5Id = QUEUE_TO_V5_OCCUPATION_ID[queueId] || legacyMeta.id || '';
  const calibration = OCCUPATION_CALIBRATION_TABLE[queueId] || {
    base_ws: Number(legacyMeta.base_ws ?? 2),
    field: legacyMeta.field || 'General / Other',
    feature_category: legacyMeta.recommended_feature_category || 'General Features',
  };

  const cleanText = unescapeGdocMarkdown(entry?.text ?? entry?.rawMarkdown ?? '').trim();
  const h1Match = cleanText.match(/^#\s+(.+)$/m);
  const h1 = h1Match ? stripInlineMarkdown(h1Match[1]) : '';

  const desigVal = cleanBulletValue(cleanText, /^Occupation Designation$/i);
  const rawName = (desigVal || legacyMeta.name || entry?.meta?.name?.replace(/^1\.06\./, '') || '')
    .replace(/^\d+\.\s*/, '')
    .split('(')[0]
    .split('—')[0]
    .trim();
  const name = legacyMeta.name || rawName || h1;

  const overview = cleanBulletValue(cleanText, /^Sociological Career Overview$/i) || legacyMeta.overview || '';
  const focusStatement = cleanBulletValue(cleanText, /^Focus Statement$/i);
  const description = overview || focusStatement || legacyMeta.description || '';
  const economicContext = extractBaseWsTextFromHeader(cleanText) || legacyMeta.economic_context || '';

  const professionalSkills = extractProfSkillsFromText(cleanText, queueId);
  const recommendedFeatures = extractRecommendedFeaturesFromText(cleanText, calibration.feature_category);
  const { traits, traits_detail } = extractTraitsFromPartIII(cleanText);

  const baseWsNum = Number(calibration.base_ws ?? 2);

  return {
    name,
    v5_id: v5Id || undefined,
    queue_id: queueId || undefined,
    category: 'occupations',
    field: calibration.field || legacyMeta.field || 'General / Other',
    base_ws: baseWsNum,
    starting_wealth: baseWsNum,
    wealth_modifier: `Base WS ${baseWsNum}`,
    economic_context: economicContext,
    recommended_feature_category: calibration.feature_category,
    skill_points: 20,
    free_skill_ranks: 20,
    free_background_traits: 2,
    recommended_feature_discount_cp: 1,
    cp: 0,
    costs: legacyMeta.costs || {
      cp: 0,
      bp: 0,
      credits: 0,
      nodes: 0,
      sockets: 0,
      strain: 0,
      focus: 0,
      ap: 0,
    },
    professional_skills:
      professionalSkills.length > 0 ? professionalSkills : (legacyMeta.professional_skills || []),
    recommended_skills:
      professionalSkills.length > 0 ? professionalSkills : (legacyMeta.professional_skills || []),
    recommended_features: recommendedFeatures,
    features: recommendedFeatures,
    traits: traits.length > 0 ? traits : (legacyMeta.traits || []),
    traits_detail: traits_detail.length > 0 ? traits_detail : (legacyMeta.traits_detail || []),
    archetypes: Array.isArray(legacyMeta.archetypes) ? legacyMeta.archetypes : [],
    recommended_species: Array.isArray(legacyMeta.recommended_species) ? legacyMeta.recommended_species : [],
    recommended_factions: Array.isArray(legacyMeta.recommended_factions) ? legacyMeta.recommended_factions : [],
    recommended_origins: Array.isArray(legacyMeta.recommended_origins) ? legacyMeta.recommended_origins : [],
    keywords: legacyMeta.keywords || '',
    negative_keywords: legacyMeta.negative_keywords || '',
    modifiers: Array.isArray(legacyMeta.modifiers) ? legacyMeta.modifiers : [],
    modifications: Array.isArray(legacyMeta.modifications) ? legacyMeta.modifications : [],
    critical_details: legacyMeta.critical_details || {
      score: '',
      effect: [],
      success_effect: [],
      failure_effect: [],
    },
    sockets: legacyMeta.sockets || {
      max: 0,
      used: 0,
      tier: 'Socket',
      allocated: [],
    },
    overview,
    description,
    body: cleanText,
    full_text: cleanText,
  };
}
