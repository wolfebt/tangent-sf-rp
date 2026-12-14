/**
 * @file elementPlaybooks.js
 * @description Declarative 5-Family Adaptive Playbooks, Structured Blueprints,
 * Non-Destructive Field Merger, and Readiness / Resonance Evaluators for Element Forge.
 * Covers all 17 canonical ELEMENT_TYPES without orphan states or irrelevant UI clutter.
 */

import {
  ELEMENT_TYPES,
  ELEMENT_SCHEMAS,
  SCENARIO_GUIDE_MODULES,
  normalizeElementType,
  resolveSchemaFieldValue
} from '../elementSchemas.js';
import { AIME_CANONICAL_GEMS, EXTENDED_GEMS } from '../../StoryModule/guidanceGemsConfig.js';

/**
 * Canonical 5-Stage Spine definitions shared across Element Forge.
 * Stage 3 & Stage 4 titles/controls dynamically adapt per ElementPlaybookFamily.
 */
export const GUIDED_ELEMENT_STAGE_IDS = ['spark', 'lens', 'traits', 'tactical', 'web'];

/**
 * Quick 1-Click Stylistic Lens Combos for Stage 2 (Layer 1 Guidance).
 */
export const QUICK_STYLE_COMBOS = [
  {
    id: 'cyber_noir',
    label: 'Cyber-Noir Grit',
    icon: '🌃',
    desc: 'Rain-slicked neon intrigue, cynical tone, sharp sensory focus.',
    guidance: {
      genre: 'Sci-Fi',
      tone: 'Cynical',
      pacing: 'Slow-burn',
      pov: 'Third Person Limited',
      literaryDevices: ['Metaphor', 'Foreshadowing'],
      structure: 'In Medias Res',
      Mood: 'Cyber-Noir'
    },
    keywords: 'neon, cybernetic, rain-slicked, syndicate, shadowy'
  },
  {
    id: 'tactical_mil_sf',
    label: 'Hard Tactical SF',
    icon: '🎯',
    desc: 'Kinetic military precision, urgent pacing, operational clarity.',
    guidance: {
      genre: 'Action',
      tone: 'Serious',
      pacing: 'Urgent',
      pov: 'Third Person Limited',
      literaryDevices: ['Irony'],
      structure: 'Linear',
      Mood: 'High-Octane & Kinetic'
    },
    keywords: 'ballistic, breach, telemetry, zero-g, kinetic, tactical'
  },
  {
    id: 'precursor_mystery',
    label: 'Precursor Enigma',
    icon: '💠',
    desc: 'Uncanny ancient relics, cosmic awe, deliberate atmospheric dread.',
    guidance: {
      genre: 'Mystery',
      tone: 'Formal',
      pacing: 'Meditative',
      pov: 'Third Person Omniscient',
      literaryDevices: ['Symbolism', 'Foreshadowing'],
      structure: 'Non-linear',
      Mood: 'Eerie & Uncanny'
    },
    keywords: 'progenitor, monolith, crystalline, anomaly, ancient'
  },
  {
    id: 'psionic_opera',
    label: 'High Science-Fantasy',
    icon: '✨',
    desc: 'Mythic scale blending interstellar tech with awakened metaphysics.',
    guidance: {
      genre: 'Adventure',
      tone: 'Hopeful',
      pacing: 'Fast-paced',
      pov: 'Third Person Limited',
      literaryDevices: ['Symbolism', 'Metaphor'],
      structure: 'Episodic',
      Mood: 'Epic & Heroic'
    },
    keywords: 'psionic, aether, starship, dynasty, awakened'
  },
  {
    id: 'void_horror',
    label: 'Derelict Survival',
    icon: '💀',
    desc: 'Claustrophobic bulkheads, failing life support, unseen predators.',
    guidance: {
      genre: 'Horror',
      tone: 'Pessimistic',
      pacing: 'Slow-burn',
      pov: 'Second Person',
      literaryDevices: ['Foreshadowing', 'Personification'],
      structure: 'In Medias Res',
      Mood: 'Paranoiac & Claustrophobic'
    },
    keywords: 'vacuum, bio-hazard, flickering, decompression, quarantine'
  }
];

/**
 * Upgraded Archetype Blueprints: preserves all 10 SCENARIO_GUIDE_MODULES (for Quick Markdown Dump)
 * while adding structured seedGuidance + seedFields + additional blueprints so all 5 families are covered.
 */
export const ARCHETYPE_BLUEPRINTS = [
  ...SCENARIO_GUIDE_MODULES.map((mod) => {
    const defaultsByMod = {
      sg_encounter: {
        summary: 'High-stakes tactical combat & environmental hazard encounter.',
        seedGuidance: { genre: 'Action', tone: 'Serious', pacing: 'Urgent', Mood: 'High-Octane & Kinetic' },
        seedFields: {
          moodAtmosphere: 'Strobing emergency bulkheads, crossfire lanes, unstable reactor conduits.',
          sceneBeats: '1. Perimeter Detection & Contact\n2. Hazard Escalation (Round 3)\n3. Objective Breach or Exfil'
        }
      },
      sg_npc: {
        summary: 'Detailed operational contact, rival, or adversary with motives and MCM readiness.',
        seedGuidance: { genre: 'Sci-Fi', tone: 'Cynical', pacing: 'Steady', Mood: 'Cyber-Noir' },
        seedFields: {
          archetype: 'Shadow Broker / Sector Fixer',
          roleInStory: 'Quest Giver / Ambiguous Ally',
          mcmDesignation: 'Neutral',
          mcmChassis: 'Socialite',
          mcmRole: 'Tactical / Commando'
        }
      },
      sg_location: {
        summary: 'Multi-zone location spec with sensory acoustics, security, and read-aloud narration.',
        seedGuidance: { genre: 'Sci-Fi', tone: 'Serious', pacing: 'Slow-burn', Mood: 'Atmospheric & Immersive' },
        seedFields: {
          moodAtmosphere: 'Pressurized industrial hum, ozone tang, shadowed catwalks.',
          sceneBeats: '1. Outer Airlock Approach\n2. Central Atrium Discovery\n3. Vault Security Trigger'
        }
      },
      sg_item: {
        summary: 'Prototype tech device, ordnance, or precursor relic calibrated for the Tangent Economatrix.',
        seedGuidance: { genre: 'Sci-Fi', tone: 'Formal', pacing: 'Steady' },
        seedFields: {
          propertySubcategory: 'gear',
          itemCategory: 'gear',
          rarity: 'Prototype',
          techLevel: '4',
          'tech-level': '4'
        }
      },
      sg_clue: {
        summary: 'Forensic, cybernetic, or physical lead gated by 2d10 analysis checks.',
        seedGuidance: { genre: 'Mystery', tone: 'Serious', pacing: 'Slow-burn' },
        seedFields: {
          locationFound: 'Encrypted datapad / crime scene terminal',
          analysisSkill: 'Slicing / Perception',
          analysisCr: '15'
        }
      },
      sg_storyarc: {
        summary: 'Multi-milestone campaign arc with faction conflict and escalating stakes.',
        seedGuidance: { genre: 'Adventure', tone: 'Serious', pacing: 'Fast-paced', structure: 'Linear' },
        seedFields: {
          tags: 'Campaign Arc, Faction Conflict, Milestones'
        }
      },
      sg_handout: {
        summary: 'In-universe intercepted comms log, corporate dossier, or decrypted cipher.',
        seedGuidance: { genre: 'Thriller', tone: 'Formal', pov: 'First Person' },
        seedFields: {
          tags: 'Handout, Intercepted Comms, Operator Prop'
        }
      },
      sg_faction: {
        summary: 'Syndicate, megacorp, or sovereign order with public vs. hidden agendas.',
        seedGuidance: { genre: 'Sci-Fi', tone: 'Cynical', Mood: 'Tense & Suspenseful' },
        seedFields: {
          motto: 'Order Through Superior Telemetry',
          'tech-level': '3'
        }
      },
      sg_mapspec: {
        summary: 'Tactical sector specification with cover lanes, elevation, and lighting zones.',
        seedGuidance: { genre: 'Action', tone: 'Serious', pacing: 'Urgent' },
        seedFields: {
          tags: 'Grid-Hex, Tactical Sector, Dynamic Lighting'
        }
      },
      sg_custom: {
        summary: 'Flexible worldbuilding codex entry with dynamic lorebook trigger support.',
        seedGuidance: { genre: 'Sci-Fi', tone: 'Formal' },
        seedFields: {
          category: 'Lorebook Dossier',
          customDataType: 'Lore'
        }
      }
    };
    const extra = defaultsByMod[mod.id] || {};
    return {
      ...mod,
      summary: extra.summary || `${mod.category} blueprint for ${mod.elementType}.`,
      seedGuidance: extra.seedGuidance || { genre: 'Sci-Fi', tone: 'Serious' },
      seedFields: extra.seedFields || {},
      seedTags: `Blueprint, ${mod.category}, ${mod.name}`
    };
  }),
  {
    id: 'bp_world_frontier',
    name: 'Frontier Star Sector',
    category: 'World',
    elementType: 'World',
    icon: '🪐',
    summary: 'Contested border system with trade corridors, resource wars, and precursor ruins.',
    promptTemplate: 'Design a Frontier Star Sector world bible titled "{title}". Include orbital geography, major competing factions, unique physics/anomalies, and timeline of colonization.',
    seedGuidance: { genre: 'Sci-Fi', tone: 'Serious', Mood: 'Wonder & Exploration' },
    seedFields: { 'tech-level': '3', 'meta-level': '3' },
    seedTags: 'Frontier, Star Sector, World Anvil'
  },
  {
    id: 'bp_setting_hub',
    name: 'Orbital Trade Station / Hub',
    category: 'World',
    elementType: 'Setting',
    icon: '🛰️',
    summary: 'Bustling multi-species port of call with black markets, docking bays, and faction embassies.',
    promptTemplate: 'Architect a detailed Setting Guide for "{title}". Include districts, architecture, demographics, sensory atmosphere, and hidden smuggler caches.',
    seedGuidance: { genre: 'Sci-Fi', tone: 'Cynical', Mood: 'Cyber-Noir' },
    seedFields: { functionPurpose: 'Freeport Trading Hub & Neutral Diplomatic Anchor' },
    seedTags: 'Station, Hub, Setting Architect'
  },
  {
    id: 'bp_species_xeno',
    name: 'Sentient Xenobiology Lineage',
    category: 'Entities',
    elementType: 'Species',
    icon: '🧬',
    summary: 'Playable or NPC alien/synthetic species with physiology, culture, and innate traits.',
    promptTemplate: 'Create a canonical Species dossier for "{title}". Include evolutionary habitat, anatomy, sensory perception, innate abilities, and role in galactic society.',
    seedGuidance: { genre: 'Sci-Fi', tone: 'Formal', Mood: 'Wonder & Exploration' },
    seedFields: { classification: 'Organic Xenomorph / Sapient Lineage', 'tech-level': '3' },
    seedTags: 'Species, Xenobiology, Lineage'
  },
  {
    id: 'bp_tech_system',
    name: 'Breakthrough Tech Paradigm',
    category: 'Property',
    elementType: 'Property',
    icon: '⚙️',
    summary: 'Foundational technology defining power sources, societal disruption, and vulnerabilities.',
    promptTemplate: 'Specify a Technology Forge dossier for "{title}". Include Tech Level, power mechanism, battlefield/civilian impact, and engineering failure modes.',
    seedGuidance: { genre: 'Sci-Fi', tone: 'Serious' },
    seedFields: { propertySubcategory: 'technology', techLevel: '4', 'tech-level': '4' },
    seedTags: 'Technology, Engineering, TL-4'
  },
  {
    id: 'bp_philosophy_creed',
    name: 'Philosophy / Civic Creed / Faith',
    category: 'Lorebook',
    elementType: 'Philosophy',
    icon: '📜',
    summary: 'Secular civic creed, Resonance methodology, or interstellar faith with core tenets, practices, and faction ties.',
    promptTemplate: 'Write a Philosophy Scribe codex for "{title}". Include core tenet, guiding question, cosmology or secular Resonance view, daily practices, visual iconography, ethics/taboos, and faction influence.',
    seedGuidance: { genre: 'Sci-Fi', tone: 'Formal', literaryDevices: ['Symbolism'] },
    seedFields: {},
    seedTags: 'Philosophy, Creed, Resonance'
  },
  {
    id: 'bp_metaphysics_invocation',
    name: 'Invocation / Metaphysical Power',
    category: 'Metaphysics',
    elementType: 'Metaphysics',
    icon: '🔥',
    summary: 'Psionic, dimensional, or arcane invocation with discipline, Design CR, range/area, and Strain backlash.',
    promptTemplate: 'Design a canonical Metaphysics Invocation dossier for "{title}". Include governing discipline, Meta Skill, Meta Level, Design CR, Action Tier cost, range, area, mechanical 2d10 effect, and overchanneling backlash.',
    seedGuidance: { genre: 'Sci-Fi', tone: 'Serious' },
    seedFields: { metaphysicsSubcategory: 'invocations', meta_level: '3', 'meta-level': '3', design_dc: '18' },
    seedTags: 'Metaphysics, Invocation, Psionics'
  },
  {
    id: 'bp_encounter_tactical',
    name: 'Tactical Encounter / Hazard',
    category: 'Tactical',
    elementType: 'Encounter',
    icon: '⚔️',
    summary: 'Multi-wave tactical encounter with environmental hazards, adversary deployment, and resolution rewards.',
    promptTemplate: 'Design a tactical Encounter brief titled "{title}". Include setup, enemy positions, cover/terrain hazards, 2d10 CR gates, and outcomes.',
    seedGuidance: { genre: 'Action', tone: 'Serious', pacing: 'Urgent', Mood: 'High-Octane & Kinetic' },
    seedFields: { encounterType: 'Tactical Combat & Environmental Hazard' },
    seedTags: 'Encounter, Tactical, VTT'
  },
  {
    id: 'bp_adventure_brief',
    name: 'Operation / Adventure Module',
    category: 'Campaign',
    elementType: 'Adventure',
    icon: '🧭',
    summary: 'Self-contained adventure mission with inciting hook, operational goal, escalating stakes, and exfil outcomes.',
    promptTemplate: 'Architect a Tangent SF RP Adventure Module brief for "{title}". Include inciting hook, mission goal, escalating stakes, and branching outcomes.',
    seedGuidance: { genre: 'Adventure', tone: 'Serious', pacing: 'Fast-paced', structure: 'Linear' },
    seedFields: { tags: 'Adventure, Mission Brief, Operations' },
    seedTags: 'Adventure, Mission, Operations'
  },
  {
    id: 'bp_universe_cosmos',
    name: 'Cosmos / Universe Architecture',
    category: 'Cosmos',
    elementType: 'Universe',
    icon: '🌌',
    summary: 'Foundational ontological cosmology, dimensional laws, and campaign-wide tech/meta physics constants.',
    promptTemplate: 'Author a Universe cosmology specification for "{title}". Include ontological premise, dimensional architecture, and laws of physics & metaphysics.',
    seedGuidance: { genre: 'Sci-Fi', tone: 'Formal', Mood: 'Wonder & Exploration' },
    seedFields: { tags: 'Universe, Cosmology, Canon Baseline' },
    seedTags: 'Universe, Cosmology, Physics'
  }
];

/**
 * Playbook lookup dictionary across all 17 canonical ELEMENT_TYPES.
 */
const PLAYBOOK_MAP = {
  // Family 1: Entities & Beings
  Persona: {
    family: 'entity',
    familyLabel: 'Entity & Operative',
    pitchKey: 'oneLinePitch',
    pitchLabel: 'One-Line Character Pitch',
    pitchPlaceholder: 'e.g. Disgraced orbital trauma surgeon running black-market cyberware clinics...',
    stage3Title: 'Character Traits & Psychology',
    stage3Subtitle: 'Appearance, motivations, history, flaws, and narrative prose.',
    stage4Title: 'MCM Statblock & Autonomous VTT Routine',
    stage4Subtitle: 'Calibrate Threat Tier, Canonical v6 Vitals (30/30 or 60 SP), Loadout & VTT AI.',
    dbmCategories: ['modular_characters', 'archetypes', 'species', 'factions', 'occupations'],
    supportsSituationalModifier: true
  },
  Species: {
    family: 'entity',
    familyLabel: 'Xenobiology & Lineage',
    pitchKey: 'roleInWorld',
    pitchLabel: 'Core Evolutionary / Galactic Niche',
    pitchPlaceholder: 'e.g. Silicon-based void navigators attuned to gravitational shear...',
    stage3Title: 'Xenobiology, Habitat & Culture',
    stage3Subtitle: 'Anatomy, innate powers, diet, evolutionary origin, and societal role.',
    stage4Title: 'Physiology & Setting Baseline',
    stage4Subtitle: 'Configure Organic vs. Synthetic structure baseline and default Tech/Meta Levels.',
    dbmCategories: ['species']
  },
  Faction: {
    family: 'entity',
    familyLabel: 'Faction & Syndicate',
    pitchKey: 'oneLinePitch',
    pitchLabel: 'Core Identity & Mandate',
    pitchPlaceholder: 'e.g. A clandestine merchant choir monopolizing jump-gate telemetry...',
    stage3Title: 'Ideology, Governance & Resources',
    stage3Subtitle: 'Public vs. hidden agendas, leadership structure, territory, and assets.',
    stage4Title: 'Faction Power, Tiers & Clock Seed',
    stage4Subtitle: 'Set Faction Tech/Meta Levels, default disposition, and campaign clock goal.',
    dbmCategories: ['factions']
  },

  // Family 2: Locations & Stages
  Setting: {
    family: 'location',
    familyLabel: 'Location & Architecture',
    pitchKey: 'functionPurpose',
    pitchLabel: 'Primary Function & High Concept',
    pitchPlaceholder: 'e.g. A subterranean geothermal refinery suspended above an acid sea...',
    stage3Title: 'Geography, Demographics & Sensory Details',
    stage3Subtitle: 'Spatial architecture, inhabitants, acoustics, climate, and hidden landmarks.',
    stage4Title: 'Environmental Hazards & Paired Sector Map',
    stage4Subtitle: 'Bind atmospheric rules, hazard Challenge Ratings, and VTT tactical maps.',
    dbmCategories: ['setting'],
    supportsSituationalModifier: true
  },
  Scene: {
    family: 'location',
    familyLabel: 'Narrative & Tactical Scene',
    pitchKey: 'moodAtmosphere',
    pitchLabel: 'Dramatic Tension & Scene Hook',
    pitchPlaceholder: 'e.g. High-tension hostage exchange under failing mag-lev station strobes...',
    stage3Title: 'Stage Details, Props & Sensory Texture',
    stage3Subtitle: 'Location slugline, sights/sounds/smells, interactive props, and prose.',
    stage4Title: 'Sequential Scene Beats & Read-Aloud',
    stage4Subtitle: 'Author VTT stage beats, Architect read-aloud box, weather, and map link.',
    dbmCategories: ['scene']
  },
  Encounter: {
    family: 'location',
    familyLabel: 'Tactical Encounter',
    pitchKey: 'setup',
    pitchLabel: 'Encounter Trigger & Setup',
    pitchPlaceholder: 'e.g. Security bulkhead locks down as cloaked stalkers drop from gantry vents...',
    stage3Title: 'Setup, Stakes & Resolution Paths',
    stage3Subtitle: 'Encounter type, opening conditions, tactical terrain, and victory/retreat outcomes.',
    stage4Title: 'Encounter Mechanics, CR & Beats',
    stage4Subtitle: 'Calibrate 2d10 Challenge Ratings, round timers, hazards, and paired map.',
    dbmCategories: []
  },
  Map: {
    family: 'location',
    familyLabel: 'Tactical Sector Spec',
    pitchKey: 'summary',
    pitchLabel: 'Sector Layout Concept',
    pitchPlaceholder: 'e.g. Multi-elevation starship CIC bridge with destructible holo-consoles...',
    stage3Title: 'Terrain, Cover & Lighting Specification',
    stage3Subtitle: 'Biomes, chokepoints, elevation shifts, and architectural notes.',
    stage4Title: 'Grid Calibration & Map Pairing',
    stage4Subtitle: 'Configure grid scale, atmospheric preset, and link to Map Architect.',
    dbmCategories: []
  },

  // Family 3: Consolidated Property (Weaponry, Armoring, Augmentations, Gear, Mecha, Architecture, Technology, Other)
  Property: {
    family: 'relic',
    familyLabel: 'Property, Ordnance & Technology',
    pitchKey: 'oneLinePitch',
    pitchLabel: 'Signature Property / Tech Concept',
    pitchPlaceholder: 'e.g. Phase-tuned monofilament blade or zero-point hard-light emitter...',
    stage3Title: 'Property Lore, Engineering & Form',
    stage3Subtitle: 'Subcategory, function, power mechanism, visual craftsmanship, and drawbacks.',
    stage4Title: 'BASTION Economatrix & Rules Calibration',
    stage4Subtitle: 'Calibrate Tech/Meta Level, EUFT Cost/Craft CR ↔ Credits, and active 2d10 mechanics.',
    dbmCategories: ['weaponry', 'armoring', 'augmentations', 'gear', 'mecha', 'architecture', 'technology', 'other'],
    supportsSituationalModifier: true
  },
  Item: {
    family: 'relic',
    familyLabel: 'Property, Ordnance & Technology',
    pitchKey: 'oneLinePitch',
    pitchLabel: 'Signature Property / Concept',
    pitchPlaceholder: 'e.g. Phase-tuned monofilament blade that hum-resonates near psionic rifts...',
    stage3Title: 'Property Lore, Engineering & Form',
    stage3Subtitle: 'Subcategory, rarity, passive capabilities, visual craftsmanship, and history.',
    stage4Title: 'BASTION Economatrix & Rules Calibration',
    stage4Subtitle: 'Calibrate Tech/Meta Level, EUFT Cost/Craft CR ↔ Credits, and active 2d10 mechanics.',
    dbmCategories: ['weaponry', 'armoring', 'augmentations', 'gear', 'mecha', 'architecture', 'technology', 'other'],
    supportsSituationalModifier: true
  },
  Technology: {
    family: 'relic',
    familyLabel: 'Property, Ordnance & Technology',
    pitchKey: 'functionPurpose',
    pitchLabel: 'Core Technological Function',
    pitchPlaceholder: 'e.g. Zero-point micro-capacitors enabling portable hard-light barriers...',
    stage3Title: 'Mechanism, Impact & Drawbacks',
    stage3Subtitle: 'Power source, societal/economic impact, inventor history, and failure modes.',
    stage4Title: 'Tech Tier & Economatrix Benchmark',
    stage4Subtitle: 'Anchor canonical Tech Level (TL 0–5), Meta Level, and complexity CR.',
    dbmCategories: ['technology', 'augmentations', 'gear', 'weaponry', 'mecha', 'architecture']
  },

  // Family 4: Macro-Lore & Doctrines
  World: {
    family: 'macro',
    familyLabel: 'World & Planetary Bible',
    pitchKey: 'corePremise',
    pitchLabel: 'Core Premise / High Concept',
    pitchPlaceholder: 'e.g. A tidally locked ocean world where cities ride migrating leviathan shells...',
    stage3Title: 'Cosmology, Factions & History Timeline',
    stage3Subtitle: 'Major powers, historical cataclysms, unique physics, and planetary geography.',
    stage4Title: 'World Tier Constants & Story Flags',
    stage4Subtitle: 'Establish planetary Tech/Meta Level baselines and global story state keys.',
    dbmCategories: ['planetary_design', 'world', 'factions', 'species']
  },
  Universe: {
    family: 'macro',
    familyLabel: 'Universe & Metaphysics',
    pitchKey: 'designation',
    pitchLabel: 'Universe Designation & Pitch',
    pitchPlaceholder: 'e.g. Post-Singularity spiral arm governed by the Threefold Astral Compact...',
    stage3Title: 'Ontological Premise & Universal Laws',
    stage3Subtitle: 'Foundational metaphysics, laws of causality, and cosmic origin.',
    stage4Title: 'Universal Constants & Tier Ceilings',
    stage4Subtitle: 'Define baseline Tech/Meta ceilings across campaigns in this universe.',
    dbmCategories: ['universe']
  },
  Philosophy: {
    family: 'macro',
    familyLabel: 'Philosophy, Creed & Worldview',
    pitchKey: 'coreTenets',
    pitchLabel: 'Central Tenet / Guiding Truth',
    pitchPlaceholder: 'e.g. Static metal is death; adaptive life is strength — or: The stars are the eyes of the divine...',
    stage3Title: 'Tenets, Practices, Ethics & Semiotics',
    stage3Subtitle: 'Worldview tenets, civic or spiritual practices, symbols, Resonance stance, and societal influence.',
    stage4Title: 'Doctrinal Scope & Polity Alignment',
    stage4Subtitle: 'Set cultural tech/meta context, taboos, and linked Tangent polity or species hooks.',
    dbmCategories: ['philosophy']
  },
  Metaphysics: {
    family: 'macro',
    familyLabel: 'Metaphysics, Invocations & Disciplines',
    pitchKey: 'oneLinePitch',
    pitchLabel: 'Core Invocation / Metaphysical Effect',
    pitchPlaceholder: 'e.g. Collapses local gravity into a 6m singularity pulling hostile units inward...',
    stage3Title: 'Discipline, Manifestation & Invocation Parameters',
    stage3Subtitle: 'Subcategory (Invocation, Discipline, Special Ability), range, area, action tier, and sensory signature.',
    stage4Title: 'Meta Level, Design CR & Strain Calibration',
    stage4Subtitle: 'Calibrate Meta Level (ML 0–5), Invocation Design CR, governing Meta Skill, and Action Tier / Strain cost.',
    supportsSituationalModifier: true,
    dbmCategories: ['invocations', 'disciplines', 'special_abilities']
  },
  'Story Arc': {
    family: 'macro',
    familyLabel: 'Campaign Story Arc',
    pitchKey: 'summary',
    pitchLabel: 'Arc Logline & Premise',
    pitchPlaceholder: 'e.g. A three-act race to stop the Syndicate from unsealing Orbital Vault Nine...',
    stage3Title: 'Objective, Antagonist & Resolution',
    stage3Subtitle: 'Driving goal, primary opposing force, linked faction, and climax stakes.',
    stage4Title: 'Arc Milestones & Story Flag Triggers',
    stage4Subtitle: 'Define pivotal milestone beats and global story flags unlocked across play.',
    dbmCategories: ['factions']
  },
  Adventure: {
    family: 'macro',
    familyLabel: 'Adventure Module Brief',
    pitchKey: 'hook',
    pitchLabel: 'Inciting Adventure Hook',
    pitchPlaceholder: 'e.g. An automated distress beacon broadcasts the squad\'s own encrypted voiceprints...',
    stage3Title: 'Hook, Objective, Stakes & Resolution',
    stage3Subtitle: 'How operators are drawn in, core mission goal, failure consequences, and endings.',
    stage4Title: 'Recommended Party Tier & Pacing Beats',
    stage4Subtitle: 'Calibrate Threat Tier range, baseline CR, and act progression.',
    dbmCategories: ['factions']
  },

  // Family 5: Investigative & Epistemic Props
  Clue: {
    family: 'epistemic',
    familyLabel: 'Investigative Clue & Lead',
    pitchKey: 'information',
    pitchLabel: 'Core Secret / Information Revealed',
    pitchPlaceholder: 'e.g. Telemetry logs proving the airlock was cycled from inside the VIP quarters...',
    stage3Title: 'Discovery Context & Operator Deduction',
    stage3Subtitle: 'Where/how discovered, forensic details, and intended player conclusion.',
    stage4Title: '2d10 Analysis Check & Epistemic Gate',
    stage4Subtitle: 'Set Investigation/Slicing Skill, Target CR, and +5 High-Degree bonus intel.',
    dbmCategories: []
  },
  Handout: {
    family: 'epistemic',
    familyLabel: 'In-Universe Operator Handout',
    pitchKey: 'summary',
    pitchLabel: 'Document Format & Summary',
    pitchPlaceholder: 'e.g. Partially redacted Entari Combine quarantine order recovered from Deck 4...',
    stage3Title: 'Document Text & In-Universe Framing',
    stage3Subtitle: 'Compose the transmission transcript, dossier header, and visual wear.',
    stage4Title: 'Decryption CR & Clearance Notes',
    stage4Subtitle: 'Optional cipher/translation CR check and private Architect annotations.',
    dbmCategories: []
  },
  Custom: {
    family: 'epistemic',
    familyLabel: 'Custom Codex & System Entry',
    pitchKey: 'oneLinePitch',
    pitchLabel: 'One-Line Concept / Summary',
    pitchPlaceholder: 'e.g. Sector-wide neural static anomaly triggered during solar flares...',
    stage3Title: 'Custom Classification & Lore Body',
    stage3Subtitle: 'Domain tag, detailed specification, in-universe source, and confidential notes.',
    stage4Title: 'Custom Properties & Mechanical Hooks',
    stage4Subtitle: 'Optional structured JSON properties, CR benchmark, and story flag hooks.',
    dbmCategories: []
  }
};

/**
 * Returns the resolved ElementPlaybookConfig for any element type string.
 */
export function getPlaybookForType(rawType = 'Persona') {
  const canonicalType = normalizeElementType(rawType);
  const found = PLAYBOOK_MAP[canonicalType] || PLAYBOOK_MAP.Custom;
  return {
    ...found,
    elementType: ELEMENT_TYPES.includes(canonicalType) ? canonicalType : 'Custom'
  };
}

/**
 * Returns the canonical field key used for Stage 1's One-Line Pitch input.
 */
export function getPitchFieldKey(rawType = 'Persona') {
  return getPlaybookForType(rawType).pitchKey;
}

/**
 * Searches across all Omnicortex Canon DBM categories on demand.
 * Returns an empty array when the query is blank so no unsearched catalog dump is rendered.
 */
export function searchOmnicortexCanonRecords(
  dbData = {},
  query = '',
  preferredCategories = [],
  limit = 60
) {
  const trimmedQuery = String(query || '').trim();
  if (!trimmedQuery || !dbData || typeof dbData !== 'object') {
    return [];
  }

  const q = trimmedQuery.toLowerCase();
  const preferredSet = new Set(Array.isArray(preferredCategories) ? preferredCategories : []);
  const matches = [];

  for (const [cat, list] of Object.entries(dbData)) {
    if (!Array.isArray(list)) continue;

    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const itemTitle = String(
        item.name || item.title || item.factionName || item.speciesName || ''
      ).trim();
      if (!itemTitle) continue;

      const displaySummary = String(
        item.description || item.concept || item.summary || item.notes || item.mechanic || ''
      ).trim();

      const titleLower = itemTitle.toLowerCase();
      const catLower = cat.toLowerCase();
      const summaryLower = displaySummary.toLowerCase();

      const titleMatched = titleLower.includes(q);
      const catMatched = catLower.includes(q);
      const summaryMatched = summaryLower.includes(q);

      if (!titleMatched && !catMatched && !summaryMatched) continue;

      let rank = 4;
      if (titleLower === q) rank = 0;
      else if (titleLower.startsWith(q)) rank = 1;
      else if (titleMatched) rank = 2;
      else if (catMatched) rank = 3;

      matches.push({
        record: {
          ...item,
          id: item.id || `${cat}_${itemTitle}`,
          displayTitle: itemTitle,
          dbmCategory: cat,
          displaySummary
        },
        rank,
        preferredBoost: preferredSet.has(cat) ? 0 : 1
      });
    }
  }

  matches.sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    if (a.preferredBoost !== b.preferredBoost) return a.preferredBoost - b.preferredBoost;
    return a.record.displayTitle.localeCompare(b.record.displayTitle);
  });

  return matches.slice(0, limit).map((m) => m.record);
}

/**
 * Tabs excluded from Stage 3 because they belong to Stage 2 (Guidance),
 * Stage 4 (Tactical/VTT Mechanics), or Stage 5 (Lorebook & Triggers).
 */
const NON_STAGE3_TABS = new Set([
  'Modular Assembly (MCM)',
  'Relations & Scripting',
  'Mechanics: Vitals',
  'Mechanics: JSON',
  'Mechanics',
  'Tactical & Beats',
  'Tactical & VTT',
  'Tactical & Clocks',
  'Epistemic & Analysis',
  'Cloud DBM Links',
  'Lorebook & Triggers',
  'Dynamic Lorebook',
  'Guidance & Directives',
  'Cortex Specs',
  'Cortex Mechanics',
  'Invocation & Rules',
  'Engineering & VTT',
  'User Data & Mechanics'
]);

/**
 * Returns the structured schema fields appropriate for Stage 3 (Objective Reality & Lore).
 */
export function getCoreSchemaFieldsForStage3(rawType = 'Persona') {
  const canonicalType = normalizeElementType(rawType);
  const schema = ELEMENT_SCHEMAS[canonicalType] || ELEMENT_SCHEMAS.Custom || [];
  return schema.filter((f) => !f.tab || !NON_STAGE3_TABS.has(f.tab));
}

/**
 * Splits a comma/semicolon/newline list into clean string chips.
 */
export function parseChipKeywords(val) {
  if (!val) return [];
  if (Array.isArray(val)) {
    return val.map((v) => String(v || '').trim()).filter(Boolean);
  }
  return String(val)
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Non-destructive merge helper for AI-proposed traits.
 * Empty fields are populated directly; non-empty fields with different values
 * are preserved untouched and returned as `diffs` so the Architect retains 100% authority.
 */
export function mergeNonDestructiveTraits(currentFields = {}, proposedFields = {}, schemaFields = []) {
  const mergedFields = { ...currentFields };
  const appliedKeys = [];
  const diffs = [];

  const schemaMap = new Map(schemaFields.map((f) => [f.key, f]));

  for (const [key, rawProposed] of Object.entries(proposedFields || {})) {
    if (rawProposed === undefined || rawProposed === null) continue;
    const proposedStr = typeof rawProposed === 'object'
      ? JSON.stringify(rawProposed)
      : String(rawProposed).trim();
    if (!proposedStr) continue;

    const fieldDef = schemaMap.get(key) || { key };
    const resolvedExisting = resolveSchemaFieldValue(currentFields, fieldDef);
    const existingVal = resolvedExisting !== '' ? resolvedExisting : currentFields[key];
    const existingStr = existingVal !== undefined && existingVal !== null
      ? String(existingVal).trim()
      : '';

    if (!existingStr) {
      mergedFields[key] = proposedStr;
      appliedKeys.push(key);
    } else if (existingStr !== proposedStr) {
      diffs.push({
        key,
        label: fieldDef.label || key,
        currentValue: existingStr,
        proposedValue: proposedStr
      });
    }
  }

  return { mergedFields, appliedKeys, diffs };
}

/**
 * Maps an active module's `creativeState.gems` string list (and optional active scenario guidance)
 * into the structured `AimeGuidanceSettings` object consumed by `AimeGuidanceDeck`.
 */
export function inheritGuidanceFromModuleGems(
  moduleGems = [],
  scenarioGuidance = null,
  currentGuidance = {}
) {
  const next = { ...(currentGuidance || {}) };

  if (scenarioGuidance && typeof scenarioGuidance === 'object') {
    for (const [k, v] of Object.entries(scenarioGuidance)) {
      if (v !== undefined && v !== null && v !== '') {
        next[k] = v;
      }
    }
  }

  const devicesSet = new Set(
    Array.isArray(next.literaryDevices) ? next.literaryDevices : []
  );

  for (const rawGem of Array.isArray(moduleGems) ? moduleGems : []) {
    const str = String(rawGem || '').trim();
    if (!str) continue;

    // Support both "Genre: Sci-Fi" and bare "Sci-Fi"
    const colonIdx = str.indexOf(':');
    const cleanVal = colonIdx >= 0 ? str.slice(colonIdx + 1).trim() : str;

    if (AIME_CANONICAL_GEMS.Genre.includes(cleanVal)) next.genre = cleanVal;
    else if (AIME_CANONICAL_GEMS.Tone.includes(cleanVal)) next.tone = cleanVal;
    else if (AIME_CANONICAL_GEMS.Pacing.includes(cleanVal)) next.pacing = cleanVal;
    else if (AIME_CANONICAL_GEMS['Point of View'].includes(cleanVal)) next.pov = cleanVal;
    else if (AIME_CANONICAL_GEMS['Literary Devices'].includes(cleanVal)) devicesSet.add(cleanVal);
    else if (AIME_CANONICAL_GEMS.Structure.includes(cleanVal)) next.structure = cleanVal;
    else {
      for (const [extCategory, options] of Object.entries(EXTENDED_GEMS)) {
        if (Array.isArray(options) && options.includes(cleanVal)) {
          next[extCategory] = cleanVal;
        }
      }
    }
  }

  if (devicesSet.size > 0) {
    next.literaryDevices = Array.from(devicesSet);
  }

  return next;
}

/**
 * Evaluates Stage-by-Stage completion status, 0–100% Readiness Score,
 * Resonant Keywords, and Negative Keyword Railguard Conflicts.
 */
export function computeGuidedElementReadiness(draft = {}) {
  const type = normalizeElementType(draft.type || 'Persona');
  const playbook = getPlaybookForType(type);
  const fields = draft.fields || {};
  const guidance = draft.guidance || {};
  const assetHub = Array.isArray(draft.assetHub) ? draft.assetHub : [];
  const title = String(draft.title || '').trim();
  const pitchVal = String(fields[playbook.pitchKey] || fields.summary || fields.oneLinePitch || '').trim();
  const cleanContent = String(draft.content || '').replace(/<[^>]*>?/gm, ' ').trim();

  // Stage 1: Spark & Canon
  let sparkStatus = 'empty';
  if (title && (pitchVal || fields.dbmRef)) sparkStatus = 'complete';
  else if (title || pitchVal) sparkStatus = 'partial';

  // Stage 2: Directorial Lens
  const activeGemCount = [
    guidance.genre || guidance.Genre,
    guidance.tone || guidance.Tone,
    guidance.pacing || guidance.Pacing,
    guidance.pov || guidance.POV || guidance['Point of View'],
    Array.isArray(guidance.literaryDevices) && guidance.literaryDevices.length > 0 ? 'dev' : '',
    guidance.structure || guidance.Structure,
    guidance.Mood,
    guidance.Theme,
    guidance.Conflict,
    guidance['Setting Style'],
    fields.keywords
  ].filter(Boolean).length;
  const lensStatus = activeGemCount >= 2 ? 'complete' : activeGemCount === 1 ? 'partial' : 'optional';

  // Stage 3: Core Traits & Prose
  const stage3Fields = getCoreSchemaFieldsForStage3(type);
  const filledStage3Count = stage3Fields.filter((f) => {
    const v = resolveSchemaFieldValue(fields, f);
    return v !== undefined && v !== null && String(v).trim().length > 0;
  }).length;
  const requiredTraitsTarget = Math.min(3, Math.max(1, stage3Fields.length));
  let traitsStatus = 'empty';
  if (filledStage3Count >= requiredTraitsTarget || (filledStage3Count >= 1 && cleanContent.length >= 80)) {
    traitsStatus = 'complete';
  } else if (filledStage3Count > 0 || cleanContent.length > 0) {
    traitsStatus = 'partial';
  }

  // Stage 4: Tactical / VTT Calibration (Family-specific)
  const hasVal = (v) => v !== undefined && v !== null && String(v).trim().length > 0;
  let tacticalStatus = 'optional';
  if (playbook.family === 'entity' && type === 'Persona') {
    if (
      hasVal(fields.mcmTier) &&
      (hasVal(fields.health) || hasVal(fields.structure) || hasVal(fields.structurePoints) || hasVal(fields.defense) || hasVal(fields.defense_dc))
    ) {
      tacticalStatus = 'complete';
    } else if (hasVal(fields.mcmChassis) || hasVal(fields.mcmRole) || hasVal(fields['char-species'])) {
      tacticalStatus = 'partial';
    }
  } else if (playbook.family === 'entity') {
    if (
      hasVal(fields.disposition) ||
      hasVal(fields.techLevel) ||
      hasVal(fields['tech-level']) ||
      hasVal(fields.tech_level) ||
      hasVal(fields.metaLevel) ||
      hasVal(fields['meta-level']) ||
      hasVal(fields.meta_level) ||
      hasVal(fields.clockGoal)
    ) {
      tacticalStatus = 'complete';
    } else if (hasVal(fields.movement) || hasVal(fields.classification)) {
      tacticalStatus = 'partial';
    }
  } else if (playbook.family === 'relic') {
    if (
      (hasVal(fields.techLevel) || hasVal(fields['tech-level']) || hasVal(fields.tech_level)) &&
      (hasVal(fields.costCr) || hasVal(fields.craft_dc) || hasVal(fields.cost) || hasVal(fields.mechanic))
    ) {
      tacticalStatus = 'complete';
    } else if (
      hasVal(fields.techLevel) ||
      hasVal(fields['tech-level']) ||
      hasVal(fields.tech_level) ||
      hasVal(fields.rarity) ||
      hasVal(fields.propertySubcategory)
    ) {
      tacticalStatus = 'partial';
    }
  } else if (playbook.family === 'location') {
    if (hasVal(fields.sceneBeats) || hasVal(fields.readAloud) || hasVal(fields.pairedMapId) || hasVal(fields.weatherPreset)) tacticalStatus = 'complete';
  } else if (playbook.family === 'epistemic') {
    if (hasVal(fields.analysisCr) || hasVal(fields.analysisSkill) || hasVal(fields.gmNotes)) tacticalStatus = 'complete';
  } else if (playbook.family === 'macro') {
    if (
      hasVal(fields['tech-level']) ||
      hasVal(fields.techLevel) ||
      hasVal(fields.tech_level) ||
      hasVal(fields['meta-level']) ||
      hasVal(fields.metaLevel) ||
      hasVal(fields.meta_level) ||
      hasVal(fields.design_dc) ||
      hasVal(fields.meta_skill) ||
      hasVal(fields.cast_time) ||
      hasVal(fields.storyFlagKey)
    ) {
      tacticalStatus = 'complete';
    }
  }

  // Stage 5: Web, Lorebook & Art
  const hasTriggers = Boolean(String(fields.primaryTriggers || '').trim());
  const hasLinks = assetHub.length > 0;
  const hasArt = Boolean(String(draft.imageUrl || '').trim());
  let webStatus = 'optional';
  if ((hasTriggers && hasLinks) || (hasTriggers && hasArt) || (hasLinks && hasArt)) {
    webStatus = 'complete';
  } else if (hasTriggers || hasLinks || hasArt) {
    webStatus = 'partial';
  }

  // Weighted Readiness Score (0–100)
  let score = 0;
  if (sparkStatus === 'complete') score += 30;
  else if (sparkStatus === 'partial') score += 15;

  if (lensStatus === 'complete') score += 15;
  else if (lensStatus === 'partial') score += 8;

  if (traitsStatus === 'complete') score += 30;
  else if (traitsStatus === 'partial') score += 15;

  if (tacticalStatus === 'complete') score += 15;
  else if (tacticalStatus === 'partial') score += 8;

  if (webStatus === 'complete') score += 10;
  else if (webStatus === 'partial') score += 5;

  // Resonance & Railguard Scanning
  const rawCorpus = [
    title,
    cleanContent,
    ...Object.entries(fields)
      .filter(([k]) => k !== 'keywords' && k !== 'negative_keywords')
      .map(([, v]) => (typeof v === 'string' ? v : ''))
  ].join(' ');

  const positiveKw = parseChipKeywords(fields.keywords);
  const negativeKw = parseChipKeywords(fields.negative_keywords);
  const matchesTermBoundary = (term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const startB = /^\w/.test(term) ? '\\b' : '(?:^|[^A-Za-z0-9_])';
    const endB = /\w$/.test(term) ? '\\b' : '(?=$|[^A-Za-z0-9_])';
    return new RegExp(`${startB}${escaped}${endB}`, 'i').test(rawCorpus);
  };

  const resonantKeywords = positiveKw.filter((kw) => kw.length > 2 && matchesTermBoundary(kw));
  const railguardConflicts = negativeKw.filter((nk) => nk.length > 2 && matchesTermBoundary(nk));

  const completedPillars = [];
  const suggestions = [];

  if (sparkStatus === 'complete') completedPillars.push('Identity & Pitch');
  else suggestions.push(`Add a title and ${playbook.pitchLabel.toLowerCase()} in Stage 1.`);

  if (lensStatus === 'complete') completedPillars.push('Directorial Lens');
  else suggestions.push('Select Genre & Tone Gems (or inherit Module Gems) in Stage 2.');

  if (traitsStatus === 'complete') completedPillars.push('Core Traits');
  else suggestions.push('Populate at least 3 core reality traits or lore prose in Stage 3.');

  if (tacticalStatus === 'complete') completedPillars.push('BASTION / VTT');
  else suggestions.push(`Calibrate ${playbook.stage4Title} in Stage 4.`);

  if (webStatus === 'complete') completedPillars.push('Lorebook & Web');
  else suggestions.push('Generate Lorebook triggers or link resonant assets in Stage 5.');

  return {
    score: Math.min(100, score),
    stages: {
      spark: sparkStatus,
      lens: lensStatus,
      traits: traitsStatus,
      tactical: tacticalStatus,
      web: webStatus
    },
    completedPillars,
    suggestions,
    resonantKeywords,
    railguardConflicts
  };
}
