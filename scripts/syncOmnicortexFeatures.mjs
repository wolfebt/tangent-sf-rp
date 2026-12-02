import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { enrichItemWithModifiers } from '../src/engines/tangentModifierEngine.js';
import {
  extractAllCanonicalFeaturesFromDocs,
  normalizeFeatureLookupKey,
  sanitizeFeatureModifiers,
} from './lib/parseFeatureV6Doc.mjs';

function loadHeadModifiersById() {
  const byId = new Map();
  try {
    const headSrc = execSync('git show HEAD:src/data/featuresData.js', {
      cwd: projectRoot,
      encoding: 'utf8',
      maxBuffer: 20 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const match = headSrc.match(/export const DEFAULT_FEATURES = (\[[\s\S]*?\n\]);/);
    if (!match) return byId;
    const headFeatures = JSON.parse(match[1]);
    for (const f of headFeatures) {
      if (f?.id && Array.isArray(f.modifiers) && f.modifiers.length > 0) {
        const cleaned = sanitizeFeatureModifiers(f.modifiers);
        if (cleaned.length > 0) byId.set(String(f.id).toLowerCase(), cleaned);
      }
    }
  } catch {
    // HEAD fallback unavailable outside git or clean repo
  }
  return byId;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const featuresDir = path.join(projectRoot, 'src', 'data', 'omnicortex', 'features');
const targetFile = path.join(projectRoot, 'src', 'data', 'featuresData.js');

export const FEATURE_CATEGORIES = [
  'Ability',
  'Combat',
  'Discipline',
  'General',
  'Karma',
  'Skill',
  'Special'
];

const V6_TO_LOCAL_ID_OVERRIDES = {
  'improved weapon specialization': ['combat-imp-weapon-specialization'],
  'greater weapon specialization': ['combat-grtr-weapon-specialization'],
  'born leader (natural leader)': ['general-born-leader', 'general-natural-leader'],
  'tech interface': ['combat-tech-interface'],
  'sense, uncontrolled': ['special-sense-uncontrolled'],
};

function readExistingFeatureFiles() {
  if (!fs.existsSync(featuresDir)) return [];
  const files = fs.readdirSync(featuresDir).filter((f) => f.endsWith('.md')).sort();
  return files.map((file) => {
    const fullPath = path.join(featuresDir, file);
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
        category: data.feature_category || data.category || 'General',
      },
    };
  });
}

function hydrateLocalMarkdownFromV6() {
  const existingEntries = readExistingFeatureFiles();
  const headModifiersById = loadHeadModifiersById();
  const mergedEntries = existingEntries.map((e) => {
    const headMods = headModifiersById.get(String(e.record.id).toLowerCase()) || [];
    const cleanExistingMods = sanitizeFeatureModifiers(e.data?.modifiers || []);
    const fallbackMods = headMods.length > 0 ? headMods : cleanExistingMods;
    return {
      ...e,
      data: { ...e.data, modifiers: fallbackMods },
      record: { ...e.record, modifiers: fallbackMods },
    };
  });
  const existingById = new Map(mergedEntries.map((e) => [String(e.record.id).toLowerCase(), e]));
  const existingByNorm = new Map();
  for (const e of mergedEntries) {
    const k = normalizeFeatureLookupKey(e.record.name);
    if (k && !existingByNorm.has(k)) existingByNorm.set(k, e);
  }

  const canonicalFeatures = extractAllCanonicalFeaturesFromDocs(
    null,
    mergedEntries.map((e) => e.record)
  );

  let updatedCount = 0;
  let createdCount = 0;

  for (const feat of canonicalFeatures) {
    const nameLower = String(feat.name || '').trim().toLowerCase();
    const overrideIds = V6_TO_LOCAL_ID_OVERRIDES[nameLower];
    let targetEntries = [];

    if (overrideIds) {
      targetEntries = overrideIds
        .map((oid) => existingById.get(oid.toLowerCase()))
        .filter(Boolean);
    } else {
      const matched = existingByNorm.get(normalizeFeatureLookupKey(feat.name));
      if (matched) targetEntries = [matched];
    }

    if (targetEntries.length === 0) {
      const newSlugId = `${feat.category.toLowerCase()}-${feat.name.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`;
      const fullPath = path.join(featuresDir, `${newSlugId}.md`);
      targetEntries = [{
        file: `${newSlugId}.md`,
        fullPath,
        data: { id: newSlugId },
        record: { id: newSlugId },
        isNew: true,
      }];
    }

    for (const target of targetEntries) {
      const localId = target.record.id;
      const isBornOrNatural = localId === 'general-born-leader' || localId === 'general-natural-leader';
      const localName = isBornOrNatural ? target.record.name : feat.name;
      const body = isBornOrNatural
        ? feat.body.replace(/^# .+$/m, `# ${localName}`)
        : feat.body;

      const frontmatter = {
        id: localId,
        v6_id: feat.id,
        name: localName,
        category: 'features',
        feature_category: feat.category,
        cp: feat.cp,
        bp: feat.cp,
        cost_bp: feat.cp,
        cost_cp: feat.cp,
        recommended_cp: feat.recommended_cp,
        is_ranked: Boolean(feat.is_ranked),
        staged: Boolean(feat.staged),
        ...(feat.max_rank !== undefined ? { max_rank: feat.max_rank } : {}),
        is_multiple: Boolean(feat.is_multiple),
        multi: Boolean(feat.multi),
        repeatable: Boolean(feat.repeatable),
        acquisition_type: feat.acquisition_type,
        feature_mode: feat.feature_mode,
        prerequisites: feat.prerequisites || 'None',
        description: feat.description || '',
        benefit: feat.benefit || '',
        effect: feat.effect || '',
        costs: feat.costs || { cp: feat.cp, bp: feat.cp },
        modifiers: Array.isArray(target.data?.modifiers) && target.data.modifiers.length > 0
          ? target.data.modifiers
          : (Array.isArray(feat.modifiers) ? feat.modifiers : []),
        ...(target.data?.modifier_options || feat.modifier_options ? { modifier_options: target.data?.modifier_options || feat.modifier_options } : {}),
        ...(target.data?.recommended_tl ?? feat.recommended_tl !== undefined ? { recommended_tl: target.data?.recommended_tl ?? feat.recommended_tl } : {}),
        ...(target.data?.recommended_ml ?? feat.recommended_ml !== undefined ? { recommended_ml: target.data?.recommended_ml ?? feat.recommended_ml } : {}),
        keywords: target.data?.keywords || feat.keywords || '',
        negative_keywords: target.data?.negative_keywords || feat.negative_keywords || '',
        mechanic: feat.mechanic || '',
        ...(feat.rules ? { rules: feat.rules } : {}),
        ...(feat.source_doc ? { source_doc: feat.source_doc } : {}),
        schema_version: 'v6.309',
      };

      const fileContent = matter.stringify(`${body}\n`, frontmatter);
      fs.writeFileSync(target.fullPath, fileContent, 'utf8');
      if (target.isNew) createdCount++;
      else updatedCount++;
    }
  }

  console.log(`Hydrated ${updatedCount} existing and created ${createdCount} new feature markdown files from SSOT v6.309.`);
}

function syncFeatures() {
  if (!fs.existsSync(featuresDir)) {
    console.error(`Features directory not found at: ${featuresDir}`);
    process.exit(1);
  }

  if (process.argv.includes('--from-v6')) {
    hydrateLocalMarkdownFromV6();
  }

  const files = fs.readdirSync(featuresDir).filter(f => f.endsWith('.md')).sort();
  console.log(`Found ${files.length} feature markdown files in ${featuresDir}`);

  const featuresList = [];

  for (const file of files) {
    const fullPath = path.join(featuresDir, file);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || file.replace(/\.md$/, '');
    const name = data.name || data.title || id;
    const category = data.feature_category || data.category || 'General';
    const type = (data.feature_category || data.type || category).toLowerCase();
    const cp = typeof data.costs?.cp === 'number' ? data.costs.cp : (typeof data.costs?.bp === 'number' ? data.costs.bp : (typeof data.cost_cp === 'number' ? data.cost_cp : (typeof data.cost_bp === 'number' ? data.cost_bp : (typeof data.cp === 'number' ? data.cp : 3))));

    // Extract mechanic snippet from markdown body if not in frontmatter
    let mechanic = data.mechanic || '';
    if (!mechanic && body) {
      const mechMatch = body.match(/(?:^|\n)## Mechanics[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
      if (mechMatch) {
        mechanic = mechMatch[1].trim();
      }
    }
    if (!mechanic) {
      mechanic = data.description || '';
    }

    // Extract special rules from markdown body if not in frontmatter
    let rules = data.rules || data.special_rules || '';
    if (!rules && body) {
      const ruleMatch = body.match(/(?:^|\n)## Special Rules[^\n]*\n([\s\S]*?)(?=(?:\n##\s)|$)/i);
      if (ruleMatch) {
        rules = ruleMatch[1].trim();
      }
    }

    const keywords = typeof data.keywords === 'string'
      ? data.keywords.trim()
      : (Array.isArray(data.keywords) ? data.keywords.join(', ') : '');
    const negativeKeywords = typeof data.negative_keywords === 'string'
      ? data.negative_keywords.trim()
      : (Array.isArray(data.negative_keywords) ? data.negative_keywords.join(', ') : '');

    const isRanked = Boolean(data.is_ranked || data.staged);
    const isMultiple = Boolean(data.is_multiple || data.multi);
    const acquisitionType = data.acquisition_type || data.feature_mode || (
      isMultiple && isRanked ? 'Multi/Staged' : isRanked ? 'Staged' : isMultiple ? 'Multiple' : 'Basic'
    );

    const rawFeatureObj = {
      id,
      ...(data.v6_id ? { v6_id: data.v6_id } : {}),
      name,
      category,
      type,
      cp,
      bp: cp,
      recommended_cp: data.recommended_cp ?? (cp >= 6 ? 5 : 2),
      costs: { cp, bp: cp, credits: 0, nodes: 0, sockets: 0, strain: 0, focus: 0, ap: 0, ...(data.costs || {}) },
      is_ranked: isRanked,
      staged: isRanked,
      max_rank: data.max_rank || (isRanked ? 4 : undefined),
      is_multiple: isMultiple,
      multi: isMultiple,
      repeatable: Boolean(data.repeatable ?? (isMultiple || isRanked)),
      acquisition_type: acquisitionType,
      feature_mode: acquisitionType,
      prerequisites: data.prerequisites || data.prerequisite || 'None',
      prerequisite: data.prerequisites || data.prerequisite || 'None',
      prerequisite_text: data.prerequisites || data.prerequisite || 'None',
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : [],
      ...(data.modifier_options ? { modifier_options: data.modifier_options } : {}),
      recommended_tl: data.recommended_tl ?? undefined,
      recommended_ml: data.recommended_ml ?? undefined,
      keywords,
      negative_keywords: negativeKeywords,
      description: data.description || '',
      benefit: data.benefit || data.effect || mechanic,
      effect: data.effect || data.benefit || mechanic,
      mechanic: mechanic,
      mechanics: mechanic,
      rules: rules,
      special_rules: rules,
      body: body,
      full_text: body,
      ...(data.source_doc ? { source_doc: data.source_doc } : {}),
      ...(data.schema_version ? { schema_version: data.schema_version } : {}),
    };

    const enriched = enrichItemWithModifiers(rawFeatureObj, {});
    const featureObj = {
      ...enriched,
      modifiers: sanitizeFeatureModifiers(enriched?.modifiers || []),
    };
    featuresList.push(featureObj);
  }

  // Sort by category then name
  featuresList.sort((a, b) => {
    const catComp = (a.category || '').localeCompare(b.category || '');
    if (catComp !== 0) return catComp;
    return (a.name || '').localeCompare(b.name || '');
  });

  const outputCode = `/**
 * Canonical Features & Traits Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/features/
 * Total Features: ${featuresList.length}
 */

export const FEATURE_CATEGORIES = ${JSON.stringify(FEATURE_CATEGORIES, null, 2)};

export const DEFAULT_FEATURES = ${JSON.stringify(featuresList, null, 2)};

export const getFeatureById = (id) => DEFAULT_FEATURES.find(f => f.id === id);

export const getFeaturesByCategory = (category) => 
  DEFAULT_FEATURES.filter(f => (f.category || '').toLowerCase() === (category || '').toLowerCase());

/**
 * Enriches a feature object with all canonical metadata (category, type, CP,
 * description, mechanic, rules, prerequisites, modifiers, keywords, TL, ML)
 * for Codex Matrix editing, Folio sheet rendering, or Omnicortex DBM inspection.
 */
export const getEnrichedFeatureData = (rawInput) => {
  if (!rawInput) return null;
  const feature = typeof rawInput === 'object' ? rawInput : { name: String(rawInput) };
  const isGenId = (s) => /\\d{10,}(?:[-_\\s]+[a-z0-9]{2,10})?/i.test(String(s || ''));
  const normKey = (s) => String(s || '')
    .trim()
    .toLowerCase()
    .replace(/^(?:feature|trait|ability|combat|discipline|general|karma|skill|special)[-_]/i, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const rawId = !isGenId(feature.id) ? (feature.id || '').toString().trim() : '';
  const cleanId = rawId.replace(/^(feature|trait)-/i, '').toLowerCase();
  const rawName = !isGenId(feature.name || feature.title) ? (feature.name || feature.title || '').toString().trim() : '';
  const LEGACY_VITAL_STRIKE_MAP = {
    'vital strike': 'precision strike',
    'improved vital strike': 'improved precision strike',
    'greater vital strike': 'greater precision strike'
  };
  const normIdBase = normKey(rawId);
  const normNameBase = normKey(rawName);
  const normId = LEGACY_VITAL_STRIKE_MAP[normIdBase] || normIdBase;
  const normName = LEGACY_VITAL_STRIKE_MAP[normNameBase] || normNameBase;

  const canonical = DEFAULT_FEATURES.find(f => {
    const fId = (f.id || '').toString().trim().toLowerCase();
    const fCleanId = fId.replace(/^(feature|trait)-/i, '');
    const fName = (f.name || f.title || '').toString().trim().toLowerCase();
    const fNormId = normKey(fId);
    const fNormName = normKey(fName);
    return (rawId && (fId === rawId.toLowerCase() || fName === rawId.toLowerCase())) ||
           (cleanId && fCleanId === cleanId) ||
           (rawName && (fName === rawName.toLowerCase() || fId === rawName.toLowerCase())) ||
           (normId && (fNormId === normId || fNormName === normId)) ||
           (normName && (fNormName === normName || fNormId === normName));
  });

  const isSlugOrGenName = !rawName || /^(?:feature|trait|ability|combat|discipline|general|karma|skill|special)[-_]/i.test(rawName) || isGenId(rawName);
  const name = (!isSlugOrGenName && (!canonical?.name || normKey(rawName) !== normKey(canonical.name)))
    ? rawName
    : (canonical?.name || canonical?.title || (rawName ? rawName.replace(/^(?:feature|trait)[-_]/i, '').replace(/[-_]/g, ' ').replace(/\\b\\w/g, c => c.toUpperCase()) : 'Feature'));
  const category = feature.category || canonical?.category || 'General';
  const type = feature.type || canonical?.type || category.toLowerCase();
  const id = (rawId && !isGenId(rawId)) ? rawId : (canonical?.id || feature.id || \`feature-\${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}\`);

  const cp = feature.cp !== undefined ? Number(feature.cp) : (canonical?.cp !== undefined ? Number(canonical.cp) : 3);
  const bp = feature.bp !== undefined ? Number(feature.bp) : (canonical?.bp !== undefined ? Number(canonical.bp) : cp);

  const rawDesc = (feature.description || feature.desc || '').toString().trim();
  const isCorruptedDesc = !rawDesc || /\\b\\d{10,}\\b/.test(rawDesc) || /is an innate .* granted by this species lineage/i.test(rawDesc);
  const cleanRawDesc = isCorruptedDesc
    ? ''
    : rawDesc.replace(/\\s+#+\\s*$/, '').replace(/\\s*\\*([^*]+)\\*\\s*$/, '').trim();
  const description = cleanRawDesc || canonical?.description || '';
  const mechanic = feature.mechanic || feature.mechanics || canonical?.mechanic || canonical?.mechanics || '';
  const rules = feature.rules || feature.special_rules || canonical?.rules || canonical?.special_rules || '';
  const prerequisites = feature.prerequisites || feature.prerequisite || canonical?.prerequisites || canonical?.prerequisite || 'None';
  const modifiers = Array.isArray(feature.modifiers) && feature.modifiers.length > 0 
    ? feature.modifiers 
    : (Array.isArray(canonical?.modifiers) ? canonical.modifiers : []);

  const keywords = feature.keywords || canonical?.keywords || \`\${name.toLowerCase()}, \${category.toLowerCase()}\`;
  const negative_keywords = feature.negative_keywords || canonical?.negative_keywords || '';
  const tech_level = feature.tech_level !== undefined ? feature.tech_level : (canonical?.tech_level ?? 0);
  const meta_level = feature.meta_level !== undefined ? feature.meta_level : (canonical?.meta_level ?? 0);

  return {
    ...(canonical || {}),
    ...feature,
    id,
    name,
    category,
    type,
    cp,
    bp,
    costs: {
      cp,
      bp,
      credits: 0,
      nodes: 0,
      sockets: 0,
      strain: 0,
      focus: 0,
      ap: 0,
      ...(canonical?.costs || {}),
      ...(feature.costs || {})
    },
    acquisition_type: feature.acquisition_type || canonical?.acquisition_type || (
      ((feature.multi ?? canonical?.multi) || (feature.is_multiple ?? canonical?.is_multiple)) && 
      ((feature.staged ?? canonical?.staged) || (feature.is_ranked ?? canonical?.is_ranked))
        ? 'Multi/Staged'
        : ((feature.staged ?? canonical?.staged) || (feature.is_ranked ?? canonical?.is_ranked))
        ? 'Staged'
        : ((feature.multi ?? canonical?.multi) || (feature.is_multiple ?? canonical?.is_multiple))
        ? 'Multiple'
        : 'Basic'
    ),
    feature_mode: feature.feature_mode || canonical?.feature_mode || feature.acquisition_type || canonical?.acquisition_type || (
      ((feature.multi ?? canonical?.multi) || (feature.is_multiple ?? canonical?.is_multiple)) && 
      ((feature.staged ?? canonical?.staged) || (feature.is_ranked ?? canonical?.is_ranked))
        ? 'Multi/Staged'
        : ((feature.staged ?? canonical?.staged) || (feature.is_ranked ?? canonical?.is_ranked))
        ? 'Staged'
        : ((feature.multi ?? canonical?.multi) || (feature.is_multiple ?? canonical?.is_multiple))
        ? 'Multiple'
        : 'Basic'
    ),
    is_ranked: feature.is_ranked !== undefined ? Boolean(feature.is_ranked) : (feature.staged !== undefined ? Boolean(feature.staged) : Boolean(canonical?.is_ranked || canonical?.staged)),
    max_rank: feature.max_rank || canonical?.max_rank || ((feature.is_ranked || feature.staged || canonical?.is_ranked || canonical?.staged) ? 5 : undefined),
    is_multiple: feature.is_multiple !== undefined ? Boolean(feature.is_multiple) : (feature.multi !== undefined ? Boolean(feature.multi) : Boolean(canonical?.is_multiple || canonical?.multi)),
    multi: feature.multi !== undefined ? Boolean(feature.multi) : (feature.is_multiple !== undefined ? Boolean(feature.is_multiple) : Boolean(canonical?.multi || canonical?.is_multiple)),
    staged: feature.staged !== undefined ? Boolean(feature.staged) : (feature.is_ranked !== undefined ? Boolean(feature.is_ranked) : Boolean(canonical?.staged || canonical?.is_ranked)),
    prerequisites,
    modifiers,
    modifier_options: feature.modifier_options || canonical?.modifier_options || {
      enabled: false,
      mode: 'single',
      value: 2,
      options: []
    },
    selected_option_id: feature.selected_option_id || canonical?.selected_option_id || '',
    selected_skills: Array.isArray(feature.selected_skills) ? feature.selected_skills : (Array.isArray(canonical?.selected_skills) ? canonical.selected_skills : []),
    description,
    mechanic,
    rules,
    special_rules: rules,
    keywords,
    negative_keywords,
    tech_level,
    meta_level,
    tl: tech_level,
    ml: meta_level,
    notes: feature.notes || canonical?.notes || '',
    notesList: Array.isArray(feature.notesList) ? feature.notesList : (Array.isArray(canonical?.notesList) ? canonical.notesList : [])
  };
};

export const CANONICAL_FEATURE_GROUP_ITEMS = [
  { id: 'cat_any_feature', name: 'Any Feature', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature from the full 1.08 Features database.' },
  { id: 'cat_general_features', name: 'General Features', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature classified under General features.' },
  { id: 'cat_combat_features', name: 'Combat Features', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature classified under Combat features.' },
  { id: 'cat_ability_features', name: 'Ability Features', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature classified under Ability features.' },
  { id: 'cat_discipline_features', name: 'Discipline Features', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature classified under Discipline features.' },
  { id: 'cat_karma_features', name: 'Karma Features', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature classified under Karma features.' },
  { id: 'cat_skill_features', name: 'Skill Features', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature classified under Skill features.' },
  { id: 'cat_special_features', name: 'Special Features', category: 'Feature Groups', group: 'groups', type: 'Category Group', isCategoryGroup: true, cp: 3, description: 'Operator may choose any feature classified under Special features.' }
];

const normalizeFeatureCategoryName = (rawVal) => {
  const clean = String(rawVal || '').trim().toLowerCase();
  if (!clean) return 'General';
  if (clean === 'category group' || clean === 'feature groups' || clean === 'groups') return 'Feature Groups';
  if (clean.startsWith('abil')) return 'Ability';
  if (clean.startsWith('comb')) return 'Combat';
  if (clean.startsWith('disc') || clean.startsWith('meta')) return 'Discipline';
  if (clean.startsWith('karm')) return 'Karma';
  if (clean.startsWith('skil')) return 'Skill';
  if (clean.startsWith('spec') || clean.startsWith('exot')) return 'Special';
  return 'General';
};

/**
 * Builds a clean, deduplicated, category-normalized Features catalog merging canonical 1.08 features
 * with live Omnicortex dbFeatures.
 */
export const buildNormalizedFeaturesCatalog = (dbFeatures = [], { includeFeatureGroups = false } = {}) => {
  const seenNames = new Set();
  const result = [];

  if (includeFeatureGroups) {
    for (const grp of CANONICAL_FEATURE_GROUP_ITEMS) {
      seenNames.add(grp.name.toLowerCase());
      result.push({ ...grp });
    }
  }

  // 1. Seed all authoritative canonical features first
  for (const canon of DEFAULT_FEATURES) {
    const key = String(canon.name || '').trim().toLowerCase();
    if (!key || seenNames.has(key)) continue;
    seenNames.add(key);
    result.push({
      ...canon,
      category: normalizeFeatureCategoryName(canon.category || canon.type)
    });
  }

  // 2. Append any genuinely custom user-created features from dbFeatures
  const rawList = Array.isArray(dbFeatures) ? dbFeatures : [];
  for (const raw of rawList) {
    if (!raw || typeof raw !== 'object') continue;
    if (raw.type === 'Category Group' || raw.isCategoryGroup) {
      const grpName = String(raw.name || raw.id || '').trim();
      if (grpName && !seenNames.has(grpName.toLowerCase())) {
        seenNames.add(grpName.toLowerCase());
        result.push({
          ...raw,
          name: grpName,
          category: 'Feature Groups',
          group: 'groups',
          type: 'Category Group',
          isCategoryGroup: true
        });
      }
      continue;
    }
    const enriched = getEnrichedFeatureData(raw);
    if (!enriched || !enriched.name) continue;
    const key = enriched.name.trim().toLowerCase();
    if (seenNames.has(key)) continue;
    seenNames.add(key);
    result.push({
      ...enriched,
      category: normalizeFeatureCategoryName(enriched.category || enriched.type)
    });
  }

  return result;
};
`;

  fs.writeFileSync(targetFile, outputCode, 'utf8');
  console.log(`Successfully synced ${featuresList.length} canonical features to: ${targetFile}`);
}

syncFeatures();
