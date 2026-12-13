/**
 * @file parseMechaV6Doc.mjs
 * @description Deterministic SSOT v6.309 parser for all 90 canonical Mecha & Vehicle platforms
 * across `docs/game_rules/operator/economatrix/2.00.Mecha.md` (30),
 * `2.00.Mecha.MilitaryAndAerospace.md` (36), and `2.00.Mecha.NauticalAndWalkers.md` (24).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { attachDualKeyAliases } from '../../src/utils/compendiumAdapter.js';
import { calculateCreditValue } from '../../src/engines/tangentEconEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..', '..');

const MECHA_DOC_REL_PATHS = [
  'docs/game_rules/operator/economatrix/2.00.Mecha.md',
  'docs/game_rules/operator/economatrix/2.00.Mecha.MilitaryAndAerospace.md',
  'docs/game_rules/operator/economatrix/2.00.Mecha.NauticalAndWalkers.md',
];

const MECHA_CANONICAL_PATHS = new Set([
  'operator/economatrix/2.00.Mecha',
  'operator/economatrix/2.00.Mecha.MilitaryAndAerospace',
  'operator/economatrix/2.00.Mecha.NauticalAndWalkers',
]);

// Canonical Rule-12 Mecha Scale & Pre-Calculated SP matrix (2.00.Mecha Table 0.1)
export const MECHA_RULE12_SIZE_TABLE = {
  Miniscule: { size: 'Miniscule', scale: '-5ds (1/12)', scaleMult: 0.083, sp: 5, internalMounts: 0.5, garagingMounts: 0.083, defaultCr: 10 },
  Fine: { size: 'Fine', scale: '-4ds (1/6)', scaleMult: 0.167, sp: 10, internalMounts: 1, garagingMounts: 0.167, defaultCr: 12 },
  Diminutive: { size: 'Diminutive', scale: '-3ds (1/3)', scaleMult: 0.333, sp: 20, internalMounts: 2, garagingMounts: 0.333, defaultCr: 15 },
  Tiny: { size: 'Tiny', scale: '-2ds (1/2)', scaleMult: 0.5, sp: 30, internalMounts: 3, garagingMounts: 0.5, defaultCr: 18 },
  Small: { size: 'Small', scale: '-1ds (2/3)', scaleMult: 0.667, sp: 40, internalMounts: 4, garagingMounts: 0.5, defaultCr: 20 },
  Medium: { size: 'Medium', scale: 'x1', scaleMult: 1, sp: 50, internalMounts: 5, garagingMounts: 1, defaultCr: 22 },
  Large: { size: 'Large', scale: 'x2', scaleMult: 2, sp: 100, internalMounts: 10, garagingMounts: 2, defaultCr: 25 },
  Huge: { size: 'Huge', scale: 'x5', scaleMult: 5, sp: 250, internalMounts: 25, garagingMounts: 5, defaultCr: 30 },
  Gargantuan: { size: 'Gargantuan', scale: 'x10', scaleMult: 10, sp: 500, internalMounts: 50, garagingMounts: 10, defaultCr: 35 },
  Colossal: { size: 'Colossal', scale: 'x20', scaleMult: 20, sp: 1000, internalMounts: 100, garagingMounts: 20, defaultCr: 40 },
  Enormous: { size: 'Enormous', scale: 'x40', scaleMult: 40, sp: 2500, internalMounts: 200, garagingMounts: 40, defaultCr: 45 },
  Titanic: { size: 'Titanic', scale: 'x80', scaleMult: 80, sp: 5000, internalMounts: 400, garagingMounts: 80, defaultCr: 50 },
  'Super Gargantuan': { size: 'Super Gargantuan', scale: 'x160', scaleMult: 160, sp: 10000, internalMounts: 800, garagingMounts: 160, defaultCr: 60 },
  'Mega Colossal': { size: 'Mega Colossal', scale: 'x320', scaleMult: 320, sp: 20000, internalMounts: 1600, garagingMounts: 320, defaultCr: 80 },
};

// Explicit 1-to-1 alias map linking SSOT v6.309 table model names to existing local Omnicortex IDs
export const SSOT_MECHA_NAME_TO_LOCAL_ID = {
  cycle: 'cycle-rugged-frame',
  'self-balancing gyro-pod': 'segway-gyro-pod',
  'subcompact commuter': 'subcompact-commuter',
  'urban scooter': 'urban-scooter',
  'retro-styled sportscar': 'retro-styled-sportscar',
  'utility platform': 'utility-platform-gravitic',
  'hyper-luxury coupe': 'hyper-luxury-coupe',
  'family skimmer': 'family-skimmer',
  monocycle: 'monocycle-gyro',
  hydrojet: 'hydrojet-skimmer',
  'all-terrain rover': 'all-terrain-rover',
  'gravitic apc': 'gravitic-apc',
  'heavy lift transport': 'heavy-lift-transport',
  'hover-jet gunship': 'hover-jet-gunship',
  'wedge-scout courier': 'wedge-scout-courier',
  'standard free trader': 'standard-free-trader',
  'planetary assault carrier': 'planetary-assault-carrier',
  'hard-science shuttle': 'hard-science-shuttle',
  'frontier battlecruiser': 'frontier-battlecruiser',
  'capital-class warship': 'capital-class-warship',
  'super-heavy submersible': 'super-heavy-submersible',
  'stealth interceptor boat': 'stealth-interceptor-boat',
  'deep-sea industrial sub': 'deep-sea-industrial-sub',
  'bio-engineered submersible': 'bio-engineered-submersible',
  'scientific exploration sub': 'scientific-exploration-sub',
  'heavy patrol cutter': 'heavy-patrol-cutter',
  'silent running cargo sub': 'silent-running-cargo-sub',
  'exo-oceanic explorer': 'exo-oceanic-explorer',
  'hyper-velocity submersible': 'hyper-velocity-submersible',
  'modular heavy battle walker': 'modular-heavy-battle-walker',
  'heavy railgun platform': 'heavy-railgun-platform',
  'general purpose light mecha': 'general-purpose-light-mecha',
  'super-heavy siege walker': 'super-heavy-siege-walker',
  'neural-linked close-assault walker': 'cybernetic-life-support-walker',
  'flight-capable assault armor': 'flight-capable-assault-armor',
  'super-heavy assault mech': 'super-heavy-assault-mech',
  'light terrain walker': 'light-terrain-walker',
  'standard infantry walker': 'standard-infantry-walker',
};

const MODULE_DISPLAY_REPLACEMENTS = [
  [/\b99\.Tech\.Mecha\.ForgeProtocol\b/g, 'Mecha Forge Protocol'],
  [/\b99\.Tech\.Mecha\.ComponentsAndWeapons\b/g, 'Mecha Components & Weapons'],
  [/\b99\.Tech\.Mecha\.AutomataAndGear\b/g, 'Automata & Gear Reference'],
  [/\b2\.00\.Mecha\.MilitaryAndAerospace\b/g, 'Military & Aerospace Vehicles'],
  [/\b2\.00\.Mecha\.NauticalAndWalkers\b/g, 'Nautical & Walkers Catalog'],
  [/\b2\.00\.Mecha\b/g, 'Mecha & Vehicles Catalog'],
  [/\b2\.00\.CraftingAndValuation\b/g, 'Crafting & Valuation'],
  [/\b2\.00\.InterstellarTrade\b/g, 'Interstellar Trade'],
  [/\b2\.00\.WealthAndLiquidity\b/g, 'Wealth & Liquidity'],
  [/\b2\.00\.Augmentations\.AdvancedAndFBC\b/g, 'Advanced Augmentations & FBC'],
  [/\b2\.00\.Augmentations\b/g, 'Augmentations Catalog'],
  [/\b2\.00\.WeaponModifications\b/g, 'Weapon Modifications'],
  [/\b2\.00\.Architecture\b/g, 'Architecture Catalog'],
  [/\b2\.00\.Equipment\b/g, 'Equipment Catalog'],
  [/\b2\.00\.Armor\b/g, 'Armor Catalog'],
  [/\b1\.10\s*SCALING\b/g, 'Scaling Rules'],
  [/\b1\.08\.SpecialFeatures\b/g, 'Special Features'],
  [/\b1\.08\.SkillFeatures\b/g, 'Skill Features'],
  [/\b1\.08\.GeneralFeatures\.N_Z\b/g, 'General Features'],
  [/\b1\.07\.Physical\b/g, 'Physical Skills'],
  [/\b1\.07\.Mental\.[A-Za-z_]+\b/g, 'Mental Skills'],
  [/\b1\.07\.Combat\b/g, 'Combat Skills'],
  [/\b1\.04\.AuluranClans\b/g, 'Auluran Clans'],
  [/\b1\.04\.KitinCollective\b/g, 'Kitin Collective'],
  [/\b1\.03\.Humans\.Aquarian\b/g, 'Aquarian Humans'],
  [/\b1\.03\.Humans\.Aquatican\b/g, 'Aquatican Humans'],
  [/\b1\.03\.Synthetics\b/g, 'Synthetics'],
  [/\b1\.03\.Vassoth\b/g, 'Vassoth'],
  [/\b1\.01\.Movement\b/g, 'Movement Modes'],
  [/\b3\.00\.DamageTypes\b/g, 'Damage Types'],
  [/\b00\.02 BASTION CORE FORMULAS & ERRATA ENGINE\b/g, 'BASTION Core Formulas'],
  [/\b00\.03 AESTHETICS — HI-FI(?:\s+(?:INK|CHROMA|SKETCH))?\s+IMAGE PROMPT ENGINE\b/g, 'HI-FI Visual Engine'],
];

export function normalizeMechaLookupKey(raw = '') {
  return String(raw || '')
    .replace(/\*\*/g, '')
    .replace(/\\/g, '')
    .replace(/"/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function cleanMechaProse(raw = '') {
  let text = String(raw || '')
    .replace(/&(?:apos|#39|#x27);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\\([()+&.#!\-_*[\]])/g, '$1')
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|mailto:|\/)[^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\(\s*Q-\d{3}(?:\s*[-–—]\s*([^)]+))?\)/g, (_, rest) => (rest ? `(${rest.trim()})` : ''))
    .replace(/\bQ-\d{3}\b/g, '')
    .replace(/\bLAW-\d+\b/gi, (m) => m.toUpperCase())
    .replace(/\bRIP-\d+\b/gi, (m) => m.toUpperCase());

  for (const [re, replacement] of MODULE_DISPLAY_REPLACEMENTS) {
    text = text.replace(re, replacement);
  }

  return text
    .replace(/\s+in\s+(?:Physical Skills|Mental Skills|Combat Skills|Equipment Catalog|Armor Catalog|Weapon Modifications|Crafting & Valuation|Interstellar Trade|Wealth & Liquidity|Advanced Augmentations & FBC|Automata & Gear Reference|Special Features|Skill Features|General Features|Movement Modes|Damage Types|Mecha Forge Protocol|Nautical & Walkers Catalog|Military & Aerospace Vehicles|Mecha & Vehicles Catalog)(?:\s*\))?/gi, (m) => (m.endsWith(')') ? ')' : ''))
    .replace(/\s+\)/g, ')')
    .replace(/\(\s+/g, '(')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+,/g, ',')
    .replace(/\s+\./g, '.')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function resolveCanonicalSizes(sizeCell = '', existingSize = '') {
  const orderedSizePatterns = [
    ['Super Gargantuan', /\bsuper\s+gargantuan\b/i],
    ['Mega Colossal', /\bmega\s+colossal\b/i],
    ['Miniscule', /\bminiscule\b/i],
    ['Fine', /\bfine\b/i],
    ['Diminutive', /\bdiminutive\b/i],
    ['Tiny', /\btiny\b/i],
    ['Small', /\bsmall\b/i],
    ['Medium', /\bmedium\b/i],
    ['Large', /\blarge\b/i],
    ['Huge', /\bhuge\b/i],
    ['Gargantuan', /(?<!super\s)\bgargantuan\b/i],
    ['Colossal', /(?<!mega\s)\bcolossal\b/i],
    ['Enormous', /\benormous\b/i],
    ['Titanic', /\btitanic\b/i],
  ];
  const found = [];
  const raw = String(sizeCell || '');
  for (const [sz, re] of orderedSizePatterns) {
    const m = re.exec(raw);
    if (m) {
      found.push({ sz, idx: m.index });
    }
  }
  found.sort((a, b) => a.idx - b.idx);
  const candidates = found.map((f) => f.sz);
  const normalizedExisting = existingSize === 'SuperGargantuan'
    ? 'Super Gargantuan'
    : (existingSize === 'MegaColossal' ? 'Mega Colossal' : existingSize);

  const resolved = (normalizedExisting && candidates.includes(normalizedExisting))
    ? normalizedExisting
    : (candidates[0] || normalizedExisting || 'Medium');

  return {
    size: resolved,
    sizeVariants: candidates.length > 0 ? candidates : [resolved],
    sizeSpec: MECHA_RULE12_SIZE_TABLE[resolved] || MECHA_RULE12_SIZE_TABLE.Medium,
  };
}

function extractCrAndCredits(crCell = '') {
  const clean = cleanMechaProse(crCell);
  const crMatch = clean.match(/\bCR\s*(\d+)\b/i) || clean.match(/\bWS\s*(\d+)\b/i) || clean.match(/^\s*(\d+)\b/);
  const cr = crMatch ? Number(crMatch[1]) : 20;
  const credits = calculateCreditValue(cr);
  return { cr, credits };
}

function classifyDomainAndCategory(sectionHeading = '', fileName = '') {
  const s = `${sectionHeading} ${fileName}`.toLowerCase();
  if (s.includes('personal mobility')) return { classification: 'Personal Mobility', domain: 'Personal / Transit' };
  if (s.includes('civilian vehicles')) return { classification: 'Civilian Vehicle', domain: 'Civilian Transit' };
  if (s.includes('utility vehicles')) return { classification: 'Utility Vehicle', domain: 'Industrial / Utility' };
  if (s.includes('military ground')) return { classification: 'Military Ground Vehicle', domain: 'Combat Ground' };
  if (s.includes('aircraft') || s.includes('atmospheric')) return { classification: 'Atmospheric Aircraft', domain: 'Aerial / VTOL' };
  if (s.includes('spacecraft') || s.includes('interstellar')) return { classification: 'Interstellar Spacecraft', domain: 'Orbital / Void' };
  if (s.includes('watercraft') || s.includes('nautical')) return { classification: 'Nautical Watercraft', domain: 'Aquatic / Submersible' };
  if (s.includes('power armor') || s.includes('walkers')) return { classification: 'Power Armor & Walkers', domain: 'Mechanized Infantry / Walker' };
  return { classification: 'Mecha & Vehicle', domain: 'Multi-Domain' };
}

function inferTechLevel(name = '', section = '', desc = '', cr = 20) {
  const blob = `${name} ${desc}`.toLowerCase();
  if (/\btl\s*5\b|polymatter|antimatter|tachyon/.test(blob)) return 5;
  if (/\btl\s*4\b|anti-gravity|gravitic|grav-|repulsor|repulsion|bio-engineered|neural-linked|stealth exosuit|flight-capable|hover-board|hoverboard|hover platform|hover pod|hyper-velocity|exo-oceanic|cloaked|plasma/.test(blob)) return 4;
  if (/\btl\s*3\b|fusion|ftl|hyperdrive|starfighter|dropship|battlecruiser|submersible|walker|mech|rotor|vtol|interceptor|powered boarding|heavy railgun/.test(blob)) return 3;
  if (/\btl\s*2\b|internal combustion|combustion|conventional attack|tractor|crawler|cargo|tug|step-van|hydrojet|commuter|scooter|gyro-pod/.test(blob)) return 2;
  if (/manual|skateboard|cycle|surfboard/.test(blob) && cr <= 5) return 2;
  return cr >= 34 ? 4 : (cr >= 15 ? 3 : 2);
}

function parseMarkdownSectionsAndTables(rawText = '', fileName = '') {
  const lines = String(rawText || '').split(/\r?\n/);
  const rows = [];
  const profileMap = new Map();

  let currentSection = '';
  let headers = null;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (/^#{1,3}\s+/.test(line)) {
      currentSection = cleanMechaProse(line.replace(/^#+\s+/, ''));
      headers = null;
      continue;
    }

    // Profile bullets inside "*.* Unabridged ... Profiles"
    const bulletMatch = line.match(/^\*\s+\*\*([^*:\n]+?):\*\*\s*(.+)$/);
    if (bulletMatch && /profile/i.test(currentSection)) {
      const pName = normalizeMechaLookupKey(bulletMatch[1]);
      const pDesc = cleanMechaProse(bulletMatch[2]);
      if (pName && pDesc) {
        profileMap.set(pName, { rawTitle: cleanMechaProse(bulletMatch[1]), description: pDesc });
      }
      continue;
    }

    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (!headers && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
        headers = cells.map((h) => cleanMechaProse(h));
        i++;
        continue;
      }
      if (headers) {
        const hJoin = headers.join(' ');
        if (/ws|cr|cost/i.test(hJoin) && !/size category|scale tier|micro-modifier/i.test(hJoin) && cells.length >= 4) {
          const name = cleanMechaProse(cells[0]);
          if (name && !/^(total|size|regime|tier)/i.test(name)) {
            rows.push({ fileName, section: currentSection, headers, cells, name });
          }
        }
      }
    } else if (!line) {
      headers = null;
    }
  }

  return { rows, profileMap };
}

function resolveRowFields(row) {
  const { headers, cells } = row;
  const getCol = (re) => {
    const idx = headers.findIndex((h) => re.test(h));
    return idx !== -1 ? cleanMechaProse(cells[idx] || '') : '';
  };

  const propulsion = getCol(/propulsion|flight system|\bdrive\b/i) || 'Standard';
  const crew = getCol(/^\s*crew\b/i) || '1';
  const role = getCol(/\brole\b/i) || getCol(/\bclass\b/i) || 'General';
  const chassisClass = getCol(/chassis|hull type|tonnage|\bclass\b/i) || role;
  const sizeCell = getCol(/\bsize\b|\bscale\b|stowage|garaging|\bberth\b/i);
  const crCell = getCol(/\bws\b|\bcr\b|crafting|shipyard|source cost/i);
  const marketCell = getCol(/market price|\beuft\b/i);
  const armament = getCol(/weaponry|armament/i);
  const featuresCell = getCol(/key features|special capabilities/i);

  return {
    propulsion,
    crew,
    role,
    chassisClass,
    sizeCell,
    crCell: crCell || marketCell,
    armament,
    featuresCell,
  };
}

/**
 * Loads the three canonical Mecha SSOT documents from docEntries or disk.
 */
function resolveMechaDocInputs(docEntries = []) {
  const docs = [];
  if (Array.isArray(docEntries) && docEntries.length > 0) {
    for (const entry of docEntries) {
      if (MECHA_CANONICAL_PATHS.has(entry?.meta?.canonical_path) && entry?.text) {
        docs.push({
          fileName: path.basename(entry.localPath || entry.meta.canonical_path) + (String(entry.localPath || '').endsWith('.md') ? '' : '.md'),
          canonicalPath: entry.meta.canonical_path,
          queueId: entry.meta.queue_id,
          sourceGdocId: entry.meta.gdoc_id,
          text: entry.text,
        });
      }
    }
  }
  if (docs.length === 3) return docs;

  return MECHA_DOC_REL_PATHS.map((rel) => {
    const abs = path.join(PROJECT_ROOT, rel);
    return {
      fileName: path.basename(rel),
      canonicalPath: `operator/economatrix/${path.basename(rel, '.md')}`,
      queueId: null,
      sourceGdocId: null,
      text: fs.readFileSync(abs, 'utf8'),
    };
  });
}

/**
 * Extracts all 90 canonical SSOT v6.309 Mecha records, preserving existing IDs
 * and non-overlapping UI metadata where helpful while strictly enforcing SSOT
 * CR, EUFT Credits, Size, Rule-12 SP, Mounts, and unabridged descriptions.
 */
export function extractAllCanonicalMechaFromDocs(docEntries = [], existingMecha = []) {
  const docs = resolveMechaDocInputs(docEntries);
  const existingById = new Map((existingMecha || []).map((m) => [m.id, m]));
  const existingByNorm = new Map(
    (existingMecha || []).map((m) => [normalizeMechaLookupKey(m.name), m])
  );

  const records = [];
  const seenIds = new Set();

  for (const doc of docs) {
    const { rows, profileMap } = parseMarkdownSectionsAndTables(doc.text, doc.fileName);

    for (const row of rows) {
      const normName = normalizeMechaLookupKey(row.name);
      const mappedId = SSOT_MECHA_NAME_TO_LOCAL_ID[normName];
      const existing =
        (mappedId ? existingById.get(mappedId) : null) ||
        existingByNorm.get(normName) ||
        {};
      const id =
        mappedId ||
        existing.id ||
        row.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');

      if (seenIds.has(id)) {
        throw new Error(`Duplicate canonical mecha ID resolved: ${id} (row="${row.name}")`);
      }
      seenIds.add(id);

      const fields = resolveRowFields(row);
      const { size, sizeVariants, sizeSpec } = resolveCanonicalSizes(fields.sizeCell, existing.size);
      const { cr, credits } = extractCrAndCredits(fields.crCell);
      const { classification, domain } = classifyDomainAndCategory(row.section, doc.fileName);

      // Match unabridged profile bullet by SSOT table name or existing local name
      const profileHit =
        profileMap.get(normName) ||
        profileMap.get(normalizeMechaLookupKey(existing.name)) ||
        [...profileMap.entries()].find(([k]) => k.includes(normName) || normName.includes(k))?.[1] ||
        null;

      const CANONICAL_RENAMES = {
        'segway-gyro-pod': 'Self-Balancing Gyro-Pod',
        'cybernetic-life-support-walker': 'Neural-Linked Close-Assault Walker',
      };
      const canonicalName = CANONICAL_RENAMES[id] || existing.name || profileHit?.rawTitle || row.name;
      const description =
        profileHit?.description ||
        cleanMechaProse(fields.featuresCell) ||
        cleanMechaProse(existing.description) ||
        `${canonicalName} (${classification}).`;

      const tl = inferTechLevel(canonicalName, row.section, `${description} ${fields.propulsion} ${fields.chassisClass}`, cr);
      const dr = existing.dr !== undefined ? Number(existing.dr) : (cr >= 40 ? 25 : cr >= 30 ? 15 : cr >= 20 ? 10 : 5);
      const mounts = sizeSpec.internalMounts;
      const garagingMounts = sizeSpec.garagingMounts;
      const sp = sizeSpec.sp;

      const mechanicParts = [];
      if (fields.armament) mechanicParts.push(`Armament: ${fields.armament}`);
      if (fields.featuresCell) mechanicParts.push(fields.featuresCell);
      else if (fields.role) mechanicParts.push(`Role: ${fields.role}`);
      mechanicParts.push(`Size: ${size} (${sizeSpec.scale}, ${sp} SP, ${mounts} Internal Mounts, ${garagingMounts} Garaging Mounts)`);
      mechanicParts.push(`DR: ${dr}`);
      mechanicParts.push(`Propulsion: ${fields.propulsion}`);
      if (fields.crew) mechanicParts.push(`Crew: ${fields.crew}`);
      mechanicParts.push(`Craft CR: ${cr} (${credits.toLocaleString()} Cr)`);
      const mechanic = mechanicParts.join(' | ');

      const displaySubtitle = row.name !== canonicalName ? ` (${row.name})` : '';
      const bodyLines = [
        description,
        '',
        `**Classification:** ${classification}${displaySubtitle}`,
        `**Size & Rule-12 Hull:** ${size} (${sizeSpec.scale}) | **SP:** ${sp} (Pre-Calculated) | **DR:** ${dr} | **Internal Mounts:** ${mounts} | **Hangar Footprint:** ${garagingMounts} Mount${garagingMounts === 1 ? '' : 's'}`,
        `**Propulsion:** ${fields.propulsion} | **Crew:** ${fields.crew} | **Role:** ${fields.role}`,
      ];
      if (fields.armament) {
        bodyLines.push(`**Primary Armament:** ${fields.armament}`);
      }
      if (fields.featuresCell) {
        bodyLines.push(`**Key Features:** ${fields.featuresCell}`);
      }
      bodyLines.push(`**Valuation:** Craft CR ${cr} / Auto-Buy WS ${cr} (${credits.toLocaleString()} Cr)`);
      const body = bodyLines.join('\n\n');

      const record = attachDualKeyAliases(
        {
          ...existing,
          id,
          category: 'mecha',
          name: canonicalName,
          ssot_name: row.name,
          classification,
          domain: existing.domain || domain,
          frame: existing.frame || fields.chassisClass || classification,
          size,
          size_variants: sizeVariants,
          scale_multiplier: sizeSpec.scaleMult,
          sp,
          durability: sp,
          dr,
          mounts,
          internal_mounts: mounts,
          garaging_mounts: garagingMounts,
          propulsion: fields.propulsion,
          crew: fields.crew,
          role: fields.role,
          armament: fields.armament || existing.armament || '',
          tech_level: tl,
          meta_level: Number(existing.meta_level ?? 0),
          recommended_tl: [`TL ${tl}`],
          recommended_ml: [`ML ${Number(existing.meta_level ?? 0)}`],
          craft_cr: cr,
          craft_dc: cr,
          design_cr: cr,
          design_dc: cr,
          cost: credits,
          costs: {
            ...(existing.costs || {}),
            cp: 0,
            bp: 0,
            credits,
            nodes: 0,
            sockets: 0,
            strain: 0,
            focus: 0,
            ap: 0,
          },
          modifiers: Array.isArray(existing.modifiers) ? existing.modifiers : [],
          modifications: Array.isArray(existing.modifications) ? existing.modifications : [],
          description,
          mechanic,
          body,
          ...(doc.queueId ? { queue_id: doc.queueId } : {}),
          ...(doc.sourceGdocId ? { source_gdoc_id: doc.sourceGdocId } : {}),
          canonical_path: doc.canonicalPath,
          visibility: 'public',
        },
        'mecha'
      );

      records.push(record);
    }
  }

  return records;
}
