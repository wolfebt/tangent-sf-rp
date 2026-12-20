/**
 * Canonical Supporting & Developer Reference Catalogs for Tangent SF RP
 * Auto-generated from src/data/omnicortex/<category>/*.md by scripts/syncOmnicortexSupportingCatalogs.mjs
 */

import { COMMODITIES_CATALOG } from '../constants/worldbuilding.js';
import { DEFAULT_CONDITIONS } from './conditionsData.js';
import { DEFAULT_DAMAGE_TYPES } from './damageTypesData.js';
import { DEFAULT_DISCIPLINES } from './disciplinesData.js';
import { DEFAULT_MANEUVERS } from './maneuversData.js';
import { DEFAULT_RULES } from './rulesData.js';
import { DEFAULT_MASTER_SOCIETIES } from './societiesMasterData.js';

export const DEFAULT_AUGMENTATION_TYPES = [
  {
    "id": "aug_type-negligible",
    "name": "Negligible (Fashionware & Utilities)",
    "tl": 3,
    "bp": 0,
    "nodes": 0,
    "description": "Baseline low-invasive options, cosmetic fashionware, personal convenience implants, and standard unenhanced prosthetics requiring 0 CP, 0 Nodes, and no augmentation feature.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Negligible (Fashionware & Utilities)\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nBaseline low-invasive options, cosmetic fashionware, personal convenience implants, and standard unenhanced prosthetics requiring 0 CP, 0 Nodes, and no augmentation feature.",
    "cp": 0
  },
  {
    "id": "aug_type-sensory",
    "name": "Sensory Modifications",
    "tl": 3,
    "bp": 2,
    "nodes": 2,
    "description": "Nightvision, radar/sonar, teleoptics, acoustic enhancers, bug detectors, and multispectral vision suites.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Sensory Modifications\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nNightvision, radar/sonar, teleoptics, acoustic enhancers, bug detectors, and multispectral vision suites."
  },
  {
    "id": "aug_type-neural",
    "name": "Brain & Neural Mods",
    "tl": 3,
    "bp": 2,
    "nodes": 2,
    "description": "Neural processors, ghost jacks, skill circuitry, reflex co-processors, memory buffers, and cyber-occult links.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Brain & Neural Mods\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nNeural processors, ghost jacks, skill circuitry, reflex co-processors, memory buffers, and cyber-occult links."
  },
  {
    "id": "aug_type-bioware",
    "name": "TL4 Enhanced (Bioware)",
    "tl": 4,
    "bp": 2,
    "nodes": 5,
    "description": "Seamless biological and cellular enhancement. Immune to Massive Damage disablement; naturally regenerates 1 SP/hour.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# TL4 Enhanced (Bioware)\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nSeamless biological and cellular enhancement. Immune to Massive Damage disablement; naturally regenerates 1 SP/hour."
  },
  {
    "id": "aug_type-nanotech",
    "name": "TL5 Advanced (Nanotech)",
    "tl": 5,
    "bp": 1,
    "nodes": 3,
    "description": "Half BP cost (min 1). Morphic, weightless reality-warping nanotechnology and sub-atomic cell manipulation.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# TL5 Advanced (Nanotech)\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nHalf BP cost (min 1). Morphic, weightless reality-warping nanotechnology and sub-atomic cell manipulation."
  },
  {
    "id": "aug_type-fbc",
    "name": "Full Body Conversion (FBC)",
    "tl": 3,
    "bp": 10,
    "nodes": 200,
    "description": "Total synthetic chassis conversion replacing 100% of organic biology (200 Nodes, 260 Structure Points).",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Full Body Conversion (FBC)\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nTotal synthetic chassis conversion replacing 100% of organic biology (200 Nodes, 260 Structure Points)."
  },
  {
    "id": "aug_type-wearable",
    "name": "Pseudo-Cybernetics (Wearable)",
    "tl": 3,
    "bp": 0,
    "nodes": 10,
    "description": "External modular harnesses, gauntlets, and exo-rigs hosting internal node modifications without biological strain.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Pseudo-Cybernetics (Wearable)\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nExternal modular harnesses, gauntlets, and exo-rigs hosting internal node modifications without biological strain."
  },
  {
    "id": "aug_type-metaphysical",
    "name": "Metaphysical Augmentation",
    "tl": 4,
    "bp": 2,
    "nodes": 10,
    "description": "Imbued occult tattoos, psi-crystal nodes, resonance conduits, and cyber-metaphysical channeling sockets.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Metaphysical Augmentation\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nImbued occult tattoos, psi-crystal nodes, resonance conduits, and cyber-metaphysical channeling sockets."
  },
  {
    "id": "aug_type-dermal",
    "name": "Dermal Plating & Subdermal Armor",
    "tl": 3,
    "bp": 2,
    "nodes": 4,
    "description": "Subdermal ballistic weaves, kinetic mesh, composite skull plates, and subcutaneous energy absorption grids.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Dermal Plating & Subdermal Armor\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nSubdermal ballistic weaves, kinetic mesh, composite skull plates, and subcutaneous energy absorption grids."
  },
  {
    "id": "aug_type-musculoskeletal",
    "name": "Musculoskeletal & Cyber-Limbs",
    "tl": 3,
    "bp": 3,
    "nodes": 6,
    "description": "Myomer muscle replacements, reinforced titanium skeleton, hydraulic jump servos, and strength-enhancing servos.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Musculoskeletal & Cyber-Limbs\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nMyomer muscle replacements, reinforced titanium skeleton, hydraulic jump servos, and strength-enhancing servos."
  },
  {
    "id": "aug_type-internal-organs",
    "name": "Internal Organ Replacements",
    "tl": 3,
    "bp": 2,
    "nodes": 3,
    "description": "Synthetic secondary heart, toxic filtration liver, metabolic regulators, and cybernetic lungs.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Internal Organ Replacements\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nSynthetic secondary heart, toxic filtration liver, metabolic regulators, and cybernetic lungs."
  },
  {
    "id": "aug_type-weapon-mounts",
    "name": "Concealed Weapon Mounts",
    "tl": 3,
    "bp": 1,
    "nodes": 2,
    "description": "Internal chassis compartments, pop-up forearm blades, palm pulse emitters, and sub-dermal dart launchers.",
    "category": "augmentation_type",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Concealed Weapon Mounts\n\n**Category**: AUGMENTATION TYPE\n\n## Description\nInternal chassis compartments, pop-up forearm blades, palm pulse emitters, and sub-dermal dart launchers."
  }
];

export const DEFAULT_BODY_LOCATIONS = [
  {
    "id": "loc-head",
    "name": "Head / Cranium",
    "maxNodes": 10,
    "maxSockets": 1,
    "baseSP": 20,
    "isHardened": true,
    "description": "Neural processors, sensory optics, hearing suites, cranial armor, and comm-mesh nodes.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Head / Cranium\n\n**Category**: BODY LOCATION\n\n## Description\nNeural processors, sensory optics, hearing suites, cranial armor, and comm-mesh nodes."
  },
  {
    "id": "loc-torso",
    "name": "Torso / Core",
    "maxNodes": 50,
    "maxSockets": 5,
    "baseSP": 100,
    "isHardened": true,
    "description": "Core chassis, cardiopulmonary systems, dermal plating, internal power generators, and metabolic regulators.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Torso / Core\n\n**Category**: BODY LOCATION\n\n## Description\nCore chassis, cardiopulmonary systems, dermal plating, internal power generators, and metabolic regulators."
  },
  {
    "id": "loc-left-arm",
    "name": "Left Arm",
    "maxNodes": 30,
    "maxSockets": 3,
    "baseSP": 30,
    "isHardened": false,
    "description": "Hand, forearm, shoulder servo, concealed tools, weapon hardpoints, and smart-link interfaces.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Left Arm\n\n**Category**: BODY LOCATION\n\n## Description\nHand, forearm, shoulder servo, concealed tools, weapon hardpoints, and smart-link interfaces."
  },
  {
    "id": "loc-right-arm",
    "name": "Right Arm",
    "maxNodes": 30,
    "maxSockets": 3,
    "baseSP": 30,
    "isHardened": false,
    "description": "Hand, forearm, shoulder servo, weapon mounts, recoil compensators, and manipulator tools.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Right Arm\n\n**Category**: BODY LOCATION\n\n## Description\nHand, forearm, shoulder servo, weapon mounts, recoil compensators, and manipulator tools."
  },
  {
    "id": "loc-left-leg",
    "name": "Left Leg",
    "maxNodes": 40,
    "maxSockets": 4,
    "baseSP": 40,
    "isHardened": false,
    "description": "Foot, ankle, shin, thigh, hydraulic jump boosters, kinetic dampeners, and speed servomotors.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Left Leg\n\n**Category**: BODY LOCATION\n\n## Description\nFoot, ankle, shin, thigh, hydraulic jump boosters, kinetic dampeners, and speed servomotors."
  },
  {
    "id": "loc-right-leg",
    "name": "Right Leg",
    "maxNodes": 40,
    "maxSockets": 4,
    "baseSP": 40,
    "isHardened": false,
    "description": "Foot, ankle, shin, thigh, hydraulic jump boosters, kinetic dampeners, and speed servomotors.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Right Leg\n\n**Category**: BODY LOCATION\n\n## Description\nFoot, ankle, shin, thigh, hydraulic jump boosters, kinetic dampeners, and speed servomotors."
  },
  {
    "id": "loc-systemic",
    "name": "Full Body / Systemic",
    "maxNodes": 200,
    "maxSockets": 20,
    "baseSP": 260,
    "isHardened": false,
    "description": "System-wide vascular networks, full-body nano-colonies, and total synthetic chassis replacements.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Full Body / Systemic\n\n**Category**: BODY LOCATION\n\n## Description\nSystem-wide vascular networks, full-body nano-colonies, and total synthetic chassis replacements."
  },
  {
    "id": "loc-tail",
    "name": "Tail / Auxiliary Appendage",
    "maxNodes": 20,
    "maxSockets": 2,
    "baseSP": 20,
    "isHardened": false,
    "description": "Prehensile tail, stinger mechanism, balancing gyro, or third manipulator arm.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Tail / Auxiliary Appendage\n\n**Category**: BODY LOCATION\n\n## Description\nPrehensile tail, stinger mechanism, balancing gyro, or third manipulator arm."
  },
  {
    "id": "loc-wings",
    "name": "Wings / Flight Assembly",
    "maxNodes": 30,
    "maxSockets": 3,
    "baseSP": 30,
    "isHardened": false,
    "description": "Retractable glider wings, micro-thrusters, anti-grav levitation vanes, and atmospheric repulsors.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Wings / Flight Assembly\n\n**Category**: BODY LOCATION\n\n## Description\nRetractable glider wings, micro-thrusters, anti-grav levitation vanes, and atmospheric repulsors."
  },
  {
    "id": "loc-subdermal",
    "name": "Subdermal Sheath / Vascular",
    "maxNodes": 50,
    "maxSockets": 5,
    "baseSP": 50,
    "isHardened": false,
    "description": "Subcutaneous protective sheath, subdermal armor weave, vascular nanites, and pigment shift layers.",
    "category": "body_location",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Subdermal Sheath / Vascular\n\n**Category**: BODY LOCATION\n\n## Description\nSubcutaneous protective sheath, subdermal armor weave, vascular nanites, and pigment shift layers."
  }
];

export const DEFAULT_AREA_PATTERNS = [
  {
    "id": "area-single-target",
    "name": "Single Target (+0 DC)",
    "dcMod": 0,
    "description": "Affects exactly one targeted creature or individual object with pinpoint precision.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Single Target (+0 DC)\n\n**Category**: AREA\n\n## Description\nAffects exactly one targeted creature or individual object with pinpoint precision."
  },
  {
    "id": "area-line-ray",
    "name": "Line / Ray (5ft wide) (+0 DC)",
    "dcMod": 0,
    "description": "Projects a narrow 5-foot-wide linear beam or projectile path along the line of fire.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Line / Ray (5ft wide) (+0 DC)\n\n**Category**: AREA\n\n## Description\nProjects a narrow 5-foot-wide linear beam or projectile path along the line of fire."
  },
  {
    "id": "area-small-burst",
    "name": "Small Burst (10ft Radius) (+2 DC)",
    "dcMod": 2,
    "description": "Expands into a 10-foot radius sphere covering a standard room, doorway, or vehicle interior.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Small Burst (10ft Radius) (+2 DC)\n\n**Category**: AREA\n\n## Description\nExpands into a 10-foot radius sphere covering a standard room, doorway, or vehicle interior."
  },
  {
    "id": "area-medium-burst",
    "name": "Medium Burst (20ft Radius) (+5 DC)",
    "dcMod": 5,
    "description": "Detonates in a 20-foot radius sphere covering an entire hall, street intersection, or squad formation.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medium Burst (20ft Radius) (+5 DC)\n\n**Category**: AREA\n\n## Description\nDetonates in a 20-foot radius sphere covering an entire hall, street intersection, or squad formation."
  },
  {
    "id": "area-cone",
    "name": "Cone / Emanation (+5 DC)",
    "dcMod": 5,
    "description": "Spreads outward from the caster hands or muzzle in a widening cone equal to range length.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Cone / Emanation (+5 DC)\n\n**Category**: AREA\n\n## Description\nSpreads outward from the caster hands or muzzle in a widening cone equal to range length."
  },
  {
    "id": "area-large-burst",
    "name": "Large Burst (50ft+ Radius) (+10 DC)",
    "dcMod": 10,
    "description": "Massive battlefield detonation blanketing an entire district or facility wing.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Large Burst (50ft+ Radius) (+10 DC)\n\n**Category**: AREA\n\n## Description\nMassive battlefield detonation blanketing an entire district or facility wing."
  },
  {
    "id": "area-wall",
    "name": "Wall / Barrier (+5 DC)",
    "dcMod": 5,
    "description": "Manifests a continuous physical or energy barrier up to 10ft high by 30ft long.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Wall / Barrier (+5 DC)\n\n**Category**: AREA\n\n## Description\nManifests a continuous physical or energy barrier up to 10ft high by 30ft long."
  },
  {
    "id": "area-cylinder",
    "name": "Cylinder / Pillar (+5 DC)",
    "dcMod": 5,
    "description": "Calls down a 10ft radius, 40ft high vertical pillar of energy or gravitational force.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Cylinder / Pillar (+5 DC)\n\n**Category**: AREA\n\n## Description\nCalls down a 10ft radius, 40ft high vertical pillar of energy or gravitational force."
  },
  {
    "id": "area-selective",
    "name": "Selective Shaping (+5 DC)",
    "dcMod": 5,
    "description": "Allows the user to sculpt the area of effect, carving out safe zones for allies.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Selective Shaping (+5 DC)\n\n**Category**: AREA\n\n## Description\nAllows the user to sculpt the area of effect, carving out safe zones for allies."
  },
  {
    "id": "area-aura",
    "name": "Aura / Pulse (+3 DC)",
    "dcMod": 3,
    "description": "Radiates in a continuous 10-foot emanation surrounding the user as they move.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Aura / Pulse (+3 DC)\n\n**Category**: AREA\n\n## Description\nRadiates in a continuous 10-foot emanation surrounding the user as they move."
  },
  {
    "id": "area-chain",
    "name": "Chain / Arcing (+4 DC)",
    "dcMod": 4,
    "description": "Arcs from the primary target to up to 3 secondary targets within 15 feet.",
    "category": "area",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Chain / Arcing (+4 DC)\n\n**Category**: AREA\n\n## Description\nArcs from the primary target to up to 3 secondary targets within 15 feet."
  }
];

export const DEFAULT_EFFECT_TYPES = [
  {
    "id": "effect-kinetic-bludgeon",
    "name": "Kinetic (Bludgeoning)",
    "type": "Physical",
    "description": "Crushing impact trauma. Subject to standard physical Armor Damage Resistance (DR).",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Kinetic (Bludgeoning)\n\n**Category**: EFFECT\n\n## Description\nCrushing impact trauma. Subject to standard physical Armor Damage Resistance (DR)."
  },
  {
    "id": "effect-kinetic-pierce",
    "name": "Kinetic (Piercing)",
    "type": "Physical",
    "description": "High-velocity puncturing force optimized for armor penetration.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Kinetic (Piercing)\n\n**Category**: EFFECT\n\n## Description\nHigh-velocity puncturing force optimized for armor penetration."
  },
  {
    "id": "effect-kinetic-slash",
    "name": "Kinetic (Slashing)",
    "type": "Physical",
    "description": "Severing and lacerating physical edge damage capable of inflicting deep bleeding wounds.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Kinetic (Slashing)\n\n**Category**: EFFECT\n\n## Description\nSevering and lacerating physical edge damage capable of inflicting deep bleeding wounds."
  },
  {
    "id": "effect-force",
    "name": "Force / Aether",
    "type": "Metaphysical",
    "description": "Pure condensed kinetic pressure that bypasses 50% of target physical Armor DR.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Force / Aether\n\n**Category**: EFFECT\n\n## Description\nPure condensed kinetic pressure that bypasses 50% of target physical Armor DR."
  },
  {
    "id": "effect-pyro",
    "name": "Thermal (Pyro / Fire)",
    "type": "Energy",
    "description": "Superheated plasma and combustion. Triggers secondary burning status effects.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Thermal (Pyro / Fire)\n\n**Category**: EFFECT\n\n## Description\nSuperheated plasma and combustion. Triggers secondary burning status effects."
  },
  {
    "id": "effect-cryo",
    "name": "Thermal (Cryo / Cold)",
    "type": "Energy",
    "description": "Sub-zero thermal drain. Triggers frostbite, slow, and brittle structure effects.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Thermal (Cryo / Cold)\n\n**Category**: EFFECT\n\n## Description\nSub-zero thermal drain. Triggers frostbite, slow, and brittle structure effects."
  },
  {
    "id": "effect-voltic",
    "name": "Voltic (Electrical / EMP)",
    "type": "Energy",
    "description": "High-voltage ionization. Deals extra damage to synthetic chassis and disrupts electronics.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Voltic (Electrical / EMP)\n\n**Category**: EFFECT\n\n## Description\nHigh-voltage ionization. Deals extra damage to synthetic chassis and disrupts electronics."
  },
  {
    "id": "effect-sonic",
    "name": "Sonic / Resonant",
    "type": "Energy",
    "description": "Harmonic vibrational trauma that bypasses rigid armor plates to shatter internal organs.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Sonic / Resonant\n\n**Category**: EFFECT\n\n## Description\nHarmonic vibrational trauma that bypasses rigid armor plates to shatter internal organs."
  },
  {
    "id": "effect-corrosive",
    "name": "Corrosive (Acid / Chemical)",
    "type": "Chemical",
    "description": "Degrades armor Structure Points and inflicts lingering damage over time.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Corrosive (Acid / Chemical)\n\n**Category**: EFFECT\n\n## Description\nDegrades armor Structure Points and inflicts lingering damage over time."
  },
  {
    "id": "effect-radiant",
    "name": "Radiant (Light / Solar)",
    "type": "Energy",
    "description": "Coherent photons and holy solar energy capable of blinding targets and purging corruptions.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Radiant (Light / Solar)\n\n**Category**: EFFECT\n\n## Description\nCoherent photons and holy solar energy capable of blinding targets and purging corruptions."
  },
  {
    "id": "effect-void",
    "name": "Void (Graviton / Entropy)",
    "type": "Metaphysical",
    "description": "Dark energy and spatial compression that pulls targets and crushes matter.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Void (Graviton / Entropy)\n\n**Category**: EFFECT\n\n## Description\nDark energy and spatial compression that pulls targets and crushes matter."
  },
  {
    "id": "effect-psychic",
    "name": "Psychic / Psionic",
    "type": "Metaphysical",
    "description": "Direct mental shockwave attacking neural pathways, bypassing all physical armor.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Psychic / Psionic\n\n**Category**: EFFECT\n\n## Description\nDirect mental shockwave attacking neural pathways, bypassing all physical armor."
  },
  {
    "id": "effect-disintegration",
    "name": "Disintegration",
    "type": "Exotic",
    "description": "Breaks atomic bonds directly, dissolving matter into ash upon reaching 0 SP.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Disintegration\n\n**Category**: EFFECT\n\n## Description\nBreaks atomic bonds directly, dissolving matter into ash upon reaching 0 SP."
  },
  {
    "id": "effect-temporal",
    "name": "Temporal / Chrono",
    "type": "Metaphysical",
    "description": "Alters local time-flow, inflicting stasis, slowing reactions, or rapid cellular aging.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Temporal / Chrono\n\n**Category**: EFFECT\n\n## Description\nAlters local time-flow, inflicting stasis, slowing reactions, or rapid cellular aging."
  },
  {
    "id": "effect-spatial",
    "name": "Spatial / Warp",
    "type": "Metaphysical",
    "description": "Rips local dimensional geometry to teleport, displace, or shear physical objects.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Spatial / Warp\n\n**Category**: EFFECT\n\n## Description\nRips local dimensional geometry to teleport, displace, or shear physical objects."
  },
  {
    "id": "effect-biological",
    "name": "Biological (Toxin / Disease)",
    "type": "Biological",
    "description": "Neurotoxins, hemotoxins, and cellular mutagens requiring Fortitude saves.",
    "category": "effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Biological (Toxin / Disease)\n\n**Category**: EFFECT\n\n## Description\nNeurotoxins, hemotoxins, and cellular mutagens requiring Fortitude saves."
  }
];

export const DEFAULT_RANGES = [
  {
    "id": "range-self-touch",
    "name": "Self / Touch (-2 DC)",
    "dcMod": -2,
    "distance": "Touch / 0 ft",
    "description": "Requires physical direct contact with the target or applies internally to the user.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Self / Touch (-2 DC)\n\n**Category**: RANGE\n\n## Description\nRequires physical direct contact with the target or applies internally to the user."
  },
  {
    "id": "range-close",
    "name": "Close (25ft) (+0 DC)",
    "dcMod": 0,
    "distance": "25 ft + 5ft/2 Ranks",
    "description": "Short tactical distance; ideal for standard room clearing and close combat.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Close (25ft) (+0 DC)\n\n**Category**: RANGE\n\n## Description\nShort tactical distance; ideal for standard room clearing and close combat."
  },
  {
    "id": "range-medium",
    "name": "Medium (100ft) (+2 DC)",
    "dcMod": 2,
    "distance": "100 ft + 10ft/Rank",
    "description": "Standard mid-range engagement distance across streets and open fields.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medium (100ft) (+2 DC)\n\n**Category**: RANGE\n\n## Description\nStandard mid-range engagement distance across streets and open fields."
  },
  {
    "id": "range-long",
    "name": "Long (400ft) (+5 DC)",
    "dcMod": 5,
    "distance": "400 ft + 40ft/Rank",
    "description": "Long-range engagement distance across large battlefields and perimeter zones.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Long (400ft) (+5 DC)\n\n**Category**: RANGE\n\n## Description\nLong-range engagement distance across large battlefields and perimeter zones."
  },
  {
    "id": "range-extreme",
    "name": "Extreme / Sniper (1,000ft+) (+8 DC)",
    "dcMod": 8,
    "distance": "1,000+ ft",
    "description": "Extreme long-range fire requiring dedicated optics or stabilized targeting mounts.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Extreme / Sniper (1,000ft+) (+8 DC)\n\n**Category**: RANGE\n\n## Description\nExtreme long-range fire requiring dedicated optics or stabilized targeting mounts."
  },
  {
    "id": "range-line-of-sight",
    "name": "Line of Sight (+10 DC)",
    "dcMod": 10,
    "distance": "Visual Horizon",
    "description": "Any visible target within uninterrupted visual line of sight.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Line of Sight (+10 DC)\n\n**Category**: RANGE\n\n## Description\nAny visible target within uninterrupted visual line of sight."
  },
  {
    "id": "range-planetary",
    "name": "Planetary / Global (+15 DC)",
    "dcMod": 15,
    "distance": "Planetary Surface",
    "description": "Reaches anywhere across the curvature of the planetary body via orbital relays.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Planetary / Global (+15 DC)\n\n**Category**: RANGE\n\n## Description\nReaches anywhere across the curvature of the planetary body via orbital relays."
  },
  {
    "id": "range-interplanetary",
    "name": "Interplanetary / System (+20 DC)",
    "dcMod": 20,
    "distance": "Star System",
    "description": "Transmits across astronomical units within a local star system.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Interplanetary / System (+20 DC)\n\n**Category**: RANGE\n\n## Description\nTransmits across astronomical units within a local star system."
  },
  {
    "id": "range-planar",
    "name": "Planar / Dimensional (+25 DC)",
    "dcMod": 25,
    "distance": "Multiverse / Aether",
    "description": "Crosses dimensional rifts and connects between parallel reality planes.",
    "category": "range",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Planar / Dimensional (+25 DC)\n\n**Category**: RANGE\n\n## Description\nCrosses dimensional rifts and connects between parallel reality planes."
  }
];

export const DEFAULT_TARGET_SPECIFICATIONS = [
  {
    "id": "target-self",
    "name": "Self Only",
    "description": "The power or module functions exclusively on the user chassis.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Self Only\n\n**Category**: TARGET\n\n## Description\nThe power or module functions exclusively on the user chassis."
  },
  {
    "id": "target-single-creature",
    "name": "Single Creature",
    "description": "Targets any single biological or synthetic entity within range.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Single Creature\n\n**Category**: TARGET\n\n## Description\nTargets any single biological or synthetic entity within range."
  },
  {
    "id": "target-willing",
    "name": "Willing Creature",
    "description": "Requires the target voluntary consent; fails automatically against resistant minds.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Willing Creature\n\n**Category**: TARGET\n\n## Description\nRequires the target voluntary consent; fails automatically against resistant minds."
  },
  {
    "id": "target-hostile",
    "name": "Unwilling / Hostile Creature",
    "description": "Direct offensive targeting requiring defense check vs Attune/Skill DC.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Unwilling / Hostile Creature\n\n**Category**: TARGET\n\n## Description\nDirect offensive targeting requiring defense check vs Attune/Skill DC."
  },
  {
    "id": "target-point-in-space",
    "name": "Point in Space",
    "description": "A designated coordinate in three-dimensional space for area origins or portals.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Point in Space\n\n**Category**: TARGET\n\n## Description\nA designated coordinate in three-dimensional space for area origins or portals."
  },
  {
    "id": "target-object",
    "name": "Object / Construct",
    "description": "Targets inanimate hardware, structural modules, weapons, or vehicles.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Object / Construct\n\n**Category**: TARGET\n\n## Description\nTargets inanimate hardware, structural modules, weapons, or vehicles."
  },
  {
    "id": "target-area-surface",
    "name": "Area / Surface",
    "description": "Covers a physical wall, floor, bulkhead, or planetary terrain zone.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Area / Surface\n\n**Category**: TARGET\n\n## Description\nCovers a physical wall, floor, bulkhead, or planetary terrain zone."
  },
  {
    "id": "target-mind",
    "name": "Mind / Consciousness",
    "description": "Targets neural architecture, ego matrices, or organic brains directly.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Mind / Consciousness\n\n**Category**: TARGET\n\n## Description\nTargets neural architecture, ego matrices, or organic brains directly."
  },
  {
    "id": "target-spirit",
    "name": "Spirit / Soul",
    "description": "Targets the metaphysical lodestar, aura, or essence signature of a creature.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Spirit / Soul\n\n**Category**: TARGET\n\n## Description\nTargets the metaphysical lodestar, aura, or essence signature of a creature."
  },
  {
    "id": "target-electronic",
    "name": "Electronic Device / AI Core",
    "description": "Targets computer systems, comms relays, cyberdecks, or synthetic logic circuits.",
    "category": "target",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Electronic Device / AI Core\n\n**Category**: TARGET\n\n## Description\nTargets computer systems, comms relays, cyberdecks, or synthetic logic circuits."
  }
];

export const DEFAULT_CRITICAL_EFFECTS = [
  {
    "id": "crit-stunned",
    "name": "Stunned (1 Round)",
    "description": "Target loses their next turn of actions and suffers -4 to all defenses.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Stunned (1 Round)\n\n**Category**: CRITICAL EFFECT\n\n## Description\nTarget loses their next turn of actions and suffers -4 to all defenses."
  },
  {
    "id": "crit-bleed",
    "name": "Bleed (1d6 / round)",
    "description": "Inflicts persistent bleeding damage at the start of each turn until treated with Medical CR 15.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Bleed (1d6 / round)\n\n**Category**: CRITICAL EFFECT\n\n## Description\nInflicts persistent bleeding damage at the start of each turn until treated with Medical CR 15."
  },
  {
    "id": "crit-disarmed",
    "name": "Disarmed",
    "description": "Target held weapon or item is knocked 15 feet away into an adjacent hex.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Disarmed\n\n**Category**: CRITICAL EFFECT\n\n## Description\nTarget held weapon or item is knocked 15 feet away into an adjacent hex."
  },
  {
    "id": "crit-knockdown",
    "name": "Knocked Prone",
    "description": "Target is slammed into the ground, must spend movement to stand up.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Knocked Prone\n\n**Category**: CRITICAL EFFECT\n\n## Description\nTarget is slammed into the ground, must spend movement to stand up."
  },
  {
    "id": "crit-armor-sunder",
    "name": "Armor Sundered (-2 DR)",
    "description": "Permanently reduces the target equipped armor DR by 2 points until repaired.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Armor Sundered (-2 DR)\n\n**Category**: CRITICAL EFFECT\n\n## Description\nPermanently reduces the target equipped armor DR by 2 points until repaired."
  },
  {
    "id": "crit-severe-fracture",
    "name": "Severe Fracture (-2 Checks)",
    "description": "Broken bone or shattered joint; target suffers -2 to all physical attribute checks.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Severe Fracture (-2 Checks)\n\n**Category**: CRITICAL EFFECT\n\n## Description\nBroken bone or shattered joint; target suffers -2 to all physical attribute checks."
  },
  {
    "id": "crit-blinding",
    "name": "Blinding Flash",
    "description": "Target is completely blinded for 1d4 rounds, suffering 50% miss chance on all attacks.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Blinding Flash\n\n**Category**: CRITICAL EFFECT\n\n## Description\nTarget is completely blinded for 1d4 rounds, suffering 50% miss chance on all attacks."
  },
  {
    "id": "crit-amputation",
    "name": "Amputation / Dismemberment",
    "description": "A targeted limb is severed or mangled beyond function (requires cybernetic replacement).",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Amputation / Dismemberment\n\n**Category**: CRITICAL EFFECT\n\n## Description\nA targeted limb is severed or mangled beyond function (requires cybernetic replacement)."
  },
  {
    "id": "crit-weapon-destroyed",
    "name": "Weapon Destroyed",
    "description": "The opponent parrying weapon or tool suffers immediate structural catastrophic failure.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weapon Destroyed\n\n**Category**: CRITICAL EFFECT\n\n## Description\nThe opponent parrying weapon or tool suffers immediate structural catastrophic failure."
  },
  {
    "id": "crit-internal-hemorrhage",
    "name": "Internal Hemorrhage",
    "description": "Internal organ damage; target suffers -2 Stamina and 1d8 ongoing damage.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Internal Hemorrhage\n\n**Category**: CRITICAL EFFECT\n\n## Description\nInternal organ damage; target suffers -2 Stamina and 1d8 ongoing damage."
  },
  {
    "id": "crit-system-shutdown",
    "name": "System Shutdown / EMP Lock",
    "description": "Synthetic chassis or cybernetics freeze for 1 round, immobilizing the target.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# System Shutdown / EMP Lock\n\n**Category**: CRITICAL EFFECT\n\n## Description\nSynthetic chassis or cybernetics freeze for 1 round, immobilizing the target."
  },
  {
    "id": "crit-vulnerable",
    "name": "Vulnerable (+4 Incoming Attacks)",
    "description": "Target defenses are completely compromised; next attack against them gains +4 to hit.",
    "category": "critical_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Vulnerable (+4 Incoming Attacks)\n\n**Category**: CRITICAL EFFECT\n\n## Description\nTarget defenses are completely compromised; next attack against them gains +4 to hit."
  }
];

export const DEFAULT_CRITICAL_SUCCESS_EFFECTS = [
  {
    "id": "crit_succ-double-damage",
    "name": "Double Base Damage",
    "description": "All base weapon damage dice are doubled before applying bonuses.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Double Base Damage\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nAll base weapon damage dice are doubled before applying bonuses."
  },
  {
    "id": "crit_succ-max-damage",
    "name": "Maximum Variable Damage",
    "description": "All damage dice roll their maximum possible numeric values automatically.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Maximum Variable Damage\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nAll damage dice roll their maximum possible numeric values automatically."
  },
  {
    "id": "crit_succ-free-action",
    "name": "Free Action Refund",
    "description": "The action cost of this invocation or attack is fully refunded, granting an immediate bonus action.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Free Action Refund\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nThe action cost of this invocation or attack is fully refunded, granting an immediate bonus action."
  },
  {
    "id": "crit_succ-elemental-surge",
    "name": "Lingering Elemental Surge",
    "description": "Ignites a lingering elemental hazard dealing 1d6 damage in the target hex for 3 rounds.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Lingering Elemental Surge\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nIgnites a lingering elemental hazard dealing 1d6 damage in the target hex for 3 rounds."
  },
  {
    "id": "crit_succ-instant-pin",
    "name": "Instant Pin / Grapple",
    "description": "Target is immediately restrained and pinned without requiring a secondary grapple roll.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Instant Pin / Grapple\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nTarget is immediately restrained and pinned without requiring a secondary grapple roll."
  },
  {
    "id": "crit_succ-overwhelming-ap",
    "name": "Overwhelming Penetration (Ignore All DR)",
    "description": "The attack completely punches through all armor, ignoring 100% of the target DR.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Overwhelming Penetration (Ignore All DR)\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nThe attack completely punches through all armor, ignoring 100% of the target DR."
  },
  {
    "id": "crit_succ-extended-duration",
    "name": "Extended Duration (x2)",
    "description": "The duration of the buff or hazard is doubled without additional resource cost.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Extended Duration (x2)\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nThe duration of the buff or hazard is doubled without additional resource cost."
  },
  {
    "id": "crit_succ-resource-refund",
    "name": "Resource / Focus Refund",
    "description": "Refunds all spent Essence, Focus, or ammunition expended during the action.",
    "category": "critical_success_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Resource / Focus Refund\n\n**Category**: CRITICAL SUCCESS EFFECT\n\n## Description\nRefunds all spent Essence, Focus, or ammunition expended during the action."
  }
];

export const DEFAULT_CRITICAL_FAILURE_EFFECTS = [
  {
    "id": "crit_fail-jammed",
    "name": "Weapon Jammed",
    "description": "The firearm mechanism or actuator jams; requires 1 full Action to clear.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weapon Jammed\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nThe firearm mechanism or actuator jams; requires 1 full Action to clear."
  },
  {
    "id": "crit_fail-misfire",
    "name": "Weapon Misfire / Self Damage",
    "description": "The weapon backfires, dealing half base damage directly to the user.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weapon Misfire / Self Damage\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nThe weapon backfires, dealing half base damage directly to the user."
  },
  {
    "id": "crit_fail-overheat",
    "name": "Energy Overheat / Venting",
    "description": "Energy cell or barrel vents superheated gas; weapon cannot fire for 1 round.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy Overheat / Venting\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nEnergy cell or barrel vents superheated gas; weapon cannot fire for 1 round."
  },
  {
    "id": "crit_fail-prone",
    "name": "Loss of Balance / Prone",
    "description": "User trips or overextends, falling prone in their current hex.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Loss of Balance / Prone\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nUser trips or overextends, falling prone in their current hex."
  },
  {
    "id": "crit_fail-fumble",
    "name": "Fumble / Drop Weapon",
    "description": "User loses their grip, dropping the weapon 5 feet away.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Fumble / Drop Weapon\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nUser loses their grip, dropping the weapon 5 feet away."
  },
  {
    "id": "crit_fail-meta-backlash",
    "name": "Meta Backlash (The Burn)",
    "description": "Metaphysical feedback inflicts 1d6 unpreventable damage directly to user Health.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Meta Backlash (The Burn)\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nMetaphysical feedback inflicts 1d6 unpreventable damage directly to user Health."
  },
  {
    "id": "crit_fail-power-depleted",
    "name": "Power Cell Depleted",
    "description": "Battery or capacitor burns out instantly, requiring a fresh reload.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Power Cell Depleted\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nBattery or capacitor burns out instantly, requiring a fresh reload."
  },
  {
    "id": "crit_fail-disoriented",
    "name": "Disoriented (-2 to Next Roll)",
    "description": "Sudden sensory disorientation imposes -2 on the user next turn action.",
    "category": "critical_failure_effect",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Disoriented (-2 to Next Roll)\n\n**Category**: CRITICAL FAILURE EFFECT\n\n## Description\nSudden sensory disorientation imposes -2 on the user next turn action."
  }
];

export const DEFAULT_MATERIALS = [
  {
    "id": "mat-hide-bone",
    "name": "Hide & Bone (TL 0)",
    "tl": 0,
    "drPercent": 25,
    "spMult": 0.25,
    "description": "Primitive natural hides, cured sinew, and carved bone plating. Degrades under sustained impact.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Hide & Bone (TL 0)\n\n**Category**: MATERIAL\n\n## Description\nPrimitive natural hides, cured sinew, and carved bone plating. Degrades under sustained impact.",
    "i_dr": 0.033,
    "i_s": 0.4,
    "density_ratio_rha": 0.13,
    "arch_base_plating_dr": 1,
    "mat_weapon_pen": 0
  },
  {
    "id": "mat-steel",
    "name": "Iron & Steel Plate (TL 1)",
    "tl": 1,
    "drPercent": 50,
    "spMult": 0.5,
    "description": "Forged high-carbon steel plates. Heavy mass imposes minor agility check penalties.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Iron & Steel Plate (TL 1)\n\n**Category**: MATERIAL\n\n## Description\nForged high-carbon steel plates. Heavy mass imposes minor agility check penalties.",
    "i_dr": 0.8,
    "i_s": 1,
    "density_ratio_rha": 1,
    "arch_base_plating_dr": 4,
    "mat_weapon_pen": 0
  },
  {
    "id": "mat-kevlar-ceramic",
    "name": "Aramid Ballistic Weave & Ceramic Alloy (TL 2)",
    "tl": 2,
    "drPercent": 75,
    "spMult": 1,
    "description": "Modern aramid ballistic synthetic weave with strike-face ceramic tiles (LAW-36 / LAW-62 RHA I_DR 0.45, I_S 0.55). Standard kinetic resistance.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Aramid Ballistic Weave & Ceramic Alloy (TL 2)\n\n**Category**: MATERIAL\n\n## Description\nModern aramid ballistic synthetic weave with strike-face ceramic tiles (LAW-36 / LAW-62 RHA I_DR 0.45, I_S 0.55). Standard kinetic resistance.",
    "i_dr": 0.45,
    "i_s": 0.55,
    "density_ratio_rha": 0.18,
    "arch_base_plating_dr": 2,
    "mat_weapon_pen": 0
  },
  {
    "id": "mat-plasteel",
    "name": "Plasteel & Impact Gel (TL 3)",
    "tl": 3,
    "drPercent": 100,
    "spMult": 1.5,
    "description": "Standard space-age composite. Lightweight, hermetically sealed, with non-Newtonian impact gel buffers.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Plasteel & Impact Gel (TL 3)\n\n**Category**: MATERIAL\n\n## Description\nStandard space-age composite. Lightweight, hermetically sealed, with non-Newtonian impact gel buffers.",
    "i_dr": 1.75,
    "i_s": 1.3,
    "density_ratio_rha": 0.7,
    "arch_base_plating_dr": 9,
    "mat_weapon_pen": 2
  },
  {
    "id": "mat-nanocarbon",
    "name": "Nanocarbon & Phase-Shift (TL 4)",
    "tl": 4,
    "drPercent": 125,
    "spMult": 2,
    "description": "Molecularly aligned carbon nanotubes with self-repairing lattice (regenerates 1 SP/hour).",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Nanocarbon & Phase-Shift (TL 4)\n\n**Category**: MATERIAL\n\n## Description\nMolecularly aligned carbon nanotubes with self-repairing lattice (regenerates 1 SP/hour).",
    "i_dr": 2.25,
    "i_s": 1.5,
    "density_ratio_rha": 0.4,
    "arch_base_plating_dr": 11,
    "mat_weapon_pen": 4
  },
  {
    "id": "mat-polymatter",
    "name": "Polymatter & Hard-Light (TL 5)",
    "tl": 5,
    "drPercent": 150,
    "spMult": 2.5,
    "description": "Precursor programmable matter and solid photonic lattices. Weightless and morphic.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Polymatter & Hard-Light (TL 5)\n\n**Category**: MATERIAL\n\n## Description\nPrecursor programmable matter and solid photonic lattices. Weightless and morphic.",
    "i_dr": 4.5,
    "i_s": 2,
    "density_ratio_rha": 1,
    "arch_base_plating_dr": 23,
    "mat_weapon_pen": 7
  },
  {
    "id": "mat-aether-glass",
    "name": "Aether-Infused Glass",
    "tl": 4,
    "drPercent": 110,
    "spMult": 1.8,
    "description": "Resonant crystalline silica that conducts metaphysical energies and deflects psychic trauma.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Aether-Infused Glass\n\n**Category**: MATERIAL\n\n## Description\nResonant crystalline silica that conducts metaphysical energies and deflects psychic trauma.",
    "i_dr": 1.8,
    "i_s": 1.15,
    "density_ratio_rha": 0.7,
    "arch_base_plating_dr": 9,
    "mat_weapon_pen": 3
  },
  {
    "id": "mat-chitin-composite",
    "name": "Chitin Composite",
    "tl": 3,
    "drPercent": 105,
    "spMult": 1.6,
    "description": "Kitin-inspired bio-ceramic exoskeleton plating with self-knitting biological fibers.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Chitin Composite\n\n**Category**: MATERIAL\n\n## Description\nKitin-inspired bio-ceramic exoskeleton plating with self-knitting biological fibers.",
    "i_dr": 2,
    "i_s": 1.2,
    "density_ratio_rha": 0.5,
    "arch_base_plating_dr": 10,
    "mat_weapon_pen": 3
  },
  {
    "id": "mat-void-titanium",
    "name": "Void-Toughened Titanium",
    "tl": 4,
    "drPercent": 135,
    "spMult": 2.2,
    "description": "Tempered in the high-gravity vacuum of deep space void rifts, highly resistant to radiation.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Void-Toughened Titanium\n\n**Category**: MATERIAL\n\n## Description\nTempered in the high-gravity vacuum of deep space void rifts, highly resistant to radiation.",
    "i_dr": 0.86,
    "i_s": 0.83,
    "density_ratio_rha": 0.56,
    "arch_base_plating_dr": 4,
    "mat_weapon_pen": 0
  },
  {
    "id": "mat-adamantine",
    "name": "Adamantine Alloy",
    "tl": 5,
    "drPercent": 160,
    "spMult": 3,
    "description": "Ultra-dense celestial metal that renders armor impervious to critical sundering.",
    "category": "material",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Adamantine Alloy\n\n**Category**: MATERIAL\n\n## Description\nUltra-dense celestial metal that renders armor impervious to critical sundering.",
    "i_dr": 2.25,
    "i_s": 1.5,
    "density_ratio_rha": 1.5,
    "arch_base_plating_dr": 11,
    "mat_weapon_pen": 4
  }
];

export const DEFAULT_RESISTANCES = [
  {
    "id": "res-kinetic",
    "name": "Kinetic Resistance",
    "description": "Reduces damage from ballistic bullets, slashing blades, and crushing bludgeons.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Kinetic Resistance\n\n**Category**: RESISTANCE\n\n## Description\nReduces damage from ballistic bullets, slashing blades, and crushing bludgeons."
  },
  {
    "id": "res-energy",
    "name": "Energy / Laser Resistance",
    "description": "Deflects and dissipates coherent light, blasters, and directed-energy beams.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy / Laser Resistance\n\n**Category**: RESISTANCE\n\n## Description\nDeflects and dissipates coherent light, blasters, and directed-energy beams."
  },
  {
    "id": "res-thermal",
    "name": "Thermal / Fire Resistance",
    "description": "Insulates against superheated plasma, incendiary munitions, and open flame.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Thermal / Fire Resistance\n\n**Category**: RESISTANCE\n\n## Description\nInsulates against superheated plasma, incendiary munitions, and open flame."
  },
  {
    "id": "res-cryo",
    "name": "Cryo / Cold Resistance",
    "description": "Thermal barriers preventing freeze damage, hypothermia, and brittle fracture.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Cryo / Cold Resistance\n\n**Category**: RESISTANCE\n\n## Description\nThermal barriers preventing freeze damage, hypothermia, and brittle fracture."
  },
  {
    "id": "res-voltic",
    "name": "Voltic / EMP Resistance",
    "description": "Faraday lining that insulates synthetic chassis and cybernetics from electrical shock.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Voltic / EMP Resistance\n\n**Category**: RESISTANCE\n\n## Description\nFaraday lining that insulates synthetic chassis and cybernetics from electrical shock."
  },
  {
    "id": "res-corrosive",
    "name": "Corrosive / Acid Resistance",
    "description": "Chemically inert coating preventing chemical dissolution and lingering burn.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Corrosive / Acid Resistance\n\n**Category**: RESISTANCE\n\n## Description\nChemically inert coating preventing chemical dissolution and lingering burn."
  },
  {
    "id": "res-sonic",
    "name": "Sonic Resistance",
    "description": "Dampening foam and acoustic baffles that neutralize vibrational frequencies.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Sonic Resistance\n\n**Category**: RESISTANCE\n\n## Description\nDampening foam and acoustic baffles that neutralize vibrational frequencies."
  },
  {
    "id": "res-psychic",
    "name": "Metaphysical / Psychic Resistance",
    "description": "Psi-shielding and lead-crystal lattice that protects the mind from mental attacks.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Metaphysical / Psychic Resistance\n\n**Category**: RESISTANCE\n\n## Description\nPsi-shielding and lead-crystal lattice that protects the mind from mental attacks."
  },
  {
    "id": "res-environmental",
    "name": "Environmental Seal (Vacuum/Toxin)",
    "description": "Full hermetic life-support seal protecting against vacuum, zero pressure, and bio-hazards.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Environmental Seal (Vacuum/Toxin)\n\n**Category**: RESISTANCE\n\n## Description\nFull hermetic life-support seal protecting against vacuum, zero pressure, and bio-hazards."
  },
  {
    "id": "res-radiation",
    "name": "Radiation Shielding",
    "description": "Dense lead and magnetic shielding protecting against cosmic rays and fallout.",
    "category": "resistance",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Radiation Shielding\n\n**Category**: RESISTANCE\n\n## Description\nDense lead and magnetic shielding protecting against cosmic rays and fallout."
  }
];

export const DEFAULT_MODES = [
  {
    "id": "mode-semi-auto",
    "name": "Semi-Automatic (1 Shot)",
    "description": "Fires one precise projectile per attack action, maximizing accuracy.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Semi-Automatic (1 Shot)\n\n**Category**: MODE\n\n## Description\nFires one precise projectile per attack action, maximizing accuracy."
  },
  {
    "id": "mode-burst",
    "name": "3-Round Burst",
    "description": "Fires a rapid 3-round burst, granting +2 to strike against a single target.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# 3-Round Burst\n\n**Category**: MODE\n\n## Description\nFires a rapid 3-round burst, granting +2 to strike against a single target."
  },
  {
    "id": "mode-full-auto",
    "name": "Full Automatic",
    "description": "Continuous automatic fire capable of laying down area suppression or multi-target sweeps.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Full Automatic\n\n**Category**: MODE\n\n## Description\nContinuous automatic fire capable of laying down area suppression or multi-target sweeps."
  },
  {
    "id": "mode-overcharge",
    "name": "Overcharge Mode",
    "description": "Draws double power to add +1d8 extra damage, generating heat.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Overcharge Mode\n\n**Category**: MODE\n\n## Description\nDraws double power to add +1d8 extra damage, generating heat."
  },
  {
    "id": "mode-stun",
    "name": "Stun / Non-Lethal Setting",
    "description": "Toggles weapon output to electrical non-lethal subdual damage.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Stun / Non-Lethal Setting\n\n**Category**: MODE\n\n## Description\nToggles weapon output to electrical non-lethal subdual damage."
  },
  {
    "id": "mode-precision",
    "name": "Precision Aim Mode",
    "description": "Requires a steady stance; grants +4 accuracy and +1 Penetration on next shot.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Precision Aim Mode\n\n**Category**: MODE\n\n## Description\nRequires a steady stance; grants +4 accuracy and +1 Penetration on next shot."
  },
  {
    "id": "mode-scatter",
    "name": "Scatter / Wide Spread",
    "description": "Toggles muzzle choke to hit all targets in a 10ft frontal cone.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Scatter / Wide Spread\n\n**Category**: MODE\n\n## Description\nToggles muzzle choke to hit all targets in a 10ft frontal cone."
  },
  {
    "id": "mode-brace",
    "name": "Defensive Brace",
    "description": "Armor locks joints in place, granting +4 DR and immunity to knockdown at the cost of movement.",
    "category": "mode",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Defensive Brace\n\n**Category**: MODE\n\n## Description\nArmor locks joints in place, granting +4 DR and immunity to knockdown at the cost of movement."
  }
];

export const DEFAULT_SPECIALS = [
  {
    "id": "spec-armor-piercing",
    "name": "Armor Piercing (AP)",
    "description": "Weapon projectiles or edges bypass a designated amount of target Armor DR.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Armor Piercing (AP)\n\n**Category**: SPECIAL\n\n## Description\nWeapon projectiles or edges bypass a designated amount of target Armor DR."
  },
  {
    "id": "spec-concealable",
    "name": "Concealable",
    "description": "Compact frame grants +4 to Stealth checks when concealing on a person.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Concealable\n\n**Category**: SPECIAL\n\n## Description\nCompact frame grants +4 to Stealth checks when concealing on a person."
  },
  {
    "id": "spec-silent",
    "name": "Silent",
    "description": "Fires with zero acoustic or flash signature; requires CR 20 Perception to pinpoint.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Silent\n\n**Category**: SPECIAL\n\n## Description\nFires with zero acoustic or flash signature; requires CR 20 Perception to pinpoint."
  },
  {
    "id": "spec-high-recoil",
    "name": "High Recoil",
    "description": "Requires Strength 2+ to wield without suffering -2 penalties on follow-up shots.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# High Recoil\n\n**Category**: SPECIAL\n\n## Description\nRequires Strength 2+ to wield without suffering -2 penalties on follow-up shots."
  },
  {
    "id": "spec-reach",
    "name": "Reach (10ft)",
    "description": "Melee weapon allows attacks against opponents 10 feet away without provoking.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Reach (10ft)\n\n**Category**: SPECIAL\n\n## Description\nMelee weapon allows attacks against opponents 10 feet away without provoking."
  },
  {
    "id": "spec-entangling",
    "name": "Entangling",
    "description": "On a successful hit, target is entangled and must pass Agility CR 15 to break free.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Entangling\n\n**Category**: SPECIAL\n\n## Description\nOn a successful hit, target is entangled and must pass Agility CR 15 to break free."
  },
  {
    "id": "spec-tripping",
    "name": "Tripping",
    "description": "Can be used to execute trip maneuvers to knock opponents prone.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Tripping\n\n**Category**: SPECIAL\n\n## Description\nCan be used to execute trip maneuvers to knock opponents prone."
  },
  {
    "id": "spec-guided",
    "name": "Guided / Tracking",
    "description": "Smart telemetry micro-thrusters track designated targets around light cover.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Guided / Tracking\n\n**Category**: SPECIAL\n\n## Description\nSmart telemetry micro-thrusters track designated targets around light cover."
  },
  {
    "id": "spec-unreliable",
    "name": "Unreliable",
    "description": "Jury-rigged or unstable mechanism; misfires on a natural roll of 1 or 2.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Unreliable\n\n**Category**: SPECIAL\n\n## Description\nJury-rigged or unstable mechanism; misfires on a natural roll of 1 or 2."
  },
  {
    "id": "spec-quick-swap",
    "name": "Modular Quick-Swap",
    "description": "Can swap barrels, scopes, or ammo types as a Free Action.",
    "category": "special",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Modular Quick-Swap\n\n**Category**: SPECIAL\n\n## Description\nCan swap barrels, scopes, or ammo types as a Free Action."
  }
];

export const DEFAULT_AVAILABILITY = [
  {
    "id": "avail-common",
    "name": "Common",
    "description": "Widely available in any standard civilian shop or colony outpost without restriction.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Common\n\n**Category**: AVAILABILITY\n\n## Description\nWidely available in any standard civilian shop or colony outpost without restriction."
  },
  {
    "id": "avail-standard",
    "name": "Standard",
    "description": "Standard commercial equipment available across all major ports and trade hubs.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Standard\n\n**Category**: AVAILABILITY\n\n## Description\nStandard commercial equipment available across all major ports and trade hubs."
  },
  {
    "id": "avail-restricted",
    "name": "Restricted",
    "description": "Requires an operator license, corporate charter, or security clearance to purchase.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Restricted\n\n**Category**: AVAILABILITY\n\n## Description\nRequires an operator license, corporate charter, or security clearance to purchase."
  },
  {
    "id": "avail-military",
    "name": "Military Requisition",
    "description": "Issued exclusively to government military branches and state security forces.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Military Requisition\n\n**Category**: AVAILABILITY\n\n## Description\nIssued exclusively to government military branches and state security forces."
  },
  {
    "id": "avail-rare",
    "name": "Rare",
    "description": "Limited production runs or artisan crafted; found only in specialized boutique markets.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Rare\n\n**Category**: AVAILABILITY\n\n## Description\nLimited production runs or artisan crafted; found only in specialized boutique markets."
  },
  {
    "id": "avail-black-market",
    "name": "Black Market",
    "description": "Illegal contraband and shadow syndicate tech procured via underworld connections.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Black Market\n\n**Category**: AVAILABILITY\n\n## Description\nIllegal contraband and shadow syndicate tech procured via underworld connections."
  },
  {
    "id": "avail-prototype",
    "name": "Prototype / Experimental",
    "description": "One-of-a-kind classified laboratory test items not in mass production.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Prototype / Experimental\n\n**Category**: AVAILABILITY\n\n## Description\nOne-of-a-kind classified laboratory test items not in mass production."
  },
  {
    "id": "avail-artifact",
    "name": "Artifact / Relic",
    "description": "Ancient precursor deific relic or unique historical treasure of immense power.",
    "category": "availability",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Artifact / Relic\n\n**Category**: AVAILABILITY\n\n## Description\nAncient precursor deific relic or unique historical treasure of immense power."
  }
];

export const DEFAULT_GEAR_CATEGORIES = [
  {
    "id": "gear_cat-electronics",
    "name": "Electronics & Computing",
    "description": "Cyberdecks, data pads, scanners, holocams, neural interfaces, and hacking tools.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Electronics & Computing\n\n**Category**: GEAR CATEGORY\n\n## Description\nCyberdecks, data pads, scanners, holocams, neural interfaces, and hacking tools."
  },
  {
    "id": "gear_cat-survival",
    "name": "Survival & Environmental",
    "description": "Rations, water scrubbers, respirators, tents, flares, climbing gear, and hazard suits.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Survival & Environmental\n\n**Category**: GEAR CATEGORY\n\n## Description\nRations, water scrubbers, respirators, tents, flares, climbing gear, and hazard suits."
  },
  {
    "id": "gear_cat-medical",
    "name": "Medical & Pharmaceuticals",
    "description": "Medkits, trauma stims, antitoxins, cellular regenerators, biogel, and surgical kits.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medical & Pharmaceuticals\n\n**Category**: GEAR CATEGORY\n\n## Description\nMedkits, trauma stims, antitoxins, cellular regenerators, biogel, and surgical kits."
  },
  {
    "id": "gear_cat-tools",
    "name": "Tools & Engineering",
    "description": "Plasma torches, multi-wrenches, diagnostic pads, repair nano-paste, and work benches.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Tools & Engineering\n\n**Category**: GEAR CATEGORY\n\n## Description\nPlasma torches, multi-wrenches, diagnostic pads, repair nano-paste, and work benches."
  },
  {
    "id": "gear_cat-comms",
    "name": "Communications & Sensor",
    "description": "Sub-space transceivers, comm-chips, radar dishes, acoustic probes, and beacon buoys.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Communications & Sensor\n\n**Category**: GEAR CATEGORY\n\n## Description\nSub-space transceivers, comm-chips, radar dishes, acoustic probes, and beacon buoys."
  },
  {
    "id": "gear_cat-power",
    "name": "Power & Energy Cells",
    "description": "Micro-cells, standard power packs, fusion batteries, solar blankets, and generators.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Power & Energy Cells\n\n**Category**: GEAR CATEGORY\n\n## Description\nMicro-cells, standard power packs, fusion batteries, solar blankets, and generators."
  },
  {
    "id": "gear_cat-tactical",
    "name": "Tactical & Field Gear",
    "description": "Holsters, ammo pouches, grappling hooks, tactical webbing, and night-vision goggles.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Tactical & Field Gear\n\n**Category**: GEAR CATEGORY\n\n## Description\nHolsters, ammo pouches, grappling hooks, tactical webbing, and night-vision goggles."
  },
  {
    "id": "gear_cat-explosives",
    "name": "Explosives & Demolitions",
    "description": "Frag grenades, breach charges, thermal detonators, EMP mines, and detonator cords.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Explosives & Demolitions\n\n**Category**: GEAR CATEGORY\n\n## Description\nFrag grenades, breach charges, thermal detonators, EMP mines, and detonator cords."
  },
  {
    "id": "gear_cat-meta-tech",
    "name": "Meta-Tech Devices",
    "description": "Aetheric resonators, psi-focus crystals, warding seals, and metaphysical conduits.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Meta-Tech Devices\n\n**Category**: GEAR CATEGORY\n\n## Description\nAetheric resonators, psi-focus crystals, warding seals, and metaphysical conduits."
  },
  {
    "id": "gear_cat-containers",
    "name": "Containers & Storage",
    "description": "Lockboxes, tactical backpacks, magnetized crates, and vacuum-sealed cargo pods.",
    "category": "gear_category",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Containers & Storage\n\n**Category**: GEAR CATEGORY\n\n## Description\nLockboxes, tactical backpacks, magnetized crates, and vacuum-sealed cargo pods."
  }
];

export const DEFAULT_CLASSIFICATIONS = [
  {
    "id": "class-melee-slash",
    "name": "Melee (Slashing)",
    "description": "Edged hand-to-hand weapons including swords, combat knives, axes, and energy blades.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Melee (Slashing)\n\n**Category**: CLASSIFICATION\n\n## Description\nEdged hand-to-hand weapons including swords, combat knives, axes, and energy blades."
  },
  {
    "id": "class-melee-blunt",
    "name": "Melee (Blunt)",
    "description": "Impact hand-to-hand weapons including warhammers, batons, maces, and shock clubs.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Melee (Blunt)\n\n**Category**: CLASSIFICATION\n\n## Description\nImpact hand-to-hand weapons including warhammers, batons, maces, and shock clubs."
  },
  {
    "id": "class-melee-pierce",
    "name": "Melee (Piercing)",
    "description": "Thrusting hand-to-hand weapons including spears, rapiers, daggers, and lances.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Melee (Piercing)\n\n**Category**: CLASSIFICATION\n\n## Description\nThrusting hand-to-hand weapons including spears, rapiers, daggers, and lances."
  },
  {
    "id": "class-ranged-ballistic",
    "name": "Ranged (Ballistic)",
    "description": "Firearms utilizing chemical propellant or magnetic acceleration to launch physical slugs.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Ranged (Ballistic)\n\n**Category**: CLASSIFICATION\n\n## Description\nFirearms utilizing chemical propellant or magnetic acceleration to launch physical slugs."
  },
  {
    "id": "class-heavy-ballistic",
    "name": "Heavy (Ballistic)",
    "description": "Crew-served or mounted projectile weapons including heavy machine guns and auto-cannons.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Heavy (Ballistic)\n\n**Category**: CLASSIFICATION\n\n## Description\nCrew-served or mounted projectile weapons including heavy machine guns and auto-cannons."
  },
  {
    "id": "class-ranged-energy",
    "name": "Ranged (Energy)",
    "description": "Direct-fire laser carbines, plasma pistols, particle blasters, and arc throwers.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Ranged (Energy)\n\n**Category**: CLASSIFICATION\n\n## Description\nDirect-fire laser carbines, plasma pistols, particle blasters, and arc throwers."
  },
  {
    "id": "class-heavy-energy",
    "name": "Heavy (Energy)",
    "description": "Vehicle or platform mounted plasma cannons, siege lasers, and singularity projectors.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Heavy (Energy)\n\n**Category**: CLASSIFICATION\n\n## Description\nVehicle or platform mounted plasma cannons, siege lasers, and singularity projectors."
  },
  {
    "id": "class-armor-light",
    "name": "Light Armor",
    "description": "Flexible ballistic vests and light armoring offering mobility without agility penalties.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Light Armor\n\n**Category**: CLASSIFICATION\n\n## Description\nFlexible ballistic vests and light armoring offering mobility without agility penalties."
  },
  {
    "id": "class-armor-medium",
    "name": "Medium Armor",
    "description": "Reinforced carapace plates and composite suits offering balanced battlefield defense.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medium Armor\n\n**Category**: CLASSIFICATION\n\n## Description\nReinforced carapace plates and composite suits offering balanced battlefield defense."
  },
  {
    "id": "class-armor-heavy",
    "name": "Heavy Armor",
    "description": "Full-body powered plate and exosuits offering maximum physical and energy DR.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Heavy Armor\n\n**Category**: CLASSIFICATION\n\n## Description\nFull-body powered plate and exosuits offering maximum physical and energy DR."
  },
  {
    "id": "class-armor-void",
    "name": "Sealed Void Suit",
    "description": "Hermetically pressurized atmospheric suit designed for space walks and toxic planets.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Sealed Void Suit\n\n**Category**: CLASSIFICATION\n\n## Description\nHermetically pressurized atmospheric suit designed for space walks and toxic planets."
  },
  {
    "id": "class-armor-hazard",
    "name": "Hazard Suit",
    "description": "Specialized chemical, radiation, and biological isolation suit for industrial disaster zones.",
    "category": "classification",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Hazard Suit\n\n**Category**: CLASSIFICATION\n\n## Description\nSpecialized chemical, radiation, and biological isolation suit for industrial disaster zones."
  }
];

export const DEFAULT_CREATORS = [
  {
    "id": "creator-syndicate",
    "name": "The Syndicate (Corporate Futurism)",
    "faction": "The Syndicate",
    "trait": "Integrated System",
    "description": "Apple Store Cathedral aesthetic using matte white composites, brushed aluminum, and cyan holographic data-streams. Tethered to the Mesh (+2 Knowledge checks on local networks; subject to subscription Penance Mode).",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Syndicate (Corporate Futurism)\n\n**Category**: CREATOR\n\n## Description\nApple Store Cathedral aesthetic using matte white composites, brushed aluminum, and cyan holographic data-streams. Tethered to the Mesh (+2 Knowledge checks on local networks; subject to subscription Penance Mode)."
  },
  {
    "id": "creator-impyrium",
    "name": "The Impyrium (Heirloom Industrial)",
    "faction": "The Impyrium",
    "trait": "Archeotech",
    "description": "Celestial Neo-Sumerian aesthetic clad in gold filigree, white marble, and purity seals. Grants +2 DR and +2 Hardness, but uses Relic Sockets that reject modern or alien modifications.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Impyrium (Heirloom Industrial)\n\n**Category**: CREATOR\n\n## Description\nCelestial Neo-Sumerian aesthetic clad in gold filigree, white marble, and purity seals. Grants +2 DR and +2 Hardness, but uses Relic Sockets that reject modern or alien modifications."
  },
  {
    "id": "creator-dracon-dynasty",
    "name": "The Dracon Dynasty (Feudal Protection)",
    "faction": "Dracon Dynasty",
    "trait": "Bulwark",
    "description": "High-Fantasy Industrial aesthetic with dragon-scale motifs, heraldic crests, and warm gold lighting. Prioritizes structural integrity (+20% SP and +1 DR) over speed.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Dracon Dynasty (Feudal Protection)\n\n**Category**: CREATOR\n\n## Description\nHigh-Fantasy Industrial aesthetic with dragon-scale motifs, heraldic crests, and warm gold lighting. Prioritizes structural integrity (+20% SP and +1 DR) over speed."
  },
  {
    "id": "creator-ascendancy",
    "name": "The Ascendancy (Enlightened Innovation)",
    "faction": "The Ascendancy",
    "trait": "Adaptive Progress",
    "description": "Smart City Solarpunk aesthetic with clean curves, glass canopies, and blue energy accents. Heavily shielded, agile, and integrates non-lethal options alongside lethal armaments.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Ascendancy (Enlightened Innovation)\n\n**Category**: CREATOR\n\n## Description\nSmart City Solarpunk aesthetic with clean curves, glass canopies, and blue energy accents. Heavily shielded, agile, and integrates non-lethal options alongside lethal armaments."
  },
  {
    "id": "creator-coalition",
    "name": "The Coalition & Outworlds (Scrappy Industrial)",
    "faction": "Coalition / Outworlds",
    "trait": "Jury-Rigged",
    "description": "Space Western Noir aesthetic of scavenged parts, exposed wiring, and hazard stripes. Reduces acquisition/crafting CR by -5, but glitches or disables a Socket on a Natural 1.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Coalition & Outworlds (Scrappy Industrial)\n\n**Category**: CREATOR\n\n## Description\nSpace Western Noir aesthetic of scavenged parts, exposed wiring, and hazard stripes. Reduces acquisition/crafting CR by -5, but glitches or disables a Socket on a Natural 1."
  },
  {
    "id": "creator-alterian-enclave",
    "name": "The Alterian Enclave (Botanical Engineering)",
    "faction": "Alterian Enclave",
    "trait": "Photosynthesis & Naturalist",
    "description": "Interstellar Art Nouveau aesthetic fusing white ceramic with living wood and solar sails. Recharges energy cells in direct sunlight and grants +2 to Nature and Survival checks.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Alterian Enclave (Botanical Engineering)\n\n**Category**: CREATOR\n\n## Description\nInterstellar Art Nouveau aesthetic fusing white ceramic with living wood and solar sails. Recharges energy cells in direct sunlight and grants +2 to Nature and Survival checks."
  },
  {
    "id": "creator-auluran",
    "name": "The Auluran (Symbiotic Growth)",
    "faction": "Auluran Clans",
    "trait": "Regeneration & Symbiosis",
    "description": "Bioluminescent Jungle aesthetic of vat-grown chitinous hulls and vascular corridors. Passively regenerates 2 SP/round and can spend 1 Karma to adapt to environmental hazards.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Auluran (Symbiotic Growth)\n\n**Category**: CREATOR\n\n## Description\nBioluminescent Jungle aesthetic of vat-grown chitinous hulls and vascular corridors. Passively regenerates 2 SP/round and can spend 1 Karma to adapt to environmental hazards."
  },
  {
    "id": "creator-mekan",
    "name": "The Mekan (Mechanical Perfection)",
    "faction": "Mekan",
    "trait": "Integrated Tools",
    "description": "Fractal Perfection aesthetic of geometric spheres, magnetic suspension, and TL 5 Polymatter. Autonomously shifts physical form to grant +2 to Vocation checks.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Mekan (Mechanical Perfection)\n\n**Category**: CREATOR\n\n## Description\nFractal Perfection aesthetic of geometric spheres, magnetic suspension, and TL 5 Polymatter. Autonomously shifts physical form to grant +2 to Vocation checks."
  },
  {
    "id": "creator-entari-combine",
    "name": "The Entari Combine (Cosmopolitan Trade)",
    "faction": "Entari Combine",
    "trait": "Ethical Efficiency",
    "description": "Galactic Senate eco-luxury aesthetic using silent nanoweaves, universal docking rings, advanced translation suites, and concealed defensive weaponry.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Entari Combine (Cosmopolitan Trade)\n\n**Category**: CREATOR\n\n## Description\nGalactic Senate eco-luxury aesthetic using silent nanoweaves, universal docking rings, advanced translation suites, and concealed defensive weaponry."
  },
  {
    "id": "creator-thorn",
    "name": "The Thorn (Primal Growth)",
    "faction": "Thorn",
    "trait": "Rooted & Camouflage",
    "description": "Primal bark-plate, vine-wrapped tech, and glowing chlorophyll veins. Grants +2 to resist Trip/Bull Rush attempts and +2 Stealth in wilderness environments.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Thorn (Primal Growth)\n\n**Category**: CREATOR\n\n## Description\nPrimal bark-plate, vine-wrapped tech, and glowing chlorophyll veins. Grants +2 to resist Trip/Bull Rush attempts and +2 Stealth in wilderness environments."
  },
  {
    "id": "creator-kitin",
    "name": "The Kitin (Hive-Resin)",
    "faction": "Kitin Collective",
    "trait": "Hive-Link & Lightweight",
    "description": "Secreted hive-resin composites with green vein-piping. Integrates with telepathic hive-mind communications and counts as one category lighter for movement penalties.",
    "category": "creator",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# The Kitin (Hive-Resin)\n\n**Category**: CREATOR\n\n## Description\nSecreted hive-resin composites with green vein-piping. Integrates with telepathic hive-mind communications and counts as one category lighter for movement penalties."
  }
];

export const DEFAULT_DESIGNS = [
  {
    "id": "design-bullpup",
    "name": "Bullpup Configuration",
    "description": "Action behind trigger; maintains full barrel length in a compact, CQB-ready profile.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Bullpup Configuration\n\n**Category**: DESIGN\n\n## Description\nAction behind trigger; maintains full barrel length in a compact, CQB-ready profile."
  },
  {
    "id": "design-heavy-frame",
    "name": "Heavy Frame",
    "description": "Reinforced receiver with integrated thermal heat sinks and recoil buffers.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Heavy Frame\n\n**Category**: DESIGN\n\n## Description\nReinforced receiver with integrated thermal heat sinks and recoil buffers."
  },
  {
    "id": "design-compact",
    "name": "Compact / Concealed",
    "description": "Miniaturized frame with folding stock designed for covert personal defense.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Compact / Concealed\n\n**Category**: DESIGN\n\n## Description\nMiniaturized frame with folding stock designed for covert personal defense."
  },
  {
    "id": "design-modular-chassis",
    "name": "Modular Chassis",
    "description": "Standardized rail system allowing rapid swapping of barrels, calibers, and optics.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Modular Chassis\n\n**Category**: DESIGN\n\n## Description\nStandardized rail system allowing rapid swapping of barrels, calibers, and optics."
  },
  {
    "id": "design-reinforced-exo",
    "name": "Reinforced Exoskeleton",
    "description": "External hydraulic articulation frame that augments physical carrying capacity.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Reinforced Exoskeleton\n\n**Category**: DESIGN\n\n## Description\nExternal hydraulic articulation frame that augments physical carrying capacity."
  },
  {
    "id": "design-micro-platform",
    "name": "Micro-Platform",
    "description": "Sub-compact form factor optimized for tiny drones or wrist-mounted modules.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Micro-Platform\n\n**Category**: DESIGN\n\n## Description\nSub-compact form factor optimized for tiny drones or wrist-mounted modules."
  },
  {
    "id": "design-precursor-matrix",
    "name": "Precursor Matrix",
    "description": "Ancient architectural geometry that channels ambient metaphysical energy.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Precursor Matrix\n\n**Category**: DESIGN\n\n## Description\nAncient architectural geometry that channels ambient metaphysical energy."
  },
  {
    "id": "design-biomechanical",
    "name": "Bio-Mechanical Hybrid",
    "description": "Chassis integrating synthetic titanium servos with living organic muscle fibers.",
    "category": "design",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Bio-Mechanical Hybrid\n\n**Category**: DESIGN\n\n## Description\nChassis integrating synthetic titanium servos with living organic muscle fibers."
  }
];

export const DEFAULT_COMPONENTS = [
  {
    "id": "comp-optical-sight",
    "name": "Optical Sight / Reflex Scope",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Red-dot holographic sight providing +1 to strike at close engagement ranges.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Optical Sight / Reflex Scope\n\n**Category**: COMPONENT\n\n## Description\nRed-dot holographic sight providing +1 to strike at close engagement ranges."
  },
  {
    "id": "comp-high-capacity-mag",
    "name": "High-Capacity Magazine",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Expanded magazine well increasing total ammunition capacity by 50%.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# High-Capacity Magazine\n\n**Category**: COMPONENT\n\n## Description\nExpanded magazine well increasing total ammunition capacity by 50%."
  },
  {
    "id": "comp-suppressor",
    "name": "Suppressor / Muzzle Brake",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Dampens muzzle blast, adding +10 Stealth DC to detect firearm discharges.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Suppressor / Muzzle Brake\n\n**Category**: COMPONENT\n\n## Description\nDampens muzzle blast, adding +10 Stealth DC to detect firearm discharges."
  },
  {
    "id": "comp-reinforced-barrel",
    "name": "Reinforced Heavy Barrel",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Heavy-profile barrel with +20% effective range and increased heat tolerance.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Reinforced Heavy Barrel\n\n**Category**: COMPONENT\n\n## Description\nHeavy-profile barrel with +20% effective range and increased heat tolerance."
  },
  {
    "id": "comp-gyro-stabilizer",
    "name": "Gyro-Stabilizer",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Internal counter-weight gyros that eliminate movement penalties when firing heavy weapons.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Gyro-Stabilizer\n\n**Category**: COMPONENT\n\n## Description\nInternal counter-weight gyros that eliminate movement penalties when firing heavy weapons."
  },
  {
    "id": "comp-kinetic-buffer",
    "name": "Kinetic Recoil Buffer",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Hydraulic stock buffer reducing automatic fire penalties by 2 points.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Kinetic Recoil Buffer\n\n**Category**: COMPONENT\n\n## Description\nHydraulic stock buffer reducing automatic fire penalties by 2 points."
  },
  {
    "id": "comp-heat-sink",
    "name": "Extended Heat Sinks",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Thermal dissipation fins allowing energy weapons to sustain continuous fire.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Extended Heat Sinks\n\n**Category**: COMPONENT\n\n## Description\nThermal dissipation fins allowing energy weapons to sustain continuous fire."
  },
  {
    "id": "comp-neural-jack",
    "name": "Neural Interface Ghost-Jack",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Direct neural interface providing +2 to strike and weapon telemetry in HUD.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Neural Interface Ghost-Jack\n\n**Category**: COMPONENT\n\n## Description\nDirect neural interface providing +2 to strike and weapon telemetry in HUD."
  },
  {
    "id": "comp-smart-link",
    "name": "Smart-Link Sensor",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Wireless data-feed to smart eyewear enabling accurate blind-fire around corners.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Smart-Link Sensor\n\n**Category**: COMPONENT\n\n## Description\nWireless data-feed to smart eyewear enabling accurate blind-fire around corners."
  },
  {
    "id": "comp-overcharge-cap",
    "name": "Overcharge Capacitor",
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "description": "Allows weapon to supercharge single shots for +1 bonus damage die.",
    "category": "component",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "body": "# Overcharge Capacitor\n\n**Category**: COMPONENT\n\n## Description\nAllows weapon to supercharge single shots for +1 bonus damage die."
  }
];

export const DEFAULT_PREREQUISITES = [
  {
    "id": "prereq-might-2",
    "name": "Might 2+ (STR)",
    "type": "Attribute",
    "value": "STR >= 2",
    "description": "Requires physical Strength attribute score of 2 or higher.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Might 2+ (STR)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires physical Strength attribute score of 2 or higher."
  },
  {
    "id": "prereq-reflex-2",
    "name": "Reflex 2+ (AGI)",
    "type": "Attribute",
    "value": "AGI >= 2",
    "description": "Requires Agility attribute score of 2 or higher.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Reflex 2+ (AGI)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires Agility attribute score of 2 or higher."
  },
  {
    "id": "prereq-fortitude-2",
    "name": "Fortitude 2+ (STA)",
    "type": "Attribute",
    "value": "STA >= 2",
    "description": "Requires Stamina attribute score of 2 or higher.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Fortitude 2+ (STA)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires Stamina attribute score of 2 or higher."
  },
  {
    "id": "prereq-reason-2",
    "name": "Reason 2+ (INT)",
    "type": "Attribute",
    "value": "INT >= 2",
    "description": "Requires Intellect attribute score of 2 or higher.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Reason 2+ (INT)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires Intellect attribute score of 2 or higher."
  },
  {
    "id": "prereq-willpower-2",
    "name": "Willpower 2+ (WIS)",
    "type": "Attribute",
    "value": "WIS >= 2",
    "description": "Requires Wisdom attribute score of 2 or higher.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Willpower 2+ (WIS)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires Wisdom attribute score of 2 or higher."
  },
  {
    "id": "prereq-presence-2",
    "name": "Presence 2+ (CHA)",
    "type": "Attribute",
    "value": "CHA >= 2",
    "description": "Requires Charisma attribute score of 2 or higher.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Presence 2+ (CHA)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires Charisma attribute score of 2 or higher."
  },
  {
    "id": "prereq-attune-2",
    "name": "Attune 2+ (Meta)",
    "type": "Skill",
    "value": "Attune >= 2",
    "description": "Requires Attune skill rank of 2 or higher to channel metaphysics.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Attune 2+ (Meta)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires Attune skill rank of 2 or higher to channel metaphysics."
  },
  {
    "id": "prereq-firearms-3",
    "name": "Firearms 3+ (Combat)",
    "type": "Skill",
    "value": "Firearms >= 3",
    "description": "Requires Firearms skill rank of 3 or higher.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Firearms 3+ (Combat)\n\n**Category**: PREREQUISITE\n\n## Description\nRequires Firearms skill rank of 3 or higher."
  },
  {
    "id": "prereq-cybernetic-chassis",
    "name": "Cybernetic Chassis",
    "type": "Feature",
    "value": "Chassis == Synthetic/Augmented",
    "description": "Requires the character to possess synthetic chassis or augmented body parts.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Cybernetic Chassis\n\n**Category**: PREREQUISITE\n\n## Description\nRequires the character to possess synthetic chassis or augmented body parts."
  },
  {
    "id": "prereq-awakened",
    "name": "Awakened Feature",
    "type": "Feature",
    "value": "HasFeature(Awakened)",
    "description": "Requires the Awakened feature to manifest supernatural abilities.",
    "category": "prerequisite",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Awakened Feature\n\n**Category**: PREREQUISITE\n\n## Description\nRequires the Awakened feature to manifest supernatural abilities."
  }
];

export const DEFAULT_MODIFIERS = [
  {
    "id": "mod-attack-plus-1",
    "name": "+1 Attack Roll",
    "target": "Attack",
    "value": 1,
    "type": "combat",
    "description": "Grants +1 bonus on combat attack rolls.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +1 Attack Roll\n\n**Category**: MODIFIER\n\n## Description\nGrants +1 bonus on combat attack rolls."
  },
  {
    "id": "mod-attack-plus-2",
    "name": "+2 Attack Roll",
    "target": "Attack",
    "value": 2,
    "type": "combat",
    "description": "Grants +2 bonus on combat attack rolls.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +2 Attack Roll\n\n**Category**: MODIFIER\n\n## Description\nGrants +2 bonus on combat attack rolls."
  },
  {
    "id": "mod-defense-plus-1",
    "name": "+1 Defense Roll",
    "target": "Defense",
    "value": 1,
    "type": "combat",
    "description": "Grants +1 bonus on combat defense checks.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +1 Defense Roll\n\n**Category**: MODIFIER\n\n## Description\nGrants +1 bonus on combat defense checks."
  },
  {
    "id": "mod-defense-plus-2",
    "name": "+2 Defense Roll",
    "target": "Defense",
    "value": 2,
    "type": "combat",
    "description": "Grants +2 bonus on combat defense checks.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +2 Defense Roll\n\n**Category**: MODIFIER\n\n## Description\nGrants +2 bonus on combat defense checks."
  },
  {
    "id": "mod-speed-plus-10",
    "name": "+10 ft Speed",
    "target": "Movement Speed",
    "value": 10,
    "type": "speed",
    "description": "Increases ground movement speed by 10 feet per round.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +10 ft Speed\n\n**Category**: MODIFIER\n\n## Description\nIncreases ground movement speed by 10 feet per round."
  },
  {
    "id": "mod-reach-plus-5",
    "name": "+5 ft Reach",
    "target": "Reach",
    "value": 5,
    "type": "combat",
    "description": "Extends melee combat reach by 5 feet.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +5 ft Reach\n\n**Category**: MODIFIER\n\n## Description\nExtends melee combat reach by 5 feet."
  },
  {
    "id": "mod-dr-plus-2",
    "name": "+2 Damage Resistance (DR)",
    "target": "Damage Resistance",
    "value": 2,
    "type": "armor",
    "description": "Absorbs 2 points of incoming physical/energy damage.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +2 Damage Resistance (DR)\n\n**Category**: MODIFIER\n\n## Description\nAbsorbs 2 points of incoming physical/energy damage."
  },
  {
    "id": "mod-sp-plus-5",
    "name": "+5 Structure Points (SP)",
    "target": "Structure Points",
    "value": 5,
    "type": "health",
    "description": "Adds 5 bonus Structure Points to the chassis or module.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +5 Structure Points (SP)\n\n**Category**: MODIFIER\n\n## Description\nAdds 5 bonus Structure Points to the chassis or module."
  },
  {
    "id": "mod-init-plus-2",
    "name": "+2 Initiative",
    "target": "Initiative",
    "value": 2,
    "type": "combat",
    "description": "Grants +2 bonus on combat initiative reaction checks.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# +2 Initiative\n\n**Category**: MODIFIER\n\n## Description\nGrants +2 bonus on combat initiative reaction checks."
  },
  {
    "id": "mod-ap-minus-1",
    "name": "Multi-Action Penalty Reduction (+5)",
    "target": "Multi-Action Line",
    "value": 5,
    "type": "action",
    "description": "Reduces iterative LAW-45 multi-action penalty by 5 on one specialized follow-up action per round.",
    "category": "modifier",
    "costs": {
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Multi-Action Penalty Reduction (+5)\n\n**Category**: MODIFIER\n\n## Description\nReduces iterative LAW-45 multi-action penalty by 5 on one specialized follow-up action per round."
  }
];

export const DEFAULT_SOCIETAL_ENTRIES = [
  {
    "id": "society_agriculture_lvl_0",
    "category": "society_agriculture",
    "name": "Agriculture & Biosphere (Level 0: Hunting and Gathering)",
    "level": 0,
    "sphere_key": "society_agriculture",
    "description": "Level 0 (Hunting and Gathering) in Agriculture & Biosphere: Early societies rely on tracking wild fauna and foraging wild flora for daily sustenance.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Agriculture & Biosphere (Level 0: Hunting and Gathering)\n\n**Category:** SOCIETY AGRICULTURE\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Hunting and Gathering) in Agriculture & Biosphere: Early societies rely on tracking wild fauna and foraging wild flora for daily sustenance.",
    "domain_label": "Agriculture & Biosphere",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_agriculture_lvl_1",
    "category": "society_agriculture",
    "name": "Agriculture & Biosphere (Level 1: Settled Farming)",
    "level": 1,
    "sphere_key": "society_agriculture",
    "description": "Level 1 (Settled Farming) in Agriculture & Biosphere: Domestication of staple crops and livestock, selective breeding, crop rotation, and canal or well irrigation supporting permanent cities.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Agriculture & Biosphere (Level 1: Settled Farming)\n\n**Category:** SOCIETY AGRICULTURE\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Settled Farming) in Agriculture & Biosphere: Domestication of staple crops and livestock, selective breeding, crop rotation, and canal or well irrigation supporting permanent cities.",
    "domain_label": "Agriculture & Biosphere",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_agriculture_lvl_2",
    "category": "society_agriculture",
    "name": "Agriculture & Biosphere (Level 2: Advanced Mechanized Farming)",
    "level": 2,
    "sphere_key": "society_agriculture",
    "description": "Level 2 (Advanced Mechanized Farming) in Agriculture & Biosphere: Industrial tractors, mechanized harvesters, pressurized irrigation, synthetic fertilizers, and pest-resistant cultivars.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Agriculture & Biosphere (Level 2: Advanced Mechanized Farming)\n\n**Category:** SOCIETY AGRICULTURE\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Advanced Mechanized Farming) in Agriculture & Biosphere: Industrial tractors, mechanized harvesters, pressurized irrigation, synthetic fertilizers, and pest-resistant cultivars.",
    "domain_label": "Agriculture & Biosphere",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_agriculture_lvl_3",
    "category": "society_agriculture",
    "name": "Agriculture & Biosphere (Level 3: Terraforming & Closed-Loop Hydroponics)",
    "level": 3,
    "sphere_key": "society_agriculture",
    "description": "Level 3 (Terraforming & Closed-Loop Hydroponics) in Agriculture & Biosphere: Manipulation of planetary micro-climates alongside sealed orbital and colonial hydroponic and aeroponic domes capable of feeding populations in hostile biomes.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Agriculture & Biosphere (Level 3: Terraforming & Closed-Loop Hydroponics)\n\n**Category:** SOCIETY AGRICULTURE\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Terraforming & Closed-Loop Hydroponics) in Agriculture & Biosphere: Manipulation of planetary micro-climates alongside sealed orbital and colonial hydroponic and aeroponic domes capable of feeding populations in hostile biomes.",
    "domain_label": "Agriculture & Biosphere",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_agriculture_lvl_4",
    "category": "society_agriculture",
    "name": "Agriculture & Biosphere (Level 4: Planetary Biosphere Engineering)",
    "level": 4,
    "sphere_key": "society_agriculture",
    "description": "Level 4 (Planetary Biosphere Engineering) in Agriculture & Biosphere: Continent-scale atmospheric, oceanic, and soil engineering converting entire planetary ecosystems into optimized agricultural breadbaskets.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Agriculture & Biosphere (Level 4: Planetary Biosphere Engineering)\n\n**Category:** SOCIETY AGRICULTURE\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Planetary Biosphere Engineering) in Agriculture & Biosphere: Continent-scale atmospheric, oceanic, and soil engineering converting entire planetary ecosystems into optimized agricultural breadbaskets.",
    "domain_label": "Agriculture & Biosphere",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_agriculture_lvl_5",
    "category": "society_agriculture",
    "name": "Agriculture & Biosphere (Level 5: Direct Matter Synthesis)",
    "level": 5,
    "sphere_key": "society_agriculture",
    "description": "Level 5 (Direct Matter Synthesis) in Agriculture & Biosphere: Base Substance Interchange converts raw energy directly into tailored organic cuisine and nutrient matrices (Post-Scarcity Replicators).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Agriculture & Biosphere (Level 5: Direct Matter Synthesis)\n\n**Category:** SOCIETY AGRICULTURE\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Direct Matter Synthesis) in Agriculture & Biosphere: Base Substance Interchange converts raw energy directly into tailored organic cuisine and nutrient matrices (Post-Scarcity Replicators).",
    "domain_label": "Agriculture & Biosphere",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_architecture_lvl_0",
    "category": "society_architecture",
    "name": "Architecture (Level 0: Simple Structures)",
    "level": 0,
    "sphere_key": "society_architecture",
    "description": "Level 0 (Simple Structures) in Architecture: Tents, timber lodges, huts, and basic load-bearing masonry structures (culminating in TL 0+ stone domes and aqueducts).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Architecture (Level 0: Simple Structures)\n\n**Category:** SOCIETY ARCHITECTURE\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Simple Structures) in Architecture: Tents, timber lodges, huts, and basic load-bearing masonry structures (culminating in TL 0+ stone domes and aqueducts).",
    "domain_label": "Architecture",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_architecture_lvl_1",
    "category": "society_architecture",
    "name": "Architecture (Level 1: Advanced Masonry & Early Iron Framing)",
    "level": 1,
    "sphere_key": "society_architecture",
    "description": "Level 1 (Advanced Masonry & Early Iron Framing) in Architecture: Structural cast-iron and steel girders, brick industrial foundries, rail bridges, and planned municipal grids.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Architecture (Level 1: Advanced Masonry & Early Iron Framing)\n\n**Category:** SOCIETY ARCHITECTURE\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Advanced Masonry & Early Iron Framing) in Architecture: Structural cast-iron and steel girders, brick industrial foundries, rail bridges, and planned municipal grids.",
    "domain_label": "Architecture",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_architecture_lvl_2",
    "category": "society_architecture",
    "name": "Architecture (Level 2: Skyscrapers & Planetary Urban Grids)",
    "level": 2,
    "sphere_key": "society_architecture",
    "description": "Level 2 (Skyscrapers & Planetary Urban Grids) in Architecture: Reinforced concrete and structural steel high-rises (up to 40+ stories / \\~400 ft / 120 m), seismic dampening, and sustainable urban infrastructure.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Architecture (Level 2: Skyscrapers & Planetary Urban Grids)\n\n**Category:** SOCIETY ARCHITECTURE\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Skyscrapers & Planetary Urban Grids) in Architecture: Reinforced concrete and structural steel high-rises (up to 40+ stories / \\~400 ft / 120 m), seismic dampening, and sustainable urban infrastructure.",
    "domain_label": "Architecture",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_architecture_lvl_3",
    "category": "society_architecture",
    "name": "Architecture (Level 3: Smart Cities, Arcologies & Orbital Habitats)",
    "level": 3,
    "sphere_key": "society_architecture",
    "description": "Level 3 (Smart Cities, Arcologies & Orbital Habitats) in Architecture: Plasteel pressure domes, rotating orbital stations, smart energy-efficient city grids, and modular prefabricated outposts.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Architecture (Level 3: Smart Cities, Arcologies & Orbital Habitats)\n\n**Category:** SOCIETY ARCHITECTURE\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Smart Cities, Arcologies & Orbital Habitats) in Architecture: Plasteel pressure domes, rotating orbital stations, smart energy-efficient city grids, and modular prefabricated outposts.",
    "domain_label": "Architecture",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_architecture_lvl_4",
    "category": "society_architecture",
    "name": "Architecture (Level 4: Superstructures & Self-Assembling Habitats)",
    "level": 4,
    "sphere_key": "society_architecture",
    "description": "Level 4 (Superstructures & Self-Assembling Habitats) in Architecture: Nanocarbon 500+ story Mega-Cities (\\~5,000+ ft / 1,500+ m), planetoid-scaled orbital super-stations, self-repairing hulls (1 SP/hr), and deep terraforming arcologies.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Architecture (Level 4: Superstructures & Self-Assembling Habitats)\n\n**Category:** SOCIETY ARCHITECTURE\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Superstructures & Self-Assembling Habitats) in Architecture: Nanocarbon 500+ story Mega-Cities (\\~5,000+ ft / 1,500+ m), planetoid-scaled orbital super-stations, self-repairing hulls (1 SP/hr), and deep terraforming arcologies.",
    "domain_label": "Architecture",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_architecture_lvl_5",
    "category": "society_architecture",
    "name": "Architecture (Level 5: Stellar Megastructures)",
    "level": 5,
    "sphere_key": "society_architecture",
    "description": "Level 5 (Stellar Megastructures) in Architecture: Completed Dyson Spheres, Dyson Stellar Rings (Mekan Prime), Ring Worlds, dimensional compression vaults, and stellar-scale engineering.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Architecture (Level 5: Stellar Megastructures)\n\n**Category:** SOCIETY ARCHITECTURE\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Stellar Megastructures) in Architecture: Completed Dyson Spheres, Dyson Stellar Rings (Mekan Prime), Ring Worlds, dimensional compression vaults, and stellar-scale engineering.",
    "domain_label": "Architecture",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_biotechnology_lvl_0",
    "category": "society_biotechnology",
    "name": "Biotechnology (Level 0: Herbalism & Selective Husbandry)",
    "level": 0,
    "sphere_key": "society_biotechnology",
    "description": "Level 0 (Herbalism & Selective Husbandry) in Biotechnology: Poultices, natural botanical remedies, and intuitive animal and crop breeding.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Biotechnology (Level 0: Herbalism & Selective Husbandry)\n\n**Category:** SOCIETY BIOTECHNOLOGY\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Herbalism & Selective Husbandry) in Biotechnology: Poultices, natural botanical remedies, and intuitive animal and crop breeding.",
    "domain_label": "Biotechnology",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_biotechnology_lvl_1",
    "category": "society_biotechnology",
    "name": "Biotechnology (Level 1: Early Pharmacology)",
    "level": 1,
    "sphere_key": "society_biotechnology",
    "description": "Level 1 (Early Pharmacology) in Biotechnology: Anatomical codification, antiseptic chemistry, early vaccines, extracted alkaloids, and hereditary trait-breeding (including early directed lineage selection).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Biotechnology (Level 1: Early Pharmacology)\n\n**Category:** SOCIETY BIOTECHNOLOGY\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Early Pharmacology) in Biotechnology: Anatomical codification, antiseptic chemistry, early vaccines, extracted alkaloids, and hereditary trait-breeding (including early directed lineage selection).",
    "domain_label": "Biotechnology",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_biotechnology_lvl_2",
    "category": "society_biotechnology",
    "name": "Biotechnology (Level 2: Early Biotech & Genomic Sequencing)",
    "level": 2,
    "sphere_key": "society_biotechnology",
    "description": "Level 2 (Early Biotech & Genomic Sequencing) in Biotechnology: 3D-printed biological tissue scaffolds, DNA sequencing, focused molecular medicine, and early nanomedicine vectors.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Biotechnology (Level 2: Early Biotech & Genomic Sequencing)\n\n**Category:** SOCIETY BIOTECHNOLOGY\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Early Biotech & Genomic Sequencing) in Biotechnology: 3D-printed biological tissue scaffolds, DNA sequencing, focused molecular medicine, and early nanomedicine vectors.",
    "domain_label": "Biotechnology",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_biotechnology_lvl_3",
    "category": "society_biotechnology",
    "name": "Biotechnology (Level 3: Genetic Engineering & Adaptive Bio-Tech)",
    "level": 3,
    "sphere_key": "society_biotechnology",
    "description": "Level 3 (Genetic Engineering & Adaptive Bio-Tech) in Biotechnology: Vat-cloned replacement organs, century-plus longevity treatments, symbiotic grafts, and basic self-healing living machinery.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Biotechnology (Level 3: Genetic Engineering & Adaptive Bio-Tech)\n\n**Category:** SOCIETY BIOTECHNOLOGY\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Genetic Engineering & Adaptive Bio-Tech) in Biotechnology: Vat-cloned replacement organs, century-plus longevity treatments, symbiotic grafts, and basic self-healing living machinery.",
    "domain_label": "Biotechnology",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_biotechnology_lvl_4",
    "category": "society_biotechnology",
    "name": "Biotechnology (Level 4: Gene Editing & Living Machinery)",
    "level": 4,
    "sphere_key": "society_biotechnology",
    "description": "Level 4 (Gene Editing & Living Machinery) in Biotechnology: Programmable bioware (Biological Augmentations), amniotic vat-grown vehicles and structures (Kitin Collective, Auluran Clans, and Davae bio-craft), enhanced genetic tailoring, and seamless bio-integration.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Biotechnology (Level 4: Gene Editing & Living Machinery)\n\n**Category:** SOCIETY BIOTECHNOLOGY\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Gene Editing & Living Machinery) in Biotechnology: Programmable bioware (Biological Augmentations), amniotic vat-grown vehicles and structures (Kitin Collective, Auluran Clans, and Davae bio-craft), enhanced genetic tailoring, and seamless bio-integration.",
    "domain_label": "Biotechnology",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_biotechnology_lvl_5",
    "category": "society_biotechnology",
    "name": "Biotechnology (Level 5: Advanced Nanobiotechnology & Retro-Genetics)",
    "level": 5,
    "sphere_key": "society_biotechnology",
    "description": "Level 5 (Advanced Nanobiotechnology & Retro-Genetics) in Biotechnology: Thought-responsive morphic bio-equipment, clinical immortality via trans-organic digital consciousness transfer, and instantaneous retro-genetic reengineering rewriting living DNA in minutes.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Biotechnology (Level 5: Advanced Nanobiotechnology & Retro-Genetics)\n\n**Category:** SOCIETY BIOTECHNOLOGY\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Advanced Nanobiotechnology & Retro-Genetics) in Biotechnology: Thought-responsive morphic bio-equipment, clinical immortality via trans-organic digital consciousness transfer, and instantaneous retro-genetic reengineering rewriting living DNA in minutes.",
    "domain_label": "Biotechnology",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_commerce_lvl_0",
    "category": "society_commerce",
    "name": "Commerce & Exchange (Level 0: Barter Systems)",
    "level": 0,
    "sphere_key": "society_commerce",
    "description": "Level 0 (Barter Systems) in Commerce & Exchange: Direct exchange of food, hides, livestock, and worked stone or metal across local kinship and tribal trade networks.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Commerce & Exchange (Level 0: Barter Systems)\n\n**Category:** SOCIETY COMMERCE\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Barter Systems) in Commerce & Exchange: Direct exchange of food, hides, livestock, and worked stone or metal across local kinship and tribal trade networks.",
    "domain_label": "Commerce & Exchange",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_commerce_lvl_1",
    "category": "society_commerce",
    "name": "Commerce & Exchange (Level 1: Precious-Metal Currency & Banking)",
    "level": 1,
    "sphere_key": "society_commerce",
    "description": "Level 1 (Precious-Metal Currency & Banking) in Commerce & Exchange: Standardized gold and silver coinage, double-entry bookkeeping, merchant guilds, joint-stock fleets, and early central banks.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Commerce & Exchange (Level 1: Precious-Metal Currency & Banking)\n\n**Category:** SOCIETY COMMERCE\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Precious-Metal Currency & Banking) in Commerce & Exchange: Standardized gold and silver coinage, double-entry bookkeeping, merchant guilds, joint-stock fleets, and early central banks.",
    "domain_label": "Commerce & Exchange",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_commerce_lvl_2",
    "category": "society_commerce",
    "name": "Commerce & Exchange (Level 2: Planetary Digital Financial Systems)",
    "level": 2,
    "sphere_key": "society_commerce",
    "description": "Level 2 (Planetary Digital Financial Systems) in Commerce & Exchange: Fiat currencies, instantaneous planetary electronic banking, stock and commodity exchanges, and globalized supply chains.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Commerce & Exchange (Level 2: Planetary Digital Financial Systems)\n\n**Category:** SOCIETY COMMERCE\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Planetary Digital Financial Systems) in Commerce & Exchange: Fiat currencies, instantaneous planetary electronic banking, stock and commodity exchanges, and globalized supply chains.",
    "domain_label": "Commerce & Exchange",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_commerce_lvl_3",
    "category": "society_commerce",
    "name": "Commerce & Exchange (Level 3: Interstellar Digital Credit Clearinghouses)",
    "level": 3,
    "sphere_key": "society_commerce",
    "description": "Level 3 (Interstellar Digital Credit Clearinghouses) in Commerce & Exchange: System-wide cryptographic ledgers and Jump-Gate FTL clearinghouses standardizing trade in Galactic Credits (Cr).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Commerce & Exchange (Level 3: Interstellar Digital Credit Clearinghouses)\n\n**Category:** SOCIETY COMMERCE\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Interstellar Digital Credit Clearinghouses) in Commerce & Exchange: System-wide cryptographic ledgers and Jump-Gate FTL clearinghouses standardizing trade in Galactic Credits (Cr).",
    "domain_label": "Commerce & Exchange",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_commerce_lvl_4",
    "category": "society_commerce",
    "name": "Commerce & Exchange (Level 4: Advanced Interstellar Mesh Economies)",
    "level": 4,
    "sphere_key": "society_commerce",
    "description": "Level 4 (Advanced Interstellar Mesh Economies) in Commerce & Exchange: Real-time tachyon and mnemonic subscription-reality ledgers, decentralized sector-wide financial meshes, and Aetherite-backed reserve clearing.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Commerce & Exchange (Level 4: Advanced Interstellar Mesh Economies)\n\n**Category:** SOCIETY COMMERCE\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Advanced Interstellar Mesh Economies) in Commerce & Exchange: Real-time tachyon and mnemonic subscription-reality ledgers, decentralized sector-wide financial meshes, and Aetherite-backed reserve clearing.",
    "domain_label": "Commerce & Exchange",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_commerce_lvl_5",
    "category": "society_commerce",
    "name": "Commerce & Exchange (Level 5: Post-Scarcity Allocation)",
    "level": 5,
    "sphere_key": "society_commerce",
    "description": "Level 5 (Post-Scarcity Allocation) in Commerce & Exchange: Base Substance Interchange renders material scarcity and conventional currency obsolete within TL 5 collectives; internal exchange revolves around zero-point energy quotas, computational priority, exotic relics, and consensus prestige.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Commerce & Exchange (Level 5: Post-Scarcity Allocation)\n\n**Category:** SOCIETY COMMERCE\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Post-Scarcity Allocation) in Commerce & Exchange: Base Substance Interchange renders material scarcity and conventional currency obsolete within TL 5 collectives; internal exchange revolves around zero-point energy quotas, computational priority, exotic relics, and consensus prestige.",
    "domain_label": "Commerce & Exchange",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_communication_lvl_0",
    "category": "society_communication",
    "name": "Communication (Level 0: Verbal Speech & Pictograms)",
    "level": 0,
    "sphere_key": "society_communication",
    "description": "Level 0 (Verbal Speech & Pictograms) in Communication: Spoken dialects, drum and smoke relays, knotted cords, and painted or carved pictograms.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Communication (Level 0: Verbal Speech & Pictograms)\n\n**Category:** SOCIETY COMMUNICATION\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Verbal Speech & Pictograms) in Communication: Spoken dialects, drum and smoke relays, knotted cords, and painted or carved pictograms.",
    "domain_label": "Communication",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_communication_lvl_1",
    "category": "society_communication",
    "name": "Communication (Level 1: Published Print & Electromechanical Signaling)",
    "level": 1,
    "sphere_key": "society_communication",
    "description": "Level 1 (Published Print & Electromechanical Signaling) in Communication: Written alphabets, movable-type printing presses, optical semaphore towers, wired telegraphs, and early analog telephones.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Communication (Level 1: Published Print & Electromechanical Signaling)\n\n**Category:** SOCIETY COMMUNICATION\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Published Print & Electromechanical Signaling) in Communication: Written alphabets, movable-type printing presses, optical semaphore towers, wired telegraphs, and early analog telephones.",
    "domain_label": "Communication",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_communication_lvl_2",
    "category": "society_communication",
    "name": "Communication (Level 2: Planetary Digital Networks)",
    "level": 2,
    "sphere_key": "society_communication",
    "description": "Level 2 (Planetary Digital Networks) in Communication: Audio/video radio broadcast, flatvid television, cellular networks, fiber-optic planetary internet, and geostationary communication satellites.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Communication (Level 2: Planetary Digital Networks)\n\n**Category:** SOCIETY COMMUNICATION\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Planetary Digital Networks) in Communication: Audio/video radio broadcast, flatvid television, cellular networks, fiber-optic planetary internet, and geostationary communication satellites.",
    "domain_label": "Communication",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_communication_lvl_3",
    "category": "society_communication",
    "name": "Communication (Level 3: Holographic & FTL Gate Relays)",
    "level": 3,
    "sphere_key": "society_communication",
    "description": "Level 3 (Holographic & FTL Gate Relays) in Communication: Full-color 3D Holographic Transceivers, system-wide laser and quantum comm-meshes, and FTL Jump-Gate data couriers and relays.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Communication (Level 3: Holographic & FTL Gate Relays)\n\n**Category:** SOCIETY COMMUNICATION\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Holographic & FTL Gate Relays) in Communication: Full-color 3D Holographic Transceivers, system-wide laser and quantum comm-meshes, and FTL Jump-Gate data couriers and relays.",
    "domain_label": "Communication",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_communication_lvl_4",
    "category": "society_communication",
    "name": "Communication (Level 4: Mnemonic & Hyper-FTL Transceivers)",
    "level": 4,
    "sphere_key": "society_communication",
    "description": "Level 4 (Mnemonic & Hyper-FTL Transceivers) in Communication: Direct thought-to-thought technological communication via Mnemonic Transceivers and sector-spanning tachyon-pulse and micro-wormhole FTL arrays.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Communication (Level 4: Mnemonic & Hyper-FTL Transceivers)\n\n**Category:** SOCIETY COMMUNICATION\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Mnemonic & Hyper-FTL Transceivers) in Communication: Direct thought-to-thought technological communication via Mnemonic Transceivers and sector-spanning tachyon-pulse and micro-wormhole FTL arrays.",
    "domain_label": "Communication",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_communication_lvl_5",
    "category": "society_communication",
    "name": "Communication (Level 5: Quantum Signaller)",
    "level": 5,
    "sphere_key": "society_communication",
    "description": "Level 5 (Quantum Signaller) in Communication: Instantaneous, unjammable real-time galactic communication via paired quantum entanglement (Zero Latency across any distance).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Communication (Level 5: Quantum Signaller)\n\n**Category:** SOCIETY COMMUNICATION\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Quantum Signaller) in Communication: Instantaneous, unjammable real-time galactic communication via paired quantum entanglement (Zero Latency across any distance).",
    "domain_label": "Communication",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_computation_lvl_0",
    "category": "society_computation",
    "sphere_key": "society_computation",
    "domain_label": "Computation & Processing",
    "name": "Computation & Processing (Level 0: Abacus, Counting Rods & Mechanical Tables)",
    "level": 0,
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "description": "Level 0 (Abacus, Counting Rods & Mechanical Tables) in Computation & Processing: Manual counting tokens, tide tables, astronomical calendars, and deterministic clockwork cam calculators with zero electronic processing.",
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Computation & Processing (Level 0: Abacus, Counting Rods & Mechanical Tables)\n\n**Category:** SOCIETY COMPUTATION\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Abacus, Counting Rods & Mechanical Tables) in Computation & Processing: Manual counting tokens, tide tables, astronomical calendars, and deterministic clockwork cam calculators with zero electronic processing."
  },
  {
    "id": "society_computation_lvl_1",
    "category": "society_computation",
    "sphere_key": "society_computation",
    "domain_label": "Computation & Processing",
    "name": "Computation & Processing (Level 1: Electro-Mechanical Tabulators & Relay Logic)",
    "level": 1,
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "description": "Level 1 (Electro-Mechanical Tabulators & Relay Logic) in Computation & Processing: Punched-card electromechanical sorters, vacuum-tube analog differential analyzers, and fixed wired-relay industrial controllers.",
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Computation & Processing (Level 1: Electro-Mechanical Tabulators & Relay Logic)\n\n**Category:** SOCIETY COMPUTATION\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Electro-Mechanical Tabulators & Relay Logic) in Computation & Processing: Punched-card electromechanical sorters, vacuum-tube analog differential analyzers, and fixed wired-relay industrial controllers."
  },
  {
    "id": "society_computation_lvl_2",
    "category": "society_computation",
    "sphere_key": "society_computation",
    "domain_label": "Computation & Processing",
    "name": "Computation & Processing (Level 2: Solid-State Microprocessors & Digital Grids)",
    "level": 2,
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "description": "Level 2 (Solid-State Microprocessors & Digital Grids) in Computation & Processing: Silicon integrated circuits, PR 0 Automata microcontrollers, personal terminals, fiber networks, and early neural pattern models.",
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Computation & Processing (Level 2: Solid-State Microprocessors & Digital Grids)\n\n**Category:** SOCIETY COMPUTATION\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Solid-State Microprocessors & Digital Grids) in Computation & Processing: Silicon integrated circuits, PR 0 Automata microcontrollers, personal terminals, fiber networks, and early neural pattern models."
  },
  {
    "id": "society_computation_lvl_3",
    "category": "society_computation",
    "sphere_key": "society_computation",
    "domain_label": "Computation & Processing",
    "name": "Computation & Processing (Level 3: Quantum Co-Processors & Algorithmic Cores)",
    "level": 3,
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "description": "Level 3 (Quantum Co-Processors & Algorithmic Cores) in Computation & Processing: PR 1 Algorithmic Automata processors, compact holographic cyberdecks, encrypted FTL Gate routers, and tactical targeting consoles (INT Transposed base).",
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Computation & Processing (Level 3: Quantum Co-Processors & Algorithmic Cores)\n\n**Category:** SOCIETY COMPUTATION\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Quantum Co-Processors & Algorithmic Cores) in Computation & Processing: PR 1 Algorithmic Automata processors, compact holographic cyberdecks, encrypted FTL Gate routers, and tactical targeting consoles (INT Transposed base)."
  },
  {
    "id": "society_computation_lvl_4",
    "category": "society_computation",
    "sphere_key": "society_computation",
    "domain_label": "Computation & Processing",
    "name": "Computation & Processing (Level 4: Neural-Linked Photonic & Mnemonic Matrices)",
    "level": 4,
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "description": "Level 4 (Neural-Linked Photonic & Mnemonic Matrices) in Computation & Processing: PR 2 Heuristic Automata and wireless neural BCI decks powering cortical backups, Aetherite logic gates, and multi-domain planetary meshes.",
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Computation & Processing (Level 4: Neural-Linked Photonic & Mnemonic Matrices)\n\n**Category:** SOCIETY COMPUTATION\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Neural-Linked Photonic & Mnemonic Matrices) in Computation & Processing: PR 2 Heuristic Automata and wireless neural BCI decks powering cortical backups, Aetherite logic gates, and multi-domain planetary meshes."
  },
  {
    "id": "society_computation_lvl_5",
    "category": "society_computation",
    "sphere_key": "society_computation",
    "domain_label": "Computation & Processing",
    "name": "Computation & Processing (Level 5: Zero-Latency Quantum & Matrioshka Substrates)",
    "level": 5,
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "description": "Level 5 (Zero-Latency Quantum & Matrioshka Substrates) in Computation & Processing: PR 4 Sovereign Persona cores and Polymatter quantum computation lattices running interstellar consensus networks at near-zero latency.",
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Computation & Processing (Level 5: Zero-Latency Quantum & Matrioshka Substrates)\n\n**Category:** SOCIETY COMPUTATION\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Zero-Latency Quantum & Matrioshka Substrates) in Computation & Processing: PR 4 Sovereign Persona cores and Polymatter quantum computation lattices running interstellar consensus networks at near-zero latency."
  },
  {
    "id": "society_devices_lvl_0",
    "category": "society_devices",
    "name": "Devices & Electronics (Level 0: Simple Mechanical Implements)",
    "level": 0,
    "sphere_key": "society_devices",
    "description": "Level 0 (Simple Mechanical Implements) in Devices & Electronics: Levers, wedges, inclined planes, pulleys, hand-looms, and wheels (TL 0+ intricate gear-driven clockwork).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Devices & Electronics (Level 0: Simple Mechanical Implements)\n\n**Category:** SOCIETY DEVICES\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Simple Mechanical Implements) in Devices & Electronics: Levers, wedges, inclined planes, pulleys, hand-looms, and wheels (TL 0+ intricate gear-driven clockwork).",
    "domain_label": "Devices & Electronics",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_devices_lvl_1",
    "category": "society_devices",
    "name": "Devices & Electronics (Level 1: Steam & Early Electromechanical Devices)",
    "level": 1,
    "sphere_key": "society_devices",
    "description": "Level 1 (Steam & Early Electromechanical Devices) in Devices & Electronics: Pressurized steam actuators, mechanical calculators, direct-current and alternating-current electric motors, and vacuum-tube instruments.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Devices & Electronics (Level 1: Steam & Early Electromechanical Devices)\n\n**Category:** SOCIETY DEVICES\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Steam & Early Electromechanical Devices) in Devices & Electronics: Pressurized steam actuators, mechanical calculators, direct-current and alternating-current electric motors, and vacuum-tube instruments.",
    "domain_label": "Devices & Electronics",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_devices_lvl_2",
    "category": "society_devices",
    "name": "Devices & Electronics (Level 2: Solid-State Integrated Circuits)",
    "level": 2,
    "sphere_key": "society_devices",
    "description": "Level 2 (Solid-State Integrated Circuits) in Devices & Electronics: Silicon microprocessors, personal computers, handheld smart-comms, digital cameras, and portable battery electronics.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Devices & Electronics (Level 2: Solid-State Integrated Circuits)\n\n**Category:** SOCIETY DEVICES\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Solid-State Integrated Circuits) in Devices & Electronics: Silicon microprocessors, personal computers, handheld smart-comms, digital cameras, and portable battery electronics.",
    "domain_label": "Devices & Electronics",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_devices_lvl_3",
    "category": "society_devices",
    "name": "Devices & Electronics (Level 3: Modular Robotics & Quantum Devices)",
    "level": 3,
    "sphere_key": "society_devices",
    "description": "Level 3 (Modular Robotics & Quantum Devices) in Devices & Electronics: Multi-socket Modular personal gear, autonomous utility drones, holographic wrist-comps, and portable quantum processors.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Devices & Electronics (Level 3: Modular Robotics & Quantum Devices)\n\n**Category:** SOCIETY DEVICES\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Modular Robotics & Quantum Devices) in Devices & Electronics: Multi-socket Modular personal gear, autonomous utility drones, holographic wrist-comps, and portable quantum processors.",
    "domain_label": "Devices & Electronics",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_devices_lvl_4",
    "category": "society_devices",
    "name": "Devices & Electronics (Level 4: Brain-Computer Interfaces & Picotech Canisters)",
    "level": 4,
    "sphere_key": "society_devices",
    "description": "Level 4 (Brain-Computer Interfaces & Picotech Canisters) in Devices & Electronics: Wireless neural-linked tools, programmable matter morphic canisters (3+ Blueprints), and molecular micro-machines.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Devices & Electronics (Level 4: Brain-Computer Interfaces & Picotech Canisters)\n\n**Category:** SOCIETY DEVICES\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Brain-Computer Interfaces & Picotech Canisters) in Devices & Electronics: Wireless neural-linked tools, programmable matter morphic canisters (3+ Blueprints), and molecular micro-machines.",
    "domain_label": "Devices & Electronics",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_devices_lvl_5",
    "category": "society_devices",
    "name": "Devices & Electronics (Level 5: Holophotonic Projected Multi-Tools)",
    "level": 5,
    "sphere_key": "society_devices",
    "description": "Level 5 (Holophotonic Projected Multi-Tools) in Devices & Electronics: Weightless Fine emitters (0 Sockets when inactive) projecting solid-light tools, instruments, and shelters on demand from an unlimited internal library.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Devices & Electronics (Level 5: Holophotonic Projected Multi-Tools)\n\n**Category:** SOCIETY DEVICES\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Holophotonic Projected Multi-Tools) in Devices & Electronics: Weightless Fine emitters (0 Sockets when inactive) projecting solid-light tools, instruments, and shelters on demand from an unlimited internal library.",
    "domain_label": "Devices & Electronics",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_education_lvl_0",
    "category": "society_education",
    "name": "Education (Level 0: Oral Tradition & Kinship Apprenticeship (+10 SR Civilizational Baseline — 5 Skills +2))",
    "level": 0,
    "sphere_key": "society_education",
    "description": "Level 0 (Oral Tradition & Kinship Apprenticeship (+10 SR Civilizational Baseline — 5 Skills +2)) in Education: Hands-on survival mentoring, elders' oral lore, and rite-of-passage trials.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Education (Level 0: Oral Tradition & Kinship Apprenticeship (+10 SR Civilizational Baseline — 5 Skills +2))\n\n**Category:** SOCIETY EDUCATION\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Oral Tradition & Kinship Apprenticeship (+10 SR Civilizational Baseline — 5 Skills +2)) in Education: Hands-on survival mentoring, elders' oral lore, and rite-of-passage trials.",
    "domain_label": "Education",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_education_lvl_1",
    "category": "society_education",
    "name": "Education (Level 1: Guild Apprenticeships, Civic Academies & Print Universities (+10 SR Civilizational Baseline — 5 Skills +2))",
    "level": 1,
    "sphere_key": "society_education",
    "description": "Level 1 (Guild Apprenticeships, Civic Academies & Print Universities (+10 SR Civilizational Baseline — 5 Skills +2)) in Education: Craft guilds, secular civic academies alongside classical and monastic universities (LAW-37), printed textbooks, and public literacy campaigns.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Education (Level 1: Guild Apprenticeships, Civic Academies & Print Universities (+10 SR Civilizational Baseline — 5 Skills +2))\n\n**Category:** SOCIETY EDUCATION\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Guild Apprenticeships, Civic Academies & Print Universities (+10 SR Civilizational Baseline — 5 Skills +2)) in Education: Craft guilds, secular civic academies alongside classical and monastic universities (LAW-37), printed textbooks, and public literacy campaigns.",
    "domain_label": "Education",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_education_lvl_2",
    "category": "society_education",
    "name": "Education (Level 2: Universal Public Schooling & Digital Universities (+20 SR Civilizational Baseline — 10 Skills +2))",
    "level": 2,
    "sphere_key": "society_education",
    "description": "Level 2 (Universal Public Schooling & Digital Universities (+20 SR Civilizational Baseline — 10 Skills +2)) in Education: Standardized primary and secondary curricula, research universities, and planetary digital e-learning.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Education (Level 2: Universal Public Schooling & Digital Universities (+20 SR Civilizational Baseline — 10 Skills +2))\n\n**Category:** SOCIETY EDUCATION\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Universal Public Schooling & Digital Universities (+20 SR Civilizational Baseline — 10 Skills +2)) in Education: Standardized primary and secondary curricula, research universities, and planetary digital e-learning.",
    "domain_label": "Education",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_education_lvl_3",
    "category": "society_education",
    "name": "Education (Level 3: Interstellar Holo-Academies & Sim-Rigs (+30 SR Civilizational Baseline — 10 Skills +3))",
    "level": 3,
    "sphere_key": "society_education",
    "description": "Level 3 (Interstellar Holo-Academies & Sim-Rigs (+30 SR Civilizational Baseline — 10 Skills +3)) in Education: Immersive AR/VR flight and technical simulators, cross-species linguistic databases, and zero baseline skill-category restrictions.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Education (Level 3: Interstellar Holo-Academies & Sim-Rigs (+30 SR Civilizational Baseline — 10 Skills +3))\n\n**Category:** SOCIETY EDUCATION\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Interstellar Holo-Academies & Sim-Rigs (+30 SR Civilizational Baseline — 10 Skills +3)) in Education: Immersive AR/VR flight and technical simulators, cross-species linguistic databases, and zero baseline skill-category restrictions.",
    "domain_label": "Education",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_education_lvl_4",
    "category": "society_education",
    "name": "Education (Level 4: AI-Tutored & Mnemonic Accelerated Pedagogy (+40 SR Civilizational Baseline — 10 Skills +4))",
    "level": 4,
    "sphere_key": "society_education",
    "description": "Level 4 (AI-Tutored & Mnemonic Accelerated Pedagogy (+40 SR Civilizational Baseline — 10 Skills +4)) in Education: Personalized non-sapient PR 2 Heuristic AI tutors (and PR 3 AGI academic savants per RIP-095), holophotonic training chambers, and mnemonic neural-pathway conditioning.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Education (Level 4: AI-Tutored & Mnemonic Accelerated Pedagogy (+40 SR Civilizational Baseline — 10 Skills +4))\n\n**Category:** SOCIETY EDUCATION\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (AI-Tutored & Mnemonic Accelerated Pedagogy (+40 SR Civilizational Baseline — 10 Skills +4)) in Education: Personalized non-sapient PR 2 Heuristic AI tutors (and PR 3 AGI academic savants per RIP-095), holophotonic training chambers, and mnemonic neural-pathway conditioning.",
    "domain_label": "Education",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_education_lvl_5",
    "category": "society_education",
    "name": "Education (Level 5: Direct Cognitive Matrix Synthesis (+50 SR Civilizational Baseline — 10 Skills +5))",
    "level": 5,
    "sphere_key": "society_education",
    "description": "Level 5 (Direct Cognitive Matrix Synthesis (+50 SR Civilizational Baseline — 10 Skills +5)) in Education: Instantaneous skill-schema comprehension and shared collective archives (BASTION and Mekan Collective consensus lattices).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Education (Level 5: Direct Cognitive Matrix Synthesis (+50 SR Civilizational Baseline — 10 Skills +5))\n\n**Category:** SOCIETY EDUCATION\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Direct Cognitive Matrix Synthesis (+50 SR Civilizational Baseline — 10 Skills +5)) in Education: Instantaneous skill-schema comprehension and shared collective archives (BASTION and Mekan Collective consensus lattices).",
    "domain_label": "Education",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_energy_lvl_0",
    "category": "society_energy",
    "name": "Energy (Level 0: Biomass & Ambient Elements)",
    "level": 0,
    "sphere_key": "society_energy",
    "description": "Level 0 (Biomass & Ambient Elements) in Energy: Sapient and animal muscle, wood and peat fires, wind sails, and river waterwheels.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy (Level 0: Biomass & Ambient Elements)\n\n**Category:** SOCIETY ENERGY\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Biomass & Ambient Elements) in Energy: Sapient and animal muscle, wood and peat fires, wind sails, and river waterwheels.",
    "domain_label": "Energy",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_energy_lvl_1",
    "category": "society_energy",
    "name": "Energy (Level 1: Fossil Fuels & Steam)",
    "level": 1,
    "sphere_key": "society_energy",
    "description": "Level 1 (Fossil Fuels & Steam) in Energy: Mined coal, pressurized steam boilers, rendered oils and kerosene, natural gas, and early petroleum combustion.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy (Level 1: Fossil Fuels & Steam)\n\n**Category:** SOCIETY ENERGY\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Fossil Fuels & Steam) in Energy: Mined coal, pressurized steam boilers, rendered oils and kerosene, natural gas, and early petroleum combustion.",
    "domain_label": "Energy",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_energy_lvl_2",
    "category": "society_energy",
    "name": "Energy (Level 2: Nuclear Fission & Renewables)",
    "level": 2,
    "sphere_key": "society_energy",
    "description": "Level 2 (Nuclear Fission & Renewables) in Energy: Uranium and plutonium fission plants, refined hydrocarbons, hydroelectric dams, and utility-scale solar and wind arrays.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy (Level 2: Nuclear Fission & Renewables)\n\n**Category:** SOCIETY ENERGY\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Nuclear Fission & Renewables) in Energy: Uranium and plutonium fission plants, refined hydrocarbons, hydroelectric dams, and utility-scale solar and wind arrays.",
    "domain_label": "Energy",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_energy_lvl_3",
    "category": "society_energy",
    "name": "Energy (Level 3: Micro-Fusion & High-Density Fuel Cells)",
    "level": 3,
    "sphere_key": "society_energy",
    "description": "Level 3 (Micro-Fusion & High-Density Fuel Cells) in Energy: Compact Helium-3 and Thorium fusion cores, superconducting energy rings, and portable high-yield hydrogen cells.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy (Level 3: Micro-Fusion & High-Density Fuel Cells)\n\n**Category:** SOCIETY ENERGY\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Micro-Fusion & High-Density Fuel Cells) in Energy: Compact Helium-3 and Thorium fusion cores, superconducting energy rings, and portable high-yield hydrogen cells.",
    "domain_label": "Energy",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_energy_lvl_4",
    "category": "society_energy",
    "name": "Energy (Level 4: Antimatter, Kinetic Force & Aetherite)",
    "level": 4,
    "sphere_key": "society_energy",
    "description": "Level 4 (Antimatter, Kinetic Force & Aetherite) in Energy: Magnetic-bottle antimatter reactors, muon-catalyzed cold fusion, kinetic force-wave harvesters, and refined Aetherite crystal cores (\\~1.8 x 10^17 J/kg; Aetherium & Aetherite).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy (Level 4: Antimatter, Kinetic Force & Aetherite)\n\n**Category:** SOCIETY ENERGY\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Antimatter, Kinetic Force & Aetherite) in Energy: Magnetic-bottle antimatter reactors, muon-catalyzed cold fusion, kinetic force-wave harvesters, and refined Aetherite crystal cores (\\~1.8 x 10^17 J/kg; Aetherium & Aetherite).",
    "domain_label": "Energy",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_energy_lvl_5",
    "category": "society_energy",
    "name": "Energy (Level 5: Zero-Point Vacuum & Dimensional Siphons)",
    "level": 5,
    "sphere_key": "society_energy",
    "description": "Level 5 (Zero-Point Vacuum & Dimensional Siphons) in Energy: Harvesting the quantum vacuum potential energy of spacetime itself, dark-energy grids, and stellar Dyson harvesters.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Energy (Level 5: Zero-Point Vacuum & Dimensional Siphons)\n\n**Category:** SOCIETY ENERGY\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Zero-Point Vacuum & Dimensional Siphons) in Energy: Harvesting the quantum vacuum potential energy of spacetime itself, dark-energy grids, and stellar Dyson harvesters.",
    "domain_label": "Energy",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_manufacturing_lvl_0",
    "category": "society_manufacturing",
    "name": "Manufacturing (Level 0: Handmade Artisanal Craft (Tier 0 Tools — x1 PP Multiplier))",
    "level": 0,
    "sphere_key": "society_manufacturing",
    "description": "Level 0 (Handmade Artisanal Craft (Tier 0 Tools — x1 PP Multiplier)) in Manufacturing: Individual smithing, carving, weaving, and pottery shaped entirely by hand.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Manufacturing (Level 0: Handmade Artisanal Craft (Tier 0 Tools — x1 PP Multiplier))\n\n**Category:** SOCIETY MANUFACTURING\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Handmade Artisanal Craft (Tier 0 Tools — x1 PP Multiplier)) in Manufacturing: Individual smithing, carving, weaving, and pottery shaped entirely by hand.",
    "domain_label": "Manufacturing",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_manufacturing_lvl_1",
    "category": "society_manufacturing",
    "name": "Manufacturing (Level 1: Foundry & Machine-Lathe Production (Tier 1 Tools — x10 PP Multiplier))",
    "level": 1,
    "sphere_key": "society_manufacturing",
    "description": "Level 1 (Foundry & Machine-Lathe Production (Tier 1 Tools — x10 PP Multiplier)) in Manufacturing: Blast furnaces, drop hammers, interchangeable jigs, and early moving assembly lines.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Manufacturing (Level 1: Foundry & Machine-Lathe Production (Tier 1 Tools — x10 PP Multiplier))\n\n**Category:** SOCIETY MANUFACTURING\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Foundry & Machine-Lathe Production (Tier 1 Tools — x10 PP Multiplier)) in Manufacturing: Blast furnaces, drop hammers, interchangeable jigs, and early moving assembly lines.",
    "domain_label": "Manufacturing",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_manufacturing_lvl_2",
    "category": "society_manufacturing",
    "name": "Manufacturing (Level 2: Mass Industrialization & 3D Printing (Tier 2 Tools — x50 PP Multiplier))",
    "level": 2,
    "sphere_key": "society_manufacturing",
    "description": "Level 2 (Mass Industrialization & 3D Printing (Tier 2 Tools — x50 PP Multiplier)) in Manufacturing: Computer-numerical-control machining, robotic weld-lines, and polymer or sintered-metal additive printing.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Manufacturing (Level 2: Mass Industrialization & 3D Printing (Tier 2 Tools — x50 PP Multiplier))\n\n**Category:** SOCIETY MANUFACTURING\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Mass Industrialization & 3D Printing (Tier 2 Tools — x50 PP Multiplier)) in Manufacturing: Computer-numerical-control machining, robotic weld-lines, and polymer or sintered-metal additive printing.",
    "domain_label": "Manufacturing",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_manufacturing_lvl_3",
    "category": "society_manufacturing",
    "name": "Manufacturing (Level 3: Automated Factories & Constructor Swarms (Tier 3 Tools — x200 PP Multiplier; Minimum 10-Worker Pool))",
    "level": 3,
    "sphere_key": "society_manufacturing",
    "description": "Level 3 (Automated Factories & Constructor Swarms (Tier 3 Tools — x200 PP Multiplier; Minimum 10-Worker Pool)) in Manufacturing: Shape-memory fabrication, orbital micro-gravity foundries, constructor drones, and compact shipboard fabricators (solitary crafters operating without a 10-worker pool cap at Vocation Skill Rank x 100 PP/day).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Manufacturing (Level 3: Automated Factories & Constructor Swarms (Tier 3 Tools — x200 PP Multiplier; Minimum 10-Worker Pool))\n\n**Category:** SOCIETY MANUFACTURING\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Automated Factories & Constructor Swarms (Tier 3 Tools — x200 PP Multiplier; Minimum 10-Worker Pool)) in Manufacturing: Shape-memory fabrication, orbital micro-gravity foundries, constructor drones, and compact shipboard fabricators (solitary crafters operating without a 10-worker pool cap at Vocation Skill Rank x 100 PP/day).",
    "domain_label": "Manufacturing",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_manufacturing_lvl_4",
    "category": "society_manufacturing",
    "name": "Manufacturing (Level 4: Nanoforges & Amniotic Bio-Cultivation (Tier 4 Tools — x1,000 PP Multiplier))",
    "level": 4,
    "sphere_key": "society_manufacturing",
    "description": "Level 4 (Nanoforges & Amniotic Bio-Cultivation (Tier 4 Tools — x1,000 PP Multiplier)) in Manufacturing: Atomic-precision picotech and nanotech molecular nanoforges alongside rapid-growth biological cultivation vats.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Manufacturing (Level 4: Nanoforges & Amniotic Bio-Cultivation (Tier 4 Tools — x1,000 PP Multiplier))\n\n**Category:** SOCIETY MANUFACTURING\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Nanoforges & Amniotic Bio-Cultivation (Tier 4 Tools — x1,000 PP Multiplier)) in Manufacturing: Atomic-precision picotech and nanotech molecular nanoforges alongside rapid-growth biological cultivation vats.",
    "domain_label": "Manufacturing",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_manufacturing_lvl_5",
    "category": "society_manufacturing",
    "name": "Manufacturing (Level 5: Genesis Looms & Matter Replicators (Tier 5 Tools — x5,000 PP Multiplier; Minimum 100-Worker Pool))",
    "level": 5,
    "sphere_key": "society_manufacturing",
    "description": "Level 5 (Genesis Looms & Matter Replicators (Tier 5 Tools — x5,000 PP Multiplier; Minimum 100-Worker Pool)) in Manufacturing: Thought-commanded Polymatter Genesis Looms and direct energy-to-matter replication bays (solitary crafters operating without a 100-worker pool cap at Vocation Skill Rank x 100 PP/day).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Manufacturing (Level 5: Genesis Looms & Matter Replicators (Tier 5 Tools — x5,000 PP Multiplier; Minimum 100-Worker Pool))\n\n**Category:** SOCIETY MANUFACTURING\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Genesis Looms & Matter Replicators (Tier 5 Tools — x5,000 PP Multiplier; Minimum 100-Worker Pool)) in Manufacturing: Thought-commanded Polymatter Genesis Looms and direct energy-to-matter replication bays (solitary crafters operating without a 100-worker pool cap at Vocation Skill Rank x 100 PP/day).",
    "domain_label": "Manufacturing",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_materials_lvl_0",
    "category": "society_materials",
    "name": "Materials Science (Level 0: Natural & Early Worked Materials)",
    "level": 0,
    "sphere_key": "society_materials",
    "description": "Level 0 (Natural & Early Worked Materials) in Materials Science: Wood, bone, cured hide, stone, copper, bronze, and bloomery iron (Degrading weapon/armor trait against higher-TL gear).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Materials Science (Level 0: Natural & Early Worked Materials)\n\n**Category:** SOCIETY MATERIALS\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Natural & Early Worked Materials) in Materials Science: Wood, bone, cured hide, stone, copper, bronze, and bloomery iron (Degrading weapon/armor trait against higher-TL gear).",
    "domain_label": "Materials Science",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_materials_lvl_1",
    "category": "society_materials",
    "name": "Materials Science (Level 1: Industrial Alloys & Early Synthetics)",
    "level": 1,
    "sphere_key": "society_materials",
    "description": "Level 1 (Industrial Alloys & Early Synthetics) in Materials Science: Blast-converter and crucible steel, brass, cast iron, cured elastomer rubber, and early cellulose plastics (Heavy trait).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Materials Science (Level 1: Industrial Alloys & Early Synthetics)\n\n**Category:** SOCIETY MATERIALS\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Industrial Alloys & Early Synthetics) in Materials Science: Blast-converter and crucible steel, brass, cast iron, cured elastomer rubber, and early cellulose plastics (Heavy trait).",
    "domain_label": "Materials Science",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_materials_lvl_2",
    "category": "society_materials",
    "name": "Materials Science (Level 2: Advanced Composites & Smart Polymers)",
    "level": 2,
    "sphere_key": "society_materials",
    "description": "Level 2 (Advanced Composites & Smart Polymers) in Materials Science: High-tensile aramid weaves, titanium-ceramic strike plates, carbon fiber, and early nanomaterials (Ballistic Weave trait).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Materials Science (Level 2: Advanced Composites & Smart Polymers)\n\n**Category:** SOCIETY MATERIALS\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Advanced Composites & Smart Polymers) in Materials Science: High-tensile aramid weaves, titanium-ceramic strike plates, carbon fiber, and early nanomaterials (Ballistic Weave trait).",
    "domain_label": "Materials Science",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_materials_lvl_3",
    "category": "society_materials",
    "name": "Materials Science (Level 3: Spacefaring Metamaterials)",
    "level": 3,
    "sphere_key": "society_materials",
    "description": "Level 3 (Spacefaring Metamaterials) in Materials Science: Plasteel, duranium, transparent aluminum, advanced biomaterials, and shape-memory alloys (Modular trait).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Materials Science (Level 3: Spacefaring Metamaterials)\n\n**Category:** SOCIETY MATERIALS\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Spacefaring Metamaterials) in Materials Science: Plasteel, duranium, transparent aluminum, advanced biomaterials, and shape-memory alloys (Modular trait).",
    "domain_label": "Materials Science",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_materials_lvl_4",
    "category": "society_materials",
    "name": "Materials Science (Level 4: Nanocarbon, Picotech & Psycholith)",
    "level": 4,
    "sphere_key": "society_materials",
    "description": "Level 4 (Nanocarbon, Picotech & Psycholith) in Materials Science: Self-assembling carbon lattices, Superatomic Crystals (SACs; Polymatter & Picotech), psycho-reactive Psycholith, and vat-grown heavy chitin (Self-Repairing 1 SP/hr & Massive Damage Immunity).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Materials Science (Level 4: Nanocarbon, Picotech & Psycholith)\n\n**Category:** SOCIETY MATERIALS\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Nanocarbon, Picotech & Psycholith) in Materials Science: Self-assembling carbon lattices, Superatomic Crystals (SACs; Polymatter & Picotech), psycho-reactive Psycholith, and vat-grown heavy chitin (Self-Repairing 1 SP/hr & Massive Damage Immunity).",
    "domain_label": "Materials Science",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_materials_lvl_5",
    "category": "society_materials",
    "name": "Materials Science (Level 5: Polymatter & Holophotonic Lattices)",
    "level": 5,
    "sphere_key": "society_materials",
    "description": "Level 5 (Polymatter & Holophotonic Lattices) in Materials Science: Quantum Wellstone liquid-metal programmable matter and solid hard-light constructs (Morphic / Weightless trait; halves augmentation CP costs and negates 1 Critical Hit per encounter/day).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Materials Science (Level 5: Polymatter & Holophotonic Lattices)\n\n**Category:** SOCIETY MATERIALS\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Polymatter & Holophotonic Lattices) in Materials Science: Quantum Wellstone liquid-metal programmable matter and solid hard-light constructs (Morphic / Weightless trait; halves augmentation CP costs and negates 1 Critical Hit per encounter/day).",
    "domain_label": "Materials Science",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_medicine_lvl_0",
    "category": "society_medicine",
    "name": "Medicine (Level 0: Simple Folk Medicine)",
    "level": 0,
    "sphere_key": "society_medicine",
    "description": "Level 0 (Simple Folk Medicine) in Medicine: Herbalism, splints, cauterization, and traditional midwifery.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medicine (Level 0: Simple Folk Medicine)\n\n**Category:** SOCIETY MEDICINE\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Simple Folk Medicine) in Medicine: Herbalism, splints, cauterization, and traditional midwifery.",
    "domain_label": "Medicine",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_medicine_lvl_1",
    "category": "society_medicine",
    "name": "Medicine (Level 1: Foundational Clinical Medicine)",
    "level": 1,
    "sphere_key": "society_medicine",
    "description": "Level 1 (Foundational Clinical Medicine) in Medicine: Germ theory, anesthesia, sterile surgery, radiography (TL 1+), vaccines, and early synthetic pharmaceuticals.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medicine (Level 1: Foundational Clinical Medicine)\n\n**Category:** SOCIETY MEDICINE\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Foundational Clinical Medicine) in Medicine: Germ theory, anesthesia, sterile surgery, radiography (TL 1+), vaccines, and early synthetic pharmaceuticals.",
    "domain_label": "Medicine",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_medicine_lvl_2",
    "category": "society_medicine",
    "name": "Medicine (Level 2: Focused Medical Sciences)",
    "level": 2,
    "sphere_key": "society_medicine",
    "description": "Level 2 (Focused Medical Sciences) in Medicine: Broad-spectrum antibiotics, antivirals, MRI and PET imaging, microsurgery, pacemakers, and donor organ transplants.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medicine (Level 2: Focused Medical Sciences)\n\n**Category:** SOCIETY MEDICINE\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Focused Medical Sciences) in Medicine: Broad-spectrum antibiotics, antivirals, MRI and PET imaging, microsurgery, pacemakers, and donor organ transplants.",
    "domain_label": "Medicine",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_medicine_lvl_3",
    "category": "society_medicine",
    "name": "Medicine (Level 3: Regenerative Trauma & Cloning)",
    "level": 3,
    "sphere_key": "society_medicine",
    "description": "Level 3 (Regenerative Trauma & Cloning) in Medicine: Trauma nanites, vat-cloned autologous replacement organs, full-limb cybernetic prosthetics, and century-plus anti-senescence regimens.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medicine (Level 3: Regenerative Trauma & Cloning)\n\n**Category:** SOCIETY MEDICINE\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Regenerative Trauma & Cloning) in Medicine: Trauma nanites, vat-cloned autologous replacement organs, full-limb cybernetic prosthetics, and century-plus anti-senescence regimens.",
    "domain_label": "Medicine",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_medicine_lvl_4",
    "category": "society_medicine",
    "name": "Medicine (Level 4: Clinical Immortality)",
    "level": 4,
    "sphere_key": "society_medicine",
    "description": "Level 4 (Clinical Immortality) in Medicine: Autonomous PicoSurgeons, cortical-stack consciousness backup and full-body Re-Sleeving, and preventative genetic tailoring eliminating hereditary disease.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medicine (Level 4: Clinical Immortality)\n\n**Category:** SOCIETY MEDICINE\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Clinical Immortality) in Medicine: Autonomous PicoSurgeons, cortical-stack consciousness backup and full-body Re-Sleeving, and preventative genetic tailoring eliminating hereditary disease.",
    "domain_label": "Medicine",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_medicine_lvl_5",
    "category": "society_medicine",
    "name": "Medicine (Level 5: Retro-Genetic & Quantum Reconstruction)",
    "level": 5,
    "sphere_key": "society_medicine",
    "description": "Level 5 (Retro-Genetic & Quantum Reconstruction) in Medicine: Rebuilding a complete living body from a single surviving cell or restoring a continuously backed-up quantum consciousness engram (negating the standard revivification Karma drain to 0 and -5 Award Points [AP] Debt when restored through an active continuous-backup matrix per LAW-02 & Rule 8).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Medicine (Level 5: Retro-Genetic & Quantum Reconstruction)\n\n**Category:** SOCIETY MEDICINE\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Retro-Genetic & Quantum Reconstruction) in Medicine: Rebuilding a complete living body from a single surviving cell or restoring a continuously backed-up quantum consciousness engram (negating the standard revivification Karma drain to 0 and -5 Award Points [AP] Debt when restored through an active continuous-backup matrix per LAW-02 & Rule 8).",
    "domain_label": "Medicine",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_meta_sciences_lvl_0",
    "category": "society_meta_sciences",
    "sphere_key": "society_meta_sciences",
    "domain_label": "Meta Sciences & Resonance",
    "name": "Meta Sciences & Resonance (Level 0: Folklore, Oral Naturalism & Shamanic Animism)",
    "level": 0,
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "description": "Level 0 (Folklore, Oral Naturalism & Shamanic Animism) in Meta Sciences & Resonance: Oral taboos, contemplative psycho-physical traditions alongside spirit-totem rites (LAW-37), and instinctive uncatalogued wild talents.",
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Meta Sciences & Resonance (Level 0: Folklore, Oral Naturalism & Shamanic Animism)\n\n**Category:** SOCIETY META SCIENCES\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Folklore, Oral Naturalism & Shamanic Animism) in Meta Sciences & Resonance: Oral taboos, contemplative psycho-physical traditions alongside spirit-totem rites (LAW-37), and instinctive uncatalogued wild talents."
  },
  {
    "id": "society_meta_sciences_lvl_1",
    "category": "society_meta_sciences",
    "sphere_key": "society_meta_sciences",
    "domain_label": "Meta Sciences & Resonance",
    "name": "Meta Sciences & Resonance (Level 1: Philosophical Orders, Esoteric Lodges & Early Parapsychology)",
    "level": 1,
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "description": "Level 1 (Philosophical Orders, Esoteric Lodges & Early Parapsychology) in Meta Sciences & Resonance: Codified treatises and grimoires, contemplative philosophical orders alongside esoteric guilds (LAW-37), and early observational parapsychology.",
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Meta Sciences & Resonance (Level 1: Philosophical Orders, Esoteric Lodges & Early Parapsychology)\n\n**Category:** SOCIETY META SCIENCES\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Philosophical Orders, Esoteric Lodges & Early Parapsychology) in Meta Sciences & Resonance: Codified treatises and grimoires, contemplative philosophical orders alongside esoteric guilds (LAW-37), and early observational parapsychology."
  },
  {
    "id": "society_meta_sciences_lvl_2",
    "category": "society_meta_sciences",
    "sphere_key": "society_meta_sciences",
    "domain_label": "Meta Sciences & Resonance",
    "name": "Meta Sciences & Resonance (Level 2: Laboratory Parapsychology)",
    "level": 2,
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "description": "Level 2 (Laboratory Parapsychology) in Meta Sciences & Resonance: Controlled statistical testing, neural/bio-resonance instrumentation, and systematic Resonance categorization.",
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Meta Sciences & Resonance (Level 2: Laboratory Parapsychology)\n\n**Category:** SOCIETY META SCIENCES\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Laboratory Parapsychology) in Meta Sciences & Resonance: Controlled statistical testing, neural/bio-resonance instrumentation, and systematic Resonance categorization."
  },
  {
    "id": "society_meta_sciences_lvl_3",
    "category": "society_meta_sciences",
    "sphere_key": "society_meta_sciences",
    "domain_label": "Meta Sciences & Resonance",
    "name": "Meta Sciences & Resonance (Level 3: Meta-Technology Foundations)",
    "level": 3,
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "description": "Level 3 (Meta-Technology Foundations) in Meta Sciences & Resonance: Shielded Aetherium containment cells and early Magi-Tech and Psi-Tech hybrid prototypes.",
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Meta Sciences & Resonance (Level 3: Meta-Technology Foundations)\n\n**Category:** SOCIETY META SCIENCES\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Meta-Technology Foundations) in Meta Sciences & Resonance: Shielded Aetherium containment cells and early Magi-Tech and Psi-Tech hybrid prototypes."
  },
  {
    "id": "society_meta_sciences_lvl_4",
    "category": "society_meta_sciences",
    "sphere_key": "society_meta_sciences",
    "domain_label": "Meta Sciences & Resonance",
    "name": "Meta Sciences & Resonance (Level 4: Industrial Meta-Engineering)",
    "level": 4,
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "description": "Level 4 (Industrial Meta-Engineering) in Meta Sciences & Resonance: Standardized Aetherite zone-refining (CR 25 Master \\= 10,240 Cr), Psycholith resonant architecture, and Mount/Module-scaled Metaphysical Amplifiers (x2 to x80).",
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Meta Sciences & Resonance (Level 4: Industrial Meta-Engineering)\n\n**Category:** SOCIETY META SCIENCES\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Industrial Meta-Engineering) in Meta Sciences & Resonance: Standardized Aetherite zone-refining (CR 25 Master \\= 10,240 Cr), Psycholith resonant architecture, and Mount/Module-scaled Metaphysical Amplifiers (x2 to x80)."
  },
  {
    "id": "society_meta_sciences_lvl_5",
    "category": "society_meta_sciences",
    "sphere_key": "society_meta_sciences",
    "domain_label": "Meta Sciences & Resonance",
    "name": "Meta Sciences & Resonance (Level 5: Unified Resonance Engineering)",
    "level": 5,
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "description": "Level 5 (Unified Resonance Engineering) in Meta Sciences & Resonance: Complete mathematical and engineering unification of quantum field physics with The Resonance Field (commonplace reality-interface engineering).",
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Meta Sciences & Resonance (Level 5: Unified Resonance Engineering)\n\n**Category:** SOCIETY META SCIENCES\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Unified Resonance Engineering) in Meta Sciences & Resonance: Complete mathematical and engineering unification of quantum field physics with The Resonance Field (commonplace reality-interface engineering)."
  },
  {
    "id": "society_science_lvl_0",
    "category": "society_science",
    "sphere_key": "society_science",
    "domain_label": "Science",
    "name": "Science (Level 0: Empirical Observation)",
    "level": 0,
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "description": "Level 0 (Empirical Observation) in Science: Seasonal solar and lunar calendars, practical land geometry, and natural taxonomy.",
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Science (Level 0: Empirical Observation)\n\n**Category:** SOCIETY SCIENCE\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Empirical Observation) in Science: Seasonal solar and lunar calendars, practical land geometry, and natural taxonomy."
  },
  {
    "id": "society_science_lvl_1",
    "category": "society_science",
    "sphere_key": "society_science",
    "domain_label": "Science",
    "name": "Science (Level 1: Classical Systematic Science)",
    "level": 1,
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "description": "Level 1 (Classical Systematic Science) in Science: Classical inertial mechanics, thermodynamics, electromagnetism, optics, and periodic chemistry.",
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Science (Level 1: Classical Systematic Science)\n\n**Category:** SOCIETY SCIENCE\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Classical Systematic Science) in Science: Classical inertial mechanics, thermodynamics, electromagnetism, optics, and periodic chemistry."
  },
  {
    "id": "society_science_lvl_2",
    "category": "society_science",
    "sphere_key": "society_science",
    "domain_label": "Science",
    "name": "Science (Level 2: Relativistic & Quantum Disciplines)",
    "level": 2,
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "description": "Level 2 (Relativistic & Quantum Disciplines) in Science: Special and general relativity, quantum electrodynamics, nuclear physics, plate tectonics, and molecular biology.",
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Science (Level 2: Relativistic & Quantum Disciplines)\n\n**Category:** SOCIETY SCIENCE\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Relativistic & Quantum Disciplines) in Science: Special and general relativity, quantum electrodynamics, nuclear physics, plate tectonics, and molecular biology."
  },
  {
    "id": "society_science_lvl_3",
    "category": "society_science",
    "sphere_key": "society_science",
    "domain_label": "Science",
    "name": "Science (Level 3: Interstellar & Tangent-Metric Science)",
    "level": 3,
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "description": "Level 3 (Interstellar & Tangent-Metric Science) in Science: Higher-dimensional Tangent Space astrogation physics, comparative xenobiology, and fusion plasma magnetohydrodynamics.",
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Science (Level 3: Interstellar & Tangent-Metric Science)\n\n**Category:** SOCIETY SCIENCE\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Interstellar & Tangent-Metric Science) in Science: Higher-dimensional Tangent Space astrogation physics, comparative xenobiology, and fusion plasma magnetohydrodynamics."
  },
  {
    "id": "society_science_lvl_4",
    "category": "society_science",
    "sphere_key": "society_science",
    "domain_label": "Science",
    "name": "Science (Level 4: Unified Force Theories)",
    "level": 4,
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "description": "Level 4 (Unified Force Theories) in Science: Applied gravitonics, picometer orbital and superatom engineering, and Unified Resonance Dynamics.",
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Science (Level 4: Unified Force Theories)\n\n**Category:** SOCIETY SCIENCE\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Unified Force Theories) in Science: Applied gravitonics, picometer orbital and superatom engineering, and Unified Resonance Dynamics."
  },
  {
    "id": "society_science_lvl_5",
    "category": "society_science",
    "sphere_key": "society_science",
    "domain_label": "Science",
    "name": "Science (Level 5: Transcendent Dimensional Physics)",
    "level": 5,
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "description": "Level 5 (Transcendent Dimensional Physics) in Science: Multi-brane cosmology, pocket-manifold metric stabilization, and causal/temporal boundary mechanics.",
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Science (Level 5: Transcendent Dimensional Physics)\n\n**Category:** SOCIETY SCIENCE\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Transcendent Dimensional Physics) in Science: Multi-brane cosmology, pocket-manifold metric stabilization, and causal/temporal boundary mechanics."
  },
  {
    "id": "society_society_lvl_0",
    "category": "society_society",
    "name": "Society & Governance (Level 0: Kinship Bands & Tribes)",
    "level": 0,
    "sphere_key": "society_society",
    "description": "Level 0 (Kinship Bands & Tribes) in Society & Governance: Egalitarian hunter-gatherer bands, clan councils, and oral customary law.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Society & Governance (Level 0: Kinship Bands & Tribes)\n\n**Category:** SOCIETY SOCIETY\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Kinship Bands & Tribes) in Society & Governance: Egalitarian hunter-gatherer bands, clan councils, and oral customary law.",
    "domain_label": "Society & Governance",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_society_lvl_1",
    "category": "society_society",
    "name": "Society & Governance (Level 1: Nation-States & Industrial Empires)",
    "level": 1,
    "sphere_key": "society_society",
    "description": "Level 1 (Nation-States & Industrial Empires) in Society & Governance: Feudal monarchies transitioning into constitutional republics, maritime empires, and codified civil and criminal statutes.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Society & Governance (Level 1: Nation-States & Industrial Empires)\n\n**Category:** SOCIETY SOCIETY\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Nation-States & Industrial Empires) in Society & Governance: Feudal monarchies transitioning into constitutional republics, maritime empires, and codified civil and criminal statutes.",
    "domain_label": "Society & Governance",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_society_lvl_2",
    "category": "society_society",
    "name": "Society & Governance (Level 2: Interconnected Planetary Civilizations)",
    "level": 2,
    "sphere_key": "society_society",
    "description": "Level 2 (Interconnected Planetary Civilizations) in Society & Governance: Global treaty organizations, multinational corporations, planetary media culture, and international trade law.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Society & Governance (Level 2: Interconnected Planetary Civilizations)\n\n**Category:** SOCIETY SOCIETY\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Interconnected Planetary Civilizations) in Society & Governance: Global treaty organizations, multinational corporations, planetary media culture, and international trade law.",
    "domain_label": "Society & Governance",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_society_lvl_3",
    "category": "society_society",
    "name": "Society & Governance (Level 3: System-Wide & Gate Confederations)",
    "level": 3,
    "sphere_key": "society_society",
    "description": "Level 3 (System-Wide & Gate Confederations) in Society & Governance: Multi-world colonial charters, interstellar feudal dynasties (Dracon Dynasty), and federal marshalate jurisdictions (Coalition).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Society & Governance (Level 3: System-Wide & Gate Confederations)\n\n**Category:** SOCIETY SOCIETY\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (System-Wide & Gate Confederations) in Society & Governance: Multi-world colonial charters, interstellar feudal dynasties (Dracon Dynasty), and federal marshalate jurisdictions (Coalition).",
    "domain_label": "Society & Governance",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_society_lvl_4",
    "category": "society_society",
    "name": "Society & Governance (Level 4: Sector-Spanning Mesh Polities)",
    "level": 4,
    "sphere_key": "society_society",
    "description": "Level 4 (Sector-Spanning Mesh Polities) in Society & Governance: Hyper-connected megacorporate directorates (Corporate Syndicate), psionic meritocracies (Impyrium Ascendancy), custodial relic empires (Impyrium Dominion & Radiant Impyrium), and research technocracies (Entari Combine).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Society & Governance (Level 4: Sector-Spanning Mesh Polities)\n\n**Category:** SOCIETY SOCIETY\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Sector-Spanning Mesh Polities) in Society & Governance: Hyper-connected megacorporate directorates (Corporate Syndicate), psionic meritocracies (Impyrium Ascendancy), custodial relic empires (Impyrium Dominion & Radiant Impyrium), and research technocracies (Entari Combine).",
    "domain_label": "Society & Governance",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_society_lvl_5",
    "category": "society_society",
    "name": "Society & Governance (Level 5: Post-Scarcity Consensus Collectives)",
    "level": 5,
    "sphere_key": "society_society",
    "description": "Level 5 (Post-Scarcity Consensus Collectives) in Society & Governance: Dyson-scale gestalt democracies and synthetic or trans-organic collectives freed from material competition (Mekan Collective).",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Society & Governance (Level 5: Post-Scarcity Consensus Collectives)\n\n**Category:** SOCIETY SOCIETY\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Post-Scarcity Consensus Collectives) in Society & Governance: Dyson-scale gestalt democracies and synthetic or trans-organic collectives freed from material competition (Mekan Collective).",
    "domain_label": "Society & Governance",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_synthetic_intelligence_lvl_0",
    "category": "society_synthetic_intelligence",
    "sphere_key": "society_synthetic_intelligence",
    "domain_label": "Synthetic Intelligence",
    "name": "Synthetic Intelligence (Level 0: Pre-Electronic Precursors (No Processor Rating) (Pre-Electronic Baseline))",
    "level": 0,
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "description": "Level 0 (Pre-Electronic Precursors (No Processor Rating) (Pre-Electronic Baseline)) in Synthetic Intelligence: TL 0 baseline with zero mechanical computing architecture; deterministic linkages have not yet emerged. (Mechanical water-clocks, perforated-card looms, and mechanical analytical gearworks; purely deterministic linkages with zero cognition.)",
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Synthetic Intelligence (Level 0: Pre-Electronic Precursors (No Processor Rating) (Pre-Electronic Baseline))\n\n**Category:** SOCIETY SYNTHETIC INTELLIGENCE\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Pre-Electronic Precursors (No Processor Rating) (Pre-Electronic Baseline)) in Synthetic Intelligence: TL 0 baseline with zero mechanical computing architecture; deterministic linkages have not yet emerged. (Mechanical water-clocks, perforated-card looms, and mechanical analytical gearworks; purely deterministic linkages with zero cognition.)"
  },
  {
    "id": "society_synthetic_intelligence_lvl_1",
    "category": "society_synthetic_intelligence",
    "sphere_key": "society_synthetic_intelligence",
    "domain_label": "Synthetic Intelligence",
    "name": "Synthetic Intelligence (Level 1: Pre-Electronic Precursors (No Processor Rating))",
    "level": 1,
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "description": "Level 1 (Pre-Electronic Precursors (No Processor Rating)) in Synthetic Intelligence: Mechanical water-clocks, perforated-card looms, and mechanical analytical gearworks; purely deterministic linkages with zero cognition.",
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Synthetic Intelligence (Level 1: Pre-Electronic Precursors (No Processor Rating))\n\n**Category:** SOCIETY SYNTHETIC INTELLIGENCE\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Pre-Electronic Precursors (No Processor Rating)) in Synthetic Intelligence: Mechanical water-clocks, perforated-card looms, and mechanical analytical gearworks; purely deterministic linkages with zero cognition."
  },
  {
    "id": "society_synthetic_intelligence_lvl_2",
    "category": "society_synthetic_intelligence",
    "sphere_key": "society_synthetic_intelligence",
    "domain_label": "Synthetic Intelligence",
    "name": "Synthetic Intelligence (Level 2: Reactive & Limited-Memory Automata (PR 0))",
    "level": 2,
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "description": "Level 2 (Reactive & Limited-Memory Automata (PR 0)) in Synthetic Intelligence: Early TL 2 — Reactive Machines (PR 0 Automata): Pre-programmed reflexive logic without persistent memory or learning (industrial robotic arms, smart appliances, basic expert systems). Late TL 2 — Limited-Memory Systems (PR 0 Automata): Statistical and neural models utilizing recent data windows for decision support (autonomous groundcars, virtual assistants, generative language networks, simple combat drones).",
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Synthetic Intelligence (Level 2: Reactive & Limited-Memory Automata (PR 0))\n\n**Category:** SOCIETY SYNTHETIC INTELLIGENCE\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Reactive & Limited-Memory Automata (PR 0)) in Synthetic Intelligence: Early TL 2 — Reactive Machines (PR 0 Automata): Pre-programmed reflexive logic without persistent memory or learning (industrial robotic arms, smart appliances, basic expert systems). Late TL 2 — Limited-Memory Systems (PR 0 Automata): Statistical and neural models utilizing recent data windows for decision support (autonomous groundcars, virtual assistants, generative language networks, simple combat drones)."
  },
  {
    "id": "society_synthetic_intelligence_lvl_3",
    "category": "society_synthetic_intelligence",
    "sphere_key": "society_synthetic_intelligence",
    "domain_label": "Synthetic Intelligence",
    "name": "Synthetic Intelligence (Level 3: Self-Aware Algorithmic Automata (PR 1 Automata — Theory of Mind))",
    "level": 3,
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "description": "Level 3 (Self-Aware Algorithmic Automata (PR 1 Automata — Theory of Mind)) in Synthetic Intelligence: Non-sapient equipment (Automata & Gear Reference) possessing tactical autonomy, behavioral modeling, and rare emergent awakenings (Standard Automata and shipboard PR 1 comp-cores).",
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Synthetic Intelligence (Level 3: Self-Aware Algorithmic Automata (PR 1 Automata — Theory of Mind))\n\n**Category:** SOCIETY SYNTHETIC INTELLIGENCE\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Self-Aware Algorithmic Automata (PR 1 Automata — Theory of Mind)) in Synthetic Intelligence: Non-sapient equipment (Automata & Gear Reference) possessing tactical autonomy, behavioral modeling, and rare emergent awakenings (Standard Automata and shipboard PR 1 comp-cores)."
  },
  {
    "id": "society_synthetic_intelligence_lvl_4",
    "category": "society_synthetic_intelligence",
    "sphere_key": "society_synthetic_intelligence",
    "domain_label": "Synthetic Intelligence",
    "name": "Synthetic Intelligence (Level 4: Heuristic Automata (PR 2) & Artificial General Intelligence (PR 3 — True AGI Synthetics))",
    "level": 4,
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "description": "Level 4 (Heuristic Automata (PR 2) & Artificial General Intelligence (PR 3 — True AGI Synthetics)) in Synthetic Intelligence: Non-sapient PR 2 Heuristic AI combat/industrial automata operate alongside sapient PR 3 True AGI beings indistinguishable from organic cognition across creative and technical domains (Androids, Sentient Machines, and Intellect Constructs in Synthetics, granting Mental Save Advantage + Machine Link per RIP-095).",
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Synthetic Intelligence (Level 4: Heuristic Automata (PR 2) & Artificial General Intelligence (PR 3 — True AGI Synthetics))\n\n**Category:** SOCIETY SYNTHETIC INTELLIGENCE\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Heuristic Automata (PR 2) & Artificial General Intelligence (PR 3 — True AGI Synthetics)) in Synthetic Intelligence: Non-sapient PR 2 Heuristic AI combat/industrial automata operate alongside sapient PR 3 True AGI beings indistinguishable from organic cognition across creative and technical domains (Androids, Sentient Machines, and Intellect Constructs in Synthetics, granting Mental Save Advantage + Machine Link per RIP-095)."
  },
  {
    "id": "society_synthetic_intelligence_lvl_5",
    "category": "society_synthetic_intelligence",
    "sphere_key": "society_synthetic_intelligence",
    "domain_label": "Synthetic Intelligence",
    "name": "Synthetic Intelligence (Level 5: Persona AI Cores (PR 4) & Sovereign Hyper-Intellects (PR 4+ — ASI))",
    "level": 5,
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "description": "Level 5 (Persona AI Cores (PR 4) & Sovereign Hyper-Intellects (PR 4+ — ASI)) in Synthetic Intelligence: Unmanned PR 4 Persona AI overlays alongside transcendent sapient gestalt minds surpassing organic wisdom, speed, and multi-domain synthesis by orders of magnitude (Mekan Prime and BASTION).",
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Synthetic Intelligence (Level 5: Persona AI Cores (PR 4) & Sovereign Hyper-Intellects (PR 4+ — ASI))\n\n**Category:** SOCIETY SYNTHETIC INTELLIGENCE\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Persona AI Cores (PR 4) & Sovereign Hyper-Intellects (PR 4+ — ASI)) in Synthetic Intelligence: Unmanned PR 4 Persona AI overlays alongside transcendent sapient gestalt minds surpassing organic wisdom, speed, and multi-domain synthesis by orders of magnitude (Mekan Prime and BASTION)."
  },
  {
    "id": "society_synthetics_lvl_0",
    "category": "society_synthetics",
    "name": "Synthetics & Automata (Level 0: Wind-Up Automatons & Unpowered Golems)",
    "level": 0,
    "sphere_key": "society_synthetics",
    "description": "Level 0 (Wind-Up Automatons & Unpowered Golems) in Synthetics & Automata: Artisanal articulated wooden or bronze figures and simple counterweight toys without autonomous cognition or industrial actuators.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Synthetics & Automata (Level 0: Wind-Up Automatons & Unpowered Golems)\n\n**Category:** SOCIETY SYNTHETICS\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Wind-Up Automatons & Unpowered Golems) in Synthetics & Automata: Artisanal articulated wooden or bronze figures and simple counterweight toys without autonomous cognition or industrial actuators.",
    "domain_label": "Synthetics & Automata",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_synthetics_lvl_1",
    "category": "society_synthetics",
    "name": "Synthetics & Automata (Level 1: Steam & Clockwork Analytical Chassis)",
    "level": 1,
    "sphere_key": "society_synthetics",
    "description": "Level 1 (Steam & Clockwork Analytical Chassis) in Synthetics & Automata: Perforated-card loom automatons and steam-actuated factory armatures performing deterministic, strictly pre-scripted mechanical motion.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Synthetics & Automata (Level 1: Steam & Clockwork Analytical Chassis)\n\n**Category:** SOCIETY SYNTHETICS\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Steam & Clockwork Analytical Chassis) in Synthetics & Automata: Perforated-card loom automatons and steam-actuated factory armatures performing deterministic, strictly pre-scripted mechanical motion.",
    "domain_label": "Synthetics & Automata",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_synthetics_lvl_2",
    "category": "society_synthetics",
    "name": "Synthetics & Automata (Level 2: Reactive Robotics & PR 0 Drone Frames)",
    "level": 2,
    "sphere_key": "society_synthetics",
    "description": "Level 2 (Reactive Robotics & PR 0 Drone Frames) in Synthetics & Automata: Industrial assembly arms, autonomous ground rovers, and PR 0 Automata remote drones operating on sensor-response software with zero self-awareness.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Synthetics & Automata (Level 2: Reactive Robotics & PR 0 Drone Frames)\n\n**Category:** SOCIETY SYNTHETICS\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Reactive Robotics & PR 0 Drone Frames) in Synthetics & Automata: Industrial assembly arms, autonomous ground rovers, and PR 0 Automata remote drones operating on sensor-response software with zero self-awareness.",
    "domain_label": "Synthetics & Automata",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_synthetics_lvl_3",
    "category": "society_synthetics",
    "name": "Synthetics & Automata (Level 3: Algorithmic Automata (PR 1) & Prosthetic Cyborgs)",
    "level": 3,
    "sphere_key": "society_synthetics",
    "description": "Level 3 (Algorithmic Automata (PR 1) & Prosthetic Cyborgs) in Synthetics & Automata: PR 1 Automata drones with tactical autonomy alongside cybernetic limb-replacement medicine; self-aware AI emergence remains nascent or legally restricted.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Synthetics & Automata (Level 3: Algorithmic Automata (PR 1) & Prosthetic Cyborgs)\n\n**Category:** SOCIETY SYNTHETICS\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Algorithmic Automata (PR 1) & Prosthetic Cyborgs) in Synthetics & Automata: PR 1 Automata drones with tactical autonomy alongside cybernetic limb-replacement medicine; self-aware AI emergence remains nascent or legally restricted.",
    "domain_label": "Synthetics & Automata",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_synthetics_lvl_4",
    "category": "society_synthetics",
    "name": "Synthetics & Automata (Level 4: Heuristic Combat Units (PR 2) & Sentient AGI Synthetics (PR 3))",
    "level": 4,
    "sphere_key": "society_synthetics",
    "description": "Level 4 (Heuristic Combat Units (PR 2) & Sentient AGI Synthetics (PR 3)) in Synthetics & Automata: Non-sapient PR 2 Heuristic Automata labor/combat platforms coexist with fully sapient 150-CP PR 3 AGI Synthetics (Androids, Sentient Machines, Intellect Constructs) recognized in galactic law.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Synthetics & Automata (Level 4: Heuristic Combat Units (PR 2) & Sentient AGI Synthetics (PR 3))\n\n**Category:** SOCIETY SYNTHETICS\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Heuristic Combat Units (PR 2) & Sentient AGI Synthetics (PR 3)) in Synthetics & Automata: Non-sapient PR 2 Heuristic Automata labor/combat platforms coexist with fully sapient 150-CP PR 3 AGI Synthetics (Androids, Sentient Machines, Intellect Constructs) recognized in galactic law.",
    "domain_label": "Synthetics & Automata",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_synthetics_lvl_5",
    "category": "society_synthetics",
    "name": "Synthetics & Automata (Level 5: Polymatter Synthetic Ascension & Post-Scarcity Parity)",
    "level": 5,
    "sphere_key": "society_synthetics",
    "description": "Level 5 (Polymatter Synthetic Ascension & Post-Scarcity Parity) in Synthetics & Automata: Full morphic Polymatter synthetic chassis, PR 4 Persona companions, and equal civic parity between biological, trans-organic Re-Sleeved, and synthetic citizens.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Synthetics & Automata (Level 5: Polymatter Synthetic Ascension & Post-Scarcity Parity)\n\n**Category:** SOCIETY SYNTHETICS\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Polymatter Synthetic Ascension & Post-Scarcity Parity) in Synthetics & Automata: Full morphic Polymatter synthetic chassis, PR 4 Persona companions, and equal civic parity between biological, trans-organic Re-Sleeved, and synthetic citizens.",
    "domain_label": "Synthetics & Automata",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_transportation_lvl_0",
    "category": "society_transportation",
    "sphere_key": "society_transportation",
    "domain_label": "Transportation",
    "name": "Transportation (Level 0: Muscle, Oar & Simple Sail)",
    "level": 0,
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "description": "Level 0 (Muscle, Oar & Simple Sail) in Transportation: Foot marches, pack and draft beasts, wheeled wagons, dugout canoes, and coastal rafts.",
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Transportation (Level 0: Muscle, Oar & Simple Sail)\n\n**Category:** SOCIETY TRANSPORTATION\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Muscle, Oar & Simple Sail) in Transportation: Foot marches, pack and draft beasts, wheeled wagons, dugout canoes, and coastal rafts."
  },
  {
    "id": "society_transportation_lvl_1",
    "category": "society_transportation",
    "sphere_key": "society_transportation",
    "domain_label": "Transportation",
    "name": "Transportation (Level 1: Wind Clippers, Rail & Steam)",
    "level": 1,
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "description": "Level 1 (Wind Clippers, Rail & Steam) in Transportation: Square-rigged flotillas, coal-fired rail locomotives, ironclad steamers, dirigibles, and TL 1+ biplanes.",
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Transportation (Level 1: Wind Clippers, Rail & Steam)\n\n**Category:** SOCIETY TRANSPORTATION\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Wind Clippers, Rail & Steam) in Transportation: Square-rigged flotillas, coal-fired rail locomotives, ironclad steamers, dirigibles, and TL 1+ biplanes."
  },
  {
    "id": "society_transportation_lvl_2",
    "category": "society_transportation",
    "sphere_key": "society_transportation",
    "domain_label": "Transportation",
    "name": "Transportation (Level 2: Rollers, Supersonic Jets & Chemical Rockets)",
    "level": 2,
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "description": "Level 2 (Rollers, Supersonic Jets & Chemical Rockets) in Transportation: Wheeled internal-combustion and electric groundcars, commercial airliners, submarines, and multi-stage orbital rockets.",
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Transportation (Level 2: Rollers, Supersonic Jets & Chemical Rockets)\n\n**Category:** SOCIETY TRANSPORTATION\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Rollers, Supersonic Jets & Chemical Rockets) in Transportation: Wheeled internal-combustion and electric groundcars, commercial airliners, submarines, and multi-stage orbital rockets."
  },
  {
    "id": "society_transportation_lvl_3",
    "category": "society_transportation",
    "sphere_key": "society_transportation",
    "domain_label": "Transportation",
    "name": "Transportation (Level 3: GEVs, Aerodynes, Torchships & Translux Gates)",
    "level": 3,
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "description": "Level 3 (GEVs, Aerodynes, Torchships & Translux Gates) in Transportation: Hovercraft, VTOL aerodynes, spin/thrust fusion torchships, and stationary Jump-Gate / Phase-Cancellation FTL.",
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Transportation (Level 3: GEVs, Aerodynes, Torchships & Translux Gates)\n\n**Category:** SOCIETY TRANSPORTATION\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (GEVs, Aerodynes, Torchships & Translux Gates) in Transportation: Hovercraft, VTOL aerodynes, spin/thrust fusion torchships, and stationary Jump-Gate / Phase-Cancellation FTL."
  },
  {
    "id": "society_transportation_lvl_4",
    "category": "society_transportation",
    "sphere_key": "society_transportation",
    "domain_label": "Transportation",
    "name": "Transportation (Level 4: Force-Wave Repulsors & Independent Tangent Drives)",
    "level": 4,
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "description": "Level 4 (Force-Wave Repulsors & Independent Tangent Drives) in Transportation: Anti-gravity skimmers, inertial-dampened starships, Transphasic off-grid warp drives, and Hyperlux artificial wormhole gates.",
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Transportation (Level 4: Force-Wave Repulsors & Independent Tangent Drives)\n\n**Category:** SOCIETY TRANSPORTATION\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Force-Wave Repulsors & Independent Tangent Drives) in Transportation: Anti-gravity skimmers, inertial-dampened starships, Transphasic off-grid warp drives, and Hyperlux artificial wormhole gates."
  },
  {
    "id": "society_transportation_lvl_5",
    "category": "society_transportation",
    "sphere_key": "society_transportation",
    "domain_label": "Transportation",
    "name": "Transportation (Level 5: Contra-Grav, Jump Ships & Matter Transmitters)",
    "level": 5,
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "description": "Level 5 (Contra-Grav, Jump Ships & Matter Transmitters) in Transportation: Reactionless gravitonic flight (personal belts to megastructures), Phase-Shift (TEPS) / Spatial Displacement Jump Ships, and personal teleportation units.",
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "visibility": "public",
    "body": "# Transportation (Level 5: Contra-Grav, Jump Ships & Matter Transmitters)\n\n**Category:** SOCIETY TRANSPORTATION\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Contra-Grav, Jump Ships & Matter Transmitters) in Transportation: Reactionless gravitonic flight (personal belts to megastructures), Phase-Shift (TEPS) / Spatial Displacement Jump Ships, and personal teleportation units."
  },
  {
    "id": "society_weaponry_lvl_0",
    "category": "society_weaponry",
    "name": "Weaponry (Level 0: Archaic Melee & Muscle-Powered Ranged)",
    "level": 0,
    "sphere_key": "society_weaponry",
    "description": "Level 0 (Archaic Melee & Muscle-Powered Ranged) in Weaponry: Clubs, spears, slings, self and composite bows, crossbows (TL 0+), and bronze or iron blades.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weaponry (Level 0: Archaic Melee & Muscle-Powered Ranged)\n\n**Category:** SOCIETY WEAPONRY\n**Tech Level Ceiling:** TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)\n\n## Progression Details\nLevel 0 (Archaic Melee & Muscle-Powered Ranged) in Weaponry: Clubs, spears, slings, self and composite bows, crossbows (TL 0+), and bronze or iron blades.",
    "domain_label": "Weaponry",
    "tech_level": 0,
    "max_domain_cr": 10,
    "max_domain_credits": 160,
    "mechanic": "TL 0 (Stone Age (Primitive / Pre-Industrial)) | Max Native Domain Item: CR 10 Novice (160 Cr) | Production Tier: Tier 0 Handmade Tools (x1 PP)",
    "visibility": "public"
  },
  {
    "id": "society_weaponry_lvl_1",
    "category": "society_weaponry",
    "name": "Weaponry (Level 1: Blackpowder & Early Rifled Ordnance)",
    "level": 1,
    "sphere_key": "society_weaponry",
    "description": "Level 1 (Blackpowder & Early Rifled Ordnance) in Weaponry: Matchlocks, flintlocks, percussion rifles, hand-cranked rotary guns, field cannons, and nitroglycerin/dynamite explosives.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weaponry (Level 1: Blackpowder & Early Rifled Ordnance)\n\n**Category:** SOCIETY WEAPONRY\n**Tech Level Ceiling:** TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)\n\n## Progression Details\nLevel 1 (Blackpowder & Early Rifled Ordnance) in Weaponry: Matchlocks, flintlocks, percussion rifles, hand-cranked rotary guns, field cannons, and nitroglycerin/dynamite explosives.",
    "domain_label": "Weaponry",
    "tech_level": 1,
    "max_domain_cr": 15,
    "max_domain_credits": 640,
    "mechanic": "TL 1 (Metal Age (Industrial / Mechanical)) | Max Native Domain Item: CR 15 Trained (640 Cr) | Production Tier: Tier 1 Foundry & Lathe Tools (x10 PP)",
    "visibility": "public"
  },
  {
    "id": "society_weaponry_lvl_2",
    "category": "society_weaponry",
    "name": "Weaponry (Level 2: Modern Cased Firearms & Guided Munitions)",
    "level": 2,
    "sphere_key": "society_weaponry",
    "description": "Level 2 (Modern Cased Firearms & Guided Munitions) in Weaponry: Automatic assault rifles, anti-materiel sniper rifles, reactive vehicle armor, cruise missiles, and precision-guided munitions.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weaponry (Level 2: Modern Cased Firearms & Guided Munitions)\n\n**Category:** SOCIETY WEAPONRY\n**Tech Level Ceiling:** TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)\n\n## Progression Details\nLevel 2 (Modern Cased Firearms & Guided Munitions) in Weaponry: Automatic assault rifles, anti-materiel sniper rifles, reactive vehicle armor, cruise missiles, and precision-guided munitions.",
    "domain_label": "Weaponry",
    "tech_level": 2,
    "max_domain_cr": 20,
    "max_domain_credits": 2560,
    "mechanic": "TL 2 (Data Age (Digital / Information)) | Max Native Domain Item: CR 20 Expert (2,560 Cr) | Production Tier: Tier 2 Robotic & 3D Print Tools (x50 PP)",
    "visibility": "public"
  },
  {
    "id": "society_weaponry_lvl_3",
    "category": "society_weaponry",
    "name": "Weaponry (Level 3: Mag-Rail, Directed Energy & Vibro-Weapons)",
    "level": 3,
    "sphere_key": "society_weaponry",
    "description": "Level 3 (Mag-Rail, Directed Energy & Vibro-Weapons) in Weaponry: Ferrous coilguns and railguns, laser and maser rifles, early plasma projectors, autonomous turret drones, and ultrasonic vibro-blades.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weaponry (Level 3: Mag-Rail, Directed Energy & Vibro-Weapons)\n\n**Category:** SOCIETY WEAPONRY\n**Tech Level Ceiling:** TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)\n\n## Progression Details\nLevel 3 (Mag-Rail, Directed Energy & Vibro-Weapons) in Weaponry: Ferrous coilguns and railguns, laser and maser rifles, early plasma projectors, autonomous turret drones, and ultrasonic vibro-blades.",
    "domain_label": "Weaponry",
    "tech_level": 3,
    "max_domain_cr": 25,
    "max_domain_credits": 10240,
    "mechanic": "TL 3 (Space Age (Stellar / Gate Era)) | Max Native Domain Item: CR 25 Master (10,240 Cr) | Production Tier: Tier 3 Automated Factories (x200 PP; 10-worker pool)",
    "visibility": "public"
  },
  {
    "id": "society_weaponry_lvl_4",
    "category": "society_weaponry",
    "name": "Weaponry (Level 4: Particle Beams, Force Disruptors & Monofilament)",
    "level": 4,
    "sphere_key": "society_weaponry",
    "description": "Level 4 (Particle Beams, Force Disruptors & Monofilament) in Weaponry: Particle Projection Cannons, heavy plasma lances, force-field disruptors, nano-assembler swarms, and mono-molecular blades.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weaponry (Level 4: Particle Beams, Force Disruptors & Monofilament)\n\n**Category:** SOCIETY WEAPONRY\n**Tech Level Ceiling:** TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)\n\n## Progression Details\nLevel 4 (Particle Beams, Force Disruptors & Monofilament) in Weaponry: Particle Projection Cannons, heavy plasma lances, force-field disruptors, nano-assembler swarms, and mono-molecular blades.",
    "domain_label": "Weaponry",
    "tech_level": 4,
    "max_domain_cr": 30,
    "max_domain_credits": 40960,
    "mechanic": "TL 4 (Stellar Age (Galactic / Warp Era)) | Max Native Domain Item: CR 30 Grand Master (40,960 Cr) | Production Tier: Tier 4 Nanoforges & Bio-Vats (x1,000 PP)",
    "visibility": "public"
  },
  {
    "id": "society_weaponry_lvl_5",
    "category": "society_weaponry",
    "name": "Weaponry (Level 5: Gravitonic, Disintegrator & Holophotonic Arsenal)",
    "level": 5,
    "sphere_key": "society_weaponry",
    "description": "Level 5 (Gravitonic, Disintegrator & Holophotonic Arsenal) in Weaponry: Weaponized gravity-shear emitters, molecular-bond disintegrator pulses, and instant-forming solid-light weaponry.",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 0,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "body": "# Weaponry (Level 5: Gravitonic, Disintegrator & Holophotonic Arsenal)\n\n**Category:** SOCIETY WEAPONRY\n**Tech Level Ceiling:** TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)\n\n## Progression Details\nLevel 5 (Gravitonic, Disintegrator & Holophotonic Arsenal) in Weaponry: Weaponized gravity-shear emitters, molecular-bond disintegrator pulses, and instant-forming solid-light weaponry.",
    "domain_label": "Weaponry",
    "tech_level": 5,
    "max_domain_cr": 35,
    "max_domain_credits": 163840,
    "mechanic": "TL 5 (Galactic Age (Cosmic / Singularity)) | Max Native Domain Item: CR 35+ Pinnacle (163,840+ Cr) | Production Tier: Tier 5 Genesis Looms (x5,000 PP; 100-worker pool)",
    "visibility": "public"
  }
];

export {
  DEFAULT_CONDITIONS,
  DEFAULT_DAMAGE_TYPES,
  DEFAULT_DISCIPLINES,
  DEFAULT_MANEUVERS,
  DEFAULT_RULES,
  DEFAULT_MASTER_SOCIETIES
};

export const DEFAULT_TECHNOLOGY = [
  {
    "id": "technology_tl_0",
    "name": "TL 0: Stone Age (Primitive / Pre-Industrial)",
    "tech_level": 0,
    "meta_level": 0,
    "craft_dc": 0,
    "era": "The Stone, Bronze, and Iron Ages",
    "subtitle": "Primitive / Pre-Industrial",
    "wealth_mod": -4,
    "power_sources": [
      "Muscle",
      "Fire",
      "Wind",
      "Water"
    ],
    "species": [
      "Fey (Base)",
      "Koban",
      "Thorn"
    ],
    "factions": [],
    "restricted_skills": [
      "Piloting",
      "Engineer",
      "Computers"
    ],
    "description": "TL 0 describes cultures operating outside complex mechanical technology, relying on organic strength, survival strategies, or inherent metaphysics. Spans Nascent (stone/bone), Standard (bronze/iron/wheel), and Advanced (steel/clockwork/alchemy).",
    "mechanic": "Education Bonus: Alertness +2, Survival +2, 1 Skill +2 (Limited Selection). Cannot select Piloting, Engineer, or Computers skills at character creation. Equipment has the Degrading trait.",
    "note": "Associated Species: Fey (Base), Koban, Thorn."
  },
  {
    "id": "technology_tl_1",
    "name": "TL 1: Metal Age (Industrial / Mechanical)",
    "tech_level": 1,
    "meta_level": 0,
    "craft_dc": 10,
    "era": "The Age of Steam and Combustion",
    "subtitle": "Industrial / Mechanical",
    "wealth_mod": -2,
    "power_sources": [
      "Coal",
      "Steam",
      "Early Fossil Fuels"
    ],
    "species": [
      "Caprian",
      "Orll",
      "Truldan",
      "Vassoth",
      "Weti"
    ],
    "factions": [],
    "restricted_skills": [
      "Piloting",
      "Computers"
    ],
    "description": "TL 1 marks the transition from the Iron Age to the Industrial Revolution. Foundries enable mass metallurgy, steam engines, locomotives, rifled firearms, and early DC electricity and biplanes.",
    "mechanic": "Education Bonus: 2 Vocation skills +2, 4 Skills +2 (Limited Selection). Base Cost Modifier: -5 CR. No advanced electronics or energy shielding.",
    "note": "Associated Species: Caprian, Orll, Truldan, Vassoth, Weti."
  },
  {
    "id": "technology_tl_2",
    "name": "TL 2: Data Age (Digital / Information)",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 20,
    "era": "The Silicon and Plastic Age",
    "subtitle": "Digital / Information",
    "wealth_mod": 0,
    "power_sources": [
      "Advanced Hydrocarbons",
      "Fission",
      "Renewables"
    ],
    "species": [
      "Brae Human",
      "Dwerg Human",
      "Prokos (Auluran Biform)",
      "Qeric",
      "Human (Base)"
    ],
    "factions": [],
    "description": "TL 2 is comparable to Modern Earth through early solar system colonization. Defined by global digital networks, silicon micro-processing, roller vehicles, orbital rocketry, genetic sequencing, and ballistic kevlar/ceramic armor.",
    "mechanic": "Education Bonus: +20 Skill Points (Modern Education System). Base Cost Modifier: -5 CR. Protective gear features the Ballistic Weave trait.",
    "note": "Associated Species: Brae Human, Dwerg Human, Prokos (Auluran Biform), Qeric, Human (Base)."
  },
  {
    "id": "technology_tl_3",
    "name": "TL 3: Space Age (Stellar / The Gate Era)",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 30,
    "era": "The Age of Fusion and Expansion",
    "subtitle": "Stellar / The Gate Era",
    "wealth_mod": 2,
    "power_sources": [
      "Thorium",
      "Hydrogen Fuel Cells",
      "Fusion"
    ],
    "species": [
      "Alterian",
      "Draconian (Scaled Aeld)"
    ],
    "factions": [
      "Dracon Dynasty",
      "Coalition of Independent Worlds",
      "The Outworlds"
    ],
    "description": "TL 3 is the galactic baseline for interstellar expansion via stationary Precursor Jump Gates and early Tangent Space discovery. Features fusion torch ships, GEV hovercraft, myomer walkers, industrial cybernetics, and holographic transceivers. Gravity is spin or thrust only.",
    "mechanic": "Education Bonus: +30 Skill Points (Advanced Education System). Base Cost Modifier: +0 CR. Equipment features the Modular trait (universal ports and batteries).",
    "note": "Associated Species & Factions: Alterian, Draconian (Scaled Aeld), Dracon Dynasty, Coalition of Independent Worlds, The Outworlds."
  },
  {
    "id": "technology_tl_4",
    "name": "TL 4: Stellar Age (Galactic / The Warp Era)",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 40,
    "era": "The Age of Antimatter and Field Manipulation",
    "subtitle": "Galactic / The Warp Era",
    "wealth_mod": 4,
    "power_sources": [
      "Antimatter",
      "Cold Fusion",
      "Aetherium Integration"
    ],
    "species": [
      "Impyrium Regi (Gen-E)",
      "Dar (Auluran Hunter)",
      "Manelli (Cerebral Expression)",
      "Davae (Gen-E)",
      "Sefalin"
    ],
    "factions": [
      "Impyrium Dominion",
      "Auluran Clans",
      "Incorporated Planetary Syndication (The Syndicate)"
    ],
    "description": "TL 4 masters matter and force: artificial grav-plating, inertial dampeners, independent Tangent Drives (Warp), clinical immortality, trans-neural interfaces, nanocarbon smart-matter, and directed-energy/plasma dominance.",
    "mechanic": "Education Bonus: +40 Skill Points (Highly Advanced Education System). Base Cost Modifier: +5 CR. Equipment inherently possesses the Self-Repairing trait (regenerates 1 SP/hour).",
    "note": "Associated Species & Factions: Impyrium Regi (Gen-E), Dar (Auluran Hunter), Manelli (Cerebral Expression), Davae (Gen-E), Sefalin, Impyrium Dominion, Auluran Clans, Incorporated Planetary Syndication (The Syndicate)."
  },
  {
    "id": "technology_tl_5",
    "name": "TL 5: Galactic Age (Cosmic / The Singularity)",
    "tech_level": 5,
    "meta_level": 0,
    "craft_dc": 50,
    "era": "The Age of Reality Manipulation",
    "subtitle": "Cosmic / The Singularity",
    "wealth_mod": 6,
    "power_sources": [
      "Dimensional Siphons",
      "Matter-Energy Conversion",
      "Zero-Point Energy"
    ],
    "species": [
      "Mekan (Assimilation Unit)",
      "Mondi",
      "Sha'nor"
    ],
    "factions": [
      "The Mekan Collective"
    ],
    "description": "TL 5 is the apex of material science where hardware and software merge. Defined by thought-responsive Polymatter, solid-light Holophotonics, Dyson megastructures (Mekan Prime, Bastion), dimensional compression, and digital immortality.",
    "mechanic": "Education Bonus: +50 Skill Points (Cutting-Edge Education System). Base Cost Modifier: +10 CR. Equipment features the Morphic (Polymatter) or Weightless (Holophotonic) traits.",
    "note": "Associated Species & Factions: Mekan (Assimilation Unit), Mondi, Sha'nor, The Mekan Collective. (Above TL 5 lies TL X: Transgalactic, the non-player domain of the Progenitors / The Makers)."
  }
];

export const DEFAULT_ECONOMATRIX = COMMODITIES_CATALOG.map(c => ({
  id: `commodity_${c.id}`,
  name: c.name,
  category: 'economatrix',
  economic_type: 'Commodity',
  base_cost: c.baseCostPerTon,
  trade_code_modifiers: `Sources: ${(c.sources || []).join(', ')}; Demands: ${(c.demands || []).join(', ')}`,
  description: `Commodity standard lot: ${c.name}. ${c.notes || 'Standard planetary cargo commodity.'}`,
  mechanic: `Base Cost: ${c.baseCostPerTon} Cr per ton. Source worlds produce with high supply; demand worlds purchase at premium.`,
  note: `Trade codes: Sources [${(c.sources || []).join(', ')}], Demands [${(c.demands || []).join(', ')}]`
}));
