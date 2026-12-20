/**
 * @file parseWorldV6Doc.mjs
 * @description Deterministic SSOT v6.310 parser for all 43 canonical Worlds & Megastructures
 * in `docs/game_rules/architect/planetary/04.00.StarAtlasAndGazetteer.md` (queue Q-274).
 *
 * Joins Section II (Master 43-World TWP Gazetteer table), Section III (5 Primary Sector Capital Hubs),
 * and Section IV (Factional Sector Gazetteers, including both bolded and unbolded Syndicate formats),
 * decodes all 9 TWP digits & 19 Trade Codes per 99.Planetary.*, cleans HTML entities & Markdown links,
 * and populates full Plane B + UI schema fields (`categoryConfig.js`, `codexConfig.js`,
 * `PlanetaryDesignConfigurator.jsx`, `codexBuildCostValidator.js`).
 */

import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import {
  parseMarkdownAst,
  slugifyId,
  stripInlineMarkdown,
  unescapeGdocMarkdown,
} from '../stage2_parseEntities.mjs';

const STARPORT_MAP = Object.freeze({
  A: { label: 'Class A — Excellent', quality: 'Excellent', detail: 'Full Orbital Shipyard & Luxury Highport; Refined Starfuel' },
  B: { label: 'Class B — Good', quality: 'Good', detail: 'Complete Hull/Drive Repair Bays & TL 3-4 Chandlers; Refined Starfuel' },
  C: { label: 'Class C — Routine', quality: 'Routine', detail: 'Standard Maintenance Berths & Unrefined Frontier Shops; Unrefined Fuel' },
  D: { label: 'Class D — Poor', quality: 'Poor', detail: 'Minimal Patch-Welding Pads & Blast Aprons; Unrefined Fuel' },
  E: { label: 'Class E — Frontier', quality: 'Frontier', detail: 'Cleared Landing Beacon Only; Zero Repair or Fueling Facilities' },
  X: { label: 'Class X — Interdicted / None', quality: 'Interdicted', detail: 'Landing Prohibited or Lethal; Orbital Defense or Quarantine Cordon' },
});

const ATMOSPHERE_MAP = Object.freeze({
  0: { label: 'Vacuum (0.00 atm)', gear: 'Sealed Vacc Suit' },
  1: { label: 'Trace (< 0.10 atm)', gear: 'Sealed Vacc Suit' },
  2: { label: 'Very Thin (0.10-0.42 atm)', gear: 'Compressor Respirator' },
  3: { label: 'Thin (0.43-0.70 atm)', gear: 'Particulate / Pressure Filter Mask' },
  4: { label: 'Standard Breathable (0.71-1.49 atm)', gear: 'None (Shirt-Sleeve)' },
  5: { label: 'Dense Breathable (1.50-2.49 atm)', gear: 'None (Decompression Discipline)' },
  6: { label: 'Tainted Standard/Thin (0.5-1.5 atm)', gear: 'Chemical / Bio Filter Mask' },
  7: { label: 'Corrosive', gear: 'Sealed Hazmat / Enviro-Armor' },
  8: { label: 'Exotic Non-Oxygen', gear: 'Independent Air Supply (SCBA)' },
  9: { label: 'Dense, Tainted (1.5-2.5+ atm)', gear: 'Heavy Scrubbing Filter Mask' },
  10: { label: 'Extreme Heat / Thermal (> 120 F / 49 C)', gear: 'Active Chiller / Cool Suit' },
  11: { label: 'Extreme Cold / Cryogenic (< 0 F / -18 C)', gear: 'Heated Thermal Suit' },
  12: { label: 'Insidious Super-Critical Corrosive', gear: 'Reinforced Sealed Enviro-Suit' },
  13: { label: 'Super-Dense (> 2.5 atm)', gear: 'Hard-Shell Pressure Rig' },
  14: { label: 'Super-Dense Stratified (> 2.5 atm)', gear: 'Hard-Shell Pressure Rig' },
  15: { label: 'Pan-Exotic Plasma-Sheared', gear: 'Hard-Shell Sub-Hull Rig' },
});

const POPULATION_MAP = Object.freeze({
  0: 'Tier 0 (Uninhabited / 0 Civilians)',
  1: 'Tier 1 (~10 Inhabitants)',
  2: 'Tier 2 (~100 Inhabitants)',
  3: 'Tier 3 (~1,000 Inhabitants)',
  4: 'Tier 4 (~10,000 Inhabitants)',
  5: 'Tier 5 (~100,000 Inhabitants)',
  6: 'Tier 6 (~1 Million Inhabitants)',
  7: 'Tier 7 (~10 Million Inhabitants)',
  8: 'Tier 8 (~100 Million Inhabitants)',
  9: 'Tier 9 (~1 Billion Inhabitants)',
  10: 'Tier 10 (~10 Billion Inhabitants)',
  11: 'Tier 11 (~100 Billion Inhabitants)',
  12: 'Tier 12 (~1 Trillion Inhabitants)',
  13: 'Tier 13 (~10 Trillion Inhabitants)',
  14: 'Tier 14 (~100 Trillion Inhabitants)',
  15: 'Tier 15 (~1 Quadrillion Inhabitants)',
});

const GOVERNMENT_MAP = Object.freeze({
  0: '0 — None / Anarchy',
  1: '1 — Corporate State',
  2: '2 — Participating Democracy',
  3: '3 — Self-Perpetuating Oligarchy',
  4: '4 — Representative Democracy',
  5: '5 — Feudal Technocracy',
  6: '6 — Captive Government',
  7: '7 — Balkanized',
  8: '8 — Civil Service Bureaucracy',
  9: '9 — Impersonal Bureaucracy',
  10: '10 — Charismatic Dictatorship',
  11: '11 — Military Dictatorship',
  12: '12 — Ideocracy / Magocracy / Theocracy',
  13: '13 — Hive / Collective',
  14: '14 — Engineered Harmony',
  15: '15 — Progenitor Control',
});

const TL_LABELS = Object.freeze({
  0: 'TL 0 — Stone Age / Primitive (Open Market Cap CR 10)',
  1: 'TL 1 — Feudal / Archaic Metal Age (Open Market Cap CR 15)',
  2: 'TL 2 — Industrial / Data Age (Open Market Cap CR 20)',
  3: 'TL 3 — Interstellar / Galactic Standard (Open Market Cap CR 25)',
  4: 'TL 4 — Stellar Age / Enhanced (Open Market Cap CR 30)',
  5: 'TL 5 — Exotic / Galactic Post-Scarcity (Open Market Cap CR 35)',
});

const ML_LABELS = Object.freeze({
  0: 'ML 0 — Null (Unawakened / Dead Zone)',
  1: 'ML 1 — Rare (Occult / Stigma)',
  2: 'ML 2 — Selective (Cloistered / Corporate Psi)',
  3: 'ML 3 — Cultured (Accepted Licensed Adepts)',
  4: 'ML 4 — Awakened / Standardized (Magi-Tech / Psi-Tech Doctrine)',
  5: 'ML 5 — Integrated / Advanced (Ubiquitous Magi-Tech)',
  6: 'ML 6 — Deific / Transcendent (Progenitor Nexus)',
});

const TRADE_CODE_INFO = Object.freeze({
  Ag: { name: 'Agricultural', exports: 'Bulk foodstuffs, natural textiles, bio-matter, timber' },
  As: { name: 'Asteroid', exports: 'Heavy ores, industrial crystals, zero-G hardware' },
  Ba: { name: 'Barren', exports: 'Scrap salvage, abandoned Progenitor artifacts' },
  De: { name: 'Desert', exports: 'Refined silica, solar power cells, salts, buried relics' },
  Fl: { name: 'Fluid Oceans', exports: 'Exotic chemical precursors, refined starfuel, polymers' },
  Ga: { name: 'Garden', exports: 'Fine art, luxury biologicals, spices, medical tourism' },
  Hi: { name: 'High Population', exports: 'Mass-manufactured goods, media/data, Mesh subscriptions' },
  Ht: { name: 'High Tech', exports: 'Quantum computers, cybernetics, medical suites, starships' },
  Ic: { name: 'Ice-Capped', exports: 'Bulk water-ice, cryo-stasis pods, superconductors' },
  In: { name: 'Industrial', exports: 'Weaponry, ground vehicles, UDU building modules, electronics' },
  Lo: { name: 'Low Population', exports: 'Unrefined raw materials, ecological survey data' },
  Lt: { name: 'Low Tech', exports: 'Artisanal handmade goods, raw timber and minerals' },
  Mi: { name: 'Mining', exports: 'Heavy metals, Aetherite veins, industrial isotopes' },
  Na: { name: 'Non-Agricultural', exports: 'Synthetic textiles, processed smelted ores' },
  Ni: { name: 'Non-Industrial', exports: 'Raw agricultural or mineral feedstocks' },
  Po: { name: 'Poor', exports: 'Salvaged scrap, migrant and contract labor' },
  Ri: { name: 'Rich', exports: 'High luxuries, advanced tech, gemstones, clearinghouse banking' },
  Va: { name: 'Vacuum', exports: 'Zero-G alloys, vacuum salvage, raw ores' },
  Wa: { name: 'Water World', exports: 'Pelagic seafood, hydrogen, deuterium fuel, pharm-algae' },
});

const WORLD_EXPLICIT_ALIASES = Object.freeze({
  entari: 'world_entari_prime_entari',
  'entari prime': 'world_entari_prime_entari',
  'entari entari prime': 'world_entari_prime_entari',
  aurelia: 'world_aurelia_throneworld',
  'aurelia throneworld': 'world_aurelia_throneworld',
  'new aurelia': 'world_new_aurelia_aurelia',
  'new aurelia aurelia': 'world_new_aurelia_aurelia',
  krios: 'world_krios_krias',
  'krios krias': 'world_krios_krias',
  krias: 'world_krios_krias',
});

export function cleanWorldText(raw = '') {
  let text = String(raw || '')
    .replace(/\\?\[?\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1')
    .replace(/\\?\[([A-Z0-9._-]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)\\?\]?/g, '$1');

  text = unescapeGdocMarkdown(text)
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ');

  text = stripInlineMarkdown(text)
    .replace(/\(\s*Q-\d{3}(?:\s*[-–—]\s*([^)]+))?\)/g, (_, rest) => (rest ? `(${rest.trim()})` : ''))
    .replace(/,\s*Q-\d{3}\b/g, '')
    .replace(/\bQ-\d{3}\b/g, '')
    .replace(/\\([()+&.#!-])/g, '$1')
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\s+,/g, ',')
    .replace(/\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return text;
}

function normalizeLookupKey(raw = '') {
  return cleanWorldText(raw)
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function decodeSizeTier(sizeCode) {
  if (sizeCode === 15) return 'Size 15 — Dyson-Ring Megastructure (1.0G Internal / 0.0G Exterior)';
  if (sizeCode >= 10) return `Size ${sizeCode} — Extreme Gravity World (> 2.0G)`;
  if (sizeCode >= 8) return `Size ${sizeCode} — High Gravity Super-Terran (1.21-2.0G)`;
  if (sizeCode >= 4) return `Size ${sizeCode} — Standard Terran Gravity (0.8-1.2G)`;
  if (sizeCode >= 2) return `Size ${sizeCode} — Low Gravity Sub-Terran (0.1-0.7G)`;
  return `Size ${sizeCode} — Zero-G / Micro-G Asteroid or Drift Belt (< 0.1G)`;
}

function decodeHydrography(hydroCode) {
  if (hydroCode === 0) return 'Hydro 0 — Desert / Arid (0-9% surface liquid)';
  if (hydroCode <= 3) return `Hydro ${hydroCode} — Dry Steppe & Badlands (10-35% surface liquid)`;
  if (hydroCode <= 8) return `Hydro ${hydroCode} — Wet / Continental Oceanic (36-85% surface liquid)`;
  return `Hydro ${hydroCode} — Pelagic Water World (90-100% ocean)`;
}

function decodeLawLevel(lawCode) {
  if (lawCode === 0) return 'Law 0 — No Law / Anarchy (All personal gear carried openly)';
  if (lawCode <= 2) return `Law ${lawCode} — Minimal / Frontier (Only WMDs & Battle Dress restricted)`;
  if (lawCode <= 4) return `Law ${lawCode} — Light Civil Charter (Heavy Weapons & Heavy Armor restricted)`;
  if (lawCode === 5) return `Law ${lawCode} — Moderate Law (Concealed arms & Medium/Heavy Armor restricted)`;
  if (lawCode <= 8) return `Law ${lawCode} — High Law / Corporate Control (Public firearms & combat armor barred)`;
  if (lawCode <= 11) return `Law ${lawCode} — Martial / Police State (All weapons & armor banned in civic zones)`;
  if (lawCode <= 14) return `Law ${lawCode} — Totalitarian Consensus (Full arms ban & biometric/neural monitoring)`;
  return 'Law 15 — Absolute Suppression (Systemic Progenitor pacification)';
}

function parseSizeAndGravityFromBiome(gravityBiome = '', sizeCode = 6) {
  const gMatch = gravityBiome.match(/(\d+(?:\.\d+)?)\s*G\b/i);
  if (gMatch) return `${gMatch[1]}G`;
  if (sizeCode === 15) return '1.0G Internal / 0.0G Exterior';
  if (sizeCode <= 1) return '0.0G';
  if (sizeCode <= 3) return '0.35G-0.6G';
  if (sizeCode <= 7) return '1.0G';
  if (sizeCode <= 9) return '1.1G-1.6G';
  return '2.0G+';
}

function deriveControllingFaction(polityStr = '') {
  const s = cleanWorldText(polityStr);
  if (/syndicate/i.test(s)) return 'The Syndicate';
  if (/dracon/i.test(s)) return 'Dracon Dynasty';
  if (/coalition/i.test(s)) return 'The Coalition';
  if (/entari/i.test(s)) return 'Entari Combine';
  if (/alterian|aeld/i.test(s)) return 'Alterian Enclave';
  if (/vajar/i.test(s)) return 'Vajar Tribes';
  if (/ascendancy/i.test(s)) return 'Impyrium Ascendancy';
  if (/radiant/i.test(s)) return 'Radiant Impyrium';
  if (/dominion/i.test(s)) return 'Impyrium Dominion';
  if (/auluran/i.test(s)) return 'Auluran Clans';
  if (/kitin/i.test(s)) return 'Kitin Collective';
  if (/mekan/i.test(s)) return 'Mekan Collective';
  if (/outworlds|quarantine/i.test(s)) return 'The Outworlds';
  return s || 'Independent';
}

function deriveOrbitalZone(name = '', biome = '', atmosCode = 4, sizeCode = 6) {
  if (/inner orbit|furnace|scorching|glass desert|volcanic/i.test(`${name} ${biome}`) || atmosCode === 10) {
    return 'Inner Zone ("The Furnace")';
  }
  if (/outer|cryo|ice|dyson|scrapyard|asteroid|planetoid/i.test(`${name} ${biome}`) || atmosCode === 0 || atmosCode === 1 || sizeCode <= 3 || sizeCode === 15) {
    return 'Outer Zone ("The Cold / Deep Zone")';
  }
  return 'Bio-Zone ("The Ecosphere")';
}

function deriveWorldType(name = '', biome = '', tradeTags = [], sizeCode = 6) {
  if (sizeCode === 15) return 'Stellar Dyson-Ring Megastructure';
  if (tradeTags.includes('Ba') || /quarantine/i.test(biome)) return 'Quarantine Dead Zone';
  if (tradeTags.includes('Wa')) return 'Pelagic Water World';
  if (tradeTags.includes('As') || sizeCode <= 1) return 'Zero-G Drift / Asteroid Hub';
  if (tradeTags.includes('Va') && sizeCode <= 3) return 'Low-G Vacuum Mining World';
  if (tradeTags.includes('Ic')) return 'Cryogenic Glacial World';
  if (tradeTags.includes('De')) return 'Arid Desert World';
  if (tradeTags.includes('Fl') || /volcanic/i.test(biome)) return 'Volcanic / Toxic Forge World';
  if (tradeTags.includes('Ga') && tradeTags.includes('Hi')) return 'Metropolitan Garden Hub';
  if (tradeTags.includes('Ga')) return 'Garden World';
  if (tradeTags.includes('In') || tradeTags.includes('Ht')) return 'Industrial / High-Tech World';
  if (tradeTags.includes('Ag')) return 'Agricultural Breadbasket';
  if (/savannah|jungle|canopy|forest/i.test(biome)) return 'Wilderness / Canopy World';
  return 'Terrestrial World';
}

function parseSection3Capitals(rawText = '') {
  const normalized = cleanWorldTextKeepStructure(rawText);
  const startMatch = normalized.match(/^#{1,3}\s+\*{0,3}III\.\s+DETAILED PLANETARY PROFILES/im);
  const endMatch = normalized.match(/^#{1,3}\s+\*{0,3}IV\.\s+COMPLETE WORLDS OF TANGENT/im);
  if (!startMatch || !endMatch || endMatch.index <= startMatch.index) return new Map();

  const sec3 = normalized.slice(startMatch.index, endMatch.index);
  const capitals = new Map();
  const lines = sec3.split('\n');
  let current = null;

  for (const line of lines) {
    const h3 = line.match(/^###\s+\*{0,3}\d+\.?\s+(.+?)\*{0,3}\s*$/);
    if (h3) {
      const fullTitle = cleanWorldText(h3[1]);
      const paren = fullTitle.match(/^([^(]+?)\s*\(([^)]+)\)\s*$/);
      const baseName = (paren ? paren[1] : fullTitle).trim();
      const epithet = paren ? paren[2].trim() : '';
      current = {
        baseName,
        epithet,
        geophysicalChassis: '',
        sociologicalProfile: '',
        polityDetail: '',
        twpDetail: '',
      };
      capitals.set(normalizeLookupKey(baseName), current);
      continue;
    }

    if (!current) continue;

    const twpMatch = line.match(/^\*\s+\*\*TWP String:\*\*\s*(.+)$/i);
    if (twpMatch) {
      const cleaned = cleanWorldText(twpMatch[1]);
      const parts = cleaned.split('|').map((p) => p.trim());
      current.twpDetail = parts[0] || '';
      if (parts[1]) current.polityDetail = parts[1].replace(/^Polity:\s*/i, '').trim();
      continue;
    }

    const geoMatch = line.match(/^\*\s+\*\*Geophysical Chassis:\*\*\s*(.+)$/i);
    if (geoMatch) {
      current.geophysicalChassis = cleanWorldText(geoMatch[1]);
      continue;
    }

    const socMatch = line.match(/^\*\s+\*\*Sociological & Economic Profile:\*\*\s*(.+)$/i);
    if (socMatch) {
      current.sociologicalProfile = cleanWorldText(socMatch[1]);
    }
  }

  return capitals;
}

function cleanWorldTextKeepStructure(rawText = '') {
  return unescapeGdocMarkdown(String(rawText || ''))
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&nbsp;/gi, ' ');
}

function parseSection4Gazetteers(rawText = '', knownWorldLookup = new Map()) {
  const normalized = cleanWorldTextKeepStructure(rawText);
  const startMatch = normalized.match(/^#{1,3}\s+\*{0,3}IV\.\s+COMPLETE WORLDS OF TANGENT/im);
  const endMatch = normalized.match(/^#{1,3}\s+\*{0,3}V\.\s+FTL PHASE DRIVES/im);
  if (!startMatch) return { dossiers: new Map(), factionContextByName: new Map(), syndicateUniversalTrait: '' };

  const sec4 = normalized.slice(
    startMatch.index,
    endMatch && endMatch.index > startMatch.index ? endMatch.index : normalized.length
  );
  const lines = sec4.split('\n');

  const dossiers = new Map();
  const factionContextByName = new Map();
  let syndicateUniversalTrait = '';

  let currentFactionName = '';
  let currentFactionIntroLines = [];
  let currentSectorHeader = '';
  let currentWorld = null;
  let expectingFactionIntro = false;

  const resolveWorldIdFromTitle = (rawTitle = '') => {
    // Strip trailing colon & bold, split off epithet in parens ONLY if base matches a known world
    const stripped = cleanWorldText(rawTitle.replace(/:\s*\*?\*?\s*$/, '').trim());
    // Try full stripped first
    const fullNorm = normalizeLookupKey(stripped);
    if (knownWorldLookup.has(fullNorm)) return knownWorldLookup.get(fullNorm);
    if (WORLD_EXPLICIT_ALIASES[fullNorm]) return WORLD_EXPLICIT_ALIASES[fullNorm];

    // Strip final parenthetical epithet like "(The Starlight Market)" or "(The Crystal Spire — Capital World...)"
    const withoutEpithet = stripped.replace(/\s*\([^)]*\)\s*$/, '').trim();
    const withoutEpithetNorm = normalizeLookupKey(withoutEpithet);
    if (knownWorldLookup.has(withoutEpithetNorm)) return knownWorldLookup.get(withoutEpithetNorm);
    if (WORLD_EXPLICIT_ALIASES[withoutEpithetNorm]) return WORLD_EXPLICIT_ALIASES[withoutEpithetNorm];

    // Try before slash e.g. "Entari / Entari Prime" or "New Aurelia / \"Aurelia\""
    const firstSlash = withoutEpithet.split('/')[0].trim();
    const firstSlashNorm = normalizeLookupKey(firstSlash);
    if (knownWorldLookup.has(firstSlashNorm)) return knownWorldLookup.get(firstSlashNorm);
    if (WORLD_EXPLICIT_ALIASES[firstSlashNorm]) return WORLD_EXPLICIT_ALIASES[firstSlashNorm];

    return null;
  };

  const commitFactionIntro = () => {
    if (currentFactionName && currentFactionIntroLines.length > 0 && !factionContextByName.has(currentFactionName)) {
      factionContextByName.set(currentFactionName, cleanWorldText(currentFactionIntroLines.join(' ')));
    }
  };

  for (const line of lines) {
    const h3 = line.match(/^###\s+\*{0,3}\d+\.?\s+(.+?)\*{0,3}\s*$/);
    if (h3) {
      commitFactionIntro();
      currentWorld = null;
      currentSectorHeader = '';
      currentFactionName = cleanWorldText(h3[1]).replace(/\s*\(\d+\+.*?\)\s*$/, '').trim();
      currentFactionIntroLines = [];
      expectingFactionIntro = true;
      continue;
    }

    if (!line.trim()) {
      if (currentFactionIntroLines.length > 0) expectingFactionIntro = false;
      continue;
    }

    // Syndicate universal trait
    const synTraitMatch = line.match(/^\*\s+Universal Syndicate World Trait\s*[—–-]\s*(.+)$/i);
    if (synTraitMatch) {
      syndicateUniversalTrait = `Universal Syndicate World Trait — ${cleanWorldText(synTraitMatch[1])}`;
      expectingFactionIntro = false;
      continue;
    }

    // Faction intro paragraph (plain prose right under ### faction heading)
    if (expectingFactionIntro && !/^\s*\*/.test(line)) {
      currentFactionIntroLines.push(line.trim());
      continue;
    }
    expectingFactionIntro = false;

    // Bullet parsing (supports both bolded Sections 1-9 and unbolded Section 10 Syndicate!)
    const bullet = line.match(/^(\s*)\*\s+(.+)$/);
    if (!bullet) continue;

    const indent = bullet[1].length;
    const content = bullet[2].trim();

    // Check for known sub-fields of a world dossier FIRST (Region, Allegiance, Primary Exports, Atmosphere, Geography, Orbit, Planetary Feature(s), Key Locations)
    const fieldMatch = content.match(
      /^\*{0,2}(Allegiance,\s*Region,\s*&\s*TWP|Region\s*&\s*TWP|Primary Exports|Atmosphere|Geography(?:\s*[—–-]\s*[^:*]+)?|Orbit(?:\s*[—–-]\s*[^:*]+)?|Planetary Features?(?:\s*[—–-]\s*[^:*]+)?|Key Locations)\*{0,2}\s*:\*{0,2}\s*(.+)$/i
    );
    if (fieldMatch && currentWorld) {
      const rawLabel = cleanWorldText(fieldMatch[1]);
      const val = cleanWorldText(fieldMatch[2]);
      const lower = rawLabel.toLowerCase();

      if (lower.includes('region')) {
        const pipeParts = val.split('|').map((p) => p.trim());
        currentWorld.region = pipeParts[0] || val;
        currentWorld.twpNote = pipeParts[1] || '';
      } else if (lower.startsWith('primary exports')) {
        currentWorld.primaryExports = val;
      } else if (lower.startsWith('atmosphere')) {
        currentWorld.atmosphereSummary = val;
      } else if (lower.startsWith('geography')) {
        currentWorld.geographyNotes.push(`${rawLabel}: ${val}`);
      } else if (lower.startsWith('orbit')) {
        currentWorld.geographyNotes.push(`${rawLabel}: ${val}`);
      } else if (lower.startsWith('planetary feature')) {
        const dashTitle = rawLabel.replace(/^Planetary Features?\s*(?:[—–-]\s*)?/i, '').trim();
        currentWorld.planetaryFeature = dashTitle ? `${dashTitle}: ${val}` : val;
      } else if (lower.startsWith('key locations')) {
        currentWorld.keyLocations = val.replace(/\.$/, '');
      }
      continue;
    }

    // Check if this bullet introduces a World Entry (ends in : or :** and matches a Section II world!)
    if (/:\*{0,2}\s*$/.test(content)) {
      const worldId = resolveWorldIdFromTitle(content);
      if (worldId) {
        const cleanedHeading = cleanWorldText(content.replace(/:\s*\*?\*?\s*$/, '').trim());
        const paren = cleanedHeading.match(/\(([^)]+)\)\s*$/);
        const epithet = paren ? paren[1].trim() : '';
        currentWorld = {
          worldId,
          heading: cleanedHeading,
          epithet,
          factionHeading: currentFactionName,
          sectorHeader: currentSectorHeader,
          region: '',
          twpNote: '',
          primaryExports: '',
          atmosphereSummary: '',
          geographyNotes: [],
          planetaryFeature: '',
          keyLocations: '',
        };
        dossiers.set(worldId, currentWorld);
        continue;
      }

      // System or subsection grouping header (e.g., "Premius System:", "Draconis System (5 Worlds...):", "Notable Conclave Systems & Planets:")
      if (indent === 0 || /System|Worlds|Planets|Sectors/i.test(content)) {
        currentSectorHeader = cleanWorldText(content.replace(/:\s*\*?\*?\s*$/, '').trim());
        currentWorld = null;
      }
    }
  }

  commitFactionIntro();
  return { dossiers, factionContextByName, syndicateUniversalTrait };
}

function matchFactionContext(polity = '', factionContextByName = new Map()) {
  const lower = polity.toLowerCase();
  for (const [k, v] of factionContextByName.entries()) {
    const kl = k.toLowerCase();
    if (lower.includes('syndicate') && kl.includes('syndicate')) return v;
    if (lower.includes('dracon') && kl.includes('dracon')) return v;
    if (lower.includes('coalition') && kl.includes('coalition')) return v;
    if (lower.includes('entari') && kl.includes('entari')) return v;
    if ((lower.includes('alterian') || lower.includes('aeld')) && kl.includes('alterian')) return v;
    if (lower.includes('ascendancy') && kl.includes('ascendancy')) return v;
    if ((lower.includes('dominion') || lower.includes('radiant')) && kl.includes('impyrium dominion')) return v;
    if (lower.includes('auluran') && kl.includes('auluran')) return v;
    if (lower.includes('mekan') && kl.includes('mekan')) return v;
    if (lower.includes('outworlds') && kl.includes('outworlds')) return v;
  }
  return '';
}

function synthesizeExportsFromTradeCodes(tradeTags = [], biome = '') {
  const parts = [];
  for (const tag of tradeTags) {
    const info = TRADE_CODE_INFO[tag];
    if (info) parts.push(`${info.name} (${tag}): ${info.exports}`);
  }
  if (parts.length > 0) return parts.join('; ');
  return `Regional resources anchored by ${biome}`;
}

function inferStarClass(text = '') {
  if (/Class-K/i.test(text)) return 'K';
  if (/Class-M/i.test(text)) return 'M';
  if (/Class-F/i.test(text)) return 'F';
  if (/Class-A/i.test(text)) return 'A';
  if (/Class-B/i.test(text)) return 'B';
  if (/Class-D/i.test(text)) return 'D';
  if (/Class-O/i.test(text)) return 'O';
  return 'G';
}

function extractKeyLocationsFromSec3(socProfile = '', worldName = '') {
  if (/Copia/i.test(worldName)) return 'Grand Legislature Rotunda, Orbital Grain-Tether Elevators, Frontier Fleet Shipyards';
  if (/Altheria/i.test(worldName)) return 'High Arcanist Council Spires, Bioluminescent Silver-Leaf Forests, Levitating Continental Isles';
  if (/Aurelia/i.test(worldName)) return 'Zenith Spires, House of the Sun Precinct, House of the Iron Gate Bastion, House of the Veiled Star Archives';
  if (/Bastion Research Atheneum/i.test(socProfile)) return 'Bastion Research Atheneum, Helix-Med Center, Amber-Spire Banking Hub';
  return '';
}

/**
 * Extracts all 43 canonical SSOT v6.310 World records from `04.00.StarAtlasAndGazetteer.md`.
 */
export function extractAllCanonicalWorldsFromDoc(entry) {
  if (!entry || !entry.text) return [];
  const ast = parseMarkdownAst(entry.text);
  const gazSec = ast.sections.find((s) => /II\.\s*MASTER 43-WORLD TWP GAZETTEER/i.test(s.heading));
  const tbl = gazSec?.blocks.find((b) => b.type === 'table')?.table;
  if (!tbl) return [];

  // Build world lookup map BEFORE parsing Sections III & IV so IDs match 100%
  const knownWorldLookup = new Map();
  const baseRows = tbl.rows
    .map(({ record }) => {
      const name = cleanWorldText(record['World / Megastructure'] || '');
      if (!name) return null;
      const id = slugifyId('world', name);
      knownWorldLookup.set(normalizeLookupKey(name), id);
      const baseNoParens = name.replace(/\s*\([^)]*\)\s*/g, '').trim();
      knownWorldLookup.set(normalizeLookupKey(baseNoParens), id);
      if (baseNoParens.includes('/')) {
        for (const p of baseNoParens.split('/')) {
          knownWorldLookup.set(normalizeLookupKey(p), id);
        }
      }
      return { record, name, id };
    })
    .filter(Boolean);

  const sec3Capitals = parseSection3Capitals(entry.text);
  const { dossiers, factionContextByName, syndicateUniversalTrait } = parseSection4Gazetteers(
    entry.text,
    knownWorldLookup
  );

  return baseRows.map(({ record, name, id }) => {
    const polity = cleanWorldText(record['Controlling Polity / Sector'] || '');
    const dominantFaction = deriveControllingFaction(polity);
    const twp = cleanWorldText(record['9-Digit TWP String'] || '');
    const twpParts = twp.split(':').map((p) => p.trim());

    const starportCode = (twpParts[0] || 'C').toUpperCase();
    const sizeCode = parseInt(twpParts[1] ?? '6', 10);
    const atmosCode = parseInt(twpParts[2] ?? '4', 10);
    const hydroCode = parseInt(twpParts[3] ?? '5', 10);
    const popCode = parseInt(twpParts[4] ?? '5', 10);
    const govCode = parseInt(twpParts[5] ?? '4', 10);
    const lawCode = parseInt(twpParts[6] ?? '4', 10);
    const tlCode = parseInt(twpParts[7] ?? '3', 10);
    const mlCode = parseInt(twpParts[8] ?? '1', 10);

    const gravityBiome = cleanWorldText(record['Gravity & Primary Biome / Chassis'] || '');
    const rawTradeStr = cleanWorldText(record['Derived Trade Codes'] || '');
    const isQuarantined = /quarantine/i.test(rawTradeStr) || starportCode === 'X';
    const tradeTags = rawTradeStr
      .replace(/\([^)]*\)/g, '')
      .split(/[,/]+/)
      .map((t) => t.trim())
      .filter((t) => /^[A-Z][a-z]$/.test(t));

    const capLabel = cleanWorldText(record['Native Market Cap (LAW-56)'] || '');
    const capMatch = capLabel.match(/CR\s*(\d+)/i);
    const capCr = capMatch ? parseInt(capMatch[1], 10) : tlCode * 5 + 10;

    // Match Section III capital & Section IV dossier
    const baseKey = normalizeLookupKey(name.replace(/\s*\([^)]*\)\s*/g, '').split('/')[0].trim());
    const sec3 =
      sec3Capitals.get(normalizeLookupKey(name)) ||
      sec3Capitals.get(baseKey) ||
      null;
    const sec4 = dossiers.get(id) || null;
    const factionIntro = matchFactionContext(polity, factionContextByName);

    const starportInfo = STARPORT_MAP[starportCode] || STARPORT_MAP.C;
    const atmosInfo = ATMOSPHERE_MAP[atmosCode] || ATMOSPHERE_MAP[4];
    const gravityStr = parseSizeAndGravityFromBiome(gravityBiome, sizeCode);
    const sizeLabel = decodeSizeTier(sizeCode);
    const hydroLabel = decodeHydrography(hydroCode);
    const popLabel = POPULATION_MAP[popCode] || `Tier ${popCode}`;
    const govLabel = GOVERNMENT_MAP[govCode] || `Code ${govCode}`;
    const lawLabel = decodeLawLevel(lawCode);
    const tlLabel = TL_LABELS[tlCode] || `TL ${tlCode}`;
    const mlLabel = ML_LABELS[mlCode] || `ML ${mlCode}`;
    const worldType = deriveWorldType(name, gravityBiome, tradeTags, sizeCode);
    const orbitalZone = deriveOrbitalZone(name, gravityBiome, atmosCode, sizeCode);

    const epithet = sec3?.epithet || sec4?.epithet || '';
    const region =
      sec4?.region ||
      (polity.match(/\(([^)]+)\)/)?.[1]?.replace(/^(?:Capital|Second Capital|Historical Core|Primalcy Capital)\s*[—–-]*\s*/i, '').trim()) ||
      polity;

    const sector =
      sec4?.sectorHeader ||
      (polity.includes('Syndicate') ? 'Syndicate Core' : dominantFaction);

    const atmosphereSummary = sec4?.atmosphereSummary || `${atmosInfo.label} (Mandatory Gear: ${atmosInfo.gear})`;

    const primaryExports = sec4?.primaryExports || synthesizeExportsFromTradeCodes(tradeTags, gravityBiome);

    let planetaryFeature = sec4?.planetaryFeature || '';
    if (!planetaryFeature) {
      if (isQuarantined) {
        planetaryFeature = `Interdicted Quarantine Zone (Class X): Planetary landing prohibited under orbital defense cordon; survivors face severe atmospheric/biological exposure.`;
      } else {
        planetaryFeature = `${gravityBiome}. Governed by ${govLabel} (${lawLabel}), operating under ${tlLabel} and ${mlLabel}.`;
      }
    }
    if (/syndicate/i.test(polity) && syndicateUniversalTrait && !/subscription reality/i.test(planetaryFeature)) {
      planetaryFeature = `${planetaryFeature}\n\n${syndicateUniversalTrait}`;
    }

    const keyLocations =
      sec4?.keyLocations ||
      extractKeyLocationsFromSec3(sec3?.sociologicalProfile || '', name) ||
      `${name} Starport (${starportInfo.label}), Central Governance Precinct`;

    const highConcept = epithet
      ? `${name} (${epithet}) — ${gravityBiome} world under ${polity} (TWP ${twp}).`
      : `${name} — ${gravityBiome} world under ${polity} (TWP ${twp}).`;

    // Construct rich narrative overview combining Section III, Section IV, and TWP telemetry
    const descParts = [];
    if (sec3?.geophysicalChassis) descParts.push(sec3.geophysicalChassis);
    if (sec3?.sociologicalProfile) descParts.push(sec3.sociologicalProfile);
    if (!sec3 && factionIntro) {
      descParts.push(factionIntro);
    }
    if (sec4) {
      descParts.push(
        `Atlas Dossier (${sec4.region || region}): ${gravityBiome}. Primary Exports: ${primaryExports}. Atmosphere: ${atmosphereSummary}.`
      );
      if (sec4.geographyNotes.length > 0) {
        descParts.push(sec4.geographyNotes.join(' '));
      }
    } else if (!sec3) {
      descParts.push(
        `Sector Profile (${polity}): ${gravityBiome} located in ${region} (TWP ${twp}). Trade Codes: ${tradeTags.join(', ') || 'Standard'} — Native Market Cap ${capLabel}.`
      );
    }
    const description = descParts.filter(Boolean).join('\n\n');

    const geographyParts = [
      `Surface & Biome Chassis: ${gravityBiome} (${gravityStr}).`,
      `Orbital Zone: ${orbitalZone}.`,
      `Size & Gravity: ${sizeLabel}.`,
      `Atmosphere: ${atmosphereSummary}.`,
      `Hydrography: ${hydroLabel}.`,
    ];
    if (sec3?.geophysicalChassis) geographyParts.unshift(sec3.geophysicalChassis);
    if (sec4?.geographyNotes.length) geographyParts.push(...sec4.geographyNotes);
    const geography = geographyParts.join('\n');

    const biosphere = `Biome: ${gravityBiome}. Atmosphere: ${atmosphereSummary}. Hydrography: ${hydroLabel}.`;

    const cultureParts = [
      `Controlling Polity: ${polity}.`,
      `Population: ${popLabel}.`,
      `Government: ${govLabel}.`,
      `Law Level: ${lawLabel}.`,
    ];
    if (sec3?.sociologicalProfile) cultureParts.push(sec3.sociologicalProfile);
    else if (factionIntro) cultureParts.push(factionIntro);
    const culture = cultureParts.join('\n');

    const decodedTradeSummary = tradeTags
      .map((t) => (TRADE_CODE_INFO[t] ? `${t} (${TRADE_CODE_INFO[t].name})` : t))
      .join(', ');
    const economyResources = [
      `Starport: ${starportInfo.label} (${starportInfo.detail}).`,
      `Primary Exports: ${primaryExports}.`,
      `Trade Classifications: ${decodedTradeSummary || 'None'}.`,
      `Tech & Market Availability Cap (LAW-56): ${tlLabel}; Native Market Cap ${capLabel} (max Native CR ${capCr}).`,
    ].join('\n');

    const majorConflicts = isQuarantined
      ? 'Class X Quarantine / Interdiction Zone — orbital defense batteries fire on unauthorized departures; hostile surface conditions.'
      : `Operates under ${lawLabel} (${govLabel}) within ${polity} jurisdiction.`;

    const physicsMetaphysics = [
      `Planetary Feature: ${planetaryFeature}`,
      `Metafocus Integration: ${mlLabel}.`,
      `Mandatory Survival Protocol: ${atmosInfo.gear} (${atmosInfo.label}).`,
    ].join('\n\n');

    const starClass = inferStarClass(`${description} ${gravityBiome}`);

    const fullBody = [
      `# ${name}${epithet ? ` — ${epithet}` : ''}`,
      '',
      `- **Controlling Polity / Sector:** ${polity}`,
      `- **9-Digit TWP:** ${twp} | **Classification:** ${worldType}`,
      `- **Starport:** ${starportInfo.label} | **Size / Gravity:** ${sizeLabel} (${gravityStr})`,
      `- **Atmosphere:** ${atmosInfo.label} | **Hydrography:** ${hydroLabel}`,
      `- **Population:** ${popLabel} | **Government:** ${govLabel}`,
      `- **Law Level:** ${lawLabel} | **Tech Level:** ${tlLabel} | **Meta Level:** ${mlLabel}`,
      `- **Trade Classifications:** ${decodedTradeSummary || rawTradeStr} | **Market Cap (LAW-56):** ${capLabel}`,
      '',
      '## Planetary Overview & Lore',
      description,
      '',
      '## Geography, Atmosphere & Biosphere',
      geography,
      '',
      '## Primary Exports & Economy',
      economyResources,
      '',
      '## Planetary Feature & Mechanical Rules',
      planetaryFeature,
      '',
      '## Key Locations',
      keyLocations,
    ].join('\n').trim();

    const keywords = [
      name.toLowerCase(),
      dominantFaction.toLowerCase(),
      worldType.toLowerCase(),
      ...tradeTags.map((t) => t.toLowerCase()),
      `tl${tlCode}`,
      `ml${mlCode}`,
      `starport-${starportCode.toLowerCase()}`,
    ].join(', ');

    const negativeKeywords = isQuarantined
      ? 'open tourist port, unsealed shirt-sleeve exploration, legal open market'
      : /syndicate/i.test(polity)
        ? 'theistic temples, clerical state law, offline anonymity without penalties'
        : '';

    return attachDualKeyAliases(
      {
        id,
        name,
        epithet,
        category: 'world',
        universe: 'Tangent Space Continuum',
        controlling_polity: polity,
        dominant_faction: dominantFaction,
        region,
        sector,
        twp,
        uwp: twp,
        uwp_string: twp,
        starport: starportCode,
        starport_class: starportCode,
        starport_label: starportInfo.label,
        size: sizeCode,
        size_code: sizeCode,
        size_label: sizeLabel,
        gravity: gravityStr,
        gravity_biome: gravityBiome,
        atmosphere: atmosCode,
        atmosphere_code: atmosCode,
        atmosphere_label: atmosInfo.label,
        atmosphere_summary: atmosphereSummary,
        hydrography: hydroCode,
        hydro_code: hydroCode,
        hydrography_label: hydroLabel,
        population: popCode,
        population_code: popCode,
        population_label: popLabel,
        government: govCode,
        gov_code: govCode,
        government_label: govLabel,
        law_level: lawCode,
        lawLevel: lawCode,
        law_label: lawLabel,
        tech_level: tlCode,
        techLevel: tlCode,
        tl: tlCode,
        tech_label: tlLabel,
        meta_level: mlCode,
        metaLevel: mlCode,
        ml: mlCode,
        meta_label: mlLabel,
        starClass,
        orbitalZone,
        world_type: worldType,
        classification: worldType,
        quarantine_status: isQuarantined,
        highConcept,
        description,
        geography,
        planetaryGeography: geography,
        biosphere,
        culture,
        societiesGovernance: culture,
        economyResources,
        majorConflicts,
        physicsMetaphysics,
        primary_exports: primaryExports,
        planetary_feature: planetaryFeature,
        key_locations: keyLocations,
        points_of_interest: keyLocations,
        localRulesHazards: planetaryFeature,
        trade_tags: tradeTags,
        market_cap_cr: capCr,
        market_cap_label: capLabel,
        body: fullBody,
        full_text: fullBody,
        note: `Canonical Star Atlas Entry (${polity}, TWP ${twp}, ${entry.meta?.queue_id || 'Q-274'}).`,
        keywords,
        negative_keywords: negativeKeywords,
        queue_id: entry.meta?.queue_id || 'Q-274',
        source_gdoc_id: entry.meta?.gdoc_id || '',
        canonical_path: entry.meta?.canonical_path || 'architect/planetary/04.00.StarAtlasAndGazetteer',
        visibility: 'public',
      },
      'world'
    );
  });
}
