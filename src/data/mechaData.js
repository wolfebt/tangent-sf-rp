/**
 * Canonical Mecha & Vehicles Database for Tangent SF RP
 * Auto-generated from src/data/omnicortex/mecha/ (2.00.Mecha.md)
 * Total Mecha Items: 90
 */

export const DEFAULT_MECHA = [
  {
    "id": "advanced-grav-tank",
    "category": "mecha",
    "name": "Advanced Grav-Tank",
    "domain": "Hover / Ground",
    "size": "Huge",
    "frame": "Anti-Gravity Combat Tank",
    "cost": 163840,
    "craft_dc": 35,
    "sp": 250,
    "dr": 35,
    "mounts": 25,
    "propulsion": "Standard",
    "description": "A sleek floating armored fortress (TL 4) that glides effortlessly over open water, deep mud, minefields, and broken trench-lines on military repulsion coils. Armed with high-output energy weapons (plasma or particle-beam cannons via Heavy Energy) backed by massive internal cryogenic heatsinks, its omnidirectional thrust allows it to strafe enemies laterally like a ground-hugging fighter jet while keeping its hull masked close to terrain ridges.",
    "mechanic": "Armament: Particle Beam (Pyro / Energy) | Role: Maneuver Warfare / Pop-Up Attack | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 35 | Propulsion: Standard | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 4,
    "keywords": "advanced grav-tank, mecha, vehicle, military ground vehicle, anti-gravity combat tank, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 35,
    "classification": "Military Ground Vehicle",
    "crew": "1",
    "durability": 250,
    "body": "A sleek floating armored fortress (TL 4) that glides effortlessly over open water, deep mud, minefields, and broken trench-lines on military repulsion coils. Armed with high-output energy weapons (plasma or particle-beam cannons via Heavy Energy) backed by massive internal cryogenic heatsinks, its omnidirectional thrust allows it to strafe enemies laterally like a ground-hugging fighter jet while keeping its hull masked close to terrain ridges.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 35 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Maneuver Warfare / Pop-Up Attack\n\n**Primary Armament:** Particle Beam (Pyro / Energy)\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Advanced Grav-Tank",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Maneuver Warfare / Pop-Up Attack",
    "armament": "Particle Beam (Pyro / Energy)",
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "agricultural-walker",
    "name": "Agricultural Walker",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Bipedal / Quad Walker",
    "propulsion": "Bipedal / Quadrupedal",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 20,
    "design_dc": 20,
    "cost": 2560,
    "sp": 100,
    "dr": 12,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2560,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A four-legged (or convertible bipedal) mech designed to step gingerly over crop rows on broad soft-step pads while spraying nutrients or harvesting produce without compacting soil. Its elevated chassis keeps the operator clear of tall vegetation, and its modular manipulator arms can be fitted with pruning shears, harvest baskets, or non-lethal livestock prods (Vocation [Farmer / Handler] synergy).",
    "mechanic": "Herding sensors, crop-row terrain adaptation, soft-step pads. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 12 | Propulsion: Bipedal / Quadrupedal | Crew: 1 | Craft CR: 20 (2,560 Cr)",
    "keywords": "agricultural walker, mecha, vehicle, utility vehicle, bipedal / quad walker, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A four-legged (or convertible bipedal) mech designed to step gingerly over crop rows on broad soft-step pads while spraying nutrients or harvesting produce without compacting soil. Its elevated chassis keeps the operator clear of tall vegetation, and its modular manipulator arms can be fitted with pruning shears, harvest baskets, or non-lethal livestock prods (Vocation [Farmer / Handler] synergy).\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 12 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Bipedal / Quadrupedal | **Crew:** 1 | **Role:** Farming\n\n**Key Features:** Herding sensors, crop-row terrain adaptation, soft-step pads.\n\n**Valuation:** Craft CR 20 / Auto-Buy WS 20 (2,560 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 20,
    "design_cr": 20,
    "ssot_name": "Agricultural Walker",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Farming",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "all-terrain-rover",
    "name": "All-Terrain Wheeled Rover",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "6x6/8x8 Expedition Rover",
    "propulsion": "Hybrid Electric / Fuel Cell",
    "size": "Huge",
    "crew": "1 + 4",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 250,
    "dr": 15,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A rugged, fully pressurized expedition vehicle with six or eight independent wheels (6x6 or 8x8). Engineered for long-duration surface traverses on uninhabited planets, it features dual personnel airlocks, fold-out solar charging arrays, high-articulation suspension, and a modular rear bay configurable for scientific laboratory racks or crew bunks.",
    "mechanic": "Independent suspension, pressurized life-support seal, rugged tires. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 15 | Propulsion: Hybrid Electric / Fuel Cell | Crew: 1 + 4 | Craft CR: 25 (10,240 Cr)",
    "keywords": "all-terrain wheeled rover, mecha, vehicle, civilian vehicle, 6x6/8x8 expedition rover, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A rugged, fully pressurized expedition vehicle with six or eight independent wheels (6x6 or 8x8). Engineered for long-duration surface traverses on uninhabited planets, it features dual personnel airlocks, fold-out solar charging arrays, high-articulation suspension, and a modular rear bay configurable for scientific laboratory racks or crew bunks.\n\n\n\n**Classification:** Civilian Vehicle (All-Terrain Rover)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 15 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Hybrid Electric / Fuel Cell | **Crew:** 1 + 4 | **Role:** Frontier Exploration\n\n**Key Features:** Independent suspension, pressurized life-support seal, rugged tires.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "All-Terrain Rover",
    "aliases": [
      "All-Terrain Rover"
    ],
    "domain": "Civilian Transit",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Frontier Exploration",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "amphibious-work-tug",
    "name": "Amphibious Work Tug",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Amphibious Utility Boat",
    "propulsion": "Water-Jet / Prop + Wheels",
    "size": "Huge",
    "crew": "3",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 22,
    "design_dc": 22,
    "cost": 4480,
    "sp": 250,
    "dr": 15,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 4480,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A stout, storm-worthy marine workboat capable of extending powered wheel bogies to drive straight out of the surf onto unimproved land. Deployed across colony worlds with archipelago geography, it ferries heavy supplies between island outposts and drags deep-sea harvest nets or cargo barges.",
    "mechanic": "High towing torque, heavy winch cables, storm-weather amphibious hull. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 15 | Propulsion: Water-Jet / Prop + Wheels | Crew: 3 | Craft CR: 22 (4,480 Cr)",
    "keywords": "amphibious work tug, mecha, vehicle, utility vehicle, amphibious utility boat, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A stout, storm-worthy marine workboat capable of extending powered wheel bogies to drive straight out of the surf onto unimproved land. Deployed across colony worlds with archipelago geography, it ferries heavy supplies between island outposts and drags deep-sea harvest nets or cargo barges.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 15 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Water-Jet / Prop + Wheels | **Crew:** 3 | **Role:** Marine Labor\n\n**Key Features:** High towing torque, heavy winch cables, storm-weather amphibious hull.\n\n**Valuation:** Craft CR 22 / Auto-Buy WS 22 (4,480 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 22,
    "design_cr": 22,
    "ssot_name": "Amphibious Work Tug",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Marine Labor",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "arachnid-support-walker",
    "name": "Arachnid Support Walker",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Multi-Legged Spider Tank",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 32,
    "design_dc": 32,
    "cost": 71680,
    "sp": 250,
    "dr": 25,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 71680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A six- or eight-legged all-terrain fire-support tank capable of climbing sheer vertical cliff faces and picking across shattered urban rubble fields impossible for wheeled or tracked armor (+4 multi-leg stability against knockdown). Armed with rapid-fire twin electromagnetic railguns (Penetration 10), it serves as an elevated mobile overwatch platform for mountain and asteroid infantry.",
    "mechanic": "Armament: Railguns (Kinetic Penetration) | Role: Difficult Terrain Support | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 25 | Propulsion: Standard | Crew: 1 | Craft CR: 32 (71,680 Cr)",
    "keywords": "arachnid support walker, mecha, vehicle, military ground vehicle, multi-legged spider tank, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A six- or eight-legged all-terrain fire-support tank capable of climbing sheer vertical cliff faces and picking across shattered urban rubble fields impossible for wheeled or tracked armor (+4 multi-leg stability against knockdown). Armed with rapid-fire twin electromagnetic railguns (Penetration 10), it serves as an elevated mobile overwatch platform for mountain and asteroid infantry.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Difficult Terrain Support\n\n**Primary Armament:** Railguns (Kinetic Penetration)\n\n**Valuation:** Craft CR 32 / Auto-Buy WS 32 (71,680 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 32,
    "design_cr": 32,
    "ssot_name": "Arachnid Support Walker",
    "domain": "Combat Ground",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Difficult Terrain Support",
    "armament": "Railguns (Kinetic Penetration)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "armored-corporate-transporter",
    "name": "Armored Corporate Transporter",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Wheeled (6x6) Bullion Truck",
    "propulsion": "Wheeled (6x6)",
    "size": "Huge",
    "crew": "2",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 250,
    "dr": 22,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A six-wheeled (6x6), ultra-secure windowless vault-truck built to move bullion, black-budget prototypes, or high-risk prisoners. Navigating purely via external multi-spectrum cameras and sensor blisters, its over-pressurized hull is hardened against Voltic EMP bursts and Bio / Corrosive chemical attacks, backed by an automated roof turret (PR 1 Automata / Operation Software Strike 15–25).",
    "mechanic": "Run-flat tires, windowless sensor cab, automated PR 1 turret defense. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 22 | Propulsion: Wheeled (6x6) | Crew: 2 | Craft CR: 25 (10,240 Cr)",
    "keywords": "armored corporate transporter, mecha, vehicle, utility vehicle, wheeled (6x6) bullion truck, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A six-wheeled (6x6), ultra-secure windowless vault-truck built to move bullion, black-budget prototypes, or high-risk prisoners. Navigating purely via external multi-spectrum cameras and sensor blisters, its over-pressurized hull is hardened against Voltic EMP bursts and Bio / Corrosive chemical attacks, backed by an automated roof turret (PR 1 Automata / Operation Software Strike 15–25).\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 22 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Wheeled (6x6) | **Crew:** 2 | **Role:** High-Value Cargo\n\n**Key Features:** Run-flat tires, windowless sensor cab, automated PR 1 turret defense.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Armored Corporate Transporter",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "High-Value Cargo",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "armored-grav-gunship",
    "name": "Armored Grav-Gunship",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Gravitic Close-Air-Support",
    "propulsion": "Gravitic / Jet",
    "size": "Huge",
    "crew": "2",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 34,
    "design_dc": 34,
    "cost": 122880,
    "sp": 250,
    "dr": 30,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 122880,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "Effectively a floating atmospheric tank (Huge 250 SP, TL 4) engineered for low-altitude close air support. Using whisper-silent anti-gravity coils to loiter motionless behind urban spires or canyon rims in a nap-of-the-earth flight profile (+4 Stealth against thermal/acoustic detection), it pops up solely to unleash devastating barrages of anti-armor Concussive missiles before dropping back behind cover, wrapped in heavy ventral plating against ground fire.",
    "mechanic": "Heavy belly armor, silent nap-of-the-earth flight profile. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 30 | Propulsion: Gravitic / Jet | Crew: 2 | Craft CR: 34 (122,880 Cr)",
    "keywords": "armored grav-gunship, mecha, vehicle, aircraft, gravitic close-air-support, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "Effectively a floating atmospheric tank (Huge 250 SP, TL 4) engineered for low-altitude close air support. Using whisper-silent anti-gravity coils to loiter motionless behind urban spires or canyon rims in a nap-of-the-earth flight profile (+4 Stealth against thermal/acoustic detection), it pops up solely to unleash devastating barrages of anti-armor Concussive missiles before dropping back behind cover, wrapped in heavy ventral plating against ground fire.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 30 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Gravitic / Jet | **Crew:** 2 | **Role:** Close Air Support\n\n**Key Features:** Heavy belly armor, silent nap-of-the-earth flight profile.\n\n**Valuation:** Craft CR 34 / Auto-Buy WS 34 (122,880 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 34,
    "design_cr": 34,
    "ssot_name": "Armored Grav-Gunship",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Close Air Support",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "hyper-luxury-coupe",
    "name": "Armored Hyper-Luxury Coupe",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Armored VIP Aerocar",
    "propulsion": "Vector Thrust",
    "size": "Large",
    "crew": "2 (1 + 1)",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 100,
    "dr": 20,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A sleek, sculpted aerodynamic shell concealing military-grade composite armor plating and active point-defense countermeasures beneath bespoke coachwork. Designed for corporate executives and planetary magistrates, it features a hermetically sealed cabin with independent life support and acoustic isolation, shielding VIP occupants from urban pollution, street crossfire, and ambush hazards.",
    "mechanic": "Heavy composite plating, active defense systems, opulent sealed interior. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 20 | Propulsion: Vector Thrust | Crew: 2 (1 + 1) | Craft CR: 30 (40,960 Cr)",
    "keywords": "armored hyper-luxury coupe, mecha, vehicle, civilian vehicle, armored vip aerocar, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A sleek, sculpted aerodynamic shell concealing military-grade composite armor plating and active point-defense countermeasures beneath bespoke coachwork. Designed for corporate executives and planetary magistrates, it features a hermetically sealed cabin with independent life support and acoustic isolation, shielding VIP occupants from urban pollution, street crossfire, and ambush hazards.\n\n\n\n**Classification:** Civilian Vehicle (Hyper-Luxury Coupe)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 20 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Vector Thrust | **Crew:** 2 (1 + 1) | **Role:** VIP Transport\n\n**Key Features:** Heavy composite plating, active defense systems, opulent sealed interior.\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Hyper-Luxury Coupe",
    "aliases": [
      "Hyper-Luxury Coupe"
    ],
    "domain": "Civilian Transit",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "VIP Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "armored-step-van",
    "name": "Armored Step-Van",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Wheeled Security Van",
    "propulsion": "Wheeled",
    "size": "Huge",
    "crew": "2 + 4",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 22,
    "design_dc": 22,
    "cost": 4480,
    "sp": 250,
    "dr": 15,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 4480,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "The discreet standard vehicle for secure urban bullion delivery, corporate response squads, and municipal tactical breach divisions (normalized from archival SWAT nomenclature per LAW-36). Behind a boxy, intentionally nondescript exterior with sliding doors and reinforced run-flat tires, its modular rear bay accommodates encrypted surveillance racks, drone launch lockers, or squad breach gear.",
    "mechanic": "Discreet composite armor, drone racks, encrypted comms. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 15 | Propulsion: Wheeled | Crew: 2 + 4 | Craft CR: 22 (4,480 Cr)",
    "keywords": "armored step-van, mecha, vehicle, utility vehicle, wheeled security van, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "The discreet standard vehicle for secure urban bullion delivery, corporate response squads, and municipal tactical breach divisions (normalized from archival SWAT nomenclature per LAW-36). Behind a boxy, intentionally nondescript exterior with sliding doors and reinforced run-flat tires, its modular rear bay accommodates encrypted surveillance racks, drone launch lockers, or squad breach gear.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 15 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Wheeled | **Crew:** 2 + 4 | **Role:** Secure Logistics\n\n**Key Features:** Discreet composite armor, drone racks, encrypted comms.\n\n**Valuation:** Craft CR 22 / Auto-Buy WS 22 (4,480 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 22,
    "design_cr": 22,
    "ssot_name": "Armored Step-Van",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Secure Logistics",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "atmospheric-interceptor",
    "name": "Atmospheric Interceptor",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Air Superiority Fighter",
    "propulsion": "Repulsor / Jet / Airbrake",
    "size": "Huge",
    "crew": "2",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 250,
    "dr": 18,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A dedicated swept-wing or repulsor-assisted fighter jet (Huge 250 SP, +4 Racing/Interceptor Handling Mod) built specifically to hunt hostile aircraft and dropships. Incredibly fast at supersonic dash speeds (Piloting + Ace Pilot +30% max speed) yet unable to hover and lightly plated, it mounts high-G airbrakes and specialized tactical harpoon tow-cables alongside beyond-visual-range missiles and CR 15+ electronic warfare suites (Knowledge [Computers]) to dominate planetary skies.",
    "mechanic": "Harpoon tow-cables, high agility (+4 Handling), fragile hull. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 18 | Propulsion: Repulsor / Jet / Airbrake | Crew: 2 | Craft CR: 35 (163,840 Cr)",
    "keywords": "atmospheric interceptor, mecha, vehicle, aircraft, air superiority fighter, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A dedicated swept-wing or repulsor-assisted fighter jet (Huge 250 SP, +4 Racing/Interceptor Handling Mod) built specifically to hunt hostile aircraft and dropships. Incredibly fast at supersonic dash speeds (Piloting + Ace Pilot +30% max speed) yet unable to hover and lightly plated, it mounts high-G airbrakes and specialized tactical harpoon tow-cables alongside beyond-visual-range missiles and CR 15+ electronic warfare suites (Knowledge [Computers]) to dominate planetary skies.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 18 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Repulsor / Jet / Airbrake | **Crew:** 2 | **Role:** Air Superiority\n\n**Key Features:** Harpoon tow-cables, high agility (+4 Handling), fragile hull.\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Atmospheric Interceptor",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Air Superiority",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "behemoth-wheeled-fortress",
    "name": "Behemoth Wheeled Fortress",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Multi-Wheel (10x10) Juggernaut",
    "propulsion": "Standard",
    "size": "Colossal",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 42,
    "design_dc": 42,
    "cost": 1146880,
    "sp": 1000,
    "dr": 40,
    "durability": 1000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 1146880,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A towering ten-wheeled (10x10, Colossal 1,000 SP, 20 Mounts / 2.0 Modules berth) mobile overland command center. Far too heavy for civilian bridges or highway overpasses, it relies on crushing its own roadbed straight through rubble and forest. Bristling with multi-arc defensive turrets and carrying an embarked infantry complement, it serves as the armored rallying anchor for an entire theater offensive.",
    "mechanic": "Armament: Missiles / Turrets (Concussive / Kinetic) | Role: Mobile Command / Breakthrough | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 40 | Propulsion: Standard | Crew: 1 | Craft CR: 42 (1,146,880 Cr)",
    "keywords": "behemoth wheeled fortress, mecha, vehicle, military ground vehicle, multi-wheel (10x10) juggernaut, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A towering ten-wheeled (10x10, Colossal 1,000 SP, 20 Mounts / 2.0 Modules berth) mobile overland command center. Far too heavy for civilian bridges or highway overpasses, it relies on crushing its own roadbed straight through rubble and forest. Bristling with multi-arc defensive turrets and carrying an embarked infantry complement, it serves as the armored rallying anchor for an entire theater offensive.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 40 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Mobile Command / Breakthrough\n\n**Primary Armament:** Missiles / Turrets (Concussive / Kinetic)\n\n**Valuation:** Craft CR 42 / Auto-Buy WS 42 (1,146,880 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 42,
    "design_cr": 42,
    "ssot_name": "Behemoth Wheeled Fortress",
    "domain": "Combat Ground",
    "size_variants": [
      "Colossal"
    ],
    "scale_multiplier": 20,
    "mounts": 100,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Mobile Command / Breakthrough",
    "armament": "Missiles / Turrets (Concussive / Kinetic)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "bio-engineered-submersible",
    "name": "Bio-Engineered Living Submersible",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Organic Grown Hull",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 250,
    "dr": 20,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A living organic vessel (Huge 250 SP, TL 4 Special Features Biotechnology) grown from genetically engineered reef-coral, botanical bio-polymers, or leviathan chitin. Propelled by rhythmic, whisper-silent muscular water-jets (+4 Acoustic Stealth), its grown hull possesses lower raw structural DR (fragile against high-Penetration armor-piercing ordnance) than naval alloy plate, but naturally heals minor hull damage over time (1d6 SP/hour bio-regeneration while immersed in nutrient-bearing water, tended via Biotechnologist or Knowledge [Nature]).",
    "mechanic": "Vat-grown coral/chitin hull, silent water-jet propulsion (+4 Stealth), regenerates 1d6 SP/hr, lower base DR (fragile). | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 20 | Propulsion: Standard | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "bio-engineered living submersible, mecha, vehicle, watercraft, organic grown hull, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A living organic vessel (Huge 250 SP, TL 4 Special Features Biotechnology) grown from genetically engineered reef-coral, botanical bio-polymers, or leviathan chitin. Propelled by rhythmic, whisper-silent muscular water-jets (+4 Acoustic Stealth), its grown hull possesses lower raw structural DR (fragile against high-Penetration armor-piercing ordnance) than naval alloy plate, but naturally heals minor hull damage over time (1d6 SP/hour bio-regeneration while immersed in nutrient-bearing water, tended via Biotechnologist or Knowledge [Nature]).\n\n\n\n**Classification:** Nautical Watercraft (Bio-Engineered Submersible)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 20 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Silent Aquatic Transport\n\n**Key Features:** Vat-grown coral/chitin hull, silent water-jet propulsion (+4 Stealth), regenerates 1d6 SP/hr, lower base DR (fragile).\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Bio-Engineered Submersible",
    "aliases": [
      "Bio-Engineered Submersible"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Silent Aquatic Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "bipedal-recon-walker",
    "category": "mecha",
    "name": "Bipedal Recon Walker",
    "domain": "Ground",
    "size": "Large",
    "frame": "Reverse-Joint Light Walker",
    "cost": 13312,
    "craft_dc": 26,
    "sp": 100,
    "dr": 18,
    "mounts": 10,
    "propulsion": "Reverse-Joint Biped",
    "description": "A light, high-speed scout walker (Large x2 scale, 100 SP, 2 Mounts / 0.2 Module; WS 26 / CR 26 \\= 13,312 Cr, single-seat canopy or PR 1 Automata scout configuration) standing on avian reverse-joint (\"chicken-leg\") actuators for rapid sprint acceleration across broken ground. Outfitted with advanced mast sensors (+2 Alertness & Tech Perception) and light chin-mounted defensive energy blasters, its tactical mandate is spotting enemy formations, relaying artillery coordinates, and sprinting clear before heavy fire lands.",
    "mechanic": "Armament: Chin-Mounted Blasters (Energy) & Mast Sensor Suite | Role: Fast Scout Walker (Piloted / PR 1 · Regime 2) | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 18 | Propulsion: Reverse-Joint Biped | Crew: 1 | Craft CR: 26 (13,312 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 13312,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 3,
    "keywords": "bipedal recon walker, mecha, vehicle, mecha / walker, reverse-joint light walker, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 26,
    "classification": "Nautical Watercraft",
    "crew": "1",
    "durability": 100,
    "body": "A light, high-speed scout walker (Large x2 scale, 100 SP, 2 Mounts / 0.2 Module; WS 26 / CR 26 \\= 13,312 Cr, single-seat canopy or PR 1 Automata scout configuration) standing on avian reverse-joint (\"chicken-leg\") actuators for rapid sprint acceleration across broken ground. Outfitted with advanced mast sensors (+2 Alertness & Tech Perception) and light chin-mounted defensive energy blasters, its tactical mandate is spotting enemy formations, relaying artillery coordinates, and sprinting clear before heavy fire lands.\n\n\n\n**Classification:** Nautical Watercraft\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 18 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Reverse-Joint Biped | **Crew:** 1 | **Role:** Fast Scout Walker (Piloted / PR 1 · Regime 2)\n\n**Primary Armament:** Chin-Mounted Blasters (Energy) & Mast Sensor Suite\n\n**Valuation:** Craft CR 26 / Auto-Buy WS 26 (13,312 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 26,
    "design_cr": 26,
    "ssot_name": "Bipedal Recon Walker",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Fast Scout Walker (Piloted / PR 1 · Regime 2)",
    "armament": "Chin-Mounted Blasters (Energy) & Mast Sensor Suite",
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "bluewater-artillery-cruiser",
    "name": "Bluewater Artillery Cruiser",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Displacement Surface Warship",
    "propulsion": "Standard",
    "size": "Enormous",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 50,
    "design_dc": 50,
    "cost": 10485760,
    "sp": 2500,
    "dr": 40,
    "durability": 2500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10485760,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A deep-ocean surface displacement warship (Enormous x40 scale, 2,500 SP, 40 Mounts / 4.0 Modules pier; WS 50 / CR 50 \\= 10,485,760 Cr) armed with long-barrel electromagnetic railguns (Heavy Weapons, Penetration 10) and vertical-launch Concussive cruise missiles capable of striking targets hundreds of miles (hundreds of kilometers) inland (2x Siege Damage against fortifications; 1/10 Enormous+ Proximity Splash across 16 ft / 5 m per LAW-18). It serves as mobile heavy artillery for coastal beachhead invasions.",
    "mechanic": "Long-range naval railguns (Kinetic Penetration) & cruise missiles (Concussive Siege; 1/10 Splash). | Size: Enormous (x40, 2500 SP, 200 Internal Mounts, 40 Garaging Mounts) | DR: 40 | Propulsion: Standard | Crew: 1 | Craft CR: 50 (10,485,760 Cr)",
    "keywords": "bluewater artillery cruiser, mecha, vehicle, watercraft, displacement surface warship, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A deep-ocean surface displacement warship (Enormous x40 scale, 2,500 SP, 40 Mounts / 4.0 Modules pier; WS 50 / CR 50 \\= 10,485,760 Cr) armed with long-barrel electromagnetic railguns (Heavy Weapons, Penetration 10) and vertical-launch Concussive cruise missiles capable of striking targets hundreds of miles (hundreds of kilometers) inland (2x Siege Damage against fortifications; 1/10 Enormous+ Proximity Splash across 16 ft / 5 m per LAW-18). It serves as mobile heavy artillery for coastal beachhead invasions.\n\n\n\n**Classification:** Nautical Watercraft\n\n**Size & Rule-12 Hull:** Enormous (x40) | **SP:** 2500 (Pre-Calculated) | **DR:** 40 | **Internal Mounts:** 200 | **Hangar Footprint:** 40 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Coastal Invasion Fire Support\n\n**Key Features:** Long-range naval railguns (Kinetic Penetration) & cruise missiles (Concussive Siege; 1/10 Splash).\n\n**Valuation:** Craft CR 50 / Auto-Buy WS 50 (10,485,760 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 50,
    "design_cr": 50,
    "ssot_name": "Bluewater Artillery Cruiser",
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Enormous"
    ],
    "scale_multiplier": 40,
    "mounts": 200,
    "internal_mounts": 200,
    "garaging_mounts": 40,
    "role": "Coastal Invasion Fire Support",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "capital-class-warship",
    "name": "Capital-Class Heavy Cruiser",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "Fleet Command Warship",
    "propulsion": "FTL / Antimatter Torch",
    "size": "Mega Colossal",
    "crew": "1",
    "tech_level": 5,
    "meta_level": 0,
    "craft_dc": 60,
    "design_dc": 60,
    "cost": 167772160,
    "sp": 20000,
    "dr": 80,
    "durability": 20000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 167772160,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A city-sized fleet heavy cruiser or sector dreadnought (Mega Colossal [Behemoth-Class naval designation], x320 scale, 20,000 SP, 1,600 internal Mounts, 320 Mounts / 32.0 Modules orbital drydock; WS 60 / CR 60 \\= 167,772,160 Cr, constructed by 100 to 1,000+ shipyard workers ; larger x640+ Leviathan world-ships operate as plot-scale campaign environments) powered by antimatter annihilation torches. Carrying multiple wings of starfighters, embarked marine battalions, thousands of crew (INT bridge Transposed Piloting & Knowledge [Tactics]), multi-thousand-MP layered capital shields, and a spinal-mount main gun (1/10 Proximity Splash across 128 ft / 39 m), its orbital bombardment batteries can shatter stations or crack planetary tectonic plates.",
    "mechanic": "Role: Fleet Flagship / Orbital Siege | Size: Mega Colossal (x320, 20000 SP, 1600 Internal Mounts, 320 Garaging Mounts) | DR: 80 | Propulsion: FTL / Antimatter Torch | Crew: 1 | Craft CR: 60 (167,772,160 Cr)",
    "keywords": "capital-class heavy cruiser, mecha, vehicle, spacecraft, fleet command warship, tl-5",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A city-sized fleet heavy cruiser or sector dreadnought (Mega Colossal [Behemoth-Class naval designation], x320 scale, 20,000 SP, 1,600 internal Mounts, 320 Mounts / 32.0 Modules orbital drydock; WS 60 / CR 60 \\= 167,772,160 Cr, constructed by 100 to 1,000+ shipyard workers ; larger x640+ Leviathan world-ships operate as plot-scale campaign environments) powered by antimatter annihilation torches. Carrying multiple wings of starfighters, embarked marine battalions, thousands of crew (INT bridge Transposed Piloting & Knowledge [Tactics]), multi-thousand-MP layered capital shields, and a spinal-mount main gun (1/10 Proximity Splash across 128 ft / 39 m), its orbital bombardment batteries can shatter stations or crack planetary tectonic plates.\n\n\n\n**Classification:** Interstellar Spacecraft (Capital-Class Warship)\n\n**Size & Rule-12 Hull:** Mega Colossal (x320) | **SP:** 20000 (Pre-Calculated) | **DR:** 80 | **Internal Mounts:** 1600 | **Hangar Footprint:** 320 Mounts\n\n**Propulsion:** FTL / Antimatter Torch | **Crew:** 1 | **Role:** Fleet Flagship / Orbital Siege\n\n**Valuation:** Craft CR 60 / Auto-Buy WS 60 (167,772,160 Cr)",
    "recommended_tl": [
      "TL 5"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 60,
    "design_cr": 60,
    "ssot_name": "Capital-Class Warship",
    "aliases": [
      "Capital-Class Warship"
    ],
    "domain": "Orbital / Void",
    "size_variants": [
      "Mega Colossal"
    ],
    "scale_multiplier": 320,
    "mounts": 1600,
    "internal_mounts": 1600,
    "garaging_mounts": 320,
    "role": "Fleet Flagship / Orbital Siege",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "civilian-vtol-aerodyne",
    "name": "Civilian VTOL Aerodyne",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "VTOL Luxury Aerocar",
    "propulsion": "Vectored Thrust / Ducted Fan",
    "size": "Large",
    "crew": "1 + 3",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 100,
    "dr": 10,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A sleek executive luxury flying car (Large 100 SP, 2 Mounts pad footprint) propelled by shrouded ducted fans or vectored micro-jet thrusters. Capable of pinpoint vertical takeoff and landing (VTOL) to dock at high-altitude skyscraper landing pads and orbital-tether balconies, it serves as the signature daily transport of upper-tier citizens in vertical arcologies above street-level gridlock.",
    "mechanic": "Vertical landing, hovering, luxury cabin interior. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 10 | Propulsion: Vectored Thrust / Ducted Fan | Crew: 1 + 3 | Craft CR: 25 (10,240 Cr)",
    "keywords": "civilian vtol aerodyne, mecha, vehicle, aircraft, vtol luxury aerocar, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A sleek executive luxury flying car (Large 100 SP, 2 Mounts pad footprint) propelled by shrouded ducted fans or vectored micro-jet thrusters. Capable of pinpoint vertical takeoff and landing (VTOL) to dock at high-altitude skyscraper landing pads and orbital-tether balconies, it serves as the signature daily transport of upper-tier citizens in vertical arcologies above street-level gridlock.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Vectored Thrust / Ducted Fan | **Crew:** 1 + 3 | **Role:** Urban VIP Transport\n\n**Key Features:** Vertical landing, hovering, luxury cabin interior.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Civilian VTOL Aerodyne",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Urban VIP Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "cloaked-torpedo-skiff",
    "name": "Cloaked Torpedo Skiff",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Planing Ambush Hull",
    "propulsion": "Standard",
    "size": "Large",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 32,
    "design_dc": 32,
    "cost": 71680,
    "sp": 100,
    "dr": 15,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 71680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A compact, fast littoral planing attack boat (Large 100 SP, 2 Mounts) wrapped in holographic wave-mimic projectors and active optical camouflage (+5 visual/optical Stealth) that blend its silhouette into the surrounding ocean surface. Lying motionless along shipping channels, it executes close-range ambush spreads of heavy Concussive torpedoes against larger capital hulls before vanishing into sea mist.",
    "mechanic": "Holographic / active optical camouflage (+5 Stealth), heavy Concussive torpedo tubes. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 15 | Propulsion: Standard | Crew: 1 | Craft CR: 32 (71,680 Cr)",
    "keywords": "cloaked torpedo skiff, mecha, vehicle, watercraft, planing ambush hull, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A compact, fast littoral planing attack boat (Large 100 SP, 2 Mounts) wrapped in holographic wave-mimic projectors and active optical camouflage (+5 visual/optical Stealth) that blend its silhouette into the surrounding ocean surface. Lying motionless along shipping channels, it executes close-range ambush spreads of heavy Concussive torpedoes against larger capital hulls before vanishing into sea mist.\n\n\n\n**Classification:** Nautical Watercraft\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 15 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Naval Ambush / Strike\n\n**Key Features:** Holographic / active optical camouflage (+5 Stealth), heavy Concussive torpedo tubes.\n\n**Valuation:** Craft CR 32 / Auto-Buy WS 32 (71,680 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 32,
    "design_cr": 32,
    "ssot_name": "Cloaked Torpedo Skiff",
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Naval Ambush / Strike",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "coastal-bombardment-monitor",
    "name": "Coastal Bombardment Monitor",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Shallow-Draft Armored Barge",
    "propulsion": "Standard",
    "size": "Gargantuan",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 38,
    "design_dc": 38,
    "cost": 376832,
    "sp": 500,
    "dr": 38,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 376832,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A flat-bottomed, shallow-draft armored gun-barge (Gargantuan 500 SP, eligible for LAW-35 -5 CR TL 2 ironclad militia fabrication) carrying heavy casemate armor plating and a single massive mech- or siege-class main cannon (Heavy Weapons, 2x Siege Damage). Designed to patrol river deltas, flooded swamps, and shallow archipelagos, it locks down littoral approaches and delivers devastating point-blank fire support.",
    "mechanic": "Heavy casemate armor DR, single oversized mech/siege-class main cannon (2x Siege). | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 38 | Propulsion: Standard | Crew: 1 | Craft CR: 38 (376,832 Cr)",
    "keywords": "coastal bombardment monitor, mecha, vehicle, watercraft, shallow-draft armored barge, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A flat-bottomed, shallow-draft armored gun-barge (Gargantuan 500 SP, eligible for LAW-35 -5 CR TL 2 ironclad militia fabrication) carrying heavy casemate armor plating and a single massive mech- or siege-class main cannon (Heavy Weapons, 2x Siege Damage). Designed to patrol river deltas, flooded swamps, and shallow archipelagos, it locks down littoral approaches and delivers devastating point-blank fire support.\n\n\n\n**Classification:** Nautical Watercraft\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 38 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Littoral & Riverine Area Denial\n\n**Key Features:** Heavy casemate armor DR, single oversized mech/siege-class main cannon (2x Siege).\n\n**Valuation:** Craft CR 38 / Auto-Buy WS 38 (376,832 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 38,
    "design_cr": 38,
    "ssot_name": "Coastal Bombardment Monitor",
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Littoral & Riverine Area Denial",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "combined-arms-heavy-tank",
    "name": "Combined-Arms Heavy Tank",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Tracked Heavy Tank",
    "propulsion": "Standard",
    "size": "Gargantuan",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 500,
    "dr": 38,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A versatile, self-sufficient tracked heavy battle tank (Gargantuan 500 SP) equipped with a mix of guided missile cells for long-range Concussive engagement and rapid-tracking point-defense Laser emitters (PR 1–2 Automata or Operation Software Strike 20). Engineered to spearhead breakthroughs without dedicated infantry or anti-air escorts, it handles hostile aircraft and light flanking skimmers independently alongside main armor.",
    "mechanic": "Armament: Energy & Missiles (Laser / Concussive) | Role: General Purpose Combat | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 38 | Propulsion: Standard | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "keywords": "combined-arms heavy tank, mecha, vehicle, military ground vehicle, tracked heavy tank, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A versatile, self-sufficient tracked heavy battle tank (Gargantuan 500 SP) equipped with a mix of guided missile cells for long-range Concussive engagement and rapid-tracking point-defense Laser emitters (PR 1–2 Automata or Operation Software Strike 20). Engineered to spearhead breakthroughs without dedicated infantry or anti-air escorts, it handles hostile aircraft and light flanking skimmers independently alongside main armor.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 38 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** General Purpose Combat\n\n**Primary Armament:** Energy & Missiles (Laser / Concussive)\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Combined-Arms Heavy Tank",
    "domain": "Combat Ground",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "General Purpose Combat",
    "armament": "Energy & Missiles (Laser / Concussive)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "construction-exoskeleton",
    "name": "Construction Exoskeleton",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Bipedal Industrial Mech",
    "propulsion": "Bipedal Mech",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 20,
    "design_dc": 20,
    "cost": 2560,
    "sp": 100,
    "dr": 15,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2560,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An open-frame powered loader suit that amplifies the operator's lifting and carrying leverage fifty-fold (Large x2 Robotic Strength parity). Devoid of combat armor plates—leaving the operator's body visible inside the structural steel roll cage—it mounts locking hydraulic clamps and heavy-duty servos for positioning structural girders and ordnance pods (compare wearable Load-Lifter Rig and military walkers).",
    "mechanic": "Locking hydraulic claws, open roll cage, unarmored industrial frame. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 15 | Propulsion: Bipedal Mech | Crew: 1 | Craft CR: 20 (2,560 Cr)",
    "keywords": "construction exoskeleton, mecha, vehicle, utility vehicle, bipedal industrial mech, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An open-frame powered loader suit that amplifies the operator's lifting and carrying leverage fifty-fold (Large x2 Robotic Strength parity). Devoid of combat armor plates—leaving the operator's body visible inside the structural steel roll cage—it mounts locking hydraulic clamps and heavy-duty servos for positioning structural girders and ordnance pods (compare wearable Load-Lifter Rig and military walkers).\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 15 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Bipedal Mech | **Crew:** 1 | **Role:** Heavy Lifting\n\n**Key Features:** Locking hydraulic claws, open roll cage, unarmored industrial frame.\n\n**Valuation:** Craft CR 20 / Auto-Buy WS 20 (2,560 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 20,
    "design_cr": 20,
    "ssot_name": "Construction Exoskeleton",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Heavy Lifting",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "conventional-attack-rotorcraft",
    "name": "Conventional Attack Rotorcraft",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Stealth Attack Helicopter",
    "propulsion": "Rotor / Tail Rotor",
    "size": "Huge",
    "crew": "2",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 250,
    "dr": 20,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A tandem-seat attack helicopter gunship sculpted with radar-absorbent stealth faceting (+4 Stealth against radar sensors). Significantly cheaper to fabricate (WS 30 / 40,960 Cr, with LAW-35 -5 CR TL 2 conventional rotorcraft variants at CR 25 \\= 10,240 Cr) and acoustically quieter at tree-top hover than roaring jet VTOLs, it excels at surprise anti-armor ambushes and frontier counter-insurgency operations with guided missiles and a helmet-slaved chin-turret.",
    "mechanic": "Guided missiles, slaved chin-turret, radar-stealth coating. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 20 | Propulsion: Rotor / Tail Rotor | Crew: 2 | Craft CR: 30 (40,960 Cr)",
    "keywords": "conventional attack rotorcraft, mecha, vehicle, aircraft, stealth attack helicopter, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A tandem-seat attack helicopter gunship sculpted with radar-absorbent stealth faceting (+4 Stealth against radar sensors). Significantly cheaper to fabricate (WS 30 / 40,960 Cr, with LAW-35 -5 CR TL 2 conventional rotorcraft variants at CR 25 \\= 10,240 Cr) and acoustically quieter at tree-top hover than roaring jet VTOLs, it excels at surprise anti-armor ambushes and frontier counter-insurgency operations with guided missiles and a helmet-slaved chin-turret.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 20 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Rotor / Tail Rotor | **Crew:** 2 | **Role:** Anti-Armor / Frontier Insurgency\n\n**Key Features:** Guided missiles, slaved chin-turret, radar-stealth coating.\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Conventional Attack Rotorcraft",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Anti-Armor / Frontier Insurgency",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "cycle-rugged-frame",
    "category": "mecha",
    "name": "Cycle (Rugged Frame)",
    "domain": "Ground",
    "size": "Medium",
    "frame": "Manual Geared Transport",
    "cost": 18,
    "craft_dc": 2,
    "sp": 50,
    "dr": 5,
    "mounts": 5,
    "propulsion": "Manual (Pedal / Gear)",
    "description": "A ruggedized two-wheeled frame with all-terrain suspension for urban or wilderness traversal. It uses Manual (Pedal / Gear) propulsion and includes a multi-ratio Gear System for mechanical advantage on inclines alongside an integrated rear Cargo Rack.",
    "mechanic": "Role: Manual Geared Transport | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 5 | Propulsion: Manual (Pedal / Gear) | Crew: 1 | Craft CR: 2 (18 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 18,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 3,
    "keywords": "cycle (rugged frame), mecha, vehicle, personal mobility, manual geared transport, tl-1",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 2,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 50,
    "body": "A ruggedized two-wheeled frame with all-terrain suspension for urban or wilderness traversal. It uses Manual (Pedal / Gear) propulsion and includes a multi-ratio Gear System for mechanical advantage on inclines alongside an integrated rear Cargo Rack.\n\n\n\n**Classification:** Personal Mobility (Cycle)\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 5 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Manual (Pedal / Gear) | **Crew:** 1 | **Role:** Manual Geared Transport\n\n**Valuation:** Craft CR 2 / Auto-Buy WS 2 (18 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 2,
    "design_cr": 2,
    "ssot_name": "Cycle",
    "aliases": [
      "Cycle"
    ],
    "size_variants": [
      "Medium"
    ],
    "scale_multiplier": 1,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Manual Geared Transport",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "deep-sea-industrial-sub",
    "name": "Deep-Sea Industrial Submersible",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Reinforced Bathysphere",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 250,
    "dr": 35,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A thick-walled, spherical titanium-carbide composite pressure bathysphere (Huge 250 SP, 5 Mounts / 0.5 Module cradle) bristling with high-pressure hydraulic manipulator arms (+2 STR lifting), rock-drills, and high-output floodlights. Crawling or hovering along abyssal ocean floors under crushing kilobar pressures, it mines polymetallic manganese nodules, services deep geothermal taps, and splices undersea communication cables (Vocation [Engineer / Mechanic]).",
    "mechanic": "Crush-depth hull, high-pressure hydraulic manipulator arms (+2 STR), floodlights. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 35 | Propulsion: Standard | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "deep-sea industrial submersible, mecha, vehicle, watercraft, reinforced bathysphere, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A thick-walled, spherical titanium-carbide composite pressure bathysphere (Huge 250 SP, 5 Mounts / 0.5 Module cradle) bristling with high-pressure hydraulic manipulator arms (+2 STR lifting), rock-drills, and high-output floodlights. Crawling or hovering along abyssal ocean floors under crushing kilobar pressures, it mines polymetallic manganese nodules, services deep geothermal taps, and splices undersea communication cables (Vocation [Engineer / Mechanic]).\n\n\n\n**Classification:** Nautical Watercraft (Deep-Sea Industrial Sub)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 35 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Abyssal Mining / Cable Repair\n\n**Key Features:** Crush-depth hull, high-pressure hydraulic manipulator arms (+2 STR), floodlights.\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Deep-Sea Industrial Sub",
    "aliases": [
      "Deep-Sea Industrial Sub"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Abyssal Mining / Cable Repair",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "family-skimmer",
    "name": "Enclosed Family Skimmer",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Repulsor Sedan",
    "propulsion": "Repulsion Field",
    "size": "Huge",
    "crew": "1 + 3",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 22,
    "design_dc": 22,
    "cost": 4480,
    "sp": 250,
    "dr": 10,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 4480,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "The standard suburban transport for the interstellar middle class. It hovers 3 ft / 1 m off the roadway on a cushioned repulsion field, offering a smooth, quiet ride. The cabin is soundproofed, protected by inertial crash-safety fields, and fitted with panoramic entertainment screens that insulate the family unit from the noise of the outside world.",
    "mechanic": "Sealed canopy, crash-safety fields, moderate commuter speed. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 10 | Propulsion: Repulsion Field | Crew: 1 + 3 | Craft CR: 22 (4,480 Cr)",
    "keywords": "enclosed family skimmer, mecha, vehicle, civilian vehicle, repulsor sedan, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "The standard suburban transport for the interstellar middle class. It hovers 3 ft / 1 m off the roadway on a cushioned repulsion field, offering a smooth, quiet ride. The cabin is soundproofed, protected by inertial crash-safety fields, and fitted with panoramic entertainment screens that insulate the family unit from the noise of the outside world.\n\n\n\n**Classification:** Civilian Vehicle (Family Skimmer)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Repulsion Field | **Crew:** 1 + 3 | **Role:** Civilian Transit\n\n**Key Features:** Sealed canopy, crash-safety fields, moderate commuter speed.\n\n**Valuation:** Craft CR 22 / Auto-Buy WS 22 (4,480 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 22,
    "design_cr": 22,
    "ssot_name": "Family Skimmer",
    "aliases": [
      "Family Skimmer"
    ],
    "domain": "Civilian Transit",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Civilian Transit",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "exo-oceanic-explorer",
    "name": "Exo-Oceanic Explorer Sub",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Universal Cryo/Chem Submersible",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 250,
    "dr": 30,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A specialized universal deep-submersible (Huge 250 SP, WS 35 / 163,840 Cr) engineered expressly for non-water alien seas—such as cryogenic hydrocarbon exo-moons with lakes of liquid methane or ethane and caustic worlds awash in liquid ammonia. Triple-redundant thermal insulation and chemically inert seals grant hull immunity to extreme ambient Cryo cold and Corrosive solvent degradation (Damage Types).",
    "mechanic": "Cryo thermal insulation & Corrosive resistance for liquid methane & ammonia seas. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 30 | Propulsion: Standard | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "keywords": "exo-oceanic explorer sub, mecha, vehicle, watercraft, universal cryo/chem submersible, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A specialized universal deep-submersible (Huge 250 SP, WS 35 / 163,840 Cr) engineered expressly for non-water alien seas—such as cryogenic hydrocarbon exo-moons with lakes of liquid methane or ethane and caustic worlds awash in liquid ammonia. Triple-redundant thermal insulation and chemically inert seals grant hull immunity to extreme ambient Cryo cold and Corrosive solvent degradation (Damage Types).\n\n\n\n**Classification:** Nautical Watercraft (Exo-Oceanic Explorer)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 30 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Exotic World Xenology\n\n**Key Features:** Cryo thermal insulation & Corrosive resistance for liquid methane & ammonia seas.\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Exo-Oceanic Explorer",
    "aliases": [
      "Exo-Oceanic Explorer"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Exotic World Xenology",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "fast-tramp-freighter",
    "category": "mecha",
    "name": "Fast Tramp Freighter",
    "domain": "Space",
    "size": "Colossal",
    "frame": "Modified Light Freighter",
    "cost": 3407872,
    "craft_dc": 46,
    "sp": 1000,
    "dr": 30,
    "mounts": 100,
    "propulsion": "Modified Hyperdrive",
    "description": "A scarred, heavily modified light cargo ship (150–250 metric tons, Colossal 1,000 SP) whose independent captain has sacrificed standard container volume for souped-up hyperdrives, pop-up quad laser turrets (Heavy Energy), and CR 20+ sensor-baffled smuggling compartments (Interstellar Trade ; imposes -4 or higher on customs Tech Perception sweeps). It is the iconic mobile home and livelihood of freelance crews operating along the frontier fringe of interstellar law.",
    "mechanic": "Role: Smuggling / Priority Cargo | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 30 | Propulsion: Modified Hyperdrive | Crew: 1 | Craft CR: 46 (3,407,872 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 3407872,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 3,
    "keywords": "fast tramp freighter, mecha, vehicle, spacecraft, modified light freighter, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 46,
    "classification": "Interstellar Spacecraft",
    "crew": "1",
    "durability": 1000,
    "body": "A scarred, heavily modified light cargo ship (150–250 metric tons, Colossal 1,000 SP) whose independent captain has sacrificed standard container volume for souped-up hyperdrives, pop-up quad laser turrets (Heavy Energy), and CR 20+ sensor-baffled smuggling compartments (Interstellar Trade ; imposes -4 or higher on customs Tech Perception sweeps). It is the iconic mobile home and livelihood of freelance crews operating along the frontier fringe of interstellar law.\n\n\n\n**Classification:** Interstellar Spacecraft\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 30 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** Modified Hyperdrive | **Crew:** 1 | **Role:** Smuggling / Priority Cargo\n\n**Valuation:** Craft CR 46 / Auto-Buy WS 46 (3,407,872 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 46,
    "design_cr": 46,
    "ssot_name": "Fast Tramp Freighter",
    "size_variants": [
      "Colossal"
    ],
    "scale_multiplier": 20,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Smuggling / Priority Cargo",
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "flight-capable-assault-armor",
    "name": "Flight-Capable Assault Power Armor",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Vectored-Jet Power Armor",
    "propulsion": "Vectored Jet / Winged Biped",
    "size": "Large",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 32,
    "design_dc": 32,
    "cost": 71680,
    "sp": 100,
    "dr": 28,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 71680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A human-scale Power Armor suit (Medium / Large Regime 1, 1–2 Mounts, comparable to high-tier jump suits) fitted with integrated dorsal jump-jets and variable-geometry wings (Soar flight paces per LAW-22). Wearers fly short tactical bounds to outflank entrenched enemies or drop directly from high-altitude transports into combat with compact railguns and micro-missiles blazing.",
    "mechanic": "Armament: Compact Railgun (Kinetic) / Micro-Missiles (Concussive) | Role: Jump / Winged Power Armor (Regime 1) | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 28 | Propulsion: Vectored Jet / Winged Biped | Crew: 1 | Craft CR: 32 (71,680 Cr)",
    "keywords": "flight-capable assault power armor, mecha, vehicle, mecha / walker, vectored-jet power armor, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A human-scale Power Armor suit (Medium / Large Regime 1, 1–2 Mounts, comparable to high-tier jump suits) fitted with integrated dorsal jump-jets and variable-geometry wings (Soar flight paces per LAW-22). Wearers fly short tactical bounds to outflank entrenched enemies or drop directly from high-altitude transports into combat with compact railguns and micro-missiles blazing.\n\n\n\n**Classification:** Nautical Watercraft (Flight-Capable Assault Armor)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 28 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Vectored Jet / Winged Biped | **Crew:** 1 | **Role:** Jump / Winged Power Armor (Regime 1)\n\n**Primary Armament:** Compact Railgun (Kinetic) / Micro-Missiles (Concussive)\n\n**Valuation:** Craft CR 32 / Auto-Buy WS 32 (71,680 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 32,
    "design_cr": 32,
    "ssot_name": "Flight-Capable Assault Armor",
    "aliases": [
      "Flight-Capable Assault Armor"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Medium",
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Jump / Winged Power Armor (Regime 1)",
    "armament": "Compact Railgun (Kinetic) / Micro-Missiles (Concussive)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "forestry-deforestation-walker",
    "name": "Forestry Deforestation Walker",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Bipedal Logging Mech",
    "propulsion": "Bipedal Mech",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 100,
    "dr": 16,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A heavy bipedal timber-mech equipped with a massive industrial chain-blade saw on one arm and a high-crush hydraulic claw for gripping trunks on the other. Counter-rotating thoracic gyroscopes stabilize the frame against tipping when felling colossal xeno-timber in untamed jungle sectors.",
    "mechanic": "Industrial chain-blade arm, hydraulic tree-grapple, gyro-stabilizers. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 16 | Propulsion: Bipedal Mech | Crew: 1 | Craft CR: 25 (10,240 Cr)",
    "keywords": "forestry deforestation walker, mecha, vehicle, utility vehicle, bipedal logging mech, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A heavy bipedal timber-mech equipped with a massive industrial chain-blade saw on one arm and a high-crush hydraulic claw for gripping trunks on the other. Counter-rotating thoracic gyroscopes stabilize the frame against tipping when felling colossal xeno-timber in untamed jungle sectors.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 16 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Bipedal Mech | **Crew:** 1 | **Role:** Logging\n\n**Key Features:** Industrial chain-blade arm, hydraulic tree-grapple, gyro-stabilizers.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Forestry Deforestation Walker",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Large",
      "Huge"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Logging",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "frontier-battlecruiser",
    "name": "Frontier Battlecruiser (1200-Ton)",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "1200-Ton Patrol Cruiser",
    "propulsion": "Military Jump Drive / Fusion",
    "size": "Titanic",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 55,
    "design_dc": 55,
    "cost": 41943040,
    "sp": 5000,
    "dr": 55,
    "durability": 5000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 41943040,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A long-endurance 1,200-metric-ton (1,320-short-ton) naval patrol warship (Titanic x80 scale, 5,000 SP, 400 internal Mounts, 80 Mounts / 8.0 Modules drydock berth; WS 55 / CR 55 \\= 41,943,040 Cr) designed for multi-month autonomous patrols across isolated colonial sectors. Outfitted with oversized deuterium fuel bunkers, Tier 3 onboard repair bays (Vocation [Engineer] Rank 6+ per LAW-12), 1,000+ MP Module-scale deflector arrays, marine boarding detachments, and spinal/turret batteries (1/10 Proximity Splash across 32 ft / 10 m), it hunts pirate flotillas and enforces customs blockades.",
    "mechanic": "Role: System Defense / Colonial Law | Size: Titanic (x80, 5000 SP, 400 Internal Mounts, 80 Garaging Mounts) | DR: 55 | Propulsion: Military Jump Drive / Fusion | Crew: 1 | Craft CR: 55 (41,943,040 Cr)",
    "keywords": "frontier battlecruiser (1200-ton), mecha, vehicle, spacecraft, 1200-ton patrol cruiser, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A long-endurance 1,200-metric-ton (1,320-short-ton) naval patrol warship (Titanic x80 scale, 5,000 SP, 400 internal Mounts, 80 Mounts / 8.0 Modules drydock berth; WS 55 / CR 55 \\= 41,943,040 Cr) designed for multi-month autonomous patrols across isolated colonial sectors. Outfitted with oversized deuterium fuel bunkers, Tier 3 onboard repair bays (Vocation [Engineer] Rank 6+ per LAW-12), 1,000+ MP Module-scale deflector arrays, marine boarding detachments, and spinal/turret batteries (1/10 Proximity Splash across 32 ft / 10 m), it hunts pirate flotillas and enforces customs blockades.\n\n\n\n**Classification:** Interstellar Spacecraft (Frontier Battlecruiser)\n\n**Size & Rule-12 Hull:** Titanic (x80) | **SP:** 5000 (Pre-Calculated) | **DR:** 55 | **Internal Mounts:** 400 | **Hangar Footprint:** 80 Mounts\n\n**Propulsion:** Military Jump Drive / Fusion | **Crew:** 1 | **Role:** System Defense / Colonial Law\n\n**Valuation:** Craft CR 55 / Auto-Buy WS 55 (41,943,040 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 55,
    "design_cr": 55,
    "ssot_name": "Frontier Battlecruiser",
    "aliases": [
      "Frontier Battlecruiser"
    ],
    "domain": "Orbital / Void",
    "size_variants": [
      "Titanic"
    ],
    "scale_multiplier": 80,
    "mounts": 400,
    "internal_mounts": 400,
    "garaging_mounts": 80,
    "role": "System Defense / Colonial Law",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "general-purpose-light-mecha",
    "name": "General Purpose Light Mecha (4m)",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "4-Meter Tactical Walker",
    "propulsion": "Bipedal / Skating Treads",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 100,
    "dr": 25,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An agile 4-meter (13-foot) tall tactical walker (Large x2 scale, 100 SP, 2 Mounts / 0.2 Module, single-pilot cockpit or PR 1 Algorithmic Automata configuration) that bridges the tactical gap between infantry squads and main battle tanks. Capable of bipedal urban climbing (Piloting) and high-speed road skating on retractable ground treads, it wields a modular autocannon rifle and shoulder rocket pod in articulated hands like an oversized infantryman.",
    "mechanic": "Armament: Handheld Autocannon (Kinetic) / Rocket Pod (Concussive) | Role: 4 m / 13 ft Tactical Walker (Piloted / PR 1 · Regime 2) | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 25 | Propulsion: Bipedal / Skating Treads | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "general purpose light mecha (4m), mecha, vehicle, mecha / walker, 4-meter tactical walker, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An agile 4-meter (13-foot) tall tactical walker (Large x2 scale, 100 SP, 2 Mounts / 0.2 Module, single-pilot cockpit or PR 1 Algorithmic Automata configuration) that bridges the tactical gap between infantry squads and main battle tanks. Capable of bipedal urban climbing (Piloting) and high-speed road skating on retractable ground treads, it wields a modular autocannon rifle and shoulder rocket pod in articulated hands like an oversized infantryman.\n\n\n\n**Classification:** Nautical Watercraft (General Purpose Light Mecha)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Bipedal / Skating Treads | **Crew:** 1 | **Role:** 4 m / 13 ft Tactical Walker (Piloted / PR 1 · Regime 2)\n\n**Primary Armament:** Handheld Autocannon (Kinetic) / Rocket Pod (Concussive)\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "General Purpose Light Mecha",
    "aliases": [
      "General Purpose Light Mecha"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "4 m / 13 ft Tactical Walker (Piloted / PR 1 · Regime 2)",
    "armament": "Handheld Autocannon (Kinetic) / Rocket Pod (Concussive)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "gravitic-apc",
    "name": "Gravitic Orbital-Drop APC",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Trans-Atmospheric Carrier",
    "propulsion": "Anti-Gravity",
    "size": "Gargantuan",
    "crew": "2 + 14",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 36,
    "design_dc": 36,
    "cost": 212992,
    "sp": 500,
    "dr": 30,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 212992,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A fully enclosed, vacuum-sealed troop transport (Gargantuan 500 SP, 2 flight crew + 14 marines) that uses high-output anti-gravity drives (TL 4) to drop straight from orbit onto a planetary battlefield without parachutes or retro-rockets. Protected against atmospheric re-entry heat and backed by heavy 100+ MP Mount-scale deflector shields (LAW-02), it doubles seamlessly as a void-capable starship boarding shuttle.",
    "mechanic": "Vacuum sealed, re-entry thermal hull, heavy MP shields. | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 30 | Propulsion: Anti-Gravity | Crew: 2 + 14 | Craft CR: 36 (212,992 Cr)",
    "keywords": "gravitic orbital-drop apc, mecha, vehicle, aircraft, trans-atmospheric carrier, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A fully enclosed, vacuum-sealed troop transport (Gargantuan 500 SP, 2 flight crew + 14 marines) that uses high-output anti-gravity drives (TL 4) to drop straight from orbit onto a planetary battlefield without parachutes or retro-rockets. Protected against atmospheric re-entry heat and backed by heavy 100+ MP Mount-scale deflector shields (LAW-02), it doubles seamlessly as a void-capable starship boarding shuttle.\n\n\n\n**Classification:** Atmospheric Aircraft (Gravitic APC)\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 30 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Anti-Gravity | **Crew:** 2 + 14 | **Role:** Orbital Drop / Boarding\n\n**Key Features:** Vacuum sealed, re-entry thermal hull, heavy MP shields.\n\n**Valuation:** Craft CR 36 / Auto-Buy WS 36 (212,992 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 36,
    "design_cr": 36,
    "ssot_name": "Gravitic APC",
    "aliases": [
      "Gravitic APC"
    ],
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Orbital Drop / Boarding",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "utility-platform-gravitic",
    "name": "Gravitic Utility Platform",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Anti-Gravity Flatbed",
    "propulsion": "Anti-Gravity",
    "size": "Large",
    "crew": "4 (1 + 3)",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 20,
    "design_dc": 20,
    "cost": 2560,
    "sp": 100,
    "dr": 10,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2560,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "Essentially an airborne pickup truck suspended on a localized anti-gravity field. It moves at modest speed but ignores ground terrain obstacles completely and hovers indefinitely. The open-top flatbed allows rapid loading of supply crates or survey tripods, making it a staple of planetary exploration teams who prioritize unobstructed visibility over hull armor protection.",
    "mechanic": "Open-topped flatbed, indefinite hover loiter time, vertical takeoff. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 10 | Propulsion: Anti-Gravity | Crew: 4 (1 + 3) | Craft CR: 20 (2,560 Cr)",
    "keywords": "gravitic utility platform, mecha, vehicle, civilian vehicle, anti-gravity flatbed, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "Essentially an airborne pickup truck suspended on a localized anti-gravity field. It moves at modest speed but ignores ground terrain obstacles completely and hovers indefinitely. The open-top flatbed allows rapid loading of supply crates or survey tripods, making it a staple of planetary exploration teams who prioritize unobstructed visibility over hull armor protection.\n\n\n\n**Classification:** Civilian Vehicle (Utility Platform)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Anti-Gravity | **Crew:** 4 (1 + 3) | **Role:** Survey / Leisure\n\n**Key Features:** Open-topped flatbed, indefinite hover loiter time, vertical takeoff.\n\n**Valuation:** Craft CR 20 / Auto-Buy WS 20 (2,560 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 20,
    "design_cr": 20,
    "ssot_name": "Utility Platform",
    "aliases": [
      "Utility Platform"
    ],
    "domain": "Civilian Transit",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Survey / Leisure",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "hard-science-shuttle",
    "name": "Hard-Science Orbital Shuttle",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "Orbital Transfer Craft",
    "propulsion": "Chemical / Nuclear Thermal / Ion",
    "size": "Gargantuan",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 500,
    "dr": 18,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A realistic, completely non-aerodynamic orbital transfer craft (Gargantuan 500 SP, TL 3) that never enters an atmosphere, ferrying passengers and high-priority containers between orbital elevators, Lagrange stations, and deep-space cyclers. Propelled by high-efficiency chemical, nuclear-thermal (Ra-D shielded), or ion thrusters, its central passenger habitat ring rotates mechanically to generate spin artificial gravity during transit.",
    "mechanic": "Role: Station-to-Orbit Ferry | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 18 | Propulsion: Chemical / Nuclear Thermal / Ion | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "keywords": "hard-science orbital shuttle, mecha, vehicle, spacecraft, orbital transfer craft, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A realistic, completely non-aerodynamic orbital transfer craft (Gargantuan 500 SP, TL 3) that never enters an atmosphere, ferrying passengers and high-priority containers between orbital elevators, Lagrange stations, and deep-space cyclers. Propelled by high-efficiency chemical, nuclear-thermal (Ra-D shielded), or ion thrusters, its central passenger habitat ring rotates mechanically to generate spin artificial gravity during transit.\n\n\n\n**Classification:** Interstellar Spacecraft (Hard-Science Shuttle)\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 18 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Chemical / Nuclear Thermal / Ion | **Crew:** 1 | **Role:** Station-to-Orbit Ferry\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Hard-Science Shuttle",
    "aliases": [
      "Hard-Science Shuttle"
    ],
    "domain": "Orbital / Void",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Station-to-Orbit Ferry",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "heavy-assault-dropship",
    "name": "Heavy Assault Dropship",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "Trans-Atmospheric Platoon Lander",
    "propulsion": "High-Thrust Fusion Torch",
    "size": "Gargantuan",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 40,
    "design_dc": 40,
    "cost": 655360,
    "sp": 500,
    "dr": 35,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 655360,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A blunt, brick-like trans-atmospheric lander (Gargantuan 500 SP platoon model or Colossal 1,000 SP armor-bay model) built to survive contested orbital insertion straight through surface-to-air grids. Carrying a full marine platoon or a light armored vehicle, it combines thick ablative thermal shielding (Pyro re-entry immunity) with automated point-defense gun blisters (PR 1–2 Automata / Operation Software Strike 20) to swat incoming missiles out of the sky.",
    "mechanic": "Role: Orbital Marine Deployment | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 35 | Propulsion: High-Thrust Fusion Torch | Crew: 1 | Craft CR: 40 (655,360 Cr)",
    "keywords": "heavy assault dropship, mecha, vehicle, spacecraft, trans-atmospheric platoon lander, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A blunt, brick-like trans-atmospheric lander (Gargantuan 500 SP platoon model or Colossal 1,000 SP armor-bay model) built to survive contested orbital insertion straight through surface-to-air grids. Carrying a full marine platoon or a light armored vehicle, it combines thick ablative thermal shielding (Pyro re-entry immunity) with automated point-defense gun blisters (PR 1–2 Automata / Operation Software Strike 20) to swat incoming missiles out of the sky.\n\n\n\n**Classification:** Interstellar Spacecraft\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 35 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** High-Thrust Fusion Torch | **Crew:** 1 | **Role:** Orbital Marine Deployment\n\n**Valuation:** Craft CR 40 / Auto-Buy WS 40 (655,360 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 40,
    "design_cr": 40,
    "ssot_name": "Heavy Assault Dropship",
    "domain": "Orbital / Void",
    "size_variants": [
      "Gargantuan",
      "Colossal"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Orbital Marine Deployment",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "heavy-cargo-repulsor",
    "name": "Heavy Cargo Repulsor",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Repulsor Flatbed Barge",
    "propulsion": "Repulsion Field",
    "size": "Huge",
    "crew": "1 (or PR 0–1 Remote)",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 20,
    "design_dc": 20,
    "cost": 2560,
    "sp": 250,
    "dr": 12,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2560,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An unenclosed flatbed barge held aloft by high-load anti-gravity coils with a low ground-effect ceiling. Lacking an onboard cockpit, it is steered either by a walking dockworker with a wireless remote tether or by a non-sapient PR 0–1 Automata follow-beacon logic core (Automata & Gear Reference) to shuttle intermodal shipping containers and starship engines across spaceport tarmacs.",
    "mechanic": "Open flat deck, high mass capacity, low ground-effect ceiling. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 12 | Propulsion: Repulsion Field | Crew: 1 (or PR 0–1 Remote) | Craft CR: 20 (2,560 Cr)",
    "keywords": "heavy cargo repulsor, mecha, vehicle, utility vehicle, repulsor flatbed barge, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An unenclosed flatbed barge held aloft by high-load anti-gravity coils with a low ground-effect ceiling. Lacking an onboard cockpit, it is steered either by a walking dockworker with a wireless remote tether or by a non-sapient PR 0–1 Automata follow-beacon logic core (Automata & Gear Reference) to shuttle intermodal shipping containers and starship engines across spaceport tarmacs.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 12 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Repulsion Field | **Crew:** 1 (or PR 0–1 Remote) | **Role:** Bulk Transport\n\n**Key Features:** Open flat deck, high mass capacity, low ground-effect ceiling.\n\n**Valuation:** Craft CR 20 / Auto-Buy WS 20 (2,560 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 20,
    "design_cr": 20,
    "ssot_name": "Heavy Cargo Repulsor",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Bulk Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "heavy-patrol-cutter",
    "name": "Heavy Coast Guard Patrol Cutter",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Catamaran Patrol Vessel",
    "propulsion": "Standard",
    "size": "Gargantuan",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 500,
    "dr": 25,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A rugged wide-beam twin-hull catamaran (Gargantuan 500 SP, +4 catamaran stability against capsizing in violent alien typhoons) fielded by colonial coast guards. Armed with high-pressure non-lethal Concussive water cannons, rapid-fire light deck autocannons, and articulated bow boarding ramps, it interdicts maritime pirates and rescues stranded sailors from floundering freighters.",
    "mechanic": "Typhoon-rated catamaran stability (+4), deck autocannons, water cannons, boarding ramps. | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 25 | Propulsion: Standard | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "keywords": "heavy coast guard patrol cutter, mecha, vehicle, watercraft, catamaran patrol vessel, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A rugged wide-beam twin-hull catamaran (Gargantuan 500 SP, +4 catamaran stability against capsizing in violent alien typhoons) fielded by colonial coast guards. Armed with high-pressure non-lethal Concussive water cannons, rapid-fire light deck autocannons, and articulated bow boarding ramps, it interdicts maritime pirates and rescues stranded sailors from floundering freighters.\n\n\n\n**Classification:** Nautical Watercraft (Heavy Patrol Cutter)\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Coast Guard / Anti-Piracy\n\n**Key Features:** Typhoon-rated catamaran stability (+4), deck autocannons, water cannons, boarding ramps.\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Heavy Patrol Cutter",
    "aliases": [
      "Heavy Patrol Cutter"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Coast Guard / Anti-Piracy",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "heavy-lift-transport",
    "name": "Heavy Lift VTOL Transport",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Quad-Fan Heavy Lifter",
    "propulsion": "Quad Tilting Ducted Fans",
    "size": "Colossal",
    "crew": "3",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 1000,
    "dr": 20,
    "durability": 1000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A cavernous sky-crane aircraft (Colossal 1,000 SP, 20 Mounts / 2.0 Modules berth) lifted by four massive tilting ducted-fan nacelles. Engineered to lock main battle tanks, mobile hab-modules, or bipedal battle-walkers underneath its dorsal spine via heavy magnetic cargo clamps and ferry them directly to forward battle lines, its lumbering airspeed (-2 Industrial Handling) and massive radar cross-section require dedicated fighter escorts in contested airspace.",
    "mechanic": "Heavy cargo mag-clamps, VTOL sky-crane, vulnerable to AA fire. | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 20 | Propulsion: Quad Tilting Ducted Fans | Crew: 3 | Craft CR: 35 (163,840 Cr)",
    "keywords": "heavy lift vtol transport, mecha, vehicle, aircraft, quad-fan heavy lifter, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A cavernous sky-crane aircraft (Colossal 1,000 SP, 20 Mounts / 2.0 Modules berth) lifted by four massive tilting ducted-fan nacelles. Engineered to lock main battle tanks, mobile hab-modules, or bipedal battle-walkers underneath its dorsal spine via heavy magnetic cargo clamps and ferry them directly to forward battle lines, its lumbering airspeed (-2 Industrial Handling) and massive radar cross-section require dedicated fighter escorts in contested airspace.\n\n\n\n**Classification:** Atmospheric Aircraft (Heavy Lift Transport)\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 20 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** Quad Tilting Ducted Fans | **Crew:** 3 | **Role:** Armor / Mech Deployment\n\n**Key Features:** Heavy cargo mag-clamps, VTOL sky-crane, vulnerable to AA fire.\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Heavy Lift Transport",
    "aliases": [
      "Heavy Lift Transport"
    ],
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Colossal"
    ],
    "scale_multiplier": 20,
    "mounts": 100,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Armor / Mech Deployment",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "heavy-logistics-hauler",
    "name": "Heavy Logistics Hauler",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Heavy Wheeled/Tracked Truck",
    "propulsion": "Hydrogen Fuel Cell",
    "size": "Gargantuan",
    "crew": "1 + 2",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 500,
    "dr": 15,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A massive, multi-wheeled or tracked overland prime mover powered by high-endurance hydrogen fuel cells (requiring a 10-worker fabrication crew at Gargantuan scale per ; operated commercially via Piloting and Vocation [Transporter]). Designed to run continuously for weeks across continental highways without refueling, it features an insulated sleeper cab, intermodal container locks, and a dorsal automated turret mount (governed by a non-sapient PR 1 Automata / Operation Software Strike 15–25 core & Automata & Gear Reference) for defense against highway raiders on lawless stretches of road.",
    "mechanic": "Modular flatbed, ruggedized suspension, long-range fuel cells, turret mount. | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 15 | Propulsion: Hydrogen Fuel Cell | Crew: 1 + 2 | Craft CR: 25 (10,240 Cr)",
    "keywords": "heavy logistics hauler, mecha, vehicle, civilian vehicle, heavy wheeled/tracked truck, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A massive, multi-wheeled or tracked overland prime mover powered by high-endurance hydrogen fuel cells (requiring a 10-worker fabrication crew at Gargantuan scale per ; operated commercially via Piloting and Vocation [Transporter]). Designed to run continuously for weeks across continental highways without refueling, it features an insulated sleeper cab, intermodal container locks, and a dorsal automated turret mount (governed by a non-sapient PR 1 Automata / Operation Software Strike 15–25 core & Automata & Gear Reference) for defense against highway raiders on lawless stretches of road.\n\n\n\n**Classification:** Civilian Vehicle\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 15 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Hydrogen Fuel Cell | **Crew:** 1 + 2 | **Role:** Cargo Transport\n\n**Key Features:** Modular flatbed, ruggedized suspension, long-range fuel cells, turret mount.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Heavy Logistics Hauler",
    "domain": "Civilian Transit",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Cargo Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "heavy-railgun-platform",
    "name": "Heavy Railgun Power Armor",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Anchored Bipedal Power Armor",
    "propulsion": "Hydraulic-Anchored Biped",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 32,
    "design_dc": 32,
    "cost": 71680,
    "sp": 100,
    "dr": 32,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 71680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A human-sized heavy Power Armor suit (Medium / Large Regime 1, 1–2 Mounts, stacking via LAW-03 Cross-Domain DR) mounting an over-caliber hypersonic sonic-boom railgun (Heavy Weapons, Penetration 10) on the shoulder or dorsal spine. Pneumatic spade-anchors in both greaves slam into the deck or bedrock (1 movement action brace) to stabilize the immense recoil when firing full-power slugs.",
    "mechanic": "Armament: Shoulder Sonic-Boom Railgun (Kinetic Penetration) | Role: Heavy Power Armor (Regime 1) | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 32 | Propulsion: Hydraulic-Anchored Biped | Crew: 1 | Craft CR: 32 (71,680 Cr)",
    "keywords": "heavy railgun power armor, mecha, vehicle, mecha / walker, anchored bipedal power armor, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A human-sized heavy Power Armor suit (Medium / Large Regime 1, 1–2 Mounts, stacking via LAW-03 Cross-Domain DR) mounting an over-caliber hypersonic sonic-boom railgun (Heavy Weapons, Penetration 10) on the shoulder or dorsal spine. Pneumatic spade-anchors in both greaves slam into the deck or bedrock (1 movement action brace) to stabilize the immense recoil when firing full-power slugs.\n\n\n\n**Classification:** Nautical Watercraft (Heavy Railgun Platform)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 32 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Hydraulic-Anchored Biped | **Crew:** 1 | **Role:** Heavy Power Armor (Regime 1)\n\n**Primary Armament:** Shoulder Sonic-Boom Railgun (Kinetic Penetration)\n\n**Valuation:** Craft CR 32 / Auto-Buy WS 32 (71,680 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 32,
    "design_cr": 32,
    "ssot_name": "Heavy Railgun Platform",
    "aliases": [
      "Heavy Railgun Platform"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Medium",
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Heavy Power Armor (Regime 1)",
    "armament": "Shoulder Sonic-Boom Railgun (Kinetic Penetration)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "heavy-urban-apc",
    "name": "Heavy Urban APC",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Wheeled (8x8) Carrier",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 28,
    "design_dc": 28,
    "cost": 23552,
    "sp": 250,
    "dr": 28,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 23552,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An eight-wheeled (8x8) armored personnel carrier wrapped in thick all-around slat and composite armor engineered specifically to defeat shoulder-fired anti-armor rockets launched from city rooftops. Featuring angled passenger firing ports and a remote overhead autocannon station (INT Transposed gunnery console), its multi-axle steering is optimized for navigating narrow city street corners.",
    "mechanic": "Armament: Autocannon (Kinetic) | Role: Troop Transport / Pacification | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 28 | Propulsion: Standard | Crew: 1 | Craft CR: 28 (23,552 Cr)",
    "keywords": "heavy urban apc, mecha, vehicle, military ground vehicle, wheeled (8x8) carrier, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An eight-wheeled (8x8) armored personnel carrier wrapped in thick all-around slat and composite armor engineered specifically to defeat shoulder-fired anti-armor rockets launched from city rooftops. Featuring angled passenger firing ports and a remote overhead autocannon station (INT Transposed gunnery console), its multi-axle steering is optimized for navigating narrow city street corners.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 28 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Troop Transport / Pacification\n\n**Primary Armament:** Autocannon (Kinetic)\n\n**Valuation:** Craft CR 28 / Auto-Buy WS 28 (23,552 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 28,
    "design_cr": 28,
    "ssot_name": "Heavy Urban APC",
    "domain": "Combat Ground",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Troop Transport / Pacification",
    "armament": "Autocannon (Kinetic)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "hover-jet-gunship",
    "name": "Hover-Jet Recon Gunship",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Hybrid VTOL Strike Craft",
    "propulsion": "Hybrid Fan / Afterburner Jet",
    "size": "Huge",
    "crew": "2",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 33,
    "design_dc": 33,
    "cost": 94208,
    "sp": 250,
    "dr": 22,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 94208,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A versatile marine multi-role strike aircraft (Huge 250 SP) combining shrouded lift-fans for stationary ground-support hover with variable-geometry afterburners for supersonic intercept dashes. Armed with nose-mounted electromagnetic railguns and wing ordnance pylons, it serves as an all-weather armed reconnaissance workhorse across amphibious and orbital-expeditionary campaigns.",
    "mechanic": "Hybrid hover / supersonic mode, nose railguns, high speed. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 22 | Propulsion: Hybrid Fan / Afterburner Jet | Crew: 2 | Craft CR: 33 (94,208 Cr)",
    "keywords": "hover-jet recon gunship, mecha, vehicle, aircraft, hybrid vtol strike craft, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A versatile marine multi-role strike aircraft (Huge 250 SP) combining shrouded lift-fans for stationary ground-support hover with variable-geometry afterburners for supersonic intercept dashes. Armed with nose-mounted electromagnetic railguns and wing ordnance pylons, it serves as an all-weather armed reconnaissance workhorse across amphibious and orbital-expeditionary campaigns.\n\n\n\n**Classification:** Atmospheric Aircraft (Hover-Jet Gunship)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 22 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Hybrid Fan / Afterburner Jet | **Crew:** 2 | **Role:** Armed Reconnaissance\n\n**Key Features:** Hybrid hover / supersonic mode, nose railguns, high speed.\n\n**Valuation:** Craft CR 33 / Auto-Buy WS 33 (94,208 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 33,
    "design_cr": 33,
    "ssot_name": "Hover-Jet Gunship",
    "aliases": [
      "Hover-Jet Gunship"
    ],
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Armed Reconnaissance",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "hydrojet-skimmer",
    "name": "Hydrojet Surface Skimmer",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Leisure Watercraft",
    "propulsion": "Water-Jet",
    "size": "Large",
    "crew": "4 (1 + 3)",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 20,
    "design_dc": 20,
    "cost": 2560,
    "sp": 100,
    "dr": 8,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2560,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A high-speed surface skimmer watercraft that gulps water through ventral intakes and blasts it out the rear via high-pressure impeller jets for propulsion. Loud, blisteringly fast on calm lagoons, and wholly unsuited for rough open-ocean swells, it exists purely for the leisure of affluent travelers on resort worlds.",
    "mechanic": "High-speed surface planing, luxury resort amenities. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 8 | Propulsion: Water-Jet | Crew: 4 (1 + 3) | Craft CR: 20 (2,560 Cr)",
    "keywords": "hydrojet surface skimmer, mecha, vehicle, civilian vehicle, leisure watercraft, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A high-speed surface skimmer watercraft that gulps water through ventral intakes and blasts it out the rear via high-pressure impeller jets for propulsion. Loud, blisteringly fast on calm lagoons, and wholly unsuited for rough open-ocean swells, it exists purely for the leisure of affluent travelers on resort worlds.\n\n\n\n**Classification:** Civilian Vehicle (Hydrojet)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 8 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Water-Jet | **Crew:** 4 (1 + 3) | **Role:** Leisure\n\n**Key Features:** High-speed surface planing, luxury resort amenities.\n\n**Valuation:** Craft CR 20 / Auto-Buy WS 20 (2,560 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 20,
    "design_cr": 20,
    "ssot_name": "Hydrojet",
    "aliases": [
      "Hydrojet"
    ],
    "domain": "Civilian Transit",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Leisure",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "hyper-velocity-submersible",
    "name": "Hyper-Velocity Supercavitating Sub",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Supercavitating SpecOps Craft",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 40,
    "design_dc": 40,
    "cost": 655360,
    "sp": 250,
    "dr": 20,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 655360,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An advanced military Special Operations interceptor submarine (Huge 250 SP, WS 40 / 655,360 Cr) that ejects high-pressure gas from its nosecone to envelop the entire hull inside a low-friction supercavitation gas bubble, rocketing underwater at aircraft velocities (60 ft / 20 m base x 5 Huge scale \\= 300 ft / 100 m combat pace, or supersonic transit dash). Because the roaring gas bubble deafens external hydrophones, the vessel is completely sonar-blind while moving at supercavitating speed and must throttle down to stationary or conventional cruise to reacquire sonar bearings (Tech Perception).",
    "mechanic": "Supercavitating gas-bubble envelope for aircraft-grade underwater speed (sonar-blind at dash). | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 20 | Propulsion: Standard | Crew: 1 | Craft CR: 40 (655,360 Cr)",
    "keywords": "hyper-velocity supercavitating sub, mecha, vehicle, watercraft, supercavitating specops craft, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An advanced military Special Operations interceptor submarine (Huge 250 SP, WS 40 / 655,360 Cr) that ejects high-pressure gas from its nosecone to envelop the entire hull inside a low-friction supercavitation gas bubble, rocketing underwater at aircraft velocities (60 ft / 20 m base x 5 Huge scale \\= 300 ft / 100 m combat pace, or supersonic transit dash). Because the roaring gas bubble deafens external hydrophones, the vessel is completely sonar-blind while moving at supercavitating speed and must throttle down to stationary or conventional cruise to reacquire sonar bearings (Tech Perception).\n\n\n\n**Classification:** Nautical Watercraft (Hyper-Velocity Submersible)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 20 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** High-Speed Special Operations\n\n**Key Features:** Supercavitating gas-bubble envelope for aircraft-grade underwater speed (sonar-blind at dash).\n\n**Valuation:** Craft CR 40 / Auto-Buy WS 40 (655,360 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 40,
    "design_cr": 40,
    "ssot_name": "Hyper-Velocity Submersible",
    "aliases": [
      "Hyper-Velocity Submersible"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "High-Speed Special Operations",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "industrial-utility-shuttle",
    "name": "Industrial Utility Shuttle",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "Modular Work Tug",
    "propulsion": "Vector Plasma Thrusters",
    "size": "Huge",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 32,
    "design_dc": 32,
    "cost": 71680,
    "sp": 250,
    "dr": 20,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 71680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A boxy, high-visibility orbital work pod (Huge 250 SP, 5 Mounts / 0.5 Module berth) equipped with heavy articulated hydraulic/myomer manipulator arms (+2 to +4 STR lifting), industrial Laser cutters, and magnetic towing clamps. Operating out of orbital shipyards, cargo hubs, and asteroid mining belts, it loads 10-ton cargo modules onto bulk freighters, swaps starship drive pods, and patches damaged satellites (Vocation [Mechanic / Salvager]).",
    "mechanic": "Role: Orbital Cargo / Mining / Repair | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 20 | Propulsion: Vector Plasma Thrusters | Crew: 1 | Craft CR: 32 (71,680 Cr)",
    "keywords": "industrial utility shuttle, mecha, vehicle, spacecraft, modular work tug, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A boxy, high-visibility orbital work pod (Huge 250 SP, 5 Mounts / 0.5 Module berth) equipped with heavy articulated hydraulic/myomer manipulator arms (+2 to +4 STR lifting), industrial Laser cutters, and magnetic towing clamps. Operating out of orbital shipyards, cargo hubs, and asteroid mining belts, it loads 10-ton cargo modules onto bulk freighters, swaps starship drive pods, and patches damaged satellites (Vocation [Mechanic / Salvager]).\n\n\n\n**Classification:** Interstellar Spacecraft\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 20 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Vector Plasma Thrusters | **Crew:** 1 | **Role:** Orbital Cargo / Mining / Repair\n\n**Valuation:** Craft CR 32 / Auto-Buy WS 32 (71,680 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 32,
    "design_cr": 32,
    "ssot_name": "Industrial Utility Shuttle",
    "domain": "Orbital / Void",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Orbital Cargo / Mining / Repair",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "infantry-support-gunship",
    "name": "Infantry Support Gunship",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Repulsorlift Assault Barge",
    "propulsion": "Repulsorlift",
    "size": "Gargantuan",
    "crew": "2 + 30",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 500,
    "dr": 25,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A heavily armed repulsorlift platoon assault gunship (Gargantuan 500 SP, 2 crew + 30 troops) that orbits low over contested landing zones, raining down sustained fire from twin composite ball-turrets, missile racks, and side-mounted cannon pintles while deploying infantry waves through wide open lateral troop bays to break massed assaults and shred light vehicles.",
    "mechanic": "Composite ball turrets, missile racks, wide lateral troop bay. | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 25 | Propulsion: Repulsorlift | Crew: 2 + 30 | Craft CR: 35 (163,840 Cr)",
    "keywords": "infantry support gunship, mecha, vehicle, aircraft, repulsorlift assault barge, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A heavily armed repulsorlift platoon assault gunship (Gargantuan 500 SP, 2 crew + 30 troops) that orbits low over contested landing zones, raining down sustained fire from twin composite ball-turrets, missile racks, and side-mounted cannon pintles while deploying infantry waves through wide open lateral troop bays to break massed assaults and shred light vehicles.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Repulsorlift | **Crew:** 2 + 30 | **Role:** Multi-Role Platoon Assault\n\n**Key Features:** Composite ball turrets, missile racks, wide lateral troop bay.\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Infantry Support Gunship",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Multi-Role Platoon Assault",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "jet-hoverboard-skimmer",
    "category": "mecha",
    "name": "Jet-Powered Hoverboard (Skimmer)",
    "domain": "Ground / Hover",
    "size": "Small",
    "frame": "Powered Hovercraft",
    "cost": 160,
    "craft_dc": 10,
    "sp": 40,
    "dr": 5,
    "mounts": 4,
    "propulsion": "Vectored Thrust (Micro-Turbine)",
    "description": "A hover-style board using directed air thrust. It is a Powered Hovercraft with Vectored Thrust (Piloting), skimming 1 ft / 0.3 m off the ground or water surface, featuring a Micro-Turbine and boot-locking Mag-Clamps so the rider stays anchored during high-speed banks.",
    "mechanic": "Role: Powered Hovercraft | Size: Small (-1ds (2/3), 40 SP, 4 Internal Mounts, 0.5 Garaging Mounts) | DR: 5 | Propulsion: Vectored Thrust (Micro-Turbine) | Crew: 1 | Craft CR: 10 (160 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 160,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 4,
    "keywords": "jet-powered hoverboard (skimmer), mecha, vehicle, personal mobility, powered hovercraft, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 10,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 40,
    "body": "A hover-style board using directed air thrust. It is a Powered Hovercraft with Vectored Thrust (Piloting), skimming 1 ft / 0.3 m off the ground or water surface, featuring a Micro-Turbine and boot-locking Mag-Clamps so the rider stays anchored during high-speed banks.\n\n\n\n**Classification:** Personal Mobility\n\n**Size & Rule-12 Hull:** Small (-1ds (2/3)) | **SP:** 40 (Pre-Calculated) | **DR:** 5 | **Internal Mounts:** 4 | **Hangar Footprint:** 0.5 Mounts\n\n**Propulsion:** Vectored Thrust (Micro-Turbine) | **Crew:** 1 | **Role:** Powered Hovercraft\n\n**Valuation:** Craft CR 10 / Auto-Buy WS 10 (160 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 10,
    "design_cr": 10,
    "ssot_name": "Jet-Powered Hoverboard (Skimmer)",
    "size_variants": [
      "Small"
    ],
    "scale_multiplier": 0.667,
    "internal_mounts": 4,
    "garaging_mounts": 0.5,
    "role": "Powered Hovercraft",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "light-terrain-walker",
    "name": "Light Open-Top Terrain Walker",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Colonial Scout Walker",
    "propulsion": "Bipedal",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 24,
    "design_dc": 24,
    "cost": 7680,
    "sp": 100,
    "dr": 14,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 7680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An inexpensive, roll-caged frontier patrol walker (Large x2 scale, 100 SP, 2 Mounts / 0.2 Module; WS 24 / CR 24 \\= 7,680 Cr, with LAW-35 -5 CR TL 2 colonial militia builds at CR 19 \\= 1,920 Cr, piloted manually or fitted with a PR 1 Algorithmic Automata patrol core) fielded by colonial rangers, survey teams, and planetary militias. Economical, rugged, and mounting a stabilized medium pulse laser or light rotary autocannon (plus modular Pyro thermal brush-cutters for frontier forestry), its narrow bipedal stride navigates dense forests, mangrove swamps, and boulder canyons where wheeled or tracked vehicles bog down (though an unsealed roll-cage allows -5 Strike Called Shots against a human pilot's personal LAW-03 armor DR).",
    "mechanic": "Armament: Medium Pulse Laser (Laser) / Light Autocannon (Kinetic) | Role: Frontier Patrol Walker (Piloted / PR 1 · Regime 2) | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 14 | Propulsion: Bipedal | Crew: 1 | Craft CR: 24 (7,680 Cr)",
    "keywords": "light open-top terrain walker, mecha, vehicle, mecha / walker, colonial scout walker, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An inexpensive, roll-caged frontier patrol walker (Large x2 scale, 100 SP, 2 Mounts / 0.2 Module; WS 24 / CR 24 \\= 7,680 Cr, with LAW-35 -5 CR TL 2 colonial militia builds at CR 19 \\= 1,920 Cr, piloted manually or fitted with a PR 1 Algorithmic Automata patrol core) fielded by colonial rangers, survey teams, and planetary militias. Economical, rugged, and mounting a stabilized medium pulse laser or light rotary autocannon (plus modular Pyro thermal brush-cutters for frontier forestry), its narrow bipedal stride navigates dense forests, mangrove swamps, and boulder canyons where wheeled or tracked vehicles bog down (though an unsealed roll-cage allows -5 Strike Called Shots against a human pilot's personal LAW-03 armor DR).\n\n\n\n**Classification:** Nautical Watercraft (Light Terrain Walker)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 14 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Bipedal | **Crew:** 1 | **Role:** Frontier Patrol Walker (Piloted / PR 1 · Regime 2)\n\n**Primary Armament:** Medium Pulse Laser (Laser) / Light Autocannon (Kinetic)\n\n**Valuation:** Craft CR 24 / Auto-Buy WS 24 (7,680 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 24,
    "design_cr": 24,
    "ssot_name": "Light Terrain Walker",
    "aliases": [
      "Light Terrain Walker"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Frontier Patrol Walker (Piloted / PR 1 · Regime 2)",
    "armament": "Medium Pulse Laser (Laser) / Light Autocannon (Kinetic)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "light-wheeled-apc",
    "name": "Light Wheeled APC",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Wheeled (4x4) Scout Car",
    "propulsion": "Standard",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 24,
    "design_dc": 24,
    "cost": 7680,
    "sp": 100,
    "dr": 18,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 7680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A rugged 4x4 tactical armored scout car (Large 100 SP, 2 Mounts bay footprint), comparable to an up-armored military reconnaissance utility rover designed for high-intensity frontier combat. Fast, para-grav air-droppable from medium transports, and mounting a pintle or turret light autocannon, it excels at forward screening, convoy escort, and patrolling pacified colonial sectors.",
    "mechanic": "Armament: Light Autocannon (Kinetic) | Role: Infantry Mobility / Patrol | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 18 | Propulsion: Standard | Crew: 1 | Craft CR: 24 (7,680 Cr)",
    "keywords": "light wheeled apc, mecha, vehicle, military ground vehicle, wheeled (4x4) scout car, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A rugged 4x4 tactical armored scout car (Large 100 SP, 2 Mounts bay footprint), comparable to an up-armored military reconnaissance utility rover designed for high-intensity frontier combat. Fast, para-grav air-droppable from medium transports, and mounting a pintle or turret light autocannon, it excels at forward screening, convoy escort, and patrolling pacified colonial sectors.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 18 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Infantry Mobility / Patrol\n\n**Primary Armament:** Light Autocannon (Kinetic)\n\n**Valuation:** Craft CR 24 / Auto-Buy WS 24 (7,680 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 24,
    "design_cr": 24,
    "ssot_name": "Light Wheeled APC",
    "domain": "Combat Ground",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Infantry Mobility / Patrol",
    "armament": "Light Autocannon (Kinetic)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "main-battle-tank-standard",
    "category": "mecha",
    "name": "Main Battle Tank (Standard)",
    "domain": "Ground",
    "size": "Huge",
    "frame": "Tracked Combat Tank",
    "cost": 71680,
    "craft_dc": 32,
    "sp": 250,
    "dr": 35,
    "mounts": 25,
    "propulsion": "Standard",
    "description": "A low-profile tracked armored fighting vehicle mounting a massive smoothbore or coil-assisted kinetic main cannon (Heavy Weapons). It prioritizes thick sloped frontal glacis armor and hull-down firing positioning. Its fundamental design has remained largely unchanged across centuries because it is inexpensive to mass-produce (eligible for LAW-35 -5 CR TL 2 frontier foundry production), mechanically reliable in mud and dust, and decisive at holding contested ground.",
    "mechanic": "Armament: Kinetic Cannon (Kinetic) | Role: Frontline Assault / Attrition | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 35 | Propulsion: Standard | Crew: 1 | Craft CR: 32 (71,680 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 71680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 3,
    "keywords": "main battle tank (standard), mecha, vehicle, military ground vehicle, tracked combat tank, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 32,
    "classification": "Military Ground Vehicle",
    "crew": "1",
    "durability": 250,
    "body": "A low-profile tracked armored fighting vehicle mounting a massive smoothbore or coil-assisted kinetic main cannon (Heavy Weapons). It prioritizes thick sloped frontal glacis armor and hull-down firing positioning. Its fundamental design has remained largely unchanged across centuries because it is inexpensive to mass-produce (eligible for LAW-35 -5 CR TL 2 frontier foundry production), mechanically reliable in mud and dust, and decisive at holding contested ground.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 35 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Frontline Assault / Attrition\n\n**Primary Armament:** Kinetic Cannon (Kinetic)\n\n**Valuation:** Craft CR 32 / Auto-Buy WS 32 (71,680 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 32,
    "design_cr": 32,
    "ssot_name": "Main Battle Tank (Standard)",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Frontline Assault / Attrition",
    "armament": "Kinetic Cannon (Kinetic)",
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "mass-produced-swarm-fighter",
    "name": "Mass-Produced Swarm Fighter",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "Short-Range Carrier Interceptor",
    "propulsion": "Short-Burn Ion Engines",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 100,
    "dr": 15,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An austere, expendable short-range single-seat interceptor (Large 100 SP / 2 Mounts ultralight pod or Huge 250 SP / 5 Mounts frame; WS 30 / CR 30 \\= 40,960 Cr) stripped of FTL drives, MP deflector shields (0 MP), and cabin life-support luxuries (Piloting relies directly on the pilot's sealed flight suit). Deployed by the hundreds from fleet hive-carriers or orbital bastions, swarm wings overwhelm superior capital warships through sheer saturation geometry.",
    "mechanic": "Role: Carrier Swarm Attack / Patrol | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 15 | Propulsion: Short-Burn Ion Engines | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "mass-produced swarm fighter, mecha, vehicle, spacecraft, short-range carrier interceptor, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An austere, expendable short-range single-seat interceptor (Large 100 SP / 2 Mounts ultralight pod or Huge 250 SP / 5 Mounts frame; WS 30 / CR 30 \\= 40,960 Cr) stripped of FTL drives, MP deflector shields (0 MP), and cabin life-support luxuries (Piloting relies directly on the pilot's sealed flight suit). Deployed by the hundreds from fleet hive-carriers or orbital bastions, swarm wings overwhelm superior capital warships through sheer saturation geometry.\n\n\n\n**Classification:** Interstellar Spacecraft\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 15 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Short-Burn Ion Engines | **Crew:** 1 | **Role:** Carrier Swarm Attack / Patrol\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Mass-Produced Swarm Fighter",
    "domain": "Orbital / Void",
    "size_variants": [
      "Large",
      "Huge"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Carrier Swarm Attack / Patrol",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "mechanized-infantry-carrier",
    "name": "Mechanized Infantry Carrier",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Tracked Amphibious IFV",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 250,
    "dr": 30,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A sealed, amphibious tracked infantry fighting vehicle designed to deliver an assault squad of soldiers straight through artillery zones into the heart of a breach. Its turret mounts a medium-caliber Laser or Mass-Reactive Autocannon to suppress enemy infantry while its stern ramp drops, and integrated hydro-jets enable contested river crossings (Piloting).",
    "mechanic": "Armament: Laser / Mass-Reactive Autocannon | Role: Amphibious Assault / Fire Support | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 30 | Propulsion: Standard | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "mechanized infantry carrier, mecha, vehicle, military ground vehicle, tracked amphibious ifv, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A sealed, amphibious tracked infantry fighting vehicle designed to deliver an assault squad of soldiers straight through artillery zones into the heart of a breach. Its turret mounts a medium-caliber Laser or Mass-Reactive Autocannon to suppress enemy infantry while its stern ramp drops, and integrated hydro-jets enable contested river crossings (Piloting).\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 30 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Amphibious Assault / Fire Support\n\n**Primary Armament:** Laser / Mass-Reactive Autocannon\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Mechanized Infantry Carrier",
    "domain": "Combat Ground",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Amphibious Assault / Fire Support",
    "armament": "Laser / Mass-Reactive Autocannon",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "mobile-command-fortress",
    "name": "Mobile Command Fortress",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Tracked Super-Heavy FOB",
    "propulsion": "Standard",
    "size": "Colossal",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 45,
    "design_dc": 45,
    "cost": 2621440,
    "sp": 1000,
    "dr": 45,
    "durability": 1000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2621440,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A tracked super-heavy land-cruiser (Colossal 1,000 SP baseline up to Enormous 2,500 SP theater flagship requiring a 100-worker Shipyard pool) that houses a theater-level Tactical Operations Center (TOC). Outfitted with high-gain orbital communications arrays to coordinate fleet movements (Knowledge [Tactics] and Knowledge [Computers]), it is protected by railgun batteries, automated point-defense Laser blisters, and heavy 1,000+ MP Module-scale theatre energy shielding (LAW-02), projecting overwhelming psychological dominance on arrival.",
    "mechanic": "Armament: Railguns / Point-Defense Lasers | Role: Forward Operating Base / Fear Factor | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 45 | Propulsion: Standard | Crew: 1 | Craft CR: 45 (2,621,440 Cr)",
    "keywords": "mobile command fortress, mecha, vehicle, military ground vehicle, tracked super-heavy fob, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A tracked super-heavy land-cruiser (Colossal 1,000 SP baseline up to Enormous 2,500 SP theater flagship requiring a 100-worker Shipyard pool) that houses a theater-level Tactical Operations Center (TOC). Outfitted with high-gain orbital communications arrays to coordinate fleet movements (Knowledge [Tactics] and Knowledge [Computers]), it is protected by railgun batteries, automated point-defense Laser blisters, and heavy 1,000+ MP Module-scale theatre energy shielding (LAW-02), projecting overwhelming psychological dominance on arrival.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 45 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Forward Operating Base / Fear Factor\n\n**Primary Armament:** Railguns / Point-Defense Lasers\n\n**Valuation:** Craft CR 45 / Auto-Buy WS 45 (2,621,440 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 45,
    "design_cr": 45,
    "ssot_name": "Mobile Command Fortress",
    "domain": "Combat Ground",
    "size_variants": [
      "Colossal",
      "Enormous"
    ],
    "scale_multiplier": 20,
    "mounts": 100,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Forward Operating Base / Fear Factor",
    "armament": "Railguns / Point-Defense Lasers",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "modular-heavy-battle-walker",
    "category": "mecha",
    "name": "Modular Heavy Battle Walker (75-Ton)",
    "domain": "Ground",
    "size": "Gargantuan",
    "frame": "75-Ton Bipedal Battle Mech",
    "cost": 655360,
    "craft_dc": 40,
    "sp": 500,
    "dr": 40,
    "mounts": 50,
    "propulsion": "Bipedal",
    "description": "A 10-meter (33-foot) tall, 75-metric-ton (83-short-ton, Gargantuan x10 scale, 500 SP, 10 Mounts / 1.0 Module gantry; WS 40 / CR 40 \\= 655,360 Cr) bipedal war machine piloted from an enclosed torso cockpit (or automated via a PR 2 Heuristic Combat AI core) and built around universal modular hardpoints across both arms and upper torso. Depot crews (Vocation [Mechanic / Engineer]) can rapidly swap weapon pods between long-range Concussive missile racks, heavy Laser emitters, and rotary Kinetic autocannons depending on the sortie's tactical profile.",
    "mechanic": "Armament: Long-Range Missiles (Concussive) / Heavy Lasers | Role: 75-Ton / 83-st Battle Mech (10 m / 33 ft · Piloted / PR 2 · Regime 2) | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 40 | Propulsion: Bipedal | Crew: 1 | Craft CR: 40 (655,360 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 655360,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 3,
    "keywords": "modular heavy battle walker (75-ton), mecha, vehicle, mecha / walker, 75-ton bipedal battle mech, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 40,
    "classification": "Nautical Watercraft",
    "crew": "1",
    "durability": 500,
    "body": "A 10-meter (33-foot) tall, 75-metric-ton (83-short-ton, Gargantuan x10 scale, 500 SP, 10 Mounts / 1.0 Module gantry; WS 40 / CR 40 \\= 655,360 Cr) bipedal war machine piloted from an enclosed torso cockpit (or automated via a PR 2 Heuristic Combat AI core) and built around universal modular hardpoints across both arms and upper torso. Depot crews (Vocation [Mechanic / Engineer]) can rapidly swap weapon pods between long-range Concussive missile racks, heavy Laser emitters, and rotary Kinetic autocannons depending on the sortie's tactical profile.\n\n\n\n**Classification:** Nautical Watercraft (Modular Heavy Battle Walker)\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 40 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Bipedal | **Crew:** 1 | **Role:** 75-Ton / 83-st Battle Mech (10 m / 33 ft · Piloted / PR 2 · Regime 2)\n\n**Primary Armament:** Long-Range Missiles (Concussive) / Heavy Lasers\n\n**Valuation:** Craft CR 40 / Auto-Buy WS 40 (655,360 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 40,
    "design_cr": 40,
    "ssot_name": "Modular Heavy Battle Walker",
    "aliases": [
      "Modular Heavy Battle Walker"
    ],
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "75-Ton / 83-st Battle Mech (10 m / 33 ft · Piloted / PR 2 · Regime 2)",
    "armament": "Long-Range Missiles (Concussive) / Heavy Lasers",
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "monocycle-gyro",
    "name": "Monocycle (Electric Gyro)",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Personal Gyro-Wheel",
    "propulsion": "Electric Gyro",
    "size": "Medium",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 15,
    "design_dc": 15,
    "cost": 640,
    "sp": 50,
    "dr": 8,
    "durability": 50,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 640,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A single oversized, gyroscopically stabilized drive wheel with the rider seated inside the stationary inner rim. Razor-agile and capable of weaving through dense pedestrian markets where four-wheeled cars stall, it is a signature mount of express couriers and urban thrill-seekers.",
    "mechanic": "Self-balancing inner-rim cradle, high speed, compact urban footprint. | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 8 | Propulsion: Electric Gyro | Crew: 1 | Craft CR: 15 (640 Cr)",
    "keywords": "monocycle (electric gyro), mecha, vehicle, civilian vehicle, personal gyro-wheel, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A single oversized, gyroscopically stabilized drive wheel with the rider seated inside the stationary inner rim. Razor-agile and capable of weaving through dense pedestrian markets where four-wheeled cars stall, it is a signature mount of express couriers and urban thrill-seekers.\n\n\n\n**Classification:** Civilian Vehicle (Monocycle)\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 8 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Electric Gyro | **Crew:** 1 | **Role:** Personal Mobility\n\n**Key Features:** Self-balancing inner-rim cradle, high speed, compact urban footprint.\n\n**Valuation:** Craft CR 15 / Auto-Buy WS 15 (640 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 15,
    "design_cr": 15,
    "ssot_name": "Monocycle",
    "aliases": [
      "Monocycle"
    ],
    "domain": "Civilian Transit",
    "size_variants": [
      "Large",
      "Medium"
    ],
    "scale_multiplier": 1,
    "mounts": 5,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Personal Mobility",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "multi-role-starfighter",
    "category": "mecha",
    "name": "Multi-Role Starfighter",
    "domain": "Space / Atmospheric",
    "size": "Huge",
    "frame": "Single-Seat Space Superiority Fighter",
    "cost": 163840,
    "craft_dc": 35,
    "sp": 250,
    "dr": 25,
    "mounts": 25,
    "propulsion": "Ion Sublight / Micro-Hyperdrive",
    "description": "A single-pilot trans-atmospheric space-superiority fighter (Huge 250 SP, 5 Mounts / 0.5 Module carrier bay; Small -1 CR and Tiny -2 CR bespoke cockpit frames available per RIP-070) capable of seamless atmospheric dogfighting and deep-void combat. Armed with rapid-cycling Laser cannons for interceptor duels and heavy plasma or antimatter torpedoes (Pyro / Ra-D Siege ordnance) for anti-capital runs, it carries a compact micro-hyperdrive for independent squadron strikes without a carrier tender.",
    "mechanic": "Role: Space Superiority / Escort | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 25 | Propulsion: Ion Sublight / Micro-Hyperdrive | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 5,
    "keywords": "multi-role starfighter, mecha, vehicle, spacecraft, single-seat space superiority fighter, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 35,
    "classification": "Interstellar Spacecraft",
    "crew": "1",
    "durability": 250,
    "body": "A single-pilot trans-atmospheric space-superiority fighter (Huge 250 SP, 5 Mounts / 0.5 Module carrier bay; Small -1 CR and Tiny -2 CR bespoke cockpit frames available per RIP-070) capable of seamless atmospheric dogfighting and deep-void combat. Armed with rapid-cycling Laser cannons for interceptor duels and heavy plasma or antimatter torpedoes (Pyro / Ra-D Siege ordnance) for anti-capital runs, it carries a compact micro-hyperdrive for independent squadron strikes without a carrier tender.\n\n\n\n**Classification:** Interstellar Spacecraft\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Ion Sublight / Micro-Hyperdrive | **Crew:** 1 | **Role:** Space Superiority / Escort\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 5"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Multi-Role Starfighter",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Space Superiority / Escort",
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "cybernetic-life-support-walker",
    "name": "Neural-Linked Close-Assault Walker",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Amniotic Dreadnought Walker",
    "propulsion": "Heavy Bipedal",
    "size": "Huge",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 40,
    "design_dc": 40,
    "cost": 655360,
    "sp": 250,
    "dr": 40,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 655360,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A heavily armored close-quarters breaching walker (Huge x5 scale, 250 SP, 5 Mounts / 0.5 Module; WS 40 / CR 40 \\= 655,360 Cr) operated either from a reinforced single-seat neural-sync cockpit (interfacing with a pilot's standard reversible Mech Link or Smart Link rig for +2 Initiative and Piloting with zero permanent pilot modification, allowing normal embarkation and emergency ejection) or unmanned via a TL 4 PR 2 Heuristic Combat Automata core (Automata & Gear Reference). Engineered for urban breakthroughs, industrial hazard clearance, and armored vanguard assaults, it closes distance behind sloped composite plating to clear fortifications and enemy armor with articulated hydraulic breaching claws (Melee) and dual short-range rotary assault cannons (Heavy Weapons).",
    "mechanic": "Armament: Hydraulic Breaching Claws (Melee) / Rotary Assault Cannons (Kinetic) | Role: Heavy Breaching Walker (Piloted / PR 2 Automata · Regime 2) | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 40 | Propulsion: Heavy Bipedal | Crew: 1 | Craft CR: 40 (655,360 Cr)",
    "keywords": "cybernetic life-support dreadnought, mecha, vehicle, mecha / walker, amniotic dreadnought walker, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A heavily armored close-quarters breaching walker (Huge x5 scale, 250 SP, 5 Mounts / 0.5 Module; WS 40 / CR 40 \\= 655,360 Cr) operated either from a reinforced single-seat neural-sync cockpit (interfacing with a pilot's standard reversible Mech Link or Smart Link rig for +2 Initiative and Piloting with zero permanent pilot modification, allowing normal embarkation and emergency ejection) or unmanned via a TL 4 PR 2 Heuristic Combat Automata core (Automata & Gear Reference). Engineered for urban breakthroughs, industrial hazard clearance, and armored vanguard assaults, it closes distance behind sloped composite plating to clear fortifications and enemy armor with articulated hydraulic breaching claws (Melee) and dual short-range rotary assault cannons (Heavy Weapons).\n\n\n\n**Classification:** Nautical Watercraft\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 40 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Heavy Bipedal | **Crew:** 1 | **Role:** Heavy Breaching Walker (Piloted / PR 2 Automata · Regime 2)\n\n**Primary Armament:** Hydraulic Breaching Claws (Melee) / Rotary Assault Cannons (Kinetic)\n\n**Valuation:** Craft CR 40 / Auto-Buy WS 40 (655,360 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 40,
    "design_cr": 40,
    "ssot_name": "Neural-Linked Close-Assault Walker",
    "aliases": [
      "Cybernetic Life-Support Dreadnought"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Heavy Breaching Walker (Piloted / PR 2 Automata · Regime 2)",
    "armament": "Hydraulic Breaching Claws (Melee) / Rotary Assault Cannons (Kinetic)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "officers-hover-platform",
    "category": "mecha",
    "name": "Officer's Hover Platform",
    "domain": "Hover",
    "size": "Small",
    "frame": "Anti-Gravity Platform",
    "cost": 640,
    "craft_dc": 15,
    "sp": 40,
    "dr": 10,
    "mounts": 4,
    "propulsion": "Grav-Plate (Silent)",
    "description": "A floating command disk used by field commanders, industrial overseers, and syndicate executives to remain above the fray. It is an Armored Anti-Gravity Platform with Grav-Plate (Silent) propulsion, a forward 20 Matrix Point (MP) Tactical Shield barrier (recharging 5 MP/round at TL 4 per LAW-02; Armor Catalog), and an integrated Comms and Sensor Suite.",
    "mechanic": "Role: Anti-Gravity Platform | Size: Small (-1ds (2/3), 40 SP, 4 Internal Mounts, 0.5 Garaging Mounts) | DR: 10 | Propulsion: Grav-Plate (Silent) | Crew: 1 | Craft CR: 15 (640 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 640,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 4,
    "keywords": "officer's hover platform, mecha, vehicle, personal mobility, anti-gravity platform, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 15,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 40,
    "body": "A floating command disk used by field commanders, industrial overseers, and syndicate executives to remain above the fray. It is an Armored Anti-Gravity Platform with Grav-Plate (Silent) propulsion, a forward 20 Matrix Point (MP) Tactical Shield barrier (recharging 5 MP/round at TL 4 per LAW-02; Armor Catalog), and an integrated Comms and Sensor Suite.\n\n\n\n**Classification:** Personal Mobility\n\n**Size & Rule-12 Hull:** Small (-1ds (2/3)) | **SP:** 40 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 4 | **Hangar Footprint:** 0.5 Mounts\n\n**Propulsion:** Grav-Plate (Silent) | **Crew:** 1 | **Role:** Anti-Gravity Platform\n\n**Valuation:** Craft CR 15 / Auto-Buy WS 15 (640 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 15,
    "design_cr": 15,
    "ssot_name": "Officer's Hover Platform",
    "size_variants": [
      "Small"
    ],
    "scale_multiplier": 0.667,
    "internal_mounts": 4,
    "garaging_mounts": 0.5,
    "role": "Anti-Gravity Platform",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "open-deck-grav-skiff",
    "name": "Open-Deck Grav Skiff",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Repulsor Skiff",
    "propulsion": "Repulsion Field",
    "size": "Large",
    "crew": "1 + 1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 20,
    "design_dc": 20,
    "cost": 2560,
    "sp": 100,
    "dr": 8,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2560,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A stripped-down floating chassis consisting of a flat cargo and standing deck, central control pylon, and exposed repulsion vanes. Lacking an enclosed canopy, passengers are exposed to wind and dust—necessitating protective goggles or breather masks (Equipment Catalog) on arid frontier worlds. It is the favored workhorse of colonial farmers, ranchers, and local militias for its ease of field repair (Vocation [Mechanic]).",
    "mechanic": "Open cockpit, high maneuverability, exposed turbines. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 8 | Propulsion: Repulsion Field | Crew: 1 + 1 | Craft CR: 20 (2,560 Cr)",
    "keywords": "open-deck grav skiff, mecha, vehicle, civilian vehicle, repulsor skiff, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A stripped-down floating chassis consisting of a flat cargo and standing deck, central control pylon, and exposed repulsion vanes. Lacking an enclosed canopy, passengers are exposed to wind and dust—necessitating protective goggles or breather masks (Equipment Catalog) on arid frontier worlds. It is the favored workhorse of colonial farmers, ranchers, and local militias for its ease of field repair (Vocation [Mechanic]).\n\n\n\n**Classification:** Civilian Vehicle\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 8 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Repulsion Field | **Crew:** 1 + 1 | **Role:** Frontier Transport\n\n**Key Features:** Open cockpit, high maneuverability, exposed turbines.\n\n**Valuation:** Craft CR 20 / Auto-Buy WS 20 (2,560 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 20,
    "design_cr": 20,
    "ssot_name": "Open-Deck Grav Skiff",
    "domain": "Civilian Transit",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Frontier Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "ore-processing-crawler",
    "name": "Ore Processing Crawler",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Colossal Tracked Smelter",
    "propulsion": "Massive Caterpillar Tracks",
    "size": "Enormous",
    "crew": "20+",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 45,
    "design_dc": 45,
    "cost": 2621440,
    "sp": 2500,
    "dr": 30,
    "durability": 2500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2621440,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An Enormous industrial strip-mine and mobile refinery the size of a multi-story office block (2,500 SP, 40 Mounts / 4.0 Modules, CR 45 \\= 2,621,440 Cr; requires a 100-worker heavy foundry pool per). Crawling on massive caterpillar tracks with an onboard crew of 20+ technicians, it consumes raw rock and regolith through a rotary front maw, smelts and refines ingots internally, and extrudes compacted slag tailings behind it.",
    "mechanic": "Onboard smelter, rotary tread crushers, Enormous 100-worker shipyard build. | Size: Enormous (x40, 2500 SP, 200 Internal Mounts, 40 Garaging Mounts) | DR: 30 | Propulsion: Massive Caterpillar Tracks | Crew: 20+ | Craft CR: 45 (2,621,440 Cr)",
    "keywords": "ore processing crawler, mecha, vehicle, utility vehicle, colossal tracked smelter, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An Enormous industrial strip-mine and mobile refinery the size of a multi-story office block (2,500 SP, 40 Mounts / 4.0 Modules, CR 45 \\= 2,621,440 Cr; requires a 100-worker heavy foundry pool per). Crawling on massive caterpillar tracks with an onboard crew of 20+ technicians, it consumes raw rock and regolith through a rotary front maw, smelts and refines ingots internally, and extrudes compacted slag tailings behind it.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Enormous (x40) | **SP:** 2500 (Pre-Calculated) | **DR:** 30 | **Internal Mounts:** 200 | **Hangar Footprint:** 40 Mounts\n\n**Propulsion:** Massive Caterpillar Tracks | **Crew:** 20+ | **Role:** Mobile Refining\n\n**Key Features:** Onboard smelter, rotary tread crushers, Enormous 100-worker shipyard build.\n\n**Valuation:** Craft CR 45 / Auto-Buy WS 45 (2,621,440 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 45,
    "design_cr": 45,
    "ssot_name": "Ore Processing Crawler",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Enormous"
    ],
    "scale_multiplier": 40,
    "mounts": 200,
    "internal_mounts": 200,
    "garaging_mounts": 40,
    "role": "Mobile Refining",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "personal-hover-pod-bubble",
    "category": "mecha",
    "name": "Personal Hover Pod (The \"Bubble\")",
    "domain": "Hover / Flight",
    "size": "Medium",
    "frame": "Enclosed Grav-Vehicle",
    "cost": 2560,
    "craft_dc": 20,
    "sp": 50,
    "dr": 10,
    "mounts": 5,
    "propulsion": "Grav-Drive",
    "description": "An enclosed, transparent-sphere grav-transport for comfortable all-weather city travel; the Pod seats 1 adult with generous room (or can seat 2 riders in slightly cramped tandem). This Enclosed Vehicle mounts a true Grav-Drive for full three-dimensional flight capability, full Life Support / Environmental Control (EC), an Integrated Comm Node, municipal Autopilot, and an aft Stowage Compartment (1/2 Mount / 5 Sockets / 50 kg [110 lb]). This is the compact metro/mini counterpart of a full-sized civilian Aerocar.",
    "mechanic": "Role: Enclosed Grav-Vehicle | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 10 | Propulsion: Grav-Drive | Crew: 1 | Craft CR: 20 (2,560 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2560,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 4,
    "keywords": "personal hover pod (the \"bubble\"), mecha, vehicle, personal mobility, enclosed grav-vehicle, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 20,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 50,
    "body": "An enclosed, transparent-sphere grav-transport for comfortable all-weather city travel; the Pod seats 1 adult with generous room (or can seat 2 riders in slightly cramped tandem). This Enclosed Vehicle mounts a true Grav-Drive for full three-dimensional flight capability, full Life Support / Environmental Control (EC), an Integrated Comm Node, municipal Autopilot, and an aft Stowage Compartment (1/2 Mount / 5 Sockets / 50 kg [110 lb]). This is the compact metro/mini counterpart of a full-sized civilian Aerocar.\n\n\n\n**Classification:** Personal Mobility\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Grav-Drive | **Crew:** 1 | **Role:** Enclosed Grav-Vehicle\n\n**Valuation:** Craft CR 20 / Auto-Buy WS 20 (2,560 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 20,
    "design_cr": 20,
    "ssot_name": "Personal Hover Pod (The \"Bubble\")",
    "size_variants": [
      "Medium"
    ],
    "scale_multiplier": 1,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Enclosed Grav-Vehicle",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "planetary-assault-carrier",
    "name": "Planetary Assault Carrier (DropShip)",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "Company-Scale Mech DropShip",
    "propulsion": "Heavy Fusion Rocket",
    "size": "Enormous",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 50,
    "design_dc": 50,
    "cost": 10485760,
    "sp": 2500,
    "dr": 45,
    "durability": 2500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10485760,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A towering, vertical-landing heavy company dropship (1,000+ metric tons, Enormous x40 scale, 2,500 SP, 40 Mounts / 4.0 Modules berth; WS 50 / CR 50 \\= 10,485,760 Cr, requiring a 100+ worker Shipyard Labor Pool) engineered to land an entire combined-arms company of bipedal battle-walkers and main battle tanks directly onto a planetary surface. Essentially a fortified flying building on heavy fusion rockets (1/10 Enormous+ Proximity Splash per LAW-18), its grounded hull anchors an instant forward operating base while mechanized ramps deploy its army.",
    "mechanic": "Role: Mech / Tank Battalion Landing | Size: Enormous (x40, 2500 SP, 200 Internal Mounts, 40 Garaging Mounts) | DR: 45 | Propulsion: Heavy Fusion Rocket | Crew: 1 | Craft CR: 50 (10,485,760 Cr)",
    "keywords": "planetary assault carrier (dropship), mecha, vehicle, spacecraft, company-scale mech dropship, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A towering, vertical-landing heavy company dropship (1,000+ metric tons, Enormous x40 scale, 2,500 SP, 40 Mounts / 4.0 Modules berth; WS 50 / CR 50 \\= 10,485,760 Cr, requiring a 100+ worker Shipyard Labor Pool) engineered to land an entire combined-arms company of bipedal battle-walkers and main battle tanks directly onto a planetary surface. Essentially a fortified flying building on heavy fusion rockets (1/10 Enormous+ Proximity Splash per LAW-18), its grounded hull anchors an instant forward operating base while mechanized ramps deploy its army.\n\n\n\n**Classification:** Interstellar Spacecraft (Planetary Assault Carrier)\n\n**Size & Rule-12 Hull:** Enormous (x40) | **SP:** 2500 (Pre-Calculated) | **DR:** 45 | **Internal Mounts:** 200 | **Hangar Footprint:** 40 Mounts\n\n**Propulsion:** Heavy Fusion Rocket | **Crew:** 1 | **Role:** Mech / Tank Battalion Landing\n\n**Valuation:** Craft CR 50 / Auto-Buy WS 50 (10,485,760 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 50,
    "design_cr": 50,
    "ssot_name": "Planetary Assault Carrier",
    "aliases": [
      "Planetary Assault Carrier"
    ],
    "domain": "Orbital / Void",
    "size_variants": [
      "Enormous"
    ],
    "scale_multiplier": 40,
    "mounts": 200,
    "internal_mounts": 200,
    "garaging_mounts": 40,
    "role": "Mech / Tank Battalion Landing",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "planetary-survey-crawler",
    "name": "Planetary Survey Crawler",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Tracked Mobile Lab",
    "propulsion": "Tracks / Wheels",
    "size": "Gargantuan",
    "crew": "4",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 500,
    "dr": 18,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A mobile scientific base mounted on wide tank treads (10-worker Gargantuan fabrication crew per). Heavily shielded against ionizing Ra-D radiation and extreme planetary temperatures, it serves as a pressurized home base for field researchers in hostile environments, mounting a high-gain orbital dish, crew bunks, analytical labs, and a dorsal drone bay for autonomous topological mapping.",
    "mechanic": "Pressurized laboratory, sleeping quarters, heavy rad-shielding. | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 18 | Propulsion: Tracks / Wheels | Crew: 4 | Craft CR: 30 (40,960 Cr)",
    "keywords": "planetary survey crawler, mecha, vehicle, utility vehicle, tracked mobile lab, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A mobile scientific base mounted on wide tank treads (10-worker Gargantuan fabrication crew per). Heavily shielded against ionizing Ra-D radiation and extreme planetary temperatures, it serves as a pressurized home base for field researchers in hostile environments, mounting a high-gain orbital dish, crew bunks, analytical labs, and a dorsal drone bay for autonomous topological mapping.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 18 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Tracks / Wheels | **Crew:** 4 | **Role:** Exploration\n\n**Key Features:** Pressurized laboratory, sleeping quarters, heavy rad-shielding.\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Planetary Survey Crawler",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Exploration",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "powered-boarding-exoskeleton",
    "name": "Powered Boarding Exoskeleton",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Zero-G Breaching Armor",
    "propulsion": "Mag-Boot Bipedal",
    "size": "Medium",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 50,
    "dr": 35,
    "durability": 50,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An articulated zero-G naval EVA breaching exoskeleton (Medium Regime 1, 1 Mount / 0.1 Module; WS 30 / CR 30 \\= 40,960 Cr, stacking via LAW-03 Cross-Domain DR) engineered specifically for starship boarding and orbital salvage inside tight corridors and hard vacuum. Outfitted with hull-locking electromagnetic deck boots, shaped bulkhead-cutting charges (Concussive 2x Siege), 40 MP personal deflector shielding (LAW-02), and a compact Pyro plasma breaching cutter paired with a close-quarters carbine, it protects naval boarding teams against corridor crossfire.",
    "mechanic": "Armament: Compact Plasma Cutter (Pyro) / Mag-Boots / 40 MP Shield | Role: Zero-G EVA Breaching Armor (Regime 1) | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 35 | Propulsion: Mag-Boot Bipedal | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "powered boarding exoskeleton, mecha, vehicle, mecha / walker, zero-g breaching armor, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An articulated zero-G naval EVA breaching exoskeleton (Medium Regime 1, 1 Mount / 0.1 Module; WS 30 / CR 30 \\= 40,960 Cr, stacking via LAW-03 Cross-Domain DR) engineered specifically for starship boarding and orbital salvage inside tight corridors and hard vacuum. Outfitted with hull-locking electromagnetic deck boots, shaped bulkhead-cutting charges (Concussive 2x Siege), 40 MP personal deflector shielding (LAW-02), and a compact Pyro plasma breaching cutter paired with a close-quarters carbine, it protects naval boarding teams against corridor crossfire.\n\n\n\n**Classification:** Nautical Watercraft\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 35 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Mag-Boot Bipedal | **Crew:** 1 | **Role:** Zero-G EVA Breaching Armor (Regime 1)\n\n**Primary Armament:** Compact Plasma Cutter (Pyro) / Mag-Boots / 40 MP Shield\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Powered Boarding Exoskeleton",
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Medium"
    ],
    "scale_multiplier": 1,
    "mounts": 5,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Zero-G EVA Breaching Armor (Regime 1)",
    "armament": "Compact Plasma Cutter (Pyro) / Mag-Boots / 40 MP Shield",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "rapid-strike-hover-tank",
    "name": "Rapid Strike Hover-Tank",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Repulsion Fast-Attack Tank",
    "propulsion": "Standard",
    "size": "Large",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 100,
    "dr": 22,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A blisteringly fast, lightly plated repulsion skimmer (Large 100 SP scout variant or Huge 250 SP strike variant) armed with an oversized high-caliber beam cannon (Heavy Energy). Relying on speed and Piloting evasion rather than thick armor DR, its doctrine centers on wide-arc flanking runs—slipping behind enemy battle lines, delivering a devastating beam into thin rear reactor armor, and boosting clear before heavy turrets can traverse.",
    "mechanic": "Armament: Beam Cannons (Laser / Pyro) | Role: Fast Attack / Flanking | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 22 | Propulsion: Standard | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "rapid strike hover-tank, mecha, vehicle, military ground vehicle, repulsion fast-attack tank, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A blisteringly fast, lightly plated repulsion skimmer (Large 100 SP scout variant or Huge 250 SP strike variant) armed with an oversized high-caliber beam cannon (Heavy Energy). Relying on speed and Piloting evasion rather than thick armor DR, its doctrine centers on wide-arc flanking runs—slipping behind enemy battle lines, delivering a devastating beam into thin rear reactor armor, and boosting clear before heavy turrets can traverse.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 22 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Fast Attack / Flanking\n\n**Primary Armament:** Beam Cannons (Laser / Pyro)\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Rapid Strike Hover-Tank",
    "domain": "Combat Ground",
    "size_variants": [
      "Large",
      "Huge"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Fast Attack / Flanking",
    "armament": "Beam Cannons (Laser / Pyro)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "recovery-towing-vehicle",
    "name": "Recovery & Towing Vehicle",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Tracked Recovery Chassis",
    "propulsion": "Heavy Tracks",
    "size": "Huge",
    "crew": "2",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 250,
    "dr": 25,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A tracked main battle tank chassis with its gun turret replaced by a high-torque A-frame hydraulic crane, repair-drone dispensers, and an armored drum winch. Built with heavy frontal glacis armor specifically to operate under active enemy fire, it drags immobilized tanks or downed battle-walkers clear of combat zones for Vocation (Engineer) depot restoration (LAW-12).",
    "mechanic": "Heavy A-frame crane, repair drones, high-torque armored winch. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 25 | Propulsion: Heavy Tracks | Crew: 2 | Craft CR: 25 (10,240 Cr)",
    "keywords": "recovery & towing vehicle, mecha, vehicle, utility vehicle, tracked recovery chassis, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A tracked main battle tank chassis with its gun turret replaced by a high-torque A-frame hydraulic crane, repair-drone dispensers, and an armored drum winch. Built with heavy frontal glacis armor specifically to operate under active enemy fire, it drags immobilized tanks or downed battle-walkers clear of combat zones for Vocation (Engineer) depot restoration (LAW-12).\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Heavy Tracks | **Crew:** 2 | **Role:** Battlefield Logistics\n\n**Key Features:** Heavy A-frame crane, repair drones, high-torque armored winch.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Recovery & Towing Vehicle",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Battlefield Logistics",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "retro-fitted-habitat-ship",
    "name": "Retro-Fitted Habitat Ship",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "Nomadic Colony Barge",
    "propulsion": "Solar Sail / Industrial Fusion",
    "size": "Super Gargantuan",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 58,
    "design_dc": 58,
    "cost": 96468992,
    "sp": 10000,
    "dr": 35,
    "durability": 10000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 96468992,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A retired bulk ore-carrier or hollowed asteroid mining barge converted across generations into a self-sustaining mobile colony ark for a nomadic spacer clan (Super Gargantuan [Colossus-Class naval designation], x160 scale, 10,000 SP, 800 internal Mounts, 160 Mounts / 16.0 Modules berth; WS 58 / CR 58 \\= 96,468,992 Cr). Driven by solar sails and industrial fusion torches, its asymmetrical exterior is a living patchwork of welded habitation modules, rotating hydroponic greenhouse drums, salvage foundries, and clan commons.",
    "mechanic": "Role: Nomadic Clan Colony Ark | Size: Super Gargantuan (x160, 10000 SP, 800 Internal Mounts, 160 Garaging Mounts) | DR: 35 | Propulsion: Solar Sail / Industrial Fusion | Crew: 1 | Craft CR: 58 (96,468,992 Cr)",
    "keywords": "retro-fitted habitat ship, mecha, vehicle, spacecraft, nomadic colony barge, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A retired bulk ore-carrier or hollowed asteroid mining barge converted across generations into a self-sustaining mobile colony ark for a nomadic spacer clan (Super Gargantuan [Colossus-Class naval designation], x160 scale, 10,000 SP, 800 internal Mounts, 160 Mounts / 16.0 Modules berth; WS 58 / CR 58 \\= 96,468,992 Cr). Driven by solar sails and industrial fusion torches, its asymmetrical exterior is a living patchwork of welded habitation modules, rotating hydroponic greenhouse drums, salvage foundries, and clan commons.\n\n\n\n**Classification:** Interstellar Spacecraft\n\n**Size & Rule-12 Hull:** Super Gargantuan (x160) | **SP:** 10000 (Pre-Calculated) | **DR:** 35 | **Internal Mounts:** 800 | **Hangar Footprint:** 160 Mounts\n\n**Propulsion:** Solar Sail / Industrial Fusion | **Crew:** 1 | **Role:** Nomadic Clan Colony Ark\n\n**Valuation:** Craft CR 58 / Auto-Buy WS 58 (96,468,992 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 58,
    "design_cr": 58,
    "ssot_name": "Retro-Fitted Habitat Ship",
    "domain": "Orbital / Void",
    "size_variants": [
      "Super Gargantuan"
    ],
    "scale_multiplier": 160,
    "mounts": 800,
    "internal_mounts": 800,
    "garaging_mounts": 160,
    "role": "Nomadic Clan Colony Ark",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "retro-styled-sportscar",
    "name": "Retro-Styled Combustion Sportscar",
    "category": "mecha",
    "classification": "Civilian Vehicle",
    "frame": "Wheeled Ground Car",
    "propulsion": "Internal Combustion (ICE)",
    "size": "Large",
    "crew": "1 + 1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 100,
    "dr": 10,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A mechanically pure collector's vehicle running on synthetic alcohol or refined hydrocarbons. It features a gated manual transmission and physical analog dashboard gauges, prized by wealthy enthusiasts for its raw, \"tactile\" Piloting experience in an age of silent grid automation. Its loud, vibrating engine block is an unmistakable status symbol of untamed mechanical power.",
    "mechanic": "Manual controls, analog gauges, vintage mechanical aesthetic. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 10 | Propulsion: Internal Combustion (ICE) | Crew: 1 + 1 | Craft CR: 25 (10,240 Cr)",
    "keywords": "retro-styled combustion sportscar, mecha, vehicle, civilian vehicle, wheeled ground car, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A mechanically pure collector's vehicle running on synthetic alcohol or refined hydrocarbons. It features a gated manual transmission and physical analog dashboard gauges, prized by wealthy enthusiasts for its raw, \"tactile\" Piloting experience in an age of silent grid automation. Its loud, vibrating engine block is an unmistakable status symbol of untamed mechanical power.\n\n\n\n**Classification:** Civilian Vehicle (Retro-Styled Sportscar)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Internal Combustion (ICE) | **Crew:** 1 + 1 | **Role:** Status Symbol\n\n**Key Features:** Manual controls, analog gauges, vintage mechanical aesthetic.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Retro-Styled Sportscar",
    "aliases": [
      "Retro-Styled Sportscar"
    ],
    "domain": "Civilian Transit",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Status Symbol",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "riot-suppression-transport",
    "name": "Riot Suppression Transport",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Wheeled (6x6) Security APC",
    "propulsion": "Standard",
    "size": "Huge",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 250,
    "dr": 25,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A slab-sided six-wheeled (6x6) internal-security armored truck equipped with high-pressure water cannons, directional sonic-screamer arrays (Concussive non-lethal crowd disruption, splitting 50% Vitality / 50% Health on unarmored biological targets per LAW-18), and tear-gas (Bio) or stun-pellet grenade launchers. Built to intimidate civilians and disperse crowds without lethal ordnance, its reinforced battering prow can plow straight through street barricades if necessary.",
    "mechanic": "Armament: Water / Sonic Cannon (Concussive / Bio) | Role: Urban Security / Heavy APC | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 25 | Propulsion: Standard | Crew: 1 | Craft CR: 25 (10,240 Cr)",
    "keywords": "riot suppression transport, mecha, vehicle, military ground vehicle, wheeled (6x6) security apc, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A slab-sided six-wheeled (6x6) internal-security armored truck equipped with high-pressure water cannons, directional sonic-screamer arrays (Concussive non-lethal crowd disruption, splitting 50% Vitality / 50% Health on unarmored biological targets per LAW-18), and tear-gas (Bio) or stun-pellet grenade launchers. Built to intimidate civilians and disperse crowds without lethal ordnance, its reinforced battering prow can plow straight through street barricades if necessary.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Urban Security / Heavy APC\n\n**Primary Armament:** Water / Sonic Cannon (Concussive / Bio)\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Riot Suppression Transport",
    "domain": "Combat Ground",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Urban Security / Heavy APC",
    "armament": "Water / Sonic Cannon (Concussive / Bio)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "scientific-exploration-sub",
    "name": "Scientific Exploration Submersible",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Modular Research Sub",
    "propulsion": "Standard",
    "size": "Gargantuan",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 500,
    "dr": 22,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A modular multi-compartment research submersible (Gargantuan 500 SP, 10 Mounts / 1.0 Module berth) outfitted with swappable xenobiology laboratory modules, pressurized live-specimen collection tanks, reinforced panoramic viewing ports, and synthetic-aperture sonar arrays (+2 Tech Perception & Knowledge [Nature / Science]) for mapping the unknown depths of alien oceans.",
    "mechanic": "Swappable laboratory modules, live specimen tanks, panoramic viewports & omni-sonar. | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 22 | Propulsion: Standard | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "keywords": "scientific exploration submersible, mecha, vehicle, watercraft, modular research sub, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A modular multi-compartment research submersible (Gargantuan 500 SP, 10 Mounts / 1.0 Module berth) outfitted with swappable xenobiology laboratory modules, pressurized live-specimen collection tanks, reinforced panoramic viewing ports, and synthetic-aperture sonar arrays (+2 Tech Perception & Knowledge [Nature / Science]) for mapping the unknown depths of alien oceans.\n\n\n\n**Classification:** Nautical Watercraft (Scientific Exploration Sub)\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 22 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Abyssal Xenology / Survey\n\n**Key Features:** Swappable laboratory modules, live specimen tanks, panoramic viewports & omni-sonar.\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Scientific Exploration Sub",
    "aliases": [
      "Scientific Exploration Sub"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Abyssal Xenology / Survey",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "security-rotor-drone",
    "name": "Security Rotor-Drone",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Autonomous VTOL Patrol Drone",
    "propulsion": "Remote / PR 1–2 Automata",
    "size": "Medium",
    "crew": "0 (Unmanned)",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 18,
    "design_dc": 18,
    "cost": 1472,
    "sp": 50,
    "dr": 10,
    "durability": 50,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 1472,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "An unmanned remote-piloted or autonomous coaxial rotorcraft roughly the size of a heavy motorcycle (Medium 50 SP, 5 internal Mounts, 1 Mount stowage rack; WS 18 / CR 18 \\= 1,472 Cr). Governed by a non-sapient PR 1–2 Automata processor (Automata & Gear Reference) or Equipment Catalog Operation Software (Strike 15–20), it carries a high-lumen spotlight, multi-spectrum cameras (Alertness), and modular under-chin weapon pods—swappable between non-lethal tear-gas dispensers (Bio), heavy electro-stun tether leads (Voltic non-lethal Vitality stun), or a light anti-personnel machine gun (Kinetic)—patrolling corporate compounds and prison perimeters tirelessly.",
    "mechanic": "VTOL, spotlight, modular gas (Bio) / electro-stun tether (Voltic) / light MG pod. | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 10 | Propulsion: Remote / PR 1–2 Automata | Crew: 0 (Unmanned) | Craft CR: 18 (1,472 Cr)",
    "keywords": "security rotor-drone, mecha, vehicle, aircraft, autonomous vtol patrol drone, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "An unmanned remote-piloted or autonomous coaxial rotorcraft roughly the size of a heavy motorcycle (Medium 50 SP, 5 internal Mounts, 1 Mount stowage rack; WS 18 / CR 18 \\= 1,472 Cr). Governed by a non-sapient PR 1–2 Automata processor (Automata & Gear Reference) or Equipment Catalog Operation Software (Strike 15–20), it carries a high-lumen spotlight, multi-spectrum cameras (Alertness), and modular under-chin weapon pods—swappable between non-lethal tear-gas dispensers (Bio), heavy electro-stun tether leads (Voltic non-lethal Vitality stun), or a light anti-personnel machine gun (Kinetic)—patrolling corporate compounds and prison perimeters tirelessly.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Remote / PR 1–2 Automata | **Crew:** 0 (Unmanned) | **Role:** Perimeter Surveillance\n\n**Key Features:** VTOL, spotlight, modular gas (Bio) / electro-stun tether (Voltic) / light MG pod.\n\n**Valuation:** Craft CR 18 / Auto-Buy WS 18 (1,472 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 18,
    "design_cr": 18,
    "ssot_name": "Security Rotor-Drone",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Medium"
    ],
    "scale_multiplier": 1,
    "mounts": 5,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Perimeter Surveillance",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "segway-gyro-pod",
    "category": "mecha",
    "name": "Self-Balancing Gyro-Pod",
    "domain": "Ground",
    "size": "Small",
    "frame": "Light Powered Transport",
    "cost": 23,
    "craft_dc": 3,
    "sp": 40,
    "dr": 5,
    "mounts": 4,
    "propulsion": "Micro-Motor (Electric)",
    "description": "A self-balancing two-wheel or mono-sphere personal mover for orbital station decks and city concourses (normalized from archival Segway / Gyro-Pod nomenclature per LAW-36). It is a light powered transport with a silent Micro-Motor (Electric) and an internal Gyro-Stabilizer, offering hours of continuous hands-light transit on a single charge.",
    "mechanic": "Role: Light Powered Transport | Size: Small (-1ds (2/3), 40 SP, 4 Internal Mounts, 0.5 Garaging Mounts) | DR: 5 | Propulsion: Micro-Motor (Electric) | Crew: 1 | Craft CR: 3 (23 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 23,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 2,
    "keywords": "segway / gyro-pod, mecha, vehicle, personal mobility, light powered transport, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 3,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 40,
    "body": "A self-balancing two-wheel or mono-sphere personal mover for orbital station decks and city concourses (normalized from archival Segway / Gyro-Pod nomenclature per LAW-36). It is a light powered transport with a silent Micro-Motor (Electric) and an internal Gyro-Stabilizer, offering hours of continuous hands-light transit on a single charge.\n\n\n\n**Classification:** Personal Mobility\n\n**Size & Rule-12 Hull:** Small (-1ds (2/3)) | **SP:** 40 (Pre-Calculated) | **DR:** 5 | **Internal Mounts:** 4 | **Hangar Footprint:** 0.5 Mounts\n\n**Propulsion:** Micro-Motor (Electric) | **Crew:** 1 | **Role:** Light Powered Transport\n\n**Valuation:** Craft CR 3 / Auto-Buy WS 3 (23 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 3,
    "design_cr": 3,
    "ssot_name": "Self-Balancing Gyro-Pod",
    "aliases": [
      "Segway / Gyro-Pod"
    ],
    "size_variants": [
      "Small"
    ],
    "scale_multiplier": 0.667,
    "internal_mounts": 4,
    "garaging_mounts": 0.5,
    "role": "Light Powered Transport",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "short-range-siege-tank",
    "name": "Short-Range Siege Tank",
    "category": "mecha",
    "classification": "Military Ground Vehicle",
    "frame": "Tracked Demolition Tank",
    "propulsion": "Standard",
    "size": "Gargantuan",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 34,
    "design_dc": 34,
    "cost": 122880,
    "sp": 500,
    "dr": 40,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 122880,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A specialized close-assault tracked vehicle mounting a stubby, massive-bore demolition cannon or plasma charge launcher. Although its direct-fire engagement range is extremely short (1,000 ft / 300 m base x 10 Gargantuan scale), a single Concussive siege shell (2x Siege Damage against stationary structures) can crack a ferro-concrete bunker or collapse a multi-story building, backed by heavy frontal casemate armor to survive close-quarters urban ambushes.",
    "mechanic": "Armament: Massive Bore Cannon (Concussive Siege) | Role: Urban Demolition / Bunker Busting | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 40 | Propulsion: Standard | Crew: 1 | Craft CR: 34 (122,880 Cr)",
    "keywords": "short-range siege tank, mecha, vehicle, military ground vehicle, tracked demolition tank, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A specialized close-assault tracked vehicle mounting a stubby, massive-bore demolition cannon or plasma charge launcher. Although its direct-fire engagement range is extremely short (1,000 ft / 300 m base x 10 Gargantuan scale), a single Concussive siege shell (2x Siege Damage against stationary structures) can crack a ferro-concrete bunker or collapse a multi-story building, backed by heavy frontal casemate armor to survive close-quarters urban ambushes.\n\n\n\n**Classification:** Military Ground Vehicle\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 40 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Urban Demolition / Bunker Busting\n\n**Primary Armament:** Massive Bore Cannon (Concussive Siege)\n\n**Valuation:** Craft CR 34 / Auto-Buy WS 34 (122,880 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 34,
    "design_cr": 34,
    "ssot_name": "Short-Range Siege Tank",
    "domain": "Combat Ground",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Urban Demolition / Bunker Busting",
    "armament": "Massive Bore Cannon (Concussive Siege)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "silent-running-cargo-sub",
    "name": "Silent Running Cargo Submarine",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Submersible Freighter",
    "propulsion": "Standard",
    "size": "Colossal",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 45,
    "design_dc": 45,
    "cost": 2621440,
    "sp": 1000,
    "dr": 30,
    "durability": 1000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2621440,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A massive underwater merchant freighter (Colossal 1,000 SP, 20 Mounts / 2.0 Modules pen; WS 45 / CR 45 \\= 2,621,440 Cr, matching the 200-ton commercial trade benchmark) propelled by a bladeless magnetohydrodynamic (MHD) silent channel drive (+4 Acoustic Stealth with zero cavitating propeller screws). Gliding beneath surface blockades and orbital optical sweeps in near-total silence, it transports high-value cargo, bullion, and prototypes without risk of surface piracy.",
    "mechanic": "Bladeless magnetohydrodynamic (MHD) silent channel drive (+4 Acoustic Stealth). | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 30 | Propulsion: Standard | Crew: 1 | Craft CR: 45 (2,621,440 Cr)",
    "keywords": "silent running cargo submarine, mecha, vehicle, watercraft, submersible freighter, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A massive underwater merchant freighter (Colossal 1,000 SP, 20 Mounts / 2.0 Modules pen; WS 45 / CR 45 \\= 2,621,440 Cr, matching the 200-ton commercial trade benchmark) propelled by a bladeless magnetohydrodynamic (MHD) silent channel drive (+4 Acoustic Stealth with zero cavitating propeller screws). Gliding beneath surface blockades and orbital optical sweeps in near-total silence, it transports high-value cargo, bullion, and prototypes without risk of surface piracy.\n\n\n\n**Classification:** Nautical Watercraft (Silent Running Cargo Sub)\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 30 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Covert Blockade / Logistics\n\n**Key Features:** Bladeless magnetohydrodynamic (MHD) silent channel drive (+4 Acoustic Stealth).\n\n**Valuation:** Craft CR 45 / Auto-Buy WS 45 (2,621,440 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 45,
    "design_cr": 45,
    "ssot_name": "Silent Running Cargo Sub",
    "aliases": [
      "Silent Running Cargo Sub"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Colossal"
    ],
    "scale_multiplier": 20,
    "mounts": 100,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Covert Blockade / Logistics",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "standard-free-trader",
    "name": "Standard Free Trader (200-Ton)",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "200-Ton Merchant Hull",
    "propulsion": "FTL / Fusion Maneuver",
    "size": "Colossal",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 45,
    "design_dc": 45,
    "cost": 2621440,
    "sp": 1000,
    "dr": 25,
    "durability": 1000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2621440,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A blocky, slab-sided 200-metric-ton (220-short-ton, Colossal 1,000 SP) utilitarian merchant hull (WS 45 / CR 45 \\= 2,621,440 Cr canonical shipyard baseline) engineered around standardized external and internal 10-ton Cargo Modules (Vocation [Transporter] & Knowledge [Logistics]). Slow in sublight maneuvers and lightly armed or unshielded in stock trim, it relies on patrolled core-world trade lanes and serves as the ubiquitous heavy long-haul freight rig of interstellar commerce.",
    "mechanic": "Role: Merchant Commerce / Transport | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 25 | Propulsion: FTL / Fusion Maneuver | Crew: 1 | Craft CR: 45 (2,621,440 Cr)",
    "keywords": "standard free trader (200-ton), mecha, vehicle, spacecraft, 200-ton merchant hull, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A blocky, slab-sided 200-metric-ton (220-short-ton, Colossal 1,000 SP) utilitarian merchant hull (WS 45 / CR 45 \\= 2,621,440 Cr canonical shipyard baseline) engineered around standardized external and internal 10-ton Cargo Modules (Vocation [Transporter] & Knowledge [Logistics]). Slow in sublight maneuvers and lightly armed or unshielded in stock trim, it relies on patrolled core-world trade lanes and serves as the ubiquitous heavy long-haul freight rig of interstellar commerce.\n\n\n\n**Classification:** Interstellar Spacecraft (Standard Free Trader)\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** FTL / Fusion Maneuver | **Crew:** 1 | **Role:** Merchant Commerce / Transport\n\n**Valuation:** Craft CR 45 / Auto-Buy WS 45 (2,621,440 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 45,
    "design_cr": 45,
    "ssot_name": "Standard Free Trader",
    "aliases": [
      "Standard Free Trader"
    ],
    "domain": "Orbital / Void",
    "size_variants": [
      "Colossal"
    ],
    "scale_multiplier": 20,
    "mounts": 100,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Merchant Commerce / Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "standard-infantry-walker",
    "name": "Standard Infantry Line Walker",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Medium Mass-Produced Walker",
    "propulsion": "Bipedal",
    "size": "Huge",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 35,
    "design_dc": 35,
    "cost": 163840,
    "sp": 250,
    "dr": 28,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 163840,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "The ubiquitous, mass-produced medium line-walker (Huge x5 scale, 250 SP, 5 Mounts / 0.5 Module; WS 35 / CR 35 \\= 163,840 Cr, ejection-seat torso cockpit or PR 1–2 Automata squad-support core)—the dependable workhorse of mechanized ground forces. Reliable, versatile, and easy to service in forward depots, it fields a standardized combined-arms loadout pairing a handheld mech-scale rifle and under-barrel grenade launcher with integrated torso Laser emitters and short-range Concussive missile packs.",
    "mechanic": "Armament: Mech Rifle & Grenade Launcher + Torso Lasers & Missiles | Role: Mass-Produced Medium Mech (Piloted / PR 1 · Regime 2) | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 28 | Propulsion: Bipedal | Crew: 1 | Craft CR: 35 (163,840 Cr)",
    "keywords": "standard infantry line walker, mecha, vehicle, mecha / walker, medium mass-produced walker, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "The ubiquitous, mass-produced medium line-walker (Huge x5 scale, 250 SP, 5 Mounts / 0.5 Module; WS 35 / CR 35 \\= 163,840 Cr, ejection-seat torso cockpit or PR 1–2 Automata squad-support core)—the dependable workhorse of mechanized ground forces. Reliable, versatile, and easy to service in forward depots, it fields a standardized combined-arms loadout pairing a handheld mech-scale rifle and under-barrel grenade launcher with integrated torso Laser emitters and short-range Concussive missile packs.\n\n\n\n**Classification:** Nautical Watercraft (Standard Infantry Walker)\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 28 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Bipedal | **Crew:** 1 | **Role:** Mass-Produced Medium Mech (Piloted / PR 1 · Regime 2)\n\n**Primary Armament:** Mech Rifle & Grenade Launcher + Torso Lasers & Missiles\n\n**Valuation:** Craft CR 35 / Auto-Buy WS 35 (163,840 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 35,
    "design_cr": 35,
    "ssot_name": "Standard Infantry Walker",
    "aliases": [
      "Standard Infantry Walker"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Mass-Produced Medium Mech (Piloted / PR 1 · Regime 2)",
    "armament": "Mech Rifle & Grenade Launcher + Torso Lasers & Missiles",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "standard-skateboard-longboard",
    "category": "mecha",
    "name": "Standard Skateboard / Longboard",
    "domain": "Ground",
    "size": "Tiny",
    "frame": "Manual Ground Transport",
    "cost": 13,
    "craft_dc": 1,
    "sp": 30,
    "dr": 2,
    "mounts": 3,
    "propulsion": "Manual (Push)",
    "description": "An urban deck for quick transit across paved arcology plazas and station corridors. It grants increased ground movement on smooth, flat terrain and is operated using Manual (Push) propulsion (Acrobatics or Athletics).",
    "mechanic": "Role: Manual Ground Transport | Size: Tiny (-2ds (1/2), 30 SP, 3 Internal Mounts, 0.5 Garaging Mounts) | DR: 2 | Propulsion: Manual (Push) | Crew: 1 | Craft CR: 1 (13 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 13,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 2,
    "keywords": "standard skateboard / longboard, mecha, vehicle, personal mobility, manual ground transport, tl-1",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 1,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 30,
    "body": "An urban deck for quick transit across paved arcology plazas and station corridors. It grants increased ground movement on smooth, flat terrain and is operated using Manual (Push) propulsion (Acrobatics or Athletics).\n\n\n\n**Classification:** Personal Mobility\n\n**Size & Rule-12 Hull:** Tiny (-2ds (1/2)) | **SP:** 30 (Pre-Calculated) | **DR:** 2 | **Internal Mounts:** 3 | **Hangar Footprint:** 0.5 Mounts\n\n**Propulsion:** Manual (Push) | **Crew:** 1 | **Role:** Manual Ground Transport\n\n**Valuation:** Craft CR 1 / Auto-Buy WS 1 (13 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 1,
    "design_cr": 1,
    "ssot_name": "Standard Skateboard / Longboard",
    "size_variants": [
      "Tiny"
    ],
    "scale_multiplier": 0.5,
    "internal_mounts": 3,
    "garaging_mounts": 0.5,
    "role": "Manual Ground Transport",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "stealth-interceptor-boat",
    "name": "Stealth Hydrofoil Interceptor",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Radar-Stealth Hydrofoil",
    "propulsion": "Standard",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 28,
    "design_dc": 28,
    "cost": 23552,
    "sp": 100,
    "dr": 18,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 23552,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A razor-sleek, faceted radar-absorbent hydrofoil (Large 100 SP, 2 Mounts wet-slip, +4 Racing Handling Mod and +4 Sensor Stealth) favored by smugglers and naval Special Operations insertion teams. Once up on plane, submerged hydrofoils lift the main hull clear above surface wave drag to achieve blistering sprint speeds (Piloting) with minimal wake or radar signature.",
    "mechanic": "Radar-absorbent composites (+4 Sensor Stealth), extreme hydrofoil planing speed. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 18 | Propulsion: Standard | Crew: 1 | Craft CR: 28 (23,552 Cr)",
    "keywords": "stealth hydrofoil interceptor, mecha, vehicle, watercraft, radar-stealth hydrofoil, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A razor-sleek, faceted radar-absorbent hydrofoil (Large 100 SP, 2 Mounts wet-slip, +4 Racing Handling Mod and +4 Sensor Stealth) favored by smugglers and naval Special Operations insertion teams. Once up on plane, submerged hydrofoils lift the main hull clear above surface wave drag to achieve blistering sprint speeds (Piloting) with minimal wake or radar signature.\n\n\n\n**Classification:** Nautical Watercraft (Stealth Interceptor Boat)\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 18 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Smuggling / Special Operations\n\n**Key Features:** Radar-absorbent composites (+4 Sensor Stealth), extreme hydrofoil planing speed.\n\n**Valuation:** Craft CR 28 / Auto-Buy WS 28 (23,552 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 28,
    "design_cr": 28,
    "ssot_name": "Stealth Interceptor Boat",
    "aliases": [
      "Stealth Interceptor Boat"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Smuggling / Special Operations",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "subcompact-commuter",
    "category": "mecha",
    "name": "Subcompact Electric Commuter",
    "domain": "Ground",
    "size": "Medium",
    "frame": "Urban Transit",
    "cost": 160,
    "craft_dc": 10,
    "sp": 50,
    "dr": 8,
    "mounts": 5,
    "propulsion": "Micro-Motor (Electric)",
    "description": "The ubiquitous \"pod\" car of the high-density future city. These vehicles are often identical, manufactured in mass runs from inexpensive additive-fabricated composites. They feature fully automated municipal grid-link driving (Piloting with Intellect Transposed Base when overriding grid routing), swiveling cabin seats for social interaction during commutes, and barely enough sacrificial crumple-zone protection to survive a low-speed urban impact.",
    "mechanic": "Role: Urban Transit | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 8 | Propulsion: Micro-Motor (Electric) | Crew: 1 | Craft CR: 10 (160 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 160,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 2,
    "keywords": "subcompact electric commuter, mecha, vehicle, personal mobility, urban transit, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 10,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 50,
    "body": "The ubiquitous \"pod\" car of the high-density future city. These vehicles are often identical, manufactured in mass runs from inexpensive additive-fabricated composites. They feature fully automated municipal grid-link driving (Piloting with Intellect Transposed Base when overriding grid routing), swiveling cabin seats for social interaction during commutes, and barely enough sacrificial crumple-zone protection to survive a low-speed urban impact.\n\n\n\n**Classification:** Personal Mobility (Subcompact Commuter)\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 8 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Micro-Motor (Electric) | **Crew:** 1 | **Role:** Urban Transit\n\n**Valuation:** Craft CR 10 / Auto-Buy WS 10 (160 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 10,
    "design_cr": 10,
    "ssot_name": "Subcompact Commuter",
    "aliases": [
      "Subcompact Commuter"
    ],
    "size_variants": [
      "Medium"
    ],
    "scale_multiplier": 1,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Urban Transit",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "super-heavy-assault-mech",
    "category": "mecha",
    "name": "Super-Heavy Assault Mech (100-Ton)",
    "domain": "Ground",
    "size": "Gargantuan",
    "frame": "100-Ton Bipedal Juggernaut",
    "cost": 2621440,
    "craft_dc": 45,
    "sp": 500,
    "dr": 50,
    "mounts": 50,
    "propulsion": "Heavy Bipedal",
    "description": "A 100-metric-ton (110-short-ton, Gargantuan x10 scale, 500 SP, 10 Mounts / 1.0 Module; WS 45 / CR 45 \\= 2,621,440 Cr) heavy frontline command walker piloted from a heavily reinforced torso cockpit (or remote / PR 2 Automata tactical core) and engineered to draw and survive concentrated enemy fire. Clad in thick sloped ablative composite armor (DR 25–30) and carrying a high-caliber rotary siege autocannon plus secondary missile pods capable of suppressing fortified defensive sectors, it serves as the anchor of a mechanized battle line.",
    "mechanic": "Armament: Rotary Siege Autocannon (Kinetic) & Ablative Plate | Role: 100-Ton / 110-st Command Mech (Piloted / PR 2 · Regime 2) | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 50 | Propulsion: Heavy Bipedal | Crew: 1 | Craft CR: 45 (2,621,440 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 2621440,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 3,
    "keywords": "super-heavy assault mech (100-ton), mecha, vehicle, mecha / walker, 100-ton bipedal juggernaut, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 45,
    "classification": "Nautical Watercraft",
    "crew": "1",
    "durability": 500,
    "body": "A 100-metric-ton (110-short-ton, Gargantuan x10 scale, 500 SP, 10 Mounts / 1.0 Module; WS 45 / CR 45 \\= 2,621,440 Cr) heavy frontline command walker piloted from a heavily reinforced torso cockpit (or remote / PR 2 Automata tactical core) and engineered to draw and survive concentrated enemy fire. Clad in thick sloped ablative composite armor (DR 25–30) and carrying a high-caliber rotary siege autocannon plus secondary missile pods capable of suppressing fortified defensive sectors, it serves as the anchor of a mechanized battle line.\n\n\n\n**Classification:** Nautical Watercraft (Super-Heavy Assault Mech)\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 50 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Heavy Bipedal | **Crew:** 1 | **Role:** 100-Ton / 110-st Command Mech (Piloted / PR 2 · Regime 2)\n\n**Primary Armament:** Rotary Siege Autocannon (Kinetic) & Ablative Plate\n\n**Valuation:** Craft CR 45 / Auto-Buy WS 45 (2,621,440 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 45,
    "design_cr": 45,
    "ssot_name": "Super-Heavy Assault Mech",
    "aliases": [
      "Super-Heavy Assault Mech"
    ],
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "100-Ton / 110-st Command Mech (Piloted / PR 2 · Regime 2)",
    "armament": "Rotary Siege Autocannon (Kinetic) & Ablative Plate",
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "super-heavy-siege-walker",
    "name": "Super-Heavy Quadrupedal Siege Walker",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Colossal Quadrupedal Walker",
    "propulsion": "Quadrupedal",
    "size": "Colossal",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 50,
    "design_dc": 50,
    "cost": 10485760,
    "sp": 1000,
    "dr": 55,
    "durability": 1000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10485760,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A colossal four-legged line-breaker walker (Colossal x20 scale, 1,000 SP, 20 Mounts / 2.0 Modules gantry; WS 50 / CR 50 \\= 10,485,760 Cr, +4 quadrupedal knockdown stability) operated from an armored multi-crew command bridge or unmanned PR 2 Automata fire-control core. Advancing steadily across contested battlefields, it mounts capital-ship-grade heavy beam cannons (Heavy Energy, 2x Siege Damage against fortifications) and 100+ MP dorsal deflector projectors (LAW-02) engineered to breach heavily fortified planetary defensive lines.",
    "mechanic": "Armament: Capital-Grade Heavy Beam Cannons (Laser / Energy Siege) | Role: Colossal Line-Breaker (Multi-Crew / PR 2 · Regime 2) | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 55 | Propulsion: Quadrupedal | Crew: 1 | Craft CR: 50 (10,485,760 Cr)",
    "keywords": "super-heavy quadrupedal siege walker, mecha, vehicle, mecha / walker, colossal quadrupedal walker, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A colossal four-legged line-breaker walker (Colossal x20 scale, 1,000 SP, 20 Mounts / 2.0 Modules gantry; WS 50 / CR 50 \\= 10,485,760 Cr, +4 quadrupedal knockdown stability) operated from an armored multi-crew command bridge or unmanned PR 2 Automata fire-control core. Advancing steadily across contested battlefields, it mounts capital-ship-grade heavy beam cannons (Heavy Energy, 2x Siege Damage against fortifications) and 100+ MP dorsal deflector projectors (LAW-02) engineered to breach heavily fortified planetary defensive lines.\n\n\n\n**Classification:** Nautical Watercraft (Super-Heavy Siege Walker)\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 55 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** Quadrupedal | **Crew:** 1 | **Role:** Colossal Line-Breaker (Multi-Crew / PR 2 · Regime 2)\n\n**Primary Armament:** Capital-Grade Heavy Beam Cannons (Laser / Energy Siege)\n\n**Valuation:** Craft CR 50 / Auto-Buy WS 50 (10,485,760 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 50,
    "design_cr": 50,
    "ssot_name": "Super-Heavy Siege Walker",
    "aliases": [
      "Super-Heavy Siege Walker"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Colossal"
    ],
    "scale_multiplier": 20,
    "mounts": 100,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Colossal Line-Breaker (Multi-Crew / PR 2 · Regime 2)",
    "armament": "Capital-Grade Heavy Beam Cannons (Laser / Energy Siege)",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "super-heavy-submersible",
    "name": "Super-Heavy Submersible Carrier",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Submersible Mobile Base",
    "propulsion": "Standard",
    "size": "Titanic",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 60,
    "design_dc": 60,
    "cost": 167772160,
    "sp": 5000,
    "dr": 45,
    "durability": 5000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 167772160,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A leviathan carrier submarine (Titanic x80 scale, 5,000 SP, 400 internal Mounts, 80 Mounts / 8.0 Modules abyssal pen; WS 60 / CR 60 \\= 167,772,160 Cr, requiring a 100+ worker Naval Shipyard pool) displacing as much tonnage as a fleet aircraft carrier. Operating as a mobile, untraceable underwater base, it launches strike fighters, aerial drones, and smaller submersibles from flooded and pressurized dorsal bays and uses twin naval fission or fusion reactors (Ra-D shielded) to remain continuously submerged for years.",
    "mechanic": "Pressurized launch bays for fighters & mini-subs, fission/fusion power (Ra-D shielded). | Size: Titanic (x80, 5000 SP, 400 Internal Mounts, 80 Garaging Mounts) | DR: 45 | Propulsion: Standard | Crew: 1 | Craft CR: 60 (167,772,160 Cr)",
    "keywords": "super-heavy submersible carrier, mecha, vehicle, watercraft, submersible mobile base, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A leviathan carrier submarine (Titanic x80 scale, 5,000 SP, 400 internal Mounts, 80 Mounts / 8.0 Modules abyssal pen; WS 60 / CR 60 \\= 167,772,160 Cr, requiring a 100+ worker Naval Shipyard pool) displacing as much tonnage as a fleet aircraft carrier. Operating as a mobile, untraceable underwater base, it launches strike fighters, aerial drones, and smaller submersibles from flooded and pressurized dorsal bays and uses twin naval fission or fusion reactors (Ra-D shielded) to remain continuously submerged for years.\n\n\n\n**Classification:** Nautical Watercraft (Super-Heavy Submersible)\n\n**Size & Rule-12 Hull:** Titanic (x80) | **SP:** 5000 (Pre-Calculated) | **DR:** 45 | **Internal Mounts:** 400 | **Hangar Footprint:** 80 Mounts\n\n**Propulsion:** Standard | **Crew:** 1 | **Role:** Mobile Undersea Base\n\n**Key Features:** Pressurized launch bays for fighters & mini-subs, fission/fusion power (Ra-D shielded).\n\n**Valuation:** Craft CR 60 / Auto-Buy WS 60 (167,772,160 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 60,
    "design_cr": 60,
    "ssot_name": "Super-Heavy Submersible",
    "aliases": [
      "Super-Heavy Submersible"
    ],
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Titanic"
    ],
    "scale_multiplier": 80,
    "mounts": 400,
    "internal_mounts": 400,
    "garaging_mounts": 80,
    "role": "Mobile Undersea Base",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "supersonic-hover-bike",
    "name": "Supersonic Hover-Bike",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Jet-Thrust Interceptor Bike",
    "propulsion": "Mag-Hover / Turbojet",
    "size": "Large",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 25,
    "design_dc": 25,
    "cost": 10240,
    "sp": 100,
    "dr": 10,
    "durability": 100,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 10240,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "Barely more than an afterburning micro-turbojet strapped to an exposed rider saddle (Large 100 SP, 2 Mounts rack; Small -1 CR \\= 7,680 Cr and Tiny -2 CR \\= 5,120 Cr tailored saddles per RIP-070). Hovering on a magnetic ground-cushion field while the turbojet delivers extreme straight-line velocity and cheek pods launch micro-missiles, it offers zero enclosed hull protection—demanding elite Piloting reflexes (LAW-18 crash mitigation; rider uses personal LAW-03 armor DR against direct hits) and attracting daring forward scouts and high-speed interceptors.",
    "mechanic": "Exposed rider saddle, micro-missile pods, extreme speed. | Size: Large (x2, 100 SP, 10 Internal Mounts, 2 Garaging Mounts) | DR: 10 | Propulsion: Mag-Hover / Turbojet | Crew: 1 | Craft CR: 25 (10,240 Cr)",
    "keywords": "supersonic hover-bike, mecha, vehicle, aircraft, jet-thrust interceptor bike, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "Barely more than an afterburning micro-turbojet strapped to an exposed rider saddle (Large 100 SP, 2 Mounts rack; Small -1 CR \\= 7,680 Cr and Tiny -2 CR \\= 5,120 Cr tailored saddles per RIP-070). Hovering on a magnetic ground-cushion field while the turbojet delivers extreme straight-line velocity and cheek pods launch micro-missiles, it offers zero enclosed hull protection—demanding elite Piloting reflexes (LAW-18 crash mitigation; rider uses personal LAW-03 armor DR against direct hits) and attracting daring forward scouts and high-speed interceptors.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Large (x2) | **SP:** 100 (Pre-Calculated) | **DR:** 10 | **Internal Mounts:** 10 | **Hangar Footprint:** 2 Mounts\n\n**Propulsion:** Mag-Hover / Turbojet | **Crew:** 1 | **Role:** Scout / Fast Interceptor\n\n**Key Features:** Exposed rider saddle, micro-missile pods, extreme speed.\n\n**Valuation:** Craft CR 25 / Auto-Buy WS 25 (10,240 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 25,
    "design_cr": 25,
    "ssot_name": "Supersonic Hover-Bike",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Large"
    ],
    "scale_multiplier": 2,
    "mounts": 10,
    "internal_mounts": 10,
    "garaging_mounts": 2,
    "role": "Scout / Fast Interceptor",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "surfboard-wave-rider",
    "category": "mecha",
    "name": "Surfboard / Wave-Rider",
    "domain": "Aquatic",
    "size": "Medium",
    "frame": "Environmental Watercraft",
    "cost": 18,
    "craft_dc": 2,
    "sp": 50,
    "dr": 3,
    "mounts": 5,
    "propulsion": "Environmental (Wave / Current)",
    "description": "A buoyant composite hydro-board shaped for riding coastal surf and planetary hydro-energy. Its travel speed equals the active wave or current speed, and operating it in heavy surf uses Athletics (Swim), Acrobatics (Balance), or Piloting (Watercraft) (Physical Skills).",
    "mechanic": "Role: Environmental Watercraft | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 3 | Propulsion: Environmental (Wave / Current) | Crew: 1 | Craft CR: 2 (18 Cr)",
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 18,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "modifiers": [],
    "modifications": [],
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "sockets": {
      "max": 0,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "tech_level": 2,
    "keywords": "surfboard / wave-rider, mecha, vehicle, personal mobility, environmental watercraft, tl-1",
    "negative_keywords": "infantry-only, unmounted",
    "meta_level": 0,
    "design_dc": 2,
    "classification": "Personal Mobility",
    "crew": "1",
    "durability": 50,
    "body": "A buoyant composite hydro-board shaped for riding coastal surf and planetary hydro-energy. Its travel speed equals the active wave or current speed, and operating it in heavy surf uses Athletics (Swim), Acrobatics (Balance), or Piloting (Watercraft) (Physical Skills).\n\n\n\n**Classification:** Personal Mobility\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 3 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Environmental (Wave / Current) | **Crew:** 1 | **Role:** Environmental Watercraft\n\n**Valuation:** Craft CR 2 / Auto-Buy WS 2 (18 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 2,
    "design_cr": 2,
    "ssot_name": "Surfboard / Wave-Rider",
    "size_variants": [
      "Medium"
    ],
    "scale_multiplier": 1,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Environmental Watercraft",
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "tactical-stealth-exosuit",
    "name": "Tactical Stealth Exosuit",
    "category": "mecha",
    "classification": "Nautical Watercraft",
    "frame": "Heavy Infantry Stealth Frame",
    "propulsion": "Agile Bipedal",
    "size": "Medium",
    "crew": "1",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 30,
    "design_dc": 30,
    "cost": 40960,
    "sp": 50,
    "dr": 22,
    "durability": 50,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 40960,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A slim, form-fitting powered infiltrator armor (Medium Regime 1, 1 Mount / 0.1 Module, stacking via LAW-03 Cross-Domain DR) equipped with active thermo-optic camouflage (+5 visual/thermal Stealth) and acoustic footfall-dampening actuators. Enhancing the wearer's effective Strength and sprint speed without adding cumbersome bulk, it is favored by reconnaissance infiltrators, intelligence operatives, and covert strike specialists.",
    "mechanic": "Armament: Thermo-Optic Camouflage (+5 Stealth) & Sound Dampeners | Role: Heavy Infantry Exosuit (Regime 1) | Size: Medium (x1, 50 SP, 5 Internal Mounts, 1 Garaging Mounts) | DR: 22 | Propulsion: Agile Bipedal | Crew: 1 | Craft CR: 30 (40,960 Cr)",
    "keywords": "tactical stealth exosuit, mecha, vehicle, mecha / walker, heavy infantry stealth frame, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A slim, form-fitting powered infiltrator armor (Medium Regime 1, 1 Mount / 0.1 Module, stacking via LAW-03 Cross-Domain DR) equipped with active thermo-optic camouflage (+5 visual/thermal Stealth) and acoustic footfall-dampening actuators. Enhancing the wearer's effective Strength and sprint speed without adding cumbersome bulk, it is favored by reconnaissance infiltrators, intelligence operatives, and covert strike specialists.\n\n\n\n**Classification:** Nautical Watercraft\n\n**Size & Rule-12 Hull:** Medium (x1) | **SP:** 50 (Pre-Calculated) | **DR:** 22 | **Internal Mounts:** 5 | **Hangar Footprint:** 1 Mount\n\n**Propulsion:** Agile Bipedal | **Crew:** 1 | **Role:** Heavy Infantry Exosuit (Regime 1)\n\n**Primary Armament:** Thermo-Optic Camouflage (+5 Stealth) & Sound Dampeners\n\n**Valuation:** Craft CR 30 / Auto-Buy WS 30 (40,960 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 30,
    "design_cr": 30,
    "ssot_name": "Tactical Stealth Exosuit",
    "domain": "Aquatic / Submersible",
    "size_variants": [
      "Medium"
    ],
    "scale_multiplier": 1,
    "mounts": 5,
    "internal_mounts": 5,
    "garaging_mounts": 1,
    "role": "Heavy Infantry Exosuit (Regime 1)",
    "armament": "Thermo-Optic Camouflage (+5 Stealth) & Sound Dampeners",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.NauticalAndWalkers"
  },
  {
    "id": "troop-insertion-vtol",
    "name": "Troop Insertion VTOL",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Twin-Engine Assault Transport",
    "propulsion": "Twin-Engine Swivel Jet",
    "size": "Gargantuan",
    "crew": "2 + 12",
    "tech_level": 4,
    "meta_level": 0,
    "craft_dc": 32,
    "design_dc": 32,
    "cost": 71680,
    "sp": 500,
    "dr": 22,
    "durability": 500,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 71680,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A rugged twin-engine military tilt-jet transport (Gargantuan 500 SP, 10 Mounts / 1.0 Module bay) carrying a 12-soldier infantry squad (2 flight crew + 12 troops). Swiveling thruster nacelles bring it to a tight stationary hover for fast-rope or grav-chute insertion while pintle-mounted side door guns (Heavy Weapons) sweep the landing zone clear.",
    "mechanic": "Door gunners, fast-rope / grav-chute deployment, hovering. | Size: Gargantuan (x10, 500 SP, 50 Internal Mounts, 10 Garaging Mounts) | DR: 22 | Propulsion: Twin-Engine Swivel Jet | Crew: 2 + 12 | Craft CR: 32 (71,680 Cr)",
    "keywords": "troop insertion vtol, mecha, vehicle, aircraft, twin-engine assault transport, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A rugged twin-engine military tilt-jet transport (Gargantuan 500 SP, 10 Mounts / 1.0 Module bay) carrying a 12-soldier infantry squad (2 flight crew + 12 troops). Swiveling thruster nacelles bring it to a tight stationary hover for fast-rope or grav-chute insertion while pintle-mounted side door guns (Heavy Weapons) sweep the landing zone clear.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Gargantuan (x10) | **SP:** 500 (Pre-Calculated) | **DR:** 22 | **Internal Mounts:** 50 | **Hangar Footprint:** 10 Mounts\n\n**Propulsion:** Twin-Engine Swivel Jet | **Crew:** 2 + 12 | **Role:** Assault Transport\n\n**Key Features:** Door gunners, fast-rope / grav-chute deployment, hovering.\n\n**Valuation:** Craft CR 32 / Auto-Buy WS 32 (71,680 Cr)",
    "recommended_tl": [
      "TL 4"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 32,
    "design_cr": 32,
    "ssot_name": "Troop Insertion VTOL",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Gargantuan"
    ],
    "scale_multiplier": 10,
    "mounts": 50,
    "internal_mounts": 50,
    "garaging_mounts": 10,
    "role": "Assault Transport",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "urban-scooter",
    "name": "Urban Electric Scooter",
    "category": "mecha",
    "classification": "Personal Mobility",
    "frame": "Micro-Mobility",
    "propulsion": "Micro-Motor (Electric)",
    "size": "Small",
    "crew": "1",
    "tech_level": 2,
    "meta_level": 0,
    "craft_dc": 3,
    "design_dc": 3,
    "cost": 23,
    "sp": 40,
    "dr": 4,
    "durability": 40,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 23,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A collapsible, single-person micro-transport often rented by the minute in dense arcologies. It links automatically to the city's traffic grid to limit top speed and prevent pedestrian collisions. While physically flimsy, its sheer ubiquity makes it an ideal, disposable getaway vehicle for navigating gridlocked street canyons.",
    "mechanic": "Role: Micro-Mobility | Size: Small (-1ds (2/3), 40 SP, 4 Internal Mounts, 0.5 Garaging Mounts) | DR: 4 | Propulsion: Micro-Motor (Electric) | Crew: 1 | Craft CR: 3 (23 Cr)",
    "keywords": "urban electric scooter, mecha, vehicle, personal mobility, micro-mobility, tl-2",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A collapsible, single-person micro-transport often rented by the minute in dense arcologies. It links automatically to the city's traffic grid to limit top speed and prevent pedestrian collisions. While physically flimsy, its sheer ubiquity makes it an ideal, disposable getaway vehicle for navigating gridlocked street canyons.\n\n\n\n**Classification:** Personal Mobility (Urban Scooter)\n\n**Size & Rule-12 Hull:** Small (-1ds (2/3)) | **SP:** 40 (Pre-Calculated) | **DR:** 4 | **Internal Mounts:** 4 | **Hangar Footprint:** 0.5 Mounts\n\n**Propulsion:** Micro-Motor (Electric) | **Crew:** 1 | **Role:** Micro-Mobility\n\n**Valuation:** Craft CR 3 / Auto-Buy WS 3 (23 Cr)",
    "recommended_tl": [
      "TL 2"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 3,
    "design_cr": 3,
    "ssot_name": "Urban Scooter",
    "aliases": [
      "Urban Scooter"
    ],
    "domain": "Personal / Transit",
    "size_variants": [
      "Small"
    ],
    "scale_multiplier": 0.667,
    "mounts": 4,
    "internal_mounts": 4,
    "garaging_mounts": 0.5,
    "role": "Micro-Mobility",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "urban-pacification-aerodyne",
    "name": "Urban Pacification Aerodyne",
    "category": "mecha",
    "classification": "Atmospheric Aircraft",
    "frame": "Armored Police VTOL",
    "propulsion": "Vectored Thrust",
    "size": "Huge",
    "crew": "2 + 8",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 28,
    "design_dc": 28,
    "cost": 23552,
    "sp": 250,
    "dr": 22,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 23552,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A municipal civil-security and tactical breach aviation VTOL (Huge 250 SP, 2 flight crew + 8 tactical officers). Outfitted with deafening acoustic loudhailers, blinding searchlights, non-lethal gas dispensers (Bio), and rotary suppression miniguns, its heavily plated ventral tub shrugs off street-level small-arms fire.",
    "mechanic": "Suppression miniguns, loudhailers, non-lethal gas, heavy belly plate. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 22 | Propulsion: Vectored Thrust | Crew: 2 + 8 | Craft CR: 28 (23,552 Cr)",
    "keywords": "urban pacification aerodyne, mecha, vehicle, aircraft, armored police vtol, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A municipal civil-security and tactical breach aviation VTOL (Huge 250 SP, 2 flight crew + 8 tactical officers). Outfitted with deafening acoustic loudhailers, blinding searchlights, non-lethal gas dispensers (Bio), and rotary suppression miniguns, its heavily plated ventral tub shrugs off street-level small-arms fire.\n\n\n\n**Classification:** Atmospheric Aircraft\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 22 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Vectored Thrust | **Crew:** 2 + 8 | **Role:** Tactical Breach / Civil Security\n\n**Key Features:** Suppression miniguns, loudhailers, non-lethal gas, heavy belly plate.\n\n**Valuation:** Craft CR 28 / Auto-Buy WS 28 (23,552 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 28,
    "design_cr": 28,
    "ssot_name": "Urban Pacification Aerodyne",
    "domain": "Aerial / VTOL",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Tactical Breach / Civil Security",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "wedge-scout-courier",
    "name": "Wedge-Scout Courier (100-Ton)",
    "category": "mecha",
    "classification": "Interstellar Spacecraft",
    "frame": "100-Ton Scout Ship",
    "propulsion": "FTL Jump / High-G Maneuver",
    "size": "Colossal",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 42,
    "design_dc": 42,
    "cost": 1146880,
    "sp": 1000,
    "dr": 25,
    "durability": 1000,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 1146880,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A compact, angular 100-metric-ton (110-short-ton, Colossal 1,000 SP, 20 Mounts / 2.0 Modules) hull engineered for one or two crew consisting almost entirely of oversized FTL jump/maneuver drives and deep-space omni-scan sensor arrays (+2 survey Knowledge [Navigation] & Tech Perception) wrapped around spartan bunks. Deployed by exploration services and naval couriers to chart wild jump-routes or carry physical high-priority data packets, it is rugged, cramped, and exceptionally fast.",
    "mechanic": "Role: Exploration / Express Mail | Size: Colossal (x20, 1000 SP, 100 Internal Mounts, 20 Garaging Mounts) | DR: 25 | Propulsion: FTL Jump / High-G Maneuver | Crew: 1 | Craft CR: 42 (1,146,880 Cr)",
    "keywords": "wedge-scout courier (100-ton), mecha, vehicle, spacecraft, 100-ton scout ship, tl-4",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A compact, angular 100-metric-ton (110-short-ton, Colossal 1,000 SP, 20 Mounts / 2.0 Modules) hull engineered for one or two crew consisting almost entirely of oversized FTL jump/maneuver drives and deep-space omni-scan sensor arrays (+2 survey Knowledge [Navigation] & Tech Perception) wrapped around spartan bunks. Deployed by exploration services and naval couriers to chart wild jump-routes or carry physical high-priority data packets, it is rugged, cramped, and exceptionally fast.\n\n\n\n**Classification:** Interstellar Spacecraft (Wedge-Scout Courier)\n\n**Size & Rule-12 Hull:** Colossal (x20) | **SP:** 1000 (Pre-Calculated) | **DR:** 25 | **Internal Mounts:** 100 | **Hangar Footprint:** 20 Mounts\n\n**Propulsion:** FTL Jump / High-G Maneuver | **Crew:** 1 | **Role:** Exploration / Express Mail\n\n**Valuation:** Craft CR 42 / Auto-Buy WS 42 (1,146,880 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 42,
    "design_cr": 42,
    "ssot_name": "Wedge-Scout Courier",
    "aliases": [
      "Wedge-Scout Courier"
    ],
    "domain": "Orbital / Void",
    "size_variants": [
      "Colossal"
    ],
    "scale_multiplier": 20,
    "mounts": 100,
    "internal_mounts": 100,
    "garaging_mounts": 20,
    "role": "Exploration / Express Mail",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha.MilitaryAndAerospace"
  },
  {
    "id": "wilderness-survival-rover",
    "name": "Wilderness Survival Rover",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "Hardened Expedition Rover",
    "propulsion": "Wheels / Tracks",
    "size": "Huge",
    "crew": "6",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 28,
    "design_dc": 28,
    "cost": 23552,
    "sp": 250,
    "dr": 20,
    "durability": 250,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 23552,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A hardened off-grid exploration vehicle engineered for post-collapse wasteland crossings and long-range survivalist expeditions (WS 28 / CR 28 \\= 23,552 Cr). Combining independent multi-axle suspension, closed-loop air filtration, water reclamation, dorsal weapon pintles, and armored blast shutters over every viewing port, it sustains a six-person expedition team indefinitely in the wild.",
    "mechanic": "Heavy armor, blast-shuttered viewports, weapon pintles, closed-loop life support. | Size: Huge (x5, 250 SP, 25 Internal Mounts, 5 Garaging Mounts) | DR: 20 | Propulsion: Wheels / Tracks | Crew: 6 | Craft CR: 28 (23,552 Cr)",
    "keywords": "wilderness survival rover, mecha, vehicle, utility vehicle, hardened expedition rover, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A hardened off-grid exploration vehicle engineered for post-collapse wasteland crossings and long-range survivalist expeditions (WS 28 / CR 28 \\= 23,552 Cr). Combining independent multi-axle suspension, closed-loop air filtration, water reclamation, dorsal weapon pintles, and armored blast shutters over every viewing port, it sustains a six-person expedition team indefinitely in the wild.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Huge (x5) | **SP:** 250 (Pre-Calculated) | **DR:** 20 | **Internal Mounts:** 25 | **Hangar Footprint:** 5 Mounts\n\n**Propulsion:** Wheels / Tracks | **Crew:** 6 | **Role:** Off-Grid Expedition\n\n**Key Features:** Heavy armor, blast-shuttered viewports, weapon pintles, closed-loop life support.\n\n**Valuation:** Craft CR 28 / Auto-Buy WS 28 (23,552 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 28,
    "design_cr": 28,
    "ssot_name": "Wilderness Survival Rover",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Huge"
    ],
    "scale_multiplier": 5,
    "mounts": 25,
    "internal_mounts": 25,
    "garaging_mounts": 5,
    "role": "Off-Grid Expedition",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  },
  {
    "id": "zero-g-maneuver-sled",
    "name": "Zero-G Maneuver Sled",
    "category": "mecha",
    "classification": "Utility Vehicle",
    "frame": "EVA Work Frame",
    "propulsion": "Cold Gas Thrusters",
    "size": "Small",
    "crew": "1",
    "tech_level": 3,
    "meta_level": 0,
    "craft_dc": 15,
    "design_dc": 15,
    "cost": 640,
    "sp": 40,
    "dr": 8,
    "durability": 40,
    "costs": {
      "cp": 0,
      "bp": 0,
      "credits": 640,
      "nodes": 0,
      "sockets": 0,
      "strain": 0,
      "focus": 0,
      "ap": 0
    },
    "sockets": {
      "max": 4,
      "used": 0,
      "tier": "Socket",
      "allocated": []
    },
    "modifiers": [],
    "modifications": [],
    "description": "A rigid open frame equipped with multi-axis cold-gas thrusters, floodlights, tool tethers, and hull-locking magnetic clamps. Orbital riggers strap into it in full vacuum EVA suits (Armor Catalog) to haul heavy hull plates and array segments during orbital construction, relying entirely on the operator's suit for life support.",
    "mechanic": "Hull magnetic clamps, tool tethers, unpressurized vacuum frame. | Size: Small (-1ds (2/3), 40 SP, 4 Internal Mounts, 0.5 Garaging Mounts) | DR: 8 | Propulsion: Cold Gas Thrusters | Crew: 1 | Craft CR: 15 (640 Cr)",
    "keywords": "zero-g maneuver sled, mecha, vehicle, utility vehicle, eva work frame, tl-3",
    "negative_keywords": "infantry-only, unmounted",
    "body": "A rigid open frame equipped with multi-axis cold-gas thrusters, floodlights, tool tethers, and hull-locking magnetic clamps. Orbital riggers strap into it in full vacuum EVA suits (Armor Catalog) to haul heavy hull plates and array segments during orbital construction, relying entirely on the operator's suit for life support.\n\n\n\n**Classification:** Utility Vehicle\n\n**Size & Rule-12 Hull:** Small (-1ds (2/3)) | **SP:** 40 (Pre-Calculated) | **DR:** 8 | **Internal Mounts:** 4 | **Hangar Footprint:** 0.5 Mounts\n\n**Propulsion:** Cold Gas Thrusters | **Crew:** 1 | **Role:** EVA Orbital Work\n\n**Key Features:** Hull magnetic clamps, tool tethers, unpressurized vacuum frame.\n\n**Valuation:** Craft CR 15 / Auto-Buy WS 15 (640 Cr)",
    "recommended_tl": [
      "TL 3"
    ],
    "recommended_ml": [
      "ML 0"
    ],
    "craft_cr": 15,
    "design_cr": 15,
    "ssot_name": "Zero-G Maneuver Sled",
    "domain": "Industrial / Utility",
    "size_variants": [
      "Small"
    ],
    "scale_multiplier": 0.667,
    "mounts": 4,
    "internal_mounts": 4,
    "garaging_mounts": 0.5,
    "role": "EVA Orbital Work",
    "critical_details": {
      "score": "",
      "effect": [],
      "success_effect": [],
      "failure_effect": []
    },
    "canonical_path": "operator/economatrix/2.00.Mecha"
  }
];
export const getMechaById = (id) => DEFAULT_MECHA.find(m => m.id === id);
