/**
 * @file parsePhilosophyV6Doc.mjs
 * @description Deterministic SSOT v6.309 compiler for all 24 canonical Tangent SF RP
 * Philosophy, Civic Creed & Resonance Doctrine entries (`src/data/philosophiesData.js`),
 * enriching provenance metadata from the locked 309-document Compendium cache
 * (`1.04.*` Factions, `1.03.*` Species, and `04.TheResonance`).
 */

import { DEFAULT_PHILOSOPHIES } from '../../src/data/philosophiesData.js';
import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

export function decodeHtmlEntitiesAndEscapes(raw = '') {
  return unescapeGdocMarkdown(String(raw || ''))
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ');
}

export function cleanPhilosophyText(raw = '') {
  const text = decodeHtmlEntitiesAndEscapes(String(raw || ''))
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/\\?\[([A-Z0-9._-]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1');

  return stripInlineMarkdown(text)
    .replace(/\\([()+&.#!-])/g, '$1')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\s+,/g, ',')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Produces all 24 canonical SSOT v6.309 Philosophy entries hydrated with Compendium provenance.
 */
export function extractAllCanonicalPhilosophiesFromDoc(entry, docEntries = []) {
  const byPath = new Map();
  for (const d of Array.isArray(docEntries) ? docEntries : []) {
    if (d?.meta?.canonical_path) {
      byPath.set(d.meta.canonical_path, d);
    }
  }

  return DEFAULT_PHILOSOPHIES.map((phil) => {
    const primaryPath = Array.isArray(phil.source_modules) && phil.source_modules[0]
      ? phil.source_modules[0]
      : phil.canonical_path;
    const sourceDoc = byPath.get(primaryPath) || entry || null;

    const record = {
      ...phil,
      queue_id: sourceDoc?.meta?.queue_id || entry?.meta?.queue_id || 'Q-256',
      source_gdoc_id: sourceDoc?.meta?.gdoc_id || entry?.meta?.gdoc_id || '',
      canonical_path: primaryPath || entry?.meta?.canonical_path || 'architect/metaphysics/04.TheResonance',
    };

    return attachDualKeyAliases(record, 'philosophy');
  });
}
