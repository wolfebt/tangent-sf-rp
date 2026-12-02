import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { enrichItemWithModifiers } from '../src/engines/tangentModifierEngine.js';
import {
  extractAllCanonicalHindrancesFromDocs,
  normalizeHindranceLookupKey,
  sanitizeHindranceModifiers,
} from './lib/parseHindranceV6Doc.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const disadvDir = path.join(projectRoot, 'src', 'data', 'omnicortex', 'disadvantages');
const targetFile = path.join(projectRoot, 'src', 'data', 'speciesDisadvantagesData.js');

const V6_TO_LOCAL_HINDRANCE_ID_OVERRIDES = {
  'technologically impaired (low tech)': 'disadvantage-technologically-impaired',
  'metaphysically impaired (low meta)': 'disadvantage-metaphysically-impaired',
};

function loadHeadHindranceModifiersById() {
  const byId = new Map();
  try {
    const headSrc = execSync('git show HEAD:src/data/speciesDisadvantagesData.js', {
      cwd: projectRoot,
      encoding: 'utf8',
      maxBuffer: 20 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const match = headSrc.match(/export const DEFAULT_SPECIES_DISADVANTAGES = (\[[\s\S]*?\n\]);/);
    if (!match) return byId;
    const headItems = JSON.parse(match[1]);
    for (const d of headItems) {
      if (d?.id && Array.isArray(d.modifiers) && d.modifiers.length > 0) {
        const cleaned = sanitizeHindranceModifiers(d.modifiers);
        if (cleaned.length > 0) byId.set(String(d.id).toLowerCase(), cleaned);
      }
    }
  } catch {
    // ignore if unavailable
  }
  return byId;
}

function readExistingHindranceFiles() {
  if (!fs.existsSync(disadvDir)) return [];
  const files = fs.readdirSync(disadvDir).filter((f) => f.endsWith('.md')).sort();
  return files.map((file) => {
    const fullPath = path.join(disadvDir, file);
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
      },
    };
  });
}

function hydrateLocalHindrancesFromV6() {
  const existingEntries = readExistingHindranceFiles();
  const headModsById = loadHeadHindranceModifiersById();
  const mergedEntries = existingEntries.map((e) => {
    const headMods = headModsById.get(String(e.record.id).toLowerCase()) || [];
    const cleanMods = sanitizeHindranceModifiers(e.data?.modifiers || []);
    const chosenMods = headMods.length > 0 ? headMods : cleanMods;
    return {
      ...e,
      data: { ...e.data, modifiers: chosenMods },
      record: { ...e.record, modifiers: chosenMods },
    };
  });

  const byId = new Map(mergedEntries.map((e) => [String(e.record.id).toLowerCase(), e]));
  const byNormName = new Map();
  for (const e of mergedEntries) {
    const k = normalizeHindranceLookupKey(e.record.name);
    if (k && !byNormName.has(k)) byNormName.set(k, e);
  }

  const canonical = extractAllCanonicalHindrancesFromDocs(
    null,
    mergedEntries.map((e) => e.record)
  );

  let updated = 0;
  let created = 0;

  for (const item of canonical) {
    const nameLower = String(item.name || '').trim().toLowerCase();
    const overrideId = V6_TO_LOCAL_HINDRANCE_ID_OVERRIDES[nameLower];
    let target = overrideId ? byId.get(overrideId) : byNormName.get(normalizeHindranceLookupKey(item.name));

    let isNew = false;
    if (!target) {
      const fileSlug = overrideId || `disadvantage-${item.name.toLowerCase().replace(/\s*\([^)]*\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`;
      const fullPath = path.join(disadvDir, `${fileSlug}.md`);
      target = {
        file: `${fileSlug}.md`,
        fullPath,
        data: { id: fileSlug },
        record: { id: fileSlug },
      };
      isNew = true;
    }

    const localId = target.record.id;
    const baseShortName = item.name.replace(/\s*\((?:Low Tech|Low Meta)\)\s*/i, '').trim();
    const aliases = baseShortName !== item.name ? [baseShortName] : [];

    const frontmatter = {
      id: localId,
      v6_id: item.id,
      name: item.name,
      ...(aliases.length > 0 ? { aliases } : {}),
      category: 'disadvantages',
      disadvantage_type: item.disadvantage_type,
      domain: item.domain,
      sub_category: item.sub_category,
      classification: item.domain,
      type: item.domain,
      severity: item.severity,
      cp_label: item.cp_label,
      cp_granted_label: item.cp_granted_label,
      bp_granted: item.cp_label,
      cp_granted: item.cp_refund,
      refundCP: item.refundCP,
      refundBP: item.refundBP,
      cp_refund: item.cp_refund,
      cp: item.cp,
      bp: item.bp,
      costs: item.costs,
      cap_exempt: Boolean(item.cap_exempt),
      tier_costs: item.tier_costs,
      severity_tiers: item.severity_tiers,
      description: item.description,
      mechanic: item.mechanic,
      mitigation: item.mitigation,
      buyoff_rule: item.buyoff_rule,
      rules: item.rules,
      modifiers: Array.isArray(target.data?.modifiers) && target.data.modifiers.length > 0
        ? target.data.modifiers
        : item.modifiers,
      keywords: target.data?.keywords || item.keywords,
      negative_keywords: target.data?.negative_keywords || item.negative_keywords,
      source_doc: item.source_doc,
      schema_version: 'v6.309',
    };

    fs.writeFileSync(target.fullPath, matter.stringify(`${item.body}\n`, frontmatter), 'utf8');
    if (isNew) created++;
    else updated++;
  }

  console.log(`Hydrated ${updated} existing and created ${created} new hindrance markdown files from SSOT v6.309.`);
}

function syncDisadvantages() {
  if (!fs.existsSync(disadvDir)) {
    console.error(`Disadvantages directory not found at: ${disadvDir}`);
    process.exit(1);
  }

  if (process.argv.includes('--from-v6')) {
    hydrateLocalHindrancesFromV6();
  }

  const files = fs.readdirSync(disadvDir).filter(f => f.endsWith('.md')).sort();
  console.log(`Found ${files.length} disadvantage markdown files in ${disadvDir}`);

  const disadvantagesList = [];

  for (const file of files) {
    const fullPath = path.join(disadvDir, file);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || file.replace(/\.md$/, '');
    const name = data.name || data.title || id;
    const disType = data.disadvantage_type || data.type || 'Personal Hindrance';
    const isSpeciesDisadv = /species\s*disadvantage/i.test(disType) || id.includes('-species-') || id.includes('-stigma-');
    const classification = data.domain || data.classification || (isSpeciesDisadv ? 'Physical' : 'General');
    const domain = data.domain || (isSpeciesDisadv ? 'Species Trait' : classification);
    const rawCostCandidates = [
      data.refundCP,
      data.cp_refund,
      data.refundBP,
      data.costs?.cp,
      data.costs?.bp,
      data.costBP,
      data.cp,
      data.cp_granted,
      data.bp_granted,
    ]
      .map((v) => {
        if (typeof v === 'number' && v !== 0) return Math.abs(v);
        if (typeof v === 'string') {
          const m = v.match(/(\d+)/);
          return m ? Number(m[1]) : 0;
        }
        return 0;
      })
      .filter((n) => Number.isFinite(n) && n > 0);
    const refundVal = rawCostCandidates.length > 0 ? rawCostCandidates[0] : 2;
    const refundCP = refundVal;
    const refundBP = refundVal;
    const capExempt = Boolean(data.cap_exempt ?? (isSpeciesDisadv || /cap[-\s]?exempt|low\s*tech|low\s*meta/i.test(`${disType} ${name}`)));

    let mechanics = data.mechanic || data.mechanics || '';
    if (!mechanics && body) {
      const mechMatch = body.match(/(?:^|\n)## Mechanics[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
      if (mechMatch) mechanics = mechMatch[1].trim();
    }
    if (!mechanics) {
      mechanics = data.description || '';
    }

    let rules = data.rules || data.special_rules || '';
    if (!rules && body) {
      const ruleMatch = body.match(/(?:^|\n)## Special Rules[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
      if (ruleMatch) rules = ruleMatch[1].trim();
    }
    if (!rules) {
      rules = isSpeciesDisadv
        ? `Innate Species Disadvantage (100% exempt from +10 CP Personal Hindrance cap): Grants -${refundCP} CP package offset.`
        : `Hindrance: Grants ${refundCP} CP refund upon selection.`;
    }

    const keywords = typeof data.keywords === 'string'
      ? data.keywords.trim()
      : (Array.isArray(data.keywords) ? data.keywords.join(', ') : '');
    const negativeKeywords = typeof data.negative_keywords === 'string'
      ? data.negative_keywords.trim()
      : (Array.isArray(data.negative_keywords) ? data.negative_keywords.join(', ') : '');

    const rawDisObj = {
      id,
      ...(data.v6_id ? { v6_id: data.v6_id } : {}),
      ...(Array.isArray(data.aliases) ? { aliases: data.aliases } : {}),
      code: data.code || id.replace('disadvantage-', '').replace('species-', ''),
      name,
      category: 'disadvantages',
      disadvantage_type: disType,
      domain,
      sub_category: data.sub_category || classification,
      classification,
      type: classification,
      severity: data.severity || (isSpeciesDisadv ? `Fixed (${refundCP} CP Species Flaw)` : `Fixed (${refundCP} CP)`),
      cp_label: data.cp_label || data.cp_granted_label || `${refundCP} CP`,
      cp_granted_label: data.cp_granted_label || data.cp_label || `${refundCP} CP`,
      refundCP,
      refundBP,
      cp_refund: refundCP,
      cp_granted: refundCP,
      cp: -refundCP,
      bp: -refundBP,
      costs: { cp: -refundCP, bp: -refundBP },
      cap_exempt: capExempt,
      prerequisite: data.prerequisite || data.prerequisites || 'None',
      desc: data.description || '',
      description: data.description || '',
      mechanics,
      mechanic: mechanics,
      mitigation: data.mitigation || '',
      buyoff_rule: data.buyoff_rule || '',
      rules,
      special_rules: data.special_rules || rules,
      ...(Array.isArray(data.severity_tiers) ? { severity_tiers: data.severity_tiers } : {}),
      ...(data.tier_costs ? { tier_costs: data.tier_costs } : {}),
      ...(data.notes ? { notes: data.notes } : {}),
      ...(Array.isArray(data.notesList) ? { notesList: data.notesList } : {}),
      keywords,
      negative_keywords: negativeKeywords,
      modifiers: sanitizeHindranceModifiers(Array.isArray(data.modifiers) ? data.modifiers : []),
      body,
      full_text: body,
      ...(data.source_doc ? { source_doc: data.source_doc } : {}),
      ...(data.schema_version ? { schema_version: data.schema_version } : {}),
    };

    const enriched = enrichItemWithModifiers(rawDisObj);
    const cleanMods = sanitizeHindranceModifiers(enriched?.modifiers || rawDisObj.modifiers);
    const cleanNotesList = (Array.isArray(enriched?.notesList) ? enriched.notesList : []).filter((line) => {
      const str = String(line || '');
      if (!/^\[(?:Modifier|Penalty)\]/i.test(str)) return true;
      if (cleanMods.length === 0) return false;
      return cleanMods.some(
        (m) =>
          (m.description && str.toLowerCase().includes(String(m.description).toLowerCase())) ||
          (m.target && str.toLowerCase().includes(String(m.target).toLowerCase()))
      );
    });
    const disObj = {
      ...enriched,
      modifiers: cleanMods,
      notes: cleanNotesList.join('\n'),
      notesList: cleanNotesList,
    };
    disadvantagesList.push(disObj);
  }

  disadvantagesList.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Disadvantages Database for Tangent SF RP (Species & General Disadvantages)
 * Auto-generated from src/data/omnicortex/disadvantages/
 * Total Disadvantages: ${disadvantagesList.length}
 */

export const DEFAULT_SPECIES_DISADVANTAGES = ${JSON.stringify(disadvantagesList, null, 2)};

// Backward-compatibility alias
export const SPECIES_DISADVANTAGES = DEFAULT_SPECIES_DISADVANTAGES;

export const getDisadvantageById = (id) => DEFAULT_SPECIES_DISADVANTAGES.find(d => d.id === id);

/**
 * Normalizes and enriches a hindrance or disadvantage record with canonical fallback defaults
 * @param {Object|string} item - Hindrance object or name string
 * @returns {Object} Enriched hindrance dataset object
 */
export const getEnrichedHindranceData = (item) => {
  if (!item) return null;
  const rawObj = typeof item === 'object' && item !== null ? item : { name: String(item) };
  const rawName = rawObj.name || rawObj.title || 'Hindrance';
  const cleanId = rawObj.id || \`disadvantage-\${rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}\`;
  const normStrip = (s) => String(s || '').toLowerCase().replace(/\\((?:low\\s+tech|low\\s+meta)\\)/gi, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const strippedRawName = normStrip(rawName);

  const canonical = DEFAULT_SPECIES_DISADVANTAGES.find(d =>
    (d.id && (d.id.toLowerCase() === cleanId.toLowerCase() || d.id.toLowerCase().replace(/^disadvantage-/, '') === cleanId.toLowerCase().replace(/^disadvantage-/, ''))) ||
    (d.v6_id && d.v6_id.toLowerCase() === cleanId.toLowerCase()) ||
    (d.name && (d.name.toLowerCase() === rawName.toLowerCase() || (strippedRawName && normStrip(d.name) === strippedRawName))) ||
    (Array.isArray(d.aliases) && d.aliases.some(a => String(a).toLowerCase() === rawName.toLowerCase())) ||
    (d.code && d.code.toLowerCase() === rawName.toLowerCase())
  );

  const name = canonical?.name || rawName;
  const id = rawObj.id || canonical?.id || cleanId;
  const category = 'disadvantages';
  const disadvantage_type = rawObj.disadvantage_type || canonical?.disadvantage_type || rawObj.type || canonical?.type || 'Personal Hindrance';
  const domain = rawObj.domain || canonical?.domain || rawObj.classification || canonical?.classification || 'General';
  const classification = rawObj.classification || canonical?.classification || domain;
  const refundCP = Number(rawObj.refundCP ?? canonical?.refundCP ?? rawObj.cp_refund ?? (rawObj.cp !== undefined ? Math.abs(Number(rawObj.cp)) : (canonical?.cp !== undefined ? Math.abs(Number(canonical.cp)) : 3))) || 0;
  const cp = rawObj.cp !== undefined ? Number(rawObj.cp) : (canonical?.cp !== undefined ? Number(canonical.cp) : -refundCP);
  const bp = rawObj.bp !== undefined ? Number(rawObj.bp) : (canonical?.bp !== undefined ? Number(canonical.bp) : cp);
  const desc = rawObj.description || rawObj.desc || canonical?.description || canonical?.desc || '';
  const mechanic = rawObj.mechanic || rawObj.mechanics || canonical?.mechanic || canonical?.mechanics || '';
  const prerequisite = rawObj.prerequisite || canonical?.prerequisite || 'None';
  const rules = rawObj.rules || rawObj.special_rules || canonical?.rules || canonical?.special_rules || \`Hindrance: Grants \${refundCP} CP refund upon selection.\`;
  const body = rawObj.body || rawObj.full_text || canonical?.body || canonical?.full_text || '';
  const modifiers = Array.isArray(rawObj.modifiers) && rawObj.modifiers.length > 0 ? rawObj.modifiers : (canonical?.modifiers || []);
  const notes = rawObj.notes || canonical?.notes || '';
  const notesList = Array.isArray(rawObj.notesList) ? rawObj.notesList : (canonical?.notesList || (notes ? [notes] : []));

  return {
    ...(canonical || {}),
    ...rawObj,
    id,
    name,
    title: name,
    category,
    disadvantage_type,
    domain,
    classification,
    type: classification,
    refundCP,
    refund_cp: refundCP,
    refundBP: Number(rawObj.refundBP ?? canonical?.refundBP ?? refundCP),
    cp,
    bp,
    costs: {
      cp,
      bp,
      ...(canonical?.costs || {}),
      ...(rawObj.costs || {})
    },
    cap_exempt: rawObj.cap_exempt !== undefined ? Boolean(rawObj.cap_exempt) : Boolean(canonical?.cap_exempt),
    prerequisite,
    desc,
    description: desc,
    mechanic,
    mechanics: mechanic,
    rules,
    special_rules: rules,
    body,
    full_text: body,
    modifiers,
    notes,
    notesList
  };
};

export const getEnrichedDisadvantageData = getEnrichedHindranceData;
`;

  fs.writeFileSync(targetFile, outputCode, 'utf8');
  console.log(`Successfully synced ${disadvantagesList.length} canonical disadvantages to: ${targetFile}`);
}

syncDisadvantages();
