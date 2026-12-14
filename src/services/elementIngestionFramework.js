/**
 * @file elementIngestionFramework.js
 * @description Canonical ADE Element Ingestion Framework, Field Purpose & Formatting Catalog,
 * and Ready-to-Use Markdown / Portable AIME JSON Template Generator across all 17 canonical element types.
 *
 * Pure ESM module (zero React/DOM top-level dependencies) usable in browser UI, Node CLI, and tests.
 */

import {
  ELEMENT_TYPES,
  ELEMENT_SCHEMAS,
  ELEMENT_TYPE_ALIASES,
  PROPERTY_SUBCATEGORIES,
  PERSONA_SUBCATEGORIES,
  METAPHYSICS_SUBCATEGORIES,
  LOREBOOK_TRIGGER_SCHEMA_FIELDS,
  GUIDANCE_DIRECTIVE_SCHEMA_FIELDS,
  AIME_CORE_MODULES,
  getElementFileExtension,
  normalizeElementType
} from '../pages/Foundry/ElementForge/elementSchemas.js';
import { ADE_TYPE_TO_CORTEX_COLLECTIONS } from '../utils/cortex/cortexCollectionMaps.js';
import { AIME_CANONICAL_GEMS, EXTENDED_GEMS } from '../pages/Foundry/StoryModule/guidanceGemsConfig.js';
import { AIME_SCHEMA_URL, AIME_VERSION, EXTENSION_TO_TYPE_MAP } from './aimeAssetFileService.js';

const LOREBOOK_KEYS = new Set(LOREBOOK_TRIGGER_SCHEMA_FIELDS.map((f) => f.key));
const GUIDANCE_DIRECTIVE_KEYS = new Set(GUIDANCE_DIRECTIVE_SCHEMA_FIELDS.map((f) => f.key));

/**
 * Canonical metadata, purpose, boundaries, integrations, and sample seeds for all 17 ADE element types.
 */
export const ELEMENT_TYPE_METADATA = {
  Persona: {
    family: 'entity',
    familyLabel: 'Entities & Beings',
    purpose:
      'Represents a named character, NPC, operative, companion, or adversary. Powers narrative dialogue, Persona Folio / Modular Character Matrix (MCM) statblocks, and autonomous VTT stage routines.',
    whenToUse:
      'Use for any distinct individual (ally, fixer, patron, villain, boss, or recruitable NPC) with personal motivations, appearance, or combat stats.',
    whenNotToUse:
      'Do not use for an entire biological lineage (use Species) or an organization/group (use Faction).',
    integrations: [
      'Element Forge (Persona Maker)',
      'Persona Folio & Public Roster',
      'Modular Character Matrix (MCM)',
      'VTT Stage Tokens & Autonomous AI Scripts',
      'Dynamic Lorebook Scanner',
      'Story Weaver WikiLinks'
    ],
    subcategories: PERSONA_SUBCATEGORIES,
    subcategoryFieldKey: 'personaSubcategory',
    sampleTitle: 'Commander Lyra Vance',
    sampleDescription: 'Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.',
    sampleTags: ['Operative', 'Medic', 'Dock 9']
  },
  Species: {
    family: 'entity',
    familyLabel: 'Entities & Beings',
    purpose:
      'Defines a playable or non-player sentient lineage, xenobiological clade, or synthetic construct classification. Establishes baseline physiology (Organic 30/30 vs. Synthetic 60 SP), innate traits, and galactic niche.',
    whenToUse:
      'Use when defining a biological or artificial species, subspecies, or lineage shared across multiple characters or worlds.',
    whenNotToUse:
      'Do not use for a single named character (use Persona) or a political/corporate organization (use Faction).',
    integrations: [
      'Element Forge (Species Creator)',
      'OmniCortex DBM (species)',
      'Persona Maker Lineage Linking',
      'Dynamic Lorebook Scanner',
      'Artist Hub Visual Synthesis'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Alterian Void-Striders',
    sampleDescription: 'Silicon-laced humanoids adapted to zero-gravity stations and high-radiation corridors.',
    sampleTags: ['Species', 'Zero-G', 'Lineage']
  },
  Faction: {
    family: 'entity',
    familyLabel: 'Entities & Beings',
    purpose:
      'Models an organized power bloc—megacorporation, syndicate, sovereign navy, guild, or cult—including public vs. hidden agendas, military doctrine, diplomatic posture, and visual design language.',
    whenToUse:
      'Use for any organized group with leadership, territory, assets, agendas, or faction reputation mechanics.',
    whenNotToUse:
      'Do not use for an abstract belief system without an organization (use Philosophy) or an individual commander (use Persona).',
    integrations: [
      'Element Forge',
      'OmniCortex DBM (factions)',
      'CRISP Visual Synthesis (Faction Skins)',
      'Visual Story Graph & Campaign Clocks',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Kestrel Salvage Syndicate',
    sampleDescription: 'Semi-autonomous orbital salvage cartel monopolizing jump-gate tug lanes in Sector 4.',
    sampleTags: ['Faction', 'Syndicate', 'Sector 4']
  },
  Property: {
    family: 'relic',
    familyLabel: 'Property, Ordnance & Tech',
    purpose:
      'Unified container for tangible assets, gear, and technological paradigms across 8 subcategories: weaponry, armoring, augmentations, gear, mecha, architecture, technology, and other. Anchors EUFT Economatrix CR-to-Credit valuation and VTT stage interactivity.',
    whenToUse:
      'Use for any weapon, armor suit, cybernetic augmentation, tool, vehicle/mecha, facility schematic, relic, or foundational technology.',
    whenNotToUse:
      'Do not use for pure psionic/metaphysical powers or invocations (use Metaphysics) or full playable locations (use Setting or Scene).',
    integrations: [
      'Element Forge (Technology Forge)',
      'OmniCortex DBM (weaponry, armoring, augmentations, gear, mecha, architecture, technology, other)',
      'Economatrix EUFT Cost/Craft CR Calibrator',
      'Persona Folio Inventory & VTT Interactive Objects',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: PROPERTY_SUBCATEGORIES,
    subcategoryFieldKey: 'propertySubcategory',
    sampleTitle: 'Aegis Phase Carbine',
    sampleDescription: 'TL-4 burst-capacitor carbine engineered to bypass kinetic shields in boarding actions.',
    sampleTags: ['Property', 'Weaponry', 'TL-4']
  },
  Metaphysics: {
    family: 'macro',
    familyLabel: 'Macro-Lore & Doctrines',
    purpose:
      'Codifies supernatural, psionic, dimensional, or anomalous phenomena across 3 subcategories: invocations, disciplines, and special_abilities. Supplies 2d10 Meta Skill parameters, Design CR, Action Tier costs, and Strain backlash.',
    whenToUse:
      'Use for any invocation, psionic discipline, sphere, or anomalous special ability that follows Meta Level (ML 0-5) and Strain mechanics.',
    whenNotToUse:
      'Do not use for hardware or tech devices (use Property) or institutional religions/ideologies (use Philosophy).',
    integrations: [
      'Element Forge',
      'OmniCortex DBM (invocations, disciplines, special_abilities)',
      '2d10 Rules & Strain Calibrator',
      'Situational Modifiers Registry',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: METAPHYSICS_SUBCATEGORIES,
    subcategoryFieldKey: 'metaphysicsSubcategory',
    sampleTitle: 'Astral Severance',
    sampleDescription: 'Precision psionic invocation that shears active telepathic links and disrupts shields.',
    sampleTags: ['Metaphysics', 'Invocation', 'Psionics']
  },
  Scene: {
    family: 'location',
    familyLabel: 'Locations & Tactical Stages',
    purpose:
      'Constructs an actionable narrative or tactical scene with a formal slugline, dramatic polarity shift (Beginning -> Ending state), sensory details, sequential beats, Architect read-aloud text, and optional VTT map pairing.',
    whenToUse:
      'Use for a bounded dramatic or tactical beat unfolding in a specific time and place within an adventure or scenario tree.',
    whenNotToUse:
      'Do not use for a persistent multi-scene district/station guide (use Setting) or a pure combat stat/hazard brief without narrative framing (use Encounter).',
    integrations: [
      'Element Forge (Scene Builder)',
      'OmniCortex DBM (scene)',
      'Story Weaver & Visual Story Graph',
      'Tactical VTT Stage & Atmospheric Presets',
      'Interactive Play Studio'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'INT. DOCKING BAY 9 - NIGHT',
    sampleDescription: 'Clandestine cargo handoff beneath leaking coolant conduits and security drones.',
    sampleTags: ['Scene', 'Infiltration', 'Dock 9']
  },
  Setting: {
    family: 'location',
    familyLabel: 'Locations & Tactical Stages',
    purpose:
      'Architects a persistent geographic, orbital, or architectural location (station, district, megacity, facility, or region) including demographics, active conflicts, sensory atmosphere, landmarks, and paired VTT map hooks.',
    whenToUse:
      'Use for any recurring location or region that hosts multiple scenes, factions, and points of interest.',
    whenNotToUse:
      'Do not use for an entire planet/star system bible (use World) or a single chronological dramatic beat (use Scene).',
    integrations: [
      'Element Forge (Setting Architect)',
      'OmniCortex DBM (setting)',
      'Tactical Map Maker Pairing',
      'Dynamic Lorebook Scanner',
      'Situational Modifiers Registry'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Vesper Orbital Freeport',
    sampleDescription: 'Hollowed-asteroid trade hub suspended at the edge of an unstable accretion corridor.',
    sampleTags: ['Setting', 'Station', 'Freeport']
  },
  World: {
    family: 'macro',
    familyLabel: 'Macro-Lore & Doctrines',
    purpose:
      'Establishes a complete planetary or star-system bible—star system astronomy, continents/biomes, historical cataclysms, baseline Tech/Meta Levels, pantheons, and overarching themes.',
    whenToUse:
      'Use for a planet, planetary system, or self-contained world setting that houses multiple Settings, Factions, and Species.',
    whenNotToUse:
      'Do not use for multi-galaxy cosmological laws (use Universe) or a single city/station (use Setting).',
    integrations: [
      'Element Forge (World Anvil)',
      'OmniCortex DBM (planetary_design, world)',
      'Star Atlas & VTT Atmospheric Defaults',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Elysium Nine',
    sampleDescription: 'Tidally locked ocean world where floating geothermal arcologies harvest abyssal vents.',
    sampleTags: ['World', 'Oceanic', 'TL-3']
  },
  Philosophy: {
    family: 'macro',
    familyLabel: 'Macro-Lore & Worldviews',
    purpose:
      'Codifies a secular civic creed, Resonance methodology, philosophical worldview, or interstellar faith—central guiding question, core tenets, practices, symbols, epistemology, and societal influence.',
    whenToUse:
      'Use for civic doctrines, philosophical schools, Resonance worldviews, or interstellar faiths that shape Tangent polities, species, and character psychology.',
    whenNotToUse:
      'Do not use for a temporal political/military organization (use Faction) or a mechanical psionic power (use Metaphysics).',
    integrations: [
      'Element Forge (Philosophy Scribe)',
      'OmniCortex DBM (philosophy)',
      'Dynamic Lorebook Scanner',
      'Story Weaver WikiLinks'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Luminism (The Path of Stars)',
    sampleDescription: 'Ecumenical interstellar faith revering starlight and Conscious Light as living cosmic communion.',
    sampleTags: ['Philosophy', 'Luminism', 'Resonance']
  },
  'Story Arc': {
    family: 'macro',
    familyLabel: 'Macro-Lore & Doctrines',
    purpose:
      'Outlines a multi-session campaign arc or narrative spine with an overarching goal, key antagonist, linked faction, resolution state, tracked Story Flag key, and countdown clock.',
    whenToUse:
      'Use for long-running multi-adventure plotlines or faction escalation clocks spanning multiple sessions.',
    whenNotToUse:
      'Do not use for a single mission/session brief (use Adventure) or a single scene (use Scene).',
    integrations: [
      'Element Forge',
      'Visual Story Graph & Story Flags',
      'CRONICLE Living Campaign Memory',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Shattered Meridian Protocol',
    sampleDescription: 'Three-act race to stop the Kestrel Syndicate from unsealing Precursor Vault Nine.',
    sampleTags: ['Story Arc', 'Campaign', 'Faction Conflict']
  },
  Adventure: {
    family: 'macro',
    familyLabel: 'Macro-Lore & Doctrines',
    purpose:
      'Defines a self-contained mission or adventure module brief—inciting hook, primary objective, stakes, branching resolution, mission timer clock, and baseline Encounter CR.',
    whenToUse:
      'Use for a single playable mission, heist, investigation, or module structure containing multiple Scenes and Encounters.',
    whenNotToUse:
      'Do not use for an overarching multi-arc campaign spine (use Story Arc) or a single tactical fight (use Encounter).',
    integrations: [
      'Element Forge',
      'Story Outliner Tree',
      'Visual Story Graph & Story Flags',
      'Interactive Play Studio'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Operation Glass Horizon',
    sampleDescription: 'Extraction mission aboard a quarantined relay satellite before orbital decay.',
    sampleTags: ['Adventure', 'Extraction', 'Mission']
  },
  Encounter: {
    family: 'location',
    familyLabel: 'Locations & Tactical Stages',
    purpose:
      'Specifies a tactical combat, social, puzzle, or chase encounter with trigger setup, 2d10 mechanics, Challenge Rating, countdown/reinforcement clock, and resolution rewards.',
    whenToUse:
      'Use for discrete tactical challenges, ambushes, social standoffs, or hazard sequences with CR gates and round clocks.',
    whenNotToUse:
      'Do not use for pure narrative transition scenes without mechanical clocks/CRs (use Scene) or map geometry alone (use Map).',
    integrations: [
      'Element Forge',
      'Tactical VTT Stage & Initiative Tracker',
      'Visual Story Graph & Story Flags',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Reactor Coolant Ambush',
    sampleDescription: 'Zero-G ambush across failing catwalks with periodic plasma vent surges.',
    sampleTags: ['Encounter', 'Combat', 'Hazard']
  },
  Clue: {
    family: 'epistemic',
    familyLabel: 'Investigative & Custom Props',
    purpose:
      'Models an investigative lead or forensic revelation gated by a 2d10 skill check (Analysis Skill + Analysis CR) and High-Degree (+4/+5 margin) bonus intel, while protecting red herrings in Architect Notes.',
    whenToUse:
      'Use for discoverable evidence, forensic telemetry, witness contradictions, or deduction nodes in mysteries.',
    whenNotToUse:
      'Do not use for verbatim in-universe documents handed directly to players (use Handout) or equippable gear (use Property).',
    integrations: [
      'Element Forge',
      'Epistemic Interrogation & Play Studio',
      'Epistemic Firewall (gmNotes stripped from Operators)',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Cycled Airlock Telemetry Log',
    sampleDescription: 'Timestamped pressure log proving Airlock 4 was overridden from inside VIP quarters.',
    sampleTags: ['Clue', 'Forensics', 'Investigation']
  },
  Handout: {
    family: 'epistemic',
    familyLabel: 'Investigative & Custom Props',
    purpose:
      'Packages an in-universe player-facing prop—intercepted transmission, corporate memo, star chart, or encrypted cipher—with verbatim document text, optional decryption CR, and Architect authenticity notes.',
    whenToUse:
      'Use when operators should read, inspect, or decrypt an actual in-universe document or transmission artifact.',
    whenNotToUse:
      'Do not use for abstract GM deduction notes without an in-universe document text (use Clue).',
    integrations: [
      'Element Forge',
      'Story Weaver & Interactive Book View',
      'Epistemic Firewall (gmNotes stripped from Operators)',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Redacted Quarantine Order #44-B',
    sampleDescription: 'Partially redacted corporate security directive recovered from a damaged terminal.',
    sampleTags: ['Handout', 'Memo', 'Cipher']
  },
  Map: {
    family: 'location',
    familyLabel: 'Locations & Tactical Stages',
    purpose:
      'Captures tactical sector layout specifications—grid dimensions, pixel/meter scale, terrain biomes, elevation, dynamic lighting profile, atmospheric weather preset, and linked VTT map asset ID.',
    whenToUse:
      'Use to document or pair a tactical VTT battlemap specification, lighting/weather profile, and environmental hazard CR.',
    whenNotToUse:
      'Do not use for broad narrative location lore (use Setting) or individual dramatic beats (use Scene).',
    integrations: [
      'Element Forge',
      'Tactical Map Maker & VTT Stage',
      'Atmospheric Weather Presets',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Sector Alpha Relay Deck',
    sampleDescription: 'Multi-elevation command deck with central holo-pit, blast doors, and hard dynamic shadows.',
    sampleTags: ['Map', 'Grid-Square', 'Sector-A']
  },
  Custom: {
    family: 'epistemic',
    familyLabel: 'Investigative & Custom Props',
    purpose:
      'Extensible user-defined codex entry for custom rules, anomalies, historical logs, or bespoke structured JSON properties that do not fit the other 16 specialized schemas.',
    whenToUse:
      'Use for custom lorebook dossiers, house rules, environmental phenomena, or arbitrary JSON-backed system objects.',
    whenNotToUse:
      'Do not use when one of the 16 dedicated element types directly fits the subject.',
    integrations: [
      'Element Forge (Custom Codex)',
      'Dynamic Lorebook Scanner',
      'Story Weaver WikiLinks',
      'Epistemic Firewall (gmNotes stripped from Operators)'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'Solar Flare Neural Static',
    sampleDescription: 'Periodic electromagnetic anomaly disrupting long-range comms and psionic telemetry.',
    sampleTags: ['Custom', 'Anomaly', 'Lorebook']
  },
  Universe: {
    family: 'macro',
    familyLabel: 'Macro-Lore & Doctrines',
    purpose:
      'Defines the highest-level cosmological container—ontological premise, universal laws of physics and metaphysics, cosmic epochs, elder entities, FTL/inter-planar transit rules, and the central thematic question.',
    whenToUse:
      'Use once per setting/cosmology to establish universal constants shared across all Worlds, Factions, and Metaphysics.',
    whenNotToUse:
      'Do not use for a single planet or star system (use World) or a single station/city (use Setting).',
    integrations: [
      'Element Forge',
      'OmniCortex DBM (universe)',
      'AIME Super-Prompt Cosmology Anchor',
      'Dynamic Lorebook Scanner'
    ],
    subcategories: [],
    subcategoryFieldKey: null,
    sampleTitle: 'The Meridian Continuum',
    sampleDescription: 'Post-singularity spiral arm where dark-matter resonance shapes both slipspace and mind.',
    sampleTags: ['Universe', 'Cosmology', 'Canon']
  }
};

const FIELD_DESCRIPTIONS = {
  // Shared Lorebook & Guidance
  primaryTriggers: {
    formatRule: 'Comma-separated plain-text trigger phrases (Pass-1 exact/substring scan)',
    purpose: 'Keywords that automatically inject this element into AIME / Bastion context during live play.',
    example: 'Commander Vance, Vance, Dock 9'
  },
  triggerRegex: {
    formatRule: 'JavaScript RegExp literal string `/pattern/flags` (or raw regex pattern)',
    purpose: 'Advanced pattern matcher for callsigns, serial codes, or morphological variants.',
    example: '/\\b(DOCK-0?9|lyra\\s+vance)\\b/i'
  },
  secondaryTriggers: {
    formatRule: 'Comma-separated associative keywords (Pass-2 recursive lorebook scan)',
    purpose: 'Secondary terms evaluated on recursive passes or combined with selective boolean logic.',
    example: 'trauma clinic, black-market cyberware, scalpel'
  },
  triggerLogic: {
    formatRule: 'Exact enum: OR | AND_ANY | AND_ALL | NOT_ANY | NOT_ALL',
    purpose: 'Boolean combinator governing how Primary and Secondary triggers activate injection.',
    example: 'OR'
  },
  speakerFilter: {
    formatRule: 'Exact enum: any | user_only | npc_only',
    purpose: 'Restricts lorebook triggering to specific speakers in the transcript.',
    example: 'any'
  },
  loreScanPriority: {
    formatRule: 'Integer 1 to 100 (default 50; higher injects earlier under token limits)',
    purpose: 'Determines insertion priority when multiple lorebook entries match simultaneously.',
    example: '75'
  },
  loreBudgetTokens: {
    formatRule: 'Positive integer token cap (default 250)',
    purpose: 'Hard token budget ceiling allocated to this element during prompt synthesis.',
    example: '250'
  },
  loreSuppressCondition: {
    formatRule: 'Boolean flag expression (e.g. `flag_key == true` or `alert_level >= 3`)',
    purpose: 'Suppresses lorebook injection when the specified campaign Story Flag evaluates true.',
    example: 'clinic_evacuated == true'
  },
  loreRequireCondition: {
    formatRule: 'Boolean flag expression (e.g. `flag_key == true` or `reputation >= 10`)',
    purpose: 'Requires this campaign Story Flag condition to be satisfied before injection occurs.',
    example: 'dock9_clearance == true'
  },
  keywords: {
    formatRule: 'Comma-separated positive directive tags (Layer 1 Guidance)',
    purpose: 'Steers AIME prose and Artist Hub imagery toward desired motifs and atmosphere.',
    example: 'neon, rain-slicked, surgical steel, noir'
  },
  negative_keywords: {
    formatRule: 'Comma-separated exclusion tags (Layer 1 Railguards)',
    purpose: 'Forbids off-tone tropes, styles, or concepts during AI generation.',
    example: 'high fantasy, slapstick, pastel'
  },

  // Common / Cross-type keys
  name: {
    formatRule: 'Single-line string (proper name or operational designation)',
    purpose: 'Canonical display name and primary identifier across catalogs and WikiLinks.',
    example: 'Commander Lyra Vance'
  },
  oneLinePitch: {
    formatRule: 'Single concise sentence (plain text, <= 180 chars recommended)',
    purpose: 'Feeds catalog cards, semantic search previews, and summary fallbacks.',
    example: 'Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.'
  },
  description: {
    formatRule: 'Plain text or multi-line prose (avoid nested `#` headers or `* **Key:**` lines)',
    purpose: 'Primary descriptive overview for lore rendering and vector RAG indexing.',
    example: 'Operating out of a decommissioned pressurized cargo module, Vance trades anonymous neural repairs for syndicate telemetry.'
  },
  gmNotes: {
    formatRule: 'Plain text (Architect-only; stripped from Operator views by Epistemic Firewall)',
    purpose: 'Stores secrets, hidden agendas, red herrings, and twist triggers never leaked to players.',
    example: 'Secretly holds the encrypted backup of Station Commander Kaelen\'s assassination order.'
  },
  tags: {
    formatRule: 'Comma-separated tags (e.g. `Tag1, Tag2, Tag3`)',
    purpose: 'Categorization labels used for Element Forge filtering and search.',
    example: 'Sector 4, Syndicate, Cyberware'
  },
  pairedMapId: {
    formatRule: 'Exact map ID string from Tactical Map Maker (e.g. `map_dock9_clinic`)',
    purpose: 'Links this element directly to a playable VTT grid map.',
    example: 'map_dock9_clinic'
  },
  weatherPreset: {
    formatRule: 'Preset ID or label (e.g. `Neon Rain`, `Orbital Vacuum`, `Ash Storm`)',
    purpose: 'Applies matching atmospheric particles/shaders when loaded on the VTT Stage.',
    example: 'Neon Rain'
  },
  hazardCr: {
    formatRule: 'Integer 2d10 Challenge Rating (baseline 15; standard range 10-30)',
    purpose: 'Sets deterministic 2d10 check difficulty for environmental or arc hazards.',
    example: '15'
  },
  storyFlagKey: {
    formatRule: 'Lowercase snake_case identifier (no spaces)',
    purpose: 'Campaign state flag key read/written by Visual Story Graph and CRONICLE deltas.',
    example: 'arc_vault_nine_unsealed'
  },
  clockGoal: {
    formatRule: 'Integer countdown segments (typically 4, 6, 8, or 12) or clock label',
    purpose: 'Configures Blades/Bastion-style progress or threat countdown clocks.',
    example: '6'
  },

  // Persona & MCM
  archetype: {
    formatRule: 'Short title/archetype phrase',
    purpose: 'Defines dramatic or sociological archetype for rapid AIME roleplay framing.',
    example: 'The Disillusioned Surgeon'
  },
  mcmTier: {
    formatRule: 'Integer 0 to 20 (Threat Tier)',
    purpose: 'Scales MCM combat threat tier and skill/combat rating baselines.',
    example: '4'
  },
  mcmDesignation: {
    formatRule: 'Recommended enum: Adversary | Ally | Companion | Neutral',
    purpose: 'Determines default VTT token allegiance and faction hostility.',
    example: 'Neutral'
  },
  mcmChassis: {
    formatRule: 'Recommended enum: Combatant | Specialist | Socialite | Balanced',
    purpose: 'Selects MCM attribute allocation chassis.',
    example: 'Specialist'
  },
  mcmRole: {
    formatRule: 'Tactical role label (e.g. Bruiser, Commando, Sniper, Guardian, Slicer, Medic, Boss)',
    purpose: 'Guides autonomous VTT combat behavior profile.',
    example: 'Medic'
  },
  relationsStance: {
    formatRule: 'Recommended enum: Hostile | Suspicious | Neutral | Friendly | Guarding',
    purpose: 'Default tactical/social stance toward the active party.',
    example: 'Suspicious'
  },
  vipTarget: {
    formatRule: 'Element ID or exact Name of protected ally',
    purpose: 'Target token ID/name for Guardian-profile AI tethering.',
    example: 'Dr. Aris Thorne'
  },
  rivalTarget: {
    formatRule: 'Element ID or exact Name of rival or hostile faction',
    purpose: 'Priority target or narrative nemesis reference.',
    example: 'Kestrel Enforcers'
  },
  vttScript: {
    formatRule: 'Valid JSON Object string (`{"type":"patrol",...}`)',
    purpose: 'Serialized autonomous VTT routine (patrol/sentry/ambush/dialogue_bark, visionRangePx, waypoints).',
    example: '{"type":"sentry","behaviorProfile":"tactical","visionRangePx":250,"detectionDc":14}'
  },
  'starting-cp': {
    formatRule: 'Integer Character Points (baseline 150)',
    purpose: 'Canonical Tangent CP build budget.',
    example: '150'
  },
  'tech-level': {
    formatRule: 'Integer 0 to 5 (TL 0-5; galactic baseline 3)',
    purpose: 'Determines character/entity baseline Technology Level.',
    example: '3'
  },
  'magic-level': {
    formatRule: 'Integer 0 to 5 (ML 0-5; 0 = mundane, 1-5 = awakened)',
    purpose: 'Determines character baseline Meta/Psionics Level.',
    example: '1'
  },
  health: {
    formatRule: 'Positive integer (Organic baseline 30 HP; Synthetic uses 60+ SP)',
    purpose: 'Physical Health / Structure pool on VTT tokens and Folio.',
    example: '30'
  },
  vitality: {
    formatRule: 'Non-negative integer (Organic baseline 30 VP; Synthetic 0)',
    purpose: 'Mental/Strain Vitality pool (0 for Synthetic constructs).',
    example: '30'
  },
  karma: {
    formatRule: 'Integer (baseline 3)',
    purpose: 'Canonical Karma resource pool.',
    example: '3'
  },
  'plot-points': {
    formatRule: 'Non-negative integer (baseline 0)',
    purpose: 'Narrative Plot Points pool.',
    example: '0'
  },
  features: {
    formatRule: 'Valid JSON Array (`[...]`) of feature objects or strings',
    purpose: 'Character positive features/perks imported into MCM/Folio.',
    example: '[{"name":"Field Trauma Specialist","cp":10}]'
  },
  disadvantages: {
    formatRule: 'Valid JSON Array (`[...]`) of disadvantage objects or strings',
    purpose: 'Character flaws/disadvantages imported into MCM/Folio.',
    example: '[{"name":"Syndicate Debt","cp":-5}]'
  },
  augmentations: {
    formatRule: 'Valid JSON Array (`[...]`) of cybernetic/bioware augmentation entries',
    purpose: 'Installed cyberware/bioware synced to Persona Folio & MCM.',
    example: '[{"name":"Optical Diagnostics Suite","nodes":2}]'
  },
  awakened: {
    formatRule: 'Valid JSON Array (`[...]`) of awakened discipline entries',
    purpose: 'Awakened metaphysical affinities and ratings.',
    example: '[]'
  },
  invocations: {
    formatRule: 'Valid JSON Array (`[...]`) of invocation objects',
    purpose: 'Known metaphysical invocations for quick combat execution.',
    example: '[]'
  },
  special_abilities: {
    formatRule: 'Valid JSON Array (`[...]`) of special ability objects',
    purpose: 'Unique NPC/operative special abilities.',
    example: '[{"name":"Emergency Stabilizer","mechanic":"Heal 2d6 HP as Trained Action"}]'
  },
  attacks: {
    formatRule: 'Valid JSON Array (`[...]`) of weapon/strike attack profiles',
    purpose: 'Precomputed attack actions for VTT Stage combat.',
    example: '[{"name":"Laser Scalpel","damage":"2d6 Energy","ap":2}]'
  },
  armor: {
    formatRule: 'Valid JSON Array (`[...]`) of equipped armor entries',
    purpose: 'Equipped armor DR and coverage definitions.',
    example: '[{"name":"Ballistic Lab Coat","dr":4,"location":"Torso"}]'
  },
  gear: {
    formatRule: 'Valid JSON Array (`[...]`) of carried gear items',
    purpose: 'Non-weapon inventory payload for Folio/VTT.',
    example: '[{"name":"Med-Kit TL3","qty":2}]'
  },
  weapons: {
    formatRule: 'Valid JSON Array (`[...]`) of equipped weapon objects',
    purpose: 'Carried weaponry synced to Folio/VTT.',
    example: '[{"name":"Arc Pistol","damage":"2d6+1 Energy","range":"25m"}]'
  },

  // Property & Economatrix
  propertySubcategory: {
    formatRule: 'Exact enum: weaponry | armoring | augmentations | gear | mecha | architecture | technology | other',
    purpose: 'Routes the Property asset to the right Element Forge tab, OmniCortex collection, and VTT adapter.',
    example: 'weaponry'
  },
  techLevel: {
    formatRule: 'Integer 0 to 5 (TL 0-5)',
    purpose: 'Tech tier used by Economatrix valuation and crafting prerequisites.',
    example: '4'
  },
  tech_level: {
    formatRule: 'Integer 0 to 5 (TL 0-5)',
    purpose: 'Baseline Technology Level (TL 0-5).',
    example: '3'
  },
  metaLevel: {
    formatRule: 'Integer 0 to 5 (ML 0-5)',
    purpose: 'Metaphysical/anomalous tier for psionic or precursor assets.',
    example: '0'
  },
  meta_level: {
    formatRule: 'Integer 0 to 5 (ML 0-5)',
    purpose: 'Baseline Meta Level (ML 0-5).',
    example: '1'
  },
  craft_dc: {
    formatRule: 'Integer 0 to 80 (EUFT Golden Rule: Purchase CR = Crafting CR = Cost CR)',
    purpose: 'Unified 2d10 Crafting & Valuation CR anchored to Credit Value.',
    example: '20'
  },
  cost: {
    formatRule: 'Non-negative integer Credit value (Cr) matching EUFT Cost CR curve',
    purpose: 'Canonical price in Credits for commerce, loot, and character loadouts.',
    example: '2560'
  },
  weight: {
    formatRule: 'Decimal or integer kilograms (kg)',
    purpose: 'Encumbrance weight in kilograms.',
    example: '2.8'
  },
  damage: {
    formatRule: 'Dice + damage type string (e.g. `2d8 Kinetic`, `3d6 Plasma`)',
    purpose: 'Weapon or hazard damage output formula.',
    example: '3d6 Energy'
  },
  range: {
    formatRule: 'Distance / band string (e.g. `Medium (30m / 100m)`, `Touch`, `Short (15m)`)',
    purpose: 'Effective operational range on tactical grids.',
    example: 'Medium (40m / 120m)'
  },
  ap: {
    formatRule: 'Non-negative integer Armor Piercing value',
    purpose: 'Amount of target Damage Resistance ignored on hit.',
    example: '3'
  },
  dr: {
    formatRule: 'Non-negative integer Damage Resistance value',
    purpose: 'Flat damage reduction provided by armor or chassis.',
    example: '8'
  },
  sp: {
    formatRule: 'Positive integer Structure Points / Durability',
    purpose: 'Structural integrity pool for armor, mecha, or architecture.',
    example: '25'
  },
  nodes_consumed: {
    formatRule: 'Non-negative integer UDU bio-nodes displaced (for augmentations)',
    purpose: 'Tracks cybernetic node capacity consumed on a character.',
    example: '4'
  },
  location: {
    formatRule: 'Slot, body coverage, frame, or footprint string (or specific scene location)',
    purpose: 'Specifies equipment body coverage/frame or scene setting location.',
    example: 'Two-Handed / Torso'
  },
  interactiveType: {
    formatRule: 'Recommended enum: none | loot_chest | terminal | door | hazard | shrine | vehicle',
    purpose: 'Configures interactive token behavior when placed on the VTT Stage.',
    example: 'terminal'
  },
  vttInteractionDC: {
    formatRule: 'Integer 2d10 Lock / Hack / Disarm CR',
    purpose: 'Target CR for VTT stage skill checks on this object.',
    example: '15'
  },

  // Metaphysics
  metaphysicsSubcategory: {
    formatRule: 'Exact enum: invocations | disciplines | special_abilities',
    purpose: 'Categorizes the Metaphysics entry across OmniCortex and Element Forge filters.',
    example: 'invocations'
  },
  design_dc: {
    formatRule: 'Integer 2d10 Design / Invocation CR (typically 12-40)',
    purpose: 'Target 2d10 activation/design Challenge Rating.',
    example: '18'
  },

  // Relational DBM links
  dbmSpeciesRef: {
    formatRule: 'OmniCortex document ID or exact Species display name',
    purpose: 'Binds this Species element to a canonical OmniCortex `species` record.',
    example: 'species_alterian'
  },
  speciesTypeRef: {
    formatRule: 'OmniCortex document ID or exact Species Type display name',
    purpose: 'Links to a canonical `species_type` classification record.',
    example: 'humanoid_variant'
  },
  dbmFactionRef: {
    formatRule: 'OmniCortex document ID or exact Faction display name',
    purpose: 'Binds this Faction element to a canonical OmniCortex `factions` record.',
    example: 'faction_kestrel_syndicate'
  },
  linkedFaction: {
    formatRule: 'OmniCortex Faction ID or exact Faction name',
    purpose: 'Associates the Story Arc with a primary opposing or sponsoring faction.',
    example: 'Kestrel Salvage Syndicate'
  },

  // Epistemic & Custom
  analysisCr: {
    formatRule: 'Integer 2d10 Analysis / Decryption CR (baseline 15)',
    purpose: 'Skill check threshold required to unlock the clue or decrypt the handout.',
    example: '15'
  },
  customProperties: {
    formatRule: 'Valid JSON Object string (`{"key": value}`)',
    purpose: 'Stores arbitrary structured key-value stats or metadata on Custom elements.',
    example: '{"clearance":"Level-4","signalFreqMHz":418.5}'
  }
};

const SAMPLE_VALUES_BY_KEY = {
  // Shared Lorebook & Guidance
  primaryTriggers: 'Meridian, Sector 4, Vanguard',
  triggerRegex: '/\\b(meridian|sec-0?4)\\b/i',
  secondaryTriggers: 'relay, telemetry, orbital',
  triggerLogic: 'OR',
  speakerFilter: 'any',
  loreScanPriority: '65',
  loreBudgetTokens: '250',
  loreSuppressCondition: 'sector_lockdown_lifted == true',
  loreRequireCondition: 'act_one_started == true',
  keywords: 'hard sci-fi, neon, orbital, tactical',
  negative_keywords: 'high fantasy, comedic, anachronistic',

  // World
  worldName: 'Elysium Nine',
  corePremise: 'Tidally locked ocean planet where floating geothermal arcologies harvest abyssal energy.',
  majorFactions: 'Kestrel Salvage Syndicate, Pelagic Guild, Radiant Impyrium Outpost',
  historyTimeline: 'Cycle 120: First Seeding -> Cycle 280: Abyssal Rift Discovery -> Cycle 412: Guild Schism',
  cosmologyPhysics: 'Standard relativistic physics with localized dark-matter shear near deep ocean trenches.',
  starSystem: 'Kestrel-B binary dwarf system; third orbital body at 1.12 AU.',
  continents: 'Global hyper-saline ocean dotted with volcanic archipelagos and mobile rig-cities.',
  cataclysms: 'The Great Thermal Inversion (Cycle 304) collapsed three equatorial arcologies.',
  demographics: '14M inhabitants: 65% Baseline Human, 25% Alterian Void-Striders, 10% Synthetics.',
  techLevel: '3',
  magic: 'Low-resonance psionic currents concentrated along magnetic fault lines.',
  pantheons: 'Luminist Star-Synods and Alterian Flow circles.',
  themes: 'Resource scarcity vs. ecological stewardship; corporate sovereignty.',
  inspirations: 'Hard oceanic sci-fi, industrial offshore rigs, pressurized noir.',

  // Persona
  name: 'Commander Lyra Vance',
  archetype: 'The Disillusioned Surgeon',
  oneLinePitch: 'Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.',
  physicalDescription: 'Tall, silver-streaked hair tied back, articulated titanium left forearm, scarred brow.',
  personalityMannerisms: 'Measured clinical cadence, taps a diagnostic stylus when evaluating threats.',
  backgroundHistory: 'Expelled from the Helios Medical Directorate after refusing to falsify triage telemetry.',
  goalsMotivations: 'Want: Secure black-market biogel supplies. Need: Forgive herself for the Dock 4 collapse.',
  strengthsFlaws: 'Strengths: Master trauma surgeon, calm under fire. Flaws: Cynical, slow to trust authorities.',
  roleInStory: 'Fixer / Reluctant Ally',
  relationships: 'Owes docking protection to Kestrel Salvage Syndicate; estranged from Helios Directorate.',
  mcmTier: '4',
  mcmDesignation: 'Neutral',
  mcmChassis: 'Specialist',
  mcmRole: 'Medic',
  keyRelationships: 'Allied with Dock 9 dockworkers; marked by Helios Internal Affairs.',
  relationsStance: 'Suspicious',
  vipTarget: 'Dr. Aris Thorne',
  rivalTarget: 'Inspector Maris Vane',
  vttScript: '{"type":"sentry","behaviorProfile":"tactical","visionRangePx":240,"detectionDc":14}',
  'starting-cp': '150',
  'tech-level': '3',
  'magic-level': '1',
  health: '30',
  vitality: '30',
  karma: '3',
  'plot-points': '1',
  features: '[{"name":"Trauma Triage","cp":10}]',
  disadvantages: '[{"name":"Blacklisted Credentials","cp":-5}]',
  augmentations: '[{"name":"Precision Micro-Manipulator Arm","nodes":2}]',
  awakened: '[]',
  invocations: '[]',
  special_abilities: '[{"name":"Field Patch","mechanic":"Restore 2d6 HP with Med-Kit"}]',
  attacks: '[{"name":"Arc Scalpel","damage":"2d6 Energy","ap":2}]',
  armor: '[{"name":"Reinforced Lab Coat","dr":4,"location":"Torso"}]',
  gear: '[{"name":"Diagnostic Med-Pack","qty":1}]',
  weapons: '[{"name":"Sub-Compact Stunner","damage":"2d6 Non-Lethal","range":"15m"}]',

  // Setting
  settingName: 'Vesper Orbital Freeport',
  parentWorld: 'Elysium Nine System',
  scale: 'Orbital Station',
  genreTech: 'TL-3 Hard Sci-Fi / Cyber-Noir',
  geographyArchitecture: 'Hollowed nickel-iron asteroid fitted with rotating centrifugal habitat rings.',
  populationDemographics: '42,000 permanent dockers, smugglers, and corporate factors across 6 wards.',
  functionPurpose: 'Neutral deep-belt refueling depot and grey-market salvage exchange.',
  primaryConflict: 'Quarantine blockade by Helios cruisers clashes with Syndicate smuggling runs.',
  climateWeather: 'Recycled 18C dry air in core rings; hard vacuum and micrometeorite squalls outside.',
  sensoryDetails: 'Hydraulic hiss of airlocks, ozone tang from welding arcs, damp recycler hum.',
  landmarksSecrets: 'The Drydock Cathedral, Sub-Level 7 Coolant Tunnels, Black Ledger Vault.',
  pairedMapId: 'map_vesper_dock9',
  weatherPreset: 'Neon Rain',
  hazardCr: '14',
  gmNotes: 'Architect secret: Sub-Level 7 houses an unregistered precursor transponder.',

  // Species
  speciesName: 'Alterian Void-Striders',
  parent_species: 'Humans (Variants)',
  classification: 'Humanoid',
  size: 'Medium',
  physicalDescription_Species: 'Elongated limbs, nictitating ocular membranes, matte slate skin with faint thermal veins.',
  abilitiesPowers: 'Micro-gravity equilibrium (+2 Athletics in Zero-G), low-light thermal vision.',
  behaviorDiet: 'Methodical, soft-spoken; high-mineral nutrient paste and distilled electrolytes.',
  habitatOrigin: 'Alteria Belt Habitats and long-haul orbital freighters.',
  roleInWorld: 'Premier deep-space riggers, EVA salvagers, and astrogation specialists.',
  cp: '15',
  movement: 'Ground 30ft, Zero-G 40ft',
  disposition: 'Neutral',
  dbmSpeciesRef: 'species_alterian_void_strider',
  speciesTypeRef: 'humanoid_variant',

  // Property
  tech_level: '4',
  metaLevel: '0',
  meta_level: '0',
  rarity: 'Restricted / Military',
  functionPurpose_Property: 'Compact burst-capacitor carbine engineered to defeat kinetic personal barriers.',
  aestheticForm: 'Brushed gunmetal chassis, hexagonal heat-sink shroud, cyan capacitor rails.',
  craft_dc: '20',
  cost: '2560',
  weight: '3.2',
  mechanic: 'Fires 3-round plasma bursts; High-Degree (+5) inflicts Ionized for 1 round.',
  damage: '3d6 Energy',
  range: 'Medium (40m / 120m)',
  ap: '3',
  dr: '0',
  sp: '18',
  nodes_consumed: '0',
  location: 'Two-Handed',
  mechanismPowerSource: 'Quick-swap high-density micro-fusion cell (40 bursts per charge).',
  socialEconomicImpact: 'Standard issue for orbital boarding marines; restricted on civilian stations.',
  weaknesses: 'Overheats in vacuum after 4 consecutive full-auto bursts.',
  originContext: 'Forged at Kestrel Orbital Foundry in Cycle 408.',
  interactiveType: 'loot_chest',
  vttInteractionDC: '15',
  lootTable: 'Aegis Phase Carbine, 2x Micro-Fusion Cells, Armory Keycard',

  // Metaphysics
  metaphysicsSubcategory: 'invocations',
  discipline: 'Dimensional',
  meta_skill: 'Meta-Dimensional',
  design_dc: '18',
  cast_time: 'Trained Action (3 Strain)',
  duration: 'Instantaneous',
  area: 'Single Target',
  target: 'One sentient creature or psionic construct within range',
  effect: 'Psychic Severance / 3d8 Mental Damage',
  strainBacklash: 'Costs 2 Essence at CR 20; pushing past 0 Essence triggers Overchannel Burn (2 unmitigated Vitality per Essence point).',
  manifestationSensory: 'Sudden drop in ambient sound accompanied by a violet Cherenkov flash.',
  originLore: 'Developed by Alterian Enclave scholars to neutralize rogue telepaths.',

  // Philosophy
  philosophyName: 'Luminism (The Path of Stars)',
  coreQuestion: 'How do mortal minds keep their inner signal clear and merciful across an immense cosmos?',
  coreTenets: 'The stars are the eyes of the divine. Existence is vibration; thought shapes the echo.',
  ritualsPractices: 'Morning breath-and-tone tuning, zero-gravity starlight meditation, and sanctuary hospitality oaths.',
  symbolsIconography: 'The Prism, the Sine Wave, and star-white and gold zero-gravity vestments.',
  influenceSociety: 'Maintains open zero-gravity star-churches and pilgrimage hospices with zero sovereign state affiliation.',
  freeWill: 'Reactive agency: every sapient deed leaves either a stabilizing harmonic echo or entropic static.',
  truthEpistemology: 'Verified through somatic harmonic alignment and reproducible Resonance observation.',
  ethics: 'Sanctuary hospitality and mercy are sacred; industrial desecration of holy celestial sites is condemned.',
  cosmology: 'The cosmos breathes in cycles of Condensed Light expansion and eventual contraction.',

  // Scene
  sceneName: 'INT. DOCKING BAY 9 - NIGHT',
  scenePurpose: 'Broker a fragile ceasefire while undercover security teams close the perimeter.',
  stateChange: 'Wary Truce -> Compromised Extraction',
  sensoryDetails_Scene: 'Sizzling coolant steam, amber strobe reflections on wet deck plates, distant cargo cranes.',
  moodAtmosphere: 'Claustrophobic tension punctuated by encrypted radio chatter.',
  keyObjects: 'Unlocked biometric cargo crate, override junction panel, emergency bulkhead valve.',
  sceneBeats: '1. Arrival & Perimeter Check\n2. Syndicate Envoy Demands Proof\n3. Security Sweep Triggered\n4. Emergency Airlock Exfil',
  readAloud: 'Steam hisses from overhead manifolds as amber warning strobes slice through the dark bay.',

  // Faction
  faction_type: 'Corporate Syndicate',
  motto: 'Every Wreck Pays Its Debt',
  ideology: 'Pragmatic free-orbit mercantilism backed by salvage salvage-right charters.',
  goals: 'Public: Keep belt shipping lanes clear. Hidden: Monopolize Precursor Vault Nine.',
  government: 'Board of Five Salvage Magnates elected by fleet tonnage.',
  alliesEnemies: 'Allied with Pelagic Guild; cold rivalry with Helios Medical Directorate.',
  territory: 'Vesper Orbital Freeport and 4 outer-belt relay platforms.',
  resources: 'Heavy tug fleets, orbital drydocks, refined rare-earth alloys.',
  military_doctrine: 'Boarding-specialized corvettes, magnetic harpoons, and armored EVA breacher squads.',
  architecture: 'Modular bolted hull plates, hazard-yellow gantries, reinforced viewport shutters.',
  gear_aesthetic: 'Oil-stained flight suits, matte-black EVA helmets, amber visor telemetry.',
  prominent_species: 'Baseline Human, Alterian Void-Striders, Synthetics',
  dbmFactionRef: 'faction_kestrel_syndicate',

  // Story Arc
  summary: 'Three-act campaign arc racing to stop the Syndicate from unsealing Precursor Vault Nine.',
  goal: 'Locate the three vault cipher keys before the Syndicate tug fleet breaches the containment seal.',
  antagonist: 'Director Varro of Kestrel Salvage Syndicate',
  linkedFaction: 'Kestrel Salvage Syndicate',
  resolution: 'Either stabilize the vault seal peacefully or trigger an emergency orbital scuttling.',
  storyFlagKey: 'arc_vault_nine_unsealed',
  clockGoal: '6',

  // Adventure
  hook: 'An automated distress beacon broadcasts the squad\'s own encrypted voiceprints from a quarantined relay.',
  goal_Adventure: 'Board Relay Seven, recover the black-box core, and extract before orbital decay.',
  stakes: 'Failure lets Helios cruisers vaporize the relay along with evidence of the cover-up.',

  // Encounter
  encounterType: 'Tactical Combat & Environmental Hazard',
  setup: 'Security bulkheads slam shut as three cloaked Syndicate stalkers drop from gantry vents.',

  // Clue
  information: 'Airlock 4 was cycled manually from inside VIP quarters 12 minutes before the hull breach.',
  locationFound: 'Encrypted maintenance terminal in Sub-Level 3.',
  conclusion: 'The station saboteur had executive clearance and departed prior to the alarm.',
  analysisSkill: 'Slicing / Investigation',
  analysisCr: '15',
  highDegreeBonus: 'Margin +4 reveals the exact biometric badge ID used for the override.',

  // Map
  dimensions: '2400 x 1800 px (48 x 36 squares)',
  gridScale: '50px / 1.5m per grid cell (Square)',
  terrainBiomes: 'Pressurized alloy catwalks, zero-g coolant chasm, shielded reactor core.',
  lightingConditions: 'Emergency strobes, hard dynamic shadows, localized thermal haze.',

  // Handout
  handoutType: 'Corporate Security Memorandum',
  sourceOrigin: 'Helios Orbital Security — Packet #44-B',
  inUniverseText: 'MEMORANDUM: All Dock 9 personnel are ordered to seal Bulkhead 4 immediately. Do not acknowledge distress beacons.',

  // Custom
  category: 'Environmental Anomaly',
  customDataType: 'Lore / Mechanic',
  sourceOrAuthor: 'Vesper Observatory Telemetry Log #91',
  customProperties: '{"clearance":"Level-4","cycleIntervalHours":18,"commPenalty":-4}',

  // Universe
  designation: 'The Meridian Continuum — Post-Singularity Spiral Arm',
  ontological: 'Dual-substrate reality where physical baryonic matter coexists with resonant dark-matter fields.',
  lawsPhysics: 'Relativistic limits govern normal space; slipspace folding requires high-mass gravitational anchors.',
  natureMagic: 'Psionic and dimensional phenomena tap ambient dark-matter resonance at measurable biological strain.',
  cosmological: 'Twelve colonized sectors linked by stabilized jump-gate corridors.',
  creation: 'Born after the Precursor Lattice collapsed five millennia before the current reckoning.',
  entities: 'Dormant Precursor Archons and autonomous Dyson-ring caretaker intelligences.',
  interplanar: 'Drift-gate transit induces 4-hour temporal shear unless stabilized by harmonic dampers.',
  centralQuestion: 'Can humanity wield precursor resonance without repeating the Lattice Collapse?'
};

function getSampleValueForField(field, elementType, options = {}) {
  const { subcategory } = options;
  if (field.key === 'propertySubcategory' && subcategory) return subcategory;
  if (field.key === 'metaphysicsSubcategory' && subcategory) return subcategory;
  if (field.key === 'personaSubcategory' && subcategory) return subcategory;

  // Type-specific disambiguation where keys are shared
  if (elementType === 'Property' && field.key === 'functionPurpose') {
    return SAMPLE_VALUES_BY_KEY.functionPurpose_Property;
  }
  if (elementType === 'Adventure' && field.key === 'goal') {
    return SAMPLE_VALUES_BY_KEY.goal_Adventure;
  }
  if (elementType === 'Setting' && field.key === 'functionPurpose') {
    return SAMPLE_VALUES_BY_KEY.functionPurpose;
  }
  if (elementType === 'Species' && field.key === 'physicalDescription') {
    return SAMPLE_VALUES_BY_KEY.physicalDescription_Species;
  }
  if (elementType === 'Scene' && field.key === 'sensoryDetails') {
    return SAMPLE_VALUES_BY_KEY.sensoryDetails_Scene;
  }
  if (elementType === 'Scene' && field.key === 'location') {
    return 'Docking Bay 9, Vesper Orbital Freeport (Lower Pressurized Apron)';
  }
  if (elementType === 'Scene' && field.key === 'weatherPreset') {
    return 'Neon Rain';
  }
  if (elementType === 'Encounter' && field.key === 'resolution') {
    return 'Neutralize or drive off the stalkers to unlock the override terminal and salvage 1,200 Cr in gear.';
  }
  if (elementType === 'Encounter' && field.key === 'mechanic') {
    return 'At the top of Round 3, coolant vents erupt (CR 14 Athletics or 2d6 Thermal damage in 3m radius).';
  }
  if (elementType === 'Faction' && field.key === 'mechanic') {
    return 'Members gain +2 Streetwise/Trade in orbital freeports and access to Syndicate drydock discounts.';
  }
  if (elementType === 'Faction' && field.key === 'description') {
    return 'Founded by independent asteroid miners after the Belt Embargo, Kestrel controls key tug lanes.';
  }
  if (elementType === 'Metaphysics' && field.key === 'description') {
    return 'Channels focused dimensional shear to sever active telepathic tethers and destabilize shields.';
  }
  if (elementType === 'Metaphysics' && field.key === 'mechanic') {
    return 'Roll Meta-Dimensional vs. Target Mental Defense (Design CR 18). Success deals 3d8 Mental damage and ends concentration.';
  }
  if (elementType === 'Metaphysics' && field.key === 'range') {
    return 'Medium (45m)';
  }
  if (elementType === 'Custom' && field.key === 'name') {
    return 'Solar Flare Neural Static';
  }
  if (elementType === 'Custom' && field.key === 'description') {
    return 'Every 18 hours, solar flare particles induce -4 CR on unshielded long-range comms and psionic checks.';
  }
  if (elementType === 'Custom' && field.key === 'oneLinePitch') {
    return 'Periodic electromagnetic anomaly disrupting long-range comms and psionic telemetry.';
  }
  if (elementType === 'Custom' && field.key === 'tags') {
    return 'Custom, Anomaly, Telemetry';
  }
  if (elementType === 'Property' && field.key === 'name') {
    return 'Aegis Phase Carbine';
  }
  if (elementType === 'Property' && field.key === 'oneLinePitch') {
    return 'TL-4 burst-capacitor carbine engineered to bypass kinetic shields in boarding actions.';
  }
  if (elementType === 'Metaphysics' && field.key === 'name') {
    return 'Astral Severance';
  }
  if (elementType === 'Metaphysics' && field.key === 'oneLinePitch') {
    return 'Precision psionic invocation that shears active telepathic links and disrupts shields.';
  }
  if (elementType === 'Faction' && field.key === 'name') {
    return 'Kestrel Salvage Syndicate';
  }
  if (elementType === 'Faction' && field.key === 'oneLinePitch') {
    return 'Semi-autonomous orbital salvage cartel monopolizing jump-gate tug lanes in Sector 4.';
  }

  if (Object.prototype.hasOwnProperty.call(SAMPLE_VALUES_BY_KEY, field.key)) {
    return SAMPLE_VALUES_BY_KEY[field.key];
  }
  if (Array.isArray(field.options) && field.options.length > 0) {
    return field.options[0];
  }
  return `Sample ${field.label}`;
}

/**
 * Classifies a schema field's formatting contract, allowed values, purpose, and example.
 */
export function describeSchemaField(field, elementType = 'Custom') {
  const known = FIELD_DESCRIPTIONS[field.key] || {};
  const isSharedLorebook = LOREBOOK_KEYS.has(field.key);
  const isSharedGuidance = GUIDANCE_DIRECTIVE_KEYS.has(field.key);
  const isJson = field.tab === 'Mechanics: JSON' || field.key === 'vttScript' || field.key === 'customProperties';
  const isRelational = field.type === 'relational' || Boolean(field.dbSource);

  let formatRule = known.formatRule;
  if (!formatRule) {
    if (field.type === 'select' && Array.isArray(field.options)) {
      formatRule = `Exact enum: ${field.options.join(' | ')}`;
    } else if (isJson) {
      formatRule = field.key === 'vttScript' || field.key === 'customProperties'
        ? 'Valid JSON Object string (`{...}`)'
        : 'Valid JSON Array string (`[...]`)';
    } else if (isRelational) {
      formatRule = `OmniCortex ID or exact name from \`${field.dbSource}\``;
    } else if (field.type === 'textarea') {
      formatRule = 'Plain text or multi-line prose (avoid nested `#` headings or `* **Key:**` lines)';
    } else {
      formatRule = 'Single-line plain text';
    }
  }

  const purpose =
    known.purpose ||
    (field.placeholder ? String(field.placeholder).replace(/\.\.\.$/, '') : `Stores ${field.label} for ${elementType} rendering and AI synthesis.`);

  const example = known.example || getSampleValueForField(field, elementType);

  return {
    tab: field.tab || 'General',
    key: field.key,
    label: field.label,
    aliasKeys: Array.isArray(field.aliasKeys) ? [...field.aliasKeys] : [],
    inputType: field.type || 'text',
    allowedValues: Array.isArray(field.options) ? [...field.options] : null,
    dbSource: field.dbSource || null,
    formatRule,
    purpose,
    example,
    isSharedLorebook,
    isSharedGuidance
  };
}

/**
 * Returns the reverse-mapped list of accepted aliases for a canonical element type.
 */
export function getAcceptedAliasesForType(canonicalType) {
  const aliases = [];
  for (const [alias, target] of Object.entries(ELEMENT_TYPE_ALIASES)) {
    if (target === canonicalType && alias !== canonicalType) {
      aliases.push(alias);
    }
  }
  return aliases;
}

/**
 * Returns the complete ingestion framework definition for a single canonical element type.
 */
export function getElementFramework(rawType = 'Persona') {
  const canonicalType = normalizeElementType(rawType);
  const resolvedType = ELEMENT_TYPES.includes(canonicalType) ? canonicalType : 'Custom';
  const meta = ELEMENT_TYPE_METADATA[resolvedType] || ELEMENT_TYPE_METADATA.Custom;
  const schema = ELEMENT_SCHEMAS[resolvedType] || [];
  const fields = schema.map((f) => describeSchemaField(f, resolvedType));
  const tabs = [...new Set(fields.map((f) => f.tab))];
  const coreMod = AIME_CORE_MODULES.find((m) => m.canonicalType === resolvedType);

  return {
    type: resolvedType,
    icon: coreMod?.icon || getIconForType(resolvedType),
    fileExtension: getElementFileExtension(resolvedType),
    cortexCollections: ADE_TYPE_TO_CORTEX_COLLECTIONS[resolvedType] || [],
    aliases: getAcceptedAliasesForType(resolvedType),
    tabs,
    fields,
    typeSpecificFields: fields.filter((f) => !f.isSharedLorebook && !f.isSharedGuidance),
    sharedFields: fields.filter((f) => f.isSharedLorebook || f.isSharedGuidance),
    ...meta
  };
}

function getIconForType(type) {
  const map = {
    Persona: '👤',
    Species: '🧬',
    Faction: '🛡️',
    Property: '⚙️',
    Metaphysics: '🔥',
    Scene: '🎬',
    Setting: '🏛️',
    World: '🌍',
    Philosophy: '📜',
    'Story Arc': '🌌',
    Adventure: '🧭',
    Encounter: '⚔️',
    Clue: '🔍',
    Handout: '📄',
    Map: '🗺️',
    Custom: '📑',
    Universe: '🪐'
  };
  return map[type] || '📑';
}

/**
 * Returns the ordered array of complete ingestion frameworks for all 17 canonical ELEMENT_TYPES.
 */
export function getAllElementFrameworks() {
  return ELEMENT_TYPES.map((t) => getElementFramework(t));
}

/**
 * Generates a ready-to-ingest Markdown template (blank or populated with valid sample values)
 * for any of the 17 canonical element types.
 */
export function generateElementMarkdownTemplate(rawType = 'Persona', options = {}) {
  const fw = getElementFramework(rawType);
  const {
    subcategory = '',
    includeSampleValues = false,
    includeSharedLorebook = true,
    includeGuidanceJson = true,
    title = ''
  } = options;

  const resolvedTitle = title || (includeSampleValues ? fw.sampleTitle : `Untitled ${fw.type}`);
  const resolvedSubcategory =
    subcategory ||
    (fw.subcategories.length > 0 ? fw.subcategories[0].id : '');

  const lines = [];
  const esc = (v) => String(v ?? '').replace(/\\/g, '\\\\').replace(/"/g, '\\"');

  lines.push('---');
  lines.push(`id: "${esc(`elem_${fw.type.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_001`)}"`);
  lines.push(`name: "${esc(resolvedTitle)}"`);
  lines.push(`type: "${esc(fw.type)}"`);
  lines.push('dbmSyncStatus: "standalone"');
  if (fw.subcategoryFieldKey && resolvedSubcategory) {
    lines.push(`${fw.subcategoryFieldKey}: "${esc(resolvedSubcategory)}"`);
  }
  lines.push('imageUrl: ""');
  if (includeGuidanceJson) {
    const sampleGuidance = includeSampleValues
      ? {
          genre: 'Sci-Fi',
          tone: 'Serious',
          pacing: 'Steady',
          pov: 'Third Person Limited',
          literaryDevices: ['Foreshadowing'],
          structure: 'Linear'
        }
      : {
          genre: '',
          tone: '',
          pacing: '',
          pov: '',
          literaryDevices: [],
          structure: ''
        };
    lines.push(`guidanceJson: "${esc(JSON.stringify(sampleGuidance))}"`);
  }
  const tagArr = includeSampleValues ? fw.sampleTags : [fw.type];
  lines.push(`tags: [${tagArr.map((t) => `"${esc(t)}"`).join(', ')}]`);
  lines.push('---');
  lines.push('');
  lines.push(`# **${fw.type} Development Fields**`);
  lines.push('');
  lines.push(`## ${resolvedTitle}`);
  lines.push('');
  if (includeSampleValues && fw.sampleDescription) {
    lines.push(`*${fw.sampleDescription}*`);
    lines.push('');
  }

  const targetFields = includeSharedLorebook ? fw.fields : fw.typeSpecificFields;
  const tabs = [...new Set(targetFields.map((f) => f.tab))];

  for (const tab of tabs) {
    lines.push(`### **${tab}**`);
    lines.push('');
    for (const field of targetFields.filter((f) => f.tab === tab)) {
      let val = '';
      if (includeSampleValues) {
        val = getSampleValueForField(
          { key: field.key, label: field.label, options: field.allowedValues },
          fw.type,
          { subcategory: resolvedSubcategory }
        );
      } else if (field.key === fw.subcategoryFieldKey && resolvedSubcategory) {
        val = resolvedSubcategory;
      }
      lines.push(`* **${field.label}:** ${val}`);
    }
    lines.push('');
  }

  lines.push('### **Narrative Prose & Lore**');
  lines.push('');
  if (includeSampleValues) {
    lines.push(
      `${fw.sampleDescription} Detailed background narrative, sensory flavor, and operational context can be authored freely in this section.`
    );
  } else {
    lines.push('Write extended narrative prose, lore, or scene descriptions here.');
  }
  lines.push('');

  return lines.join('\n');
}

/**
 * Generates a Portable AIME JSON object template for any of the 17 canonical element types.
 */
export function generateElementAimeJsonTemplate(rawType = 'Persona', options = {}) {
  const fw = getElementFramework(rawType);
  const {
    subcategory = '',
    includeSampleValues = false,
    title = ''
  } = options;

  const resolvedTitle = title || (includeSampleValues ? fw.sampleTitle : `Untitled ${fw.type}`);
  const resolvedSubcategory =
    subcategory ||
    (fw.subcategories.length > 0 ? fw.subcategories[0].id : '');

  const traits = {};
  for (const field of fw.fields) {
    if (includeSampleValues) {
      const sample = getSampleValueForField(
        { key: field.key, label: field.label, options: field.allowedValues },
        fw.type,
        { subcategory: resolvedSubcategory }
      );
      if (field.inputType === 'textarea' && (field.tab === 'Mechanics: JSON' || field.key === 'vttScript' || field.key === 'customProperties')) {
        try {
          traits[field.key] = JSON.parse(sample);
        } catch {
          traits[field.key] = sample;
        }
      } else {
        traits[field.key] = sample;
      }
    } else if (field.key === fw.subcategoryFieldKey && resolvedSubcategory) {
      traits[field.key] = resolvedSubcategory;
    } else {
      traits[field.key] = '';
    }
  }

  return {
    $schema: AIME_SCHEMA_URL,
    aimeVersion: AIME_VERSION,
    assetType: fw.type,
    id: `elem_${fw.type.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_001`,
    title: resolvedTitle,
    ...(fw.subcategoryFieldKey && resolvedSubcategory ? { [fw.subcategoryFieldKey]: resolvedSubcategory } : {}),
    fileExtension: fw.fileExtension,
    guidance: includeSampleValues
      ? {
          genre: 'Sci-Fi',
          tone: 'Serious',
          pacing: 'Steady',
          pov: 'Third Person Limited',
          literaryDevices: ['Foreshadowing'],
          structure: 'Linear'
        }
      : {
          genre: '',
          tone: '',
          pacing: '',
          pov: '',
          literaryDevices: [],
          structure: ''
        },
    traits,
    customFields: includeSampleValues
      ? [{ id: 'cf_1', label: 'Clearance Tier', value: 'Beta-2' }]
      : [],
    assetHub: includeSampleValues
      ? [
          {
            assetId: 'elem_example_linked_001',
            assetType: 'Faction',
            assetTitle: 'Kestrel Salvage Syndicate',
            importance: 'high',
            annotation: 'Primary patron and supply corridor.'
          }
        ]
      : [],
    rpgExtensions: {
      mcmTier: fw.type === 'Persona' ? (includeSampleValues ? '4' : '1') : null,
      tacticalRole: fw.type === 'Persona' ? (includeSampleValues ? 'Medic' : '') : null,
      dbmRef: null,
      dbmSyncStatus: 'standalone',
      mapId: fw.type === 'Scene' || fw.type === 'Setting' || fw.type === 'Map' ? (includeSampleValues ? 'map_vesper_dock9' : null) : null
    },
    content: includeSampleValues ? fw.sampleDescription : '',
    tags: includeSampleValues ? fw.sampleTags : [fw.type]
  };
}

/**
 * Generates the complete, plain-text Markdown Reference Manual covering all 17 ADE element types,
 * every schema field, exact formatting specifications, and purpose/boundary rules.
 * Strictly plain-text Markdown (zero LaTeX math delimiters).
 */
export function generateCompleteFrameworkMarkdown() {
  const frameworks = getAllElementFrameworks();
  const lines = [];

  lines.push('# TANGENT SF RP — ADE Complete Element Ingestion Framework');
  lines.push('');
  lines.push('> Canonical specification for formatting, authoring, and ingesting all **17 ADE Element Types** into Story Foundry (`ElementForge`), Module Mission Control, Story Outliner Tree, Dynamic Lorebook, and Portable AIME Asset Bundles.');
  lines.push('');

  // Section 1: Entry Points & Ingestion Rules
  lines.push('## 1. ADE Ingestion Entry Points & Supported File Formats');
  lines.push('');
  lines.push('ADE accepts element files across three primary entry points in the Story Foundry workspace:');
  lines.push('');
  lines.push('1. **Element Forge (`Import Assets` or Drag-and-Drop):** Accepts `.md`, `.markdown`, `.json`, `.aime` multi-asset bundles, and typed portable AIME files (`.persona`, `.species`, `.faction`, `.property`, `.tech`, `.metaphysics`, `.scene`, `.setting`, `.world`, `.philosophy`, `.storyarc`, `.adventure`, `.encounter`, `.clue`, `.handout`, `.map`, `.custom`, `.universe`, `.item`).');
  lines.push('2. **Module Mission Control (`Import`):** Batch-ingests `.md` / `.markdown` element dossiers alongside `.json` full module packages.');
  lines.push('3. **Story Outliner Tree (Drag-and-Drop):** Drops `.md` or `.aime` files directly onto the active scenario hierarchy.');
  lines.push('');
  lines.push('**Security & Sanitization Policy:** All externally ingested files are automatically sanitized into campaign-local `standalone` drafts (`dbmSyncStatus: "standalone"`). External files never overwrite global OmniCortex DBM or Persona Folio records upon import.');
  lines.push('');

  // Section 2: Universal Formatting Specification
  lines.push('## 2. Universal Markdown Formatting Specification');
  lines.push('');
  lines.push('### 2.1 YAML Frontmatter (Recommended Metadata Envelope)');
  lines.push('');
  lines.push('Place a standard YAML frontmatter block at line 1 of the Markdown file:');
  lines.push('');
  lines.push('| Frontmatter Key | Type / Format | Purpose |');
  lines.push('| :--- | :--- | :--- |');
  lines.push('| `id` | String (alphanumeric / `_` / `-`) | Unique draft identifier; auto-generated if omitted. |');
  lines.push('| `name` / `title` | String | Primary element title displayed in catalogs and WikiLinks. |');
  lines.push('| `type` | Exact canonical type name | Must match one of the 17 canonical `ELEMENT_TYPES` (or a supported alias). |');
  lines.push('| `dbmSyncStatus` | `"standalone"` | Always `"standalone"` for externally authored ingestion files. |');
  lines.push('| `propertySubcategory` | `weaponry \\| armoring \\| augmentations \\| gear \\| mecha \\| architecture \\| technology \\| other` | Required when `type: "Property"`. Routes DBM category & UI filters. |');
  lines.push('| `metaphysicsSubcategory` | `invocations \\| disciplines \\| special_abilities` | Required when `type: "Metaphysics"`. |');
  lines.push('| `personaSubcategory` | `folio \\| mcm \\| story` | Optional track when `type: "Persona"` (defaults to `"story"`). |');
  lines.push('| `imageUrl` | HTTPS URL or relative asset path | Optional portrait, token, or schematic thumbnail. |');
  lines.push('| `tags` | JSON string array `["Tag1", "Tag2"]` | Categorization tags for filtering and search. |');
  lines.push('| `guidanceJson` | Escaped JSON string (`"{...}"`) | AIME Layer 1 Directorial Guidance Gems (`genre`, `tone`, `pacing`, `pov`, `literaryDevices`, `structure`). |');
  lines.push('| `assetHubJson` | Escaped JSON string (`"[{...}]"`) | AIME Layer 3 linked elements (`assetId`, `assetType`, `assetTitle`, `importance`, `annotation`). |');
  lines.push('| `customFieldsJson` | Escaped JSON string (`"[{...}]"`) | Extra user-defined key-value pairs (`id`, `label`, `value`). |');
  lines.push('');

  lines.push('### 2.2 Title Header, Section Headers & Bullet Key-Values');
  lines.push('');
  lines.push('1. **Top Header:** Use `# **<Type> Development Fields**` (for example, `# **Persona Development Fields**`). Even without YAML frontmatter, the parser uses this header to identify the element type.');
  lines.push('2. **Element Subtitle:** Put `## <Element Name>` immediately below the top header.');
  lines.push('3. **Summary Line (Optional):** Place an italicized one-line pitch `*Summary text*` beneath `## <Element Name>`.');
  lines.push('4. **Section Headers:** Group fields under `### **<Tab Name>**` matching the schema tabs below.');
  lines.push('5. **Field Bullets:** Every field MUST use exact Markdown bullet syntax: `* **Exact Field Label:** Value`.');
  lines.push('6. **Multi-line Field Values:** Continuation lines directly following `* **Exact Field Label:**` are preserved until the next blank line, `#` heading, `---` divider, or `* **Next Label:**` bullet. Never place `#` headings or `* **...:**` inside a field value.');
  lines.push('7. **Empty Fields:** Leave the value blank after the colon (`* **Weight (kg):** `). Do NOT insert placeholder instructions such as `(e.g., ...)` into final data.');
  lines.push('8. **Narrative Prose Footer:** Add `### **Narrative Prose & Lore**` at the bottom of the file for freeform lore, backstory, or scene prose (`element.content`).');
  lines.push('');

  lines.push('### 2.3 Canonical Value Rules (Rules, Math & Epistemic Firewall)');
  lines.push('');
  lines.push('- **Plain-Text Math Only:** Never use LaTeX math delimiters (single or double dollar-sign math blocks). Write formulas and ranges in plain ASCII (e.g., `2d10`, `CR 15`, `TL-3`, `ML-1`, `30 HP / 30 VP`).');
  lines.push('- **2d10 Challenge Rating (CR):** Baseline standard difficulty is `15`. Express `hazardCr`, `analysisCr`, `design_dc`, `vttInteractionDC`, and `craft_dc` as integers.');
  lines.push('- **Tech Level (TL) & Meta Level (ML):** Integers from `0` to `5` (`3` = galactic standard TL; `0` = mundane ML).');
  lines.push('- **Economatrix Golden Rule (`Property`):** `Purchase CR = Crafting CR = Cost CR` (`craft_dc` integer `0-80` synchronized to integer Credit `cost`).');
  lines.push('- **Physiology Baseline (`Persona` & `Species`):** Organic beings use `30` Physical Health (`health`) + `30` Mental Vitality (`vitality`). Synthetic constructs use `60+` Structure Points (`health`/`structurePoints`) and `0` Vitality.');
  lines.push('- **Epistemic Firewall (`gmNotes`):** Any field keyed `gmNotes` (`Architect Confidential Notes`) is stripped from Operator/Player views, Spectator streams, and Operator package exports.');
  lines.push('- **JSON Fields:** Fields marked `JSON Array` or `JSON Object` must contain valid single-line JSON (`[...]` or `{...}`).');
  lines.push('');

  lines.push('### 2.4 AIME Layer 1 Guidance Gems & Layer 3 Asset Hub Formats');
  lines.push('');
  lines.push('When populating `guidanceJson` (Markdown frontmatter) or `guidance` (Portable AIME JSON), use the canonical AIME Layer 1 keys and values:');
  lines.push('');
  for (const [gemCat, gemVals] of Object.entries(AIME_CANONICAL_GEMS)) {
    lines.push(`- **${gemCat}:** ${gemVals.join(', ')}`);
  }
  for (const [gemCat, gemVals] of Object.entries(EXTENDED_GEMS)) {
    lines.push(`- **${gemCat} (Extended):** ${gemVals.join(', ')}`);
  }
  lines.push('');
  lines.push('When populating `assetHubJson` / `assetHub` (Layer 3), each entry is an object:');
  lines.push('`{"assetId": "elem_...", "assetType": "Faction", "assetTitle": "Name", "importance": "high | typical | low | non_informative", "annotation": "Directorial note explaining why this link matters"}`');
  lines.push('');

  lines.push('### 2.5 Shared Fields Present on All 17 Element Types');
  lines.push('');
  lines.push('Every canonical element schema ends with these 11 shared fields across two tabs (`Lorebook & Triggers` and `Guidance & Directives`):');
  lines.push('');
  lines.push('| Tab | Exact Markdown Label | Canonical Key | Format & Allowed Values | Purpose |');
  lines.push('| :--- | :--- | :--- | :--- | :--- |');
  for (const rawField of [...LOREBOOK_TRIGGER_SCHEMA_FIELDS, ...GUIDANCE_DIRECTIVE_SCHEMA_FIELDS]) {
    const f = describeSchemaField(rawField, 'Shared');
    lines.push(`| ${f.tab} | \`${f.label}\` | \`${f.key}\` | ${f.formatRule.replace(/\|/g, '\\|')} | ${f.purpose} |`);
  }
  lines.push('');

  // Section 3: Portable AIME JSON Schema
  lines.push('## 3. Portable AIME JSON & `.aime` Bundle Schema');
  lines.push('');
  lines.push(`ADE also ingests single-element Portable AIME JSON files (${Object.keys(EXTENSION_TO_TYPE_MAP).join(', ')}) and multi-element \`.aime\` bundles.`);
  lines.push('');
  lines.push('```json');
  lines.push(JSON.stringify({
    $schema: AIME_SCHEMA_URL,
    aimeVersion: AIME_VERSION,
    assetType: 'Persona',
    id: 'elem_persona_001',
    title: 'Commander Lyra Vance',
    fileExtension: '.persona',
    guidance: {
      genre: 'Sci-Fi',
      tone: 'Serious',
      pacing: 'Steady',
      pov: 'Third Person Limited',
      literaryDevices: ['Foreshadowing'],
      structure: 'Linear'
    },
    traits: {
      name: 'Commander Lyra Vance',
      archetype: 'The Disillusioned Surgeon',
      oneLinePitch: 'Disgraced orbital trauma surgeon running black-market cyberware clinics in Dock 9.'
    },
    customFields: [{ id: 'cf_1', label: 'Clearance', value: 'Dock 9' }],
    assetHub: [{ assetId: 'elem_faction_001', assetType: 'Faction', assetTitle: 'Kestrel Salvage Syndicate', importance: 'high', annotation: 'Supplies clinic power.' }],
    rpgExtensions: { mcmTier: '4', tacticalRole: 'Medic', dbmRef: null, dbmSyncStatus: 'standalone', mapId: null },
    content: 'Extended narrative prose goes here.',
    tags: ['Operative', 'Medic']
  }, null, 2));
  lines.push('```');
  lines.push('');

  // Section 4: 17-Type Quick Reference Matrix
  lines.push('## 4. 17-Type Quick-Reference Selection Matrix');
  lines.push('');
  lines.push('| # | Canonical Type | Family | Subcategories | File Ext | OmniCortex Collections | Primary Purpose |');
  lines.push('| :--- | :--- | :--- | :--- | :--- | :--- | :--- |');
  frameworks.forEach((fw, idx) => {
    const subs = fw.subcategories.length > 0 ? fw.subcategories.map((s) => `\`${s.id}\``).join(', ') : 'None';
    const cols = fw.cortexCollections.length > 0 ? fw.cortexCollections.map((c) => `\`${c}\``).join(', ') : 'Campaign-local';
    lines.push(`| ${idx + 1} | **${fw.type}** | ${fw.familyLabel} | ${subs} | \`${fw.fileExtension}\` | ${cols} | ${fw.purpose} |`);
  });
  lines.push('');

  // Section 5: Complete Per-Element-Type Frameworks
  lines.push('## 5. Complete Per-Element-Type Frameworks (All 17 Canonical Types)');
  lines.push('');

  frameworks.forEach((fw, idx) => {
    lines.push(`### 5.${idx + 1} ${fw.type}`);
    lines.push('');
    lines.push(`- **Family:** ${fw.familyLabel}`);
    lines.push(`- **File Extension:** \`${fw.fileExtension}\``);
    lines.push(`- **OmniCortex Collections:** ${fw.cortexCollections.length > 0 ? fw.cortexCollections.map((c) => `\`${c}\``).join(', ') : 'Campaign-local only (`elementsCatalog`)'}`);
    lines.push(`- **Accepted Type Aliases:** ${fw.aliases.length > 0 ? fw.aliases.map((a) => `\`${a}\``).join(', ') : 'None (use exact canonical name)'}`);
    if (fw.subcategories.length > 0) {
      lines.push(`- **Subcategories (\`${fw.subcategoryFieldKey}\`):** ${fw.subcategories.map((s) => `\`${s.id}\` (${s.label})`).join(', ')}`);
    }
    lines.push(`- **ADE Integrations:** ${fw.integrations.join(', ')}`);
    lines.push('');
    lines.push(`**Purpose:** ${fw.purpose}`);
    lines.push('');
    lines.push(`- **When to Use:** ${fw.whenToUse}`);
    lines.push(`- **When NOT to Use:** ${fw.whenNotToUse}`);
    lines.push('');
    lines.push(`#### ${fw.type} — Type-Specific Fields (${fw.typeSpecificFields.length} fields; plus the 11 shared Lorebook & Guidance fields in Section 2.5)`);
    lines.push('');
    lines.push('| Tab | Exact Markdown Label | Canonical Key | Alias Keys | Format & Allowed Values | Purpose / Example |');
    lines.push('| :--- | :--- | :--- | :--- | :--- | :--- |');
    for (const f of fw.typeSpecificFields) {
      const aliases = f.aliasKeys.length > 0 ? f.aliasKeys.map((a) => `\`${a}\``).join(', ') : '—';
      const ex = String(f.example || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
      const fmt = String(f.formatRule || '').replace(/\|/g, '\\|');
      const purp = String(f.purpose || '').replace(/\|/g, '\\|');
      lines.push(`| ${f.tab} | \`${f.label}\` | \`${f.key}\` | ${aliases} | ${fmt} | ${purp} Example: \`${ex}\` |`);
    }
    lines.push('');
    lines.push(`#### ${fw.type} — Ready-to-Ingest Markdown Template`);
    lines.push('');
    lines.push('````markdown');
    lines.push(generateElementMarkdownTemplate(fw.type, { includeSampleValues: true, includeSharedLorebook: true, includeGuidanceJson: true }).trim());
    lines.push('````');
    lines.push('');
  });

  // Section 6: Pre-Ingestion Checklist
  lines.push('## 6. LLM & Author Pre-Ingestion Checklist');
  lines.push('');
  lines.push('- [ ] Frontmatter `type` matches one of the 17 canonical `ELEMENT_TYPES`.');
  lines.push('- [ ] Top header is `# **<Type> Development Fields**` and subtitle is `## <Element Name>`.');
  lines.push('- [ ] If `type` is `Property` or `Metaphysics`, `propertySubcategory` or `metaphysicsSubcategory` is explicitly set to a valid enum value.');
  lines.push('- [ ] Every field bullet uses `* **Exact Field Label:** Value` with exact labels from Section 5.');
  lines.push('- [ ] All JSON fields (`vttScript`, `features`, `attacks`, `customProperties`, `guidanceJson`, `assetHubJson`, `customFieldsJson`) parse as strict JSON.');
  lines.push('- [ ] Zero LaTeX math delimiters (no dollar-sign math blocks) anywhere in the document.');
  lines.push('- [ ] Confidential secrets reside inside `Architect Confidential Notes` (`gmNotes`) or `<div class="ade-gm-secret">` so the Epistemic Firewall strips them for Operators.');
  lines.push('');

  return lines.join('\n');
}

/**
 * Browser helper: downloads a single element's Markdown ingestion template.
 */
export function downloadElementTemplateMarkdown(rawType, options = {}) {
  if (typeof window === 'undefined') return;
  const fw = getElementFramework(rawType);
  const content = generateElementMarkdownTemplate(fw.type, options);
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = fw.type.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `${slug}.template.tangent-element.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Browser helper: downloads a single element's Portable AIME JSON template.
 */
export function downloadElementTemplateJson(rawType, options = {}) {
  if (typeof window === 'undefined') return;
  const fw = getElementFramework(rawType);
  const payload = generateElementAimeJsonTemplate(fw.type, options);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug = fw.type.toLowerCase().replace(/[^a-z0-9]+/g, '_');
  link.href = url;
  link.download = `${slug}_template${fw.fileExtension}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Browser helper: downloads the complete 17-type ADE Element Ingestion Framework Markdown manual.
 */
export function downloadCompleteFrameworkMarkdown() {
  if (typeof window === 'undefined') return;
  const content = generateCompleteFrameworkMarkdown();
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ADE_ELEMENT_INGESTION_FRAMEWORK.md';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
