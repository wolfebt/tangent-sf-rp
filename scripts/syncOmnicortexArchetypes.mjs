import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';
import {
  ARCHETYPE_SPHERES,
  ARCHETYPE_SCALING_RULES,
  DEFAULT_ARCHETYPES,
  CANONICAL_SPHERES
} from '../src/data/archetypesData.js';
import {
  extractCanonicalArchetypesFromDivision,
  normalizeArchetypeRecommendedSkills,
  parseSignatureFeaturesCatalog
} from './lib/parseArchetypeV6Doc.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const archetypesDir = path.join(projectRoot, 'src', 'data', 'omnicortex', 'archetypes');
const gameRulesArchetypesDir = path.join(projectRoot, 'docs', 'game_rules', 'operator', 'archetypes');
const targetFile = path.join(projectRoot, 'src', 'data', 'archetypesData.js');

const DIVISION_RULE_DOCS = [
  { path: 'operator/archetypes/1.02.Sentinels', file: '1.02.Sentinels.md', queue_id: 'Q-016' },
  { path: 'operator/archetypes/1.02.Operatives', file: '1.02.Operatives.md', queue_id: 'Q-017' },
  { path: 'operator/archetypes/1.02.Visionaries', file: '1.02.Visionaries.md', queue_id: 'Q-018' },
  { path: 'operator/archetypes/1.02.Savants', file: '1.02.Savants.md', queue_id: 'Q-019' }
];

function extractFlavorAndQuoteFromBody(body) {
  let flavor = '';
  let quote = '';
  const lines = String(body || '').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    const quoteMatch = line.match(/^>?\s*[_*]"(.+)"[_*]\s*$/) || line.match(/^>\s*"(.+)"\s*$/);
    if (quoteMatch && !quote) {
      quote = `"${quoteMatch[1]}"`;
      continue;
    }
    const italicBlockMatch = line.match(/^>\s*\*(.+)\*\s*$/);
    if (italicBlockMatch && !flavor && !italicBlockMatch[1].startsWith('"')) {
      flavor = italicBlockMatch[1].trim();
    }
  }
  return { flavor, quote };
}

function hydrateMarkdownFilesFromV6(existingByName) {
  const sfPath = path.join(gameRulesArchetypesDir, '1.02.SignatureFeatures.md');
  const sfText = fs.existsSync(sfPath) ? fs.readFileSync(sfPath, 'utf8') : '';
  const sigFeatureMap = parseSignatureFeaturesCatalog(sfText);

  const v6ByLegacyId = new Map();
  for (const docSpec of DIVISION_RULE_DOCS) {
    const fullDocPath = path.join(gameRulesArchetypesDir, docSpec.file);
    if (!fs.existsSync(fullDocPath)) {
      throw new Error(`Missing canonical archetype doc: ${fullDocPath}`);
    }
    const entry = {
      meta: { canonical_path: docSpec.path, queue_id: docSpec.queue_id, gdoc_id: '' },
      text: fs.readFileSync(fullDocPath, 'utf8')
    };
    const recs = extractCanonicalArchetypesFromDivision(entry, {
      legacyByName: existingByName,
      sigFeatureMap
    });
    for (const rec of recs) {
      const legacyId = rec.v5_id;
      if (legacyId) {
        v6ByLegacyId.set(legacyId, { ...rec, queue_id: docSpec.queue_id });
      }
    }
  }

  const files = fs.readdirSync(archetypesDir).filter((f) => f.endsWith('.md')).sort();
  let updatedCount = 0;

  for (const file of files) {
    const fullPath = path.join(archetypesDir, file);
    const parsed = matter(fs.readFileSync(fullPath, 'utf8'));
    const data = parsed.data || {};
    const id = data.id || file.replace(/\.md$/, '');
    const v6 = v6ByLegacyId.get(id);
    if (!v6) {
      console.warn(`[--from-v6] No v6 match for local file ${file} (id=${id})`);
      continue;
    }

    const v6IdSlug = `archetype_${v6.name.toLowerCase().replace(/['’"]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')}`;
    const frontmatter = {
      id,
      v6_id: v6IdSlug,
      archetype_number: v6.archetype_number,
      queue_id: v6.queue_id,
      name: v6.name,
      division: v6.division,
      sphere: v6.sphere,
      category: 'archetypes',
      is_optional_guidance: true,
      cp: 80,
      cp_chassis: 80,
      bp_chassis: 80,
      core_concept: v6.core_concept,
      primary_attribute: v6.primary_attribute,
      secondary_attribute: v6.secondary_attribute,
      key_attributes: v6.key_attributes,
      recommended_occupations: v6.recommended_occupations,
      recommended_origins: v6.recommended_origins,
      recommended_factions: v6.recommended_factions,
      recommended_species: v6.recommended_species,
      ...(Array.isArray(v6.faction_subdivisions) && v6.faction_subdivisions.length > 0
        ? { faction_subdivisions: v6.faction_subdivisions }
        : {}),
      essential_skills: v6.essential_skills,
      supporting_skills: v6.supporting_skills,
      recommended_skills: v6.recommended_skills,
      signature_features: v6.signature_features,
      signature_traits: v6.signature_traits,
      traits: v6.traits,
      signature_features_detail: v6.signature_features_detail,
      recommended_features: v6.recommended_features,
      tactical_role: v6.tactical_role,
      summary: v6.summary,
      flavor: v6.flavor,
      quote: v6.quote,
      description: v6.description,
      costs: { cp: 80, bp: 80 },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : [],
      keywords: data.keywords || v6.keywords || '',
      negative_keywords: data.negative_keywords || v6.negative_keywords || ''
    };

    const nextContent = matter.stringify(`${v6.body}\n`, frontmatter);
    fs.writeFileSync(fullPath, nextContent, 'utf8');
    updatedCount++;
  }

  console.log(`Hydrated ${updatedCount} archetype markdown files from v6.309 SSOT.`);
}

function syncArchetypes() {
  if (!fs.existsSync(archetypesDir)) {
    console.error(`Archetypes directory not found at: ${archetypesDir}`);
    process.exit(1);
  }

  const fromV6 = process.argv.includes('--from-v6');
  const existingOrder = new Map();
  const existingMap = new Map();
  const existingByName = new Map();
  (DEFAULT_ARCHETYPES || []).forEach((arch, idx) => {
    if (arch && arch.id) {
      existingMap.set(arch.id, arch);
      existingOrder.set(arch.id, idx);
    }
    if (arch && arch.name) {
      existingByName.set(String(arch.name).toLowerCase().trim(), arch);
    }
  });

  if (fromV6) {
    hydrateMarkdownFilesFromV6(existingByName);
  }

  const files = fs.readdirSync(archetypesDir).filter((f) => f.endsWith('.md')).sort();
  console.log(`Found ${files.length} archetype markdown files in ${archetypesDir}`);

  const updatedArchetypes = [];

  for (const file of files) {
    const fullPath = path.join(archetypesDir, file);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || file.replace(/\.md$/, '');
    const existing = existingMap.get(id) || {};
    const extracted = extractFlavorAndQuoteFromBody(body);

    const primaryAttr = data.primary_attribute || existing.primary_attribute || 'Strength';
    const secondaryAttr = data.secondary_attribute || existing.secondary_attribute || 'Agility';
    const summary = data.summary || existing.summary || '';
    const flavor = data.flavor || extracted.flavor || existing.flavor || '';
    const quote = data.quote || extracted.quote || existing.quote || '';
    const essentialSkills = Array.isArray(data.essential_skills)
      ? data.essential_skills
      : (existing.essential_skills || []);
    const supportingSkills = Array.isArray(data.supporting_skills)
      ? data.supporting_skills
      : (existing.supporting_skills || []);
    const sigFeatures = Array.isArray(data.signature_features)
      ? data.signature_features
      : (Array.isArray(data.signature_traits) ? data.signature_traits : (existing.signature_features || []));
    const sigTraits = Array.isArray(data.signature_traits) ? data.signature_traits : sigFeatures;
    const traits = Array.isArray(data.traits) ? data.traits : sigTraits;

    const keywords = typeof data.keywords === 'string'
      ? data.keywords.trim()
      : (Array.isArray(data.keywords) ? data.keywords.join(', ') : (existing.keywords || ''));
    const negativeKeywords = typeof data.negative_keywords === 'string'
      ? data.negative_keywords.trim()
      : (Array.isArray(data.negative_keywords) ? data.negative_keywords.join(', ') : (existing.negative_keywords || ''));

    let resolvedDesc = data.description || existing.description || summary;
    if (resolvedDesc && flavor && !resolvedDesc.includes(flavor)) {
      const parts = [resolvedDesc];
      if (flavor) parts.push(`*${flavor}*`);
      if (quote) parts.push(`_${quote}_`);
      resolvedDesc = parts.join('\n\n');
    }

    const v6IdSlug = data.v6_id
      || existing.v6_id
      || `archetype_${(data.name || existing.name || id).toLowerCase().replace(/['’"]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '')}`;

    const archObj = {
      ...existing,
      ...data,
      id,
      v6_id: v6IdSlug,
      archetype_number: data.archetype_number ?? existing.archetype_number ?? 0,
      division: data.division || existing.division || '',
      name: data.name || existing.name || id,
      sphere: data.sphere || existing.sphere || 'Sentinels (The Stabilizers)',
      summary,
      flavor,
      quote,
      core_concept: data.core_concept || existing.core_concept || '',
      recommended_species: Array.isArray(data.recommended_species) ? data.recommended_species : (existing.recommended_species || []),
      recommended_occupations: Array.isArray(data.recommended_occupations) ? data.recommended_occupations : (existing.recommended_occupations || []),
      recommended_origins: Array.isArray(data.recommended_origins) ? data.recommended_origins : (existing.recommended_origins || []),
      recommended_factions: Array.isArray(data.recommended_factions) ? data.recommended_factions : (existing.recommended_factions || []),
      ...(Array.isArray(data.faction_subdivisions) && data.faction_subdivisions.length > 0 ? { faction_subdivisions: data.faction_subdivisions } : {}),
      primary_attribute: primaryAttr,
      secondary_attribute: secondaryAttr,
      key_attributes: data.key_attributes || existing.key_attributes || `${primaryAttr} (Primary), ${secondaryAttr} (Secondary).`,
      essential_skills: essentialSkills,
      supporting_skills: supportingSkills,
      recommended_skills: normalizeArchetypeRecommendedSkills(
        Array.isArray(data.recommended_skills) && data.recommended_skills.length > 0
          ? data.recommended_skills
          : essentialSkills
      ),
      signature_features: sigFeatures,
      signature_traits: sigTraits,
      traits,
      signature_features_detail: Array.isArray(data.signature_features_detail)
        ? data.signature_features_detail
        : (existing.signature_features_detail || []),
      recommended_features: Array.isArray(data.recommended_features) ? data.recommended_features : (existing.recommended_features || []),
      tactical_role: data.tactical_role || existing.tactical_role || '',
      category: 'archetypes',
      is_optional_guidance: data.is_optional_guidance ?? true,
      cp: data.cp ?? data.cp_chassis ?? 80,
      bp_chassis: data.bp_chassis ?? data.cp_chassis ?? existing.bp_chassis ?? 80,
      cp_chassis: data.cp_chassis ?? data.bp_chassis ?? existing.cp_chassis ?? 80,
      description: resolvedDesc,
      body,
      full_text: data.full_text || body || existing.full_text || '',
      keywords,
      negative_keywords: negativeKeywords,
      costs: data.costs || existing.costs || { cp: 80, bp: 80 },
      modifiers: Array.isArray(data.modifiers) && data.modifiers.length > 0 ? data.modifiers : (existing.modifiers || [])
    };

    updatedArchetypes.push(archObj);
  }

  updatedArchetypes.sort((a, b) => {
    const idxA = existingOrder.has(a.id) ? existingOrder.get(a.id) : 9999;
    const idxB = existingOrder.has(b.id) ? existingOrder.get(b.id) : 9999;
    if (idxA !== idxB) return idxA - idxB;
    return (a.name || '').localeCompare(b.name || '');
  });

  const jsContent = `/**
 * Canonical ${updatedArchetypes.length} Archetypes for Tangent Science Fantasy Roleplaying Game (SFF RPG)
 * Auto-generated from src/data/omnicortex/archetypes/ (1.02 ARCHETYPES.md)
 * Chassis Allocation Formula: 80 CP (+3 Primary, +2 Secondary, 4 Trained + 6 Novice skills, Signature Traits @ 1 CP)
 */

export const ARCHETYPE_SPHERES = ${JSON.stringify(ARCHETYPE_SPHERES, null, 2)};

export const ARCHETYPE_SCALING_RULES = ${JSON.stringify(ARCHETYPE_SCALING_RULES, null, 2)};

export const DEFAULT_ARCHETYPES = ${JSON.stringify(updatedArchetypes, null, 2)};

export const CANONICAL_SPHERES = ${JSON.stringify(CANONICAL_SPHERES, null, 2)};

export const getGroupedArchetypes = (archetypesList = DEFAULT_ARCHETYPES) => {
  const list = (Array.isArray(archetypesList) && archetypesList.length > 0) ? archetypesList : DEFAULT_ARCHETYPES;
  const groups = {
    'Sentinels (The Stabilizers)': [],
    'Operatives (The Artisans)': [],
    'Visionaries (The Idealists)': [],
    'Savants (The Rationals)': []
  };
  const otherGroup = [];

  list.forEach(arch => {
    const rawSphere = (arch.sphere || arch.category || '').toLowerCase();
    const matched = CANONICAL_SPHERES.find(s => s.keywords.some(k => rawSphere.includes(k)));
    if (matched) {
      groups[matched.name].push(arch);
    } else {
      otherGroup.push(arch);
    }
  });

  Object.keys(groups).forEach(sphereName => {
    groups[sphereName].sort((a, b) => (a.name || a.title || '').localeCompare(b.name || b.title || ''));
  });
  otherGroup.sort((a, b) => (a.name || a.title || '').localeCompare(b.name || b.title || ''));

  const result = Object.entries(groups).filter(([_, items]) => items.length > 0);
  if (otherGroup.length > 0) {
    result.push(['Other Archetypes', otherGroup]);
  }
  return result;
};
`;

  fs.writeFileSync(targetFile, jsContent, 'utf8');
  console.log(`Successfully synchronized ${updatedArchetypes.length} archetypes (with full Markdown body) to ${targetFile}!`);
}

syncArchetypes();
