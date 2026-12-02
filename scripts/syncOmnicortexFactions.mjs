import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const factionsDir = path.join(projectRoot, 'src', 'data', 'omnicortex', 'factions');
const targetFile = path.join(projectRoot, 'src', 'data', 'factionsData.js');

function syncFactions() {
  if (!fs.existsSync(factionsDir)) {
    console.error(`Factions directory not found at: ${factionsDir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(factionsDir).filter(f => f.endsWith('.md')).sort();
  console.log(`Found ${files.length} faction markdown files in ${factionsDir}`);

  const factionsList = [];

  for (const file of files) {
    const fullPath = path.join(factionsDir, file);
    const content = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(content);
    const data = parsed.data || {};
    const body = (parsed.content || '').trim();

    const id = data.id || file.replace(/\.md$/, '');
    const name = data.name || data.title || id;

    const recFeatures = Array.isArray(data.recommended_features) ? data.recommended_features : (Array.isArray(data.features) ? data.features : []);
    const bonusFeats = Array.isArray(data.bonus_features) ? data.bonus_features : (recFeatures.length > 0 ? [recFeatures[0]] : []);

    const recSpecies = Array.isArray(data.recommended_species) ? data.recommended_species : [];
    const recOrigins = Array.isArray(data.recommended_origins) ? data.recommended_origins : [];
    const recOccupations = Array.isArray(data.recommended_occupations) ? data.recommended_occupations : [];
    const keywords = typeof data.keywords === 'string' ? data.keywords.trim() : (Array.isArray(data.keywords) ? data.keywords.join(', ') : '');
    const negativeKeywords = typeof data.negative_keywords === 'string' ? data.negative_keywords.trim() : (Array.isArray(data.negative_keywords) ? data.negative_keywords.join(', ') : '');

    const skillPkg = Array.isArray(data.skill_package) ? data.skill_package : (data.skill_package ? [data.skill_package] : []);
    const recSkills = Array.isArray(data.recommended_skills) && data.recommended_skills.length > 0
      ? data.recommended_skills
      : skillPkg.map(s => String(s).replace(/\s*\([+-]\d+\).*$/, '').replace(/:\s*[+-]\d+.*$/, '').trim()).filter(Boolean);

    const techLevel = data.tech_level !== undefined && data.tech_level !== null && data.tech_level !== '' ? String(data.tech_level) : '3';
    const metaLevel = data.meta_level !== undefined && data.meta_level !== null && data.meta_level !== '' ? String(data.meta_level) : '0';
    const wealthModifier = data.wealth_modifier !== undefined && data.wealth_modifier !== null && data.wealth_modifier !== '' ? String(data.wealth_modifier) : '0';
    const wsMatch = wealthModifier.match(/[+-]?\d+/);
    const wsModifier = data.ws_modifier !== undefined ? Number(data.ws_modifier) : (wsMatch ? Number(wsMatch[0]) : 0);
    const factionTraits = Array.isArray(data.traits) && data.traits.length > 0
      ? data.traits
      : (Array.isArray(data.faction_traits) ? data.faction_traits : []);

    const factionObj = {
      id,
      ...(data.v6_id ? { v6_id: data.v6_id } : {}),
      ...(data.queue_id ? { queue_id: data.queue_id } : {}),
      name,
      ...(data.v6_name ? { v6_name: data.v6_name } : {}),
      ...(data.title ? { title: data.title } : {}),
      ...(data.designation ? { designation: data.designation } : {}),
      ...(data.colloquialisms ? { colloquialisms: data.colloquialisms } : {}),
      category: 'factions',
      faction_type: data.faction_type || 'Major Polity',
      archetype: data.archetype || '',
      driving_mandate: data.driving_mandate || '',
      ...(data.motto ? { motto: data.motto } : {}),
      symbol_sigil: data.symbol_sigil || '',
      capital_world: data.capital_world || '',
      tech_level: techLevel,
      meta_level: metaLevel,
      tl: techLevel,
      ml: metaLevel,
      ...(data.tl_ml_note ? { tl_ml_note: data.tl_ml_note } : {}),
      wealth_modifier: wealthModifier,
      ws_modifier: wsModifier,
      ...(data.wealth_note ? { wealth_note: data.wealth_note } : {}),
      prominent_species: data.prominent_species || '',
      typical_archetypes: Array.isArray(data.typical_archetypes) ? data.typical_archetypes : [],
      skill_package: skillPkg,
      free_skill_ranks: data.free_skill_ranks ?? 20,
      free_background_traits: data.free_background_traits ?? 2,
      traits: factionTraits,
      faction_traits: factionTraits,
      ...(data.faction_traits_raw ? { faction_traits_raw: data.faction_traits_raw } : {}),
      recommended_feature_discount_cp: data.recommended_feature_discount_cp ?? 1,
      recommended_skills: recSkills,
      recommended_species: recSpecies,
      recommended_origins: recOrigins,
      recommended_occupations: recOccupations,
      recommended_features: recFeatures,
      features: recFeatures,
      bonus_features: bonusFeats,
      keywords,
      negative_keywords: negativeKeywords,
      ...(data.core_beliefs ? { core_beliefs: data.core_beliefs } : {}),
      ...(data.social_structure ? { social_structure: data.social_structure } : {}),
      ...(data.outsider_view ? { outsider_view: data.outsider_view } : {}),
      ...(data.law_order ? { law_order: data.law_order } : {}),
      ...(data.government_type ? { government_type: data.government_type } : {}),
      ...(data.leadership ? { leadership: data.leadership } : {}),
      ...(data.succession ? { succession: data.succession } : {}),
      ...(data.primary_exports ? { primary_exports: data.primary_exports } : {}),
      ...(data.economic_model ? { economic_model: data.economic_model } : {}),
      ...(data.military_doctrine ? { military_doctrine: data.military_doctrine } : {}),
      ...(data.design_language ? { design_language: data.design_language } : {}),
      ...(data.social_strengths ? { social_strengths: data.social_strengths } : {}),
      ...(data.social_weaknesses ? { social_weaknesses: data.social_weaknesses } : {}),
      description: data.description || '',
      costs: data.costs || { cp: 0, bp: 0, credits: 0, nodes: 0, sockets: 0, strain: 0, focus: 0, ap: 0 },
      modifiers: Array.isArray(data.modifiers) ? data.modifiers : [],
      modifications: Array.isArray(data.modifications) ? data.modifications : [],
      critical_details: data.critical_details || { score: '', effect: [], success_effect: [], failure_effect: [] },
      sockets: data.sockets || { max: 0, used: 0, tier: 'Socket', allocated: [] },
      faction_classification: data.faction_classification || 'Faction Template',
      body
    };

    factionsList.push(factionObj);
  }

  factionsList.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  const outputCode = `/**
 * Canonical Factions Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/factions/
 * Total Factions: ${factionsList.length}
 */

export const DEFAULT_FACTIONS = ${JSON.stringify(factionsList, null, 2)};

export const getFactionById = (id) => DEFAULT_FACTIONS.find(f => f.id === id);
`;

  fs.writeFileSync(targetFile, outputCode, 'utf8');
  console.log(`Successfully synced ${factionsList.length} canonical factions to: ${targetFile}`);
}

syncFactions();
