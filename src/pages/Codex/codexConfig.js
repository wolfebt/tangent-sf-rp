import { 
  Building2, 
  Shield, 
  Cpu, 
  HeartHandshake, 
  Package, 
  Sparkles, 
  Bot, 
  Zap, 
  Users, 
  Globe, 
  Dna, 
  Crosshair,
  TrendingUp,
  Boxes,
  Database,
  Maximize2,
  Award,
  Flag,
  AlertOctagon,
  Compass,
  Briefcase,
  BookOpen,
  HelpCircle
} from 'lucide-react';

/**
 * Standard default computed outputs configuration for formula-driven matrices.
 */
export const DEFAULT_COMPUTED_OUTPUTS = [
  {
    id: 'credit_value',
    label: 'Market Value',
    icon: 'Coins',
    engine: 'econ',
    fn: 'calculateCreditValue',
    inputField: 'craft_dc',
    format: 'credits',
    color: '#f59e0b'
  },
  {
    id: 'material_cost',
    label: 'Material Cost (50%)',
    icon: 'Hammer',
    engine: 'econ',
    fn: 'calculateMaterialCost',
    inputField: '_credit_value',
    format: 'credits',
    color: '#10b981'
  },
  {
    id: 'ws_threshold',
    label: 'Wealth Score Required',
    icon: 'TrendingUp',
    engine: 'econ',
    fn: 'getWSFromDC',
    inputField: 'craft_dc',
    format: 'status_badge',
    color: '#38bdf8'
  },
  {
    id: 'complexity_tier',
    label: 'Complexity Tier',
    icon: 'Layers',
    engine: 'econ',
    fn: 'getComplexityTier',
    inputField: 'craft_dc',
    format: 'badge',
    color: '#a855f7'
  },
  {
    id: 'crafting_time',
    label: 'Crafting Duration',
    icon: 'Clock',
    engine: 'econ',
    fn: 'calculateAllCraftingTiers',
    inputField: '_credit_value',
    format: 'time_table'
  }
];

/**
 * Standard compute-on-save helper generating persistent _computed metadata.
 */
export const createStandardComputeOnSave = (uduTier = 'Socket', uduCount = 1) => (formState, engines) => {
  const dc = Number(formState.craft_dc ?? formState.design_dc ?? formState.dc ?? 0) || 0;
  const creditValue = engines.econ.calculateCreditValue(dc);
  const status = engines.econ.getFinancialStatus(dc);

  return {
    credit_value: creditValue,
    material_cost: engines.econ.calculateMaterialCost(creditValue),
    ws_threshold: dc,
    financial_status: status?.name || 'Standard',
    complexity_tier: engines.econ.getComplexityTier(dc),
    crafting_days: engines.econ.calculateAllCraftingTiers(creditValue),
    udu_displacement: { tier: uduTier, count: uduCount },
    computed_at: new Date().toISOString()
  };
};

/**
 * 14 Core Guided Development Matrix Definitions for the CODEX Suite.
 * Designed to serve as a robust, extensible foundation for in-game content creation
 * with real-time reactive formulas and Omnicortex database synchronization.
 */
export const CODEX_MATRICES = [
  {
    id: 'architecture',
    name: 'ARCHITECTURE',
    label: 'Architecture Matrix',
    icon: Building2,
    color: '#f59e0b', // Amber
    theme: 'amber',
    targetCollection: 'architecture',
    ingestionKey: 'architecture',
    altCollection: 'society_architecture',
    description: 'Design planetary facilities, orbital stations, mobile crawlers, tactical fortifications, and sprawling arcologies.',
    category: 'Property & Infrastructure',
    badge: 'Structural Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: false,
    customComponent: 'ArchitectureBlueprintConfigurator',
    defaultValues: {
      name: '',
      style: 'Coalition / Scrappy Industrial',
      faction_skin: 'Coalition',
      footprint: 'Large',
      height_class: 'Single',
      stories: 1,
      frame_type: 'Standard',
      tl: 3,
      ml: 0,
      environment: 'Standard',
      is_mobile: false,
      propulsion_type: 'ground_crawler',
      udu_compression: null,
      is_rare: false,
      mastercraft_bonus: 0,
      bulwark_bonus: 0,
      specialized_modules: [],
      armor_plating: [],
      energy_shields: [],
      structural_weapons: [],
      sensors_and_aux: [],
      generators: [],
      workforce_workers: 10,
      workforce_skill: 15,
      tool_tier: 'industrial',
      base_dc: 18,
      craft_dc: 18,
      durability: 200,
      cost: 1500,
      power_grid: '',
      security_level: 'High Security (Tier 3)',
      primary_purpose: '',
      description: '',
      mechanic: '',
      note: '',
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Structure / Blueprint Name', type: 'text', required: true, placeholder: 'E.g., Aegis Spire Orbital Station' },
      { name: 'faction_skin', label: 'Cultural Skin / Faction Paradigm', type: 'select', options: ['Syndicate', 'Impyrium', 'Dracon', 'Ascendancy', 'Coalition', 'Alterian', 'Auluran', 'Mekan', 'Entari'] },
      { name: 'frame_type', label: 'Frame & Configuration', type: 'select', options: ['Standard', 'Industrial', 'Elevated', 'Tower', 'Subterranean', 'Biomimetic', 'Dynamic', 'Palatial'] },
      { name: 'footprint', label: 'Scale & Footprint', type: 'select', options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal'] },
      { name: 'height_class', label: 'Verticality & Stories', type: 'select', options: ['Single', 'Duplex', 'MultiStory', 'MidRise', 'HighRise', 'Skyscraper'] },
      { name: 'tl', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'ml', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'craft_dc', label: 'Architecture / Engineering DC', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'], helpText: 'Determines structural credit construction value via TSC' },
      { name: 'cost', label: 'Credit Construction Cost (Override)', type: 'number' },
      { name: 'durability', label: 'Structural Durability / HP', type: 'number' },
      { name: 'power_grid', label: 'Power & Life Support Matrix', type: 'text', placeholder: 'E.g., Micro-Fusion Reactor / Void Siphon Core' },
      { name: 'security_level', label: 'Security & Access Protocols', type: 'select', options: ['Open / Civilian Access', 'Restricted Standard', 'High Security (Tier 3)', 'Black-Site Military Matrix', 'Quantum Encrypted Quarantine'] },
      { name: 'primary_purpose', label: 'Primary Purpose / Function', type: 'text', placeholder: 'E.g., Weapons R&D, Mining Refinery, Defense Citadel' },
      { name: 'description', label: 'Design & Visual Overview', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Tactical Mechanics & Environmental Rules', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'multiselect', source: 'technology' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'multiselect', source: 'meta_level' },
      { name: 'keywords', label: 'Positive Resonance Keywords (+AI Weight)', type: 'text', placeholder: 'orbital station, bunker, arcology, subterranean, shield dome' },
      { name: 'negative_keywords', label: 'Railguard & Incompatible Keywords (-AI Exclusion)', type: 'text', placeholder: 'fragile, makeshift, portable, personal mobility, open-air' }
    ],
    budgets: [
      { id: 'module_budget', label: 'Module Capacity', type: 'udu', tier: 'Module', maxField: 'durability', color: '#f59e0b' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.complex?.computeArchitectureStats) {
        return engines.complex.computeArchitectureStats(formData);
      }
      return createStandardComputeOnSave('Module', 1)(formData, engines);
    },
    archetypes: [
      {
        name: 'Outworld Frontier Outpost (Mudskipper)',
        prompt: 'Ubiquitous on colonization worlds. Cheap, durable, air-droppable. Medium (10x10ft) Single Story at TL3 Plasteel (DR 20, 100 SP, CR 15, ~640 Cr) with Bunk, Comms Array, and Air-Lock.',
        preset: {
          name: 'Frontier Outpost (The "Mudskipper")',
          footprint: 'Medium',
          height_class: 'Single',
          stories: 1,
          frame_type: 'Industrial',
          tl: 3,
          faction_skin: 'Coalition',
          craft_dc: 15,
          specialized_modules: [],
          sensors_and_aux: ['comm_array_av'],
          description: 'Ubiquitous on colonization worlds. Cheap, durable, air-droppable. It is designed as a secure toe-hold on hostile planets.',
          mechanic: 'Air-dropped module. Restores basic fatigue and provides emergency comms coverage.'
        }
      },
      {
        name: 'The "Sand-Skimmer" (Mobile Base)',
        prompt: 'A slow but steady ground crawler favored by Outworlds scavengers and nomads. Medium (10x10ft) Single Story TL3 with Ground Crawler propulsion treads (CR 20, ~2,560 Cr).',
        preset: {
          name: 'The "Sand-Skimmer" Mobile Base',
          footprint: 'Medium',
          height_class: 'Single',
          stories: 1,
          frame_type: 'Industrial',
          tl: 3,
          is_mobile: true,
          propulsion_type: 'ground_crawler',
          faction_skin: 'Coalition',
          craft_dc: 20,
          specialized_modules: ['cargo_bay'],
          description: 'A slow but steady ground crawler favored by Outworlds scavengers and nomads. Moves at 20 ft/rnd to follow resource veins.',
          mechanic: 'Mobile Structure (20% Chassis Tax). Glacial Handling tracks.'
        }
      },
      {
        name: 'Syndicate Executive Penthouse',
        prompt: 'A floating luxury pod atop a massive arcology. Huge (40x40ft) Single Story TL4 Nanocarbon (DR 30, 750 SP, CR 30, ~41,000 Cr) with Luxury Suite, Secure Vault, and Holo-Lounge.',
        preset: {
          name: 'Syndicate Executive Penthouse',
          footprint: 'Huge',
          height_class: 'Single',
          stories: 1,
          frame_type: 'Palatial',
          tl: 4,
          faction_skin: 'Syndicate',
          craft_dc: 30,
          specialized_modules: ['luxury_suite', 'secure_vault', 'holodeck'],
          description: 'A floating pod atop a massive arcology. Featuring bulletproof glass, seamless white composites, and a nanocarbon frame.',
          mechanic: 'Palatial Frame (+8 CR). Luxury Suite grants +1 Morale; Secure Vault has DR 30 walls and CR 30 hack resistance.'
        }
      },
      {
        name: 'Impyrium Forward Command Bunker',
        prompt: 'A prefabricated war-room dropped from orbit. Gargantuan (80x80ft) Single Story TL3 Duranium (DR 25, 1,600 SP, CR 32, ~70,000 Cr) with Command Center, Barracks, Micro-Fusion generator, Deflector Shields, and Vulcan Point-Defense.',
        preset: {
          name: 'Impyrium Forward Command Bunker',
          footprint: 'Gargantuan',
          height_class: 'Single',
          stories: 1,
          frame_type: 'Standard',
          tl: 3,
          faction_skin: 'Impyrium',
          craft_dc: 32,
          specialized_modules: ['command_center', 'barracks'],
          energy_shields: ['deflector_screen'],
          structural_weapons: ['vulcan_minigun'],
          generators: ['micro_fusion'],
          description: 'A prefabricated war-room designed to be dropped from orbit directly into warzones. Bristling with auto-turrets and deflector screens.',
          mechanic: 'Impyrium Fortress Integrity (+5 DR vs kinetic). Overlapping fields of auto-fire kinetic weaponry repel infantry assaults.'
        }
      },
      {
        name: 'Arcology Habitat (Mega-Structure)',
        prompt: 'A massive, self-sustaining city-state structure. Titanic (2,000x2,000ft) Skyscraper (100 Stories) TL4 Nanocarbon (15 Million SP, 1,000,000 Modules, CR 80+, ~42 Billion Cr).',
        preset: {
          name: 'Ascendancy Solar Arcology Habitat',
          footprint: 'Titanic',
          height_class: 'Skyscraper',
          stories: 100,
          frame_type: 'Tower',
          tl: 4,
          faction_skin: 'Ascendancy',
          craft_dc: 80,
          specialized_modules: ['full_facility_campus', 'life_support', 'purification_plant', 'hangar_large', 'server_farm'],
          generators: ['antimatter_core'],
          description: 'A massive, self-sustaining city-state structure piercing the clouds. Holds hundreds of thousands of citizens with internal ecosystems and high-efficiency ion power grids.',
          mechanic: 'Strategic Megastructure. 15,000,000 Structure Points. Antimatter Core and atmospheric purifiers sustain continuous district operation.'
        }
      }
    ]
  },
  {
    id: 'armor',
    name: 'ARMOR',
    label: 'Armor Matrix',
    icon: Shield,
    color: '#f59e0b', // Amber
    theme: 'amber',
    targetCollection: 'armoring',
    ingestionKey: 'armoring',
    description: 'Engineer tactical combat suits, powered exoskeletons, energy deflector shielding, and hazard environmental gear.',
    category: 'Combat & Defense',
    badge: 'Defense Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: false,
    customComponent: 'ArmorCoverageSelector',
    defaultValues: {
      name: '',
      size: 'Mediumweight',
      category: 'Mediumweight',
      coverage: 'Standard',
      body_locations: ['Torso', 'Head', 'LeftArm', 'RightArm', 'LeftLeg', 'RightLeg'],
      modules: [],
      downgrades: [],
      carried_shield: 'None',
      tl: 3,
      tech_level: 3,
      ml: 0,
      meta_level: 0,
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: '',
      base_dc: 15,
      craft_dc: 15,
      durability: 20,
      dr_rating: 10,
      cost: 640,
      weight: 12,
      quality: 'Standard',
      component_slots: 4,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Armor / Suit Designation', type: 'text', required: true, placeholder: 'E.g., Apex Heavy Carapace Exosuit' },
      { name: 'quality', label: 'Crafting Quality', type: 'select', options: ['Bad', 'Poor', 'Standard', 'Good', 'Exceptional', 'Mastercrafted'] },
      { name: 'tl', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'ml', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'array', placeholder: 'Select or add recommended TLs (from cortex)' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'array', placeholder: 'Select or add recommended MLs (from cortex)' },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. ballistic, powered exoskeleton, sealed, heavy plate, stealth mesh' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. stealth, high-mobility, unarmored, primitive, unpowered' },
      { name: 'craft_dc', label: 'Crafting / Armor DC', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'], helpText: 'Determines base armor valuation via Tangent Standard Curve' },
      { name: 'durability', label: 'Base Durability / Structure Points (SP)', type: 'number' },
      { name: 'dr_rating', label: 'Base Damage Resistance (DR)', type: 'number' },
      { name: 'weight', label: 'Total Weight (kg)', type: 'number' },
      { name: 'cost', label: 'Credit Cost (Override)', type: 'number' },
      { name: 'description', label: 'Overview & Aesthetic', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Damage Reduction & Rules', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    budgets: [
      { id: 'socket_budget', label: 'Armor Socket Budget', type: 'udu', tier: 'Socket', maxField: 'component_slots', color: '#f59e0b' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.items?.computeArmorStats) {
        return engines.items.computeArmorStats(formData);
      }
      return createStandardComputeOnSave('Socket', 4)(formData, engines);
    },
    archetypes: [
      { name: 'Nano-Weave Infiltration Suit', prompt: 'Lightweight stealth bodysuit with active cloaking mesh and kinetic shock dampening.' },
      { name: 'Heavy Juggernaut Powered Frame', prompt: 'Heavy powered assault exoskeleton with magnetic clamp boots, auto-injectors, and heavy plate.' },
      { name: 'Psionic Aegis Shroud', prompt: 'Meta-attuned ceremonial weave capable of deflecting telepathic assaults and warping projectile paths.' }
    ]
  },
  {
    id: 'augmentations',
    name: 'AUGMENTATIONS',
    label: 'Augmentations Matrix',
    icon: Cpu,
    color: '#f59e0b', // Amber
    theme: 'amber',
    targetCollection: 'augmentations',
    ingestionKey: 'augmentations',
    description: 'Fabricate cybernetic implants, neural coprocessors, bioware enhancements, subdermal armor, and nanite systems.',
    category: 'Transhuman Enhancements',
    badge: 'Cyberware Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: false,
    customComponent: 'AugmentationNodeConfigurator',
    defaultValues: {
      name: '',
      category: 'body_mod',
      location: 'Torso',
      tech_level: 3,
      meta_level: 0,
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: '',
      craft_dc: 20,
      nodes_consumed: 10,
      installed_mods_count: 1,
      is_fbc: false,
      fbc_package: 'Civilian',
      is_pseudo: false,
      bp_cost: 2,
      durability: 20,
      cost: 2560,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Augmentation Name', type: 'text', required: true, placeholder: 'E.g., Reflex Velocity Coprocessor' },
      { name: 'category', label: 'Augmentation Category', type: 'select', options: ['fashionware', 'synth_limb', 'hand_foot', 'limb_upgrade', 'exotic_limb', 'body_mod', 'sensory', 'brain', 'tl4_bioware', 'tl5_nanotech', 'fbc', 'pseudo', 'meta_aug'] },
      { name: 'location', label: 'Body Slot Location', type: 'select', options: ['Head', 'Torso', 'LeftArm', 'RightArm', 'LeftLeg', 'RightLeg', 'Systemic'] },
      { name: 'tech_level', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'meta_level', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'array', placeholder: 'E.g., TL 3, TL 4' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'array', placeholder: 'E.g., ML 0, ML 1' },
      { name: 'keywords', label: 'Guidance Keywords (+Weight)', type: 'textarea', placeholder: 'E.g., reflex, neural coprocessor, overclock, cybernetic' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards (-Weight)', type: 'textarea', placeholder: 'E.g., biological purist, primitive, low tech' },
      { name: 'craft_dc', label: 'Surgical / Design DC', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'] },
      { name: 'nodes_consumed', label: 'Node Displacement (UDU Nodes)', type: 'number', min: 0, max: 200 },
      { name: 'bp_cost', label: 'Character Point (CP) Bio-Tolerance', type: 'number' },
      { name: 'durability', label: 'Structure Points (SP)', type: 'number' },
      { name: 'cost', label: 'Credit Cost (Override)', type: 'number' },
      { name: 'description', label: 'Physiological Overview', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'In-Game Combat & Stat Mechanics', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    budgets: [
      { id: 'node_budget', label: 'Anatomical Node Budget', type: 'udu', tier: 'Node', maxField: 'nodes_consumed', color: '#f59e0b' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.complex?.computeAugmentationStats) {
        return engines.complex.computeAugmentationStats(formData);
      }
      return createStandardComputeOnSave('Node', 10)(formData, engines);
    },
    archetypes: [
      { name: 'Sub-Vocal Combat Link', prompt: 'Neural implant allowing instant encrypted telepathic coordination with squad members.' },
      { name: 'Thermal Camouflage Dermal Layer', prompt: 'Subdermal nanite layer that adjusts body surface temperature to match ambient surroundings.' },
      { name: 'Overclocked Adrenal Gland', prompt: 'Bioware stimulant pump granting extra actions in combat with high post-adrenaline fatigue.' }
    ]
  },
  {
    id: 'equipment',
    name: 'EQUIPMENT',
    label: 'Equipment Matrix',
    icon: Package,
    color: '#f59e0b', // Amber
    theme: 'amber',
    targetCollection: 'gear',
    ingestionKey: 'gear',
    description: 'Assemble field tools, medical tech, comms gear, scanners, electronic warfare decks, and exploration kits.',
    category: 'Gear & Utilities',
    badge: 'Equipment Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: false,
    customComponent: 'EquipmentCategoryConfigurator',
    defaultValues: {
      name: '',
      category: 'Electronics',
      size: 'Small',
      base_dc: 15,
      craft_dc: 15,
      workspace_scale: 'None',
      computer_pr: null,
      software_level: 0,
      epr_rating: 0,
      supply_die: 'None',
      faction_skin: '',
      tl: 3,
      tech_level: 3,
      ml: 0,
      meta_level: 0,
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: '',
      cost: 640,
      weight: 1.5,
      component_slots: 4,
      availability: 'Common',
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Equipment / Item Name', type: 'text', required: true, placeholder: 'E.g., Omnidirectional Spectral Scanner' },
      { name: 'category', label: 'Gear Category', type: 'select', options: ['Electronics', 'Medical & Pharma', 'Surveillance & Recon', 'Survival & Environmental', 'Tactical Utility', 'Data & Infiltration', 'Maintenance & Tools'] },
      { name: 'tl', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'ml', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'array', placeholder: 'Select or add recommended TLs (from cortex)' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'array', placeholder: 'Select or add recommended MLs (from cortex)' },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. reconnaissance, field medical, stealth, infiltration' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. primitive, heavy armor, magical focus' },
      { name: 'craft_dc', label: 'Crafting CR', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'], helpText: 'Determines item market value via TSC formula' },
      { name: 'weight', label: 'Weight (kg)', type: 'number' },
      { name: 'cost', label: 'Credit Cost (Override)', type: 'number' },
      { name: 'availability', label: 'Market Availability', type: 'select', options: ['Everywhere', 'Common', 'Uncommon', 'Rare', 'Restricted / Military', 'Black Market Only'] },
      { name: 'description', label: 'Item Overview & Components', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Rules, Battery Life & Roll Modifiers', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    budgets: [
      { id: 'socket_budget', label: 'Socket Budget', type: 'udu', tier: 'Socket', maxField: 'component_slots', color: '#f59e0b' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.items?.computeEquipmentStats) {
        return engines.items.computeEquipmentStats(formData);
      }
      return createStandardComputeOnSave('Socket', 1)(formData, engines);
    },
    archetypes: [
      { name: 'Med-Injector Hypo-Gun', prompt: 'Rapid pressurized trauma injector loaded with coagulant stimulants and cellular repair gel.' },
      { name: 'Quantum Cyberdeck Rig', prompt: 'Hardened handheld cybernetic deck with multi-frequency uplink jack and ICE-breaking firmware.' },
      { name: 'Grav-Grapple Tether', prompt: 'Wrist-mounted magnetic grapple cable capable of lifting 300kg with built-in repulsor descent.' }
    ]
  },
  {
    id: 'other',
    name: 'OTHER PROPERTY',
    label: 'Other Property Matrix',
    icon: HelpCircle,
    color: '#94a3b8', // Slate / Steel
    theme: 'slate',
    targetCollection: 'other',
    altCollection: 'personal_property',
    ingestionKey: 'other',
    description: 'Catalog miscellaneous personal property, trade goods, raw commodities, consumables, field tools, and general items.',
    category: 'Personal Property',
    badge: 'Property Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: false,
    customComponent: 'OtherPropertyConfigurator',
    defaultValues: {
      name: '',
      category: 'Commodities',
      weight: 1.0,
      tl: 2,
      tech_level: 2,
      ml: 0,
      meta_level: 0,
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: '',
      base_dc: 10,
      craft_dc: 10,
      cost: 50,
      costs: {
        bp: 0,
        credits: 50,
        nodes: 0,
        sockets: 0,
        strain: 0,
        focus: 0,
        ap: 0
      },
      availability: 'Common',
      prerequisite: [],
      modifiers: [],
      skill_modifiers: [],
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Item / Property Name', type: 'text', required: true, placeholder: 'E.g., Emergency Atmospheric Scrubbing Canister' },
      { name: 'category', label: 'Property Classification', type: 'select', options: ['Commodities', 'Trade Goods', 'Consumables', 'Field Sundries', 'Raw Materials', 'Valuables & Relics', 'Miscellaneous'] },
      { name: 'tl', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'ml', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'array', placeholder: 'Select or add recommended TLs (from cortex)' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'array', placeholder: 'Select or add recommended MLs (from cortex)' },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. survival, consumable, raw mineral, trade good, battery' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. weaponized, heavy vehicle, cybernetic, fragile' },
      { name: 'craft_dc', label: 'Crafting / Valuation DC', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'], helpText: 'Determines item market value via TSC formula' },
      { name: 'weight', label: 'Weight (kg)', type: 'number' },
      { name: 'cost', label: 'Credit Cost (Override)', type: 'number' },
      { name: 'availability', label: 'Market Availability', type: 'select', options: ['Everywhere', 'Common', 'Uncommon', 'Rare', 'Restricted / Military', 'Black Market Only'] },
      { name: 'description', label: 'Item Overview & Appearance', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Rules, Effects & Consumption Mechanics', type: 'textarea' },
      { name: 'note', label: 'Quartermaster & Cargo Notes', type: 'textarea' }
    ],
    budgets: [
      { id: 'socket_budget', label: 'Socket Budget', type: 'udu', tier: 'Socket', maxField: 'component_slots', color: '#94a3b8' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.items?.computeEquipmentStats) {
        return engines.items.computeEquipmentStats(formData);
      }
      return createStandardComputeOnSave('Socket', 1)(formData, engines);
    },
    archetypes: [
      { name: 'Emergency Atmospheric Scrubbing Canister', prompt: 'Pressurized chemical canister that neutralizes toxic air and restores breathable oxygen in sealed compartments.' },
      { name: 'Refined Hyper-Density Fuel Pellet', prompt: 'Hexagonal canister containing stabilized plasma reactants for compact reactor recharge.' },
      { name: 'Aetheric Divining Crystal Fragment', prompt: 'Faceted amethyst shard attuned to leyline resonance that vibrates when psionic fields fluctuate.' }
    ]
  },
  {
    id: 'invocation',
    name: 'INVOCATION',
    label: 'Invocation Matrix',
    icon: Sparkles,
    color: '#a855f7', // Purple
    theme: 'purple',
    targetCollection: 'invocations',
    ingestionKey: 'invocations',
    description: 'Weave psionic powers, meta-abilities, invocations, dimensional anomalies, telekinesis, and consciousness rites.',
    category: 'Meta-Abilities & Psionics',
    badge: 'Psi Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: true,
    customComponent: 'InvocationParameterConfigurator',
    defaultValues: {
      name: '',
      isSpecialAbility: false,
      foundationAttribute: 'attr-intellect',
      discipline: 'Energy',
      focus: 'Kinesis',
      baseDifficulty: 'Standard',
      baseDifficultyVal: 15,
      time: 'StandardAction',
      range: 'Medium',
      area: 'SingleTarget',
      duration: 'Instant',
      otherModifiers: [],
      scalingType: 'energyDamage',
      tech_level: 0,
      meta_level: 2,
      manifestation_dc: 15,
      focus_cost: 2,
      recommended_species: [],
      recommended_factions: [],
      recommended_origins: [],
      recommended_occupations: [],
      keywords: '',
      negative_keywords: '',
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Invocation / Power Name', type: 'text', required: true, placeholder: 'E.g., Quantum Warp Lance' },
      { name: 'isSpecialAbility', label: 'Stand-Alone Special Ability', type: 'boolean', helpText: 'When enabled, shifts foundation from Awakened Disciplines to an Attribute foundation + ranks' },
      { name: 'foundationAttribute', label: 'Foundational Attribute', type: 'select', options: ['attr-intellect', 'attr-wisdom', 'attr-charisma', 'attr-agility', 'attr-strength', 'attr-stamina'], helpText: 'Core attribute that serves as the foundation for the Special Ability' },
      { name: 'discipline', label: 'Canonical Discipline (6 Disciplines)', type: 'select', options: ['Dimension', 'Energy', 'Entropy', 'Illusion', 'Matter', 'Mental'] },
      { name: 'focus', label: 'Discipline Focus (12 Canonical Foci)', type: 'select', options: ['Apportation', 'Spatial', 'Kinesis', 'Thermal', 'Decay', 'Probability', 'Phantasm', 'Glamour', 'Transmutation', 'Biokinesis', 'Telepathy', 'Cognition'] },
      { name: 'meta_level', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'tech_level', label: 'Tech Level Requirement (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'manifestation_dc', label: 'Manifestation DC / Check', type: 'number', min: 0, max: 80, helpText: 'Psionic difficulty target for manifestation check' },
      { name: 'focus_cost', label: 'Focus Expenditure (FP)', type: 'number', min: 1, max: 20 },
      { name: 'recommended_species', label: 'Recommended Species', type: 'array', placeholder: 'Select or add species (from cortex)' },
      { name: 'recommended_factions', label: 'Recommended Factions', type: 'array', placeholder: 'Select or add factions (from cortex)' },
      { name: 'recommended_origins', label: 'Recommended Origins', type: 'array', placeholder: 'Select or add origins (from cortex)' },
      { name: 'recommended_occupations', label: 'Recommended Occupations', type: 'array', placeholder: 'Select or add occupations (from cortex)' },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. psionic, warp, dimensional, entropy' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. kinetic, brute, tech' },
      { name: 'description', label: 'Sensory & Manifestation Description', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Damage, Duration, Strain & Save Rules', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData, engines) => {
      if (engines?.entities?.computeInvocationStats) {
        return engines.entities.computeInvocationStats(formData);
      }
      return {
        manifestation_dc: Number(formData.manifestation_dc || formData.craft_dc || 15),
        focus_cost: Number(formData.focus_cost || 2),
        computed_at: new Date().toISOString()
      };
    },
    archetypes: [
      { name: 'Kinetic Shockwave Blast', prompt: 'A radial telekinetic pulse that knocks back enemies and shatters light barriers.' },
      { name: 'Neural Synaptic Jammer', prompt: 'Telepathic strike that overwhelms the target brain with sensory noise causing disorientation.' },
      { name: 'Sub-Atomic Pyre Siphon', prompt: 'Ignites localized atmospheric gases into blue plasma fire using raw thermal mental excitation.' }
    ]
  },
  {
    id: 'mecha',
    name: 'MECHA',
    label: 'Mecha Matrix',
    icon: Bot,
    color: '#f59e0b', // Amber
    theme: 'amber',
    targetCollection: 'mecha',
    ingestionKey: 'mecha',
    description: 'Construct combat walkers, mobile battle armors, titan frames, dropships, hover-tanks, and assault chassis.',
    category: 'Vehicles & Heavy Frames',
    badge: 'Heavy Mech Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: false,
    customComponent: 'MechaChassisConfigurator',
    defaultValues: {
      name: '',
      domain: 'Military Ground',
      size: 'Medium',
      frame: 'Humanoid',
      propulsion: 'biped_myomer',
      armor_plating: [],
      installed_modules: [],
      components: [],
      vft_mode: 'None',
      pilot_agility: 0,
      tl: 3,
      ml: 0,
      base_dc: 22,
      craft_dc: 30,
      durability: 50,
      cost: 40960,
      speed: '30 ft/rnd',
      component_slots: 5,
      description: '',
      mechanic: '',
      note: '',
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Mecha / Chassis Designation', type: 'text', required: true, placeholder: 'E.g., Vanguard Mk-VI Stryker Frame' },
      { name: 'domain', label: 'Operational Domain', type: 'select', options: ['Personal Mobility', 'Civilian', 'Utility & Industrial', 'Military Ground', 'Aircraft & Atmospheric', 'Spacecraft & Interstellar', 'Watercraft & Submersible', 'Power Armor & Walkers'] },
      { name: 'size', label: 'Chassis Size Category', type: 'select', options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal'] },
      { name: 'frame', label: 'Body Frame Configuration', type: 'select', options: ['Creature', 'Humanoid', 'Industrial', 'Personal', 'Platform', 'Racing', 'Walker', 'Winged'] },
      { name: 'tl', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'ml', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'craft_dc', label: 'Engineering / Fabrication DC', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'] },
      { name: 'cost', label: 'Credit Cost (Override)', type: 'number' },
      { name: 'durability', label: 'Hull Integrity / Structure Points (SP)', type: 'number' },
      { name: 'speed', label: 'Max Tactical Speed', type: 'text', placeholder: 'E.g., 40 ft/rnd (90 km/h)' },
      { name: 'component_slots', label: 'Hardpoint Mount Slots', type: 'number' },
      { name: 'description', label: 'Chassis Profile & Engineering Specs', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Armor Ratings, Maneuverability & Systems', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'multiselect', source: 'technology' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'multiselect', source: 'meta_level' },
      { name: 'keywords', label: 'Positive Resonance Keywords (+AI Weight)', type: 'text', placeholder: 'heavy walker, frontline armor, bipedal, siege, jump jets' },
      { name: 'negative_keywords', label: 'Railguard & Incompatible Keywords (-AI Exclusion)', type: 'text', placeholder: 'stealth, civilian, aquatic, ultra-light, recon' }
    ],
    budgets: [
      { id: 'mount_budget', label: 'Hardpoint Mount Budget', type: 'udu', tier: 'Mount', maxField: 'component_slots', color: '#f59e0b' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.complex?.computeMechaStats) {
        return engines.complex.computeMechaStats(formData);
      }
      return createStandardComputeOnSave('Mount', 5)(formData, engines);
    },
    archetypes: [
      { name: 'High-Mobility Bipedal Scout', prompt: 'Agile 5-meter walker with jump jets, sniper hardpoint, and electronic countermeasures.' },
      { name: 'Heavy Siege Titan', prompt: 'Massive 12-meter quad-legged armored artillery mech capable of anchoring into bedrock.' },
      { name: 'Atmospheric Drop Frame', prompt: 'Heavy armored exo-frame designed for orbital drop insertions with thruster deceleration.' }
    ]
  },
  {
    id: 'meta-tech',
    name: 'META-TECH',
    label: 'Meta-Tech Matrix',
    icon: Zap,
    color: '#a855f7', // Purple
    theme: 'purple',
    targetCollection: 'gear',
    ingestionKey: 'meta-tech',
    altCollection: 'compendium',
    description: 'Devise psi-amplifiers, void-drive resonators, anomalous artifacts, ether batteries, and quantum catalyst devices.',
    category: 'Experimental Meta-Science',
    badge: 'Artifact Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: false,
    customComponent: 'MetaTechImbuementConfigurator',
    defaultValues: {
      name: '',
      enhancement_type: 'Active',
      base_item_dc: 15,
      invocation_rank: 10,
      tech_level: 3,
      meta_level: 2,
      sockets_used: 1,
      scale_tier: 'Personal',
      passive_mods: [],
      daily_charges: null,
      craft_dc: 25,
      cost: 12000,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Meta-Tech Device / Artifact Name', type: 'text', required: true, placeholder: 'E.g., Chrono-Harmonic Resonance Engine' },
      { name: 'enhancement_type', label: 'Enhancement Architecture', type: 'select', options: ['Passive', 'Active', 'Consumable', 'Amplifier'] },
      { name: 'tech_level', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'meta_level', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'craft_dc', label: 'Attunement / Synthesis DC', type: 'number', min: 0, max: 80 },
      { name: 'description', label: 'Anomalous Phenomena & Appearance', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Activation Triggers, Backlash & Effects', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    budgets: [
      { id: 'socket_budget', label: 'Attachment Socket Budget', type: 'udu', tier: 'Socket', maxField: 'sockets_used', color: '#a855f7' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.entities?.computeMetaTechStats) {
        return engines.entities.computeMetaTechStats(formData);
      }
      return createStandardComputeOnSave('Socket', 1)(formData, engines);
    },
    archetypes: [
      { name: 'Psionic Focus Glaive', prompt: 'A melee staff housing a raw resonance crystal that channels the wielder psychic willpower into energy arcs.' },
      { name: 'Phase-Shift Cloaking Belt', prompt: 'A wearable device that blinks the user out of standard spacetime for fractions of a second.' },
      { name: 'Void-Siphon Containment Battery', prompt: 'A heavy cylindrical energy canister containing captured dark-matter radiation.' }
    ]
  },
  {
    id: 'archetypes',
    name: 'ARCHETYPES',
    label: 'Archetypes & Personas Matrix',
    icon: Compass,
    color: '#8b5cf6', // Violet
    theme: 'violet',
    targetCollection: 'archetypes',
    ingestionKey: 'archetypes',
    description: 'Thematic character chassis embodying core gameplay fantasies with pre-calculated 80 BP attribute, skill, and feature allocations.',
    category: 'Character Archetypes & Personas',
    badge: 'Archetype Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'ArchetypeConfigurator',
    defaultValues: {
      name: '',
      sphere: 'Sentinels (The Stabilizers)',
      core_concept: '',
      quote: '',
      primary_attribute: 'Intellect',
      secondary_attribute: 'Charisma',
      essential_skills: [],
      signature_traits: [],
      signature_features: [],
      traits: [],
      tactical_role: '',
      recommended_occupations: [],
      recommended_origins: [],
      recommended_factions: [],
      bp_chassis: 80,
      description: '',
      full_text: '',
      note: '',
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Archetype Designation / Name', type: 'text', required: true, placeholder: 'E.g., The Bureaucrat' },
      { 
        name: 'sphere', 
        label: 'Sphere / Thematic Focus', 
        type: 'select', 
        options: [
          'Sentinels (The Stabilizers)',
          'Operatives (The Artisans)',
          'Visionaries (The Idealists)',
          'Savants (The Rationals)'
        ],
        required: true 
      },
      { name: 'core_concept', label: 'Core Concept', type: 'text', placeholder: 'E.g., Logistics / Support / Social Tank' },
      { name: 'quote', label: 'Mantra / Quote', type: 'text', placeholder: 'E.g., "Amateurs talk strategy. Professionals talk logistics."' },
      { 
        name: 'primary_attribute', 
        label: 'Primary Attribute (+3 / 15 BP)', 
        type: 'select', 
        options: ['Intellect', 'Wisdom', 'Charisma', 'Strength', 'Agility', 'Stamina'] 
      },
      { 
        name: 'secondary_attribute', 
        label: 'Secondary Attribute (+2 / 10 BP)', 
        type: 'select', 
        options: ['Intellect', 'Wisdom', 'Charisma', 'Strength', 'Agility', 'Stamina'] 
      },
      { name: 'essential_skills', label: 'Essential Skills (Priority 4 Trained + 6 Novice)', type: 'array', placeholder: 'Key proficiencies prioritized by this archetype' },
      { name: 'signature_traits', label: 'Signature Traits (1 CP Each)', type: 'array', placeholder: 'Two 1-CP signature traits defining this archetype' },
      { name: 'traits', label: 'Archetype Signature Traits List', type: 'array', placeholder: 'Signature traits selectable for this archetype' },
      { name: 'tactical_role', label: 'Tactical Role & Field Operations', type: 'textarea', placeholder: 'E.g., Secure resources, bypass legal hurdles, manage team logistics.' },
      { name: 'recommended_occupations', label: 'Recommended Occupations', type: 'array', placeholder: 'Recommended career backgrounds' },
      { name: 'recommended_origins', label: 'Recommended Origins', type: 'array', placeholder: 'Recommended environmental origins' },
      { name: 'recommended_factions', label: 'Recommended Factions', type: 'array', placeholder: 'Recommended faction allegiances' },
      { name: 'cp_chassis', label: 'Chassis Allocation Budget (CP)', type: 'number', min: 0, max: 150, default: 80 },
      { name: 'description', label: 'Archetype Profile & Narrative Lore', type: 'textarea', aiEnabled: true },
      { name: 'full_text', label: 'Full Rules Text & Lore (1.02 Archetypes.md)', type: 'textarea', aiEnabled: true },
      { name: 'note', label: 'Architect Notes', type: 'textarea' },
      { name: 'keywords', label: 'Guidance Keywords & Positive Directives', type: 'text' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards', type: 'text' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      cp_chassis: Number(formData.cp_chassis || formData.bp_chassis || 80),
      bp_chassis: Number(formData.cp_chassis || formData.bp_chassis || 80),
      computed_at: new Date().toISOString()
    }),
    archetypes: [
      { name: 'The Bureaucrat', prompt: 'Logistics and support sentinel who cuts through legal red tape and finances the team.' },
      { name: 'The Warden', prompt: 'Nature defender wielding martial and primal magic to guard wild habitats.' },
      { name: 'The Munitions Magnate', prompt: 'Resourceful arms broker supplying the party with high-grade weaponry.' }
    ]
  },
  {
    id: 'modular-characters',
    name: 'MODULAR CHARACTERS',
    label: 'Modular Characters Matrix',
    icon: Users,
    color: '#3b82f6', // Blue
    theme: 'blue',
    targetCollection: 'modular_characters',
    ingestionKey: 'modular_characters',
    description: 'Assemble NPC archetypes, tactical adversary templates, security squads, mercenary bosses, and synth droids.',
    category: 'NPCs & Operator Templates',
    badge: 'NPC Modular Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'ModularStatBlockConfigurator',
    defaultValues: {
      name: '',
      threatTier: 3,
      threat_tier: 3,
      competencyRole: 'Tank',
      role: 'Tank',
      designation: 'Adversary',
      bossType: 'Standard',
      boss_type: 'Standard',
      sizeCategory: 'Medium',
      size: 'Medium',
      isSynthetic: false,
      tacticalBehaviors: [],
      tech_level: 3,
      meta_level: 1,
      threat_rating: 15,
      description: '',
      mechanic: '',
      note: '',
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Operator / Archetype Name', type: 'text', required: true, placeholder: 'E.g., Syndicate Ghost Infiltrator' },
      { name: 'threatTier', label: 'Threat Tier (0-20)', type: 'number', min: 0, max: 20 },
      { name: 'competencyRole', label: 'Competency Role', type: 'select', options: ['Tank', 'Bruiser', 'Striker', 'Assassin', 'Sniper', 'Gunslinger', 'Blaster', 'Controller', 'Buffer', 'Healer', 'Commander', 'Summoner'] },
      { name: 'designation', label: 'Designation', type: 'select', options: ['Adversary', 'Ally', 'Companion', 'Neutral'] },
      { name: 'bossType', label: 'Chassis Type / Multiplier', type: 'select', options: ['Minion', 'Standard', 'Boss', 'Mastermind'] },
      { name: 'tech_level', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'meta_level', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'threat_rating', label: 'Encounter Threat Rating', type: 'number', min: 0, max: 80, helpText: 'Baseline Challenge Rating for combat encounters' },
      { name: 'description', label: 'Appearance, Behavioral AI & Motives', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Combat Behaviors, Special Traits & Loot', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' },
      { name: 'keywords', label: 'Guidance Keywords & Positive Directives', type: 'text' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards', type: 'text' }
    ],
    computedOutputs: [],
    computeOnSave: (formData, engines) => {
      if (engines?.entities?.computeModularCharacterStats) {
        return engines.entities.computeModularCharacterStats(formData);
      }
      return {
        threat_tier: Number(formData.threatTier ?? formData.threat_tier ?? 3),
        boss_type: formData.bossType || 'Standard',
        computed_at: new Date().toISOString()
      };
    },
    archetypes: [
      { name: 'Cyber-Yakuza Enforcer', prompt: 'Heavy augmented street muscle with dermal plating, sub-dermal blades, and shotgun.' },
      { name: 'Corpo Black-Ops Assassin', prompt: 'Silent operative equipped with thermal cloak, silenced needle pistol, and monomolecular garrote.' },
      { name: 'Renegade Psi-Warmaster', prompt: 'Dangerous psychic commander who bends enemy minds while leading an automated drone squad.' }
    ]
  },
  {
    id: 'origins',
    name: 'ORIGINS',
    label: 'Origins & Habitats Matrix',
    icon: Globe,
    color: '#10b981', // Emerald
    theme: 'emerald',
    targetCollection: 'origins',
    ingestionKey: 'origins',
    description: 'Environmental homeworlds, planetary biomes, orbital stations, 20 SP society skills pool, typical archetypes, and homeworld traits.',
    category: 'Origins, Backgrounds & Habitats',
    badge: 'Origin Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'OriginConfigurator',
    defaultValues: {
      name: '',
      habitat: 'Agricultural',
      ws_modifier: 1,
      skill_points: 20,
      society_skills: [],
      archetypes: [],
      traits: [],
      recommended_species: [],
      recommended_factions: [],
      recommended_occupations: [],
      recommended_skills: [],
      recommended_features: [],
      keywords: '',
      negative_keywords: '',
      description: '',
      full_text: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Origin Homeworld / Habitat Name', type: 'text', required: true, placeholder: 'E.g., Agricultural' },
      { 
        name: 'habitat', 
        label: 'Habitat Classification / Canonical Origin', 
        type: 'select', 
        options: [
          'Agricultural',
          'Aquatic',
          'Colony',
          'Enlightened',
          'Hostile',
          'Industrial',
          'Leisure',
          'Militaristic',
          'Research',
          'Spacer',
          'Urban'
        ] 
      },
      { name: 'ws_modifier', label: 'Wealth Score Modifier (WS +0 to +3)', type: 'number', min: 0, max: 3, default: 1 },
      { name: 'society_skills', label: 'Society Skills (Fixed 20 SP Pool)', type: 'array', placeholder: 'Skills granted for the fixed 20-point pool' },
      { name: 'archetypes', label: 'Typical Archetypes / Vocations', type: 'array', placeholder: 'Typical background vocations (e.g. Farmer, Hunter, Pilot)' },
      { name: 'traits', label: 'Origin Traits List', type: 'array', placeholder: 'Traits selectable for this origin (2 free, +1 CP each for extra)' },
      { name: 'recommended_species', label: 'Recommended Species', type: 'array', placeholder: 'Select or add species (from cortex)' },
      { name: 'recommended_factions', label: 'Recommended Factions', type: 'array', placeholder: 'Select or add factions (from cortex)' },
      { name: 'recommended_occupations', label: 'Recommended Occupations', type: 'array', placeholder: 'Select or add occupations (from cortex)' },
      { name: 'recommended_skills', label: 'Recommended Society Skills', type: 'array', placeholder: 'Select or add skills (from cortex)' },
      { name: 'recommended_features', label: 'Recommended Features (-1 CP Discount)', type: 'array', placeholder: 'Select or add features (from cortex)' },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. subterranean, mining, low-gravity' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. aquatic, zero-g, stealth' },
      { name: 'description', label: 'Environmental Overview & Technical Profile', type: 'textarea', aiEnabled: true },
      { name: 'full_text', label: 'Full Rules Text & Lore (1.05 Origins.md)', type: 'textarea', aiEnabled: true },
      { name: 'note', label: 'Architect & Worldbuilding Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: () => ({
      skill_points: 20,
      computed_at: new Date().toISOString()
    }),
    archetypes: [
      { name: 'Agricultural Agri-World', prompt: 'Farming arcologies and preservation biospheres dedicated to food production and rural communities.' },
      { name: 'Aquatic Oceanic World', prompt: 'Vast seas, floating flotilla cities, submerged domes, and marine research outposts.' },
      { name: 'Deep Space Nomadic Clan', prompt: 'Generation ships, asteroid stations, and void-faring starship crews living off-world.' }
    ]
  },
  {
    id: 'occupations',
    name: 'OCCUPATIONS',
    label: 'Occupations & Careers Matrix',
    icon: Briefcase,
    color: '#f59e0b', // Amber
    theme: 'amber',
    targetCollection: 'occupations',
    ingestionKey: 'occupations',
    description: 'Formal vocational training, professional histories, 20 SP skill packages, recommended features, and occupational traits.',
    category: 'Occupations, Careers & Professions',
    badge: 'Occupation Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'OccupationConfigurator',
    defaultValues: {
      name: '',
      field: 'General / Other',
      base_ws: 3,
      skill_points: 20,
      professional_skills: [],
      recommended_species: [],
      recommended_factions: [],
      recommended_origins: [],
      recommended_skills: [],
      recommended_features: [],
      keywords: '',
      negative_keywords: '',
      traits: [],
      archetypes: [],
      description: '',
      full_text: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Occupation / Profession Name', type: 'text', required: true, placeholder: 'E.g., Adept, Agent, Soldier' },
      { 
        name: 'field', 
        label: 'Career Category / Field', 
        type: 'select', 
        options: [
          'Arcane & Psionic',
          'Military & Security',
          'Corporate & Commerce',
          'Underworld & Covert',
          'Technical & Crafting',
          'Academic & Science',
          'Frontier & Exploration',
          'Civilian & Labor',
          'General / Other'
        ] 
      },
      { name: 'base_ws', label: 'Base Wealth Score (WS 1-6)', type: 'number', min: 1, max: 6, default: 3 },
      { name: 'professional_skills', label: 'Professional Skills (Fixed 20 SP Pool)', type: 'array', placeholder: 'Skills granted for the fixed 20-point pool' },
      { name: 'recommended_species', label: 'Recommended Species', type: 'array', placeholder: 'Select or add species (from cortex)' },
      { name: 'recommended_factions', label: 'Recommended Factions', type: 'array', placeholder: 'Select or add factions (from cortex)' },
      { name: 'recommended_origins', label: 'Recommended Origins', type: 'array', placeholder: 'Select or add origins (from cortex)' },
      { name: 'recommended_skills', label: 'Recommended Professional Skills', type: 'array', placeholder: 'Select or add skills (from cortex)' },
      { name: 'recommended_features', label: 'Recommended Features (-1 CP Discount)', type: 'array', placeholder: 'Select or add features (from cortex)' },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. covert, tactical, cybernetic' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. brute force, heavy armor, primitive' },
      { name: 'traits', label: 'Occupational Traits List', type: 'array', placeholder: 'Traits selectable for this occupation (2 free, +1 CP each for extra)' },
      { name: 'archetypes', label: 'Associated Archetypes / Vocations', type: 'array', placeholder: 'Typical archetype pairings (e.g. Combatant, Psionic, Mystic)' },
      { name: 'description', label: 'Professional Overview & Career Dossier', type: 'textarea', aiEnabled: true },
      { name: 'full_text', label: 'Full Rules Text & Lore (1.06 Occupations.md)', type: 'textarea', aiEnabled: true },
      { name: 'note', label: 'Architect & Worldbuilding Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: () => ({
      skill_points: 20,
      computed_at: new Date().toISOString()
    }),
    archetypes: [
      { name: 'Adept', prompt: 'Mental and arcane specialist with enhanced abilities, heightened senses, and discipline mastery.' },
      { name: 'Agent', prompt: 'Covert intelligence operative specializing in infiltration, alertness, and deception.' },
      { name: 'Soldier', prompt: 'Trained combat specialist proficient with military armaments and tactical discipline.' }
    ]
  },
  {
    id: 'skills',
    name: 'SKILLS',
    label: 'Skills & Proficiencies Matrix',
    icon: BookOpen,
    color: '#3b82f6', // Blue
    theme: 'blue',
    targetCollection: 'skills',
    ingestionKey: 'skills',
    description: 'Master canonical skills, specializations, operational proficiencies, recommended tech and meta levels, and AI guidance.',
    category: 'Character Traits & Talents',
    badge: 'Skill Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'SkillConfigurator',
    defaultValues: {
      name: '',
      type: 'mental',
      subtype: 'core',
      governing_attribute: 'Intellect',
      prerequisite: '',
      specialties: [],
      is_specialization: false,
      base_skill: '',
      recommended_tl: [],
      recommended_ml: [],
      tech_level: 0,
      tl: 0,
      meta_level: 0,
      ml: 0,
      keywords: '',
      negative_keywords: '',
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Skill Name', type: 'text', required: true, placeholder: 'E.g., Astrogation' },
      { name: 'type', label: 'Skill Domain / Category', type: 'select', options: ['mental', 'physical', 'social', 'combat', 'meta'], required: true },
      { name: 'subtype', label: 'Discipline / Subtype', type: 'select', options: ['core', 'discipline', 'knowledge', 'vocation', 'manipulation', 'expression', 'archaic', 'modern', 'advanced'] },
      { name: 'governing_attribute', label: 'Governing Attribute', type: 'select', options: ['Strength', 'Might', 'Agility', 'Reflex', 'Stamina', 'Fortitude', 'Intellect', 'Wisdom', 'Charisma', 'Etiquette'] },
      { name: 'prerequisite', label: 'Prerequisite', type: 'text', placeholder: 'E.g., Awakened (Any) or None' },
      { name: 'specialties', label: 'Skill Specialties (1 CP / Rank)', type: 'array', placeholder: 'Add canonical skill specialties...' },
      { name: 'is_specialization', label: 'Is Specialization', type: 'boolean' },
      { name: 'base_skill', label: 'Base / Parent Skill', type: 'text', placeholder: 'Parent skill name if specialization' },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'array', placeholder: 'Select or add recommended TLs (from cortex)' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'array', placeholder: 'Select or add recommended MLs (from cortex)' },
      { name: 'tech_level', label: 'Baseline Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'meta_level', label: 'Baseline Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. navigation, spatial, computation, piloting' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. primitive, melee, brute force' },
      { name: 'description', label: 'Domain of Competence & Overview', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'DCs, Governing Attributes & Modifiers', type: 'textarea' },
      { name: 'note', label: 'Specialties, Synergies & Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      tech_level: Number(formData.tech_level ?? formData.tl ?? 0) || 0,
      meta_level: Number(formData.meta_level ?? formData.ml ?? 0) || 0,
      computed_at: new Date().toISOString()
    }),
    archetypes: [
      { name: 'Astrogation', prompt: 'Calculation of hyperspace trajectories, gravity well avoidance, and orbital mechanics.' },
      { name: 'Cybernetics Operation', prompt: 'Interfacing, diagnostics, and operational overclocking of cybernetic neural links and prosthetics.' },
      { name: 'Exotic Weaponry', prompt: 'Handling and combat discharge of non-standard, alien, or prototype armaments.' }
    ]
  },
  {
    id: 'features',
    name: 'FEATURES',
    label: 'Character Features Matrix',
    icon: Award,
    color: '#38bdf8', // Sky Blue
    theme: 'sky',
    targetCollection: 'features',
    ingestionKey: 'features',
    description: 'Design character features, special combat abilities, discipline techniques, karma perks, and special talents.',
    category: 'Character Features & Talents',
    badge: 'Features Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'FeatureConfigurator',
    defaultValues: {
      name: '',
      type: 'ability',
      cp: 3,
      tech_level: 0,
      tl: 0,
      meta_level: 0,
      ml: 0,
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: '',
      prerequisite: [],
      modifiers: [],
      costs: {},
      acquisition_type: 'Basic',
      multi: false,
      staged: false,
      modifier_options: {
        enabled: false,
        mode: 'single', // 'single' | 'pair'
        value: 2,
        options: []
      },
      selected_option_id: '',
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Feature Name', type: 'text', required: true, placeholder: 'E.g., Void Acclimation' },
      { name: 'type', label: 'Feature Category / Classification', type: 'select', options: ['ability', 'combat', 'discipline', 'general', 'karma', 'skill', 'special'] },
      { name: 'acquisition_type', label: 'Acquisition / Scaling Model', type: 'select', options: ['Basic', 'Multiple', 'Staged', 'Multi/Staged'], helpText: 'Basic (single purchase), Multiple (effect to different asset per purchase), Staged (increases effect per purchase), or Multi/Staged (both)' },
      { name: 'cp', label: 'Character Point (CP) Cost', type: 'number', min: -50, max: 100, helpText: 'Character point investment or flaw point rebate' },
      { name: 'tech_level', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'meta_level', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'relation', multiple: true, source: 'technology', placeholder: 'Select or add recommended Tech Levels...' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'relation', multiple: true, source: 'meta_level', placeholder: 'Select or add recommended Meta Levels...' },
      { name: 'keywords', label: 'AI Directives & Search Keywords (+Weight)', type: 'text', placeholder: 'e.g. reflex, combat, defensive, speed' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards (-Weight)', type: 'text', placeholder: 'e.g. primitive, magic, heavy armor, brute force' },
      { name: 'multi', label: 'Multi-Rank / Repeatable', type: 'boolean' },
      { name: 'staged', label: 'Staged Scaling Feature', type: 'boolean' },
      { name: 'description', label: 'Description & Lore', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Rules & Mechanical Effects', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => {
      const acq = formData.acquisition_type || (
        formData.multi && formData.staged ? 'Multi/Staged' :
        formData.staged ? 'Staged' :
        formData.multi ? 'Multiple' : 'Basic'
      );
      const isMulti = acq === 'Multiple' || acq === 'Multi/Staged';
      const isStaged = acq === 'Staged' || acq === 'Multi/Staged';
      const rawOptions = formData.modifier_options;
      const normalizedModifierOptions = rawOptions && typeof rawOptions === 'object' ? {
        enabled: Boolean(rawOptions.enabled),
        mode: rawOptions.mode === 'pair' ? 'pair' : 'single',
        value: Number(rawOptions.value !== undefined ? rawOptions.value : 2),
        options: Array.isArray(rawOptions.options) ? rawOptions.options : []
      } : {
        enabled: false,
        mode: 'single',
        value: 2,
        options: []
      };

      return {
        cp: Number(formData.cp ?? 3),
        acquisition_type: acq,
        multi: isMulti,
        staged: isStaged,
        is_multiple: isMulti,
        is_ranked: isStaged,
        modifier_options: normalizedModifierOptions,
        selected_option_id: formData.selected_option_id || '',
        computed_at: new Date().toISOString()
      };
    },
    archetypes: [
      { name: 'Combat Reflexes', prompt: 'Lightning-fast instincts allowing instant reaction to ambushes and bonus defensive positioning.' },
      { name: 'Void-Born Metabolism', prompt: 'Physiological adaptation granting resistance to decompression, radiation, and low-gravity disorientation.' },
      { name: 'Cybernetic Neural Affinity', prompt: 'Inherent high tolerance for neural augmentations, reducing cyber-strain and increasing overclock capacity.' }
    ]
  },
  {
    id: 'planetary-design',
    name: 'PLANETARY DESIGN',
    label: 'Planetary Design Matrix',
    icon: Globe,
    color: '#10b981', // Green / Emerald
    theme: 'emerald',
    targetCollection: 'planetary_design',
    ingestionKey: 'planetary_design',
    description: 'Map star systems, planetary biomes, orbital stations, atmospheric conditions, hazardous zones, and alien ecologies.',
    category: 'Cosmology & Worldbuilding',
    badge: 'Planetary Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'PlanetaryDesignConfigurator',
    defaultValues: {
      name: '',
      starClass: 'G',
      orbitalZone: 'BioZone',
      size: 6,
      atmosphere: 4,
      hydrography: 6,
      population: 7,
      starport: 'C',
      government: 4,
      lawLevel: 4,
      techLevel: 3,
      tl: 3,
      metaLevel: 1,
      ml: 1,
      dominant_faction: '',
      planet_type: 'Terrestrial Bio-World',
      survey_dc: 20,
      domainRatings: {},
      settlements: '',
      hazards: '',
      description: '',
      mechanic: '',
      note: '',
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Planet / Celestial Body Name', type: 'text', required: true, placeholder: 'E.g., Valerius-9 Arcology Prime' },
      { name: 'planet_type', label: 'Celestial Classification', type: 'select', options: ['Terrestrial Bio-World', 'Ecumenopolis (City Planet)', 'Barren Wasteland', 'Volcanic Forge World', 'Ocean World / Aquatic Depths', 'Ice Giant Sub-Surface', 'Asteroid Mining Cluster', 'Orbital Habitat Mega-Ring'] },
      { name: 'dominant_faction', label: 'Controlling Faction / Authority', type: 'text', placeholder: 'E.g., Sol-Centauri Syndicate' },
      { name: 'survey_dc', label: 'Survey / Hazard DC', type: 'number', min: 0, max: 80, helpText: 'Environmental exploration and hazard difficulty rating' },
      { name: 'settlements', label: 'Major Settlements & Starports', type: 'text', placeholder: 'E.g., Neon Reach Spire, Port Meridian' },
      { name: 'hazards', label: 'Planetary Hazards & Flora/Fauna', type: 'text', placeholder: 'E.g., Bioluminescent predators, tectonic rifts' },
      { name: 'description', label: 'Planetary Panorama & Climate Lore', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Environmental Survival Rules & DC Modifiers', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' },
      { name: 'keywords', label: 'Guidance Keywords & Positive Directives', type: 'text' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards', type: 'text' }
    ],
    computedOutputs: [],
    computeOnSave: (formData, engines) => {
      if (engines?.planetary?.computePlanetaryStats) {
        return engines.planetary.computePlanetaryStats(formData);
      }
      return {
        planet_type: formData.planet_type || 'Terrestrial Bio-World',
        survey_dc: Number(formData.survey_dc || 20),
        computed_at: new Date().toISOString()
      };
    },
    archetypes: [
      { name: 'Cyberpunk Ecumenopolis', prompt: 'A planet-spanning metropolis shrouded in perpetual acid smog and neon holograms.' },
      { name: 'Frozen Ocean Satellite', prompt: 'An icy moon with subterranean warm oceans harboring gargantuan bioluminescent lifeforms.' },
      { name: 'Derelict Mining Asteroid', prompt: 'A hollowed-out asteroid base with failing artificial gravity and rogue autonomous drill-drones.' }
    ]
  },
  {
    id: 'species',
    name: 'SPECIES',
    label: 'Species Matrix',
    icon: Dna,
    color: '#10b981', // Green / Emerald
    theme: 'emerald',
    targetCollection: 'species',
    ingestionKey: 'species',
    description: 'Engineer alien lifeforms, genetic mutants, synthetic chassis races, uplifted animals, and meta-human bloodlines.',
    category: 'Biological & Synthetic Lineages',
    badge: 'Species Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'SpeciesTraitSelector',
    defaultValues: {
      name: '',
      species_type: 'Humanoid',
      type: 'Humanoid',
      size: 'Medium',
      movement_modes: [],
      movement: [],
      bonus_str: 0,
      bonus_agi: 0,
      bonus_sta: 0,
      bonus_int: 0,
      bonus_wis: 0,
      bonus_cha: 0,
      skill_bundles: 0,
      traits: [],
      disadvantages: [],
      description: '',
      mechanic: '',
      note: '',
      recommended_factions: [],
      recommended_origins: [],
      recommended_occupations: [],
      recommended_skills: [],
      recommended_features: [],
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Species / Lineage Name', type: 'text', required: true, placeholder: 'E.g., Vesperian Void-Stalkers' },
      { name: 'species_type', label: 'Species Chassis Type', type: 'select', options: ['Aberration', 'Beast', 'Dragon', 'Elemental', 'Entity', 'Fey', 'Humanoid', 'Mythical', 'Ooze', 'Planar', 'Synthetic', 'Undead', 'Verdant'] },
      { name: 'size', label: 'Size Category', type: 'select', options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal'] },
      { name: 'description', label: 'Physiology, Culture & Evolutionary Origin', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Inherent Racial Traits, Senses & Weaknesses', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' },
      { name: 'recommended_factions', label: 'Recommended Factions', type: 'array', placeholder: 'Recommended faction allegiances' },
      { name: 'recommended_origins', label: 'Recommended Origins', type: 'array', placeholder: 'Recommended environmental origins' },
      { name: 'recommended_occupations', label: 'Recommended Occupations', type: 'array', placeholder: 'Recommended career backgrounds' },
      { name: 'recommended_skills', label: 'Recommended Skills', type: 'array', placeholder: 'Recommended inherent or cultural skills' },
      { name: 'recommended_features', label: 'Recommended Features', type: 'array', placeholder: 'Recommended racial traits and features' },
      { name: 'keywords', label: 'Guidance Keywords', type: 'text', placeholder: 'E.g., predatory, arboreal, psionic, cyber-compatible' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards', type: 'text', placeholder: 'E.g., heavy armor, aquatic, brute force, cybernetics' }
    ],
    budgets: [],
    computedOutputs: [],
    computeOnSave: (formData, engines) => {
      if (engines?.entities?.computeSpeciesStats) {
        return engines.entities.computeSpeciesStats(formData);
      }
      return {
        species_type: formData.species_type || 'Humanoid',
        size: formData.size || 'Medium',
        computed_at: new Date().toISOString()
      };
    },
    archetypes: [
      { name: 'Cyber-Symbiotic Android', prompt: 'Sentient synthetic humanoid chassis engineered for extreme void operations with modular limbs.' },
      { name: 'Chitinous Alien Stalker', prompt: 'Insectoid sentient predator species with compound thermal vision and natural chameleon camouflage.' },
      { name: 'Silicon-Based Energy Entity', prompt: 'Crystalline humanoid beings that feed on electrical currents and communicate through light pulses.' }
    ]
  },
  {
    id: 'species_lineage',
    name: 'SPECIES LINEAGE',
    label: 'Species Lineages & Bloodlines',
    icon: Dna,
    color: '#10b981',
    theme: 'emerald',
    targetCollection: 'species_lineage',
    ingestionKey: 'species_lineage',
    description: 'Ancestral species bloodlines, base heritage CP packages, subspecies castes, and taxonomic families.',
    category: 'Biological & Synthetic Lineages',
    badge: 'Species Lineage',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'SpeciesSubcomponentConfigurator',
    defaultValues: {
      name: '',
      cp: 0,
      bp: 0,
      base_chassis: 'Humanoid (0 CP)',
      inherent_traits: '',
      subspecies: '',
      stigma: '',
      tech_level: 3,
      meta_level: 0,
      description: '',
      mechanic: '',
      body: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Lineage Name', type: 'text', required: true, placeholder: 'E.g., Aeld' },
      { name: 'cp', label: 'Base Heritage Cost (CP)', type: 'number' },
      { name: 'base_chassis', label: 'Base Chassis Type', type: 'text', placeholder: 'E.g., Humanoid (0 CP)' },
      { name: 'inherent_traits', label: 'Base Heritage Traits & Package', type: 'text', placeholder: 'E.g., Awakened (Arcane) [2 CP], Longevity [1 CP], Sleepless [2 CP]' },
      { name: 'subspecies', label: 'Canonical Subspecies & Castes', type: 'text', placeholder: 'E.g., Alterian, Doppelganger, Draconian, Kovian, Vajar' },
      { name: 'stigma', label: 'Default Social Stigma / Rebate', type: 'text', placeholder: 'E.g., Minor Xeno (-1 CP)' },
      { name: 'tech_level', label: 'Typical Tech Level (TL)', type: 'number' },
      { name: 'meta_level', label: 'Typical Meta Level (ML)', type: 'number' },
      { name: 'description', label: 'Lineage Overview & Evolutionary Lore', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Lineage Base Heritage Mechanics', type: 'textarea' },
      { name: 'body', label: 'Full Lineage Compendium Profile (Markdown)', type: 'textarea', aiEnabled: true },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      cp: Number(formData.cp ?? formData.bp ?? 0),
      bp: Number(formData.cp ?? formData.bp ?? 0),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'species_type',
    name: 'SPECIES TYPE',
    label: 'Species Chassis Types',
    icon: Dna,
    color: '#10b981',
    theme: 'emerald',
    targetCollection: 'species_type',
    ingestionKey: 'species_type',
    description: 'Species Chassis Types defining baseline biological, mechanical, or metaphysical physiology.',
    category: 'Biological & Synthetic Lineages',
    badge: 'Chassis Type',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'SpeciesSubcomponentConfigurator',
    defaultValues: {
      name: '',
      bp: 0,
      senses: '',
      immunities: '',
      physiology: '',
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Chassis Type Name', type: 'text', required: true, placeholder: 'E.g., Humanoid' },
      { name: 'bp', label: 'Character Points (CP / BP)', type: 'number' },
      { name: 'senses', label: 'Sensory Spectrum', type: 'text', placeholder: 'E.g., Standard visual and auditory range.' },
      { name: 'immunities', label: 'Inherent Immunities', type: 'text', placeholder: 'E.g., None, Poison, Vacuum' },
      { name: 'physiology', label: 'Physiological Needs', type: 'text', placeholder: 'E.g., Breathes, eats, and sleeps.' },
      { name: 'description', label: 'Biological Profile & Lore', type: 'textarea' },
      { name: 'mechanic', label: 'Chassis Rules & Mechanics', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      bp: Number(formData.bp || 0),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'species_size',
    name: 'SPECIES SIZE',
    label: 'Species Size & Scaling',
    icon: Maximize2,
    color: '#10b981',
    theme: 'emerald',
    targetCollection: 'species_size',
    ingestionKey: 'species_size',
    description: 'Canonical 14-Tier Species Sizes, spatial footprints, and combat/stealth scaling multipliers.',
    category: 'Biological & Synthetic Lineages',
    badge: 'Size Category',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'SpeciesSubcomponentConfigurator',
    defaultValues: {
      name: '',
      cp: 0,
      scaling: 1.0,
      scaling_display: 'Base (1.0)',
      strength_mod: 0,
      combat_mod: 0,
      stealth_mod: 0,
      reach: '5 ft',
      height_length_range: '< 8 ft',
      weight_range: '< 500 lbs',
      description: ''
    },
    fields: [
      { name: 'name', label: 'Size Designation', type: 'text', required: true, placeholder: 'E.g., Medium' },
      { name: 'cp', label: 'CP Cost', type: 'number', default: 0 },
      { name: 'scaling', label: 'Scaling Multiplier', type: 'number' },
      { name: 'scaling_display', label: 'Scaling Notation', type: 'text', placeholder: 'E.g., Base (1.0)' },
      { name: 'strength_mod', label: 'Strength Modifier', type: 'number' },
      { name: 'combat_mod', label: 'Combat / Defense Modifier', type: 'number' },
      { name: 'stealth_mod', label: 'Stealth Modifier', type: 'number' },
      { name: 'reach', label: 'Standard Reach', type: 'text', placeholder: 'E.g., 5 ft' },
      { name: 'height_length_range', label: 'Height / Length Range', type: 'text', placeholder: 'E.g., < 8 ft' },
      { name: 'weight_range', label: 'Weight Range', type: 'text', placeholder: 'E.g., < 500 lbs' },
      { name: 'description', label: 'Chassis Scale Profile', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      scaling: Number(formData.scaling || 1.0),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'species_movement',
    name: 'SPECIES MOVEMENT',
    label: 'Species Movement Modes & Paces',
    icon: Compass,
    color: '#10b981',
    theme: 'emerald',
    targetCollection: 'species_movement',
    ingestionKey: 'species_movement',
    description: 'Locomotion Modes, Speed Modifiers, and Tactical Paces (Walk, Jog, Sprint, Swim, Fly).',
    category: 'Biological & Synthetic Lineages',
    badge: 'Movement Mode',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'SpeciesSubcomponentConfigurator',
    defaultValues: {
      name: '',
      classification: 'basic',
      target_mode: 'Ground',
      cp: 0,
      bp: 0,
      speed: 30,
      speed_modifier: 0,
      multiplier: 1,
      description: ''
    },
    fields: [
      { name: 'name', label: 'Movement Designation', type: 'text', required: true, placeholder: 'E.g., Bipedal Locomotion' },
      { name: 'classification', label: 'Classification', type: 'select', options: ['basic', 'advanced', 'modifier', 'stage'] },
      { name: 'target_mode', label: 'Locomotion Mode', type: 'select', options: ['Ground', 'Flying', 'Swimming', 'Climbing', 'Burrowing', 'Flicker', 'Mechanical'] },
      { name: 'cp', label: 'CP Cost', type: 'number' },
      { name: 'speed', label: 'Speed (ft / round)', type: 'number' },
      { name: 'speed_modifier', label: 'Speed Modifier (ft, Additive)', type: 'number' },
      { name: 'multiplier', label: 'Pace Multiplier', type: 'number' },
      { name: 'description', label: 'Locomotion Mechanics & Rules', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      cp: Number(formData.cp !== undefined ? formData.cp : (formData.bp || 0)),
      bp: Number(formData.cp !== undefined ? formData.cp : (formData.bp || 0)),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'trait',
    name: 'SPECIES TRAITS',
    label: 'Species Traits & Biological Adaptations',
    icon: Sparkles,
    color: '#10b981',
    theme: 'emerald',
    targetCollection: 'trait',
    ingestionKey: 'trait',
    description: 'Biological, synthetic, and evolutionary Species Traits (Basic 1 CP, Advanced 2 CP, Elite 4 CP).',
    category: 'Biological & Synthetic Lineages',
    badge: 'Species Trait',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'SpeciesSubcomponentConfigurator',
    defaultValues: {
      name: '',
      trait_type: 'Species Trait',
      trait_tier: 'Basic (1 CP)',
      classification: 'Physical',
      cp: 1,
      bp: 1,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Species Trait Name', type: 'text', required: true, placeholder: 'E.g., Active Camouflage' },
      { name: 'trait_type', label: 'Trait Type', type: 'select', options: ['Species Trait'] },
      { name: 'trait_tier', label: 'Trait Tier', type: 'select', options: ['Basic (1 CP)', 'Advanced (2 CP)', 'Elite (4 CP)'] },
      { name: 'classification', label: 'Classification', type: 'select', options: ['Physical', 'Mental', 'Sensory', 'Combat', 'Metaphysical'] },
      { name: 'cp', label: 'CP Cost', type: 'number' },
      { name: 'description', label: 'Trait Overview', type: 'textarea' },
      { name: 'mechanic', label: 'Rules & Mechanical Effects', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      cp: Number(formData.cp !== undefined ? formData.cp : (formData.bp || 1)),
      bp: Number(formData.cp !== undefined ? formData.cp : (formData.bp || 1)),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'traits',
    name: 'TRAITS',
    label: 'Pillar Traits Matrix (Origins, Careers, Archetypes & Factions)',
    icon: Sparkles,
    color: '#a855f7',
    theme: 'purple',
    targetCollection: 'traits',
    ingestionKey: 'traits',
    description: 'Consolidated traits for Origins, Occupations (Careers), Archetypes, and Factions.',
    category: 'Character Features & Talents',
    badge: 'Pillar Trait',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'TraitConfigurator',
    defaultValues: {
      name: '',
      trait_type: 'Origin Trait',
      trait_tier: 'Origin (1 CP)',
      classification: 'General',
      cp: 1,
      bp: 1,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Trait Name', type: 'text', required: true, placeholder: 'E.g., Adaptability' },
      { name: 'trait_type', label: 'Trait Pillar / Type', type: 'select', options: ['Origin Trait', 'Occupational Trait', 'Archetype Trait', 'Faction Trait'] },
      { name: 'trait_tier', label: 'Trait Tier', type: 'select', options: ['Origin (1 CP)', 'Occupational (1 CP)', 'Archetype (1 CP)', 'Faction (1 CP)', 'Basic'] },
      { name: 'classification', label: 'Classification', type: 'select', options: ['General', 'Social', 'Mental', 'Physical', 'Combat', 'Technical', 'Metaphysical'] },
      { name: 'cp', label: 'CP Cost', type: 'number' },
      { name: 'description', label: 'Trait Overview', type: 'textarea' },
      { name: 'mechanic', label: 'Rules & Mechanical Effects', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      cp: Number(formData.cp !== undefined ? formData.cp : (formData.bp || 1)),
      bp: Number(formData.cp !== undefined ? formData.cp : (formData.bp || 1)),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'disadvantages',
    name: 'DISADVANTAGES',
    label: 'Hindrances & Disadvantages',
    icon: AlertOctagon,
    color: '#ef4444',
    theme: 'red',
    targetCollection: 'disadvantages',
    ingestionKey: 'disadvantages',
    description: 'Physical, psychological, social, and species-specific hindrances granting character point rebates.',
    category: 'Character Traits & Talents',
    badge: 'Hindrance',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'DisadvantageConfigurator',
    defaultValues: {
      name: '',
      disadvantage_type: 'Species Disadvantage',
      classification: 'Physical',
      cp_granted: '3 / 6 / 9',
      bp_granted: '3 / 6 / 9',
      refundCP: 2,
      refundBP: 2,
      prerequisite: 'None',
      description: '',
      mechanic: '',
      note: '',
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Disadvantage Name', type: 'text', required: true, placeholder: 'E.g., Addiction' },
      { name: 'disadvantage_type', label: 'Disadvantage Type', type: 'select', options: ['Species Disadvantage', 'General Disadvantage', 'Psychological', 'Physical', 'Social'] },
      { name: 'cp_granted', label: 'CP Granted / Rebate Tier', type: 'text', placeholder: 'E.g., 3 / 6 / 9' },
      { name: 'refundCP', label: 'CP Refund', type: 'number' },
      { name: 'prerequisite', label: 'Prerequisites', type: 'text', placeholder: 'E.g., None' },
      { name: 'description', label: 'Flaw Overview', type: 'textarea' },
      { name: 'mechanic', label: 'Mechanics & Severity Tiers', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' },
      { name: 'keywords', label: 'Guidance Keywords & Positive Directives', type: 'text' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards', type: 'text' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      refundCP: Number(formData.refundCP || formData.refundBP || 2),
      refundBP: Number(formData.refundCP || formData.refundBP || 2),
      cp_granted: formData.cp_granted || formData.bp_granted || '3 / 6 / 9',
      bp_granted: formData.cp_granted || formData.bp_granted || '3 / 6 / 9',
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'weaponry',
    name: 'WEAPONRY',
    label: 'Weaponry Matrix',
    icon: Crosshair,
    color: '#f59e0b', // Amber
    theme: 'amber',
    targetCollection: 'weaponry',
    ingestionKey: 'weaponry',
    description: 'Forge kinetic firearms, energy blasters, plasma cutters, monofilament melee blades, and heavy ordnance.',
    category: 'Tactical Armaments',
    badge: 'Armament Matrix',
    isProperty: true,
    hasSocketsAndUDU: true,
    hasModifications: true,
    hasDamageOrEffect: true,
    customComponent: 'WeaponModStacker',
    defaultValues: {
      name: '',
      type: 'Kinetic',
      skill: 'Small Arms',
      size: 'Medium',
      wielding: 'Two-Handed',
      scale_multiplier: 1,
      modifications: [],
      downgrades: [],
      capacity_upgrade: 'typical',
      faction_skin: 'Syndicate',
      meta_ranks: 0,
      tl: 3,
      tech_level: 3,
      ml: 0,
      meta_level: 0,
      recommended_tl: [],
      recommended_ml: [],
      keywords: '',
      negative_keywords: '',
      base_dc: 20,
      craft_dc: 20,
      cost: 2560,
      weight: 3.2,
      damage: '2d8',
      damage_type: 'Kinetic',
      range: '50/150/300',
      attack_rate: '1 / 3 (Burst)',
      ammunition: '30 Mag',
      ap: 2,
      accuracy: 0,
      critical_score: '19-20',
      component_slots: 4,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Weapon Name / Model', type: 'text', required: true, placeholder: 'E.g., ARC-9 Plasma Burst Carbine' },
      { name: 'skill', label: 'Associated Combat Skill', type: 'select', options: ['Small Arms', 'Heavy Weapons', 'Energy Weapons', 'Melee Weapons', 'Exotic Weapons', 'Gunnery'] },
      { name: 'wielding', label: 'Wielding Configuration', type: 'select', options: ['One-Handed', 'Two-Handed', 'Versatile', 'Independent', 'Mounted / Heavy Tripod'] },
      { name: 'damage', label: 'Damage (DMG)', type: 'text', placeholder: 'E.g., 2d8' },
      { name: 'damage_type', label: 'Damage Type', type: 'select', options: ['Kinetic', 'Force', 'Thermal (Pyro/Cryo)', 'Voltic (Electrical)', 'Sonic', 'Corrosive (Acid)', 'Psychic/Metaphysical', 'Plasma', 'Laser', 'Particle', 'Ion/EMP', 'Disruption', 'Concussive'] },
      { name: 'range', label: 'Range Increment', type: 'text', placeholder: 'E.g., 50/150/300 ft' },
      { name: 'attack_rate', label: 'Attack Rate (RoF)', type: 'text', placeholder: 'E.g., Single / Burst (3)' },
      { name: 'ammunition', label: 'Ammunition / Capacity', type: 'text', placeholder: 'E.g., 30-Round Power Cell' },
      { name: 'tl', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'ml', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'recommended_tl', label: 'Recommended Tech Level (TL)', type: 'array', placeholder: 'Select or add recommended TLs (from cortex)' },
      { name: 'recommended_ml', label: 'Recommended Meta Level (ML)', type: 'array', placeholder: 'Select or add recommended MLs (from cortex)' },
      { name: 'keywords', label: 'Positive Directives / Keywords', type: 'text', placeholder: 'e.g. ballistic, assault, kinetic, rapid fire, armor piercing' },
      { name: 'negative_keywords', label: 'Negative Directives / Railguards', type: 'text', placeholder: 'e.g. pacifist, non-lethal, primitive, stealth only' },
      { name: 'craft_dc', label: 'Crafting CR', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'], helpText: 'Determines weapon credit market value via Tangent Standard Curve' },
      { name: 'weight', label: 'Weight (kg)', type: 'number' },
      { name: 'ap', label: 'Penetration', type: 'number' },
      { name: 'critical_score', label: 'Critical Threat Range', type: 'text', placeholder: 'E.g., 19-20 (x2)' },
      { name: 'cost', label: 'Credit Cost (Override)', type: 'number' },
      { name: 'description', label: 'Weapon Aesthetics, Mechanism & Caliber', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Damage Dice, Range Bands & Special Effects', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    budgets: [
      { id: 'socket_budget', label: 'Attachment Socket Budget', type: 'udu', tier: 'Socket', maxField: 'component_slots', color: '#f59e0b' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: (formData, engines) => {
      if (engines?.items?.computeWeaponStats) {
        return engines.items.computeWeaponStats(formData);
      }
      return createStandardComputeOnSave('Socket', 1)(formData, engines);
    },
    archetypes: [
      { name: 'Magnetic Rail Pistol', prompt: 'Compact sidearm firing hyper-velocity flechettes capable of punching through reinforced plasteel.' },
      { name: 'Plasma Arc Rifle', prompt: 'Assault energy rifle that fires superheated ionized plasma bolts with lingering thermal burn.' },
      { name: 'High-Frequency Vibro-Katana', prompt: 'Monofilament composite blade oscillating at ultrasonic frequencies to slice through heavy armor.' }
    ]
  },
  {
    id: 'economatrix',
    name: 'ECONOMATRIX',
    label: 'Economatrix Suite',
    icon: TrendingUp,
    color: '#94a3b8', // Light Grey / Slate
    theme: 'slate',
    viewType: 'dashboard',
    targetCollection: 'economatrix',
    ingestionKey: 'economatrix',
    description: 'Master economic reference suite, trade route simulator, currency converter, and standard curve calculator.',
    category: 'System Reference & Calculators',
    badge: 'Economic Engine',
    isProperty: true,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    defaultValues: {
      name: 'System Economic Reference Profile',
      craft_dc: 20,
      description: 'System Economic Reference Profile and market analysis parameters.'
    },
    fields: [
      { name: 'name', label: 'Reference / Profile Name', type: 'text', required: true, placeholder: 'E.g., Core Sector Trade Profile' },
      { name: 'craft_dc', label: 'Standard Curve DC (0-80)', type: 'number', min: 0, max: 80, triggers: ['credit_value', 'material_cost', 'ws_threshold', 'complexity_tier', 'crafting_time'] },
      { name: 'description', label: 'Economic Notes & Observations', type: 'textarea' }
    ],
    computedOutputs: DEFAULT_COMPUTED_OUTPUTS,
    computeOnSave: createStandardComputeOnSave('Socket', 1)
  },
  {
    id: 'factions',
    name: 'FACTIONS',
    label: 'Faction Framework',
    icon: Flag,
    color: '#10b981', // Emerald / Green
    theme: 'emerald',
    targetCollection: 'factions',
    ingestionKey: 'factions',
    description: 'Design comprehensive sociological, economic, and military factions to populate the universe.',
    category: 'World Building',
    badge: 'Sociology Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'FactionConfigurator',
    defaultValues: {
      name: '',
      faction_type: 'Major Polity',
      archetype: '',
      prominent_species: '',
      capital_world: '',
      tech_level: 3,
      tl: 3,
      meta_level: 1,
      ml: 1,
      wealth_modifier: 0,
      law_level: 4,
      description: '',
      key_themes: '',
      relationship_to_others: '',
      colloquialisms: '',
      symbol_sigil: '',
      driving_mandate: '',
      motto: '',
      core_beliefs: '',
      social_structure: '',
      outsider_view: '',
      law_order: '',
      government_type: '',
      leadership: '',
      succession: '',
      primary_exports: '',
      economic_model: '',
      military_doctrine: '',
      key_units: '',
      naval_assets: '',
      unique_tech_materials: '',
      skill_package: '',
      skill_points: 20,
      typical_archetypes: '',
      recommended_species: [],
      recommended_origins: [],
      recommended_occupations: [],
      recommended_skills: [],
      recommended_features: [],
      traits: [],
      bonus_features: '',
      keywords: '',
      negative_keywords: '',
      origin_profession_traits: '',
      setting_style: '',
      context_palette: '',
      lighting_mood: '',
      image_prompt: '',
      scene_vignettes: '',
      expansion_modules: '',
      mechanic: '',
      note: ''
    },
    fields: [
      // 1. Primary Classification & Core Identity
      { name: 'name', label: 'Faction Name', type: 'text', required: true, placeholder: 'E.g., Coalition of Independent Worlds' },
      { name: 'faction_type', label: 'Faction Classification / Type', type: 'select', options: [
        'Major Galactic Power',
        'Major Polity',
        'Minor Polity',
        'Corporate Syndicate',
        'Sovereign Clan / Kingdom',
        'Independent / Frontier',
        'Religious / Cult Splinter',
        'Criminal Syndicate / Cartel',
        'Planetary Government'
      ] },
      { name: 'archetype', label: 'Faction Archetype / Sociological Model', type: 'text', placeholder: 'E.g., Frontier Industrialists / Kleptocratic Republic' },
      { name: 'prominent_species', label: 'Prominent Species / Genotypes', type: 'text', placeholder: 'E.g., Humans (Hardened Frontier Genotype), Draconic Descendants' },
      { name: 'capital_world', label: 'Capital World / Key Star System', type: 'text', placeholder: 'E.g., Copia (The Gilded Heart), Draconis' },
      { name: 'government_type', label: 'Government / Administrative Model', type: 'text', placeholder: 'E.g., Kleptocratic Republic / Corporate Oligarchy' },
      { name: 'leadership', label: 'Ruling Leadership / Key Figures', type: 'text', placeholder: 'E.g., Clan Councils (Copia) and Corporate Governors' },
      { name: 'succession', label: 'Succession & Leadership Transition', type: 'text', placeholder: 'E.g., Wealth acquisition, corporate dominance, bloodright' },
      { name: 'tech_level', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'meta_level', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },

      // 2. Thematic & Narrative Overview
      { name: 'description', label: 'Detailed Faction Overview', type: 'textarea', aiEnabled: true, placeholder: 'Comprehensive narrative summary of the faction, historical origin, and cultural ethos...' },
      { name: 'key_themes', label: 'Key Themes (Comma-Separated)', type: 'text', placeholder: 'E.g., Frontier Industrialists, Kleptocracy, Grid vs. Wealth, Used Future, Penal Legions' },
      { name: 'relationship_to_others', label: 'Diplomatic Posture & Foreign Relations', type: 'textarea', placeholder: 'How this faction views rival powers, trade partners, and alien neighbors...' },
      { name: 'symbol_sigil', label: 'Symbol / Sigil / Heraldry', type: 'text', placeholder: 'E.g., The Silver Star (Marshals) / The Cog and Wheat (Copia)' },
      { name: 'driving_mandate', label: 'Driving Mandate / Core Objective', type: 'textarea', placeholder: 'E.g., Protect the People; Secure the Frontier' },
      { name: 'motto', label: 'Official Motto / Rallying Cry', type: 'text', placeholder: 'E.g., "Service Guarantees Citizenship. Survival Guarantees Freedom."' },
      { name: 'colloquialisms', label: 'Colloquialisms / In-Universe Slang', type: 'text', placeholder: 'E.g., The Free Colonies, Rust-Walkers, The Gilded Core' },

      // 3. Strategic Assets & Economic Profile
      { name: 'wealth_modifier', label: 'Wealth Modifier (-4 to +8 WS)', type: 'number', min: -4, max: 8, default: 0 },
      { name: 'law_level', label: 'Law Level (0-15)', type: 'number', min: 0, max: 15, default: 4 },
      { name: 'primary_exports', label: 'Primary Exports & Strategic Commodities', type: 'text', placeholder: 'E.g., Heavy metals, Aetherite, Food, Industrial machinery' },
      { name: 'economic_model', label: 'Economic Model & Trade System', type: 'text', placeholder: 'E.g., Exploitative Capitalism / Manufactured Post-Scarcity' },

      // 4. Sociological Profile & Governance
      { name: 'core_beliefs', label: 'Core Beliefs & Ideological Foundations', type: 'textarea', placeholder: 'E.g., Personal freedom is sacred, though it allows the powerful to exploit the weak...' },
      { name: 'social_structure', label: 'Social Structure & Internal Hierarchy', type: 'textarea', placeholder: 'E.g., Volatile Hierarchy: Corporate Elites > Marshals > Citizens > Penal Legions' },
      { name: 'outsider_view', label: 'View on Outsiders & Aliens', type: 'textarea', placeholder: 'E.g., Suspicious. Outsiders are either trying to steal resources or impose core laws...' },
      { name: 'law_order', label: 'Law, Order & Enforcement Bodies', type: 'textarea', placeholder: 'E.g., Federal Marshals (Code of Harm) vs Colonial Rangers (Penal Legion)' },

      // 5. Military Profile & Defense Doctrine
      { name: 'military_doctrine', label: 'Military Doctrine & Combat Strategy', type: 'textarea', placeholder: 'E.g., Attrition and overwhelming kinetic firepower. "Blunt instruments."' },
      { name: 'key_units', label: 'Key Military Units & Formations', type: 'textarea', placeholder: 'E.g., Colonial Rangers (Neural Shunt Recruits), Frontier Marshals' },
      { name: 'naval_assets', label: 'Naval & Void Fleet Assets', type: 'textarea', placeholder: 'E.g., Goliath Siege-Haulers, Rust-Devil Gunships, Leviathan Land-Trains' },
      { name: 'unique_tech_materials', label: 'Unique Tech & Signature Materials', type: 'textarea', placeholder: 'E.g., Reverse-Engineered Precursor Tech, Heavy Fission Batteries, Neural Compliance Shunts' },

      // 6. Mechanics & Player Character Options
      { name: 'skill_package', label: 'Faction Skill Package (20 Points Allocation)', type: 'textarea', placeholder: 'E.g., Bluff (+4), Survival (+3), Streetwise (+3), Mechanics (+3), Pilot (+3), Combat/Utility (+4)' },
      { name: 'typical_archetypes', label: 'Typical Character Archetypes', type: 'textarea', placeholder: 'E.g., The Munitions Magnate, The Field Medic, The Demolisher, The Veteran, The Marshal, The Raider' },
      { name: 'recommended_species', label: 'Recommended Species', type: 'array', placeholder: 'Recommended species demographics' },
      { name: 'recommended_origins', label: 'Recommended Origins', type: 'array', placeholder: 'Recommended planetary origins' },
      { name: 'recommended_occupations', label: 'Recommended Occupations', type: 'array', placeholder: 'Recommended professions / careers' },
      { name: 'recommended_skills', label: 'Recommended Skills', type: 'array', placeholder: 'Recommended inherent / cultural skills' },
      { name: 'recommended_features', label: 'Recommended Features (-1 CP)', type: 'array', placeholder: 'Discounted features for faction members' },
      { name: 'traits', label: 'Faction Traits List', type: 'array', placeholder: 'Traits selectable for members of this faction' },
      { name: 'bonus_features', label: 'Recommended Features (-1 CP)', type: 'textarea', placeholder: 'E.g., Independent Grit, Jack of All Trades, Penal Recruit, Federal Authority' },
      { name: 'keywords', label: 'Guidance Keywords', type: 'text', placeholder: 'E.g., militaristic, corporate, void-faring' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards', type: 'text', placeholder: 'E.g., pacifist, primitive, psionic-taboo' },
      { name: 'mechanic', label: 'Faction-Specific Rules & Mechanical Perks', type: 'textarea', placeholder: 'Special rule effects, reputation tracks, or faction-specific bonuses...' },

      // 7. Visual Synthesis Protocols (HI-FI INK)
      { name: 'setting_style', label: 'HI-FI INK Setting Style (SETTING STYLE)', type: 'text', placeholder: 'E.g., Used Future, Frontier Industrialists, Blocky and Functional' },
      { name: 'context_palette', label: 'HI-FI INK Context & Color Palette (CONTEXT)', type: 'textarea', placeholder: 'E.g., Brutalist prefabs, heavy refineries, hazard stripes. Palette: Dust Brown, Faded Denim, Olive Drab, void black' },
      { name: 'lighting_mood', label: 'HI-FI INK Atmosphere & Lighting (ATMOSPHERE)', type: 'textarea', placeholder: 'E.g., Industrial decay, smog-choked, oppressive low-key industrial lighting, sodium vapor' },
      { name: 'image_prompt', label: 'HI-FI INK Modular Image Prompt', type: 'textarea', placeholder: '[CONTENT PROMPT] SUBJECT: ... NARRATIVE: ... [GUIDANCE PROMPT] SETTING STYLE: ... CONTEXT: ... ATMOSPHERE: ... [RENDERING PROMPT] ...' },

      // 8. Expansion Modules & Architect Notes
      { name: 'scene_vignettes', label: 'Signature Scene Vignettes', type: 'textarea', placeholder: 'E.g., The Marshal Garrison, The Refinery Floor, The Hab-Block Stacks...' },
      { name: 'expansion_modules', label: 'Expansion Modules & Sub-Factions', type: 'textarea', placeholder: 'Optional sub-factions, star systems, or deep lore modules...' },
      { name: 'note', label: 'Architect Campaign Notes & Secrets', type: 'textarea', placeholder: 'Confidential Architect plot hooks, hidden corruption, or classified agendas...' }
    ],
    computedOutputs: [
      {
        id: 'faction_power',
        label: 'Strategic Power Tier',
        icon: 'ShieldAlert',
        engine: 'econ',
        fn: 'getComplexityTier',
        inputField: 'tl',
        format: 'badge',
        color: '#10b981'
      }
    ],
    computeOnSave: (formData) => {
      const tl = Number(formData.tech_level ?? formData.tl ?? 3) || 3;
      const ml = Number(formData.meta_level ?? formData.ml ?? 1) || 0;
      const wealth = Number(formData.wealth_modifier ?? 0) || 0;
      const influence = Math.min(5, Math.max(1, Math.round((tl + ml + (wealth >= 0 ? 1 : 0)) / 2)));
      return {
        skill_points: 20,
        tech_level: tl,
        meta_level: ml,
        wealth_modifier: formData.wealth_modifier || '0',
        influence_rating: influence,
        faction_classification: formData.faction_type || 'Major Polity',
        computed_at: new Date().toISOString()
      };
    },
    archetypes: [
      {
        name: 'Frontier Industrialists (The Coalition)',
        prompt: 'Consisting of 40+ independent frontier worlds tamed with heavy industrial machinery; functionally a kleptocratic republic championing frontier self-reliance and grit.'
      },
      {
        name: 'Feudal Technocracy (The Dracon Dynasty)',
        prompt: 'A 17-century space monarchy governed by Dragon-Knights and noblesse oblige; premier diplomats wielding heavy vibro-tech and flying castle rampart ships.'
      },
      {
        name: 'High-Tech Cyberocracy (The Syndicate)',
        prompt: 'A seamless corporate cyberocracy run on "The Mesh" AR data network; highly agile transhumanist mercantile empire with restricted underworld friction layers.'
      },
      {
        name: 'Theocratic Hegemony (The Radiant Impyrium)',
        prompt: 'A zealous sol-centric theocracy enforcing solar purity, inquisitorial purges, and burning plasma crusades across the known sectors.'
      },
      {
        name: 'Nomadic Clan Federation (The Auluran Clans)',
        prompt: 'A massive nomadic matriarchal fleet culture bound by honor, survival instincts, and ancestral clan traditions aboard void-arks.'
      },
      {
        name: 'Cybernetic Collectivism (The Mekan)',
        prompt: 'A synthetic machine intelligence society seeking supreme structural logic and cybernetic integration, detached from organic frailty.'
      },
      {
        name: 'Occult Void Enclave (The Alterian Enclave)',
        prompt: 'An ancient psionic and esoteric enclave manipulating probability, void-sorcery, and classified relic technology from secret cloaked sanctuaries.'
      }
    ]
  },
  {
    id: 'technology',
    name: 'TECHNOLOGY',
    label: 'Technology Codex',
    icon: Boxes,
    color: '#94a3b8', // Light Grey / Slate
    theme: 'slate',
    viewType: 'dashboard',
    targetCollection: 'technology',
    ingestionKey: 'technology',
    description: 'Tech Level encyclopedia, domain capability charts, schematic repositories, and adaptive material references.',
    category: 'System Reference & Calculators',
    badge: 'Tech Engine',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    defaultValues: {
      name: 'Technological Domain Reference Profile',
      tl: 3,
      description: 'Technological Domain Reference Profile and civilization capabilities.',
      keywords: '',
      negative_keywords: ''
    },
    fields: [
      { name: 'name', label: 'Technology Profile Designation', type: 'text', required: true, placeholder: 'E.g., Singularity Era Materials Matrix' },
      { name: 'tl', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'description', label: 'Technical Specifications & Domain Capabilities', type: 'textarea' },
      { name: 'keywords', label: 'Guidance Keywords & Positive Directives', type: 'text' },
      { name: 'negative_keywords', label: 'Negative Keywords & Railguards', type: 'text' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      tl: Number(formData.tl ?? 3),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'scaling',
    name: 'SCALING',
    label: 'Scaling Matrix & Sim',
    icon: Maximize2,
    color: '#f59e0b', // Amber
    theme: 'amber',
    viewType: 'dashboard',
    targetCollection: 'scaling',
    ingestionKey: 'scaling',
    description: 'Universal 14-Tier Size Categories, Fluid Combat Modifier Matchup Simulator, Meta-Tech Amplification & Asset Valuation Diagnostics.',
    category: 'System Reference & Calculators',
    badge: 'Scale Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'ScalingCodex',
    defaultValues: {
      name: 'Scaling Reference Profile',
      size: 'Huge',
      description: 'Universal scaling mechanics and fluid combat simulator profile.'
    },
    fields: [
      { name: 'name', label: 'Reference / Profile Name', type: 'text', required: true, placeholder: 'E.g., Tactical Scaling Reference' },
      { name: 'size', label: 'Size Category', type: 'select', options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal', 'Enormous', 'Titanic', 'Super Gargantuan', 'Mega Colossal'] },
      { name: 'description', label: 'Scale Mechanics Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      size: formData.size || 'Medium',
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'companions',
    name: 'COMPANIONS',
    label: 'Companions & Familiars Matrix',
    icon: Users,
    color: '#fb923c',
    theme: 'amber',
    targetCollection: 'companions',
    ingestionKey: 'companions',
    description: 'Configure biological beasts, synthetic drones, metaphysical familiars, symbionts, and mounts using canonical Form and Function packages.',
    category: 'NPCs & Operator Templates',
    badge: 'Companion Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'CompanionPackageSelector',
    defaultValues: {
      name: '',
      companion_type: 'Biological Beast',
      form_package: 'Quadruped / Predator',
      function_packages: ['Recon / Scout'],
      size: 'Small',
      owner_tier: 1,
      companion_rank: 1,
      extra_features: [],
      cp: 3,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Companion / Familiar Name', type: 'text', required: true, placeholder: 'E.g., K-9 Cyber-Hound Mk IV' },
      { name: 'companion_type', label: 'Companion Type', type: 'select', options: ['Biological Beast', 'Synthetic Drone / Automaton', 'Metaphysical Familiar / Spirit', 'Symbiont', 'Mount / Steed'] },
      { name: 'form_package', label: 'Form Package', type: 'select', options: ['Quadruped / Predator', 'Avian / Flyer', 'Serpentine / Coiler', 'Insectoid / Arachnid', 'Aquatic / Amphibian', 'Hover Drone / Sphere', 'Bipedal Construct', 'Amorphous / Spectral'] },
      { name: 'function_packages', label: 'Function Packages', type: 'array', placeholder: 'Select function packages (Recon, Guardian, Striker, Support...)' },
      { name: 'size', label: 'Size Category', type: 'select', options: ['Miniscule', 'Fine', 'Diminutive', 'Tiny', 'Small', 'Medium', 'Large', 'Huge'] },
      { name: 'owner_tier', label: 'Owner Tier (1-6)', type: 'number', min: 1, max: 6, default: 1 },
      { name: 'companion_rank', label: 'Companion Rank (1-10)', type: 'number', min: 1, max: 10, default: 1 },
      { name: 'extra_features', label: 'Extra Features & Traits', type: 'array', placeholder: 'Additional traits or modifications' },
      { name: 'cp', label: 'Character Points (CP)', type: 'number', min: 0, max: 50, default: 3 },
      { name: 'description', label: 'Companion Profile & Bond Lore', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Companion Telemetry, Actions & Bonuses', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({
      cp: Number(formData.cp ?? 3),
      owner_tier: Number(formData.owner_tier ?? 1),
      companion_rank: Number(formData.companion_rank ?? 1),
      computed_at: new Date().toISOString()
    })
  },
  {
    id: 'special_abilities',
    name: 'SPECIAL ABILITIES',
    label: 'Special Abilities Matrix',
    icon: Sparkles,
    color: '#facc15',
    theme: 'amber',
    targetCollection: 'special_abilities',
    ingestionKey: 'special_abilities',
    description: 'Configure standalone Special Abilities (5 CP base) powered by the 5-Step Invocation Matrix and Essence = ceil(CR / 5).',
    category: 'Meta-Abilities & Psionics',
    badge: 'Special Ability Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: true,
    customComponent: 'InvocationParameterConfigurator',
    defaultValues: {
      name: '',
      isSpecialAbility: true,
      foundationAttribute: 'attr-intellect',
      discipline: 'Energy',
      focus: 'Kinesis',
      baseDifficulty: 'Standard',
      baseDifficultyVal: 15,
      time: 'StandardAction',
      range: 'Medium',
      area: 'SingleTarget',
      duration: 'Instant',
      otherModifiers: [],
      scalingType: 'energyDamage',
      tech_level: 0,
      meta_level: 2,
      manifestation_dc: 15,
      focus_cost: 3,
      cp: 5,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Special Ability Name', type: 'text', required: true, placeholder: 'E.g., Aetheric Resonance Pulse' },
      { name: 'foundationAttribute', label: 'Foundational Attribute', type: 'select', options: ['attr-intellect', 'attr-wisdom', 'attr-charisma', 'attr-agility', 'attr-strength', 'attr-stamina'] },
      { name: 'discipline', label: 'Canonical Discipline (6 Disciplines)', type: 'select', options: ['Dimension', 'Energy', 'Entropy', 'Illusion', 'Matter', 'Mental'] },
      { name: 'focus', label: 'Discipline Focus (12 Canonical Foci)', type: 'select', options: ['Apportation', 'Spatial', 'Kinesis', 'Thermal', 'Decay', 'Probability', 'Phantasm', 'Glamour', 'Transmutation', 'Biokinesis', 'Telepathy', 'Cognition'] },
      { name: 'meta_level', label: 'Meta Level (ML 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'tech_level', label: 'Tech Level Requirement (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'manifestation_dc', label: 'Manifestation CR / Check', type: 'number', min: 0, max: 80 },
      { name: 'focus_cost', label: 'Focus / Essence Expenditure (ceil(CR / 5))', type: 'number', min: 1, max: 20 },
      { name: 'cp', label: 'Character Points (CP)', type: 'number', default: 5 },
      { name: 'description', label: 'Sensory & Manifestation Description', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Resolution Formula, Duration & Save Rules', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData, engines) => {
      if (engines?.entities?.computeInvocationStats) {
        return engines.entities.computeInvocationStats({ ...formData, isSpecialAbility: true });
      }
      const dc = Number(formData.manifestation_dc || formData.design_dc || formData.craft_dc || 15);
      return {
        manifestation_dc: dc,
        design_dc: dc,
        focus_cost: Number(formData.focus_cost || Math.max(1, Math.ceil(dc / 5))),
        computed_at: new Date().toISOString()
      };
    }
  },
  {
    id: 'world',
    name: 'WORLD',
    label: 'World Profiles Matrix',
    icon: Globe,
    color: '#818cf8',
    theme: 'indigo',
    targetCollection: 'world',
    ingestionKey: 'world',
    description: 'Configure planetary world profiles, UWP telemetry, biospheres, dominant cultures, and strategic planetary conflicts.',
    category: 'Cosmology & Worldbuilding',
    badge: 'World Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'PlanetaryDesignConfigurator',
    defaultValues: {
      name: '',
      universe: '',
      uwp: 'C646744-3',
      uwp_string: 'C646744-3',
      starport: 'C',
      starport_class: 'C',
      size: 6,
      size_code: 6,
      atmosphere: 4,
      atmosphere_code: 4,
      hydrography: 6,
      population: 7,
      population_code: 7,
      government: 4,
      lawLevel: 4,
      tech_level: 3,
      meta_level: 1,
      highConcept: '',
      description: '',
      geography: '',
      culture: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'World Name', type: 'text', required: true, placeholder: 'E.g., Auriga Prime' },
      { name: 'universe', label: 'Parent Universe / Continuum', type: 'text', placeholder: 'E.g., Tangent Space Continuum' },
      { name: 'uwp', label: 'Universal World Profile (UWP)', type: 'text', placeholder: 'E.g., A647A44-4' },
      { name: 'starport', label: 'Starport Class', type: 'select', options: ['A', 'B', 'C', 'D', 'E', 'X'] },
      { name: 'size', label: 'Size Code (0-15)', type: 'number', min: 0, max: 15 },
      { name: 'atmosphere', label: 'Atmosphere Code (0-15)', type: 'number', min: 0, max: 15 },
      { name: 'population', label: 'Population Code (0-15)', type: 'number', min: 0, max: 15 },
      { name: 'tech_level', label: 'Tech Level (TL 0-5)', type: 'number', min: 0, max: 5 },
      { name: 'meta_level', label: 'Meta Level (ML 0-6)', type: 'number', min: 0, max: 6 },
      { name: 'highConcept', label: 'High Concept & Planetary Identity', type: 'textarea' },
      { name: 'description', label: 'World Overview & Lore', type: 'textarea', aiEnabled: true },
      { name: 'geography', label: 'Geography & Climate', type: 'textarea' },
      { name: 'culture', label: 'Dominant Cultures & Governance', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData, engines) => {
      if (engines?.planetary?.computePlanetaryStats) {
        return engines.planetary.computePlanetaryStats(formData);
      }
      return {
        uwp: formData.uwp || formData.uwp_string || 'C646744-3',
        uwp_string: formData.uwp_string || formData.uwp || 'C646744-3',
        computed_at: new Date().toISOString()
      };
    }
  },
  {
    id: 'universe',
    name: 'UNIVERSE',
    label: 'Universe & Cosmology Matrix',
    icon: Sparkles,
    color: '#818cf8',
    theme: 'indigo',
    targetCollection: 'universe',
    ingestionKey: 'universe',
    description: 'Define cosmological laws, dimensional planes, FTL physics, and overarching genre pillars.',
    category: 'Cosmology & Worldbuilding',
    badge: 'Universe Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'WorldElementConfigurator',
    defaultValues: {
      name: '',
      scale: 'Galaxy',
      description: '',
      laws_of_physics: '',
      thematicTone: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Universe Name', type: 'text', required: true },
      { name: 'scale', label: 'Cosmic Scale', type: 'select', options: ['Multiverse', 'Galaxy', 'Solar System', 'Single Planet', 'Microcosm'] },
      { name: 'description', label: 'Cosmology & Origins', type: 'textarea', aiEnabled: true },
      { name: 'laws_of_physics', label: 'Physical Laws & Metaphysical Systems', type: 'textarea' },
      { name: 'thematicTone', label: 'Thematic Tone & Genre Pillars', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({ ...formData, computed_at: new Date().toISOString() })
  },
  {
    id: 'setting',
    name: 'SETTING',
    label: 'Setting & Location Matrix',
    icon: Globe,
    color: '#818cf8',
    theme: 'indigo',
    targetCollection: 'setting',
    ingestionKey: 'setting',
    description: 'Design specific stations, cities, outposts, landmarks, sensory atmospheres, and local hazards.',
    category: 'Cosmology & Worldbuilding',
    badge: 'Setting Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'WorldElementConfigurator',
    defaultValues: {
      name: '',
      world: '',
      description: '',
      points_of_interest: '',
      localRulesHazards: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Setting / Location Name', type: 'text', required: true },
      { name: 'world', label: 'Parent World / System', type: 'text' },
      { name: 'description', label: 'Atmosphere & Vibe', type: 'textarea', aiEnabled: true },
      { name: 'points_of_interest', label: 'Points of Interest & Landmarks', type: 'textarea' },
      { name: 'localRulesHazards', label: 'Local Rules, Security & Hazards', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({ ...formData, computed_at: new Date().toISOString() })
  },
  {
    id: 'philosophy',
    name: 'PHILOSOPHY',
    label: 'Philosophy & Worldview Matrix',
    icon: BookOpen,
    color: '#818cf8',
    theme: 'indigo',
    targetCollection: 'philosophy',
    ingestionKey: 'philosophy',
    description: 'Codify secular civic creeds, Resonance methodologies, cultural worldviews, and interstellar faiths.',
    category: 'Cosmology & Worldbuilding',
    badge: 'Philosophy Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'WorldElementConfigurator',
    defaultValues: {
      name: '',
      origin: '',
      description: '',
      coreDogmaTenets: '',
      practices: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Philosophy / Worldview Name', type: 'text', required: true },
      { name: 'origin', label: 'Origin Polity / Species', type: 'text' },
      { name: 'description', label: 'Overview & Worldview', type: 'textarea', aiEnabled: true },
      { name: 'coreDogmaTenets', label: 'Core Tenets & Resonance Orientation', type: 'textarea' },
      { name: 'practices', label: 'Practices & Observances', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({ ...formData, computed_at: new Date().toISOString() })
  },
  {
    id: 'scene',
    name: 'SCENE',
    label: 'Scene (AIME) Matrix',
    icon: Compass,
    color: '#818cf8',
    theme: 'indigo',
    targetCollection: 'scene',
    ingestionKey: 'scene',
    description: 'Author dramatic AIME scenes, read-aloud hooks, central conflicts, and tactical escalation beats.',
    category: 'Cosmology & Worldbuilding',
    badge: 'Scene Matrix',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent: 'WorldElementConfigurator',
    defaultValues: {
      name: '',
      scene_type: 'Action / Combat',
      dramatic_hook: '',
      setting_location: '',
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Scene Title', type: 'text', required: true },
      { name: 'scene_type', label: 'Scene Type', type: 'select', options: ['Action / Combat', 'Investigation / Clue', 'Social / Intrigue', 'Exploration / Survival', 'Downtime / Recovery', 'Cinematic Revelation'] },
      { name: 'dramatic_hook', label: 'Dramatic Hook / Conflict', type: 'text' },
      { name: 'setting_location', label: 'Location / Setting', type: 'text' },
      { name: 'description', label: 'Scene Beats & Narrative Flow', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Tactical Rules & CR Checks', type: 'textarea' },
      { name: 'note', label: 'Architect Secrets & Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({ ...formData, computed_at: new Date().toISOString() })
  },
  ...[
    { id: 'societies', label: 'Societies Master Matrix' },
    { id: 'society_agriculture', label: 'Society: Agriculture' },
    { id: 'society_architecture', label: 'Society: Architecture' },
    { id: 'society_biotechnology', label: 'Society: Biotechnology' },
    { id: 'society_commerce', label: 'Society: Commerce' },
    { id: 'society_communication', label: 'Society: Communication' },
    { id: 'society_computation', label: 'Society: Computation' },
    { id: 'society_devices', label: 'Society: Devices' },
    { id: 'society_education', label: 'Society: Education' },
    { id: 'society_energy', label: 'Society: Energy' },
    { id: 'society_manufacturing', label: 'Society: Manufacturing' },
    { id: 'society_materials', label: 'Society: Materials' },
    { id: 'society_medicine', label: 'Society: Medicine' },
    { id: 'society_meta_sciences', label: 'Society: Meta Sciences' },
    { id: 'society_science', label: 'Society: Science' },
    { id: 'society_society', label: 'Society & Governance' },
    { id: 'society_synthetic_intelligence', label: 'Synthetic Intelligence' },
    { id: 'society_synthetics', label: 'Society: Synthetics' },
    { id: 'society_transportation', label: 'Society: Transportation' },
    { id: 'society_weaponry', label: 'Society: Weaponry' },
    { id: 'area', label: 'Area Patterns Matrix' },
    { id: 'effect', label: 'Effect Types Matrix' },
    { id: 'range', label: 'Ranges Matrix' },
    { id: 'target', label: 'Target Specifications Matrix' },
    { id: 'critical_effect', label: 'Critical Effects Matrix' },
    { id: 'critical_success_effect', label: 'Critical Success Effects Matrix' },
    { id: 'critical_failure_effect', label: 'Critical Failure Effects Matrix' },
    { id: 'attributes', label: 'Canonical Attributes Matrix' },
    { id: 'Condition', label: 'Tactical Conditions Matrix' },
    { id: 'conditions', label: 'Tactical Conditions Matrix' },
    { id: 'damage_types', label: 'Damage Types Matrix' },
    { id: 'maneuvers', label: 'Combat Maneuvers Matrix' },
    { id: 'disciplines', label: 'Disciplines Matrix' },
    { id: 'prerequisite', label: 'Prerequisites Matrix' },
    { id: 'modifier', label: 'Modifiers Matrix' },
    { id: 'rules', label: 'Core Game Rules Matrix' },
    { id: 'synthesis', label: 'CRISP Visual Synthesis Matrix' },
    { id: 'augmentation_type', label: 'Augmentation Types Matrix' },
    { id: 'body_location', label: 'Body Locations Matrix' },
    { id: 'gear_category', label: 'Gear Categories Matrix' },
    { id: 'availability', label: 'Availability Ratings Matrix' },
    { id: 'creator', label: 'Creators & Manufacturers Matrix' },
    { id: 'design', label: 'Designs & Schematics Matrix' },
    { id: 'component', label: 'Components & Modules Matrix' },
    { id: 'classification', label: 'Classifications Matrix' },
    { id: 'material', label: 'Materials & Composites Matrix' },
    { id: 'resistance', label: 'Resistances & Defenses Matrix' },
    { id: 'mode', label: 'Weapon & Armor Modes Matrix' },
    { id: 'special', label: 'Weapon Specials Matrix' }
  ].map(devDef => ({
    id: devDef.id,
    name: devDef.id.toUpperCase(),
    label: devDef.label,
    icon: Boxes,
    color: '#f59e0b',
    theme: 'amber',
    targetCollection: devDef.id,
    ingestionKey: devDef.id,
    description: `Developer Schema Matrix for ${devDef.label}.`,
    category: 'Developer Reference & Schema',
    badge: 'Dev Schema',
    isProperty: false,
    hasSocketsAndUDU: false,
    hasModifications: false,
    hasDamageOrEffect: false,
    customComponent:
      devDef.id === 'societies' || devDef.id.startsWith('society_')
        ? 'SocietySphereConfigurator'
        : devDef.id === 'disciplines'
          ? 'DisciplineConfigurator'
          : ['Condition', 'conditions', 'damage_types', 'maneuvers', 'rules', 'synthesis'].includes(devDef.id)
            ? 'RuleAndConditionConfigurator'
            : 'DevParameterConfigurator',
    defaultValues: {
      name: '',
      level: 0,
      description: '',
      mechanic: '',
      note: ''
    },
    fields: [
      { name: 'name', label: 'Entry Name', type: 'text', required: true },
      ...(devDef.id.startsWith('society_') ? [{ name: 'level', label: 'Stage Level (0-5)', type: 'number', min: 0, max: 5 }] : []),
      { name: 'description', label: 'Description', type: 'textarea', aiEnabled: true },
      { name: 'mechanic', label: 'Mechanical Rules', type: 'textarea' },
      { name: 'note', label: 'Architect Notes', type: 'textarea' }
    ],
    computedOutputs: [],
    computeOnSave: (formData) => ({ ...formData, computed_at: new Date().toISOString() })
  })),
  {
    id: 'ingestion-engine',
    name: 'DATA INGESTION',
    label: 'Omnicortex Ingestion Engine',
    icon: Database,
    color: '#f59e0b', // Amber
    theme: 'amber',
    viewType: 'dashboard',
    targetCollection: 'compendium',
    ingestionKey: 'species',
    description: 'Bulk parse and inject external markdown data, tables, and raw text into the Omnicortex structured database.',
    category: 'System Reference & Calculators',
    badge: 'Admin Tool',
    customComponent: 'CodexIngestionEngine'
  }
];

export const HARDWARE_MATRIX_IDS = ['architecture', 'armor', 'augmentations', 'equipment', 'mecha', 'weaponry', 'other'];
export const CHARACTER_MATRIX_IDS = ['archetypes', 'occupations', 'origins', 'skills', 'modular-characters', 'companions', 'features', 'traits', 'disadvantages'];
export const BIOLOGICAL_SPECIES_MATRIX_IDS = ['species', 'species_lineage', 'species_type', 'species_size', 'species_movement', 'trait'];
export const PLANETARY_SPECIES_MATRIX_IDS = ['planetary-design', 'world', 'universe', 'setting', 'philosophy', 'scene', 'species', 'factions', 'species_lineage', 'species_type', 'species_size', 'species_movement', 'trait'];
export const META_MATRIX_IDS = ['invocation', 'special_abilities', 'meta-tech'];
export const SYSTEM_MATRIX_IDS = ['scaling', 'economatrix', 'technology'];

// Backwards-compatible aliases
export const ENTITY_MATRIX_IDS = CHARACTER_MATRIX_IDS;
export const WORLD_MATRIX_IDS = PLANETARY_SPECIES_MATRIX_IDS;

export const getMatrixById = (id) => {
  if (!id) return CODEX_MATRICES.find(m => m.id === 'species') || CODEX_MATRICES[0];
  const found = CODEX_MATRICES.find(m => m.id === id);
  if (found) return found;
  return CODEX_MATRICES.find(m => m.id === 'features') || CODEX_MATRICES[0];
};

export const isPropertyMatrix = (matrixId) => {
  const m = getMatrixById(matrixId);
  return Boolean(m?.isProperty);
};

export const hasSocketsAndUDU = (matrixId) => {
  const m = getMatrixById(matrixId);
  return Boolean(m?.hasSocketsAndUDU);
};

export const hasDamageOrEffect = (matrixId) => {
  const m = getMatrixById(matrixId);
  return Boolean(m?.hasDamageOrEffect);
};

export const hasModifications = (matrixId) => {
  const m = getMatrixById(matrixId);
  return Boolean(m?.hasModifications);
};


