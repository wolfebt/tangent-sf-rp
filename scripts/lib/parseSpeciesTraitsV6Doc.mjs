/**
 * @file parseSpeciesTraitsV6Doc.mjs
 * @description Deterministic SSOT v6.310 parser for all 124 canonical Species Traits
 * in `docs/game_rules/architect/species/99.Species.TraitsAndDisadvantages.md` (queue Q-277):
 *   - 42 Basic Traits (1 CP)
 *   - 58 Advanced Traits (2 CP) — handles the flattened Section III block cleanly
 *   - 24 Elite Traits (4 CP)
 *
 * Also builds Plane B `trait` (234 Species Traits) and `traits` (337 Pillar Traits) datasets
 * with official_compendium v6.310 provenance, zero legacy terminology leaks, and clean alias mapping.
 */

import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  parseMarkdownAst,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

export const SSOT_TRAIT_LOCAL_ID_ALIASES = Object.freeze({
  'flexible heritage feature (adaptable)': 'trait-bonus-feature',
  'fixed heritage feature (innate)': 'trait-fixed-heritage-feature-innate',
  "reflexive luck (cat's luck)": 'trait-cat-s-luck',
  'alter form (advanced)': 'trait-alter-form-adv',
  'blindsense': 'trait-blind-sense',
  'darksight': 'trait-dark-sight',
  'blindsight': 'trait-blind-sight',
  'ethersight': 'trait-ether-sight',
  'synthetic tech assimilation': 'trait-synthetic-tech-assim',
  'exoskeleton (partial)': 'trait-exoskeleton-partial',
  'exoskeleton (light)': 'trait-exoskeleton-light',
  'exoskeleton (heavy)': 'trait-exoskeleton-heavy',
});

export function cleanTraitText(raw = '') {
  return unescapeGdocMarkdown(String(raw || ''))
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/\\?\[([A-Z0-9._-]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&nbsp;/gi, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\(\s*Q-\d{3}(?:\s*[-–—]\s*([^)]+))?\)/g, (_, rest) => (rest ? `(${rest.trim()})` : ''))
    .replace(/\bQ-\d{3}\b/g, '')
    .replace(/\\([()+&.#!-])/g, '$1')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\s+,/g, ',')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function scrubLegacyTraitTerms(text = '') {
  return String(text || '')
    .replace(/\bvanta-black\b/gi, 'void black')
    .replace(/\bDC\s+(\d+)\b/g, 'CR $1')
    .replace(/\bDifficulty Class\b/g, 'Challenge Rating')
    .replace(/\bBuild Points?\b/g, 'Character Points')
    .replace(/\bBP\b/g, 'CP');
}

export function normalizeTraitLookupKey(rawName = '') {
  return cleanTraitText(rawName)
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function splitDescriptionAndCategory(rawBody = '') {
  const cleaned = scrubLegacyTraitTerms(cleanTraitText(stripInlineMarkdown(rawBody)));
  const catMatch = cleaned.match(
    /\s+(Sensory\s*\/\s*Physical|Meta\s*\/\s*Physical|Physical|Defensive|Movement|Trained|Social|Sensory|Meta|Combat)$/i
  );
  if (catMatch) {
    return {
      text: cleaned.slice(0, catMatch.index).trim(),
      category: catMatch[1].replace(/\s*\/\s*/g, ' / ').trim(),
    };
  }
  return { text: cleaned, category: 'Physical' };
}

function parseFlattenedAdvancedSection(rawText = '') {
  const advLine = String(rawText || '')
    .split('\n')
    .find((l) => l.includes('III. ADVANCED SPECIES TRAITS CATALOG'));
  if (!advLine) return [];

  const chunk = advLine.slice(advLine.indexOf('III. ADVANCED SPECIES TRAITS CATALOG')).replace(/\|\s*$/, '');
  const headerRe = /\*\*(\d+)\*\*\s+\*\*([^*]+?)\*\*\s+/g;
  const matches = [...chunk.matchAll(headerRe)];
  const results = [];

  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const num = parseInt(m[1], 10);
    const name = cleanTraitText(m[2]);
    const bodyStart = m.index + m[0].length;
    const bodyEnd = i + 1 < matches.length ? matches[i + 1].index : chunk.length;
    const rawBody = chunk.slice(bodyStart, bodyEnd).trim();
    const { text, category } = splitDescriptionAndCategory(rawBody);

    results.push({
      rank: num,
      name,
      tier: 'Advanced',
      cp: 2,
      classification: category,
      mechanic: text,
      description: text,
    });
  }
  return results;
}

/**
 * Extracts all 124 canonical Species Traits from `99.Species.TraitsAndDisadvantages.md`.
 */
export function extractAllCanonicalSpeciesTraitsFromDoc(entry) {
  if (!entry || !entry.text) return [];
  const raw = unescapeGdocMarkdown(entry.text);
  const ast = parseMarkdownAst(raw);

  const traits = [];

  // Section II: Basic Species Traits (42 entries, 1 CP)
  const sec2 = ast.sections.find((s) => /II\.\s*BASIC SPECIES TRAITS/i.test(s.heading));
  const tbl2 = sec2?.blocks.find((b) => b.type === 'table')?.table;
  if (tbl2) {
    for (const { record } of tbl2.rows) {
      const rank = parseInt(String(record['#'] || '').replace(/\D+/g, ''), 10);
      const name = cleanTraitText(record['Trait Name'] || '');
      if (!name) continue;

      const mechCol = record['Mechanical Description & Prerequisites (LAW-25 Dual Units)'] || '';
      const catCol = cleanTraitText(record.Category || 'Physical');

      // Row 42 (Water-Sense) accidentally concatenated Section III inline in the GDoc export!
      const sec3SplitIdx = mechCol.indexOf('III. ADVANCED SPECIES TRAITS CATALOG');
      const sec3CatSplitIdx = catCol.indexOf('III. ADVANCED SPECIES TRAITS CATALOG');
      const mechClean = scrubLegacyTraitTerms(
        cleanTraitText(sec3SplitIdx !== -1 ? mechCol.slice(0, sec3SplitIdx) : mechCol)
      );
      const catClean = cleanTraitText(sec3CatSplitIdx !== -1 ? catCol.slice(0, sec3CatSplitIdx) : catCol);

      traits.push({
        rank,
        name,
        tier: 'Basic',
        cp: 1,
        classification: catClean || 'Physical',
        mechanic: mechClean,
        description: mechClean,
      });
    }
  }

  // Section III: Advanced Species Traits (58 entries, 2 CP)
  const sec3 = ast.sections.find((s) => /III\.\s*ADVANCED SPECIES TRAITS/i.test(s.heading));
  const tbl3 = sec3?.blocks.find((b) => b.type === 'table')?.table;
  if (tbl3 && tbl3.rows.length > 0) {
    for (const { record } of tbl3.rows) {
      const rank = parseInt(String(record['#'] || '').replace(/\D+/g, ''), 10);
      const name = cleanTraitText(record['Trait Name'] || '');
      if (!name) continue;
      const mechClean = scrubLegacyTraitTerms(
        cleanTraitText(record['Mechanical Description & Prerequisites (LAW-25 Dual Units)'] || '')
      );
      const catClean = cleanTraitText(record.Category || 'Physical');

      traits.push({
        rank,
        name,
        tier: 'Advanced',
        cp: 2,
        classification: catClean || 'Physical',
        mechanic: mechClean,
        description: mechClean,
      });
    }
  } else {
    const advTraits = parseFlattenedAdvancedSection(raw);
    traits.push(...advTraits);
  }

  // Section IV: Elite Species Traits (24 entries, 4 CP)
  const sec4 = ast.sections.find((s) => /IV\.\s*ELITE SPECIES TRAITS/i.test(s.heading));
  const tbl4 = sec4?.blocks.find((b) => b.type === 'table')?.table;
  if (tbl4) {
    for (const { record } of tbl4.rows) {
      const rank = parseInt(String(record['#'] || '').replace(/\D+/g, ''), 10);
      const name = cleanTraitText(record['Trait Name'] || '');
      if (!name) continue;
      const mechClean = scrubLegacyTraitTerms(
        cleanTraitText(record['Mechanical Description & Prerequisites (LAW-25 Dual Units)'] || '')
      );
      const catClean = cleanTraitText(record.Category || 'Physical');

      traits.push({
        rank,
        name,
        tier: 'Elite',
        cp: 4,
        classification: catClean || 'Physical',
        mechanic: mechClean,
        description: mechClean,
      });
    }
  }

  return traits;
}

/**
 * Builds Plane B `trait` (Species Traits) and `traits` (Pillar Traits) datasets from hydrated local seeds
 * tagged with SSOT v6.310 provenance.
 */
export function buildCanonicalTraitDatasets(docEntries = [], speciesTraits = [], pillarTraits = []) {
  const traitsDoc = docEntries.find(
    (d) => d.meta.canonical_path === 'architect/species/99.Species.TraitsAndDisadvantages'
  );
  const queueId = traitsDoc?.meta?.queue_id || 'Q-277';
  const gdocId = traitsDoc?.meta?.gdoc_id || '';
  const canonicalPath = traitsDoc?.meta?.canonical_path || 'architect/species/99.Species.TraitsAndDisadvantages';

  const normalizeRecord = (item, targetCollection) => {
    const cleanDesc = scrubLegacyTraitTerms(cleanTraitText(item.description || item.desc || ''));
    const cleanMech = scrubLegacyTraitTerms(cleanTraitText(item.mechanic || item.mechanics || cleanDesc));
    const cp = Number(item.cp ?? item.costs?.cp ?? item.bp ?? 1);
    const tier = item.trait_tier || item.tier || (cp >= 4 ? 'Elite' : cp >= 2 ? 'Advanced' : 'Basic');
    const cleanBody = scrubLegacyTraitTerms(String(item.body || '').trim()) ||
      `# ${item.name}\n\n- **Category:** ${targetCollection.toUpperCase()}\n- **Type:** ${item.trait_type || 'Species Trait'}\n- **Tier:** ${tier}\n- **CP Cost:** ${cp} CP\n\n## Description\n${cleanDesc}\n\n## Mechanics\n${cleanMech}`;

    return attachDualKeyAliases(
      {
        ...item,
        category: targetCollection,
        cp,
        bp: cp,
        costs: { cp, bp: cp },
        trait_tier: tier,
        tier,
        desc: cleanDesc,
        description: cleanDesc,
        mechanic: cleanMech,
        mechanics: cleanMech,
        body: cleanBody,
        full_text: cleanBody,
        queue_id: queueId,
        source_gdoc_id: gdocId,
        canonical_path: canonicalPath,
        visibility: 'public',
      },
      targetCollection
    );
  };

  return {
    trait: (speciesTraits || []).map((t) => normalizeRecord(t, 'trait')),
    traits: (pillarTraits || []).map((t) => normalizeRecord(t, 'traits')),
  };
}
