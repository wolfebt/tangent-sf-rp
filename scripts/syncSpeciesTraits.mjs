import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';
import { enrichItemWithModifiers } from '../src/engines/tangentModifierEngine.js';
import {
  SSOT_TRAIT_LOCAL_ID_ALIASES,
  extractAllCanonicalSpeciesTraitsFromDoc,
  normalizeTraitLookupKey,
  scrubLegacyTraitTerms,
} from './lib/parseSpeciesTraitsV6Doc.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const traitsDir = path.join(projectRoot, 'src', 'data', 'omnicortex', 'traits');
const targetFile = path.join(projectRoot, 'src', 'data', 'speciesTraitsData.js');
const v6TraitsDocPath = path.join(
  projectRoot,
  'docs',
  'game_rules',
  'architect',
  'species',
  '99.Species.TraitsAndDisadvantages.md'
);

function hydrateLocalTraitsFromV6() {
  if (!fs.existsSync(v6TraitsDocPath)) {
    throw new Error(`Missing v6 traits rulebook: ${v6TraitsDocPath}`);
  }
  const text = fs.readFileSync(v6TraitsDocPath, 'utf8');
  const ssotTraits = extractAllCanonicalSpeciesTraitsFromDoc({
    text,
    meta: { queue_id: 'Q-277' },
  });

  const ssotById = new Map();
  const ssotByNorm = new Map();
  for (const t of ssotTraits) {
    const aliasId = SSOT_TRAIT_LOCAL_ID_ALIASES[t.name.toLowerCase()];
    if (aliasId) ssotById.set(aliasId, t);
    ssotByNorm.set(normalizeTraitLookupKey(t.name), t);
  }

  // Ensure missing SSOT catalog trait #6 exists as local .md
  const fixedInnatePath = path.join(traitsDir, 'trait-fixed-heritage-feature-innate.md');
  if (!fs.existsSync(fixedInnatePath)) {
    const ssotFixed = ssotTraits.find((t) => /Fixed Heritage Feature/i.test(t.name));
    if (ssotFixed) {
      const initBody = [
        `# ${ssotFixed.name}`,
        '',
        '**Category**: TRAITS  ',
        `**Tier**: ${ssotFixed.tier}  `,
        '**Type**: Species Trait  ',
        `**CP Cost**: ${ssotFixed.cp}`,
        '',
        '## Description',
        ssotFixed.description,
        '',
        '## Mechanics & Benefit',
        ssotFixed.mechanic,
      ].join('\n');
      const initContent = matter.stringify(initBody + '\n', {
        id: 'trait-fixed-heritage-feature-innate',
        name: ssotFixed.name,
        trait_tier: ssotFixed.tier,
        trait_type: 'Species Trait',
        category: 'traits',
        classification: ssotFixed.classification,
        costs: { cp: ssotFixed.cp, bp: ssotFixed.cp },
        description: ssotFixed.description,
        modifiers: [],
      });
      fs.writeFileSync(fixedInnatePath, initContent, 'utf8');
    }
  }

  const files = fs.readdirSync(traitsDir).filter((f) => f.endsWith('.md')).sort();
  let updated = 0;

  for (const file of files) {
    const fullPath = path.join(traitsDir, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(raw);
    const data = { ...(parsed.data || {}) };
    let body = (parsed.content || '').trim();
    let changed = false;

    const id = data.id || file.replace(/\.md$/, '');
    const traitType = data.trait_type || 'Species Trait';
    const ssotHit =
      traitType === 'Species Trait'
        ? ssotById.get(id) || ssotByNorm.get(normalizeTraitLookupKey(data.name || ''))
        : null;

    if (ssotHit) {
      if (data.ssot_name !== ssotHit.name) {
        data.ssot_name = ssotHit.name;
        changed = true;
      }
      if (data.trait_tier !== ssotHit.tier) {
        data.trait_tier = ssotHit.tier;
        changed = true;
      }
      const curCp = Number(data.costs?.cp ?? data.cp ?? ssotHit.cp);
      if (curCp !== ssotHit.cp) {
        data.costs = { cp: ssotHit.cp, bp: ssotHit.cp };
        changed = true;
      }
      if (!data.classification && ssotHit.classification) {
        data.classification = ssotHit.classification;
        changed = true;
      }
      const oldDesc = String(data.description || '').trim();
      if (!oldDesc || ssotHit.description.length > oldDesc.length || /\b(?:DC\s+\d+|BP|vanta-black)\b/i.test(oldDesc)) {
        data.description = ssotHit.description;
        changed = true;
      }
      const expectedBody = [
        `# ${data.name || ssotHit.name}`,
        '',
        '**Category**: TRAITS  ',
        `**Tier**: ${ssotHit.tier}  `,
        '**Type**: Species Trait  ',
        `**CP Cost**: ${ssotHit.cp}`,
        '',
        '## Description',
        ssotHit.description,
        '',
        '## Mechanics & Benefit',
        ssotHit.mechanic,
      ].join('\n');
      if (ssotHit.mechanic.length >= 25 && body !== expectedBody) {
        body = expectedBody;
        changed = true;
      }
    }

    // Scrub legacy v5 terminology across all trait files
    const scrubbedDesc = scrubLegacyTraitTerms(String(data.description || ''));
    if (scrubbedDesc !== String(data.description || '')) {
      data.description = scrubbedDesc;
      changed = true;
    }
    if (data.mechanic) {
      const sm = scrubLegacyTraitTerms(String(data.mechanic));
      if (sm !== String(data.mechanic)) {
        data.mechanic = sm;
        changed = true;
      }
    }
    if (data.mechanics) {
      const sm = scrubLegacyTraitTerms(String(data.mechanics));
      if (sm !== String(data.mechanics)) {
        data.mechanics = sm;
        changed = true;
      }
    }
    const scrubbedBody = scrubLegacyTraitTerms(body);
    if (scrubbedBody !== body) {
      body = scrubbedBody;
      changed = true;
    }

    if (changed) {
      const out = matter.stringify(`${body}\n`, data);
      fs.writeFileSync(fullPath, out, 'utf8');
      updated++;
    }
  }

  console.log(`[--from-v6] Hydrated/scrubbed ${updated} trait .md file(s) from 99.Species.TraitsAndDisadvantages.md.`);
}

function syncTraits() {
  if (!fs.existsSync(traitsDir)) {
    console.error(`Traits directory not found at: ${traitsDir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(traitsDir).filter(f => f.endsWith('.md')).sort();
  console.log(`Found ${files.length} trait markdown files in ${traitsDir}`);

  const allTraits = [];
  const speciesTraitsBasic = [];
  const speciesTraitsAdvanced = [];
  const speciesTraitsElite = [];
  const occupationalTraits = [];
  const originTraits = [];
  const archetypeTraits = [];
  const factionTraits = [];

  for (const file of files) {
    const fullPath = path.join(traitsDir, file);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || file.replace(/\.md$/, '');
    const name = data.name || data.title || id;
    const rawTraitType = data.trait_type || 'Species Trait';
    const traitType = rawTraitType === 'Signature Trait' ? 'Archetype Trait' : rawTraitType;
    const traitTier = data.trait_tier || 'Basic';
    const classification = data.classification || data.type || 'Physical';
    const cp = typeof data.costs?.cp === 'number' ? data.costs.cp : (typeof data.costs?.bp === 'number' ? data.costs.bp : (typeof data.cp === 'number' ? data.cp : (typeof data.bp === 'number' ? data.bp : 1)));
    const bp = cp;

    let description = '';
    if (body) {
      const descMatch = body.match(/(?:^|\n)## Description[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
      if (descMatch) description = descMatch[1].trim();
    }
    if (!description) {
      description = data.description || '';
    }

    let mechanics = data.mechanic || data.mechanics || '';
    if (body) {
      const mechMatch = body.match(/(?:^|\n)## Mechanics[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
      if (mechMatch && mechMatch[1].trim()) mechanics = mechMatch[1].trim();
    }
    if (!mechanics) {
      mechanics = description;
    }

    let rules = data.rules || data.special_rules || '';
    if (!rules && body) {
      const ruleMatch = body.match(/(?:^|\n)## Special Rules[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
      if (ruleMatch) rules = ruleMatch[1].trim();
    }
    if (!rules) {
      rules = `${traitTier} ${traitType} (${cp} CP).`;
    }

    const rawTraitObj = {
      id,
      name,
      category: 'traits',
      trait_type: traitType,
      trait_tier: traitTier,
      classification,
      type: classification,
      cp,
      bp,
      costs: { cp, bp },
      is_ranked: Boolean(data.is_ranked),
      desc: description,
      description,
      mechanics,
      mechanic: mechanics,
      rules,
      special_rules: rules,
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : [],
      package_traits: Array.isArray(data.package_traits) ? data.package_traits.map(t => ({
        ...t,
        cp: Number(t.cp ?? t.bp ?? 1),
        bp: Number(t.bp ?? t.cp ?? 1)
      })) : [],
      body
    };

    const traitObj = enrichItemWithModifiers(rawTraitObj);
    allTraits.push(traitObj);

    if (traitType === 'Occupational Trait' || traitType === 'Common Occupational Trait') {
      occupationalTraits.push(traitObj);
    } else if (traitType === 'Origin Trait') {
      originTraits.push(traitObj);
    } else if (traitType === 'Archetype Trait') {
      archetypeTraits.push(traitObj);
    } else if (traitType === 'Faction Trait') {
      factionTraits.push(traitObj);
    } else if (traitType === 'Species Trait' && cp > 0) {
      if (traitTier === 'Advanced') speciesTraitsAdvanced.push(traitObj);
      else if (traitTier === 'Elite') speciesTraitsElite.push(traitObj);
      else speciesTraitsBasic.push(traitObj);
    } else if (cp > 0) {
      occupationalTraits.push(traitObj);
    }
  }

  // Sort alphabetically
  allTraits.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Auto-generated by Omnicortex Trait Sync Engine
 * Source of Truth: src/data/omnicortex/traits/*.md
 */

export const SPECIES_TRAITS_BASIC = ${JSON.stringify(speciesTraitsBasic, null, 2)};

export const SPECIES_TRAITS_ADVANCED = ${JSON.stringify(speciesTraitsAdvanced, null, 2)};

export const SPECIES_TRAITS_ELITE = ${JSON.stringify(speciesTraitsElite, null, 2)};

export const OCCUPATIONAL_TRAITS = ${JSON.stringify(occupationalTraits, null, 2)};

export const ORIGIN_TRAITS = ${JSON.stringify(originTraits, null, 2)};

export const ARCHETYPE_TRAITS = ${JSON.stringify(archetypeTraits, null, 2)};

export const FACTION_TRAITS = ${JSON.stringify(factionTraits, null, 2)};

// Species Traits branch dataset (under Species in Cortex)
export const ALL_SPECIES_TRAITS = [
  ...SPECIES_TRAITS_BASIC,
  ...SPECIES_TRAITS_ADVANCED,
  ...SPECIES_TRAITS_ELITE
];

// Consolidated Traits tab dataset (Origins, Careers/Occupations, Archetypes, Factions)
export const ALL_PILLAR_TRAITS = [
  ...ORIGIN_TRAITS,
  ...OCCUPATIONAL_TRAITS,
  ...ARCHETYPE_TRAITS,
  ...FACTION_TRAITS
];

// Complete combined traits lookup for Folio and cross-pillar resolution
export const ALL_CANONICAL_TRAITS = [
  ...ALL_SPECIES_TRAITS,
  ...ALL_PILLAR_TRAITS
];

export const DEFAULT_SPECIES_TRAITS = ALL_SPECIES_TRAITS;

export const getTraitById = (id) => {
  if (!id) return undefined;
  const direct = ALL_CANONICAL_TRAITS.find(t => t.id === id);
  if (direct) return direct;
  if (typeof id === 'string' && id.startsWith('trait-sig-')) {
    const canonicalId = \`trait-\${id.slice('trait-sig-'.length)}\`;
    return ALL_CANONICAL_TRAITS.find(t => t.id === canonicalId);
  }
  return undefined;
};

/**
 * Enriches a trait object with all canonical metadata (category, trait_type, trait_tier,
 * classification, type, CP, BP, costs, description, mechanic, rules, note, modifiers)
 * for Codex Matrix editing, Folio sheet rendering, or Omnicortex DBM inspection.
 */
export const getEnrichedTraitData = (rawInput) => {
  if (!rawInput) return null;
  const trait = typeof rawInput === 'object' ? rawInput : { name: String(rawInput) };
  const isGenId = (s) => /\\d{10,}(?:[-_\\s]+[a-z0-9]{2,10})?/i.test(String(s || ''));
  const normKey = (s) => String(s || '')
    .trim()
    .toLowerCase()
    .replace(/^(?:trait|feature)[-_](?:sig[-_])?/i, '')
    .replace(/[-_]?traits?$/i, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const rawId = !isGenId(trait.id) ? (trait.id || '').toString().trim() : '';
  const cleanId = rawId.replace(/^trait-(?:sig-)?/i, '').toLowerCase();
  const rawName = !isGenId(trait.name || trait.title) ? (trait.name || trait.title || '').toString().trim() : '';
  const normId = normKey(rawId);
  const normName = normKey(rawName);

  const canonical = ALL_CANONICAL_TRAITS.find(t => {
    const tId = (t.id || '').toString().trim().toLowerCase();
    const tCleanId = tId.replace(/^trait-(?:sig-)?/i, '');
    const tName = (t.name || t.title || '').toString().trim().toLowerCase();
    const tNormId = normKey(tId);
    const tNormName = normKey(tName);
    return (rawId && (tId === rawId.toLowerCase() || tName === rawId.toLowerCase())) ||
           (cleanId && tCleanId === cleanId) ||
           (rawName && (tName === rawName.toLowerCase() || tId === rawName.toLowerCase())) ||
           (normId && (tNormId === normId || tNormName === normId)) ||
           (normName && (tNormName === normName || tNormId === normName));
  });

  const isSlugOrGenName = !rawName || /^(?:trait|feature)[-_]/i.test(rawName) || isGenId(rawName);
  const name = (!isSlugOrGenName && (!canonical?.name || normKey(rawName) !== normKey(canonical.name)))
    ? rawName
    : (canonical?.name || canonical?.title || (rawName ? rawName.replace(/^(?:trait|feature)[-_]/i, '').replace(/[-_]/g, ' ').replace(/\\b\\w/g, c => c.toUpperCase()) : 'Trait'));
  const id = (rawId && !isGenId(rawId)) ? rawId : (canonical?.id || trait.id || \`trait-\${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}\`);
  const rawTraitType = trait.trait_type || canonical?.trait_type || trait.sourceDetail || 'Species Trait';
  const trait_type = rawTraitType === 'Signature Trait' ? 'Archetype Trait' : rawTraitType;
  const trait_tier = trait.trait_tier || canonical?.trait_tier || 'Basic';
  const classification = trait.classification || canonical?.classification || trait.type || canonical?.type || 'Physical';
  const cp = trait.cp !== undefined ? Number(trait.cp) : (canonical?.cp !== undefined ? Number(canonical.cp) : 1);
  const bp = trait.bp !== undefined ? Number(trait.bp) : (canonical?.bp !== undefined ? Number(canonical.bp) : cp);
  const rawDesc = (trait.description || trait.desc || '').toString().trim();
  const isCorruptedDesc = !rawDesc || /\\b\\d{10,}\\b/.test(rawDesc) || /is an innate .* granted by this species lineage/i.test(rawDesc);
  const cleanRawDesc = isCorruptedDesc
    ? ''
    : rawDesc.replace(/\\s+#+\\s*$/, '').replace(/\\s*\\*([^*]+)\\*\\s*$/, '').trim();
  const description = cleanRawDesc || canonical?.description || canonical?.desc || '';
  const rawMechCandidate = (trait.mechanic || trait.mechanics || '').toString().trim();
  const isDupMech = !rawMechCandidate ||
    (description && rawMechCandidate.replace(/^\\[|\\]$/g, '').replace(/\\.$/, '').trim().toLowerCase() === description.replace(/^\\[|\\]$/g, '').replace(/\\.$/, '').trim().toLowerCase()) ||
    (canonical?.description && rawMechCandidate.replace(/^\\[|\\]$/g, '').replace(/\\.$/, '').trim().toLowerCase() === String(canonical.description).replace(/^\\[|\\]$/g, '').replace(/\\.$/, '').trim().toLowerCase());
  const mechanic = (!isDupMech ? rawMechCandidate : '') || canonical?.mechanic || canonical?.mechanics || '';
  const note = trait.note || trait.notes || canonical?.note || canonical?.notes || '';
  const rules = trait.rules || trait.special_rules || canonical?.rules || canonical?.special_rules || \`\${trait_tier} \${trait_type} (\${cp} CP).\`;
  const modifiers = Array.isArray(trait.modifiers) && trait.modifiers.length > 0
    ? trait.modifiers
    : (Array.isArray(canonical?.modifiers) ? canonical.modifiers : []);

  return {
    ...(canonical || {}),
    ...trait,
    id,
    name,
    category: 'traits',
    trait_type,
    trait_tier,
    classification,
    type: classification,
    cp,
    bp,
    costs: {
      cp,
      bp,
      ...(canonical?.costs || {}),
      ...(trait.costs || {})
    },
    description,
    desc: description,
    mechanic,
    mechanics: mechanic,
    note,
    notes: note,
    notesList: Array.isArray(trait.notesList) ? trait.notesList : (Array.isArray(canonical?.notesList) ? canonical.notesList : (note ? [note] : [])),
    rules,
    special_rules: rules,
    modifiers,
    modifier_options: trait.modifier_options || canonical?.modifier_options || {
      enabled: false,
      mode: 'single',
      value: 2,
      options: []
    },
    selected_option_id: trait.selected_option_id || canonical?.selected_option_id || '',
    selected_skills: Array.isArray(trait.selected_skills) ? trait.selected_skills : (Array.isArray(canonical?.selected_skills) ? canonical.selected_skills : [])
  };
};
`;

  fs.writeFileSync(targetFile, outputCode, 'utf8');
  console.log(`Successfully synced ${allTraits.length} canonical traits to: ${targetFile}`);
}

if (process.argv.includes('--from-v6')) {
  hydrateLocalTraitsFromV6();
}
syncTraits();
