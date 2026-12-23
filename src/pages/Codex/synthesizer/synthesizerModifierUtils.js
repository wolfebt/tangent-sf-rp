const DEFAULT_CURATED_SPECIES_TRAIT_IDS = [
  'trait-low-light-vision',
  'trait-dark-sight',
  'trait-natural-armor',
  'trait-exoskeleton-light',
  'trait-natural-weapons',
  'trait-quick',
  'trait-climber',
  'trait-amphibious',
  'trait-prehensile-tail',
  'trait-additional-limbs',
  'trait-mind-speech',
  'trait-awakened-psychic',
  'trait-camouflage',
  'trait-active-camouflage',
  'trait-flight',
  'trait-regeneration',
  'trait-hardy',
  'trait-g-force-immunity'
];

const CANONICAL_ATTRIBUTES = [
  'Strength',
  'Agility',
  'Stamina',
  'Intellect',
  'Wisdom',
  'Charisma',
  'Might',
  'Reflex',
  'Fortitude',
  'Logic',
  'Will',
  'Etiquette'
];

const CANONICAL_DR_TARGETS = [
  'Natural Armor DR',
  'Kinetic / Ballistic DR',
  'Energy / Thermal DR',
  'Chitinous Carapace DR',
  'Subdermal Plating DR',
  'Environmental / Radiation DR'
];

const CANONICAL_SPEED_TARGETS = [
  'Base Land Speed (ft)',
  'Climb Speed (ft)',
  'Swim Speed (ft)',
  'Fly Speed (ft)',
  'Burrow Speed (ft)',
  'Zero-G Maneuver Speed (ft)'
];

const CANONICAL_COMBAT_TARGETS = [
  'Initiative',
  'Defense (Dodge)',
  'Melee Attack',
  'Ranged Attack',
  'Natural Weapon Damage',
  'Melee Reach (ft)',
  'Stability',
  'Vitality',
  'Health',
  'Structure Points (SP)',
  'Resolve'
];

const CANONICAL_RESISTANCE_TARGETS = [
  'Poison & Toxin Save',
  'Disease & Pathogen Save',
  'Vacuum / Decompression',
  'Extreme Heat / Cold',
  'High-G Acceleration',
  'Psionic / Mind Shield',
  'Ion / EMP Resistance'
];

const MODIFIER_TYPE_OPTIONS = [
  { value: 'trait_default', label: 'Trait Built-In Mechanic' },
  { value: 'attribute', label: 'Attribute Mod (5 CP / +1)' },
  { value: 'skill', label: 'Skill Bonus (1 CP / +1)' },
  { value: 'armor_dr', label: 'Natural Armor / DR (+1 CP / DR)' },
  { value: 'speed', label: 'Speed / Movement (+1 CP / 5ft)' },
  { value: 'combat', label: 'Combat / Stat Bonus' },
  { value: 'resistance', label: 'Resistance / Save Bonus' },
  { value: 'custom', label: 'Custom Modifier / Rule' }
];

const PILLAR_TRAIT_META = {
  factions: {
    singularLabel: 'Faction Trait',
    pluralLabel: 'Faction Traits',
    traitType: 'Faction Trait',
    panelTitle: 'Selectable Faction Traits & Polity Perks',
    panelSubtitle:
      'Curate canonical 1-CP Faction Traits available to operatives and citizens of this polity (plus optional custom polity perks)',
    catalogTitle: 'Canonical Faction Traits Catalog',
    autoLoadLabel: '+ Load Matching Faction Traits',
    autoLoadTitle: 'Automatically select canonical Faction Traits matching your polity concept',
    searchPlaceholder: 'Search Faction Traits (e.g. Federal Authority, Solar Aura, Shadowmeld)...',
    customPlaceholder: 'Custom Faction Trait name (e.g. Syndicate Clearance, Fleet Birthright)...',
    selectionRuleHint: 'Operatives may purchase Faction Traits (1 CP each)'
  },
  origins: {
    singularLabel: 'Origin Trait',
    pluralLabel: 'Origin Traits',
    traitType: 'Origin Trait',
    panelTitle: 'Selectable Origin & Homeworld Traits',
    panelSubtitle:
      'Curate canonical 1-CP Origin Traits shaped by this habitat (characters choose 2 free at creation, +1 CP for extras)',
    catalogTitle: 'Canonical Origin Traits Catalog',
    autoLoadLabel: '+ Load Matching Origin Traits',
    autoLoadTitle: 'Automatically select canonical Origin Traits matching your habitat concept',
    searchPlaceholder: 'Search Origin Traits (e.g. Zero-G Acclimation, Urban Survival)...',
    customPlaceholder: 'Custom Origin Trait name (e.g. High-G Bone Density, Reef Navigator)...',
    selectionRuleHint: '2 Free Origin Traits at creation (+1 CP for extras)'
  },
  occupations: {
    singularLabel: 'Occupational Trait',
    pluralLabel: 'Occupational Traits',
    traitType: 'Occupational Trait',
    panelTitle: 'Selectable Occupational & Guild Traits',
    panelSubtitle:
      'Curate canonical 1-CP Occupational Traits conferred by this career (characters choose 2 free at creation, +1 CP for extras)',
    catalogTitle: 'Canonical Occupational Traits Catalog',
    autoLoadLabel: '+ Load Matching Occupational Traits',
    autoLoadTitle: 'Automatically select canonical Occupational Traits matching your career concept',
    searchPlaceholder: 'Search Occupational Traits (e.g. Trade Tools, High Pay, Hacking)...',
    customPlaceholder: 'Custom Occupational Trait name (e.g. Licensed Trauma Surgeon)...',
    selectionRuleHint: '2 Free Occupational Traits at creation (+1 CP for extras)'
  },
  archetypes: {
    singularLabel: 'Signature Archetype Trait',
    pluralLabel: 'Archetype Signature Traits',
    traitType: 'Archetype Trait',
    panelTitle: 'Archetype Signature Traits (80 CP Chassis)',
    panelSubtitle:
      'Select canonical 1-CP Signature Traits embedded in this 80 CP Persona Chassis (standard allocation: 2 Signature Traits = 2 CP)',
    catalogTitle: 'Canonical Archetype Signature Traits Catalog',
    autoLoadLabel: '+ Load Matching Signature Traits',
    autoLoadTitle: 'Automatically select Signature Archetype Traits matching your persona concept',
    searchPlaceholder: 'Search Archetype Traits (e.g. Infiltrator, Master of Logistics)...',
    customPlaceholder: 'Custom Signature Trait name (e.g. Breach Anchor, Tactical Broker)...',
    selectionRuleHint: 'Standard 80 CP Chassis includes 2 Signature Traits (2 CP)'
  }
};

const AXIS_CUSTOM_PLACEHOLDERS = {
  morphology:
    'Custom Morphology & Form (e.g., Bioluminescent Medusoid Symbiote, Hex-Limbed Mantid)...',
  genesis:
    'Custom Genesis & Biome (e.g., Sub-Glacial Hydrothermal Vent, Dyson Swarm Habitat)...',
  role:
    'Custom Tactical & Social Role (e.g., Astral Navigator Caste, Bio-Alchemical Medic)...',
  trait_system:
    'Custom Biological System (e.g., Magnetoreceptive Pineal Organ, Bio-Plasma Gland)...',
  trait_trigger:
    'Custom Activation & Trigger (e.g., Zero-G Freefall Reflex, Adrenaline Threshold)...',
  trait_effect:
    'Custom Mechanical Effect (e.g., +2 Initiative & Thermal Cloaking, Regenerate 2 HP/rd)...'
};

const classifySpeciesTraitDomain = (trait) => {
  const text = `${trait.id || ''} ${trait.name || ''} ${trait.mechanic || ''} ${trait.description || ''} ${trait.classification || ''}`.toLowerCase();
  const domains = new Set();

  if (
    /vision|sight|sense|scent|hearing|blind|thermal|ether|telepath|mind|psychic|awakened|hive|memory|linguist|sleepless|psionic/.test(
      text
    )
  ) {
    domains.add('sensory_psi');
  }
  if (
    /armor|exoskeleton|carapace|dr\b|damage reduction|weapon|claw|fang|bite|venom|toxin|toxic|breath|brutal|frenzy|charge|grapple|constriction|regen|fast heal|hardy|resistant|immunity|skeletal/.test(
      text
    )
  ) {
    domains.add('combat_armor');
  }
  if (
    /flight|fly|wing|patagia|climb|swim|amphibious|aquatic|quadruped|hexapedal|digitigrade|runner|quick|leaper|limb|appendage|tail|alter form|alternate form|bodyform|chameleon|camouflage|stealth|silent/.test(
      text
    )
  ) {
    domains.add('mobility_form');
  }

  return domains;
};

const parseCpFromOptionString = (str) => {
  if (!str || typeof str !== 'string') return 0;
  const match = str.match(/\(([+-]?\d+)\s*CP\)/i);
  return match ? Number(match[1]) || 0 : 0;
};

const getDefaultTargetsForModType = (modType, skillNames = []) => {
  switch (modType) {
    case 'attribute':
      return CANONICAL_ATTRIBUTES;
    case 'skill':
      return skillNames.length > 0 ? skillNames : ['Perception', 'Stealth', 'Athletics', 'Survival'];
    case 'armor_dr':
      return CANONICAL_DR_TARGETS;
    case 'speed':
      return CANONICAL_SPEED_TARGETS;
    case 'combat':
      return CANONICAL_COMBAT_TARGETS;
    case 'resistance':
      return CANONICAL_RESISTANCE_TARGETS;
    default:
      return [];
  }
};

// Inspect a canonical Cortex Trait or Flaw to infer its default adjoining modifier fields
const inferTraitAdjoiningModifier = (trait) => {
  if (!trait) {
    return {
      modType: 'trait_default',
      modTarget: '',
      modValue: '',
      modNotes: '',
      intrinsicModType: 'trait_default',
      intrinsicModValue: 0
    };
  }

  const firstMod = Array.isArray(trait.modifiers) && trait.modifiers.length > 0 ? trait.modifiers[0] : null;
  const mech = (trait.mechanic || '').toString();

  if (firstMod) {
    const rawTarget = String(firstMod.target || '').trim();
    const rawType = String(firstMod.type || '').toLowerCase();
    const numVal = Number(firstMod.value);
    const val = Number.isFinite(numVal) ? numVal : 1;

    const matchedAttr = CANONICAL_ATTRIBUTES.find(
      (a) => a.toLowerCase() === rawTarget.toLowerCase()
    );
    if (matchedAttr || rawType === 'attribute') {
      const targetAttr = matchedAttr || CANONICAL_ATTRIBUTES[0];
      return {
        modType: 'attribute',
        modTarget: targetAttr,
        modValue: val,
        modNotes: firstMod.description || mech,
        intrinsicModType: 'attribute',
        intrinsicModValue: val
      };
    }

    if (rawType === 'skill' || ALL_CANONICAL_SKILLS.some((s) => s.name.toLowerCase() === rawTarget.toLowerCase())) {
      const matchedSkill =
        ALL_CANONICAL_SKILLS.find((s) => s.name.toLowerCase() === rawTarget.toLowerCase())?.name ||
        rawTarget ||
        'Perception';
      return {
        modType: 'skill',
        modTarget: matchedSkill,
        modValue: val,
        modNotes: firstMod.description || mech,
        intrinsicModType: 'skill',
        intrinsicModValue: val
      };
    }

    if (/dr|armor|carapace|exoskeleton/i.test(rawTarget) || /dr|armor/i.test(rawType)) {
      return {
        modType: 'armor_dr',
        modTarget: 'Natural Armor DR',
        modValue: val,
        modNotes: firstMod.description || mech,
        intrinsicModType: 'armor_dr',
        intrinsicModValue: val
      };
    }

    if (/speed|move|fly|swim|climb/i.test(rawTarget)) {
      const targetSpeed = /fly/i.test(rawTarget)
        ? 'Fly Speed (ft)'
        : /swim/i.test(rawTarget)
          ? 'Swim Speed (ft)'
          : /climb/i.test(rawTarget)
            ? 'Climb Speed (ft)'
            : 'Base Land Speed (ft)';
      return {
        modType: 'speed',
        modTarget: targetSpeed,
        modValue: val,
        modNotes: firstMod.description || mech,
        intrinsicModType: 'speed',
        intrinsicModValue: val
      };
    }
  }

  // Fallback heuristics from trait mechanic string
  const drMatch = mech.match(/(?:DR\s*\+?(\d+)|\+(\d+)\s*(?:natural\s*)?DR)/i);
  if (drMatch) {
    const v = Number(drMatch[1] || drMatch[2]) || 1;
    return {
      modType: 'armor_dr',
      modTarget: 'Natural Armor DR',
      modValue: v,
      modNotes: mech,
      intrinsicModType: 'armor_dr',
      intrinsicModValue: v
    };
  }

  const speedMatch = mech.match(/\+(\d+)\s*ft/i);
  if (speedMatch) {
    const v = Number(speedMatch[1]) || 5;
    return {
      modType: 'speed',
      modTarget: 'Base Land Speed (ft)',
      modValue: v,
      modNotes: mech,
      intrinsicModType: 'speed',
      intrinsicModValue: v
    };
  }

  const bonusMatch = mech.match(/([+-]\d+)\s+(?:bonus\s+)?(?:to|on)\s+([A-Za-z\s/]+)/i);
  if (bonusMatch) {
    const v = Number(bonusMatch[1]) || 1;
    const targetPhrase = bonusMatch[2].trim();
    const matchedSkill = ALL_CANONICAL_SKILLS.find((s) =>
      targetPhrase.toLowerCase().includes(s.name.toLowerCase())
    );
    if (matchedSkill) {
      return {
        modType: 'skill',
        modTarget: matchedSkill.name,
        modValue: v,
        modNotes: mech,
        intrinsicModType: 'skill',
        intrinsicModValue: v
      };
    }
    return {
      modType: 'combat',
      modTarget: targetPhrase.slice(0, 36),
      modValue: v,
      modNotes: mech,
      intrinsicModType: 'combat',
      intrinsicModValue: v
    };
  }

  return {
    modType: 'trait_default',
    modTarget: trait.classification || 'Innate Adaptation',
    modValue: '',
    modNotes: mech,
    intrinsicModType: 'trait_default',
    intrinsicModValue: 0
  };
};

let adjustmentRowCounter = 1;
const createBlankAdjustmentRow = (overrides = {}) => ({
  rowId: `adj_row_${Date.now()}_${adjustmentRowCounter++}`,
  sourceType: 'cortex_trait', // 'cortex_trait' | 'cortex_flaw' | 'custom_trait' | 'standalone_mod'
  traitId: '',
  customName: '',
  tier: 'Basic',
  choiceValue: '',
  modType: 'trait_default',
  modTarget: '',
  modValue: '',
  modNotes: '',
  intrinsicModType: 'trait_default',
  intrinsicModValue: 0,
  customCp: null,
  ...overrides
});

export {
  DEFAULT_CURATED_SPECIES_TRAIT_IDS,
  CANONICAL_ATTRIBUTES,
  CANONICAL_DR_TARGETS,
  CANONICAL_SPEED_TARGETS,
  CANONICAL_COMBAT_TARGETS,
  CANONICAL_RESISTANCE_TARGETS,
  MODIFIER_TYPE_OPTIONS,
  PILLAR_TRAIT_META,
  AXIS_CUSTOM_PLACEHOLDERS,
  classifySpeciesTraitDomain,
  parseCpFromOptionString,
  getDefaultTargetsForModType,
  inferTraitAdjoiningModifier,
  createBlankAdjustmentRow
};
