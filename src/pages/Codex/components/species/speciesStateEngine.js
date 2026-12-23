import {
  Dna,
  Sparkles,
  ShieldAlert,
  Activity,
  Maximize2,
  BookOpen,
  Scale,
  Zap,
  AlertTriangle,
  Sliders
} from 'lucide-react';
import {
  SPECIES_BUDGET_LEVELS,
  SPECIES_TYPES,
  SPECIES_SIZES,
  SPECIES_MOVEMENT_MODES,
  SPECIES_MOVEMENT_BASE_MODES,
  SPECIES_MOVEMENT_ADJUSTERS,
  SPECIES_TRAITS_BASIC,
  SPECIES_TRAITS_ADVANCED,
  SPECIES_TRAITS_ELITE,
  SPECIES_DISADVANTAGES,
  resolveMovementId
} from '../../../../engines/tangentConstants';
import { ALL_SPECIES_TRAITS, ALL_CANONICAL_TRAITS } from '../../../../data/speciesTraitsData';
import { DEFAULT_FEATURES } from '../../../../data/featuresData';
import { DEFAULT_SPECIES_MOVEMENT, getMovementById, SPECIES_MOVEMENT_PACES } from '../../../../data/speciesMovementData';
import { calculateSpeciesBP, calculateSpeciesCombatModifiers } from '../../../../engines/tangentEntityEngines';
import { evaluateAssetBuildCost } from '../../codexBuildCostValidator';

export const getBasicMovementDescription = (desc) => {
  if (!desc) return '';
  return desc.split(/###|\n\n/)[0].trim();
};

export const getMovementPaces = (mode) => {
  const targetMode = mode.target_mode || mode.type || 'Ground';
  const stages = (SPECIES_MOVEMENT_PACES || []).filter(s => 
    (s.target_mode || '').toLowerCase() === targetMode.toLowerCase()
  );
  if (stages.length > 0) {
    return stages.map(s => {
      const cleanName = s.name.replace(/^[^:]+:\s*/, '').replace(/\s*Pace.*$/, '').trim();
      const multStr = s.multiplier !== undefined ? `${s.multiplier}x` : '1x';
      return { name: cleanName, multiplier: multStr };
    });
  }
  if (targetMode === 'Ground') {
    return [
      { name: 'Walk', multiplier: '1x' },
      { name: 'Jog', multiplier: '2x' },
      { name: 'Run', multiplier: '4x' },
      { name: 'Sprint', multiplier: '6x' },
      { name: 'Crawl', multiplier: '0.5x' },
      { name: 'Slow Crawl', multiplier: '0.25x' }
    ];
  }
  if (targetMode === 'Flying') {
    return [
      { name: 'Cruise', multiplier: '1x' },
      { name: 'Max Flight', multiplier: '2x' },
      { name: 'Hover', multiplier: '0.5x' }
    ];
  }
  if (targetMode === 'Swimming') {
    return [
      { name: 'Surface', multiplier: '1x' },
      { name: 'Submerged Dash', multiplier: '2x' },
      { name: 'Treading', multiplier: '0.5x' }
    ];
  }
  if (targetMode === 'Burrowing') {
    return [
      { name: 'Tunneling', multiplier: '0.5x' },
      { name: 'Excavation', multiplier: '0.19x' }
    ];
  }
  if (targetMode === 'Flicker') {
    return [
      { name: 'Phase Step', multiplier: '1x' },
      { name: 'Rush', multiplier: '2x' }
    ];
  }
  return [{ name: 'Standard', multiplier: '1x' }];
};

const CANONICAL_SPECIES_STIGMAS = [
  { id: 'none', label: 'None (0 CP)', name: 'None', penalty: 0, refund: 0, desc: 'Standard galactic citizen status, baseline societal reaction.' },
  { id: 'minor-xeno', label: 'Minor Xeno (-1)', name: 'Minor Xeno (-1)', penalty: 1, refund: 1, desc: 'Exotic humanoid physiology or uncommon planetary origin.' },
  { id: 'xeno', label: 'Xeno (-2)', name: 'Xeno (-2)', penalty: 2, refund: 2, desc: 'Extraterrestrial non-humanoid form; general cultural distrust.' },
  { id: 'severe-xeno', label: 'Severe Xeno (-4)', name: 'Severe Xeno (-4)', penalty: 4, refund: 4, desc: 'Terrifying or uncanny biology inspiring fear and xenophobia.' },
  { id: 'extreme-xeno', label: 'Extreme Xeno (-6)', name: 'Extreme Xeno (-6)', penalty: 6, refund: 6, desc: 'Incomprehensible alien horror or pariah species reviled across the galaxy.' },
  { id: 'synthetic', label: 'Synthetic (-2)', name: 'Synthetic (-2)', penalty: 2, refund: 2, desc: 'Constructed android, cybernetic intelligence, or machine caste.' },
  { id: 'severe-synthetic', label: 'Severe Synthetic (-4)', name: 'Severe Synthetic (-4)', penalty: 4, refund: 4, desc: 'Unregistered combat chassis or outlawed military autonomous drone.' },
  { id: 'feral', label: 'Feral (-4)', name: 'Feral (-4)', penalty: 4, refund: 4, desc: 'Predatory beast-like temperament; viewed as dangerous and untamed.' },
  { id: 'monstrous', label: 'Monstrous (-4)', name: 'Monstrous (-4)', penalty: 4, refund: 4, desc: 'Horrific or grotesque morphology; feared by civilized populations.' },
  { id: 'monstrous-extreme', label: 'Monstrous Extreme (-6)', name: 'Monstrous Extreme (-6)', penalty: 6, refund: 6, desc: 'Eldritch or nightmarish monstrosity; extreme hostility on sight.' },
  { id: 'shifter', label: 'Shifter (-2)', name: 'Shifter (-2)', penalty: 2, refund: 2, desc: 'Inherent shapeshifter or mimic; constant societal paranoia of deception.' },
  { id: 'dragonkin', label: 'Dragonkin (-4)', name: 'Dragonkin (-4)', penalty: 4, refund: 4, desc: 'Dreaded draconic ancestry and apex predator temperament.' },
  { id: 'fey', label: 'Fey (-2)', name: 'Fey (-2)', penalty: 2, refund: 2, desc: 'Capricious extradimensional trickster legacy; regarded with caution.' },
  { id: 'seclusionist', label: 'Seclusionist (-1)', name: 'Seclusionist (-1)', penalty: 1, refund: 1, desc: 'Cloistered hermit culture or xenophobic isolationist background.' }
];

export const GENETICS_NAV_ITEMS = [
  {
    id: 'chassis',
    name: 'Chassis & Scale',
    shortLabel: 'CHASSIS',
    icon: Dna,
    color: '#38bdf8',
    desc: 'Species Type Chassis, Physical Scale & Combat Modifiers'
  },
  {
    id: 'traits',
    name: 'Species Traits (1, 2 & 4 CP)',
    shortLabel: 'TRAITS',
    icon: Sparkles,
    color: '#c084fc',
    desc: 'Biological Traits: Basic (1 CP), Advanced (2 CP), Elite (4 CP)'
  },
  {
    id: 'attributes',
    name: 'Attributes & Skills',
    shortLabel: 'STATS',
    icon: Activity,
    color: '#34d399',
    desc: 'Biological Attribute Bonuses, Skill Bundles & Specific Aptitudes'
  },
  {
    id: 'features',
    name: 'Granted & Rec. Features',
    shortLabel: 'FEATURES',
    icon: BookOpen,
    color: '#a855f7',
    desc: 'Character Features: Inherent Granted Perks & Recommended Suggestions (0 CP Species Cost)'
  },
  {
    id: 'movement',
    name: 'Movement & Speed',
    shortLabel: 'SPEED',
    icon: Zap,
    color: '#fbbf24',
    desc: 'Locomotion Modes, Speeds & Tactical Terrain Adjusters'
  },
  {
    id: 'stigma',
    name: 'Social Stigma',
    shortLabel: 'STIGMA',
    icon: AlertTriangle,
    color: '#f43f5e',
    desc: 'Prejudices, Cultural Stigmas, Reaction Penalties & CP Rebates'
  },
  {
    id: 'disadvantages',
    name: 'Disadvantages',
    shortLabel: 'FLAWS',
    icon: ShieldAlert,
    color: '#f87171',
    desc: 'Species Disadvantages, Physiological Flaws & CP Refunds'
  },
  {
    id: 'modifiers',
    name: 'Unified Modifiers',
    shortLabel: 'MODS',
    icon: Sliders,
    color: '#60a5fa',
    desc: 'Omnicortex Modifiers Breakdown & Character Point Audit'
  }
];

export const normalizeSpeciesSize = (raw) => {
  if (Array.isArray(raw)) raw = raw[0];
  if (typeof raw === 'object' && raw !== null) raw = raw.name || raw.value || raw.id || '';
  let s = String(raw || 'Medium').trim();
  s = s.replace(/^species_size-/, '').replace(/-/g, ' ');
  const match = Object.keys(SPECIES_SIZES).find(k => k.toLowerCase() === s.toLowerCase());
  return match || 'Medium';
};

export const normalizeSpeciesType = (raw) => {
  if (Array.isArray(raw)) raw = raw[0];
  if (typeof raw === 'object' && raw !== null) raw = raw.name || raw.value || raw.id || '';
  let t = String(raw || 'Humanoid').trim();
  t = t.replace(/^species_type-/, '').replace(/-/g, ' ');
  const match = Object.keys(SPECIES_TYPES).find(k => k.toLowerCase() === t.toLowerCase());
  return match || 'Humanoid';
};

export const normalizeSpeciesBudget = (raw) => {
  if (Array.isArray(raw)) raw = raw[0];
  if (typeof raw === 'object' && raw !== null) raw = raw.name || raw.id || '';
  let b = String(raw || 'Standard').trim();
  const match = Object.keys(SPECIES_BUDGET_LEVELS).find(k => k.toLowerCase() === b.toLowerCase());
  return match || 'Standard';
};

export const isSpeciesTraitIdentifier = (item) => {
  if (!item) return false;
  const str = typeof item === 'object' ? (item.id || item.name || '') : String(item);
  const clean = str.toLowerCase().trim();
  return clean.startsWith('trait-') || clean.includes('traits-') || clean.startsWith('trait_') || clean.includes('trait');
};

const CANONICAL_FEATURE_IDS = new Set([
  ...DEFAULT_FEATURES.map(f => f.id.toLowerCase()),
  'cat_ability_features',
  'cat_all_features',
  'cat_combat_features',
  'cat_discipline_features',
  'cat_general_features',
  'cat_karma_features',
  'cat_skill_features',
  'cat_special_features'
]);
const CANONICAL_FEATURE_NAMES = new Set([
  ...DEFAULT_FEATURES.map(f => f.name.toLowerCase()),
  'ability features',
  'all features',
  'combat features',
  'discipline features',
  'general features',
  'karma features',
  'skill features',
  'special features'
]);

export const isCanonicalFeatureIdentifier = (item) => {
  if (!item) return false;
  const str = typeof item === 'object' ? (item.id || item.name || '') : String(item);
  const clean = str.toLowerCase().trim();
  if (isSpeciesTraitIdentifier(item)) return false;
  return CANONICAL_FEATURE_IDS.has(clean) || 
         CANONICAL_FEATURE_NAMES.has(clean) ||
         CANONICAL_FEATURE_IDS.has(clean.replace(/^feature-/, '')) ||
         CANONICAL_FEATURE_IDS.has(`ability-${clean.replace(/^feature-/, '')}`);
};

export const calculateSpeciesState = (formData = {}) => {
  const selectedType = normalizeSpeciesType(formData.species_type || formData.type);
  const selectedSize = normalizeSpeciesSize(formData.size || formData.species_size);
  const selectedBudget = normalizeSpeciesBudget(formData.budget_level);
  const rawModes = Array.isArray(formData.movement_modes)
    ? formData.movement_modes
    : Array.isArray(formData.movement)
    ? formData.movement
    : (formData.movement && formData.movement !== 'normal' ? [formData.movement] : []);
  const selectedModes = rawModes.filter(Boolean);

  const rawTraits = Array.isArray(formData.traits) && formData.traits.length > 0
    ? formData.traits
    : Array.isArray(formData.trait)
    ? formData.trait
    : [];
  const rawInherentFeatures = Array.isArray(formData.inherent_features) ? formData.inherent_features : [];
  const rawRecommendedFeatures = Array.isArray(formData.recommended_features) ? formData.recommended_features : [];

  // Separate traits from features: legacy traits in inherent_features belong in traits
  const traitsFromInherent = rawInherentFeatures.filter(isSpeciesTraitIdentifier);
  // Only genuine Omnicortex features (from 219 features catalog) are permitted
  const cleanedInherentFeatures = rawInherentFeatures.filter(isCanonicalFeatureIdentifier);
  const cleanedRecommendedFeatures = rawRecommendedFeatures.filter(isCanonicalFeatureIdentifier);

  // Merge traits
  const selectedTraits = [...rawTraits];
  traitsFromInherent.forEach(t => {
    const tId = typeof t === 'object' ? (t.id || t.name) : t;
    if (!selectedTraits.some(existing => (typeof existing === 'object' ? (existing.id || existing.name) : existing) === tId)) {
      selectedTraits.push(t);
    }
  });

  const selectedDisadvantages = Array.isArray(formData.disadvantages) && formData.disadvantages.length > 0
    ? formData.disadvantages
    : (Array.isArray(formData.hindrances) ? formData.hindrances : []);
  const selectedStigma = typeof formData.social_stigma === 'string'
    ? formData.social_stigma
    : typeof formData.stigma === 'string'
    ? formData.stigma
    : Array.isArray(formData.social_stigma)
    ? formData.social_stigma.join(', ')
    : Array.isArray(formData.stigma)
    ? formData.stigma.join(', ')
    : 'None';

  const base = {
    str: Number(formData.bonus_str || formData.attributes?.str || 0),
    agi: Number(formData.bonus_agi || formData.attributes?.agi || 0),
    sta: Number(formData.bonus_sta || formData.attributes?.sta || 0),
    int: Number(formData.bonus_int || formData.attributes?.int || 0),
    wis: Number(formData.bonus_wis || formData.attributes?.wis || 0),
    cha: Number(formData.bonus_cha || formData.attributes?.cha || 0)
  };
  const modsList = Array.isArray(formData.modifiers) ? formData.modifiers : [];
  const rawAttrMods = (Array.isArray(formData.attribute_modifiers) && formData.attribute_modifiers.length > 0)
    ? formData.attribute_modifiers
    : (Array.isArray(formData.inherent_attribute_modifiers) && formData.inherent_attribute_modifiers.length > 0)
    ? formData.inherent_attribute_modifiers
    : modsList.filter(m => m && m.type === 'attribute' && m.mode === 'inherent');
  if (Array.isArray(rawAttrMods)) {
    rawAttrMods.forEach(mod => {
      const attr = String(mod.attribute || mod.target || '').toLowerCase();
      const bonus = Number(mod.bonus ?? mod.value ?? 0);
      if (attr.startsWith('str') && !base.str) base.str = bonus;
      else if ((attr.startsWith('agi') || attr.startsWith('dex')) && !base.agi) base.agi = bonus;
      else if ((attr.startsWith('sta') || attr.startsWith('con')) && !base.sta) base.sta = bonus;
      else if (attr.startsWith('int') && !base.int) base.int = bonus;
      else if (attr.startsWith('wis') && !base.wis) base.wis = bonus;
      else if (attr.startsWith('cha') && !base.cha) base.cha = bonus;
    });
  }

  const modAttrPool = modsList
    .filter(m => m && m.type === 'attribute' && m.mode === 'bonus_pool')
    .reduce((sum, m) => sum + Number(m.value ?? m.bonus ?? 0), 0);
  const bonusAttributePoints = Number(formData.bonus_attribute_points ?? (modAttrPool > 0 ? modAttrPool : 0)) || 0;

  const modSkillPool = modsList
    .filter(m => m && m.type === 'skill' && m.mode === 'bonus_pool')
    .reduce((sum, m) => sum + Number(m.value ?? m.bonus ?? 0), 0);
  const rawBonusSkills = Number(formData.bonus_skills ?? formData.bonus_skill_points ?? (modSkillPool > 0 ? modSkillPool : 0)) || 0;
  const skillBundles = (formData.skill_bundles !== undefined && formData.skill_bundles !== 0)
    ? Number(formData.skill_bundles)
    : Math.floor(rawBonusSkills / 5);

  const modFeaturePool = modsList
    .filter(m => m && m.type === 'feature' && m.mode === 'bonus_pool')
    .reduce((sum, m) => sum + Number(m.value ?? m.bonus ?? 0), 0);
  const bonusFeatures = Number(formData.bonus_features ?? (modFeaturePool > 0 ? modFeaturePool : 0)) || 0;

  const bpData = calculateSpeciesBP({
    type: selectedType,
    size: selectedSize,
    movementModes: selectedModes,
    attributes: base,
    bonus_attribute_points: bonusAttributePoints,
    skillBundles,
    bonus_skills: rawBonusSkills || (skillBundles * 5),
    traits: selectedTraits,
    inherent_features: cleanedInherentFeatures,
    bonus_features: bonusFeatures,
    disadvantages: selectedDisadvantages,
    budgetLevel: selectedBudget,
    social_stigma: selectedStigma,
    stigma: selectedStigma,
    modifiers: modsList
  });

  return {
    selectedType,
    selectedSize,
    selectedBudget,
    selectedModes,
    selectedTraits,
    cleanedInherentFeatures,
    cleanedRecommendedFeatures,
    traitsFromInherent,
    selectedDisadvantages,
    selectedStigma,
    attributes: base,
    bonusAttributePoints,
    skillBundles,
    bonusFeatures,
    bpData
  };
};

export { CANONICAL_SPECIES_STIGMAS, CANONICAL_FEATURE_IDS, CANONICAL_FEATURE_NAMES };
