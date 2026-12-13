/**
 * @file parsePhilosophyV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 20 Variant Doctrines & Theologies
 * in `docs/game_rules/architect/metaphysics/04.TheResonance.md` (queue Q-256).
 *
 * Joins Section 2.2.1 (Master 20-Doctrine Reference Matrix) with Section 2.2.2
 * (Unabridged Profiles of the 20 Variant Doctrines & Theologies), cleans raw Google Docs
 * links/escapes/module codes into readable polity/species names, and populates full Plane B
 * + UI schema fields (`categoryConfig.js`, `codexConfig.js`, `WorldElementConfigurator.jsx`).
 */

import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  parseMarkdownAst,
  slugifyId,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

const MODULE_NAME_REPLACEMENTS = [
  [/\b1\.04\.Impyrium\.Dominion\b/g, 'Impyrium Dominion'],
  [/\b1\.04\.Impyrium\.Radiant\b/g, 'Radiant Impyrium'],
  [/\b1\.04\.Impyrium\.Ascendancy\b/g, 'Impyrium Ascendancy'],
  [/\b1\.04\.MekanCollective\b/g, 'Mekan Collective'],
  [/\b1\.04\.AuluranClans\b/g, 'Auluran Clans'],
  [/\b1\.04\.DraconDynasty\b/g, 'Dracon Dynasty'],
  [/\b1\.04\.AeldProvidence\.AlterianEnclave\b/g, 'Alterian Enclave'],
  [/\b1\.04\.AeldProvidence\.SilvermoonVanguard\b/g, 'Silvermoon Vanguard'],
  [/\b1\.04\.Syndicate\b/g, 'The Syndicate'],
  [/\b1\.04\.KitinCollective\b/g, 'Kitin Collective'],
  [/\b1\.04\.Outworlds\b/g, 'The Outworlds'],
  [/\b1\.04\.EntariCombine\b/g, 'Entari Combine'],
  [/\b1\.03\.Aeld\.Doppelganger\s*\(Silvermoon\)/g, 'Aeld Doppelganger (Silvermoon)'],
  [/\b1\.03\.Aulurans\.Prokos\b/g, 'Aulurans (Prokos)'],
  [/\b1\.03\.Asi\.Sigal\b/g, 'Asi (Sigal)'],
  [/\b1\.03\.Kannid\.Kizen\b/g, 'Kizen (Kannid)'],
  [/\b1\.03\.Kitin\.Rakne\b/g, 'Kitin (Rakne)'],
  [/\b1\.03\.Kitin\.Manelli\b/g, 'Kitin (Manelli)'],
  [/\b1\.03\.Kitin\.Riezen\b/g, 'Kitin (Riezen)'],
  [/\b1\.03\.Progenitors\.Ila\b/g, 'Progenitors (Ila)'],
  [/\b1\.03\.Progenitors\.UNonn\b/g, "Progenitors (U'Nonn)"],
  [/\b1\.03\.ShaNor\b/g, "Sha'Nor"],
  [/\b1\.03\.Thorn\b/g, 'Thorn'],
  [/\b1\.03\.Mobula\b/g, 'Mobula'],
  [/\b1\.03\.Kongi\b/g, 'Kongi'],
];

const ADHERENT_SPLIT_RE = /\s*(?:&|,|\/|\band\b|—|versus|contrasting)\s*/i;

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
  let text = String(raw || '')
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/\\?\[([A-Z0-9._-]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1');

  text = decodeHtmlEntitiesAndEscapes(text);
  text = stripInlineMarkdown(text)
    .replace(/\[\s*archival\s+Kizin\s*\]/gi, 'archival Kizin')
    .replace(/\(\s*Q-\d{3}(?:\s*[-–—]\s*([^)]+))?\)/g, (_, rest) => (rest ? `(${rest.trim()})` : ''))
    .replace(/\bQ-\d{3}\b/g, '')
    .replace(/\\([()+&.#!-])/g, '$1');

  for (const [re, replacement] of MODULE_NAME_REPLACEMENTS) {
    text = text.replace(re, replacement);
  }

  return text
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\s+,/g, ',')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\.\s*$/, (m) => m)
    .trim();
}

function cleanAdherentsDisplay(raw = '') {
  let cleaned = cleanPhilosophyText(raw)
    .replace(/\bKizen\s*\(archival Kizin,\s*Kizen\s*\(Kannid\)\)/gi, 'Kizen (Kannid)')
    .replace(/\s+\)/g, ')')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (cleaned.endsWith('.')) cleaned = cleaned.slice(0, -1).trim();
  return cleaned;
}

function extractAdherentFactionsList(adherentsStr = '') {
  const withoutNotes = adherentsStr
    .replace(/\([^)]*(?:contrasting|Whisper|Seventh-Reach|Star-Hive|non-Collective|Remnants)[^)]*\)/gi, '')
    .replace(/\b(?:Remnants|Deep Ecologists|Gamblers & Corsairs|Scavengers|Entropic Cults|Cults of Fate|Late-Cycle Academic Fatalists|Pelagic & Aquatic Species|Apex Predatory Species|Subterranean Species)\b/gi, (m) => m.trim());

  const parts = withoutNotes
    .split(/\s*(?:&|\/|\band\b)\s*/i)
    .map((p) => p.replace(/^contrasting\s+severed\s+/i, '').trim())
    .filter(Boolean);

  return [...new Set(parts)];
}

function parseUnabridgedProfilesSection(rawText = '') {
  const normalized = decodeHtmlEntitiesAndEscapes(rawText);
  const startMatch = normalized.match(/###\s+\*{0,3}2\.2\.2\.[^\n]*\n/);
  if (!startMatch) return new Map();

  const afterStart = normalized.slice(startMatch.index + startMatch[0].length);
  const endMatch = afterStart.match(/\n#\s+\*{0,3}Part III:/i);
  const sectionText = endMatch ? afterStart.slice(0, endMatch.index) : afterStart;

  const lines = sectionText.split('\n');
  const profiles = new Map();
  let current = null;

  for (const line of lines) {
    const headerMatch = line.match(/^\s*(\d+)\.\s+\*{0,3}(?:\d+\.?\s+)?(.+?):?\*{0,3}\s*$/);
    if (headerMatch) {
      const rank = parseInt(headerMatch[1], 10);
      const rawTitle = stripInlineMarkdown(headerMatch[2].replace(/:$/, ''));
      current = {
        rank,
        rawTitle,
        bullets: {},
      };
      profiles.set(rank, current);
      continue;
    }

    if (!current) continue;

    const bulletMatch = line.match(/^\s*[-*]\s+\*{0,3}([^:*]+?):\*{0,3}\s*(.+)$/);
    if (bulletMatch) {
      const label = stripInlineMarkdown(bulletMatch[1]).trim();
      const value = cleanPhilosophyText(bulletMatch[2]);
      current.bullets[label] = value;
    }
  }

  return profiles;
}

function deriveProfileMetadata(rawTitle = '') {
  // Examples:
  // "THE IMPERIAL TRUTH (The Sol Invictus — Secular Civic-Custodial Doctrine, LAW-37)"
  // "THE ASCENDANT PATH (The Will — Neo-Radiant Breakaway Subfaction, LAW-40)"
  // "THE VERDANT CHORUS (The Bloom)"
  const parenMatch = rawTitle.match(/\(([^)]+)\)/);
  if (!parenMatch) {
    return { epithet: '', classification: 'Resonance Doctrine & Philosophy' };
  }
  const inner = parenMatch[1];
  const dashParts = inner.split(/\s*[—–-]{1,2}\s*/);
  if (dashParts.length >= 2) {
    return {
      epithet: dashParts[0].trim(),
      classification: dashParts.slice(1).join(' — ').trim(),
    };
  }
  return {
    epithet: inner.trim(),
    classification: 'Resonance Doctrine & Philosophy',
  };
}

function buildKeywords(name, epithet, adherents, orientation, coreTenet) {
  const stopWords = new Set(['the', 'and', 'for', 'with', 'into', 'from', 'that', 'this', 'only', 'over', 'through']);
  const tokens = new Set();
  tokens.add(name.toLowerCase());
  if (epithet) tokens.add(epithet.toLowerCase());
  for (const part of adherents.split(ADHERENT_SPLIT_RE)) {
    const clean = part.trim().toLowerCase();
    if (clean && clean.length >= 3) tokens.add(clean);
  }
  for (const word of `${orientation} ${coreTenet}`.toLowerCase().split(/[^a-z0-9'-]+/)) {
    if (word.length >= 5 && !stopWords.has(word)) {
      tokens.add(word);
    }
    if (tokens.size >= 14) break;
  }
  return [...tokens].join(', ');
}

function buildNegativeKeywords(name, concept, extraBullets) {
  const joined = `${name} ${concept} ${Object.values(extraBullets).join(' ')}`;
  if (/LAW-37/i.test(joined) && /secular/i.test(joined)) {
    return 'theistic state religion, supernatural deity worship, clerical temple hierarchy';
  }
  if (/LAW-38/i.test(joined)) {
    return 'public face-shifting spectacle, overt identity exhibitionism';
  }
  if (/atheistic/i.test(joined)) {
    return 'subservient prayer, divine fatalism, theistic priesthood';
  }
  return '';
}

function formatPhilosophyBody({
  name,
  rank,
  classification,
  adherents,
  coreTenet,
  orientation,
  concept,
  extraBullets,
}) {
  const lines = [
    `# ${name}`,
    '',
    `- **Classification:** ${classification} (Doctrine #${rank} of 20)`,
    `- **Adherents & Origin:** ${adherents}`,
    `- **Core Tenet:** ${coreTenet}`,
    `- **Resonance Orientation:** ${orientation}`,
    '',
    '## Concept & Worldview',
    concept,
  ];

  const orderedExtraKeys = [
    'The Great Unwinding',
    'The Light',
    'Practices',
    'Aesthetic',
    'Goal',
    'Gods',
    'Stigma',
  ];

  for (const key of orderedExtraKeys) {
    if (extraBullets[key]) {
      lines.push('', `## ${key}`, extraBullets[key]);
    }
  }
  for (const [key, val] of Object.entries(extraBullets)) {
    if (!orderedExtraKeys.includes(key) && val) {
      lines.push('', `## ${key}`, val);
    }
  }

  return lines.join('\n').trim();
}

/**
 * Extracts all 20 canonical SSOT v6.309 Philosophy doctrines from `04.TheResonance.md`.
 */
export function extractAllCanonicalPhilosophiesFromDoc(entry) {
  if (!entry || !entry.text) return [];
  const ast = parseMarkdownAst(entry.text);
  const matrixSec = ast.sections.find((s) => /2\.2\.1\./.test(s.heading));
  const tbl = matrixSec?.blocks.find((b) => b.type === 'table')?.table;
  if (!tbl) return [];

  const profileMap = parseUnabridgedProfilesSection(entry.text);

  return tbl.rows
    .map(({ record }, idx) => {
      const rankKey = tbl.headers.find((h) => /^#$|rank/i.test(h));
      const nameKey = tbl.headers.find((h) => /doctrine|theology/i.test(h));
      const facKey = tbl.headers.find((h) => /faction|adherents/i.test(h));
      const tenKey = tbl.headers.find((h) => /tenet/i.test(h));
      const oriKey = tbl.headers.find((h) => /orientation|governance/i.test(h));

      const name = cleanPhilosophyText(record[nameKey] || '');
      if (!name) return null;

      const rank = parseInt(String(record[rankKey] || idx + 1).replace(/\D+/g, ''), 10) || idx + 1;
      const profile = profileMap.get(rank);
      const bullets = profile?.bullets || {};

      const { epithet, classification } = deriveProfileMetadata(profile?.rawTitle || name);

      const rawAdherents = bullets.Faction || record[facKey] || '';
      const adherents = cleanAdherentsDisplay(rawAdherents);
      const adherentFactions = extractAdherentFactionsList(adherents);

      const coreTenet = cleanPhilosophyText(bullets['Core Tenet'] || record[tenKey] || '');
      const orientation = cleanPhilosophyText(record[oriKey] || '');
      const concept = cleanPhilosophyText(bullets.Concept || '');

      const extraBullets = {};
      for (const [k, v] of Object.entries(bullets)) {
        if (k !== 'Faction' && k !== 'Core Tenet' && k !== 'Concept' && v) {
          extraBullets[k] = v;
        }
      }

      const description = concept || orientation;
      const coreDogmaTenets = orientation
        ? `${coreTenet}\n\nResonance Orientation: ${orientation}`
        : coreTenet;

      const cosmologyParts = [description];
      if (extraBullets['The Great Unwinding']) cosmologyParts.push(`The Great Unwinding: ${extraBullets['The Great Unwinding']}`);
      if (extraBullets['The Light']) cosmologyParts.push(`The Light: ${extraBullets['The Light']}`);
      if (extraBullets.Gods) cosmologyParts.push(`Theology / Egregores: ${extraBullets.Gods}`);
      if (extraBullets.Goal) cosmologyParts.push(`Ultimate Goal: ${extraBullets.Goal}`);
      const cosmologyWorldview = cosmologyParts.filter(Boolean).join('\n\n');

      const practiceParts = [];
      if (extraBullets.Practices) practiceParts.push(extraBullets.Practices);
      if (extraBullets.Aesthetic) practiceParts.push(`Aesthetic Manifestation: ${extraBullets.Aesthetic}`);
      if (extraBullets.Goal && !extraBullets.Practices) practiceParts.push(`Strategic Praxis: ${extraBullets.Goal}`);
      if (extraBullets['The Great Unwinding'] && !extraBullets.Practices) {
        practiceParts.push(`Unwinding Protocol: ${extraBullets['The Great Unwinding']}`);
      }
      if (practiceParts.length === 0) {
        practiceParts.push(
          `${orientation}. Practitioners align daily Resonance discipline, social conduct, and Metaphysical Focus with the core doctrine (${coreTenet}).`
        );
      }
      const practices = practiceParts.join('\n\n');

      const moralCodeTaboos = extraBullets.Stigma
        ? extraBullets.Stigma
        : `Adherents measure conduct against "${coreTenet}" (${orientation}), treating actions that contradict this Resonance alignment as metaphysical Dissonance.`;

      const institutionalStructure = `${adherents} (${classification})`;

      const schismParts = [];
      if (extraBullets.Stigma) schismParts.push(`Stigma: ${extraBullets.Stigma}`);
      if (extraBullets['The Great Unwinding']) schismParts.push(`The Great Unwinding: ${extraBullets['The Great Unwinding']}`);
      if (/contrast|diverges|opposed|regards/i.test(concept)) schismParts.push(concept);
      const culturalFrictionSchisms = schismParts.length > 0
        ? schismParts.join('\n\n')
        : `Refracts the Truth of the Light through the distinct ideological lens of ${adherents}.`;

      const fullBody = formatPhilosophyBody({
        name,
        rank,
        classification,
        adherents,
        coreTenet,
        orientation,
        concept: description,
        extraBullets,
      });

      const keywords = buildKeywords(name, epithet, adherents, orientation, coreTenet);
      const negativeKeywords = buildNegativeKeywords(name, description, extraBullets);

      return attachDualKeyAliases(
        {
          id: slugifyId('philosophy', name),
          name,
          doctrine_number: rank,
          epithet,
          classification,
          category: 'philosophy',
          origin: adherents,
          adherents,
          adherent_factions: adherentFactions,
          core_tenet: coreTenet,
          tenets: coreTenet,
          resonance_orientation: orientation,
          description,
          coreDogmaTenets,
          cosmologyWorldview,
          practices,
          ritualsPractices: practices,
          moralCodeTaboos,
          institutionalStructure,
          culturalFrictionSchisms,
          body: fullBody,
          full_text: fullBody,
          note: `Canonical Resonance Doctrine #${rank} of 20 (04.TheResonance, ${entry.meta?.queue_id || 'Q-256'}).`,
          keywords,
          negative_keywords: negativeKeywords,
          queue_id: entry.meta?.queue_id || 'Q-256',
          source_gdoc_id: entry.meta?.gdoc_id || '',
          canonical_path: entry.meta?.canonical_path || 'architect/metaphysics/04.TheResonance',
          visibility: 'public',
        },
        'philosophy'
      );
    })
    .filter(Boolean);
}
