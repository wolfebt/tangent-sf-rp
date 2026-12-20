import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';
import { DEFAULT_WEAPONRY } from '../src/data/weaponryData.js';
import { DEFAULT_ARMORING } from '../src/data/armoringData.js';
import { DEFAULT_AUGMENTATIONS } from '../src/data/augmentationsData.js';
import { DEFAULT_INVOCATIONS } from '../src/data/invocationsData.js';
import { DEFAULT_GEAR } from '../src/data/gearData.js';
import { DEFAULT_MECHA } from '../src/data/mechaData.js';
import { DEFAULT_ARCHITECTURE } from '../src/data/architectureData.js';
import { DEFAULT_OTHER_PROPERTY } from '../src/data/otherPropertyData.js';
import { DEFAULT_SYNTHESIS } from '../src/data/synthesisData.js';
import {
  INVOCATION_CANONICAL_TO_LEGACY_ALIASES,
  extractAllCanonicalInvocationsFromDocs,
  normalizeInvocationLookupKey,
} from './lib/parseInvocationV6Doc.mjs';
import { extractAllCanonicalMechaFromDocs } from './lib/parseMechaV6Doc.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const omniRoot = path.join(projectRoot, 'src', 'data', 'omnicortex');
const staticDataRoot = path.join(projectRoot, 'src', 'data');

// Canonical EUFT Linear Micro-Modifiers: Base_5 = floor(CR / 5) * 5; Value = round((10 * 4^(Base_5 / 5)) * MicroMod)
const EUFT_MICRO_MODIFIERS = { 0: 1.00, 1: 1.30, 2: 1.75, 3: 2.30, 4: 3.00 };
function tscCredits(cr) {
  const numCr = Number(cr) || 0;
  if (numCr < 0) return 10;
  const intCr = Math.round(numCr);
  const base5 = Math.floor(intCr / 5) * 5;
  const offset = intCr - base5;
  const baseCredits = 10 * Math.pow(4, base5 / 5);
  const mult = EUFT_MICRO_MODIFIERS[offset] ?? Math.pow(4, offset / 5);
  return Math.round(baseCredits * mult);
}

function buildLookupMap(arr) {
  const map = new Map();
  for (const item of (arr || [])) {
    if (item && item.id) {
      map.set(item.id, item);
    }
  }
  return map;
}

// 1. Weaponry Sync & Cost Backfill
function syncWeaponry() {
  const dir = path.join(omniRoot, 'weaponry');
  const existingMap = buildLookupMap(DEFAULT_WEAPONRY);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const tl = data.tech_level !== undefined
      ? parseInt(data.tech_level, 10)
      : (data.tl !== undefined ? parseInt(data.tl, 10) : (existing.tech_level ?? 2));
    const craftDc = data.craft_cr !== undefined
      ? parseInt(data.craft_cr, 10)
      : (data.craft_dc !== undefined
        ? parseInt(data.craft_dc, 10)
        : (data.cr !== undefined
          ? parseInt(data.cr, 10)
          : (data.dc !== undefined ? parseInt(data.dc, 10) : (existing.craft_dc ?? (5 + tl * 5)))));
    const designCr = data.design_cr ?? data.design_dc ?? existing.design_dc ?? craftDc;
    const credits = (data.costs?.credits > 0 ? data.costs.credits : null) ||
      (data.cost > 0 ? data.cost : null) ||
      (existing.cost > 0 ? existing.cost : null) ||
      tscCredits(craftDc);
    const bp = data.costs?.cp ?? data.costs?.bp ?? existing.costs?.cp ?? 0;

    const itemObj = {
      ...existing,
      ...data,
      id,
      name,
      category: 'weaponry',
      weapon_type: data.weapon_type || data.classification || existing.weapon_type || 'Ranged',
      damage: data.damage || data.damage_dice || existing.damage || '2d6',
      damage_type: data.damage_type || existing.damage_type || 'Kinetic',
      range: data.range || existing.range || '50ft',
      rate_of_fire: data.rate_of_fire || data.rof || existing.rate_of_fire || 'Single',
      ammo: data.ammo || data.ammunition || existing.ammo || '-',
      ammunition: data.ammunition || data.ammo || existing.ammunition || '-',
      tech_level: tl,
      meta_level: data.meta_level ?? existing.meta_level ?? 0,
      recommended_tl: Array.isArray(data.recommended_tl) && data.recommended_tl.length > 0 ? data.recommended_tl : [`TL ${tl}`],
      recommended_ml: Array.isArray(data.recommended_ml) && data.recommended_ml.length > 0 ? data.recommended_ml : [`ML ${data.meta_level ?? existing.meta_level ?? 0}`],
      craft_cr: craftDc,
      craft_dc: craftDc,
      design_cr: designCr,
      design_dc: designCr,
      cost: credits,
      costs: {
        ...(existing.costs || {}),
        ...(data.costs || {}),
        cp: data.costs?.cp ?? bp,
        bp,
        credits,
        nodes: data.costs?.nodes ?? existing.costs?.nodes ?? 0,
        sockets: data.costs?.sockets ?? existing.costs?.sockets ?? 0,
        strain: 0,
        focus: 0,
        ap: data.costs?.ap ?? existing.costs?.ap ?? 1
      },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || []),
      modifications: Array.isArray(data.modifications) ? data.modifications : (existing.modifications || []),
      description: data.description || existing.description || '',
      body
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Weaponry Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/weaponry/
 * Total Weapons: ${items.length}
 */

export const DEFAULT_WEAPONRY = ${JSON.stringify(items, null, 2)};
export const getWeaponById = (id) => DEFAULT_WEAPONRY.find(w => w.id === id);
`;

  fs.writeFileSync(path.join(staticDataRoot, 'weaponryData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} weaponry items to weaponryData.js`);
}

// 2. Armoring Sync
function syncArmoring() {
  const dir = path.join(omniRoot, 'armoring');
  const existingMap = buildLookupMap(DEFAULT_ARMORING);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const tl = data.tech_level !== undefined
      ? parseInt(data.tech_level, 10)
      : (data.tl !== undefined ? parseInt(data.tl, 10) : (existing.tech_level ?? 2));
    const craftDc = data.craft_cr !== undefined
      ? parseInt(data.craft_cr, 10)
      : (data.craft_dc !== undefined
        ? parseInt(data.craft_dc, 10)
        : (data.design_cr !== undefined
          ? parseInt(data.design_cr, 10)
          : (data.design_dc !== undefined ? parseInt(data.design_dc, 10) : (existing.craft_dc ?? (5 + tl * 5)))));
    const designCr = data.design_cr ?? data.design_dc ?? existing.design_dc ?? craftDc;
    const credits = (data.costs?.credits > 0 ? data.costs.credits : null) ||
      (data.cost > 0 ? data.cost : null) ||
      (existing.cost > 0 ? existing.cost : null) ||
      tscCredits(craftDc);
    const bp = data.costs?.cp ?? data.costs?.bp ?? existing.costs?.cp ?? 0;

    const itemObj = {
      ...existing,
      ...data,
      id,
      name,
      collection: 'armoring',
      category: data.category || existing.category || 'Mediumweight',
      armor_class: data.armor_class || data.category || existing.armor_class || 'Mediumweight',
      armor_type: data.armor_type || data.category || existing.armor_type || 'Body Armor',
      dr: data.dr ?? data.damage_reduction ?? existing.dr ?? 5,
      sp: data.sp ?? data.durability ?? existing.sp ?? 15,
      durability: data.durability ?? data.sp ?? existing.durability ?? 15,
      tech_level: tl,
      meta_level: data.meta_level ?? existing.meta_level ?? 0,
      recommended_tl: Array.isArray(data.recommended_tl) && data.recommended_tl.length > 0 ? data.recommended_tl : [`TL ${tl}`],
      recommended_ml: Array.isArray(data.recommended_ml) && data.recommended_ml.length > 0 ? data.recommended_ml : [`ML ${data.meta_level ?? existing.meta_level ?? 0}`],
      craft_cr: craftDc,
      craft_dc: craftDc,
      design_cr: designCr,
      design_dc: designCr,
      cost: credits,
      costs: {
        ...(existing.costs || {}),
        ...(data.costs || {}),
        cp: data.costs?.cp ?? bp,
        bp,
        credits,
        nodes: data.costs?.nodes ?? existing.costs?.nodes ?? 0,
        sockets: data.costs?.sockets ?? existing.costs?.sockets ?? 0,
        strain: 0,
        focus: 0,
        ap: 0
      },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || []),
      modifications: Array.isArray(data.modifications) ? data.modifications : (existing.modifications || []),
      description: data.description || existing.description || '',
      body
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Armoring Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/armoring/
 * Total Armor Items: ${items.length}
 */

export const DEFAULT_ARMORING = ${JSON.stringify(items, null, 2)};
export const getArmorById = (id) => DEFAULT_ARMORING.find(a => a.id === id);
`;

  fs.writeFileSync(path.join(staticDataRoot, 'armoringData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} armor items to armoringData.js`);
}

// 3. Augmentations Sync
function syncAugmentations() {
  const dir = path.join(omniRoot, 'augmentations');
  const existingMap = buildLookupMap(DEFAULT_AUGMENTATIONS);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const stage = data.stage || existing.stage || 'Standard';

    // Extract explicit **Nodes:** N from body if not defined in frontmatter
    let parsedBodyNodes = undefined;
    const nodesMatch = body.match(/\*\*Nodes:\*\*\s*(\d+)/i);
    if (nodesMatch) {
      parsedBodyNodes = parseInt(nodesMatch[1], 10);
    }
    const resolvedNodes = data.nodes !== undefined
      ? data.nodes
      : (data.costs?.nodes !== undefined
        ? data.costs.nodes
        : (parsedBodyNodes !== undefined ? parsedBodyNodes : (existing.nodes ?? (stage === 'Negligible' ? 0 : 1))));

    const baseCosts = data.costs || existing.costs || { bp: stage === 'Negligible' ? 0 : 1, credits: 640, nodes: resolvedNodes, sockets: 0, strain: 0, focus: 0, ap: 0 };

    const itemObj = {
      ...existing,
      ...data,
      id,
      name,
      category: 'augmentations',
      augmentation_type: data.augmentation_type || data.type || existing.augmentation_type || 'Cybernetic',
      stage,
      nodes: resolvedNodes,
      body_location: data.body_location || data.location || existing.body_location || 'loc-systemic',
      tech_level: data.tech_level ?? existing.tech_level ?? 3,
      meta_level: data.meta_level ?? existing.meta_level ?? 0,
      recommended_tl: Array.isArray(data.recommended_tl) && data.recommended_tl.length > 0 ? data.recommended_tl : [`TL ${data.tech_level ?? existing.tech_level ?? 3}`],
      recommended_ml: Array.isArray(data.recommended_ml) && data.recommended_ml.length > 0 ? data.recommended_ml : [`ML ${data.meta_level ?? existing.meta_level ?? 0}`],
      costs: {
        ...baseCosts,
        nodes: baseCosts.nodes !== undefined ? baseCosts.nodes : resolvedNodes
      },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || []),
      modifications: Array.isArray(data.modifications) ? data.modifications : (existing.modifications || []),
      description: data.description || existing.description || '',
      body
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Augmentations Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/augmentations/
 * Total Augmentations: ${items.length}
 */

export const DEFAULT_AUGMENTATIONS = ${JSON.stringify(items, null, 2)};
export const getAugmentationById = (id) => DEFAULT_AUGMENTATIONS.find(a => a.id === id);
export const getEnrichedAugmentationData = (item) => {
  if (!item) return null;
  const key = (item.id || item.name || '').toString().toLowerCase().trim();
  const match = DEFAULT_AUGMENTATIONS.find(
    a => a.id.toLowerCase() === key || (a.name && a.name.toLowerCase() === key)
  );
  return match ? { ...match, ...item } : item;
};
`;

  fs.writeFileSync(path.join(staticDataRoot, 'augmentationsData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} augmentations to augmentationsData.js`);
}

const V6_TO_LOCAL_INVOCATION_ID_OVERRIDES = {
  'entropy::dispel meta (dispel magic)': 'invocation-dispel-magic',
  'entropy::protection': 'invocation-protection-entropy',
  'matter::molecular seal (arcane lock)': 'invocation-arcane-lock',
  'matter::protection': 'invocation-protection-matter',
  'mental::stun (mind blast)': 'invocation-stun',
};

function hydrateLocalInvocationsFromV6() {
  const dir = path.join(omniRoot, 'invocations');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const existingEntries = files.map((file) => {
    const fullPath = path.join(dir, file);
    const parsed = matter(fs.readFileSync(fullPath, 'utf8'));
    const data = parsed.data || {};
    return {
      file,
      fullPath,
      data,
      body: (parsed.content || '').trim(),
      record: {
        ...data,
        id: data.id || file.replace(/\.md$/, ''),
        name: data.name || data.title || data.id || file.replace(/\.md$/, ''),
        discipline: data.discipline || 'Metaphysics',
      },
    };
  });

  const byId = new Map(existingEntries.map((e) => [String(e.record.id).toLowerCase(), e]));
  const byDiscAndNorm = new Map();
  const byNorm = new Map();
  for (const e of existingEntries) {
    const k = normalizeInvocationLookupKey(e.record.name);
    const d = String(e.record.discipline || '').trim().toLowerCase();
    if (d && k) byDiscAndNorm.set(`${d}::${k}`, e);
    if (k && !byNorm.has(k)) byNorm.set(k, e);
  }

  const canonical = extractAllCanonicalInvocationsFromDocs(
    null,
    existingEntries.map((e) => e.record)
  );

  let updated = 0;
  let created = 0;
  let compositesHydrated = 0;

  for (const inv of canonical) {
    const discLower = String(inv.discipline || '').trim().toLowerCase();
    const nameLower = String(inv.name || '').trim().toLowerCase();
    const exactOverrideKey = `${discLower}::${nameLower}`;
    const overrideId = V6_TO_LOCAL_INVOCATION_ID_OVERRIDES[exactOverrideKey];
    const discNormKey = `${discLower}::${normalizeInvocationLookupKey(inv.name)}`;
    let target = overrideId
      ? byId.get(overrideId)
      : (byDiscAndNorm.get(discNormKey) || null);

    if (!target) {
      const aliasList = INVOCATION_CANONICAL_TO_LEGACY_ALIASES[discNormKey] || [];
      for (const a of aliasList) {
        if (byId.has(a)) {
          target = byId.get(a);
          break;
        }
        const ak = `${discLower}::${normalizeInvocationLookupKey(a)}`;
        if (byDiscAndNorm.has(ak)) {
          target = byDiscAndNorm.get(ak);
          break;
        }
      }
    }

    let isNew = false;
    if (!target) {
      const slug = `invocation-${inv.name.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`;
      target = {
        file: `${slug}.md`,
        fullPath: path.join(dir, `${slug}.md`),
        data: { id: slug },
        record: { id: slug },
      };
      isNew = true;
    }

    const legacyName = target.record.name;
    const aliases = new Set([...(Array.isArray(target.data?.aliases) ? target.data.aliases : [])]);
    if (legacyName && legacyName.toLowerCase() !== inv.name.toLowerCase()) aliases.add(legacyName);
    if (legacyName && legacyName.toUpperCase() === legacyName && legacyName.toLowerCase() === inv.name.toLowerCase()) {
      aliases.add(legacyName);
    }

    const isAllCaps = (s) => typeof s === 'string' && s.length > 1 && s === s.toUpperCase() && /[A-Z]/.test(s);
    const preferredName = (isAllCaps(inv.name) && legacyName && !isAllCaps(legacyName) && legacyName.toLowerCase() === inv.name.toLowerCase())
      ? legacyName
      : inv.name;
    const finalBody = preferredName !== inv.name
      ? inv.body.replace(/^#\s+[^\n]+/, `# ${preferredName}`)
      : inv.body;

    const frontmatter = {
      id: target.record.id,
      v6_id: inv.id,
      name: preferredName,
      ...(aliases.size > 0 ? { aliases: [...aliases] } : {}),
      category: 'invocations',
      invocation_type: inv.invocation_type,
      discipline: inv.discipline,
      focus: inv.focus,
      metafocus: inv.focus,
      meta_skill: inv.meta_skill,
      discipline_ids: [...inv.discipline_ids],
      requisite_disciplines: [...inv.requisite_disciplines],
      classification: inv.classification,
      role: inv.role,
      tags: [...inv.tags],
      level: inv.level,
      cr: inv.cr,
      base_difficulty_text: inv.base_difficulty_text,
      manifestation_dc: inv.manifestation_dc,
      baseDC: inv.baseDC,
      design_dc: inv.design_dc,
      essence_cost: inv.essence_cost,
      focus_cost: inv.focus_cost,
      karma_cost: 0,
      overchannel_burn_per_essence: 2,
      casting_time: inv.casting_time,
      cast_time: inv.cast_time,
      range: inv.range,
      range_text: inv.range_text,
      area: inv.area,
      area_text: inv.area_text,
      duration: inv.duration,
      saving_throw: inv.saving_throw,
      resistance: inv.resistance,
      costs: inv.costs,
      modifiers: Array.isArray(target.data?.modifiers) ? [...target.data.modifiers] : [],
      recommended_species: [...inv.recommended_species],
      recommended_factions: [...inv.recommended_factions],
      recommended_origins: [...inv.recommended_origins],
      recommended_occupations: [...inv.recommended_occupations],
      keywords: inv.keywords,
      negative_keywords: inv.negative_keywords,
      description: inv.description,
      mechanic: inv.mechanic,
      ...(inv.scaling ? { scaling: inv.scaling } : {}),
      source_doc: inv.source_doc,
      schema_version: 'v6.310',
    };

    fs.writeFileSync(target.fullPath, matter.stringify(`${finalBody}\n`, frontmatter), 'utf8');
    if (isNew) created++;
    else updated++;
  }

  for (const e of existingEntries) {
    if (!e.file.includes('composite')) continue;
    const discIds = Array.isArray(e.data?.discipline_ids) ? [...e.data.discipline_ids] : (Array.isArray(e.data?.requisite_disciplines) ? [...e.data.requisite_disciplines] : []);
    const reqDiscs = Array.isArray(e.data?.requisite_disciplines) ? [...e.data.requisite_disciplines] : [...discIds];
    const cr = Number(e.data?.cr ?? e.data?.manifestation_dc ?? 20);
    const essCost = Math.max(0, Math.ceil((cr - 10) / 5));
    const mechMatch = e.body.match(/## Mechanics[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
    const mechanic = (e.data?.mechanic || mechMatch?.[1] || e.data?.description || '').trim();
    const fm = {
      ...e.data,
      discipline_ids: discIds,
      requisite_disciplines: reqDiscs,
      focus: e.data?.focus || 'Composite',
      metafocus: e.data?.metafocus || 'Composite',
      meta_skill: e.data?.meta_skill || `${e.record.discipline} (Composite)`,
      cr,
      manifestation_dc: cr,
      baseDC: cr,
      design_dc: cr,
      essence_cost: essCost,
      focus_cost: essCost,
      karma_cost: 0,
      overchannel_burn_per_essence: 2,
      casting_time: e.data?.casting_time || 'Full-Round Commitment (Dual-Discipline Convergence)',
      cast_time: e.data?.cast_time || 'Full-Round Commitment (Dual-Discipline Convergence)',
      duration: e.data?.duration || 'Instantaneous',
      mechanic,
      costs: {
        cp: 1,
        bp: e.data?.costs?.bp ?? 4,
        credits: 0,
        nodes: 0,
        sockets: 0,
        strain: Math.max(1, Number(e.data?.costs?.strain ?? essCost)),
        focus: essCost,
        ap: e.data?.costs?.ap ?? 2,
      },
      schema_version: 'v6.310',
    };
    fs.writeFileSync(e.fullPath, matter.stringify(`${e.body}\n`, fm), 'utf8');
    compositesHydrated++;
  }

  console.log(`Hydrated ${updated} canonical, ${compositesHydrated} composite, and created ${created} new invocation markdown files from SSOT v6.310.`);
}

// 4. Invocations Sync & Cost Backfill
function syncInvocations() {
  const dir = path.join(omniRoot, 'invocations');
  if (process.argv.includes('--from-v6')) {
    hydrateLocalInvocationsFromV6();
  }
  const existingMap = buildLookupMap(DEFAULT_INVOCATIONS);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const level = parseInt(data.level || data.tier || existing.level || 1, 10) || 1;
    const cr = Number(data.cr ?? data.manifestation_dc ?? data.design_dc ?? 15);
    const essenceCost = data.essence_cost !== undefined ? Number(data.essence_cost) : Math.max(0, Math.ceil((cr - 10) / 5));
    const strain = data.costs?.strain || existing.costs?.strain || Math.max(1, essenceCost || (level * 2));
    const focusCost = data.focus_cost !== undefined ? Number(data.focus_cost) : essenceCost;
    const bp = data.costs?.bp || existing.costs?.bp || (level * 2);

    let mechanic = data.mechanic || data.mechanics || '';
    if (!mechanic && body) {
      const mechMatch = body.match(/(?:^|\n)## (?:Effect Description|Mechanics)[^\n]*\n([\s\S]*)/i);
      if (mechMatch) mechanic = mechMatch[1].trim();
    }
    if (!mechanic) mechanic = data.description || existing.description || '';

    const itemObj = {
      ...existing,
      ...data,
      id,
      ...(data.v6_id ? { v6_id: data.v6_id } : {}),
      ...(Array.isArray(data.aliases) ? { aliases: data.aliases } : {}),
      name,
      category: 'invocations',
      discipline: data.discipline || existing.discipline || 'Metaphysics',
      focus: data.focus || data.metafocus || 'General',
      metafocus: data.metafocus || data.focus || 'General',
      meta_skill: data.meta_skill || `${data.discipline || existing.discipline || 'Metaphysics'}: ${data.focus || 'General'}`,
      discipline_ids: Array.isArray(data.discipline_ids) ? data.discipline_ids : (Array.isArray(existing.discipline_ids) ? existing.discipline_ids : []),
      requisite_disciplines: Array.isArray(data.requisite_disciplines)
        ? data.requisite_disciplines
        : (Array.isArray(data.discipline_ids) ? data.discipline_ids : []),
      level,
      cr,
      manifestation_dc: cr,
      baseDC: cr,
      design_dc: cr,
      essence_cost: essenceCost,
      focus_cost: focusCost,
      karma_cost: data.karma_cost ?? 0,
      overchannel_burn_per_essence: data.overchannel_burn_per_essence ?? 2,
      casting_time: data.casting_time || data.cast_time || '1st/2nd+ Action on the LAW-45 Successive Action Track',
      cast_time: data.cast_time || data.casting_time || '1st/2nd+ Action on the LAW-45 Successive Action Track',
      range: data.range || existing.range || 'range-close',
      ...(data.range_text ? { range_text: data.range_text } : {}),
      duration: data.duration || existing.duration || 'Instantaneous',
      area: data.area || existing.area || 'area-single-target',
      ...(data.area_text ? { area_text: data.area_text } : {}),
      saving_throw: data.saving_throw || data.resistance || 'None',
      costs: {
        ...(existing.costs || {}),
        ...(data.costs || {}),
        cp: data.costs?.cp ?? 1,
        bp,
        credits: 0,
        nodes: 0,
        sockets: 0,
        strain,
        focus: focusCost,
        ap: data.costs?.ap ?? existing.costs?.ap ?? 2
      },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || []),
      recommended_species: Array.isArray(data.recommended_species) ? data.recommended_species : (existing.recommended_species || []),
      recommended_factions: Array.isArray(data.recommended_factions) ? data.recommended_factions : (existing.recommended_factions || []),
      recommended_origins: Array.isArray(data.recommended_origins) ? data.recommended_origins : (existing.recommended_origins || []),
      recommended_occupations: Array.isArray(data.recommended_occupations) ? data.recommended_occupations : (existing.recommended_occupations || []),
      keywords: typeof data.keywords === 'string'
        ? data.keywords.trim()
        : (Array.isArray(data.keywords) ? data.keywords.join(', ') : (existing.keywords || '')),
      negative_keywords: typeof data.negative_keywords === 'string'
        ? data.negative_keywords.trim()
        : (Array.isArray(data.negative_keywords) ? data.negative_keywords.join(', ') : (existing.negative_keywords || '')),
      description: data.description || existing.description || '',
      mechanic,
      mechanics: mechanic,
      ...(data.scaling ? { scaling: data.scaling } : {}),
      body,
      full_text: body,
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Invocations Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/invocations/
 * Total Invocations: ${items.length}
 */

export const DEFAULT_INVOCATIONS = ${JSON.stringify(items, null, 2)};
export const getInvocationById = (id) => DEFAULT_INVOCATIONS.find(i => i.id === id);

/**
 * Enriches an invocation object with all canonical metadata (category, discipline,
 * level, range, duration, area, manifestation_dc, focus_cost, description, mechanic,
 * costs, keywords, negative_keywords, recommendations, modifiers)
 * for Codex Matrix editing, Folio sheet rendering, or Omnicortex DBM inspection.
 */
export const getEnrichedInvocationData = (invocationInput) => {
  if (!invocationInput) return null;
  const invocation = typeof invocationInput === 'object' ? invocationInput : { name: String(invocationInput) };
  const rawId = (invocation.id || '').toString().trim();
  const cleanId = rawId.replace(/^(invocation|inv)-/i, '').toLowerCase();
  const rawName = (invocation.name || invocation.title || '').toString().trim().toLowerCase();

  const rawDisc = (invocation.discipline || '').toString().trim().toLowerCase();
  const canonical = DEFAULT_INVOCATIONS.find(i => {
    const iId = (i.id || '').toString().trim().toLowerCase();
    const iV6Id = (i.v6_id || '').toString().trim().toLowerCase();
    const iCleanId = iId.replace(/^(invocation|inv)-/i, '');
    const iName = (i.name || i.title || '').toString().trim().toLowerCase();
    const iDisc = (i.discipline || '').toString().trim().toLowerCase();
    const discMatches = !rawDisc || !iDisc || iDisc === rawDisc || iDisc.includes(rawDisc);
    return (rawId && (iId === rawId.toLowerCase() || iV6Id === rawId.toLowerCase())) ||
           (cleanId && iCleanId === cleanId) ||
           (rawName && discMatches && (iName === rawName || (Array.isArray(i.aliases) && i.aliases.some(a => String(a).toLowerCase() === rawName)))) ||
           (rawName && !rawDisc && (iName === rawName || (Array.isArray(i.aliases) && i.aliases.some(a => String(a).toLowerCase() === rawName))));
  });

  const name = invocation.name || invocation.title || canonical?.name || canonical?.title || 'Invocation';
  const id = invocation.id || canonical?.id || \`invocation-\${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}\`;
  const discipline = invocation.discipline || canonical?.discipline || 'Entropy';
  const category = 'invocations';
  const level = invocation.level !== undefined ? Number(invocation.level) : (canonical?.level !== undefined ? Number(canonical.level) : (invocation.rank ? Number(invocation.rank) : 1));
  const range = invocation.range || canonical?.range || 'Medium';
  const duration = invocation.duration || canonical?.duration || 'Instantaneous';
  const area = invocation.area || canonical?.area || 'Single Target';
  const description = invocation.description || canonical?.description || invocation.desc || canonical?.desc || '';
  const mechanic = invocation.mechanic || invocation.mechanics || canonical?.mechanic || canonical?.mechanics || canonical?.body || '';
  const note = invocation.note || invocation.notes || canonical?.note || canonical?.notes || '';
  const keywords = invocation.keywords || canonical?.keywords || '';
  const negative_keywords = invocation.negative_keywords || canonical?.negative_keywords || '';
  const manifestation_dc = invocation.manifestation_dc || invocation.baseDC || canonical?.manifestation_dc || canonical?.baseDC || 15;
  const focus_cost = invocation.focus_cost || canonical?.focus_cost || 2;
  const isSpecialAbility = Boolean(invocation.isSpecialAbility || canonical?.isSpecialAbility);
  const foundationAttribute = invocation.foundationAttribute || canonical?.foundationAttribute || 'attr-intellect';
  const rank = invocation.rank !== undefined ? Number(invocation.rank) : level;
  const cp = invocation.cp !== undefined ? Number(invocation.cp) : 1;

  return {
    ...(canonical || {}),
    ...invocation,
    id,
    name,
    category,
    discipline,
    level,
    range,
    duration,
    area,
    description,
    desc: description,
    mechanic,
    mechanics: mechanic,
    note,
    notes: note,
    keywords,
    negative_keywords,
    manifestation_dc,
    baseDC: manifestation_dc,
    focus_cost,
    isSpecialAbility,
    foundationAttribute,
    rank,
    cp,
    costs: {
      bp: 2,
      cp: 1,
      credits: 0,
      nodes: 0,
      sockets: 0,
      strain: 2,
      focus: focus_cost,
      ap: 2,
      ...(canonical?.costs || {}),
      ...(invocation.costs || {})
    },
    recommended_species: Array.isArray(invocation.recommended_species) ? invocation.recommended_species : (canonical?.recommended_species || []),
    recommended_factions: Array.isArray(invocation.recommended_factions) ? invocation.recommended_factions : (canonical?.recommended_factions || []),
    recommended_origins: Array.isArray(invocation.recommended_origins) ? invocation.recommended_origins : (canonical?.recommended_origins || []),
    recommended_occupations: Array.isArray(invocation.recommended_occupations) ? invocation.recommended_occupations : (canonical?.recommended_occupations || []),
    modifiers: Array.isArray(invocation.modifiers) ? invocation.modifiers : (canonical?.modifiers || [])
  };
};
`;

  fs.writeFileSync(path.join(staticDataRoot, 'invocationsData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} invocations to invocationsData.js`);
}

// 5. Gear Sync
function syncGear() {
  const dir = path.join(omniRoot, 'gear');
  if (!fs.existsSync(dir)) return;
  const existingMap = buildLookupMap(DEFAULT_GEAR);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const tl = data.tech_level !== undefined
      ? parseInt(data.tech_level, 10)
      : (data.tl !== undefined ? parseInt(data.tl, 10) : (existing.tech_level ?? 2));
    const craftDc = data.craft_dc !== undefined
      ? parseInt(data.craft_dc, 10)
      : (data.design_dc !== undefined ? parseInt(data.design_dc, 10) : (existing.craft_dc ?? (5 + tl * 5)));
    const credits = (data.costs?.credits > 0 ? data.costs.credits : null) ||
      (data.cost > 0 ? data.cost : null) ||
      (existing.cost > 0 ? existing.cost : null) ||
      tscCredits(craftDc);

    const itemObj = {
      ...existing,
      ...data,
      id,
      category: 'gear',
      name,
      cost: credits,
      craft_dc: craftDc,
      design_dc: data.design_dc ?? existing.design_dc ?? craftDc,
      base_dc: data.base_dc ?? existing.base_dc ?? craftDc,
      tech_level: tl,
      meta_level: data.meta_level ?? existing.meta_level ?? 0,
      recommended_tl: Array.isArray(data.recommended_tl) && data.recommended_tl.length > 0 ? data.recommended_tl : [`TL ${tl}`],
      recommended_ml: Array.isArray(data.recommended_ml) && data.recommended_ml.length > 0 ? data.recommended_ml : [`ML ${data.meta_level ?? existing.meta_level ?? 0}`],
      costs: {
        ...(existing.costs || {}),
        ...(data.costs || {}),
        cp: data.costs?.cp ?? existing.costs?.cp ?? 0,
        bp: data.costs?.bp ?? existing.costs?.bp ?? 0,
        credits
      },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || []),
      modifications: Array.isArray(data.modifications) ? data.modifications : (existing.modifications || []),
      description: data.description || existing.description || '',
      mechanic: data.mechanic || existing.mechanic || '',
      body
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Gear Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/gear/
 * Total Gear Items: ${items.length}
 */

export const DEFAULT_GEAR = ${JSON.stringify(items, null, 2)};
export const getGearById = (id) => DEFAULT_GEAR.find(g => g.id === id);
`;

  fs.writeFileSync(path.join(staticDataRoot, 'gearData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} gear items to gearData.js`);
}

// 6. Mecha Sync
function hydrateLocalMechaFromV6() {
  const dir = path.join(omniRoot, 'mecha');
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const existingEntries = files.map((file) => {
    const fullPath = path.join(dir, file);
    const parsed = matter(fs.readFileSync(fullPath, 'utf8'));
    const data = parsed.data || {};
    return {
      file,
      fullPath,
      data,
      record: {
        ...data,
        id: data.id || file.replace(/\.md$/, ''),
        name: data.name || data.title || data.id || file.replace(/\.md$/, ''),
      },
    };
  });

  const byId = new Map(existingEntries.map((e) => [e.record.id, e]));
  const canonical = extractAllCanonicalMechaFromDocs(
    null,
    existingEntries.map((e) => e.record)
  );

  let updated = 0;
  let created = 0;
  for (const m of canonical) {
    const target = byId.get(m.id) || {
      file: `${m.id}.md`,
      fullPath: path.join(dir, `${m.id}.md`),
      data: { id: m.id },
      record: { id: m.id },
    };
    const isNew = !byId.has(m.id);

    const legacyName = target.record.name;
    const aliases = new Set([...(Array.isArray(target.data?.aliases) ? target.data.aliases : [])]);
    if (legacyName && legacyName.toLowerCase() !== m.name.toLowerCase()) aliases.add(legacyName);
    if (m.ssot_name && m.ssot_name.toLowerCase() !== m.name.toLowerCase()) aliases.add(m.ssot_name);

    const frontmatter = {
      id: m.id,
      category: 'mecha',
      name: m.name,
      ssot_name: m.ssot_name,
      ...(aliases.size > 0 ? { aliases: [...aliases] } : {}),
      classification: m.classification,
      domain: m.domain,
      frame: m.frame,
      size: m.size,
      size_variants: m.size_variants,
      scale_multiplier: m.scale_multiplier,
      sp: m.sp,
      durability: m.durability,
      dr: m.dr,
      mounts: m.mounts,
      internal_mounts: m.internal_mounts,
      garaging_mounts: m.garaging_mounts,
      propulsion: m.propulsion,
      crew: m.crew,
      role: m.role,
      ...(m.armament ? { armament: m.armament } : {}),
      tech_level: m.tech_level,
      meta_level: m.meta_level,
      craft_cr: m.craft_cr,
      craft_dc: m.craft_dc,
      design_cr: m.design_cr,
      design_dc: m.design_dc,
      cost: m.cost,
      costs: m.costs,
      modifiers: m.modifiers || [],
      modifications: m.modifications || [],
      critical_details: target.data.critical_details || {
        score: '',
        effect: [],
        success_effect: [],
        failure_effect: [],
      },
      sockets: target.data.sockets || {
        max: 0,
        used: 0,
        tier: 'Socket',
        allocated: [],
      },
      keywords: target.data.keywords || '',
      negative_keywords: target.data.negative_keywords || 'infantry-only, unmounted',
      description: m.description,
      mechanic: m.mechanic,
      ...(m.canonical_path ? { canonical_path: m.canonical_path } : {}),
    };

    const nextMd = matter.stringify(`${m.body}\n`, frontmatter);
    fs.writeFileSync(target.fullPath, nextMd, 'utf8');
    if (isNew) created++;
    else updated++;
  }

  console.log(`Hydrated ${canonical.length} canonical mecha markdown files from SSOT v6.310 (updated=${updated}, created=${created})`);
}

function syncMecha() {
  const dir = path.join(omniRoot, 'mecha');
  if (!fs.existsSync(dir)) return;
  const existingMap = buildLookupMap(DEFAULT_MECHA);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const tl = data.tech_level !== undefined
      ? parseInt(data.tech_level, 10)
      : (data.tl !== undefined ? parseInt(data.tl, 10) : (existing.tech_level ?? 3));
    const craftDc = data.craft_cr !== undefined
      ? parseInt(data.craft_cr, 10)
      : (data.craft_dc !== undefined
        ? parseInt(data.craft_dc, 10)
        : (data.design_cr !== undefined
          ? parseInt(data.design_cr, 10)
          : (data.design_dc !== undefined ? parseInt(data.design_dc, 10) : (existing.craft_dc ?? 20))));
    const credits = (data.costs?.credits > 0 ? data.costs.credits : null) ||
      (data.cost > 0 ? data.cost : null) ||
      (existing.cost > 0 ? existing.cost : null) ||
      tscCredits(craftDc);

    const itemObj = {
      ...existing,
      ...data,
      id,
      category: 'mecha',
      name,
      cost: credits,
      craft_cr: craftDc,
      craft_dc: craftDc,
      design_cr: data.design_cr ?? data.design_dc ?? craftDc,
      design_dc: data.design_dc ?? data.design_cr ?? craftDc,
      tech_level: tl,
      meta_level: data.meta_level ?? existing.meta_level ?? 0,
      recommended_tl: Array.isArray(data.recommended_tl) && data.recommended_tl.length > 0 ? data.recommended_tl : [`TL ${tl}`],
      recommended_ml: Array.isArray(data.recommended_ml) && data.recommended_ml.length > 0 ? data.recommended_ml : [`ML ${data.meta_level ?? existing.meta_level ?? 0}`],
      sp: data.sp ?? existing.sp ?? 60,
      dr: data.dr ?? existing.dr ?? 10,
      durability: data.durability ?? data.sp ?? existing.durability ?? 60,
      costs: {
        ...(existing.costs || {}),
        ...(data.costs || {}),
        cp: data.costs?.cp ?? existing.costs?.cp ?? 0,
        bp: data.costs?.bp ?? existing.costs?.bp ?? 0,
        credits
      },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || []),
      modifications: Array.isArray(data.modifications) ? data.modifications : (existing.modifications || []),
      description: data.description || existing.description || '',
      mechanic: data.mechanic || existing.mechanic || '',
      body
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Mecha & Vehicles Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/mecha/ (2.00.Mecha.md)
 * Total Mecha Items: ${items.length}
 */

export const DEFAULT_MECHA = ${JSON.stringify(items, null, 2)};
export const getMechaById = (id) => DEFAULT_MECHA.find(m => m.id === id);
`;

  fs.writeFileSync(path.join(staticDataRoot, 'mechaData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} mecha items to mechaData.js`);
}

// 7. Architecture Sync
function syncArchitecture() {
  const dir = path.join(omniRoot, 'architecture');
  if (!fs.existsSync(dir)) return;
  const existingMap = buildLookupMap(DEFAULT_ARCHITECTURE);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const tl = data.tech_level !== undefined
      ? parseInt(data.tech_level, 10)
      : (data.tl !== undefined ? parseInt(data.tl, 10) : (existing.tech_level ?? 3));
    const craftDc = data.craft_dc !== undefined
      ? parseInt(data.craft_dc, 10)
      : (data.design_dc !== undefined ? parseInt(data.design_dc, 10) : (existing.craft_dc ?? 25));
    const credits = (data.costs?.credits > 0 ? data.costs.credits : null) ||
      (data.cost > 0 ? data.cost : null) ||
      (existing.cost > 0 ? existing.cost : null) ||
      tscCredits(craftDc);

    const itemObj = {
      ...existing,
      ...data,
      id,
      category: 'architecture',
      name,
      cost: credits,
      craft_dc: craftDc,
      design_dc: data.design_dc ?? existing.design_dc ?? craftDc,
      tech_level: tl,
      meta_level: data.meta_level ?? existing.meta_level ?? 0,
      recommended_tl: Array.isArray(data.recommended_tl) && data.recommended_tl.length > 0 ? data.recommended_tl : [`TL ${tl}`],
      recommended_ml: Array.isArray(data.recommended_ml) && data.recommended_ml.length > 0 ? data.recommended_ml : [`ML ${data.meta_level ?? existing.meta_level ?? 0}`],
      sp: data.sp ?? existing.sp ?? 500,
      dr: data.dr ?? existing.dr ?? 10,
      costs: {
        ...(existing.costs || {}),
        ...(data.costs || {}),
        cp: data.costs?.cp ?? existing.costs?.cp ?? 0,
        bp: data.costs?.bp ?? existing.costs?.bp ?? 0,
        credits
      },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || []),
      modifications: Array.isArray(data.modifications) ? data.modifications : (existing.modifications || []),
      description: data.description || existing.description || '',
      mechanic: data.mechanic || existing.mechanic || '',
      body
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Architecture & Facilities Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/architecture/
 * Total Architecture Items: ${items.length}
 */

export const DEFAULT_ARCHITECTURE = ${JSON.stringify(items, null, 2)};
export const getArchitectureById = (id) => DEFAULT_ARCHITECTURE.find(a => a.id === id);
`;

  fs.writeFileSync(path.join(staticDataRoot, 'architectureData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} architecture items to architectureData.js`);
}

// 8. Other Property (Commodities, Consumables, Raw Materials, Power Cells) Sync
function syncOtherProperty() {
  const dir = path.join(omniRoot, 'other_property');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    // Bootstrap Markdown source files from DEFAULT_OTHER_PROPERTY so they are 100% Markdown-backed
    for (const item of (DEFAULT_OTHER_PROPERTY || [])) {
      const { body: existingBody, ...frontmatter } = item;
      const mdBody = existingBody || `# ${item.name}\n\n${item.description || ''}\n\n**Mechanics:** ${item.mechanic || ''}\n\n${item.notes ? `**Notes:** ${item.notes}` : ''}`.trim();
      const mdContent = matter.stringify(`${mdBody}\n`, frontmatter);
      fs.writeFileSync(path.join(dir, `${item.id}.md`), mdContent, 'utf8');
    }
  }

  const existingMap = buildLookupMap(DEFAULT_OTHER_PROPERTY);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  if (files.length === 0) return;

  const existingOrder = new Map((DEFAULT_OTHER_PROPERTY || []).map((o, idx) => [o.id, idx]));
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const name = data.name || data.title || existing.name || id;
    const craftDc = data.craft_dc ?? existing.craft_dc ?? 0;
    const credits = (data.costs?.credits > 0 ? data.costs.credits : null) ||
      (data.cost > 0 ? data.cost : null) ||
      (existing.cost > 0 ? existing.cost : null) ||
      tscCredits(craftDc);

    const itemObj = {
      ...existing,
      ...data,
      id,
      name,
      category: data.category || existing.category || 'other',
      cost: credits,
      craft_dc: craftDc,
      design_dc: data.design_dc ?? existing.design_dc ?? craftDc,
      costs: {
        ...(existing.costs || {}),
        ...(data.costs || {}),
        credits
      },
      description: data.description || existing.description || '',
      mechanic: data.mechanic || existing.mechanic || '',
      body
    };

    items.push(itemObj);
  }

  items.sort((a, b) => {
    const idxA = existingOrder.has(a.id) ? existingOrder.get(a.id) : 9999;
    const idxB = existingOrder.has(b.id) ? existingOrder.get(b.id) : 9999;
    if (idxA !== idxB) return idxA - idxB;
    return (a.name || '').localeCompare(b.name || '');
  });

  const outputCode = `/**
 * Canonical Other Property Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/other_property/
 * Commodities, Consumables, Raw Materials, Ammunition, Power Cells, Trade Goods & Meta-Tech Catalysts
 * Total Other Property Items: ${items.length}
 */

export const DEFAULT_OTHER_PROPERTY = ${JSON.stringify(items, null, 2)};
`;

  fs.writeFileSync(path.join(staticDataRoot, 'otherPropertyData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} other property items to otherPropertyData.js`);
}

// 9. CRISP Visual Synthesis Profiles Sync
function syncSynthesis() {
  const dir = path.join(omniRoot, 'synthesis');
  if (!fs.existsSync(dir)) return;
  const existingMap = buildLookupMap(DEFAULT_SYNTHESIS);
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();
  const items = [];

  for (const f of files) {
    const fullPath = path.join(dir, f);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || f.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};

    const codeBlockMatch = body.match(/```(?:text)?\s*([\s\S]*?)```/);
    const extractedPrompt = codeBlockMatch ? codeBlockMatch[1].trim() : '';

    const itemObj = {
      ...existing,
      ...data,
      id,
      name: data.name || data.title || existing.name || id,
      category: 'synthesis',
      synthesis_type: data.synthesis_type || existing.synthesis_type || 'visual_synthesis',
      description: data.description || existing.description || '',
      mechanic: data.mechanic || extractedPrompt || existing.mechanic || body,
      crisp_prompt: data.crisp_prompt !== undefined ? data.crisp_prompt : (extractedPrompt || existing.crisp_prompt || ''),
      body,
      costs: data.costs || existing.costs || { cp: 0, bp: 0 },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : (existing.modifiers || [])
    };

    items.push(itemObj);
  }

  items.sort((a, b) => (a.id || '').localeCompare(b.id || ''));

  const outputCode = `/**
 * Canonical CRISP Visual Synthesis & Keyframe Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/synthesis/
 * Total Synthesis Profiles: ${items.length}
 */

export const DEFAULT_SYNTHESIS = ${JSON.stringify(items, null, 2)};
`;

  fs.writeFileSync(path.join(staticDataRoot, 'synthesisData.js'), outputCode, 'utf8');
  console.log(`Successfully synced ${items.length} synthesis profiles to synthesisData.js`);
}

const fromV6 = process.argv.includes('--from-v6');
if (process.argv.includes('--invocations-only')) {
  syncInvocations();
} else if (process.argv.includes('--mecha-only')) {
  if (fromV6) hydrateLocalMechaFromV6();
  syncMecha();
} else {
  if (fromV6) hydrateLocalMechaFromV6();
  syncWeaponry();
  syncArmoring();
  syncAugmentations();
  syncInvocations();
  syncGear();
  syncMecha();
  syncArchitecture();
  syncOtherProperty();
  syncSynthesis();
}
