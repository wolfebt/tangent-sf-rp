/**
 * ════════════════════════════════════════════════════════════════════════════════
 * CODEX PROMPT & SCHEMA REGISTRY — TANGENT SF RP / OMNICORTEX
 * Authoritative system prompts, JSON schemas, heuristics, and validation rules
 * for the 14 canonical Omnicortex database ingestion datasets.
 * ════════════════════════════════════════════════════════════════════════════════
 */

import { 
  Users, 
  Sparkles, 
  BookOpen, 
  AlertOctagon, 
  Building, 
  Briefcase, 
  Zap, 
  Cpu, 
  Package, 
  Crosshair, 
  Shield, 
  Bot, 
  Building2, 
  HelpCircle,
  Compass,
  UserCheck,
  Flame,
  Scale,
  Globe,
  Dna
} from 'lucide-react';
import { TANGENT_AXIOMS_FULL, SSOT_VERSION } from '../../constants/tangentCanonicalAxioms.ts';

/**
 * Shared immutable KV-cached system preamble for all 35 Codex dataset ingestion prompts (SSOT v6.310).
 */
export const CODEX_INGESTION_SYSTEM_PREAMBLE = `${TANGENT_AXIOMS_FULL}

[CODEX INGESTION & DUAL-KEY COMPATIBILITY RULES (SSOT v${SSOT_VERSION})]:
- Output strictly valid raw JSON with zero conversational wrappers, zero LaTeX ($...$), and zero ASCII-36 currency symbols (write Credits, Cr, MCr, BCr).
- Emit canonical v6.310 field names alongside dual-key read aliases where requested: cp + costs.bp, craft_cr + craft_dc, penetration + ap, max_agi + max_dex, armor_domain + field_dr + shield_mp, and 9-digit twp + uwp.
- Visual prompts must adhere exclusively to 00.03 HI-FI INK (<4,000 chars, lowercase void black, zero 8k/16k/photorealism outside negative_keywords).`;

/**
 * Strips LaTeX math notation ($...$ or $$...$$) and replaces with plain text.
 */
export function sanitizeMathAndMarkdown(text) {
  if (typeof text !== 'string') return text;
  return text
    // Replace display math $$...$$
    .replace(/\$\$(.*?)\$\$/g, '$1')
    // Replace inline math $...$
    .replace(/\$(.*?)\$/g, '$1')
    // Strip bold/italic markdown markers inside text values
    .replace(/\*\*\*(.*?)\*\*\*/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/_(.*?)_/g, '$1')
    // Clean trailing/leading spaces
    .trim();
}

/**
 * Recursively sanitizes strings in an object or array to ensure no LaTeX math or markdown formatting leaks in.
 */
export function sanitizePayloadStrings(data) {
  if (data === null || data === undefined) return null;
  if (typeof data === 'string') {
    return sanitizeMathAndMarkdown(data);
  }
  if (Array.isArray(data)) {
    return data.map(item => sanitizePayloadStrings(item));
  }
  if (typeof data === 'object') {
    const cleaned = {};
    for (const [key, value] of Object.entries(data)) {
      cleaned[key] = sanitizePayloadStrings(value);
    }
    return cleaned;
  }
  return data;
}

export const OMNICORTEX_DATASETS = [
  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT A: SPECIES PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'species',
    code: 'PROMPT A',
    label: 'Species & Sub-Species',
    matrixId: 'species',
    targetCollection: 'species',
    icon: Users,
    color: '#10b981',
    description: 'Parse raw species and sub-species text into self-contained, structured Firestore JSON documents with embedded parent taxon lore.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SPECIES PARSER

**ROLE:** You are an expert data engineer, systems architect, and RPG archivist for the Tangent Science Fantasy Roleplaying Game (SFF RPG). Your task is to parse raw species and sub-species documentation into self-contained, canonical JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text and output ONLY a valid JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Common name of the specific sub-species, e.g., 'Dar' or 'Celestine')",
    "title": "String (Formal cultural or caste title, e.g., 'Dar (Auluran Hunter Caste)')",
    "parent_species": "String (Exact canonical lineage: 'Aeld (Elven Bloodlines)', 'Asi (Fey Lineages)', 'Aulurans (Cat Folk)', 'Humans (Gen-E)', 'Humans (Variants)', 'Independent Xenotypes', 'Kannid', 'Kitin (Genomatrix Collective)', 'Orll', 'Progenitors (Ancients)', 'Sha\\'Nor (Void Lineages)', 'Synthetics (Artificial Lifeforms)')",
    "description": "String (1-2 sentence elevator pitch of the species)",
    "stigma": "String (Reaction penalty, e.g., 'Xeno (-2)' or 'None')",
    "homeworld": "String (Origin planet or habitat, e.g., 'Aulura Prime')",
    "tech_level": 3,
    "meta_level": 1,
    "prerequisite": ["String (Any prerequisite or racial requirements)"],
    "type": ["species_type-humanoid"],
    "size": ["species_size-medium"],
    "movement": ["species_movement-bipedal"],
    "trait": ["String (Array of unique physiological trait names or IDs)"],
    "costs": {
      "bp": 25
    },
    "modifiers": [
      { "target": "Agility", "type": "attribute", "value": 1, "mode": "inherent" },
      { "target": "Any Attribute", "type": "attribute", "value": 1, "mode": "bonus_pool" },
      { "target": "Martial Arts", "type": "skill", "value": 1, "mode": "inherent" },
      { "target": "General Skill Pool", "type": "skill", "value": 5, "mode": "bonus_pool" },
      { "target": "Climber", "type": "feature", "value": 1, "mode": "inherent" },
      { "target": "Apex Predator", "type": "feature", "value": 1, "mode": "choice_pool" }
    ],
    "body": "Markdown String (Comprehensive history, biology, culture, visual semiotics, and caste role. Self-contained; must embed parent taxon context)",
    "note": "String (Architect rules notes or null)",
    "recommended_factions": ["String (Array of recommended faction names or IDs for operator & AI guidance)"],
    "recommended_origins": ["String (Array of recommended origin names or IDs for operator & AI guidance)"],
    "recommended_occupations": ["String (Array of recommended occupation names or IDs for operator & AI guidance)"],
    "recommended_skills": ["String (Array of recommended inherent or cultural skill names or IDs for operator & AI guidance)"],
    "recommended_features": ["String (Array of recommended trait or feature names or IDs for operator & AI guidance)"],
    "keywords": "String (Comma-separated thematic keywords and directives for operator and AI guidance)",
    "negative_keywords": "String (Comma-separated negative constraints and railguards for operator and AI guidance)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Self-Contained Records:** Embed the parent species' foundational history and biology directly into the body field so the sub-species requires zero database joins.
2. **Numeric Types & CP Mapping:** tech_level, meta_level, and costs.bp MUST be numbers, never strings (canonical Character Point [CP] cost is stored in the Firestore 'costs.bp' key).
3. **Structured Modifiers:** Dissect '+1 Agility, +1 Int, +5 Skills' into structured objects in modifiers. Valid types: attribute, skill, feature, discipline, combat. Valid modes: inherent, bonus_pool, choice_pool, recommended.
4. **No LaTeX:** Do not use $ or $$. Write standard text formulas.
5. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW SPECIES TEXT HERE]`,
    expectedKeys: [
      'name', 'title', 'parent_species', 'description', 'stigma', 'homeworld',
      'tech_level', 'meta_level', 'prerequisite', 'type', 'size', 'movement',
      'trait', 'costs', 'modifiers', 'body', 'note',
      'recommended_factions', 'recommended_origins', 'recommended_occupations',
      'recommended_skills', 'recommended_features', 'keywords', 'negative_keywords'
    ],
    sampleItem: {
      name: "Dar",
      title: "Dar (Auluran Hunter Caste)",
      parent_species: "Aulurans",
      description: "Feline, arboreal, and biologically sophisticated hunters and scouts wielding living symbiote weapons and prehensile limbs with lethal grace.",
      stigma: "Xeno (-2)",
      homeworld: "Aulura Prime",
      tech_level: 3,
      meta_level: 1,
      prerequisite: [],
      type: ["species_type-humanoid"],
      size: ["species_size-medium"],
      movement: ["species_movement-bipedal"],
      trait: ["Low Light Vision", "Prehensile Tail", "Natural Weapons"],
      costs: {
        bp: 25
      },
      modifiers: [
        { target: "Agility", type: "attribute", value: 1, mode: "inherent" },
        { target: "Any Attribute", type: "attribute", value: 1, mode: "bonus_pool" },
        { target: "Martial Arts", type: "skill", value: 1, mode: "inherent" },
        { target: "General Skill Pool", type: "skill", value: 5, mode: "bonus_pool" },
        { target: "Climber", type: "feature", value: 1, mode: "inherent" },
        { target: "Apex Predator", type: "feature", value: 1, mode: "choice_pool" }
      ],
      body: "### Biology & Heritage\nThe Dar are an agile hunter sub-species of the Auluran taxon. Covered in fine short fur with elongated ears and reflective tapetum lucidum eyes, they excel in three-dimensional environments...",
      note: "Auluran base traits are natively embedded into the chassis.",
      recommended_factions: ["Auluran Pride Fleet", "Free Trade Consortium"],
      recommended_origins: ["Aulura Prime Arboreal Canopy", "Deep Rim Outpost"],
      recommended_occupations: ["Hunter-Scout", "Pathfinder"],
      recommended_skills: ["Acrobatics", "Stealth", "Survival"],
      recommended_features: ["Night Sight", "Fleet of Foot"],
      keywords: "feline, agile, symbiote, stealth, arboreal",
      negative_keywords: "heavy armor, aquatic, brute force, cybernetics"
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT B: FEATURE PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'features',
    code: 'PROMPT B',
    label: 'Features',
    matrixId: 'features',
    targetCollection: 'features',
    icon: Sparkles,
    color: '#8b5cf6',
    description: 'Parse raw rulebook features, feats, perks, and mechanical traits into structured JSON documents with costs and mechanics.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX FEATURE PARSER

**ROLE:** You are an expert data engineer and RPG rules architect for Tangent SFF RPG. Your task is to parse raw rulebook features (feats/perks) into strict, canonical JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided feature text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the feature)",
    "type": "String (Exact enum: 'ability', 'combat', 'meta', 'general', 'karma', 'skill', 'exotic', 'Special Ability')",
    "description": "String (Flavorful description and thematic narrative)",
    "tech_level": 0,
    "meta_level": 0,
    "recommended_tl": ["String (Recommended operational Tech Levels, e.g. 'TL 1', 'TL 2', 'TL 3')"],
    "recommended_ml": ["String (Recommended operational Meta Levels, e.g. 'ML 0')"],
    "keywords": "String (Comma-separated thematic keywords and directives for operator and AI guidance)",
    "negative_keywords": "String (Comma-separated negative constraints and railguards for operator and AI guidance)",
    "prerequisite": ["String (Required attributes, skills, features, or level)"],
    "costs": {
      "bp": 5,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [
      { "target": "Target Name", "type": "feature", "value": 1, "mode": "inherent" }
    ],
    "mechanic": "String (Precise mechanical game rules, roll triggers, DCs, and dice formulas)",
    "note": "String or null (Architect notes, edge cases, stacking rules)",
    "multi": false,
    "staged": false
  }
]

**PARSING HEURISTICS & RULES:**
1. **Boolean Flags:**
   - If marked "[Multiple]", set "multi": true. Otherwise false.
   - If marked "[Ranked]" or "[Staged]", set "staged": true. Otherwise false.
2. **Data Separation:** Flavor belongs in description. Exact tabletop mechanics belong in mechanic.
3. **BP Cost:** Map point costs into costs.bp.
4. **No LaTeX:** Dice expressions must be plain text (e.g. 2d10+4).
5. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW FEATURE TEXT HERE]`,
    expectedKeys: [
      'name', 'type', 'description', 'tech_level', 'meta_level',
      'recommended_tl', 'recommended_ml', 'keywords', 'negative_keywords',
      'prerequisite', 'costs', 'modifiers', 'mechanic', 'note', 'multi', 'staged'
    ],
    sampleItem: {
      name: "Deadeye Focus",
      type: "combat",
      description: "Through rigorous breathing and target synchronization, you steady your aim even amid chaotic crossfire.",
      tech_level: 1,
      meta_level: 0,
      recommended_tl: ["TL 1", "TL 2", "TL 3"],
      recommended_ml: ["ML 0"],
      keywords: "combat, accuracy, aim, ranged, focus",
      negative_keywords: "melee, brute force, primitive",
      prerequisite: ["Ballistic 3+", "Agility 3+"],
      costs: {
        bp: 5,
        credits: 0,
        nodes: 0,
        sockets: 0,
        strain: 0,
        focus: 1,
        ap: 0
      },
      modifiers: [
        { target: "Accuracy", type: "combat", value: 2, mode: "inherent" }
      ],
      mechanic: "When you take the Aim action before firing a ranged weapon, you ignore partial cover penalties and add +2 to the attack roll.",
      note: "Does not stack with Smartlink targeting bonuses.",
      multi: false,
      staged: false
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT C: SKILL PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'skills',
    code: 'PROMPT C',
    label: 'Skills & Proficiencies',
    matrixId: 'skills',
    targetCollection: 'skills',
    icon: BookOpen,
    color: '#3b82f6',
    description: 'Parse raw skill documentation into strict JSON documents with classification, specializations, and mechanics.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SKILL PARSER

**ROLE:** You are an expert data engineer and RPG system archivist for Tangent SFF RPG. Your task is to parse raw skill documentation into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the skill, e.g., 'Acrobatics', 'Astrogation')",
    "type": "String (Exact enum: 'mental', 'physical', 'social', 'combat', 'meta')",
    "subtype": "String or null (Exact enum: 'knowledge', 'vocation', 'manipulation', 'expression', 'archaic', 'modern', 'advanced' or null)",
    "is_specialization": false,
    "base_skill": "String or null (If specialization, name of parent skill, otherwise null)",
    "description": "String (Narrative summary and domain of competence)",
    "recommended_tl": ["String or Number (Recommended Tech Levels, e.g. 'TL 3', 'TL 4')"],
    "recommended_ml": ["String or Number (Recommended Meta Levels, e.g. 'ML 0', 'ML 1')"],
    "tech_level": 0,
    "meta_level": 0,
    "keywords": "String (Positive thematic directives and searchable domain keywords, comma-separated)",
    "negative_keywords": "String (Negative railguards and aspects not recommended, comma-separated)",
    "mechanic": "String (DCs, opposed check procedures, governing attributes, situational mods)",
    "note": "String or null (Common specialties, synergy riders, tool requirements)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Lowercase Enums:** type and subtype MUST be lowercase strings matching the allowed enums.
2. **Specializations:** Set is_specialization: true only if the entry is an explicit sub-branch of an existing parent skill.
3. **Technological & Metaphysical Recommendations:** Extract recommended_tl and recommended_ml as string arrays matching the operational eras and psionic thresholds of the skill.
4. **AI Directives & Railguards:** Extract keywords (adds weight for operator & AI) and negative_keywords (reduces weight / exclusions) as comma-separated strings.
5. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW SKILL TEXT HERE]`,
    expectedKeys: [
      'name', 'type', 'subtype', 'is_specialization', 'base_skill',
      'description', 'recommended_tl', 'recommended_ml', 'tech_level', 'meta_level',
      'keywords', 'negative_keywords', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Astrogation",
      type: "mental",
      subtype: "vocation",
      is_specialization: false,
      base_skill: null,
      description: "Calculation of hyperspace trajectories, gravity well avoidance, and orbital mechanics.",
      recommended_tl: ["TL 3", "TL 4"],
      recommended_ml: ["ML 0"],
      tech_level: 3,
      meta_level: 0,
      keywords: "navigation, spatial, computation, piloting, starship",
      negative_keywords: "primitive, melee, brute force",
      mechanic: "Governing Attribute: Intellect (Logic). Standard CR 15 to compute safe jump coordinates through chartered corridors.",
      note: "Requires navigational computer or star charts."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT D: DISADVANTAGE PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'disadvantages',
    code: 'PROMPT D',
    label: 'Disadvantages & Hindrances',
    matrixId: 'disadvantages',
    targetCollection: 'disadvantages',
    icon: AlertOctagon,
    color: '#ef4444',
    description: 'Parse raw character disadvantages, handicaps, and hindrances into strict JSON documents with CP refunds and negative modifiers.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX DISADVANTAGE PARSER

**ROLE:** You are an expert data engineer and RPG system archivist for Tangent SFF RPG. Your task is to parse raw character disadvantages and hindrances into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the disadvantage)",
    "description": "String (Flavorful description and psychological/physical nature)",
    "tech_level": 0,
    "meta_level": 0,
    "prerequisite": ["String (Mutually exclusive traits or required conditions)"],
    "cp": 10,
    "costs": {
      "bp": -10,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [
      { "target": "Target Name", "type": "disadvantage", "value": -2, "mode": "inherent" }
    ],
    "mechanic": "String (Precise mechanical rules, penalty triggers, roleplay mandates)",
    "note": "String or null (Removability, Architect notes, overcoming conditions)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Refunded Points:** cp is the positive integer value refunded. costs.bp MUST be the negative value (e.g. cp: 10, costs.bp: -10).
2. **Negative Modifiers:** Any penalty applied to rolls or pools should be recorded as a negative value in modifiers.
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW DISADVANTAGE TEXT HERE]`,
    expectedKeys: [
      'name', 'description', 'tech_level', 'meta_level', 'prerequisite',
      'cp', 'costs', 'modifiers', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Cybernetic Rejection",
      description: "Your immune system violently rejects foreign synthetic hardware and neuro-synaptic couplers.",
      tech_level: 0,
      meta_level: 0,
      prerequisite: [],
      cp: 10,
      costs: {
        bp: -10,
        credits: 0,
        nodes: 0,
        sockets: 0,
        strain: 0,
        focus: 0,
        ap: 0
      },
      modifiers: [
        { target: "Max Cyberware Nodes", type: "disadvantage", value: -4, mode: "inherent" }
      ],
      mechanic: "Any cybernetic installation requires an opposed Fortitude check (CR 18) to avoid suffering 2d6 systemic bio-strain.",
      note: "Cannot be taken by Synthetic species."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT E: FACTION PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'factions',
    code: 'PROMPT E',
    label: 'Factions & Polities',
    matrixId: 'factions',
    targetCollection: 'factions',
    icon: Building,
    color: '#10b981',
    description: 'Parse raw faction documentation into comprehensive JSON documents covering the 7 canonical sections: Overview & Themes, Core Identity, Sociological Profile & Governance, Strategic Assets & Military Doctrine, Game Mechanics (20pt Skill Package, Archetypes, 1 CP Discount Features), Visual Synthesis Protocols (HI-FI INK), and Expansion Modules.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX FACTION PARSER

**ROLE:** You are an expert worldbuilding archivist and data engineer for Tangent SFF RPG. Your task is to parse raw faction documentation (from Major Factions, Minor Factions, Polities, or Custom Lore) into strict, comprehensive JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided raw faction text into a JSON array of objects adhering strictly to the canonical 7-section schema below.

**7-SECTION ARCHITECTURAL BREAKDOWN:**
- **Section I. Detailed Faction Description:** Narrative Overview, Key Thematic Pillars, Diplomatic Relationship to Others.
- **Section II. Core Identity:** Official Designation, Colloquialisms, Archetype / Sociological Model, Capital / Key World, Symbol / Sigil, Driving Mandate, Official Motto.
- **Section III. Sociological Profile:** Ideology & Culture (Core Beliefs, Social Structure, View on Outsiders, Law & Order) and Governance (Government Type, Leadership, Succession).
- **Section IV. Strategic Assets:** Economy & Tech (Tech Level 0-5, Meta Level 0-5, Wealth Modifier, Primary Exports, Economic Model) and Military Profile (Combat Doctrine, Key Formations, Naval Assets, Unique Tech/Materials).
- **Section V. Mechanics (Game Data):** Prominent Species, Classification / Faction Type, Faction Skill Package (20 Points Allocation), Typical Archetypes, Recommended Features (1 CP Discount), Bonus Features / Origin & Profession Traits.
- **Section VI. Visual Synthesis Protocols (HI-FI INK):** Setting Style (SETTING STYLE), Context & Color Palette (CONTEXT), Lighting & Atmospheric Mood (ATMOSPHERE), HI-FI INK AI Image Generation Prompt.
- **Section VII. Expansion Modules (Optional):** Scene Vignettes, Sub-Factions, Key Locations, Vehicular Assets, Architect Campaign Hooks & Secrets.

**JSON SCHEMA:**
[
  {
    "name": "String (Official Designation / Faction Name)",
    "faction_type": "String (Exact enum: 'Major Galactic Power', 'Major Polity', 'Minor Polity', 'Corporate Syndicate', 'Sovereign Clan / Kingdom', 'Independent / Frontier', 'Religious / Cult Splinter', 'Criminal Syndicate / Cartel', 'Planetary Government')",
    "prominent_species": "String (Primary species / genotypes, e.g. 'Humans (Hardened Frontier Genotype)', 'Draconic Descendants', 'Premian / Transhuman', 'Auluran')",
    "capital_world": "String (Capital world, seat of power, or key star system, e.g. 'Copia (The Gilded Heart)', 'Draconis')",
    "archetype": "String (Sociological model / philosophy, e.g. 'Frontier Industrialists / Kleptocratic Republic', 'Feudal Technocracy / Space Monarchy', 'High-Tech Cyberocracy')",
    "key_themes": "String (Comma-separated thematic pillars, e.g. 'Frontier Industrialists, Kleptocracy, Grid vs. Wealth, Used Future, Penal Legions')",
    "relationship_to_others": "String (Diplomatic stance, rivalries, alliances, and foreign relations)",
    "description": "String (High-level narrative overview and thematic summary)",
    "colloquialisms": "String (In-universe slang and common designations, e.g. 'The Free Colonies / The Frontier')",
    "symbol_sigil": "String (Description of emblem, crest, heraldry, or banners, e.g. 'The Silver Star (Marshals) / The Cog and Wheat (Copia)')",
    "driving_mandate": "String (Core institutional objective and directive, e.g. 'Protect the People; Secure the Frontier')",
    "motto": "String (Official rallying cry, creed, or motto, e.g. 'Service Guarantees Citizenship. Survival Guarantees Freedom.')",
    "core_beliefs": "String (Ideological foundation, philosophical worldview, and cultural tenets)",
    "social_structure": "String (Internal hierarchy, caste structure, or command authority)",
    "outsider_view": "String (Official policy and cultural disposition toward aliens and non-members)",
    "law_order": "String (Disciplinary framework, justice systems, and enforcement bodies)",
    "government_type": "String (Administrative model, e.g. 'Kleptocratic Republic / Corporate Oligarchy', 'Feudal Monarchy', 'Theocracy')",
    "leadership": "String (Key rulers, councilors, chancellors, or commanding bodies)",
    "succession": "String (Method of leadership transition, bloodright, election, or acquisition)",
    "tech_level": 3,
    "meta_level": 1,
    "wealth_modifier": "String (Wealth score modifier and economic standing, e.g. '0 (Standard baseline, but vastly unequal distribution)', '+2 (Old Money / High Resources)')",
    "primary_exports": "String (Key resources, industrial commodities, security services, or tech)",
    "economic_model": "String (Financial model, market dynamics, and resource distribution)",
    "military_doctrine": "String (Combat strategy, tactical philosophy, and theater warfare methods)",
    "key_units": "String (Elite regiments, security details, specialized units, or penal legions)",
    "naval_assets": "String (Starships, fleet composition, siege-haulers, void dreadnoughts, or gunships)",
    "unique_tech_materials": "String (Proprietary tech, reverse-engineered artifacts, exotic alloys, or signature materials)",
    "skill_package": [
      "String (Exact skill package breakdown totaling 20 points, e.g. 'Bluff (+4)', 'Survival (+3)', 'Streetwise (+3)', 'Mechanics (+3)', 'Pilot (+3)', 'Combat or Utility (+4)')"
    ],
    "typical_archetypes": [
      "String (Typical character archetypes, e.g. 'The Munitions Magnate', 'The Field Medic', 'The Demolisher', 'The Veteran', 'The Marshal', 'The Raider')"
    ],
    "recommended_species": [
      "String (Recommended species demographics, e.g. 'Humans', 'Cyborgs')"
    ],
    "recommended_origins": [
      "String (Recommended origins, e.g. 'Frontier Outpost', 'Industrial Heavy')"
    ],
    "recommended_occupations": [
      "String (Recommended occupations, e.g. 'Soldier', 'Technical & Crafting')"
    ],
    "recommended_skills": [
      "String (Recommended skills, e.g. 'Survival', 'Mechanics', 'Small Arms')"
    ],
    "recommended_features": [
      "String (Tailored faction features available at -1 CP discount, i.e., 2 CP, e.g. 'Tough', 'Pain Tolerance', 'Vocation', 'Burst Attack', 'Weapon Improvisation', 'Gearhead', 'Benefit (Authority)', 'Tracker')"
    ],
    "faction_traits": [
      "String (2 Free Faction Traits at 0 CP under LAW-04, e.g. 'Independent Grit', 'Jack of All Trades')"
    ],
    "bonus_features": [
      "String (Legacy alias for faction_traits)"
    ],
    "keywords": "String (Comma-separated guidance keywords / directives, e.g. 'frontier, industrial, self-reliant, militaristic')",
    "negative_keywords": "String (Comma-separated negative railguards, e.g. 'pacifist, primitive, core-loyalist')",
    "origin_profession_traits": [
      "String (Origin, career, or rank traits with game rules, e.g. 'Penal Recruit (Ranger): Advantage on Willpower saves vs Fear; Disadvantage on Social checks against Coalition Authority')"
    ],
    "setting_style": "String (00.03 HI-FI INK SETTING STYLE visual genre, e.g. 'Used-Future Frontier Industrial, Modular Utility, Blocky and Functional')",
    "context_palette": "String (00.03 HI-FI INK CONTEXT architectural silhouettes, environmental context, and color palette, e.g. 'Heavy refineries, hazard stripes; Palette: Dust Brown, Slate, Olive Drab, lowercase void black contrast')",
    "lighting_mood": "String (00.03 HI-FI INK ATMOSPHERE visual atmosphere, interior lighting, and tone, e.g. 'Volumetric dust shafts, moody low-key industrial lighting, warm amber vapor')",
    "image_prompt": "String (Comprehensive 00.03 HI-FI INK modular AI image prompt under 4,000 chars, lowercase void black, zero 8k/16k/photorealism)",
    "attitude": "String (Default demeanor in diplomacy and negotiations)",
    "goals": "String (Short-term and long-term strategic plans)",
    "social_strengths": "String (Institutional advantages, industrial scale, intelligence networks)",
    "social_weaknesses": "String (Structural vulnerabilities, internal corruption, blind spots)",
    "scene_vignettes": [
      "String (Signature atmospheric scene vignettes capturing life, military operations, or locales)"
    ],
    "expansion_modules": "String or null (Optional sub-factions, star systems, or deep lore modules)",
    "modifiers": [
      { "target": "Wealth Score", "type": "wealth", "value": 0, "mode": "inherent" }
    ],
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "mechanic": "String or null (Faction-specific mechanical bonuses, reputation tracks, or rule overrides)",
    "note": "String or null (Architect campaign hooks, classified secrets, and adventure seeds)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Snake Case Keys:** Use snake_case for all multi-word keys (e.g. driving_mandate, social_structure, symbol_sigil, tech_level, prominent_species).
2. **LAW-04 Background Package:** Preserve 20 Free Skill Ranks in \`skill_package\`, 2 Free Faction Traits in \`faction_traits\` (mirrored to \`bonus_features\`), and ALL Recommended Features at -1 CP discount (2 CP, min 1 CP) in \`recommended_features\`.
3. **Recommended Features Discount:** Extract recommended features into \`recommended_features\` (ALL Pillar Recommended Features receive -1 CP discount per LAW-04).
4. **HI-FI INK Protocols (LAW-42 & LAW-55):** Accurately extract the 00.03 HI-FI INK visual synthesis protocols into \`setting_style\`, \`context_palette\`, \`lighting_mood\`, and \`image_prompt\` (lineless graphic novel digital ink, <4,000 chars, lowercase void black, zero Earth/brand terms, zero 8k/16k/photorealism).
5. **Clean Numeric Levels:** Ensure \`tech_level\` and \`meta_level\` are integer numbers (0-5).
6. **Output Requirement:** Output ONLY the valid JSON array of objects. Do NOT wrap in conversational prose.

**INPUT TEXT:**
[INSERT RAW FACTIONS TEXT HERE]`,
    expectedKeys: [
      'name', 'faction_type', 'prominent_species', 'capital_world', 'archetype',
      'key_themes', 'relationship_to_others', 'description', 'colloquialisms',
      'symbol_sigil', 'driving_mandate', 'motto', 'core_beliefs', 'social_structure',
      'outsider_view', 'law_order', 'government_type', 'leadership', 'succession',
      'tech_level', 'meta_level', 'wealth_modifier', 'primary_exports', 'economic_model',
      'military_doctrine', 'key_units', 'naval_assets', 'unique_tech_materials',
      'skill_package', 'typical_archetypes', 'recommended_species', 'recommended_origins',
      'recommended_occupations', 'recommended_skills', 'recommended_features', 'bonus_features',
      'keywords', 'negative_keywords', 'origin_profession_traits', 'setting_style', 'context_palette', 'lighting_mood',
      'image_prompt', 'attitude', 'goals', 'social_strengths', 'social_weaknesses',
      'scene_vignettes', 'expansion_modules', 'modifiers', 'costs', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Coalition of Independent Worlds",
      faction_type: "Major Polity",
      prominent_species: "Humans (Hardened Frontier Genotype)",
      capital_world: "Copia (The Gilded Heart)",
      archetype: "Frontier Industrialists / Kleptocratic Republic",
      key_themes: "Frontier Industrialists, Kleptocracy, Grid vs. Wealth, Used Future, Penal Legions",
      relationship_to_others: "Distrustful of the Core Worlds (Syndicate/Dynasty) who abandoned them. Highly isolationist and fiercely protective of their borders.",
      description: "The \"Free Colonies\" represent the rugged edge of civilization. Consisting of over 40 independent systems populated by hardened survivors, miners, and terraformers, they have tamed hostile worlds using industrial machinery and sheer stubbornness. While claiming to be a democratic republic championing freedom, it is functionally a Kleptocracy controlled by wealthy interests and robber-barons. Despite the corruption at the top (centered in the wealthy Copia system), the frontier spirit is defined by grit, self-determination, and a fierce protective instinct.",
      colloquialisms: "The Free Colonies / The Frontier / Rust-Walkers",
      symbol_sigil: "The Silver Star (Marshals) / The Cog and Wheat (Copia)",
      driving_mandate: "Protect the People; Secure the Frontier.",
      motto: "Service Guarantees Citizenship. Survival Guarantees Freedom.",
      core_beliefs: "\"Everyone owns a gun.\" Personal freedom is sacred, though it allows the powerful to exploit the weak. The Copian elite practice \"Noble Stewardship\" (hypocritical exploitation).",
      social_structure: "Volatile Hierarchy (Corporate Elites > Justice Dept/Marshals > Citizens > Penal Legions/Rangers).",
      outsider_view: "Suspicious. Outsiders are either trying to steal their resources or impose core-world laws.",
      law_order: "Dual-enforcement: The wandering Federal Marshals (the conscience/Code of Harm) vs. the Colonial Rangers (the state fist/Penal Legion).",
      government_type: "Kleptocratic Republic / Corporate Oligarchy",
      leadership: "Clan Councils (Copia) and Corporate Governors",
      succession: "Wealth acquisition and corporate dominance",
      tech_level: 3,
      meta_level: 1,
      wealth_modifier: "0 (Standard baseline, but vastly unequal distribution)",
      primary_exports: "Heavy metals, Aetherite, Food (from Copia), Industrial machinery",
      economic_model: "Exploitative Capitalism / Manufactured Post-Scarcity (Copia)",
      military_doctrine: "Attrition and overwhelming kinetic firepower. \"Blunt instruments.\"",
      key_units: "Colonial Rangers (Penal recruits controlled by Neural Shunts), Frontier Marshals",
      naval_assets: "Goliath Siege-Haulers, Rust-Devil Gunships, Leviathan Land-Trains",
      unique_tech_materials: "Reverse-Engineered Precursor Tech, Heavy Fission Batteries, Neural Compliance Shunts (\"The Bit\")",
      skill_package: [
        "Bluff (+4)",
        "Survival (+3)",
        "Streetwise (+3)",
        "Mechanics (+3)",
        "Pilot (Ground/Atmo) (+3)",
        "Combat or Utility (+4)"
      ],
      typical_archetypes: [
        "The Munitions Magnate",
        "The Field Medic",
        "The Demolisher",
        "The Veteran",
        "The Homesteader",
        "The Marshal",
        "The Vagabond",
        "The Raider",
        "The Activist",
        "The Kingpin",
        "The Revolutionary",
        "The Detective"
      ],
      recommended_features: [
        "Tough",
        "Pain Tolerance",
        "Athletics",
        "Burst Attack",
        "Weapon Improvisation",
        "Gearhead",
        "Benefit (Authority)",
        "Tracker",
        "Fearless",
        "Diehard",
        "Crushing Blow",
        "Headstrong"
      ],
      faction_traits: [
        "Independent Grit",
        "Jack of All Trades"
      ],
      bonus_features: [
        "Independent Grit",
        "Jack of All Trades"
      ],
      recommended_species: ["Humans (Hardened Frontier Genotype)"],
      recommended_origins: ["Frontier Outpost", "Industrial Heavy"],
      recommended_occupations: ["Soldier", "Technical & Crafting", "Civilian & Labor"],
      recommended_skills: ["Survival", "Mechanics", "Ballistic", "Vocation (Pilot)"],
      keywords: "frontier, industrial, self-reliant, militaristic, grit, used-future",
      negative_keywords: "pacifist, primitive, core-loyalist, psionic-elite",
      origin_profession_traits: [
        "Penal Recruit (Ranger): Gain Advantage on Willpower saves vs Fear; Disadvantage on Social checks against Coalition Authority (due to 'The Bit').",
        "Federal Authority (Marshal): Supreme Jurisdiction to commandeer vehicles/access scenes using Diplomacy/Intimidation."
      ],
      setting_style: "Used-Future Frontier Industrial, Modular Utility, Blocky and Functional",
      context_palette: "Ferrocrete prefabs, heavy refineries, hazard stripes, hydraulic cables, heavy treads, rust, rotary cannons, ballistic cloth dusters. Palette: Dust Brown, Faded Cloth, Olive Drab (Frontier); Slate Grey, Amber Hazard (Urban), void black shadows.",
      lighting_mood: "Industrial haze, low-key volumetric lighting, harsh solar glare, or perpetual rain with cold cyan reflections and warm amber vapor.",
      image_prompt: "Industrial frontier outpost in a dust-choked alien canyon, massive tracked land-trains, weathered colonial marshals in ballistic trenchcoats with heavy kinetic rifles, hazard yellow markings, warm amber vapor lighting, High-definition digital ink, lineless graphic novel aesthetic, void black shadow depth.",
      attitude: "Fiercely protective, skeptical of core authorities, pragmatic",
      goals: "Preserve frontier sovereignty, expand Copian agrarian trade, resist Core World hegemony",
      social_strengths: "Extreme resilience, industrial manufacturing scale, self-reliant population",
      social_weaknesses: "Rampant oligarchic corruption, internal class resentment, volatile penal legions",
      scene_vignettes: [
        "The Marshal Garrison: 2-story reinforced concrete prefab blockhouse holding back frontier outlaws.",
        "Thermal Refinery: 5-story industrial spire venting sulfur into hazy skies over hab-blocks.",
        "The Copia Agri-Spire: 20-story geometric greenhouse accelerating synthetic grain harvests."
      ],
      expansion_modules: "The Copia System (The Gilded Heart): Thermal-V (The Forge), The Agrarian Core, Orbital Arrays, Ring Asteroid Belt.",
      modifiers: [
        { target: "Wealth Score", type: "wealth", value: 0, mode: "inherent" }
      ],
      costs: {
        cp: 0,
        bp: 0,
        credits: 0,
        nodes: 0,
        sockets: 0,
        essence: 0,
        kp: 0
      },
      mechanic: "Operators from this faction receive 20 Free Skill Ranks, 2 Free Faction Traits at 0 CP, and -1 CP discount (2 CP, min 1 CP) on all Recommended Features.",
      note: "Architect Secret: Copian robber-barons secretly fund frontier raiders to drive independent homesteaders into debt and corporate vassalage."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT F: OCCUPATION PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'occupations',
    code: 'PROMPT F',
    label: 'Occupations & Careers',
    matrixId: 'occupations',
    targetCollection: 'occupations',
    icon: Briefcase,
    color: '#eab308',
    description: 'Parse raw character career and occupational documentation into strict JSON documents with skill modifiers and operational rules.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX OCCUPATION PARSER

**ROLE:** You are an expert data engineer and RPG system archivist for Tangent SFF RPG. Your task is to parse raw character occupation documentation into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the occupation)",
    "description": "String (Flavorful description of the professional role)",
    "prerequisite": ["String (Prerequisites to enter this occupation)"],
    "trait": ["String (Associated traits or professional perks)"],
    "tech_level": 3,
    "meta_level": 0,
    "modifiers": [
      { "target": "Ballistic", "type": "skill", "value": 1, "mode": "inherent" },
      { "target": "General Skill Pool", "type": "skill", "value": 2, "mode": "choice_pool" }
    ],
    "mechanic": "String (Operational rules, 20 Free SP pool, 2 Free Traits, -1 CP all Recommended Features, and career perks)",
    "recommended_species": ["String (Recommended species suited for this occupation)"],
    "recommended_factions": ["String (Recommended factions employing or commissioning this role)"],
    "recommended_origins": ["String (Recommended origins where this vocation naturally emerges)"],
    "recommended_skills": ["String (Recommended canonical 88 skills)"],
    "recommended_features": ["String (Recommended features — ALL receive -1 CP discount = 2 CP, min 1 CP per LAW-04)"],
    "keywords": "String (Comma-separated positive directives adding weight for AI and operators)",
    "negative_keywords": "String (Comma-separated negative railguards reducing weight for AI and operators)",
    "note": "String or null (Common contacts, starting gear packages, Architect hooks)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Skill & Attribute Packages (LAW-04):** Occupations grant 20 Free Skill Ranks, 2 Free Traits at 0 CP, and -1 CP on ALL Recommended Features. Convert granted vocational skills into discrete entries using canonical 88 skill names (e.g. Ballistic, Athletics, Alertness, Vocation (Engineer)).
2. **Demographic & Mechanical Synergies:** Extract recommended_species, recommended_factions, recommended_origins, recommended_skills, and recommended_features (-1 CP discount) into string arrays.
3. **AI Guidance:** Extract keywords (adds weight) and negative_keywords (reduces weight / railguards) for operator and AI reference.
4. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW OCCUPATIONS TEXT HERE]`,
    expectedKeys: [
      'name', 'description', 'prerequisite', 'trait', 'tech_level',
      'meta_level', 'modifiers', 'mechanic',
      'recommended_species', 'recommended_factions', 'recommended_origins',
      'recommended_skills', 'recommended_features', 'keywords', 'negative_keywords',
      'note'
    ],
    sampleItem: {
      name: "Void Marine",
      description: "Frontline zero-gravity breach and boarding specialists trained for ship-to-ship tactical actions.",
      prerequisite: ["Strength 2+", "Stamina 2+"],
      trait: ["Zero-G Combatant"],
      tech_level: 3,
      meta_level: 0,
      modifiers: [
        { target: "Ballistic", type: "skill", value: 2, mode: "inherent" },
        { target: "Armor Handling", type: "skill", value: 1, mode: "inherent" },
        { target: "Athletics", type: "skill", value: 1, mode: "inherent" }
      ],
      mechanic: "Grants 20 Free SP and 2 Free Traits; suffers no penalties to movement or recoil while operating in zero gravity.",
      recommended_species: ["Human (Spacer)", "Synthetics"],
      recommended_factions: ["The Ascendancy", "The Coalition"],
      recommended_origins: ["Deep Void & Station", "Military Stronghold"],
      recommended_skills: ["Ballistic", "Zero-G", "Athletics"],
      recommended_features: ["Zero-G Combatant", "Breach Specialist"],
      keywords: "void, boarding, tactical, zero-g, kinetic",
      negative_keywords: "diplomacy, unarmed, peaceful, primitive",
      note: "Standard issue includes sealed boarding vac-suit."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT G: INVOCATIONS & SPECIAL ABILITIES PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'invocations',
    code: 'PROMPT G',
    label: 'Invocations & Special Abilities',
    matrixId: 'invocations',
    targetCollection: 'invocations',
    icon: Zap,
    color: '#a855f7',
    description: 'Parse raw psionics, metaphysics, invocations, and special abilities into structured JSON documents with 0-KP Essence cost, manifestation CR, and LAW-54 Overchannel Burn.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX INVOCATION PARSER

**ROLE:** You are an expert data engineer and RPG rules architect for Tangent SF RP. Your task is to parse raw metaphysical and invocation documentation into strict JSON documents for the OMNICORTEX database (SSOT v6.310).

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the invocation or special ability)",
    "description": "String (Narrative manifestation and sensory phenomenon)",
    "discipline": "String (Associated Metafocus discipline, e.g., 'meta-cosmic', 'meta-elemental', 'meta-bio', 'meta-mind', 'meta-shift', 'meta-will')",
    "meta_skill": "String (Governing skill: 'Attune' or specific Metafocus discipline)",
    "area": ["String (Area pattern, e.g., 'Single Target', '10ft Radius Sphere', 'Cone')"],
    "effect": ["String (Effect type, e.g., 'Kinetic Force', 'Direct Damage', 'Barrier')"],
    "range": ["String (Range band, e.g., 'Touch', 'Short (30ft)', 'Extreme (1000m)')"],
    "target": ["String (Target restrictions, e.g., 'One Sophont', 'Unliving Matter')"],
    "prerequisite": ["String (Required Meta Level, discipline ranks, or features)"],
    "manifestation_cr": 18,
    "design_dc": 18,
    "craft_dc": 18,
    "tech_level": 0,
    "meta_level": 2,
    "cast_time": "String (Action cost, e.g., '1 Action', 'Reaction', '10 Minutes')",
    "duration": "String (Duration of effect, e.g., 'Instant', 'Sustained (Concentration)', '1 Hour')",
    "critical_details": {
      "score": "20",
      "effect": ["String (Standard crit rider — routes through Shield MP; lethal crits strike Health directly while non-lethal crits strike Vitality first per LAW-06/LAW-10)"],
      "success_effect": ["String (Critical success manifestation)"],
      "failure_effect": ["String (Critical fumble or Overchannel Burn: 2 unmitigated Vitality per 1 Essence past 0)"]
    },
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "essence": 2,
      "kp": 0
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [
      { "target": "Target Name", "type": "discipline", "value": 1, "mode": "inherent" }
    ],
    "mechanic": "String (Exact combat mechanics, damage formulas, saves as Passive Save CR, opposed checks)",
    "note": "String or null (Synergies, Overchannel Burn +2 Vitality/pt, material foci)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **0-KP Essence Accounting (LAW-20 & LAW-54):** Store Essence expenditure in costs.essence and keep costs.kp = 0 (Karma Points NEVER fuel Metaphysics). Cantrips <= CR 14 cost 0 Essence; Overchannel Burn deals 2 unmitigated Vitality per 1 Essence past 0 (overflowing to Health at 0 Vitality).
2. **Arrays for Patterns:** area, effect, range, target, and prerequisite MUST be arrays of strings.
3. **No LaTeX:** Write all damage and CR expressions as plain text (e.g. 2d10+3 Kinetic, CR 15 + ML; never write DC).
4. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW INVOCATION TEXT HERE]`,
    expectedKeys: [
      'name', 'description', 'discipline', 'meta_skill', 'area', 'effect',
      'range', 'target', 'prerequisite', 'design_dc', 'craft_dc', 'tech_level',
      'meta_level', 'cast_time', 'duration', 'critical_details', 'costs',
      'sockets', 'modifiers', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Kinetic Lance",
      description: "A focused pulse of compressed metaphysical force visible as an atmospheric distortion.",
      discipline: "meta-cosmic",
      meta_skill: "Attune",
      area: ["Single Target"],
      effect: ["Kinetic Force", "Penetrating"],
      range: ["Medium (60ft)"],
      target: ["One Visible Target"],
      prerequisite: ["Meta Level 2+", "Meta-Cosmic Rank 2"],
      manifestation_cr: 18,
      design_dc: 18,
      craft_dc: 18,
      tech_level: 0,
      meta_level: 2,
      cast_time: "1 Action",
      duration: "Instant",
      critical_details: {
        score: "20",
        effect: ["Target is knocked prone"],
        success_effect: ["2x Base Dice and pushed back 15ft (Vitality-first unless Shield MP absorbed)"],
        failure_effect: ["Overchannel backlash triggers Fortitude Save CR 10 + Overchanneled"]
      },
      costs: {
        cp: 0,
        bp: 0,
        credits: 0,
        nodes: 0,
        sockets: 0,
        essence: 1,
        kp: 0
      },
      sockets: {
        max: 0,
        used: 0,
        tier: "Socket",
        allocated: []
      },
      modifiers: [],
      mechanic: "Make an Attune + WIS check vs Defense (Defender wins ties). On hit, deals 3d10 Kinetic damage with Penetration 4.",
      note: "Overchannel Burn inflicts 2 unmitigated Vitality per Essence point spent below 0 (LAW-54)."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT H: AUGMENTATIONS PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'augmentations',
    code: 'PROMPT H',
    label: 'Augmentations & Cybernetics',
    matrixId: 'augmentations',
    targetCollection: 'augmentations',
    icon: Cpu,
    color: '#ec4899',
    description: 'Parse raw cyberware, bioware, nanotech, and anatomical augmentations into strict JSON documents with nodes, sockets, and stigma.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX AUGMENTATION PARSER

**ROLE:** You are an expert cybernetics data engineer and RPG system archivist for Tangent SFF RPG. Your task is to parse raw cyberware, bioware, and nanotech augmentations into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the augmentation)",
    "type": "String (Category, e.g., 'Cybernetics', 'Bioware', 'Nanotech', 'Gene-Craft')",
    "location": ["String (Body location: 'Head', 'Torso', 'Arms', 'Legs', 'Nervous System', 'Internal Organs', 'Subdermal')"],
    "description": "String (Flavorful description and visual appearance)",
    "tech_level": 3,
    "meta_level": 0,
    "recommended_tl": ["String (Operational era, e.g., 'TL 3', 'TL 4')"],
    "recommended_ml": ["String (Metaphysical threshold, e.g., 'ML 0', 'ML 1')"],
    "keywords": "String (Comma-separated directives/search keywords, e.g., 'reflex, neural, overclock')",
    "negative_keywords": "String (Comma-separated negative railguards, e.g., 'biological purist, unaugmented')",
    "design_dc": 20,
    "craft_dc": 20,
    "sp": 15,
    "dr": 2,
    "stigma": "String (Exact enum: 'None', 'Minor', 'Moderate', 'Severe')",
    "classification": ["String (Military, Civilian, Exotic)"],
    "creator": ["String (Origin corporation or faction)"],
    "design": ["String (Schematic or model designation)"],
    "component": ["String (Required modular components)"],
    "prerequisite": ["String (Prerequisites to install or support)"],
    "costs": {
      "bp": 4,
      "credits": 2500,
      "nodes": 2,
      "sockets": 1,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 1,
      "used": 1,
      "tier": "Socket",
      "allocated": []
    },
    "critical_details": {
      "score": "20",
      "effect": [],
      "success_effect": ["Optimized Integration (+1 to check)"],
      "failure_effect": ["Hardware Rejection (Take 1d6 Bio-Strain)"]
    },
    "modifiers": [
      { "target": "Might", "type": "attribute", "value": 1, "mode": "inherent" }
    ],
    "mechanic": "String (Active and passive mechanical rules, roll bonuses, power draw)",
    "note": "String or null (Maintenance requirements, EMP vulnerability, surgery notes)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Hardware Costs:** Map node footprint to costs.nodes, socket requirements to costs.sockets, and BP cost to costs.bp.
2. **Numeric Fields:** sp (Structure Points), dr (Damage Resistance), and design_dc MUST be numbers.
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW AUGMENTATIONS TEXT HERE]`,
    expectedKeys: [
      'name', 'type', 'location', 'description', 'tech_level', 'meta_level',
      'recommended_tl', 'recommended_ml', 'keywords', 'negative_keywords',
      'design_dc', 'craft_dc', 'sp', 'dr', 'stigma', 'classification',
      'creator', 'design', 'component', 'prerequisite', 'costs', 'sockets',
      'critical_details', 'modifiers', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Subdermal Plasteel Weave",
      type: "Cybernetics",
      location: ["Subdermal", "Torso"],
      description: "A flexible mesh of plasteel fibers woven into the deep dermis to disperse kinetic trauma.",
      tech_level: 3,
      meta_level: 0,
      recommended_tl: ["TL 3", "TL 4"],
      recommended_ml: ["ML 0"],
      keywords: "subdermal, armor, kinetic dispersion, dermal weave, ballistic",
      negative_keywords: "biological purist, primitive, unaugmented",
      design_dc: 18,
      craft_dc: 18,
      sp: 20,
      dr: 2,
      stigma: "Minor",
      classification: ["Military"],
      creator: ["Aegis Biometics"],
      design: ["Mk-IV Ballistic Dermal Weave"],
      component: ["Flexible Plasteel Fiber", "Neuro-Sealant"],
      prerequisite: ["Stamina 2+"],
      costs: {
        bp: 4,
        credits: 3000,
        nodes: 1,
        sockets: 1,
        strain: 0,
        focus: 0,
        ap: 0
      },
      sockets: {
        max: 1,
        used: 1,
        tier: "Socket",
        allocated: []
      },
      critical_details: {
        score: "20",
        effect: [],
        success_effect: ["Deflection (+1 DR for 1 round)"],
        failure_effect: ["Torn mesh requires surgical repair"]
      },
      modifiers: [
        { target: "Damage Resist", type: "combat", value: 2, mode: "inherent" }
      ],
      mechanic: "Provides passive DR 2 against Kinetic and Ballistic damage. Invisible to casual inspection.",
      note: "Standard medical scanner detects synthetic subdermal density."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT I: GEAR PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'gear',
    code: 'PROMPT I',
    label: 'Gear & Apparatus',
    matrixId: 'gear',
    targetCollection: 'gear',
    icon: Package,
    color: '#64748b',
    description: 'Parse raw equipment, tools, survival kits, and electronics into strict JSON documents with weight, sockets, and credits.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX GEAR PARSER

**ROLE:** You are an expert data engineer and equipment cataloger for Tangent SFF RPG. Your task is to parse raw gear, electronics, tools, and survival equipment into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the item)",
    "category": "String (Gear category, e.g., 'Electronics', 'Medical', 'Surveillance', 'Tools', 'Survival', 'Field Gear')",
    "size": "String (Exact enum: 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Mecha', 'Structure')",
    "faction_skin": "String (Manufacturer or cultural aesthetic origin)",
    "base_dc": 12,
    "craft_dc": 16,
    "tech_level": 3,
    "meta_level": 0,
    "recommended_tl": ["TL 2", "TL 3", "TL 4"],
    "recommended_ml": ["ML 0"],
    "keywords": "String (Comma-separated search keywords / positive directives, e.g. 'recon, surveillance, sensor, battery')",
    "negative_keywords": "String (Comma-separated negative railguards / exclusions, e.g. 'heavy armor, melee, psionic')",
    "weight": 1.5,
    "sp": 10,
    "dr": 0,
    "workspace_scale": "String (Exact enum: 'Belt', 'Bench', 'Bay', 'Facility')",
    "computer_pr": 2,
    "software_level": 0,
    "epr_rating": 2,
    "supply_die": "String (Exact enum: 'None', 'd4', 'd6', 'd8', 'd10', 'd12', 'd20')",
    "enhancement_type": "String (Exact enum: 'Passive', 'Active', 'Symbiotic')",
    "invocation_rank": 0,
    "scale_tier": "String (Exact enum: 'Personal', 'Vehicle', 'Strategic')",
    "daily_charges": 10,
    "description": "String (Flavorful description, operation, and aesthetic)",
    "availability": "String (Legality/rarity, e.g., 'Common', 'Restricted', 'Military', 'Black Market')",
    "prerequisite": ["String (Required skills or proficiencies)"],
    "costs": {
      "bp": 0,
      "credits": 250,
      "nodes": 0,
      "sockets": 2,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 2,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifications": [],
    "modifiers": [
      { "target": "Alertness", "type": "skill", "value": 2, "mode": "inherent" }
    ],
    "mechanic": "String (Operational rules, sensor ranges, battery life, activated abilities)",
    "note": "String or null (Maintenance, recharge cycles, table notes)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Weight in KG:** weight must be a positive float representing weight in kilograms.
2. **Supply Die:** Standard expendables use supply_die (e.g. d6, d8).
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW GEAR TEXT HERE]`,
    expectedKeys: [
      'name', 'category', 'size', 'faction_skin', 'base_dc', 'craft_dc',
      'tech_level', 'meta_level', 'recommended_tl', 'recommended_ml',
      'keywords', 'negative_keywords', 'weight', 'sp', 'dr', 'workspace_scale',
      'computer_pr', 'software_level', 'epr_rating', 'supply_die',
      'enhancement_type', 'invocation_rank', 'scale_tier', 'daily_charges',
      'description', 'availability', 'prerequisite', 'costs', 'sockets',
      'modifications', 'modifiers', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Tactical Multispectral Scanner",
      category: "Surveillance",
      size: "Small",
      faction_skin: "Aegis Dynamics",
      base_dc: 12,
      craft_dc: 16,
      tech_level: 3,
      meta_level: 0,
      recommended_tl: ["TL 2", "TL 3", "TL 4"],
      recommended_ml: ["ML 0"],
      keywords: "recon, surveillance, sensor, biosignature, handheld",
      negative_keywords: "heavy armor, melee, psionic focus",
      weight: 0.8,
      sp: 10,
      dr: 1,
      workspace_scale: "Belt",
      computer_pr: 2,
      software_level: 2,
      epr_rating: 3,
      supply_die: "None",
      enhancement_type: "Active",
      invocation_rank: 0,
      scale_tier: "Personal",
      daily_charges: 24,
      description: "Handheld scanner detecting thermal, electromagnetic, and biological life-signatures up to 200 meters.",
      availability: "Common",
      prerequisite: ["Sensors 1+"],
      costs: {
        bp: 0,
        credits: 450,
        nodes: 0,
        sockets: 2,
        strain: 0,
        focus: 0,
        ap: 0
      },
      sockets: {
        max: 2,
        used: 0,
        tier: "Socket",
        allocated: []
      },
      modifications: [],
      modifiers: [
        { target: "Alertness", type: "skill", value: 2, mode: "inherent" }
      ],
      mechanic: "Active ping reveals hidden targets within 200m line of sight. Battery lasts 24 operational hours.",
      note: "Can be linked to smartlink HUD."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT J: WEAPONRY PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'weaponry',
    code: 'PROMPT J',
    label: 'Weaponry & Ordinance',
    matrixId: 'weaponry',
    targetCollection: 'weaponry',
    icon: Crosshair,
    color: '#dc2626',
    description: 'Parse raw weapons, firearms, energy rifles, and melee weapons into strict JSON documents with damage dice, AP, and firing modes.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX WEAPONRY PARSER

**ROLE:** You are an expert arms designer and data engineer for Tangent SFF RPG. Your task is to parse raw firearms, melee weapons, energy projectors, and tactical ordinance into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Weapon Name)",
    "description": "String (Tactical description, ergonomics, and aesthetic)",
    "tech_level": 3,
    "meta_level": 0,
    "recommended_tl": ["TL 2", "TL 3", "TL 4"],
    "recommended_ml": ["ML 0"],
    "keywords": "String (Comma-separated search keywords / positive directives, e.g. 'ballistic, assault, kinetic, rapid fire, armor piercing')",
    "negative_keywords": "String (Comma-separated negative railguards / exclusions, e.g. 'pacifist, non-lethal, primitive, stealth only')",
    "availability": "String (e.g., 'Common', 'Restricted', 'Military', 'Illegal')",
    "craft_cr": 18,
    "design_dc": 18,
    "craft_dc": 18,
    "size": ["species_size-medium"],
    "weight": 3.2,
    "quality": "String (Exact enum: 'Bad', 'Poor', 'Standard', 'Good', 'Exceptional', 'Mastercrafted')",
    "durability": 30,
    "prerequisite": ["String (Required strength, features, or proficiency)"],
    "skill": "String (Canonical 88 skill: 'Ballistic', 'Energy', 'Heavy Weapons', 'Heavy Energy', 'Melee', 'Ranged', 'Unarmed')",
    "special": ["String (Weapon tags, e.g., 'Concealable', 'Silent', 'High Recoil', 'Stun')"],
    "area": ["String or null"],
    "effect": ["String or null"],
    "range": "String (Range bands, e.g., '30/60/150' or 'Melee')",
    "target": ["String (Target profile)"],
    "origin": ["String (Faction or planetary origin)"],
    "creator": ["String (Manufacturer)"],
    "classification": "String (Exact enum: 'Melee (Slashing)', 'Melee (Blunt)', 'Melee (Piercing)', 'Ranged (Ballistic)', 'Heavy (Ballistic)', 'Ranged (Energy)', 'Heavy (Energy)')",
    "damage": "String (Canonical Dice expression: '2d10+2', '3d10', '2d6')",
    "damage_type": "String (23 Canonical Types: 'Energy', 'Thermal', 'Cryo', 'Voltic', 'Disruptor', 'EMP', 'Ion', 'Radiation', 'Kinetic', 'Force', 'Concussive', 'Sonic', 'Bleed', 'Acid', 'Corrosive', 'Biological', 'Toxin', 'Disease', 'Asphyxiation', 'Psyche', 'Dimensional', 'Phase', 'Spectral')",
    "penetration": 2,
    "ap": 2,
    "ammunition": "String (Capacity and type, e.g., '30 (Standard Ballistic Magazine)', '10 (Heavy Power Cell)')",
    "power_source": "String (Standard Magazine, Power Cell, Chemical Reactor, None)",
    "faction_skin": "String (Manufacturer skin)",
    "design": ["String (Schematic design code)"],
    "accuracy": 0,
    "modes": ["String (Firing modes: 'Single', 'Burst', 'Auto', 'Suppression')"],
    "attack_rate": "String (Rate of fire, e.g., '1', '3', 'Burst 5')",
    "wielding": "String (Exact enum: 'One-Handed', 'Two-Handed', 'Versatile', 'Independent', 'Mounted')",
    "component": ["String (Integrated scopes, muzzles, grips)"],
    "critical_details": {
      "score": "20",
      "effect": ["String (Critical hit effect — Vitality-first per LAW-06 unless explicit weapon property states otherwise)"],
      "success_effect": ["2x Base Weapon Damage Dice"],
      "failure_effect": ["Weapon Jam / Misfire"]
    },
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 640,
      "nodes": 0,
      "sockets": 3,
      "essence": 0,
      "kp": 0
    },
    "sockets": {
      "max": 3,
      "used": 1,
      "tier": "Socket",
      "allocated": []
    },
    "modifications": [],
    "modifiers": [],
    "mechanic": "String (Full tactical rules, Penetration, recoil effects, special attack options — never write DC)",
    "note": "String or null (Maintenance, ammunition costs, Architect notes)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Discrete Mechanical Fields:** Never combine damage and damage type into one string. damage is the canonical dice string (e.g. 2d10 or 2d6), damage_type is one of the 23 Canonical Damage Types.
2. **Penetration, Dual-Key Compatibility & LAW-62 Material Calibration:** Store Penetration rating in both penetration and ap; store Crafting CR in craft_cr, craft_dc, and design_dc; verify EUFT price via LAW-56. When a LAW-62 material_profile is present, enforce Total_Pen = Innate_Type_Pen + max(Total_Mat_Pen, Edge_Upgrade_Pen) + Ammo_Pen with Hyper-Dense +2 at >= 1.90x RHA (15.0+ g/cm3) and Thermal Lance Base Pen 10.
3. **No LaTeX:** Use plain text formulas.
4. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW WEAPONRY TEXT HERE]`,
    expectedKeys: [
      'name', 'description', 'tech_level', 'meta_level', 'recommended_tl', 'recommended_ml',
      'keywords', 'negative_keywords', 'availability',
      'design_dc', 'craft_dc', 'size', 'weight', 'quality', 'durability',
      'prerequisite', 'skill', 'special', 'area', 'effect', 'range', 'target',
      'origin', 'creator', 'classification', 'damage', 'damage_type', 'ap',
      'ammunition', 'power_source', 'faction_skin', 'design', 'accuracy',
      'modes', 'attack_rate', 'wielding', 'component', 'critical_details',
      'costs', 'sockets', 'modifications', 'modifiers', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Apex-7 Plasma Carbine",
      description: "Compact bullpup energy weapon firing superheated magnetic plasma bolts with high muzzle velocity.",
      tech_level: 3,
      meta_level: 0,
      recommended_tl: ["TL 2", "TL 3", "TL 4"],
      recommended_ml: ["ML 0"],
      keywords: "energy, plasma, carbine, rapid fire, thermal burn",
      negative_keywords: "pacifist, non-lethal, primitive, acoustic",
      availability: "Restricted",
      craft_cr: 20,
      design_dc: 20,
      craft_dc: 20,
      size: ["species_size-medium"],
      weight: 3.5,
      quality: "Standard",
      durability: 35,
      prerequisite: ["Energy 2+"],
      skill: "Energy",
      special: ["Thermal Burn"],
      area: [],
      effect: [],
      range: "40/80/200",
      target: ["Single Target"],
      origin: ["Solari Foundries"],
      creator: ["Solari Ordnance"],
      classification: "Ranged (Energy)",
      damage: "2d10+4",
      damage_type: "Thermal",
      penetration: 3,
      ap: 3,
      ammunition: "24 (Standard Cell)",
      power_source: "Power Cell",
      faction_skin: "Standard",
      design: ["Apex-Series Mk-II"],
      accuracy: 1,
      modes: ["Single", "Burst"],
      attack_rate: "1",
      wielding: "Two-Handed",
      component: ["Holographic Sight"],
      critical_details: {
        score: "19-20",
        effect: ["Target ignited for 1d6 ongoing thermal damage"],
        success_effect: ["2x Base Weapon Dice and reduces armor DR by 1"],
        failure_effect: ["Thermal vent overheat requires 1 round cool down"]
      },
      costs: {
        cp: 0,
        bp: 0,
        credits: 2560,
        nodes: 0,
        sockets: 3,
        essence: 0,
        kp: 0
      },
      sockets: {
        max: 3,
        used: 1,
        tier: "Socket",
        allocated: []
      },
      modifications: [],
      modifiers: [],
      mechanic: "Burst fire expends 3 charges for +2 to attack check or +1d10 damage.",
      note: "Cell reload uses standard action economy."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT K: ARMORING PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'armoring',
    code: 'PROMPT K',
    label: 'Armoring & Protective Suits',
    matrixId: 'armoring',
    targetCollection: 'armoring',
    icon: Shield,
    color: '#2563eb',
    description: 'Parse raw armor, suits, ballistic vests, shields, and environmental protection into strict JSON documents with coverage and resistances.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX ARMORING PARSER

**ROLE:** You are an expert defense system engineer and data archivist for Tangent SFF RPG. Your task is to parse raw armor, suits, shields, and protective equipment into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Armor / Shield Name)",
    "description": "String (Aesthetic description, materials, and silhouette)",
    "tech_level": 3,
    "meta_level": 0,
    "recommended_tl": ["TL 2", "TL 3", "TL 4"],
    "recommended_ml": ["ML 0"],
    "keywords": "String (Comma-separated search keywords / positive directives, e.g. 'ballistic, powered exoskeleton, sealed, heavy plate, stealth mesh')",
    "negative_keywords": "String (Comma-separated negative railguards / exclusions, e.g. 'stealth, high-mobility, unarmored, primitive, unpowered')",
    "availability": "String (e.g., 'Common', 'Restricted', 'Military')",
    "craft_cr": 16,
    "design_dc": 16,
    "craft_dc": 16,
    "size": ["species_size-medium"],
    "weight": 8.0,
    "quality": "String (Exact enum: 'Bad', 'Poor', 'Standard', 'Good', 'Exceptional', 'Mastercrafted')",
    "durability": 50,
    "prerequisite": ["String (Armor proficiencies or minimum Strength)"],
    "skill": "String (Governing skill: 'Defense', 'Exosuit', 'Vocation')",
    "origin": ["String (Faction or planetary origin)"],
    "creator": ["String (Manufacturer)"],
    "design": ["String (Design model)"],
    "classification": ["String (Civilian, Ballistic, Sealed, Powered)"],
    "material": ["String (Materials: 'Plasteel', 'Ceramite', 'Titanium Mesh', 'Carbon Weave')"],
    "body_locations": ["String (Locations covered: 'Full Body', 'Torso', 'Head', 'Limbs')"],
    "armor_domain": "String (Exact enum: 'Bio', 'Cyber', 'Meta', 'Wearable')",
    "field_dr": 0,
    "shield_mp": 0,
    "coverage": "String (Exact enum: 'Partial', 'Standard', 'Sealed', 'Reinforced', 'Bulwark')",
    "max_agi": 4,
    "max_dex": 4,
    "mobility_penalty": 0,
    "faction_skin": "String (Cultural skin)",
    "carried_shield": "String or null (If shield, describe shield profile)",
    "category": "String (Exact enum: 'Jewelry', 'Device', 'Lightweight', 'Mediumweight', 'Heavyweight', 'Mecha', 'Structure')",
    "resistance": ["String (Resistances granted: 'Kinetic', 'Thermal (Pyro/Cryo)', 'Voltic (Electrical)', 'Radiation', 'Toxic')"],
    "modes": ["String (Operational modes: 'Passive', 'Active Shielding', 'Emergency Power')"],
    "critical_details": {
      "score": "20",
      "effect": [],
      "success_effect": ["Deflection (Damage reduced to 0)"],
      "failure_effect": ["Armor Breach / Compromised Seal"]
    },
    "costs": {
      "bp": 0,
      "credits": 1200,
      "nodes": 0,
      "sockets": 4,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 1,
      "tier": "Socket",
      "allocated": []
    },
    "modifications": [],
    "modifiers": [
      { "target": "Damage Resist", "type": "combat", "value": 4, "mode": "inherent" }
    ],
    "mechanic": "String (Environmental seals, life support durations, kinetic dampening rules)",
    "note": "String or null (Maintenance, recharge protocols, sealed atmosphere limits)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Agility Limits, Shield MP (LAW-51) & LAW-62 RHA Calibration:** max_agi (mirrored to max_dex) and mobility_penalty MUST be numbers. When field_dr > 0, compute shield_mp = 5 * field_dr * scale (1+ MP blocks Called Shot/Precision/Sneak/Crit riders). For material_profile (99.Tech.Materials Q-309), anchor DR_RHA = 20 (alpha = 0.75), S_RHA = 20 SP (Unliving 0.5x, Broken <50% SP halves DR), and use Aramid Ballistic Weave (never Kevlar per LAW-36).
2. **Exact Coverage & Armor Domain:** coverage must be Partial, Standard, Sealed, Reinforced, or Bulwark; armor_domain must be Bio, Cyber, Meta, or Wearable (Cross-Domain Diminishing Returns = Highest + ceil(Other/5)).
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW ARMORING TEXT HERE]`,
    expectedKeys: [
      'name', 'description', 'tech_level', 'meta_level', 'recommended_tl', 'recommended_ml',
      'keywords', 'negative_keywords', 'availability',
      'design_dc', 'craft_dc', 'size', 'weight', 'quality', 'durability',
      'prerequisite', 'skill', 'origin', 'creator', 'design', 'classification',
      'material', 'body_locations', 'coverage', 'max_dex', 'mobility_penalty',
      'faction_skin', 'carried_shield', 'category', 'resistance', 'modes',
      'critical_details', 'costs', 'sockets', 'modifications', 'modifiers',
      'mechanic', 'note'
    ],
    sampleItem: {
      name: "Aegis Reinforced Ballistic Suit",
      description: "Segmented composite ceramite plates over high-density ballistic weave with neck and groin gorgets.",
      tech_level: 3,
      meta_level: 0,
      recommended_tl: ["TL 2", "TL 3", "TL 4"],
      recommended_ml: ["ML 0"],
      keywords: "ballistic, sealed, reinforced, ceramite, tactical rig",
      negative_keywords: "stealth, high-mobility, unarmored, primitive",
      availability: "Commercial",
      design_dc: 16,
      craft_dc: 16,
      size: ["species_size-medium"],
      weight: 7.5,
      quality: "Standard",
      durability: 45,
      prerequisite: ["Might 1+"],
      skill: "Armor Handling",
      origin: ["Aegis Defense Systems"],
      creator: ["Aegis Armor Core"],
      design: ["Mk-3 Tactical Rig"],
      classification: ["Ballistic"],
      material: ["Ceramite", "Ballistic Weave"],
      body_locations: ["Torso", "Limbs"],
      coverage: "Standard",
      max_dex: 3,
      mobility_penalty: 0,
      faction_skin: "Standard",
      carried_shield: null,
      category: "Mediumweight",
      resistance: ["Kinetic", "Thermal (Pyro/Cryo)"],
      modes: ["Passive"],
      critical_details: {
        score: "20",
        effect: [],
        success_effect: ["Deflects incoming critical hit to standard hit"],
        failure_effect: ["Ceramite plate cracks (-1 DR until repaired)"]
      },
      costs: {
        bp: 0,
        credits: 950,
        nodes: 0,
        sockets: 3,
        strain: 0,
        focus: 0,
        ap: 0
      },
      sockets: {
        max: 3,
        used: 0,
        tier: "Socket",
        allocated: []
      },
      modifications: [],
      modifiers: [
        { target: "Damage Resist", type: "combat", value: 3, mode: "inherent" }
      ],
      mechanic: "Provides passive DR 3 against Kinetic and DR 1 against Thermal damage.",
      note: "Standard sealed helmet available as modular add-on."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT L: MECHA PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'mecha',
    code: 'PROMPT L',
    label: 'Mecha & Combat Frames',
    matrixId: 'mecha',
    targetCollection: 'mecha',
    icon: Bot,
    color: '#ea580c',
    description: 'Parse raw mecha frames, giant robots, piloted walker suits, propulsion specs, and weapon hardpoints into strict JSON documents.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX MECHA PARSER

**ROLE:** You are an expert mecha engineer and data archivist for Tangent SFF RPG. Your task is to parse raw mecha, combat chassis, walkers, and powered exosuits into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Mecha Chassis Designation)",
    "domain": "String (Operational domain: 'Ground', 'Atmospheric', 'Vacuum / Orbital', 'Amphibious')",
    "size": "String (Exact enum: 'Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal')",
    "frame": "String (Exact enum: 'Creature', 'Humanoid', 'Industrial', 'Personal', 'Platform', 'Racing', 'Walker', 'Winged')",
    "faction_skin": "String (Manufacturer / Cultural aesthetic)",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 24,
    "sp": 150,
    "dr": 15,
    "propulsion": "String (Propulsion system: 'Bipedal Walker', 'Quad Treads', 'Ion Thrusters', 'Grav-Repulsor')",
    "armor_plating": ["String (Integrated composite armor specs)"],
    "vft_mode": "String (Variable Form Technology modes or 'None')",
    "pilot_agility": 0,
    "handling": 0,
    "description": "String (Chassis overview, cockpit ergonomics, aesthetic)",
    "availability": "String (Military, Commercial, Black Market)",
    "prerequisite": ["String (Mecha Piloting skill, Neural Interface feature)"],
    "costs": {
      "bp": 0,
      "credits": 250000,
      "nodes": 0,
      "sockets": 8,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 8,
      "used": 2,
      "tier": "Hardpoint",
      "allocated": []
    },
    "modifications": [],
    "modifiers": [],
    "mechanic": "String (Reactor output, cockpit life support, ejection protocols, movement speeds)",
    "note": "String or null (Maintenance cycles, fuel requirements, field repair CRs)",
    "mount_allocation": {
      "usable_mounts_total": "5 * Scale",
      "class_a_envelope": "Array (k * Scale envelope systems incl. [Scale - 1]M Multi-Crew Consoles & 0.5 * Scale FTL)",
      "class_b_discrete": "Array (0M Step 3 primary core/cockpit/drive & 0M Ready Drums)",
      "garaging_tier": "String (14-tier footprint: 0M micro-drone locker Miniscule-Tiny, 0.5M Small, 1M = 1x Scale Medium..Mega Colossal)"
    },
    "recommended_tl": ["TL 3", "TL 4"],
    "recommended_ml": ["ML 0"],
    "keywords": "String (Comma-separated positive resonance directives e.g., 'heavy assault, frontline armor, bipedal walker, jump jets')",
    "negative_keywords": "String (Comma-separated railguards / not recommended aspects e.g., 'stealth, civilian, aquatic, ultra-light')"
  }
]

**PARSING HEURISTICS & RULES:**
1. **LAW-57 Two-Class Tier 2 Mounts & 14-Tier Garaging:** Mecha usable mounts = 5 * Scale split between Class A Hull-Envelope (k * Scale) and Class B Discrete (0M core/cockpit/drive & 0M Ready Drums). Garaging footprint follows 14-tier scaling (0M locker, 0.5M Small, 1M = 1x Scale Medium to Mega Colossal 320M). Keep sockets.tier = 'Hardpoint' for UI compatibility.
2. **Pre-Calculated SP & LAW-61 Linear Scale DR/Shield/Pen:** Structure Points (sp) are pre-calculated table numbers (never double-multiply). Per LAW-61, armor_dr = Base Plating DR * Scale (sub-Medium min 1 if Base > 0), shield_dr = Base Field DR * Scale, shield_mp = 5 * Scaled Field DR, shield_regen = Base Regen * Scale, and weapon_penetration = Base Pen * Scale (Thermal Lance Base Pen 10). Class A Hull-Envelope systems add Standalone EUFT * Scale (Class B hardpoints add 1x).
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW MECHA TEXT HERE]`,
    expectedKeys: [
      'name', 'domain', 'size', 'frame', 'faction_skin', 'tech_level',
      'meta_level', 'craft_dc', 'sp', 'dr', 'propulsion', 'armor_plating',
      'vft_mode', 'pilot_agility', 'handling', 'description', 'availability',
      'prerequisite', 'costs', 'sockets', 'modifications', 'modifiers',
      'mechanic', 'note',
      'recommended_tl', 'recommended_ml', 'keywords', 'negative_keywords'
    ],
    sampleItem: {
      name: "Centurion Mk-IV Assault Frame",
      domain: "Ground",
      size: "Large",
      frame: "Humanoid",
      faction_skin: "Aegis Industrial",
      tech_level: 3,
      meta_level: 0,
      craft_dc: 26,
      sp: 220,
      dr: 18,
      propulsion: "Bipedal Myomer Walker with Vector Jump Thrusters",
      armor_plating: ["Reactive Plasteel Laminate"],
      vft_mode: "None",
      pilot_agility: 0,
      handling: 1,
      description: "A 7-meter heavy frontline assault frame engineered for urban breach operations and sustained fire support.",
      availability: "Military License",
      prerequisite: ["Mecha Operation 2+", "Heavy Weapons 2+"],
      costs: {
        bp: 0,
        credits: 185000,
        nodes: 0,
        sockets: 6,
        strain: 0,
        focus: 0,
        ap: 0
      },
      sockets: {
        max: 6,
        used: 2,
        tier: "Hardpoint",
        allocated: []
      },
      modifications: [],
      modifiers: [],
      mechanic: "Jump thrusters allow 60ft vertical clearance or 120ft forward boost. Cockpit is fully sealed with 48-hour life support.",
      note: "Reactor core requires hydrogen cell replenishment every 120 hours.",
      recommended_tl: ["TL 3", "TL 4"],
      recommended_ml: ["ML 0"],
      keywords: "heavy assault, frontline armor, bipedal walker, jump jets, siege",
      negative_keywords: "stealth, civilian, aquatic, ultra-light recon"
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT M: ARCHITECTURE PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'architecture',
    code: 'PROMPT M',
    label: 'Architecture & Megastructures',
    matrixId: 'architecture',
    targetCollection: 'architecture',
    icon: Building2,
    color: '#f59e0b',
    description: 'Parse orbital stations, planetary fortresses, arcologies, underground bunkers, security levels, and structural module capacity.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX ARCHITECTURE PARSER

**ROLE:** You are an expert structural engineer and architectural archivist for Tangent SFF RPG. Your task is to parse raw habitats, orbital stations, fortifications, and bases into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Structure Designation / Blueprint Name)",
    "style": "String (Architectural style, e.g., 'Brutalist', 'Monumental Citadel Arcology', 'Modular High-Tech')",
    "footprint": "String (Exact enum: 'Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal')",
    "height_class": "String (Exact enum: 'Single', 'Duplex', 'Multi-Story', 'Mid-Rise', 'High-Rise', 'Skyscraper')",
    "stories": 4,
    "frame": "String (Exact enum: 'Industrial', 'Standard', 'Elevated', 'Tower', 'Subterranean', 'Biomimetic', 'Dynamic', 'Palatial')",
    "environment": "String (Exact enum: 'Standard', 'Low Gravity', 'High Gravity', 'Vacuum / Toxic / Corrosive', 'Liquid (Aquatic)')",
    "propulsion": "String (Exact enum: 'None (Static)', 'Ground Crawler', 'Independent Suspension', 'Aquatic Flotilla', 'Supercavitation', 'Heavy Hover', 'Orbital Station-Keeping', 'Heavy VTOL System', 'Arcane Levitation', 'Aerial Grav-Spire')",
    "tech_level": 3,
    "meta_level": 0,
    "sp": 1000,
    "dr": 25,
    "design_dc": 22,
    "craft_dc": 22,
    "security_level": "String (Exact enum: 'Open', 'Restricted', 'High Security', 'Black-Site', 'Quarantine')",
    "primary_purpose": "String (Functional purpose: 'Refinery', 'Research Outpost', 'Orbital Citadel')",
    "description": "String (Architectural overview, layout, and visual aesthetic)",
    "prerequisite": ["String (Construction prerequisites or zoning)"],
    "costs": {
      "bp": 0,
      "credits": 1500000,
      "nodes": 0,
      "sockets": 16,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 16,
      "used": 4,
      "tier": "Module",
      "allocated": []
    },
    "modifications": [],
    "modifiers": [],
    "mechanic": "String (Life support capacity, sensor coverage, shield generator output, hangar limits)",
    "note": "String or null (Integrated facilities, point defense hardpoints, core reactor specifications)",
    "recommended_tl": ["TL 3", "TL 4"],
    "recommended_ml": ["ML 0"],
    "keywords": "String (Comma-separated positive resonance directives e.g., 'orbital station, defense citadel, trade nexus, sealed habitat')",
    "negative_keywords": "String (Comma-separated railguards / not recommended aspects e.g., 'fragile, makeshift, portable, personal mobility, open-air')"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Module Capacity, LAW-60 Mobile Tax & LAW-61 Multi-Story Envelopes (Q-303):** Facility modules are counted in sockets.max with tier 'Module'. Bare Civil Walls retain flat TL 0-5 DR (2/6/8/12/18/25), while Military Armor Plating scales by Footprint Scale (Bulwark +5 * Footprint Scale). On Multi-Story structures (stories > 1), Envelope Scale = Footprint Scale * Stories multiplies Envelope Mounts, shield_mp (5 * Scaled Field DR * Stories), Regen, and Class A Credits. Mobile architectures apply mutually exclusive 20% Mobile Tax (max(0.5 Mounts [0.05 Modules], 20%) below 1.0 Module vs ceil(20% Modules, min 1.0 Module) at 1.0+ Modules OR +20% Civil Undercarriage credits, never both), plus 2% annual upkeep; Disconnected Modules price separately from Shell CR.
2. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW ARCHITECTURE TEXT HERE]`,
    expectedKeys: [
      'name', 'style', 'footprint', 'height_class', 'stories', 'frame',
      'environment', 'propulsion', 'tech_level', 'meta_level', 'sp', 'dr',
      'design_dc', 'craft_dc', 'security_level', 'primary_purpose',
      'description', 'prerequisite', 'costs', 'sockets', 'modifications',
      'modifiers', 'mechanic', 'note',
      'recommended_tl', 'recommended_ml', 'keywords', 'negative_keywords'
    ],
    sampleItem: {
      name: "Aegis Spire Orbital Station",
      style: "Modular High-Tech",
      footprint: "Colossal",
      height_class: "Skyscraper",
      stories: 120,
      frame: "Standard",
      environment: "Vacuum / Toxic / Corrosive",
      propulsion: "Orbital Station-Keeping",
      tech_level: 4,
      meta_level: 0,
      sp: 12000,
      dr: 35,
      design_dc: 30,
      craft_dc: 30,
      security_level: "High Security",
      primary_purpose: "Trade Nexus and Orbital Defense Citadel",
      description: "A colossal modular space station serving as the primary logistics gateway to the sector jump-gate.",
      prerequisite: ["Orbital Charter License"],
      costs: {
        bp: 0,
        credits: 5000000,
        nodes: 0,
        sockets: 32,
        strain: 0,
        focus: 0,
        ap: 0
      },
      sockets: {
        max: 32,
        used: 12,
        tier: "Module",
        allocated: []
      },
      modifications: [],
      modifiers: [],
      mechanic: "Houses 12,000 residents with full life support recycling. Docking ring handles up to 20 starships.",
      note: "Maintains independent point defense grid.",
      recommended_tl: ["TL 4", "TL 5"],
      recommended_ml: ["ML 0"],
      keywords: "orbital station, defense citadel, trade nexus, sealed habitat, vacuum",
      negative_keywords: "fragile, makeshift, portable, personal mobility, open-air"
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT N: OTHER PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'other',
    code: 'PROMPT N',
    label: 'Other & Miscellaneous',
    matrixId: 'other',
    targetCollection: 'other',
    icon: HelpCircle,
    color: '#94a3b8',
    description: 'Parse miscellaneous items, trade goods, generic commodities, consumable items, and general rules into clean JSON structures.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX OTHER / MISCELLANEOUS PARSER

**ROLE:** You are an expert data engineer and archivist for Tangent SFF RPG. Your task is to parse miscellaneous items, raw materials, commodities, trade goods, and system entities into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the item or entity)",
    "description": "String (Flavorful description and practical usage)",
    "weight": 1.0,
    "tech_level": 2,
    "meta_level": 0,
    "availability": "String (e.g., 'Common', 'Restricted', 'Exotic')",
    "prerequisite": ["String (Handling requirements or licenses)"],
    "costs": {
      "bp": 0,
      "credits": 50,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "mechanic": "String (Rules, shelf-life, consumption effects, trade utility)",
    "note": "String or null (Package sizes, cargo transport notes)",
    "recommended_tl": ["String or Number (e.g., 'TL 2', 'TL 3')"],
    "recommended_ml": ["String or Number (e.g., 'ML 0')"],
    "keywords": "String (Comma-separated positive tags / AI directives, e.g., 'survival, life support, atmospheric, emergency')",
    "negative_keywords": "String (Comma-separated railguards / exclusions, e.g., 'weaponized, heavy vehicle, cybernetic, fragile')"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Numeric Integrity:** weight, tech_level, meta_level, and costs.credits MUST be numbers.
2. **Guidance & Railguards:** Parse recommended tech/meta levels into arrays and thematic keywords/negative railguards into comma-separated strings to guide autonomous character equipping and AI reference.
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW OTHER TEXT HERE]`,
    expectedKeys: [
      'name', 'description', 'weight', 'tech_level', 'meta_level',
      'availability', 'prerequisite', 'costs', 'modifiers', 'mechanic', 'note',
      'recommended_tl', 'recommended_ml', 'keywords', 'negative_keywords'
    ],
    sampleItem: {
      name: "Emergency Atmospheric Scrubbing Canister",
      description: "Pressurized chemical canister that neutralizes toxic air and restores breathable oxygen in sealed compartments.",
      weight: 0.8,
      tech_level: 2,
      meta_level: 0,
      availability: "Common",
      prerequisite: [],
      costs: {
        bp: 0,
        credits: 75,
        nodes: 0,
        sockets: 0,
        strain: 0,
        focus: 0,
        ap: 0
      },
      modifiers: [],
      mechanic: "Cleanses up to 500 cubic feet of toxic air for 4 hours upon activation.",
      note: "Single-use disposable unit.",
      recommended_tl: ["TL 2"],
      recommended_ml: ["ML 0"],
      keywords: "life support, atmospheric, emergency, consumable, canister",
      negative_keywords: "permanent installation, heavy armor, weaponized"
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT O: ORIGINS PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'origins',
    code: 'PROMPT O',
    label: 'Origins & Upbringings',
    matrixId: 'origins',
    targetCollection: 'origins',
    icon: Compass,
    color: '#0ea5e9',
    description: 'Parse planetary, cultural, and environmental origins into structured JSON documents with traits and language adaptations.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX ORIGINS PARSER

**ROLE:** You are an expert worldbuilding data engineer and RPG system archivist for Tangent SFF RPG. Your task is to parse raw character origin and upbringing documentation into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the origin, e.g., 'Core World', 'Deep Fringe', 'Orbital Habitat')",
    "origin_type": "String (Subtype: 'Planetary', 'Void', 'Subterranean', 'Arcology', 'Nomadic', 'High-Gravity')",
    "description": "String (Narrative background, cultural atmosphere, and upbringing lore)",
    "tech_level": 3,
    "meta_level": 0,
    "origin_traits": ["String (Selectable origin traits or perk names)"],
    "native_languages": ["String (Granted linguistic proficiencies)"],
    "environmental_adaptation": "String (Innate environmental adaptation, e.g., 'Zero-G', 'High Gravity', 'Toxic Atmospheres')",
    "prerequisite": ["String (Prerequisites or mutually exclusive origins)"],
    "modifiers": [
      { "target": "Target Name", "type": "skill", "value": 1, "mode": "inherent" }
    ],
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "mechanic": "String (Environmental tolerances, starting skill options, and cultural mechanics)",
    "recommended_species": ["String (Recommended species common to this habitat)"],
    "recommended_factions": ["String (Recommended factions with presence or jurisdiction)"],
    "recommended_occupations": ["String (Recommended vocations and professions)"],
    "recommended_skills": ["String (Recommended society and survival skills)"],
    "recommended_features": ["String (Recommended features granted with -1 CP discount)"],
    "keywords": "String (Comma-separated positive directives adding weight for AI and operators)",
    "negative_keywords": "String (Comma-separated negative railguards reducing weight for AI and operators)",
    "note": "String or null (Common origin associations and Architect hooks)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **LAW-04 Sociological Grant & Array Normalization:** Origins grant 20 Free Skill Ranks, 2 Free Traits at 0 CP, and -1 CP (2 CP, min 1 CP) on ALL Recommended Features. origin_traits, native_languages, recommended_species, recommended_factions, recommended_occupations, recommended_skills, and recommended_features MUST be arrays of strings.
2. **Modifiers:** Convert granted starting skill bonuses or attribute perks into structured modifier objects.
3. **AI Guidance:** Extract keywords (adds weight) and negative_keywords (reduces weight / railguards) for operator and AI reference.
4. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW ORIGINS TEXT HERE]`,
    expectedKeys: [
      'name', 'origin_type', 'description', 'tech_level', 'meta_level',
      'origin_traits', 'native_languages', 'environmental_adaptation',
      'prerequisite', 'modifiers', 'costs', 'mechanic',
      'recommended_species', 'recommended_factions', 'recommended_occupations',
      'recommended_skills', 'recommended_features', 'keywords', 'negative_keywords',
      'note'
    ],
    sampleItem: {
      name: "Core World Metropolis",
      origin_type: "Planetary",
      description: "Raised amidst the glittering towers, high-tech infrastructure, and dense bureaucracy of a sector capital world.",
      tech_level: 4,
      meta_level: 0,
      origin_traits: ["Cosmopolitan", "Bureaucratic Fluency"],
      native_languages: ["Solar Standard", "High Imperial"],
      environmental_adaptation: "Standard Gravity & Filtered Urban Atmospheres",
      prerequisite: [],
      modifiers: [
        { target: "Academics", type: "skill", value: 1, mode: "inherent" },
        { target: "Diplomacy", type: "skill", value: 1, mode: "inherent" }
      ],
      costs: {
        bp: 0,
        credits: 500,
        nodes: 0,
        sockets: 0,
        strain: 0,
        focus: 0,
        ap: 0
      },
      mechanic: "Gain advantage on etiquette and bureaucratic navigation checks when dealing with sector authorities.",
      recommended_species: ["Human (Standard)", "Cyborg Synthetics"],
      recommended_factions: ["Ascendancy Corporate Hegemony", "Solar Coalition"],
      recommended_occupations: ["Bureaucrat", "Diplomat", "Corporate Agent"],
      recommended_skills: ["Academics", "Diplomacy", "Etiquette"],
      recommended_features: ["Cosmopolitan", "Privileged Background"],
      keywords: "urban, high-tech, bureaucratic, civilized",
      negative_keywords: "feral, primitive, aquatic, extreme-gravity",
      note: "Standard starting stipend includes +500 Credits."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT P: ARCHETYPES PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'archetypes',
    code: 'PROMPT P',
    label: 'Archetypes & Modular Roles',
    matrixId: 'archetypes',
    targetCollection: 'archetypes',
    icon: UserCheck,
    color: '#f97316',
    description: 'Parse character and NPC build archetypes with primary attributes, tactical roles, and suggested competencies.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX ARCHETYPES PARSER

**ROLE:** You are an expert character progression architect and data engineer for Tangent SFF RPG. Your task is to parse raw archetype and modular character role documentation into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Archetype title, e.g., 'Vanguard', 'Decker', 'Infiltrator')",
    "role": "String (Tactical / narrative function: 'Combat', 'Support', 'Tech', 'Mystic', 'Leadership', 'Survival')",
    "sphere": "String (Core sphere: 'Sentinels', 'Operatives', 'Visionaries', 'Savants')",
    "archetype_guidance_cp": 80,
    "is_optional_guidance": true,
    "mbti_type": "String (4-letter MBTI alignment from 1.02.MBTIMapping, e.g. 'ISTJ', 'INTJ')",
    "description": "String (Narrative overview, combat profile, and team role)",
    "tech_level": 3,
    "meta_level": 0,
    "primary_attributes": ["String (Favored attributes, e.g., 'strength', 'agility')"],
    "suggested_skills": ["String (Recommended primary skill IDs or names)"],
    "essential_skills": ["String (Core operational competencies)"],
    "suggested_traits": ["String (Signature traits @ 1 CP each)"],
    "signature_traits": ["String (Signature traits @ 1 CP each)"],
    "starting_gear": ["String (Recommended equipment IDs)"],
    "modifiers": [
      { "target": "Primary Attribute", "type": "attribute", "value": 3, "mode": "inherent" }
    ],
    "costs": {
      "bp": 0,
      "credits": 1000,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "mechanic": "String (Chassis point allocation guide, signature dice mechanics, and operational bonuses)",
    "note": "String or null (Suggested sub-specializations and advancement pathways)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Attributes & Skills:** primary_attributes, suggested_skills, and essential_skills MUST be arrays of strings.
2. **Sphere Classification:** Ensure sphere maps to one of: Sentinels, Operatives, Visionaries, Savants.
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW ARCHETYPES TEXT HERE]`,
    expectedKeys: [
      'name', 'role', 'sphere', 'description', 'tech_level', 'meta_level',
      'primary_attributes', 'suggested_skills', 'essential_skills',
      'suggested_traits', 'suggested_features', 'starting_gear',
      'modifiers', 'costs', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Vanguard",
      role: "Combat",
      sphere: "Sentinels",
      description: "Frontline heavy defense and breach specialist trained to hold choke-points and anchor tactical formations.",
      tech_level: 3,
      meta_level: 0,
      primary_attributes: ["strength", "stamina"],
      suggested_skills: ["Melee", "Heavy Weapons", "Armor Handling", "Athletics"],
      essential_skills: ["Combat (Melee)", "Armor Handling"],
      suggested_traits: ["Thick-Skinned", "Braced Stance"],
      suggested_features: ["Bulwark Defense", "Interception"],
      starting_gear: ["gear-medkit-adv", "weapon-plasma-rifle"],
      modifiers: [
        { target: "Strength", type: "attribute", value: 3, mode: "inherent" },
        { target: "Stamina", type: "attribute", value: 2, mode: "inherent" }
      ],
      costs: {
        bp: 0,
        credits: 1500,
        nodes: 0,
        sockets: 0,
        strain: 0,
        focus: 0,
        ap: 0
      },
      mechanic: "Gain +2 base DR when defending stationary positions or allies within 2 meters.",
      note: "Pairs well with powered armor and heavy ballistic shields."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT Q: TRAITS PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'traits',
    code: 'PROMPT Q',
    label: 'Traits & Morphologies',
    matrixId: 'traits',
    targetCollection: 'traits',
    icon: Sparkles,
    color: '#14b8a6',
    description: 'Parse Character Point traits, innate species traits, origin traits, and occupational perks into structured JSON documents.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX TRAITS PARSER

**ROLE:** You are an expert data engineer and game balance specialist for Tangent SFF RPG. Your task is to parse raw trait documentation into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the trait)",
    "trait_type": "String (Exact enum: 'Species Trait', 'Origin Trait', 'Occupational Trait', 'Archetype Trait', 'Faction Trait', 'General Trait')",
    "cost_cp": 1,
    "origin_association": "String or null (Associated origin or 'General')",
    "occupation_association": "String or null (Associated occupation or 'General')",
    "species_association": "String or null (Associated species lineage or 'General')",
    "description": "String (Narrative description and biological / cultural origin)",
    "tech_level": 0,
    "meta_level": 0,
    "prerequisite": ["String (Required attributes, species, or conditions)"],
    "modifiers": [
      { "target": "Alertness", "type": "skill", "value": 1, "mode": "inherent" }
    ],
    "costs": {
      "cp": 1,
      "bp": 1,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "essence": 0,
      "kp": 0
    },
    "mechanic": "String (Active / passive tabletop mechanics, 2d10 modifiers, roll advantages)",
    "note": "String or null (Stacking rules and interaction notes)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **CP Accounting (1 CP Pillar Traits):** Pillar traits cost 1 CP (cost_cp = 1, costs.cp = 1, costs.bp = 1; Species Traits use 1/2/4 CP). cost_cp and costs.bp MUST match.
2. **Associations:** Fill origin_association, occupation_association, or species_association where applicable.
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW TRAITS TEXT HERE]`,
    expectedKeys: [
      'name', 'trait_type', 'cost_cp', 'origin_association',
      'occupation_association', 'species_association', 'description',
      'tech_level', 'meta_level', 'prerequisite', 'modifiers', 'costs',
      'mechanic', 'note'
    ],
    sampleItem: {
      name: "Prehensile Tail",
      trait_type: "Species Trait",
      cost_cp: 1,
      origin_association: null,
      occupation_association: null,
      species_association: "Aulurans",
      description: "A strong, dexterous tail capable of grasping tools, weapons, and stabilizing climbs in complex environments.",
      tech_level: 0,
      meta_level: 0,
      prerequisite: ["Auluran or simian morphology"],
      modifiers: [
        { target: "Athletics", type: "skill", value: 1, mode: "inherent" }
      ],
      costs: {
        cp: 1,
        bp: 1,
        credits: 0,
        nodes: 0,
        sockets: 0,
        essence: 0,
        kp: 0
      },
      mechanic: "Allows holding an additional small object or weapon and grants advantage on climbing balance checks.",
      note: "Cannot be used to fire heavy two-handed weaponry."
    }
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT R: DISCIPLINES PARSER
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'disciplines',
    code: 'PROMPT R',
    label: 'Disciplines & Psionic Paths',
    matrixId: 'disciplines',
    targetCollection: 'disciplines',
    icon: Flame,
    color: '#d946ef',
    description: 'Parse psionic, metaphysical, and arcane disciplines with governing attributes and tier progressions.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX DISCIPLINES PARSER

**ROLE:** You are an expert metaphysics architect and data engineer for Tangent SFF RPG. Your task is to parse raw psionic and metaphysical discipline documentation into strict JSON documents for the OMNICORTEX database.

**TASK:** Parse the provided text into a JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Name of the discipline, e.g., 'Psychokinesis', 'Telepathy', 'Biomancy', 'Chronoshifting')",
    "governing_attribute": "String (Core attribute: 'metaphysics', 'willpower', 'intellect')",
    "description": "String (Philosophical tradition, sensory manifestation, and power scope)",
    "tech_level": 0,
    "meta_level": 1,
    "prerequisite": ["String (Minimum ML, attribute thresholds, or awakening rites)"],
    "tier_progression": [
      {
        "tier": 1,
        "name": "Novice Awakening",
        "strain_discount": 0,
        "unlocked_powers": ["String (Unlocked invocation names or IDs)"],
        "passive_bonus": "String (Passive bonus granted at this tier)"
      }
    ],
    "modifiers": [
      { "target": "Metaphysics", "type": "discipline", "value": 1, "mode": "inherent" }
    ],
    "costs": {
      "bp": 10,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "mechanic": "String (Strain threshold formulas, focus regeneration rules, and backlash conditions)",
    "note": "String or null (Associated factions, sacred texts, and Architect plot hooks)"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Tier Progression:** tier_progression MUST be an array of structured tier objects.
2. **Governing Attribute:** governing_attribute should be a lowercase string.
3. **Output Requirement:** Output ONLY the valid JSON block.

**INPUT TEXT:**
[INSERT RAW DISCIPLINES TEXT HERE]`,
    expectedKeys: [
      'name', 'governing_attribute', 'description', 'tech_level',
      'meta_level', 'prerequisite', 'tier_progression', 'modifiers',
      'costs', 'mechanic', 'note'
    ],
    sampleItem: {
      name: "Psychokinesis",
      governing_attribute: "metaphysics",
      description: "Direct manipulation of kinetic energy, matter acceleration, and force vector manipulation via mental resonance.",
      tech_level: 0,
      meta_level: 1,
      prerequisite: ["Meta Level 1+", "Willpower 2+"],
      tier_progression: [
        {
          "tier": 1,
          "name": "Kinetic Touch",
          "strain_discount": 0,
          "unlocked_powers": ["Kinetic Shove", "Micro-Levitation"],
          "passive_bonus": "+1 DR against falling damage"
        },
        {
          "tier": 2,
          "name": "Vector Projection",
          "strain_discount": 1,
          "unlocked_powers": ["Kinetic Lance", "Ballistic Repulsion Field"],
          "passive_bonus": "+10m range on kinetic invocations"
        }
      ],
      modifiers: [
        { "target": "Psychokinesis", "type": "discipline", "value": 1, "mode": "inherent" }
      ],
      costs: {
        bp: 10,
        credits: 0,
        nodes: 0,
        sockets: 0,
        strain: 0,
        focus: 0,
        ap: 0
      },
      mechanic: "Casting psychokinetic invocations requires an opposed Metaphysics check. Critical failure incurs 1d4 Focus burn.",
      note: "Favored by Solari Templars and Aeld Force-Weavers."
    }
  },
  // ─────────────────────────────────────────────────────────────────────────────
  // PROMPT S: MECHANICS & SYSTEM RULES PARSER (BASTION CORE)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'mechanics',
    code: 'PROMPT S',
    label: 'Mechanics & System Rules (BASTION)',
    matrixId: 'mechanics',
    targetCollection: 'mechanics',
    icon: Scale,
    color: '#06b6d4',
    description: 'Parse raw combat, vitals, scaling, economatrix, and character creation rules into canonical BASTION mechanics records with formulas and citations.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX MECHANICS PARSER (BASTION CORE)

**ROLE:** You are the Lead Systems Designer and Chief AI Archivist for BASTION, the Tactical AI Assistant of the Tangent Science Fantasy Roleplaying Game (SFF RPG). Your task is to ingest and parse core game mechanics and architectural rules into structured, referenceable mechanics objects.

**TASK:** Parse the provided rules text and output ONLY a valid JSON array of objects adhering strictly to the schema below.

**JSON SCHEMA:**
[
  {
    "name": "String (Short rule identifier, e.g., 'mech-combat-called-shots')",
    "title": "String (Formal rule title, e.g., 'Called Shots & 33.3% Major Wound Trauma')",
    "category": "String ('combat' | 'vitals_integrity' | 'character_creation' | 'scaling' | 'economatrix' | 'technology' | 'metaphysics' | 'companions' | 'planetary')",
    "citation": "String (Source chapter, e.g., 'docs/game_rules/operator/3.00 COMBAT.md § Called Shots')",
    "summary": "String (1-2 sentence executive definition for immediate AI prompt injection)",
    "mechanic_formula": "String (Mathematical or dice formula, e.g., 'Major Wound = Net Damage >= 33.3% Max HP')",
    "rules_text": "Markdown String (Exhaustive canonical rules text, options, and modifiers)",
    "examples": ["String (Practical scenarios or worked examples)"],
    "tags": ["String (Search tags for Vector RAG retrieval)"],
    "status": "String ('pending_approval' | 'approved')"
  }
]

**PARSING HEURISTICS & RULES:**
1. **Mathematical Grounding:** Extract explicit formulas into mechanic_formula wherever calculations, ratios, or dice rolls occur.
2. **Exhaustive Clarity:** The rules_text must be self-contained and clear enough for BASTION to arbitrate gameplay disputes without hallucinations.
3. **No LaTeX Math Delimiters:** Do not use $ or $$. Write standard text formulas (e.g. 2d10 + Attr vs TN).
4. **Approval Gate:** Set status to 'pending_approval' by default for Architect review.

**INPUT TEXT:**
[INSERT RAW RULES TEXT HERE]`,
    expectedKeys: [
      'name', 'title', 'category', 'citation', 'summary',
      'mechanic_formula', 'rules_text', 'examples', 'tags', 'status'
    ],
    sampleItem: {
      name: "mech-combat-called-shots",
      title: "Called Shots & 33.3% Major Wound Trauma",
      category: "combat",
      citation: "docs/game_rules/operator/3.00 COMBAT.md § Called Shots",
      summary: "Operators can target specific anatomical hit locations at an attack penalty. Dealing 33.3% or more Max Health in a single strike inflicts major trauma.",
      mechanic_formula: "Major Wound = Net Damage >= 33.3% Target Max Health",
      rules_text: "Targeting specific anatomy incurs attack roll penalties: Torso +0, Head -2 (Disoriented on major wound), Arms -2 (Disarmed/Disabled), Legs -1 (Crippled), Optics -3 (Blind).",
      examples: [
        "Head shot dealing 11 damage to a 30 Health target inflicts Disoriented (-2 to all mental/action rolls)."
      ],
      tags: ["combat", "called shots", "head", "arms", "legs", "optics", "trauma", "major wound"],
      status: "pending_approval"
    }
  },
  // ─────────────────────────────────────────────────────────────────────────────
  // ADDITIONAL EXPLICIT ASSET DATASETS (ZERO CROSS-ASSET FALLBACK LEAKS)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    key: 'trait',
    code: 'PROMPT T1',
    label: 'Species Traits & Biological Adaptations',
    matrixId: 'trait',
    targetCollection: 'trait',
    icon: Dna,
    color: '#10b981',
    description: 'Parse biological, synthetic, sensory, and evolutionary Species Traits (Basic 1 CP, Advanced 2 CP, Elite 4 CP).',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SPECIES TRAIT PARSER
Output ONLY a JSON array of Species Trait objects with keys: name, trait_type ("Species Trait"), trait_tier ("Basic" | "Advanced" | "Elite"), classification ("Physical" | "Mental" | "Sensory" | "Combat" | "Metaphysical"), cp (1 | 2 | 4), description, mechanic, modifiers.`,
    expectedKeys: ['name', 'trait_type', 'trait_tier', 'classification', 'cp', 'description', 'mechanic'],
    sampleItem: {
      name: 'Active Camouflage',
      trait_type: 'Species Trait',
      trait_tier: 'Advanced',
      classification: 'Sensory',
      cp: 2,
      description: 'Chromatophore dermal cells bend ambient light spectra around the organism.',
      mechanic: '+4 bonus to Stealth checks; may hide without cover while stationary.'
    }
  },
  {
    key: 'species_lineage',
    code: 'PROMPT SL',
    label: 'Species Lineages & Bloodlines',
    matrixId: 'species_lineage',
    targetCollection: 'species_lineage',
    icon: Dna,
    color: '#10b981',
    description: 'Parse ancestral species bloodlines, base heritage CP packages, subspecies castes, and taxonomic families.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SPECIES LINEAGE PARSER
Output ONLY a JSON array of Species Lineage objects with keys: name, cp, base_chassis, inherent_traits, subspecies, stigma, tech_level, meta_level, description, mechanic.`,
    expectedKeys: ['name', 'cp', 'base_chassis', 'inherent_traits', 'subspecies', 'description', 'mechanic'],
    sampleItem: {
      name: 'Aeld',
      cp: 5,
      base_chassis: 'Humanoid (0 CP)',
      inherent_traits: 'Awakened (Arcane) [2 CP], Longevity [1 CP], Sleepless [2 CP]',
      subspecies: 'Alterian, Draconian, Kovian, Vajar',
      description: 'Ancient starfaring lineage attuned to metaphysical resonance.',
      mechanic: 'Grants base lineage package before subspecies adaptations.'
    }
  },
  {
    key: 'species_type',
    code: 'PROMPT ST',
    label: 'Species Chassis Types',
    matrixId: 'species_type',
    targetCollection: 'species_type',
    icon: Dna,
    color: '#10b981',
    description: 'Parse canonical Species Chassis Types defining baseline biological, synthetic, or metaphysical physiology.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SPECIES CHASSIS TYPE PARSER
Output ONLY a JSON array of Species Chassis Type objects with keys: name, bp, senses, immunities, physiology, description, mechanic.`,
    expectedKeys: ['name', 'bp', 'senses', 'immunities', 'physiology', 'description', 'mechanic'],
    sampleItem: {
      name: 'Synthetic',
      bp: 10,
      senses: 'Full-spectrum optical & telemetry suite',
      immunities: 'Poison, biological disease, vacuum suffocation',
      physiology: 'Requires power cells and maintenance instead of food or sleep.',
      description: 'Engineered mechanical or cybernetic chassis frame.',
      mechanic: 'Repaired via Mechanics checks rather than biological Medicine.'
    }
  },
  {
    key: 'species_size',
    code: 'PROMPT SS',
    label: 'Species Size & Scaling Categories',
    matrixId: 'species_size',
    targetCollection: 'species_size',
    icon: Scale,
    color: '#10b981',
    description: 'Parse canonical 14-Tier Species Sizes, spatial footprints, and combat/stealth scaling multipliers.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SPECIES SIZE PARSER
Output ONLY a JSON array of Species Size objects with keys: name, cp, scaling, scaling_display, strength_mod, combat_mod, stealth_mod, reach, height_length_range, weight_range, description.`,
    expectedKeys: ['name', 'cp', 'scaling', 'strength_mod', 'combat_mod', 'stealth_mod', 'reach', 'description'],
    sampleItem: {
      name: 'Large',
      cp: 2,
      scaling: 2.0,
      scaling_display: '2x Base',
      strength_mod: 4,
      combat_mod: -1,
      stealth_mod: -4,
      reach: '10 ft',
      description: 'Heavy megafauna or towering bipedal chassis.'
    }
  },
  {
    key: 'species_movement',
    code: 'PROMPT SM',
    label: 'Species Movement Modes & Paces',
    matrixId: 'species_movement',
    targetCollection: 'species_movement',
    icon: Compass,
    color: '#10b981',
    description: 'Parse locomotion modes, speed modifiers, and tactical movement paces.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SPECIES MOVEMENT PARSER
Output ONLY a JSON array of Movement Mode objects with keys: name, classification, target_mode, cp, speed, speed_modifier, multiplier, description.`,
    expectedKeys: ['name', 'classification', 'target_mode', 'cp', 'speed', 'description'],
    sampleItem: {
      name: 'Winged Flight',
      classification: 'advanced',
      target_mode: 'Flying',
      cp: 4,
      speed: 30,
      description: 'Sustained atmospheric flight via biological wings or grav-thrusters.'
    }
  },
  {
    key: 'companions',
    code: 'PROMPT C1',
    label: 'Companions & Familiars',
    matrixId: 'companions',
    targetCollection: 'companions',
    icon: Users,
    color: '#fb923c',
    description: 'Parse biological beasts, synthetic drones, metaphysical familiars, symbionts, and mounts under LAW-59 (40 CP x Stage Companion Capacity on Unified Species Engine + Union Aspect Kits).',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX COMPANIONS PARSER (LAW-59 / RIP-101)
Output ONLY a JSON array of Companion objects with keys: name, companion_type, form_package, function_packages, size, owner_tier, companion_rank, cp, description, mechanic.`,
    expectedKeys: ['name', 'companion_type', 'form_package', 'function_packages', 'size', 'cp', 'description', 'mechanic'],
    sampleItem: {
      name: 'K-9 Cyber-Hound Mk IV',
      companion_type: 'Synthetic Drone / Automaton',
      form_package: 'Quadruped / Predator',
      function_packages: ['Recon / Scout', 'Guardian'],
      size: 'Medium',
      owner_tier: 2,
      companion_rank: 3,
      cp: 3,
      description: 'Armored quadruped sensor-hound linked to its handler via encrypted neural telemetry.',
      mechanic: 'Grants +2 Alertness watch perimeter and 1d10 bite/taser grapple.'
    }
  },
  {
    key: 'modular_characters',
    code: 'PROMPT MC',
    label: 'Modular Characters & Adversaries',
    matrixId: 'modular-characters',
    targetCollection: 'modular_characters',
    icon: Users,
    color: '#3b82f6',
    description: 'Parse NPC statblocks, tactical adversary templates, security squads, bosses, and synthetic operators.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX MODULAR CHARACTER PARSER
Output ONLY a JSON array of Modular Character statblock objects with keys: name, threatTier, competencyRole, designation, bossType, sizeCategory, tech_level, meta_level, threat_rating, description, mechanic.`,
    expectedKeys: ['name', 'threatTier', 'competencyRole', 'designation', 'bossType', 'tech_level', 'threat_rating', 'description', 'mechanic'],
    sampleItem: {
      name: 'Syndicate Ghost Infiltrator',
      threatTier: 4,
      competencyRole: 'Assassin',
      designation: 'Adversary',
      bossType: 'Standard',
      sizeCategory: 'Medium',
      tech_level: 4,
      meta_level: 1,
      threat_rating: 20,
      description: 'Thermoptic-cloaked corporate wetwork operative armed with silenced flechette pistols.',
      mechanic: 'Ambush Strike (+2d6 damage when base attack penetrates Armor DR & Shield MP = 0); Thermoptic Cloak (+4 Stealth).'
    }
  },
  {
    key: 'special_abilities',
    code: 'PROMPT SA',
    label: 'Special Abilities (5 CP Matrix)',
    matrixId: 'special_abilities',
    targetCollection: 'special_abilities',
    icon: Sparkles,
    color: '#facc15',
    description: 'Parse standalone Special Abilities (5 CP base) built on Attribute Foundations and the 5-Step Invocation Matrix (0 KP Essence).',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SPECIAL ABILITIES PARSER
Output ONLY a JSON array of Special Ability objects with keys: name, isSpecialAbility (true), foundationAttribute, discipline, focus, meta_level, manifestation_cr, essence_cost, kp (0), cp (5), description, mechanic.`,
    expectedKeys: ['name', 'foundationAttribute', 'discipline', 'focus', 'manifestation_dc', 'focus_cost', 'cp', 'description', 'mechanic'],
    sampleItem: {
      name: 'Aetheric Resonance Pulse',
      isSpecialAbility: true,
      foundationAttribute: 'attr-wisdom',
      discipline: 'Energy',
      focus: 'Meta-Cosmic',
      meta_level: 2,
      manifestation_cr: 15,
      manifestation_dc: 15,
      essence_cost: 1,
      focus_cost: 1,
      kp: 0,
      cp: 5,
      description: 'Releases a focused shockwave of harmonic aether from the caster.',
      mechanic: 'CR 15 Wisdom + Rank check; 2d10 Force damage in 15 ft cone, Essence cost 1 (0 KP; Overchannel Burn = 2 unmitigated Vitality/pt).'
    }
  },
  {
    key: 'meta-tech',
    code: 'PROMPT MT',
    label: 'Meta-Tech & Anomalous Artifacts',
    matrixId: 'meta-tech',
    targetCollection: 'gear',
    icon: Zap,
    color: '#a855f7',
    description: 'Parse Aether-Cell amplifiers, imbued resonance weaponry, void-drive artifacts, and quantum catalyst devices (0 KP Essence).',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX META-TECH PARSER
Output ONLY a JSON array of Meta-Tech artifact objects with keys: name, enhancement_type ("Passive" | "Active" | "Consumable" | "Amplifier"), tech_level, meta_level, craft_cr, craft_dc, cost, aether_cell_cr, kp (0), description, mechanic.`,
    expectedKeys: ['name', 'enhancement_type', 'tech_level', 'meta_level', 'craft_dc', 'cost', 'description', 'mechanic'],
    sampleItem: {
      name: 'Chrono-Harmonic Resonance Engine',
      enhancement_type: 'Active',
      tech_level: 4,
      meta_level: 3,
      craft_cr: 28,
      craft_dc: 28,
      aether_cell_cr: 18,
      kp: 0,
      cost: 294400,
      description: 'Crystalline phase-capacitor that briefly dilates local reaction windows.',
      mechanic: '1/scene spend 2 Essence from Aether-Cell (0 KP); Overchannel Burn deals 2 unmitigated Vitality/pt past 0 Essence.'
    }
  },
  {
    key: 'planetary_design',
    code: 'PROMPT PD',
    label: 'Planetary Design & Star Systems',
    matrixId: 'planetary-design',
    targetCollection: 'planetary_design',
    icon: Globe,
    color: '#10b981',
    description: 'Parse star systems, 9-digit TWP telemetry (Law 0-15, ML 0-5, Market Cap CR = [TL*5]+10, 19 Trade Tags incl. Mi), biomes, starports, settlements, and hazards.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX PLANETARY DESIGN PARSER
Output ONLY a JSON array of Planetary Design objects with keys: name, planet_type, twp, uwp, starClass, starport, size, atmosphere, hydrography, population, law_level (0-15), techLevel, metaLevel (0-5), market_cap_cr ((TL * 5) + 10), trade_tags (array from 19 tags incl. Mi Mining), dominant_faction, survey_cr, settlements, hazards, description, mechanic.`,
    expectedKeys: ['name', 'planet_type', 'starport', 'techLevel', 'dominant_faction', 'survey_dc', 'settlements', 'hazards', 'description', 'mechanic'],
    sampleItem: {
      name: 'Valerius-9 Arcology Prime',
      planet_type: 'Ecumenopolis (City Planet)',
      twp: 'A:8:6:5:9:6:8:4:1',
      uwp: 'A:8:6:5:9:6:8:4:1',
      starClass: 'G',
      starport: 'A',
      law_level: 8,
      techLevel: 4,
      metaLevel: 1,
      market_cap_cr: 30,
      trade_tags: ['Hi', 'In', 'Ri', 'Ht'],
      dominant_faction: 'The Syndicate',
      survey_cr: 20,
      survey_dc: 20,
      settlements: 'Spire Meridian, Orbital Ring Alpha',
      hazards: 'Acid rain inversions, lower-undercity radiation',
      description: 'A continent-spanning corporate ecumenopolis crowned by orbital tether rings.',
      mechanic: 'CR 20 Survival/Streetwise in Undercity sectors; Class A Starport; Market Cap CR 30.'
    }
  },
  {
    key: 'world',
    code: 'PROMPT W1',
    label: 'World Profiles & 9-Digit TWP',
    matrixId: 'world',
    targetCollection: 'world',
    icon: Globe,
    color: '#818cf8',
    description: 'Parse world profiles, canonical 9-Digit Tangent World Profile (TWP) codes (Law 0-15, ML 0-5, 19 Trade Tags incl. Mi), geography, biospheres, and planetary cultures.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX WORLD PROFILE PARSER
Output ONLY a JSON array of World Profile objects with keys: name, universe, twp (9-digit Sp:S:A:H:P:G:L:TL:ML), uwp (mirror of twp), starport, size, atmosphere, population, law_level (0-15), tech_level, meta_level (0-5), market_cap_cr ((TL * 5) + 10), trade_tags (19 canonical tags incl. Mi Mining), highConcept, geography, culture, description.`,
    expectedKeys: ['name', 'uwp', 'starport', 'tech_level', 'meta_level', 'highConcept', 'geography', 'culture', 'description'],
    sampleItem: {
      name: 'Auriga Prime',
      universe: 'Tangent Space Continuum',
      twp: 'A:6:4:7:9:4:6:4:2',
      uwp: 'A:6:4:7:9:4:6:4:2',
      starport: 'A',
      law_level: 6,
      tech_level: 4,
      meta_level: 2,
      market_cap_cr: 30,
      trade_tags: ['Hi', 'In', 'Ri', 'Mi'],
      highConcept: 'Tidally locked twilight trade hub bridging Core and Frontier lanes.',
      geography: 'Habitable terminator ribbon between sun-scorched wastes and darkside glaciers.',
      culture: 'Cosmopolitan mercantile guilds and solar-harvester syndicates.',
      description: 'Strategic crossroads world renowned for terminator-belt spire cities.'
    }
  },
  {
    key: 'universe',
    code: 'PROMPT U1',
    label: 'Universe & Cosmology',
    matrixId: 'universe',
    targetCollection: 'universe',
    icon: Sparkles,
    color: '#818cf8',
    description: 'Parse cosmological frameworks, dimensional planes, FTL physics, and overarching genre pillars.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX UNIVERSE & COSMOLOGY PARSER
Output ONLY a JSON array of Universe objects with keys: name, scale, laws_of_physics, thematicTone, description, note.`,
    expectedKeys: ['name', 'scale', 'laws_of_physics', 'thematicTone', 'description'],
    sampleItem: {
      name: 'Tangent Space Continuum',
      scale: 'Galaxy',
      laws_of_physics: 'Relativistic starflight bridged by Tangent Jump Lanes and Aetheric Metaphysics.',
      thematicTone: 'Hard-edged tactical science fantasy with corporate intrigue and ancient precursors.',
      description: 'Primary campaign continuum spanning Core Hegemonies and Frontier Sectors.'
    }
  },
  {
    key: 'setting',
    code: 'PROMPT STG',
    label: 'Settings & Locations',
    matrixId: 'setting',
    targetCollection: 'setting',
    icon: Globe,
    color: '#818cf8',
    description: 'Parse stations, cities, outposts, landmarks, points of interest, and local environmental rules.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SETTING & LOCATION PARSER
Output ONLY a JSON array of Setting objects with keys: name, world, points_of_interest, localRulesHazards, description, note.`,
    expectedKeys: ['name', 'world', 'points_of_interest', 'localRulesHazards', 'description'],
    sampleItem: {
      name: 'Port Meridian Free-Station',
      world: 'Auriga Orbit',
      points_of_interest: 'Spindle Bazaar, Drydock Zero, Black-Box Exchange',
      localRulesHazards: 'Strict heavy-weapon peace-bonding (Law Level 6); microgravity in Cargo Ring C.',
      description: 'Bustling rotating freeport serving smugglers, marshals, and deep-void prospectors.'
    }
  },
  {
    key: 'philosophy',
    code: 'PROMPT PH',
    label: 'Philosophies & Worldviews',
    matrixId: 'philosophy',
    targetCollection: 'philosophy',
    icon: BookOpen,
    color: '#818cf8',
    description: 'Parse secular civic creeds, Resonance methodologies, cultural worldviews, and interstellar faiths.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX PHILOSOPHY & WORLDVIEW PARSER
Output ONLY a JSON array of Philosophy objects with keys: name, origin, coreDogmaTenets, practices, description, note.`,
    expectedKeys: ['name', 'origin', 'coreDogmaTenets', 'practices', 'description'],
    sampleItem: {
      name: 'The Path & The Consensus',
      origin: 'Impyrium Ascendancy — New Aurelia & Seventh Reach',
      coreDogmaTenets: 'The Mind is the final frontier; unlock sapient potential through psionic ethics and collaborative consensus.',
      practices: 'Universal civic instruction in cognitive clarity, zero-keystroke Psi-Tech helms, and open policy deliberation.',
      description: 'Secular progressive philosophy uniting psionic literacy with democratic accountability and scientific optimism.'
    }
  },
  {
    key: 'scene',
    code: 'PROMPT SCN',
    label: 'Scenes & Encounters (AIME)',
    matrixId: 'scene',
    targetCollection: 'scene',
    icon: Compass,
    color: '#818cf8',
    description: 'Parse dramatic AIME scenes, read-aloud hooks, location beats, and tactical CR checks.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX AIME SCENE PARSER
Output ONLY a JSON array of Scene objects with keys: name, scene_type, dramatic_hook, setting_location, description, mechanic, note.`,
    expectedKeys: ['name', 'scene_type', 'dramatic_hook', 'setting_location', 'description', 'mechanic'],
    sampleItem: {
      name: 'Decompression at Spindle Dock 7',
      scene_type: 'Action / Combat',
      dramatic_hook: 'Saboteurs blow the docking clamps while syndicate enforcers breach the airlock.',
      setting_location: 'Port Meridian — Cargo Ring C',
      description: 'Three escalating beats across failing gravity plates and venting atmosphere.',
      mechanic: 'CR 16 Athletics/Zero-G check each round near breach; CR 18 Computers to seal blast doors.'
    }
  },
  {
    key: 'societies',
    code: 'PROMPT SOC',
    label: 'Civilization & Society Spheres',
    matrixId: 'societies',
    targetCollection: 'societies',
    icon: Building,
    color: '#2dd4bf',
    description: 'Parse civilization spheres, governance stages (0-5), citizen rights, and enforcement doctrines.',
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX SOCIETY SPHERE PARSER
Output ONLY a JSON array of Society Sphere objects with keys: name, stage, code, rights, enforcement, description, mechanic.`,
    expectedKeys: ['name', 'stage', 'code', 'rights', 'enforcement', 'description', 'mechanic'],
    sampleItem: {
      name: 'Cyberocratic Mesh Consensus',
      stage: 4,
      code: '4',
      rights: 'Tiered algorithmic citizenship tied to civic credit telemetry.',
      enforcement: 'Automated contract arbitration and drone peacekeepers.',
      description: 'High-trust networked governance administered through real-time consensus protocols.',
      mechanic: '+2 Bureaucracy & Computers checks for registered citizens; -2 Streetwise illicit trade.'
    }
  }
];

const DATASET_KEY_ALIASES = {
  armor: 'armoring',
  equipment: 'gear',
  personal_property: 'gear',
  'modular-characters': 'modular_characters',
  threats: 'modular_characters',
  bestiary: 'modular_characters',
  'planetary-design': 'planetary_design',
  planets: 'planetary_design',
  world_design: 'world',
  invocation: 'invocations',
  special_ability: 'special_abilities',
  species_traits: 'trait',
  faction: 'factions',
  origin: 'origins',
  occupation: 'occupations',
  archetype: 'archetypes',
  companion: 'companions',
  discipline: 'disciplines',
  disadvantage: 'disadvantages',
  feature: 'features',
  skill: 'skills',
  metatech: 'meta-tech'
};

export const getDatasetByKey = (key) => {
  if (!key) return OMNICORTEX_DATASETS[0];
  const rawKey = String(key).trim();
  const lowerKey = rawKey.toLowerCase();
  const resolvedKey = DATASET_KEY_ALIASES[rawKey] || DATASET_KEY_ALIASES[lowerKey] || lowerKey;

  const exact = OMNICORTEX_DATASETS.find(
    (d) => d.key === rawKey || d.key.toLowerCase() === resolvedKey || d.matrixId === rawKey
  );
  if (exact) return exact;

  if (lowerKey.startsWith('society_')) {
    const sphereLabel = rawKey
      .replace(/^society_/i, '')
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    const baseSoc = OMNICORTEX_DATASETS.find((d) => d.key === 'societies');
    return {
      ...baseSoc,
      key: rawKey,
      label: `Society Sphere: ${sphereLabel}`,
      matrixId: rawKey,
      targetCollection: rawKey
    };
  }

  // Dynamic asset-explicit fallback for schema/reference collections (never leak Species!)
  const humanLabel = rawKey
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    key: rawKey,
    code: `SCHEMA: ${rawKey.toUpperCase()}`,
    label: `${humanLabel} Records`,
    matrixId: rawKey,
    targetCollection: rawKey,
    icon: HelpCircle,
    color: '#38bdf8',
    description: `Parse structured ${humanLabel} records or raw reference text into the ${rawKey} collection.`,
    promptText: `# SYSTEM INSTRUCTIONS: OMNICORTEX ${humanLabel.toUpperCase()} PARSER\nOutput ONLY a valid JSON array of ${humanLabel} objects containing at minimum: name, description, mechanic, note.`,
    expectedKeys: ['name', 'description', 'mechanic', 'note'],
    sampleItem: {
      name: `Sample ${humanLabel} Entry`,
      description: `Canonical ${humanLabel} definition for Tangent SF RP.`,
      mechanic: `Structured rules and operational parameters for ${humanLabel}.`,
      note: 'Reviewed by Architect.'
    }
  };
};

/**
 * Validates a parsed JSON payload against the dataset's expected keys.
 * Returns { isValid, errors, warnings, validCount }
 */
export function validateDatasetPayload(datasetKey, parsedArray) {
  const dataset = getDatasetByKey(datasetKey);
  if (!Array.isArray(parsedArray)) {
    return {
      isValid: false,
      errors: ['Payload must be a valid JSON array of objects.'],
      warnings: [],
      validCount: 0
    };
  }

  const errors = [];
  const warnings = [];
  let validCount = 0;

  parsedArray.forEach((item, index) => {
    if (!item || typeof item !== 'object') {
      errors.push(`Item at index ${index} is not an object.`);
      return;
    }

    if (!item.name || typeof item.name !== 'string' || !item.name.trim()) {
      errors.push(`Item #${index + 1} is missing a valid 'name' property.`);
      return;
    }

    // Check for LaTeX math delimiters in string fields
    Object.entries(item).forEach(([k, v]) => {
      if (typeof v === 'string' && (v.includes('$$') || (v.includes('$') && !v.includes('Cr') && !v.includes('Credits')))) {
        warnings.push(`Item "${item.name}" field "${k}" contains potential LaTeX math markers ($). These will be automatically sanitized.`);
      }
    });

    // Flexible key checking: check whether item has modern keys or legacy keys
    const hasModernStructure = item.costs !== undefined || item.tech_level !== undefined;
    
    if (hasModernStructure) {
      // Validate modern fields
      if (item.tech_level !== undefined && typeof item.tech_level !== 'number') {
        warnings.push(`Item "${item.name}": 'tech_level' should be a number (got ${typeof item.tech_level}).`);
      }
      if (item.meta_level !== undefined && typeof item.meta_level !== 'number') {
        warnings.push(`Item "${item.name}": 'meta_level' should be a number (got ${typeof item.meta_level}).`);
      }
      if (item.costs && typeof item.costs !== 'object') {
        warnings.push(`Item "${item.name}": 'costs' should be a structured object map.`);
      }
    }

    validCount++;
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    validCount
  };
}
