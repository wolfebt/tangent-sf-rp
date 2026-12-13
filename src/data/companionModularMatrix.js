/**
 * @file companionModularMatrix.js
 * @description Canonical Tangent Modular Companion Matrix (LAW-59 / RIP-101 Unified Species-Engine)
 * Strictly grounded in: docs/game_rules/architect/99. MODULAR COMPANION MATRIX.md (Q-266),
 * 99.Companion.FormPackages.md (Q-267) & 99.Companion.FunctionAndExamples.md (Q-268)
 * Formula: Base Creature Build CP (16-24 CP Q-267 or Bestiary Q-265) + Union Surplus CP = Companion Capacity (40 CP x Stage + Bond Sub-Feature Capacity)
 * Staged Size Gate: Stage 1-2 up to Large; Stage 3 Huge; Stage 4 Gargantuan; Stage 5+ +1 tier/Stage
 */

export const CHASSIS_TYPES = {
  biological: {
    id: 'biological',
    label: 'Biological (Beast / Xeno / Plant / Ooze)',
    icon: '🐾',
    integrityType: 'Vitality + Health',
    recovery: 'Natural Healing (Long Rest) or Medicine Skill',
    immunities: 'None (unless specified by Form)',
    fuel: 'Food / Water / Sunlight'
  },
  synthetic: {
    id: 'synthetic',
    label: 'Synthetic (Drone / Bot / Replicant)',
    icon: '🤖',
    integrityType: 'Structure Points (Vitality + Health combined). No Vitality (immune to non-lethal damage)',
    recovery: 'Requires Repair (Engineering Skill) or Replacement Parts (1 hr per 10 SP)',
    immunities: 'Mental, Poison, Disease, Fatigue, Pain, Non-Lethal Damage',
    fuel: 'Energy Cells / Power Core'
  },
  metaphysical: {
    id: 'metaphysical',
    label: 'Metaphysical (Spirit / Elemental / Construct)',
    icon: '✨',
    integrityType: 'Essence (Functions as Health)',
    recovery: 'Requires Attune check or Essence donation from master',
    immunities: 'Physical Grappling (if Incorporeal), Poison, Disease',
    fuel: "Master's Essence or Ambient Magic"
  }
};

export const COMPANION_SUB_FEATURES = [
  {
    id: 'familiar',
    name: 'Familiar',
    prereq: 'Bonded, Companion, Awakened',
    cost: 3,
    capacityBonus: 20,
    benefit: 'Empathic Link (+20 CP added to Companion Capacity). You intuitively know the exact compass direction and distance to your familiar on the same plane.'
  },
  {
    id: 'mind_link',
    name: 'Mind Link',
    prereq: 'Familiar or Bonded',
    cost: 3,
    capacityBonus: 10,
    benefit: 'Telepathic Link (+10 CP added to Companion Capacity). You may freely share all 19 Knowledge skills and known Knowledge (Language) tongues instantaneously.'
  },
  {
    id: 'shared_senses',
    name: 'Shared Senses',
    prereq: 'Familiar or Bonded',
    cost: 3,
    capacityBonus: 10,
    benefit: 'Sensory Share (+10 CP added to Companion Capacity). Single-Action concentration (LAW-48): perceive through companion senses while your own body is Blinded and Deafened.'
  },
  {
    id: 'loyal_protector',
    name: 'Loyal Protector',
    prereq: 'Companion Feature',
    cost: 2,
    capacityBonus: 0,
    benefit: 'Interception (LAW-48 Reactive Interception). Adjacent companion (5 ft / 1.5 m) steps into an incoming attack targeting the Operator and applies its own LAW-53 6-Layer mitigation.'
  }
];

export const FORM_PACKAGES = [
  {
    id: 'predator',
    name: 'The Predator (Beast)',
    category: 'biological',
    archetypeDesc: 'Frontier Timber-Wolf, Great Cat, Ground Raptor',
    cpCost: 16,
    bpCost: 16,
    size: 'Medium',
    speed: 40,
    armorDr: 0,
    baseHealth: 30,
    baseVitality: 30,
    baseStructure: 0,
    attributes: { strength: 0, agility: 1, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Beast Chassis (LAW-59)', cp: 1, bp: 1 },
      { name: 'Natural Weapons (Bite / Claws 1d6)', cp: 2, bp: 2 },
      { name: 'Scent (30 ft / 10 m pinpoint)', cp: 2, bp: 2 },
      { name: 'Runner / Speed (+10 ft / +3 m -> 40 ft)', cp: 2, bp: 2 },
      { name: 'Low-Light Vision', cp: 2, bp: 2 },
      { name: 'Trip / Pounce (Free Trip or LAW-45 Charge routine)', cp: 2, bp: 2 }
    ],
    skills: [],
    attacks: [
      { name: 'Jaws & Pounce (1d6 Piercing/Slashing)', damage: '1d6+STR', range: 'Melee (5 ft / 1.5 m)', notes: 'Free Trip or LAW-45 Charge routine; Instinct cue: Knowledge (Survival) 1' }
    ],
    protocols: ['Scent Tracking', 'Perimeter Overwatch', 'Flank & Pounce']
  },
  {
    id: 'heavy_beast',
    name: 'The Heavy Beast (Beast)',
    category: 'biological',
    archetypeDesc: 'Ursine Ridge-Bear, Tusker Boar, Cavalry Herd-Beast',
    cpCost: 16,
    bpCost: 16,
    size: 'Medium',
    speed: 30,
    armorDr: 2,
    baseHealth: 30,
    baseVitality: 30,
    baseStructure: 0,
    attributes: { strength: 1, agility: 0, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Beast Chassis (LAW-59)', cp: 1, bp: 1 },
      { name: 'Natural Weapons (Gore / Slam 1d8)', cp: 2, bp: 2 },
      { name: 'Tough Hide (Natural Biological Armor DR 2)', cp: 2, bp: 2 },
      { name: 'Endurance (Advantage vs fatigue/thirst)', cp: 2, bp: 2 },
      { name: 'Scent (30 ft / 10 m)', cp: 2, bp: 2 },
      { name: 'Quadruped / Heavy Stability (+4 Trip/Shove)', cp: 2, bp: 2 }
    ],
    skills: [],
    attacks: [
      { name: 'Heavy Gore / Crushing Slam (1d8)', damage: '1d8+STR', range: 'Melee (5 ft / 1.5 m)', notes: '+2 CP upgrades to Large (60/60 Vit/Hea, 10 ft reach) for Cavalry Mount' }
    ],
    protocols: ['Bulwark Defense', 'Charge Interception', 'Scent Sweep']
  },
  {
    id: 'avian',
    name: 'The Avian (Beast / Xeno)',
    category: 'biological',
    archetypeDesc: 'Hunting Falcon, Pterosaur, Draconic Glider',
    cpCost: 16,
    bpCost: 16,
    size: 'Small',
    speed: 60,
    armorDr: 0,
    baseHealth: 20,
    baseVitality: 20,
    baseStructure: 0,
    attributes: { strength: -2, agility: 3, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Beast Chassis (LAW-59)', cp: 1, bp: 1 },
      { name: 'Small Size (-2 STR/+2 AGI Scale, +2 Atk/Def, +4 Stealth)', cp: 2, bp: 2 },
      { name: 'Winged Flight (60 ft / 20 m)', cp: 4, bp: 4 },
      { name: 'Acute Sense — Vision (+4 Alertness)', cp: 2, bp: 2 },
      { name: 'Natural Weapons (Diving Talons 1d4 Slashing)', cp: 2, bp: 2 }
    ],
    skills: [],
    attacks: [
      { name: 'Diving Talons (1d4 Slashing)', damage: '1d4+AGI/STR', range: 'Melee (3 ft / 1 m)', notes: 'Small Size (+2 Defense, +4 Stealth); Fly 60 ft / 20 m' }
    ],
    protocols: ['Aerial Spotting', 'Harass From Above', 'LoS Reconnaissance']
  },
  {
    id: 'swarm',
    name: 'The Swarm (Vermin / Micro-Synth)',
    category: 'biological',
    archetypeDesc: 'Bilge-Rat Pack, PR 0-2 Nano-Cloud, Scarab Colony',
    cpCost: 16,
    bpCost: 16,
    size: 'Medium',
    speed: 30,
    armorDr: 0,
    baseHealth: 0,
    baseVitality: 0,
    baseStructure: 60,
    attributes: { strength: 0, agility: 0, stamina: 1, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Beast (1 CP) or Light Construct PR 0-2 (6 CP, total 21 CP)', cp: 1, bp: 1 },
      { name: 'Amorphous Envelope (1 in / 2.5 cm gaps)', cp: 2, bp: 2 },
      { name: 'Swarm Traits (50% single-target slashing/piercing/ballistic)', cp: 4, bp: 4 },
      { name: 'Distraction (Disadvantage in 5 ft space)', cp: 2, bp: 2 },
      { name: 'Wall-Crawler (30 ft / 10 m Climb)', cp: 2, bp: 2 },
      { name: 'All-Around Vision (Immune to Flanking)', cp: 2, bp: 2 }
    ],
    disadvantages: [
      { name: 'Area Vulnerability (1.5x-2x AoE Damage)', cp: -2, bp: -2 }
    ],
    skills: [],
    attacks: [
      { name: 'Swarm Engulfment (Distraction)', damage: '2d10+Effect', range: 'In-Square (0 ft Reach)', notes: 'Unified 60 SP Swarm; PR 0-2 Synth variant = 21 CP Base (19 CP Stage 1 Surplus)' }
    ],
    protocols: ['Area Infiltration', 'Ablative Swarm Screen', 'Vermin Infiltration']
  },
  {
    id: 'crawler',
    name: 'The Crawler (Insectoid / Arachnid)',
    category: 'biological',
    archetypeDesc: 'Hunting Spider, Armored Sand-Scorpion, Chitin Carapace-Beetle',
    cpCost: 16,
    bpCost: 16,
    size: 'Medium',
    speed: 30,
    armorDr: 2,
    baseHealth: 30,
    baseVitality: 30,
    baseStructure: 0,
    attributes: { strength: 0, agility: 1, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Beast Chassis (LAW-59)', cp: 1, bp: 1 },
      { name: 'Wall-Crawler (30 ft / 10 m Climb)', cp: 2, bp: 2 },
      { name: 'Natural Armor — Chitin (Biological DR 2)', cp: 2, bp: 2 },
      { name: 'Tremorsense (30 ft / 10 m)', cp: 2, bp: 2 },
      { name: 'Extra Limbs (+4 Stability & Grapple)', cp: 2, bp: 2 },
      { name: 'Webbing (30 ft Restrain) or Venom (Passive Fortitude CR 12 + 2xSTA)', cp: 2, bp: 2 }
    ],
    skills: [],
    attacks: [
      { name: 'Mandible Strike / Neuro-Sting', damage: '1d6+AGI', range: 'Melee (5 ft / 1.5 m)', notes: 'Webbing snare (30 ft) or Venom; Chitin DR 2' }
    ],
    protocols: ['Wall Ambush', 'Web Snare', 'Tremor Surveillance']
  },
  {
    id: 'aquatic',
    name: 'The Aquatic (Beast / Xeno)',
    category: 'biological',
    archetypeDesc: 'Bio-Shark, Sonar Leviathan-Pup, Deep Squid',
    cpCost: 16,
    bpCost: 16,
    size: 'Medium',
    speed: 50,
    armorDr: 0,
    baseHealth: 30,
    baseVitality: 30,
    baseStructure: 0,
    attributes: { strength: 1, agility: 0, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Beast Chassis (LAW-59)', cp: 1, bp: 1 },
      { name: 'Aquatic (Swim Speed / Water Breathing)', cp: 2, bp: 2 },
      { name: 'Sonar Blindsense', cp: 2, bp: 2 },
      { name: 'Natural Weapons (Bite / Tentacles 1d6)', cp: 2, bp: 2 },
      { name: 'Fast Swimmer (50 ft / 17 m)', cp: 2, bp: 2 },
      { name: 'Grappler (Tentacle Latch-On)', cp: 2, bp: 2 }
    ],
    skills: [],
    attacks: [
      { name: 'Aquatic Jaws / Tentacles (1d6)', damage: '1d6+STR', range: 'Melee (5 ft / 1.5 m)', notes: 'Sonar Blindsense; +2 CP for Amphibious' }
    ],
    protocols: ['Submerged Escort', 'Sonar Sonification', 'Aquatic Grapple']
  },
  {
    id: 'ooze',
    name: 'The Ooze (Aberration / Bio-Experiment)',
    category: 'biological',
    archetypeDesc: 'Living Slime, Gelatinous Biopolymer, Vent-Shifter',
    cpCost: 17,
    bpCost: 17,
    size: 'Medium',
    speed: 20,
    armorDr: 0,
    baseHealth: 0,
    baseVitality: 0,
    baseStructure: 60,
    attributes: { strength: 0, agility: 0, stamina: 1, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Ooze Chassis (Amorphous / No-Crit, 60 SP)', cp: 6, bp: 6 },
      { name: 'Corrosive Touch (+1d4 Corrosive)', cp: 4, bp: 4 },
      { name: 'Adhesive (Wall-Climb / Grapple)', cp: 2, bp: 2 },
      { name: 'Blindsight', cp: 2, bp: 2 }
    ],
    disadvantages: [
      { name: 'Slow Movement (-10 ft / -3 m)', cp: -2, bp: -2 }
    ],
    skills: [],
    attacks: [
      { name: 'Corrosive Pseudopod (+1d4 Acid)', damage: '1d6+1d4 Corrosive', range: 'Melee (5 ft / 1.5 m)', notes: 'Immune to Crits; Blindsight' }
    ],
    protocols: ['Vent Creep', 'Armor Dissolution', 'Bio-Barrier Shielding']
  },
  {
    id: 'plant',
    name: 'The Plant (Verdant Bio)',
    category: 'biological',
    archetypeDesc: 'Walking Thorn-Vine, Spore Mound, Treant Sapling',
    cpCost: 20,
    bpCost: 20,
    size: 'Medium',
    speed: 30,
    armorDr: 2,
    baseHealth: 30,
    baseVitality: 30,
    baseStructure: 0,
    attributes: { strength: 0, agility: 0, stamina: 1, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Verdant Chassis (Verdant Immunities)', cp: 9, bp: 9 },
      { name: 'Foliage Camouflage', cp: 2, bp: 2 },
      { name: 'Natural Armor (Bark Biological DR 2)', cp: 2, bp: 2 },
      { name: 'Extended Vine Reach (10 ft / 3 m)', cp: 2, bp: 2 }
    ],
    skills: [],
    attacks: [
      { name: 'Thorned Vine Whip (10 ft / 3 m Reach)', damage: '1d6+STR', range: 'Reach 10 ft / 3 m', notes: 'Verdant Immunities; Bark DR 2' }
    ],
    protocols: ['Spore Haze', 'Root Anchor', 'Camouflaged Ambush']
  },
  {
    id: 'elemental',
    name: 'The Elemental (Metaphysical Construct)',
    category: 'metaphysical',
    archetypeDesc: 'Basalt Ward, Plasma-Mote, Resonant Crystal Shard',
    cpCost: 24,
    bpCost: 24,
    size: 'Medium',
    speed: 30,
    armorDr: 4,
    baseHealth: 0,
    baseVitality: 0,
    baseStructure: 60,
    attributes: { strength: 1, agility: 0, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Elemental Chassis (Elemental Immunities, 60 SP)', cp: 13, bp: 13 },
      { name: 'Outer Shell DR 2', cp: 2, bp: 2 },
      { name: 'Energy Strike (Elemental on hit)', cp: 2, bp: 2 },
      { name: 'Substrate Hardness (+2 Innate DR)', cp: 4, bp: 4 }
    ],
    disadvantages: [
      { name: 'Heavy & Loud (Stealth Disadvantage)', cp: -2, bp: -2 }
    ],
    skills: [],
    attacks: [
      { name: 'Resonant Elemental Strike', damage: '1d8+STR (Elemental)', range: 'Melee (5 ft / 1.5 m)', notes: 'Base 60 SP + DR 4 Combined Shell/Substrate Hardness' }
    ],
    protocols: ['Elemental Bulwark', 'Kinetic Hardening', 'Heat / Shock Aura']
  },
  {
    id: 'rotor_drone',
    name: 'The Rotor-Drone (Synthetic PR 0-2)',
    category: 'synthetic',
    archetypeDesc: 'Tactical Quad-Rotor, Anti-Grav Micro-Sentinel',
    cpCost: 17,
    bpCost: 17,
    size: 'Tiny',
    speed: 40,
    armorDr: 0,
    baseHealth: 0,
    baseVitality: 0,
    baseStructure: 24,
    attributes: { strength: -4, agility: 5, stamina: 0, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Light Construct / Drone Chassis (PR 0-2, 0 innate Structural DR)', cp: 6, bp: 6 },
      { name: 'Tiny Size (-4 STR/+4 AGI Scale, +4 Atk/Def, +8 Stealth, 5 Nodes garaging)', cp: 4, bp: 4 },
      { name: 'Hover Flight (40 ft / 13 m)', cp: 2, bp: 2 },
      { name: 'Encrypted Sensory Recorder', cp: 2, bp: 2 }
    ],
    disadvantages: [
      { name: 'Fragile Micro-Frame (-20% SP -> 24 SP)', cp: -2, bp: -2 }
    ],
    skills: [],
    attacks: [
      { name: 'Micro Telemetry / Utility Mount', damage: 'Owner-Granted Hardware', range: 'Hover 40 ft / 13 m', notes: 'Tiny x0.50 scale -> 30 SP * 0.8 = 24 SP; 100-Node limit' }
    ],
    protocols: ['Telemetry Relay', 'Aerial Overwatch', 'Target Painting']
  },
  {
    id: 'servo_walker',
    name: 'The Servo-Walker (Synthetic PR 0-2)',
    category: 'synthetic',
    archetypeDesc: 'Quadruped Reconnaissance Frame, Articulated Utility Spider-Bot',
    cpCost: 17,
    bpCost: 17,
    size: 'Small',
    speed: 30,
    armorDr: 0,
    baseHealth: 0,
    baseVitality: 0,
    baseStructure: 40,
    attributes: { strength: -2, agility: 2, stamina: 1, intellect: 0, wisdom: 0, charisma: 0 },
    features: [
      { name: 'Light Construct / Drone Chassis (PR 0-2, 0 innate Structural DR)', cp: 6, bp: 6 },
      { name: 'Small Size (-2 STR/+2 AGI Scale, 0.5 Mount garaging, x0.66 SP = 40 SP)', cp: 2, bp: 2 },
      { name: 'All-Terrain Climber (30 ft / 10 m)', cp: 2, bp: 2 },
      { name: 'Integrated Cargo Bay', cp: 2, bp: 2 }
    ],
    skills: [],
    attacks: [
      { name: 'Pneumatic Ram / Mounted Hardware', damage: '1d4+STR / Hardware', range: 'Melee (3 ft / 1 m)', notes: 'Small x0.66 = 40 SP; 0 innate DR until fitted via Operator EUFT' }
    ],
    protocols: ['Field Supply Carrier', 'Perimeter Scan', 'Hostile Pin-Down']
  },
  {
    id: 'wisp',
    name: 'The Wisp (Planar Spirit)',
    category: 'metaphysical',
    archetypeDesc: 'Ghostly Familiar, Void Wisp, Spirit Guide',
    cpCost: 21,
    bpCost: 21,
    size: 'Small',
    speed: 30,
    armorDr: 0,
    baseHealth: 30,
    baseVitality: 30,
    baseStructure: 0,
    attributes: { strength: -2, agility: 2, stamina: 0, intellect: 0, wisdom: 1, charisma: 0 },
    features: [
      { name: 'Planar Chassis (Spirit Stability = WIS + 5)', cp: 4, bp: 4 },
      { name: 'Small / Tiny Size (+2 CP Small; +4 CP Tiny)', cp: 2, bp: 2 },
      { name: 'Weightless Hover (30 ft / 10 m)', cp: 2, bp: 2 },
      { name: 'Incorporeal', cp: 6, bp: 6 },
      { name: 'Telepathy', cp: 2, bp: 2 },
      { name: 'Invisibility', cp: 2, bp: 2 }
    ],
    disadvantages: [
      { name: 'Zero Telekinetic Mass (Cannot manipulate physical objects)', cp: -2, bp: -2 }
    ],
    skills: [],
    attacks: [
      { name: 'Spectral Chill / Mind Touch', damage: 'Metaphysical / Bypass DR', range: 'Melee / 30 ft hover', notes: 'Planar Spirit; WIS + 5 Stability' }
    ],
    protocols: ['Ethereal Scouting', 'Invisible Guiding', 'Spectral Distraction']
  }
];

export const FUNCTION_PACKAGES = [
  {
    id: 'striker',
    name: 'The Striker (Union Aspect Reference Kit — 25 CP)',
    desc: 'Close distance, harry priority targets, and neutralize threats on the Operator LAW-45 track (trim 1-9 CP when pairing with a 16-24 CP Stage-1 Base Form).',
    cpCost: 25,
    bpCost: 25,
    attributesBonus: { strength: 2, agility: 0, stamina: 1, intellect: 0, wisdom: 0, charisma: 0 },
    attributeCp: 15,
    skills: [
      { name: 'Unarmed', rank: 5, cp: 5, bp: 5 },
      { name: 'Athletics (Chase / Climb)', rank: 3, cp: 3, bp: 3 },
      { name: 'Intimidate', rank: 2, cp: 2, bp: 2 }
    ],
    features: [],
    primaryDirective: 'Engage priority hostiles on sight; lock down evasion vectors (cue: Knowledge [Survival] 1).'
  },
  {
    id: 'guardian',
    name: 'The Guardian (Union Aspect Reference Kit — 25 CP)',
    desc: 'Anchor frontlines, grapple intruders, and intercept incoming attacks aimed at the Operator (trim 1-9 CP to match Stage-1 Union Surplus CP).',
    cpCost: 25,
    bpCost: 25,
    attributesBonus: { strength: 1, agility: 0, stamina: 2, intellect: 0, wisdom: 0, charisma: 0 },
    attributeCp: 15,
    skills: [
      { name: 'Unarmed (Grapple / Restrain)', rank: 3, cp: 3, bp: 3 },
      { name: 'Alertness (Spot Danger)', rank: 3, cp: 3, bp: 3 }
    ],
    features: [
      { name: 'Loyal Protector (LAW-48 Reactive Interception)', cp: 2, bp: 2 },
      { name: 'Armor Proficiency (Fitted barding / LAW-03 stacking)', cp: 2, bp: 2 }
    ],
    primaryDirective: 'Shield Operator from direct strikes; apply fitted barding + LAW-03 Cross-Domain DR (cue: Intimidate 1).'
  },
  {
    id: 'scout',
    name: 'The Scout (Union Aspect Reference Kit — 25 CP)',
    desc: 'Observe, track, and infiltrate hostile perimeters undetected (trim 1-9 CP to match Stage-1 Union Surplus CP).',
    cpCost: 25,
    bpCost: 25,
    attributesBonus: { strength: 0, agility: 2, stamina: 0, intellect: 0, wisdom: 1, charisma: 0 },
    attributeCp: 15,
    skills: [
      { name: 'Stealth', rank: 5, cp: 5, bp: 5 },
      { name: 'Alertness', rank: 3, cp: 3, bp: 3 },
      { name: 'Knowledge (Survival — Tracking)', rank: 2, cp: 2, bp: 2 }
    ],
    features: [],
    primaryDirective: 'Maintain forward reconnaissance and sensor relay (cue: Knowledge [Investigation] 1).'
  },
  {
    id: 'interface',
    name: 'The Interface (Union Aspect Reference Kit — 25 CP)',
    desc: 'Slice security networks, maintain hardware, and conduct forensic sweeps (trim 1-9 CP to match Stage-1 Union Surplus CP).',
    cpCost: 25,
    bpCost: 25,
    attributesBonus: { strength: 0, agility: 1, stamina: 0, intellect: 2, wisdom: 0, charisma: 0 },
    attributeCp: 15,
    skills: [
      { name: 'Knowledge (Computers)', rank: 4, cp: 4, bp: 4 },
      { name: 'Vocation (Engineer / Mechanic)', rank: 4, cp: 4, bp: 4 },
      { name: 'Knowledge (Investigation)', rank: 2, cp: 2, bp: 2 }
    ],
    features: [],
    primaryDirective: 'Slice terminals and repair field frames (unlocks full LAW-12 SP repair at Vocation [Engineer] Rank 6+).'
  },
  {
    id: 'mount',
    name: 'The Mount (Union Aspect Reference Kit — 25 CP)',
    desc: 'Carry a rider and heavy kit across hazardous terrain (requires Large +2 CP for Medium rider; trim 1-9 CP to match Union Surplus CP).',
    cpCost: 25,
    bpCost: 25,
    attributesBonus: { strength: 2, agility: 0, stamina: 1, intellect: 0, wisdom: 0, charisma: 0 },
    attributeCp: 15,
    skills: [
      { name: 'Athletics (Run / Jump)', rank: 4, cp: 4, bp: 4 },
      { name: 'Acrobatics (Balance)', rank: 2, cp: 2, bp: 2 }
    ],
    features: [
      { name: 'Sure-Footed (Ignore difficult terrain)', cp: 2, bp: 2 },
      { name: 'Endurance (Advantage on forced march/fatigue saves)', cp: 2, bp: 2 }
    ],
    primaryDirective: 'Carry rider cleanly through hazardous terrain (cue: Knowledge [Survival] 1).'
  }
];

export const COMMAND_ECONOMY_MODES = [
  {
    id: 'direct',
    label: 'Direct Command',
    actionCost: 'Move Action',
    desc: 'Operator issues verbal/gestural orders ("Attack", "Guard", "Fetch"). Unit acts immediately.'
  },
  {
    id: 'linked',
    label: 'Linked Command (Data-Tether / Mind Link)',
    actionCost: 'Free Action',
    desc: 'Commands are transmitted instantaneously via telepathic bond or neural data-tether.'
  },
  {
    id: 'autonomous',
    label: 'Autonomous Protocol',
    actionCost: 'No Action',
    desc: 'Unit executes default instinct/protocol (Defend Master, Overwatch, Return to Base).'
  }
];
