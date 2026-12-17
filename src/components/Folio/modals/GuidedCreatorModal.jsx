import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useFolio } from '../../../context/FolioContext';
import { useAuth } from '../../../context/AuthContext';
import { useDBM } from '../../../context/DBMContext';
import { showToast } from '../../../context/ToastContext';
import { db } from '../../../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { 
  X, ChevronRight, ChevronLeft, Check, Search, Shield, Target, User, Sparkles, BookOpen, 
  Layers, Plus, Compass, Dna, Bot, RefreshCw, Wand2, ArrowRight, Zap,
  Briefcase, Sword, Package, Boxes, Scale, Trash2, Minus, Building2,
  Tag, AlertTriangle, Info, CheckCircle2, Sliders, HelpCircle, Cloud, CloudOff
} from 'lucide-react';
import { DEFAULT_SKILLS, resolveCanonicalOrCortexSkill, resolveAllCortexSkillsFromSpec, BANNED_SKILL_CATEGORY_TOKENS } from '../../../data/skillsData';
import { DEFAULT_FEATURES, FEATURE_CATEGORIES, getEnrichedFeatureData } from '../../../data/featuresData';
import { ALL_CANONICAL_TRAITS, getEnrichedTraitData } from '../../../data/speciesTraitsData';
import { DEFAULT_ARCHETYPES, ARCHETYPE_SPHERES, getGroupedArchetypes } from '../../../data/archetypesData';
import { DEFAULT_SPECIES, SPECIES_LINEAGES, resolveSpeciesLineageName, doesSpeciesMatchLineage } from '../../../data/speciesData';
import { DEFAULT_ORIGINS } from '../../../data/originsData';
import { DEFAULT_FACTIONS } from '../../../data/factionsData';
import { DEFAULT_OCCUPATIONS, COMMON_OCCUPATIONAL_TRAITS } from '../../../data/occupationsData';
import { DEFAULT_WEAPONRY } from '../../../data/weaponryData';
import { DEFAULT_ARMORING } from '../../../data/armoringData';
import { DEFAULT_GEAR } from '../../../data/gearData';
import { DEFAULT_MECHA } from '../../../data/mechaData';
import { DEFAULT_ARCHITECTURE } from '../../../data/architectureData';
import { DEFAULT_OTHER_PROPERTY } from '../../../data/otherPropertyData';
import { scaleCarryingCapacity } from '../../../engines/tangentScalingEngine';
import {
  synthesizeCharacterWithBastion,
  calculateRulesLedger,
  getArchetypeRecommendations,
  getSpeciesRecommendations,
  getFactionRecommendations,
  getOriginRecommendations,
  getOccupationRecommendations
} from '../../../services/bastionCharacterEngine';
import {
  resolveIdentityPillarsSettingLevels,
  syncIdentitySettingLevels,
  parseSettingLevel,
  applyGuidedDraftPillarChange,
  applyGuidedArchetypeChassis,
  reconcileCharacterSkillRanks,
  findCanonicalCatalogItem
} from '../../../engines/tangentIdentityEngine';
import {
  AttributePoolPulldown,
  FeatureMultiselectPulldown,
  TraitMultiselectPulldown,
  SkillPoolRankPulldown,
  expandSkillGroupPatterns
} from '../shared/IdentityPoolPulldown';
import { SortablePillarList, formatNonBaselineTierTags } from '../shared/SortablePillarList';
import {
  formatHeightWithConversion,
  getHeightConversion,
  formatWeightWithConversion,
  getWeightConversion
} from '../../../engines/tangentMeasurementEngine';
import { 
  calculateCreditValue, 
  calculateDCFromCredits, 
  resolveItemCostDC 
} from '../../../engines/tangentEconEngine';
import {
  formatSpeciesTrait,
  getInherentSpeciesTraits,
  normalizeTraitLookupKey,
  cleanTraitDescriptionText,
  isCorruptedTraitDescription,
  isGeneratedTraitId
} from '../../../utils/speciesDisplayUtils';
import { getEffectiveUserHandle } from '../../../utils/personaValidationUtils';

/**
 * Normalizes input list into an array of clean string labels.
 */
const normalizeChipList = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) {
    return val.map(item => (typeof item === 'object' && item !== null ? (item.name || item.title || item.id || `TL ${item.level ?? item.tl}`) : String(item))).filter(Boolean);
  }
  if (typeof val === 'number') return [`${val}`];
  if (typeof val === 'string') return val.split(/[,;\n]+/).map(s => s.trim()).filter(Boolean);
  return [];
};

/**
 * Checks if any positive keywords resonate with the character concept / persona draft.
 */
const getResonantKeywords = (itemKeywords, draft = {}) => {
  const kwList = normalizeChipList(itemKeywords);
  if (kwList.length === 0) return [];
  const textPool = [
    draft['char-concept'],
    draft['char-archetype'],
    draft['char-species'],
    draft['char-origin'],
    draft['char-secondary-origin'],
    draft['char-faction'],
    draft['char-occu'],
    draft['char-secondary-occu'],
    draft.role,
    draft.summary
  ].filter(Boolean).join(' ').toLowerCase();

  return kwList.filter(kw => {
    const k = kw.toLowerCase().trim();
    return k.length > 2 && textPool.includes(k);
  });
};

/**
 * Checks if any negative keywords / railguards clash with the character concept / persona draft.
 */
const getRailguardConflicts = (itemNegativeKeywords, draft = {}) => {
  const negList = normalizeChipList(itemNegativeKeywords);
  if (negList.length === 0) return [];
  const textPool = [
    draft['char-concept'],
    draft['char-archetype'],
    draft['char-species'],
    draft['char-origin'],
    draft['char-secondary-origin'],
    draft['char-faction'],
    draft['char-occu'],
    draft['char-secondary-occu'],
    draft.role
  ].filter(Boolean).join(' ').toLowerCase();

  return negList.filter(nk => {
    const k = nk.toLowerCase().trim();
    return k.length > 2 && textPool.includes(k);
  });
};

const getSpeciesAttrModifier = (sp, attrName) => {
  if (!sp) return 0;
  if (Array.isArray(sp.inherent_attribute_modifiers)) {
    const found = sp.inherent_attribute_modifiers.find(m => {
      const a = (m.attribute || m.name || '').toLowerCase();
      return a.startsWith(attrName.toLowerCase().substring(0, 3));
    });
    if (found) return found.bonus ?? found.value ?? 0;
  }
  return sp[`${attrName}_modifier`] || sp[`${attrName}_mod`] || 0;
};

const mapAttrToDraftKey = (attrName) => {
  if (!attrName) return null;
  const lower = attrName.toLowerCase().trim();
  if (lower.includes('strength') || lower.includes('might')) return 'strength';
  if (lower.includes('agility') || lower.includes('reflex')) return 'agility';
  if (lower.includes('stamina') || lower.includes('constitution') || lower.includes('fortitude')) return 'stamina';
  if (lower.includes('intellect') || lower.includes('logic') || lower.includes('technology') || lower.includes('history')) return 'intellect';
  if (lower.includes('wisdom') || lower.includes('will') || lower.includes('insight') || lower.includes('spirit') || lower.includes('perception')) return 'wisdom';
  if (lower.includes('charisma') || lower.includes('etiquette') || lower.includes('social')) return 'charisma';
  return null;
};

const extractNameList = (raw) => {
  if (!raw) return [];
  const list = Array.isArray(raw) ? raw : [raw];
  return list.map(item => {
    if (typeof item === 'object' && item !== null) {
      return item.name || item.title || item.skill || item.id || '';
    }
    return String(item);
  }).filter(Boolean);
};

const STEPS = [
  { id: 'concept', title: 'Concept & Identity', desc: 'Basic Biography' },
  { id: 'species', title: 'Species', desc: 'Biological Traits' },
  { id: 'origin', title: 'Origin & Faction', desc: 'Background & Affiliation' },
  { id: 'occupation', title: 'Occupation', desc: 'Career & Training' },
  { id: 'attributes', title: 'Core Stats', desc: 'Physical & Mental Aptitude' },
  { id: 'tech', title: 'Setting Tiers', desc: 'Tech Level & Meta Level' },
  { id: 'traits-features', title: 'Traits & Features', desc: 'Background & General Allocations' },
  { id: 'skills', title: 'Skills', desc: 'Background Packages & Point Buy' },
  { id: 'property', title: 'Property', desc: 'Weaponry, Armoring & Gear' },
  { id: 'review', title: 'Review', desc: 'Final Check' }
];

const INITIAL_DRAFT = {
  'char-name': '',
  'char-concept': '',
  'char-archetype': '',
  'char-species': '',
  'char-origin': '',
  'char-secondary-origin': '',
  'char-faction': '',
  'char-occu': '',
  'char-secondary-occu': '',
  'char-age': '',
  'char-gender': '',
  'char-height': '',
  'char-weight': '',
  'char-style': '',
  'char-motive': '',
  role: '',
  summary: '',
  backstory: '',
  strength: 0,
  agility: 0,
  stamina: 0,
  intellect: 0,
  wisdom: 0,
  charisma: 0,
  technologyLevel: 3, // Default is TL3 (0 CP)
  metaLevel: 3, // Default is ML3 (0 CP)
  baseTechLevel: 3,
  baseMetaLevel: 3,
  skills: [],
  traits: [],
  features: [],
  weapons: [],
  armor: [],
  gear: [],
  mecha: [],
  architecture: [],
  other: [],
  notes: [],
  archetypeAllocations: { attributes: {}, skills: {}, traits: [], features: [] },
  speciesAllocations: { skills: {}, traits: [], features: [], attributes: {} },
  originAllocations: { skills: {}, traits: [], features: [] },
  factionAllocations: { skills: {}, traits: [], features: [] },
  occuAllocations: { skills: {}, traits: [], features: [] },
  generalAllocations: { skills: {}, traits: [], features: [] }
};

const guidedCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/**
 * Merges canonical default pillar entries with optional cloud/DBM records and removes duplicate
 * entries that share the same canonical ID or normalized display name, returning an alphabetically
 * sorted catalog.
 */
export const mergeAndDeduplicateCatalog = (defaultItems = [], cloudItems = [], options = {}) => {
  const { preferIncomingName = false } = options || {};
  const byNormName = new Map();
  const byId = new Map();
  const entries = new Set();

  const normalizeNameKey = (item) => {
    if (!item || typeof item !== 'object') return '';
    return String(item.name || item.title || item.id || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  };

  const getItemIds = (item) =>
    [item?.id, item?.v6_id, item?.v5_id]
      .filter(Boolean)
      .map(v => String(v).trim().toLowerCase());

  const isNonEmptyValue = (val) => {
    if (Array.isArray(val)) return val.length > 0;
    if (val === undefined || val === null || val === '') return false;
    return true;
  };

  const mergeEntry = (item, isCloud = false) => {
    if (!item || typeof item !== 'object' || item.status === 'deprecated_v5') return;
    const key = normalizeNameKey(item);
    const itemIds = getItemIds(item);
    if (!key && itemIds.length === 0) return;

    let existing = (key ? byNormName.get(key) : null) || null;
    if (!existing) {
      for (const idKey of itemIds) {
        if (byId.has(idKey)) {
          existing = byId.get(idKey);
          break;
        }
      }
    }

    if (!existing) {
      const created = {
        ...item,
        name: String(item.name || item.title || item.id || '').trim()
      };
      entries.add(created);
      if (key) byNormName.set(key, created);
      itemIds.forEach(idKey => byId.set(idKey, created));
      return;
    }

    const merged = { ...existing, ...item };
    const preserveIfEmptyFields = [
      'professional_skills',
      'society_skills',
      'skill_package',
      'skills',
      'recommended_skills',
      'traits',
      'trait',
      'features',
      'bonus_features',
      'benefits',
      'essential_skills',
      'signature_traits',
      'inherent_attribute_modifiers',
      'tech_level',
      'meta_level',
      'description'
    ];
    preserveIfEmptyFields.forEach((field) => {
      if (!isNonEmptyValue(merged[field]) && isNonEmptyValue(existing[field])) {
        merged[field] = existing[field];
      }
    });
    merged.name = (preferIncomingName && isCloud)
      ? String(item.name || item.title || existing.name || existing.title || '').trim()
      : String(existing.name || existing.title || item.name || item.title || '').trim();
    if (!merged.id && existing.id) merged.id = existing.id;
    if (!isCloud && existing.id && !merged.id) merged.id = existing.id;

    entries.delete(existing);
    entries.add(merged);
    if (key) byNormName.set(key, merged);
    const prevKey = normalizeNameKey(existing);
    if (prevKey) byNormName.set(prevKey, merged);
    const mergedNormKey = normalizeNameKey(merged);
    if (mergedNormKey) byNormName.set(mergedNormKey, merged);
    getItemIds(existing).forEach(idKey => byId.set(idKey, merged));
    getItemIds(merged).forEach(idKey => byId.set(idKey, merged));
  };

  (Array.isArray(defaultItems) ? defaultItems : []).forEach(item => mergeEntry(item, false));
  (Array.isArray(cloudItems) ? cloudItems : []).forEach(item => mergeEntry(item, true));

  return Array.from(entries).sort((a, b) =>
    guidedCollator.compare(a.name || a.title || a.id || '', b.name || b.title || b.id || '')
  );
};

// Flatten canonical skills with structured category names
const ALL_CANONICAL_SKILLS = Object.entries(DEFAULT_SKILLS).flatMap(([groupKey, groupList]) =>
  groupList.flatMap(subgroup =>
    subgroup.skills.map(s => ({
      ...s,
      group: groupKey,
      subcategory: subgroup.title || 'General',
      category: subgroup.title || groupKey
    }))
  )
);

// Fallback collections fetcher with multi-path resilience
const fetchCollectionWithFallback = async (primaryPath, fallbackPath) => {
  try {
    const qSnap = await getDocs(collection(db, primaryPath));
    if (!qSnap.empty) {
      const items = [];
      qSnap.forEach(d => items.push({ id: d.id, ...d.data() }));
      return items;
    }
  } catch (e) {
    // Primary path query failed, try fallback
  }

  if (fallbackPath) {
    try {
      const qSnap = await getDocs(collection(db, fallbackPath));
      if (!qSnap.empty) {
        const items = [];
        qSnap.forEach(d => items.push({ id: d.id, ...d.data() }));
        return items;
      }
    } catch (e) {
      // Fallback query failed
    }
  }
  return [];
};

const GuidedCreatorModal = ({ isOpen, onClose, onCharacterCreated }) => {
  const { applyGuidedCharacter } = useFolio();
  const { currentUser, userHandle, loginWithGoogle } = useAuth();
  const dbm = useDBM();
  const hasLiveDbmData = Boolean(
    dbm?.dbData &&
    Array.isArray(dbm.dbData.species) &&
    dbm.dbData.species.length > 0
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [draft, setDraft] = useState(INITIAL_DRAFT);
  const [bpRemaining, setBpRemaining] = useState(150);
  const [isFinalizing, setIsFinalizing] = useState(false);

  // BASTION Auto-Synthesizer state
  const [bastionPrompt, setBastionPrompt] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [bastionSynthesisReport, setBastionSynthesisReport] = useState(null);
  const [bastionNotice, setBastionNotice] = useState(null);
  
  // Search & Filter state
  const [skillSearchQuery, setSkillSearchQuery] = useState('');
  const [featureSearchQuery, setFeatureSearchQuery] = useState('');
  const [featureCategoryFilter, setFeatureCategoryFilter] = useState('All');
  const [speciesLineageFilter, setSpeciesLineageFilter] = useState('All');
  const [speciesSearchQuery, setSpeciesSearchQuery] = useState('');
  const [originSearchQuery, setOriginSearchQuery] = useState('');
  const [factionSearchQuery, setFactionSearchQuery] = useState('');
  const [occupationSearchQuery, setOccupationSearchQuery] = useState('');
  const [archetypeSearchQuery, setArchetypeSearchQuery] = useState('');
  const [isBastionRulesOpen, setIsBastionRulesOpen] = useState(false);

  // Property & Inventory state
  const [propertyCategoryFilter, setPropertyCategoryFilter] = useState('all');
  const [propertySearchQuery, setPropertySearchQuery] = useState('');
  const [isAddingCustomProperty, setIsAddingCustomProperty] = useState(false);
  const [customPropertyForm, setCustomPropertyForm] = useState({
    name: '',
    category: 'gear',
    qty: 1,
    weight: 0.5,
    craft_dc: 10,
    purchase_dc: 10,
    cost: 160,
    credit_value: 160,
    notes: '',
    tl: 3,
    ml: 0,
    recommended_tl: '2, 3',
    recommended_ml: '0',
    keywords: '',
    negative_keywords: ''
  });

  // Data Caches (populated synchronously from live DBMContext when available, else local defaults + Firestore fallback)
  const [fallbackDbData, setFallbackDbData] = useState({
    archetypes: mergeAndDeduplicateCatalog(DEFAULT_ARCHETYPES, []),
    species: mergeAndDeduplicateCatalog(DEFAULT_SPECIES, []),
    origins: mergeAndDeduplicateCatalog(DEFAULT_ORIGINS, []),
    factions: mergeAndDeduplicateCatalog(DEFAULT_FACTIONS, []),
    occupations: mergeAndDeduplicateCatalog(DEFAULT_OCCUPATIONS, []),
    skills: ALL_CANONICAL_SKILLS,
    traits: ALL_CANONICAL_TRAITS,
    features: DEFAULT_FEATURES,
    weapons: DEFAULT_WEAPONRY,
    armor: DEFAULT_ARMORING,
    gear: DEFAULT_GEAR,
    mecha: DEFAULT_MECHA,
    architecture: DEFAULT_ARCHITECTURE,
    other: DEFAULT_OTHER_PROPERTY
  });
  const [isLoadingData, setIsLoadingData] = useState(false);

  const dbData = useMemo(() => {
    if (!hasLiveDbmData) return fallbackDbData;
    const live = dbm.dbData || {};

    const skillMap = new Map();
    ALL_CANONICAL_SKILLS.forEach(s => skillMap.set(s.name.toLowerCase(), s));
    (live.skills || []).forEach(s => {
      const name = s?.name || s?.title;
      if (name) skillMap.set(name.toLowerCase(), { ...s, name });
    });

    const traitMap = new Map();
    ALL_CANONICAL_TRAITS.forEach(t => traitMap.set((t.name || t.id).toLowerCase(), t));
    [...(live.trait || []), ...(live.traits || [])].forEach(t => {
      const name = t?.name || t?.title;
      if (name) traitMap.set(name.toLowerCase(), { ...t, name });
    });

    const featureMap = new Map();
    DEFAULT_FEATURES.forEach(f => featureMap.set(f.name.toLowerCase(), f));
    (live.features || []).forEach(f => {
      const name = f?.name || f?.title;
      if (name) featureMap.set(name.toLowerCase(), { ...f, name, cp: f.cp ?? 3 });
    });

    return {
      archetypes: mergeAndDeduplicateCatalog(DEFAULT_ARCHETYPES, live.archetypes || [], { preferIncomingName: true }),
      species: mergeAndDeduplicateCatalog(DEFAULT_SPECIES, live.species || [], { preferIncomingName: true }),
      species_lineage: (live.species_lineage && live.species_lineage.length > 0) ? live.species_lineage : SPECIES_LINEAGES,
      origins: mergeAndDeduplicateCatalog(DEFAULT_ORIGINS, live.origins || [], { preferIncomingName: true }),
      factions: mergeAndDeduplicateCatalog(DEFAULT_FACTIONS, live.factions || [], { preferIncomingName: true }),
      occupations: mergeAndDeduplicateCatalog(DEFAULT_OCCUPATIONS, live.occupations || [], { preferIncomingName: true }),
      skills: Array.from(skillMap.values()).sort((a, b) => (a.name || '').localeCompare(b.name || '')),
      traits: Array.from(traitMap.values()).sort((a, b) => (a.name || '').localeCompare(b.name || '')),
      features: Array.from(featureMap.values()).sort((a, b) => (a.name || '').localeCompare(b.name || '')),
      weapons: (live.weaponry && live.weaponry.length > 0) ? live.weaponry : DEFAULT_WEAPONRY,
      armor: (live.armoring && live.armoring.length > 0) ? live.armoring : DEFAULT_ARMORING,
      gear: (live.gear && live.gear.length > 0) ? live.gear : DEFAULT_GEAR,
      mecha: (live.mecha && live.mecha.length > 0) ? live.mecha : DEFAULT_MECHA,
      architecture: (live.architecture && live.architecture.length > 0) ? live.architecture : DEFAULT_ARCHITECTURE,
      other: (live.other && live.other.length > 0) ? live.other : DEFAULT_OTHER_PROPERTY
    };
  }, [hasLiveDbmData, dbm?.dbData, fallbackDbData]);

  // Derived selected object tracking (always synced with live dbData + draft)
  const [archetypeSphereFilter, setArchetypeSphereFilter] = useState('Sentinels');
  const [chassisApplied, setChassisApplied] = useState(false);
  const [tierOverrideMode, setTierOverrideMode] = useState('par'); // 'par' | 'baseline' | 'custom'

  const selectedArchetypeObj = useMemo(() => {
    if (!draft['char-archetype']) return null;
    return findCanonicalCatalogItem('archetypes', draft['char-archetype'], dbData);
  }, [dbData, draft['char-archetype']]);

  const selectedSpeciesObj = useMemo(() => {
    if (!draft['char-species']) return null;
    return findCanonicalCatalogItem('species', draft['char-species'], dbData);
  }, [dbData, draft['char-species']]);

  const selectedOriginObj = useMemo(() => {
    if (!draft['char-origin']) return null;
    return findCanonicalCatalogItem('origins', draft['char-origin'], dbData);
  }, [dbData, draft['char-origin']]);

  const selectedSecondaryOriginObj = useMemo(() => {
    if (!draft['char-secondary-origin']) return null;
    return findCanonicalCatalogItem('origins', draft['char-secondary-origin'], dbData);
  }, [dbData, draft['char-secondary-origin']]);

  const selectedFactionObj = useMemo(() => {
    if (!draft['char-faction']) return null;
    return findCanonicalCatalogItem('factions', draft['char-faction'], dbData);
  }, [dbData, draft['char-faction']]);

  const selectedOccupationObj = useMemo(() => {
    if (!draft['char-occu']) return null;
    return findCanonicalCatalogItem('occupations', draft['char-occu'], dbData);
  }, [dbData, draft['char-occu']]);

  const selectedSecondaryOccupationObj = useMemo(() => {
    if (!draft['char-secondary-occu']) return null;
    return findCanonicalCatalogItem('occupations', draft['char-secondary-occu'], dbData);
  }, [dbData, draft['char-secondary-occu']]);

  // Staged BASTION Recommendations Computations
  const stagedArchetypeRecs = useMemo(() => {
    return getArchetypeRecommendations(draft['char-concept'] || bastionPrompt || '', dbData.archetypes, 6);
  }, [draft['char-concept'], bastionPrompt, dbData.archetypes]);

  const stagedSpeciesRecs = useMemo(() => {
    return getSpeciesRecommendations(selectedArchetypeObj, draft['char-concept'] || bastionPrompt || '', dbData.species, 6, selectedFactionObj, selectedOriginObj, selectedOccupationObj);
  }, [selectedArchetypeObj, draft['char-concept'], bastionPrompt, dbData.species, selectedFactionObj, selectedOriginObj, selectedOccupationObj]);

  const stagedOriginRecs = useMemo(() => {
    return getOriginRecommendations(selectedArchetypeObj, draft['char-concept'] || bastionPrompt || '', dbData.origins, 6, selectedSpeciesObj, selectedFactionObj, selectedOccupationObj);
  }, [selectedArchetypeObj, draft['char-concept'], bastionPrompt, dbData.origins, selectedSpeciesObj, selectedFactionObj, selectedOccupationObj]);

  const stagedFactionRecs = useMemo(() => {
    return getFactionRecommendations(selectedArchetypeObj, draft['char-concept'] || bastionPrompt || '', dbData.factions, 6, selectedSpeciesObj, selectedOriginObj, selectedOccupationObj);
  }, [selectedArchetypeObj, draft['char-concept'], bastionPrompt, dbData.factions, selectedSpeciesObj, selectedOriginObj, selectedOccupationObj]);

  const stagedOccupationRecs = useMemo(() => {
    return getOccupationRecommendations(selectedArchetypeObj, draft['char-concept'] || bastionPrompt || '', dbData.occupations, 6, selectedSpeciesObj, selectedFactionObj, selectedOriginObj);
  }, [selectedArchetypeObj, draft['char-concept'], bastionPrompt, dbData.occupations, selectedSpeciesObj, selectedFactionObj, selectedOriginObj]);

  // Derive Setting Levels across all selected Identity Pillars (individually highest TL & ML)
  const speciesSettingLevels = useMemo(() => {
    if (!selectedSpeciesObj) return { tl: null, ml: null };
    return {
      tl: parseSettingLevel(selectedSpeciesObj.tech_level ?? selectedSpeciesObj.techLevel, null),
      ml: parseSettingLevel(selectedSpeciesObj.meta_level ?? selectedSpeciesObj.metaLevel, null)
    };
  }, [selectedSpeciesObj]);

  const factionSettingLevels = useMemo(() => {
    if (!selectedFactionObj) return { tl: null, ml: null };
    return {
      tl: parseSettingLevel(selectedFactionObj.tech_level ?? selectedFactionObj.techLevel, null),
      ml: parseSettingLevel(selectedFactionObj.meta_level ?? selectedFactionObj.metaLevel, null)
    };
  }, [selectedFactionObj]);

  const pillarSettingLevels = useMemo(
    () => resolveIdentityPillarsSettingLevels(draft, dbData),
    [
      draft['char-species'],
      draft['char-faction'],
      draft['char-archetype'],
      draft['char-occu'],
      draft['char-secondary-occu'],
      draft['char-origin'],
      draft['char-secondary-origin'],
      dbData
    ]
  );

  // Keep draft defaulted to highest combined TL / ML across pillars unless operator chose Baseline or Custom
  useEffect(() => {
    setDraft(prev => {
      const baseTL = pillarSettingLevels.baseTechLevel ?? 3;
      const baseML = pillarSettingLevels.baseMetaLevel ?? 3;
      let changed = false;
      const next = { ...prev };
      if (prev.baseTechLevel !== baseTL) {
        next.baseTechLevel = baseTL;
        changed = true;
      }
      if (prev.baseMetaLevel !== baseML) {
        next.baseMetaLevel = baseML;
        changed = true;
      }
      if (tierOverrideMode === 'par') {
        if (prev.technologyLevel !== baseTL) {
          next.technologyLevel = baseTL;
          changed = true;
        }
        if (prev.metaLevel !== baseML) {
          next.metaLevel = baseML;
          changed = true;
        }
      } else if (tierOverrideMode === 'baseline') {
        if (prev.technologyLevel !== 3) {
          next.technologyLevel = 3;
          changed = true;
        }
        if (prev.metaLevel !== 3) {
          next.metaLevel = 3;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [pillarSettingLevels.baseTechLevel, pillarSettingLevels.baseMetaLevel, tierOverrideMode]);

  useEffect(() => {
    if (isOpen && !hasLiveDbmData) {
      setIsLoadingData(true);
      Promise.all([
        fetchCollectionWithFallback('species', 'omnicortex/species/items'),
        fetchCollectionWithFallback('origins', 'omnicortex/origins/items'),
        fetchCollectionWithFallback('factions', 'omnicortex/factions/items'),
        fetchCollectionWithFallback('occupations', 'omnicortex/occupations/items'),
        fetchCollectionWithFallback('skills', 'omnicortex/skills/items'),
        fetchCollectionWithFallback('traits', 'omnicortex/traits/items'),
        fetchCollectionWithFallback('features', 'omnicortex/features/items'),
        fetchCollectionWithFallback('archetypes', 'omnicortex/archetypes/items'),
        fetchCollectionWithFallback('other', 'omnicortex/other/items')
      ]).then(([species, origins, factions, occupations, cloudSkills, cloudTraits, cloudFeatures, cloudArchetypes, cloudOther]) => {
        // Merge cloud skills with canonical defaults
        const skillMap = new Map();
        ALL_CANONICAL_SKILLS.forEach(s => skillMap.set(s.name.toLowerCase(), s));
        cloudSkills.forEach(s => {
          const name = s.name || s.title;
          if (name) skillMap.set(name.toLowerCase(), { ...s, name });
        });

        // Merge cloud traits with canonical defaults
        const traitMap = new Map();
        ALL_CANONICAL_TRAITS.forEach(t => traitMap.set((t.name || t.id).toLowerCase(), t));
        cloudTraits.forEach(t => {
          const name = t.name || t.title;
          if (name) traitMap.set(name.toLowerCase(), { ...t, name });
        });

        // Merge cloud features with canonical defaults
        const featureMap = new Map();
        DEFAULT_FEATURES.forEach(f => featureMap.set(f.name.toLowerCase(), f));
        cloudFeatures.forEach(f => {
          const name = f.name || f.title;
          if (name) featureMap.set(name.toLowerCase(), { ...f, name, cp: f.cp || 3 });
        });

        // Merge cloud other property with canonical defaults
        const otherMap = new Map();
        DEFAULT_OTHER_PROPERTY.forEach(o => otherMap.set((o.id || o.name).toLowerCase(), o));
        cloudOther.forEach(o => {
          const name = o.name || o.title;
          const key = (o.id || name || '').toLowerCase();
          if (key) otherMap.set(key, { ...o, name: name || key, category: 'other' });
        });

        setFallbackDbData({
          archetypes: mergeAndDeduplicateCatalog(DEFAULT_ARCHETYPES, cloudArchetypes, { preferIncomingName: true }),
          species: mergeAndDeduplicateCatalog(DEFAULT_SPECIES, species, { preferIncomingName: true }),
          origins: mergeAndDeduplicateCatalog(DEFAULT_ORIGINS, origins, { preferIncomingName: true }),
          factions: mergeAndDeduplicateCatalog(DEFAULT_FACTIONS, factions, { preferIncomingName: true }),
          occupations: mergeAndDeduplicateCatalog(DEFAULT_OCCUPATIONS, occupations, { preferIncomingName: true }),
          skills: Array.from(skillMap.values()).sort((a, b) => (a.name || '').localeCompare(b.name || '')),
          traits: Array.from(traitMap.values()).sort((a, b) => (a.name || '').localeCompare(b.name || '')),
          features: Array.from(featureMap.values()).sort((a, b) => (a.name || '').localeCompare(b.name || '')),
          weapons: DEFAULT_WEAPONRY,
          armor: DEFAULT_ARMORING,
          gear: DEFAULT_GEAR,
          mecha: DEFAULT_MECHA,
          architecture: DEFAULT_ARCHITECTURE,
          other: Array.from(otherMap.values())
        });
        setIsLoadingData(false);
      }).catch(err => {
        console.warn('Guided creator background fetch notice:', err);
        setIsLoadingData(false);
      });
    }
  }, [isOpen, hasLiveDbmData]);

  // Recalculate remaining CP
  useEffect(() => {
    let spent = 0;
    
    // Core attributes: 5 CP per point (starts at 0)
    spent += (draft.strength + draft.agility + draft.stamina + draft.intellect + draft.wisdom + draft.charisma) * 5;
    
    // Species Cost
    if (selectedSpeciesObj && (selectedSpeciesObj.cp_cost !== undefined || selectedSpeciesObj.cp !== undefined || selectedSpeciesObj.costs?.bp !== undefined)) {
      spent += parseInt(selectedSpeciesObj.cp_cost ?? selectedSpeciesObj.cp ?? selectedSpeciesObj.costs?.bp, 10) || 0;
    }

    // Technology Level (TL 0-5; TL3 standard baseline; 10 CP per diff from 3)
    const tlVal = Math.min(5, Math.max(0, parseInt(draft.technologyLevel ?? 3, 10) || 3));
    spent += (tlVal - 3) * 10;

    // Meta Level (ML 0-5; ML3 standard baseline; 10 CP per diff from 3)
    const mlVal = Math.min(5, Math.max(0, parseInt(draft.metaLevel ?? 3, 10) || 3));
    spent += (mlVal - 3) * 10;

    // General allocated skills (1 CP per rank beyond background pools)
    if (draft.generalAllocations?.skills) {
      Object.values(draft.generalAllocations.skills).forEach(rank => {
        spent += (parseInt(rank, 10) || 0) * 1;
      });
    }

    // General allocated traits (1 CP each)
    if (draft.generalAllocations?.traits) {
      spent += (draft.generalAllocations.traits.length) * 1;
    }

    // Origin extra traits beyond 2 free (1 CP each)
    if (draft.originAllocations?.traits && draft.originAllocations.traits.length > 2) {
      spent += (draft.originAllocations.traits.length - 2) * 1;
    }

    // General allocated features (3 CP each)
    if (draft.generalAllocations?.features) {
      spent += (draft.generalAllocations.features.length) * 3;
    }

    setBpRemaining(150 - spent);
  }, [draft, selectedSpeciesObj]);

  // Grouped skills for organized selection (declared unconditionally at top level)
  const groupedSkillsForSelect = useMemo(() => {
    const groups = {};
    dbData.skills.forEach(s => {
      const gLabel = s.groupLabel || (s.group ? s.group.toUpperCase() : 'GENERAL SKILLS');
      if (!groups[gLabel]) groups[gLabel] = [];
      groups[gLabel].push(s);
    });
    return groups;
  }, [dbData.skills]);

  // Grouped features for organized selection (declared unconditionally at top level)
  const groupedFeaturesForSelect = useMemo(() => {
    const groups = {};
    dbData.features.forEach(f => {
      const cat = f.category || 'General';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(f);
    });
    return groups;
  }, [dbData.features]);

  // Grouped archetypes for organized selection by canonical 4 spheres
  const groupedArchetypesForSelect = useMemo(() => {
    return getGroupedArchetypes(dbData.archetypes);
  }, [dbData.archetypes]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(c => c + 1);
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(c => c - 1);
  };

  const handleFinish = async () => {
    const effectiveSkills = (dbData.skills && dbData.skills.length > 0) ? dbData.skills : ALL_CANONICAL_SKILLS;

    const normalizeFoundationPoolSkills = (pool) => {
      const clean = {};
      Object.entries(pool?.skills || {}).forEach(([sName, sRank]) => {
        const parsedRank = parseInt(sRank, 10) || 0;
        if (parsedRank <= 0) return;
        const resolved =
          resolveCanonicalOrCortexSkill(sName, effectiveSkills, { allowOrSplit: true }) ||
          resolveAllCortexSkillsFromSpec(sName, effectiveSkills)[0] ||
          null;
        if (!resolved?.name) return;
        clean[resolved.name] = (clean[resolved.name] || 0) + parsedRank;
      });
      return clean;
    };

    const normalizeGeneralPoolSkills = (pool) => {
      const clean = {};
      Object.entries(pool?.skills || {}).forEach(([sName, sRank]) => {
        const parsedRank = parseInt(sRank, 10) || 0;
        if (parsedRank <= 0) return;
        const cleanRaw = String(sName || '').trim();
        const lowerRaw = cleanRaw.toLowerCase();
        if (!cleanRaw || BANNED_SKILL_CATEGORY_TOKENS.has(lowerRaw)) return;
        const resolved = resolveCanonicalOrCortexSkill(cleanRaw, effectiveSkills, { allowOrSplit: true });
        const key = resolved?.name || cleanRaw;
        clean[key] = (clean[key] || 0) + parsedRank;
      });
      return clean;
    };

    const cleanArchSkills = normalizeFoundationPoolSkills(draft.archetypeAllocations);
    const cleanSpeciesSkills = normalizeFoundationPoolSkills(draft.speciesAllocations);
    const cleanOriginSkills = normalizeFoundationPoolSkills(draft.originAllocations);
    const cleanFactionSkills = normalizeFoundationPoolSkills(draft.factionAllocations);
    const cleanOccuSkills = normalizeFoundationPoolSkills(draft.occuAllocations);
    const cleanGeneralSkills = normalizeGeneralPoolSkills(draft.generalAllocations);

    // Deduplicate Archetype essential skills mirrored into generalAllocations during draft chassis preview
    Object.entries(cleanArchSkills).forEach(([archName, archRank]) => {
      const archResolved = resolveCanonicalOrCortexSkill(archName, effectiveSkills, { allowOrSplit: true });
      const archId = archResolved?.id || archName.toLowerCase();
      const matchGenKey = Object.keys(cleanGeneralSkills).find((gk) => {
        if (gk.toLowerCase() === archName.toLowerCase()) return true;
        const gkResolved = resolveCanonicalOrCortexSkill(gk, effectiveSkills, { allowOrSplit: true });
        return Boolean(gkResolved?.id && gkResolved.id === archId);
      });
      if (matchGenKey) {
        const remaining = (parseInt(cleanGeneralSkills[matchGenKey], 10) || 0) - archRank;
        if (remaining > 0) cleanGeneralSkills[matchGenKey] = remaining;
        else delete cleanGeneralSkills[matchGenKey];
      }
    });

    // Combine all allocated skill ranks across disjoint pools
    const combinedByCanonId = {};
    const aggregatePoolSkills = (poolSkills) => {
      Object.entries(poolSkills || {}).forEach(([sName, sRank]) => {
        const parsedRank = parseInt(sRank, 10) || 0;
        if (parsedRank <= 0) return;

        const resolved = resolveCanonicalOrCortexSkill(sName, effectiveSkills, { allowOrSplit: true });
        if (resolved) {
          const canonId = String(resolved.id).replace(/^skill[-_]/i, '');
          if (!combinedByCanonId[canonId]) {
            combinedByCanonId[canonId] = {
              id: canonId,
              name: resolved.name || sName,
              rank: 0,
              baseAttr: resolved.baseAttr || 'attr-intellect',
              group: resolved.group || 'mental',
              subcategory: resolved.subcategory || 'General'
            };
          }
          combinedByCanonId[canonId].rank += parsedRank;
          return;
        }

        const cleanRaw = String(sName || '').trim().toLowerCase();
        const fallbackId = cleanRaw.replace(/^skill[-_]/i, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
        if (!cleanRaw || BANNED_SKILL_CATEGORY_TOKENS.has(cleanRaw) || BANNED_SKILL_CATEGORY_TOKENS.has(fallbackId)) {
          return;
        }
        if (!combinedByCanonId[fallbackId]) {
          combinedByCanonId[fallbackId] = {
            id: fallbackId,
            name: String(sName).trim(),
            rank: 0,
            baseAttr: 'attr-intellect',
            group: 'mental',
            subcategory: 'General'
          };
        }
        combinedByCanonId[fallbackId].rank += parsedRank;
      });
    };

    aggregatePoolSkills(cleanArchSkills);
    aggregatePoolSkills(cleanSpeciesSkills);
    aggregatePoolSkills(cleanOriginSkills);
    aggregatePoolSkills(cleanFactionSkills);
    aggregatePoolSkills(cleanOccuSkills);
    aggregatePoolSkills(cleanGeneralSkills);

    const finalSkillsList = Object.values(combinedByCanonId).map((entry) => ({
      id: entry.id,
      name: entry.name,
      rank: Math.min(20, Math.max(0, entry.rank)),
      baseAttr: entry.baseAttr,
      group: entry.group,
      subcategory: entry.subcategory
    }));

    // Combine all unique traits
    const combinedTraitsMap = new Map();
    const traitDetailMap = new Map();
    [
      ...(dbData.traits || []),
      ...(selectedOriginObj?.traits_detail || []),
      ...(selectedSecondaryOriginObj?.traits_detail || []),
      ...(selectedOccupationObj?.traits_detail || []),
      ...(selectedSecondaryOccupationObj?.traits_detail || [])
    ].forEach(t => {
      if (!t) return;
      if (t.name) traitDetailMap.set(t.name.toLowerCase(), t);
      if (t.id) traitDetailMap.set(t.id.toLowerCase(), t);
      const normN = normalizeTraitLookupKey(t.name);
      if (normN && !traitDetailMap.has(normN)) traitDetailMap.set(normN, t);
      const normI = normalizeTraitLookupKey(t.id);
      if (normI && !traitDetailMap.has(normI)) traitDetailMap.set(normI, t);
    });

    const COLUMN_SOURCE_LABELS = {
      species: 'Species',
      origin: 'Origin',
      faction: 'Faction',
      occupation: 'Occupation',
      archetype: 'Archetype',
      general: 'General'
    };

    const addTraitsFromPool = (pool, categoryLabel, isGranted = true, source = 'general') => {
      const pillarCtx = source === 'origin' ? selectedOriginObj : source === 'occupation' ? selectedOccupationObj : source === 'species' ? selectedSpeciesObj : null;
      const sourceNameVal = source === 'archetype' ? (draft['char-archetype'] || '') : undefined;
      (pool?.traits || []).forEach((tName, idx) => {
        const rawKey = typeof tName === 'object' ? (tName.name || tName.id) : String(tName);
        const normKey = normalizeTraitLookupKey(rawKey) || rawKey.toLowerCase().trim();
        if (normKey && !combinedTraitsMap.has(normKey)) {
          const detail = traitDetailMap.get(rawKey.toLowerCase()) || traitDetailMap.get(normKey) || getEnrichedTraitData(tName) || {};
          const formatted = formatSpeciesTrait(tName, pillarCtx);
          const resolvedName = (detail.name && !/^(?:trait|feature)[-_]/i.test(detail.name) && !isGeneratedTraitId(detail.name))
            ? detail.name
            : (formatted?.name || rawKey);
          const resolvedMechanic = detail.mechanic || detail.mechanics || formatted?.mechanic || '';
          const rawDesc = detail.description || detail.desc || '';
          const resolvedDesc = cleanTraitDescriptionText(
            (!isCorruptedTraitDescription(rawDesc) ? rawDesc : '') || formatted?.description || '',
            resolvedMechanic
          );
          const isOrigin = source === 'origin';
          const traitIsFree = isOrigin ? idx < 2 : isGranted;
          const resolvedCategory = source === 'species'
            ? (traitIsFree ? 'Species Trait Choice' : 'Species Recommended Trait')
            : (source === 'archetype' ? 'Archetype Trait' : (detail.category || detail.trait_type || categoryLabel));
          combinedTraitsMap.set(normKey, {
            id: (!isGeneratedTraitId(detail.id) && detail.id) || (!isGeneratedTraitId(formatted?.id) && formatted?.id) || `trait-${normKey.replace(/\s+/g, '-')}`,
            name: resolvedName,
            category: resolvedCategory,
            trait_type: source === 'archetype' ? 'Archetype Trait' : (detail.trait_type || categoryLabel),
            trait_tier: detail.trait_tier || detail.tier || 'Basic',
            classification: detail.classification || 'Physical',
            source,
            columnSource: COLUMN_SOURCE_LABELS[source] || 'General',
            ...(sourceNameVal ? { sourceName: sourceNameVal } : {}),
            isInherent: false,
            description: resolvedDesc,
            mechanic: resolvedMechanic,
            bp: traitIsFree ? 0 : (detail.bp !== undefined ? detail.bp : 1),
            standaloneBp: detail.bp !== undefined ? detail.bp : 1,
            cp: traitIsFree ? 0 : 1,
            standaloneCp: detail.cp !== undefined ? detail.cp : 1,
            isGranted: traitIsFree,
            isPaidOriginTrait: isOrigin ? !traitIsFree : false
          });
        }
      });
    };

    const emptyPool = { skills: {}, traits: [], features: [] };
    if (selectedSpeciesObj) addTraitsFromPool(draft.speciesAllocations, 'Species Trait', true, 'species');
    if (selectedOriginObj) addTraitsFromPool(draft.originAllocations, 'Origin Trait', true, 'origin');
    if (selectedFactionObj) addTraitsFromPool(draft.factionAllocations, 'Faction Trait', true, 'faction');
    if (selectedOccupationObj) addTraitsFromPool(draft.occuAllocations, 'Occupation Trait', true, 'occupation');
    if (selectedArchetypeObj) addTraitsFromPool(draft.archetypeAllocations, 'Archetype Trait', false, 'archetype');
    addTraitsFromPool(draft.generalAllocations, 'General Trait', false, 'general');

    // Add Inherent Species Traits if present
    if (selectedSpeciesObj) {
      getInherentSpeciesTraits(selectedSpeciesObj).forEach(trait => {
        const formatted = formatSpeciesTrait(trait, selectedSpeciesObj);
        const traitName = formatted?.name || (typeof trait === 'object' ? (trait.name || trait.title || trait.id) : String(trait));
        const normKey = normalizeTraitLookupKey(traitName) || String(traitName).toLowerCase().trim();
        if (normKey && !combinedTraitsMap.has(normKey)) {
          combinedTraitsMap.set(normKey, {
            id: (!isGeneratedTraitId(formatted?.id) && formatted?.id) || `trait-${normKey.replace(/\s+/g, '-')}`,
            name: traitName,
            category: 'Species Inherent',
            trait_type: formatted?.category || 'Species Trait',
            trait_tier: 'Basic',
            classification: 'Physical',
            source: 'species',
            columnSource: 'Species',
            isInherent: true,
            description: formatted?.description || '',
            mechanic: formatted?.mechanic || '',
            bp: 0,
            cp: 0,
            isGranted: true
          });
        }
      });
    }

    const finalTraitsList = Array.from(combinedTraitsMap.values());

    // Combine all unique features
    const combinedFeaturesMap = new Map();
    const featDetailMap = new Map();
    (dbData.features || []).forEach(f => {
      if (f.name) featDetailMap.set(f.name.toLowerCase(), f);
      if (f.id) featDetailMap.set(f.id.toLowerCase(), f);
      const normN = normalizeTraitLookupKey(f.name);
      if (normN && !featDetailMap.has(normN)) featDetailMap.set(normN, f);
      const normI = normalizeTraitLookupKey(f.id);
      if (normI && !featDetailMap.has(normI)) featDetailMap.set(normI, f);
    });

    const addFeatsFromPool = (pool, categoryLabel, isGranted = true, source = 'general') => {
      const sourceNameVal = source === 'archetype' ? (draft['char-archetype'] || '') : undefined;
      (pool?.features || []).forEach(fName => {
        const rawKey = typeof fName === 'object' ? (fName.name || fName.id) : String(fName);
        const normKey = normalizeTraitLookupKey(rawKey) || rawKey.toLowerCase().trim();
        if (normKey && !combinedFeaturesMap.has(normKey)) {
          const detail = featDetailMap.get(rawKey.toLowerCase()) || featDetailMap.get(normKey) || getEnrichedFeatureData(fName) || {};
          const resolvedName = (detail.name && !/^(?:feature|trait)[-_]/i.test(detail.name) && !isGeneratedTraitId(detail.name))
            ? detail.name
            : rawKey;
          const resolvedMech = detail.mechanic || detail.mechanics || '';
          const rawDesc = detail.description || detail.desc || '';
          const resolvedDesc = cleanTraitDescriptionText(!isCorruptedTraitDescription(rawDesc) ? rawDesc : '', resolvedMech);
          combinedFeaturesMap.set(normKey, {
            id: (!isGeneratedTraitId(detail.id) && detail.id) || `feature-${normKey.replace(/\s+/g, '-')}`,
            name: resolvedName,
            category: detail.category || categoryLabel,
            source,
            columnSource: COLUMN_SOURCE_LABELS[source] || 'General',
            ...(sourceNameVal ? { sourceName: sourceNameVal } : {}),
            description: resolvedDesc,
            mechanic: resolvedMech,
            cp: isGranted ? 0 : (detail.cp !== undefined ? detail.cp : 3),
            standaloneCp: detail.cp !== undefined ? detail.cp : 3,
            isGranted
          });
        }
      });
    };

    if (selectedSpeciesObj) addFeatsFromPool(draft.speciesAllocations, 'Species Feature', true, 'species');
    if (selectedOriginObj) addFeatsFromPool(draft.originAllocations, 'Origin Feature', true, 'origin');
    if (selectedFactionObj) addFeatsFromPool(draft.factionAllocations, 'Faction Feature', true, 'faction');
    if (selectedOccupationObj) addFeatsFromPool(draft.occuAllocations, 'Occupation Feature', true, 'occupation');
    if (selectedArchetypeObj) addFeatsFromPool(draft.archetypeAllocations, 'Archetype Feature', false, 'archetype');
    addFeatsFromPool(draft.generalAllocations, 'General Feature', false, 'general');

    const finalFeaturesList = Array.from(combinedFeaturesMap.values());

    const docId = draft['character-doc-id'] || `char_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // Calculate core primary and sub-attribute scores with canonical base: (Primary * 2) + 2 + species allocations
    const finalStr = (draft.strength || 0) + (parseInt(draft.speciesAllocations?.attributes?.['attr-strength'] || 0, 10));
    const finalAgi = (draft.agility || 0) + (parseInt(draft.speciesAllocations?.attributes?.['attr-agility'] || 0, 10));
    const finalSta = (draft.stamina || 0) + (parseInt(draft.speciesAllocations?.attributes?.['attr-stamina'] || 0, 10));
    const finalInt = (draft.intellect || 0) + (parseInt(draft.speciesAllocations?.attributes?.['attr-intellect'] || 0, 10));
    const finalWis = (draft.wisdom || 0) + (parseInt(draft.speciesAllocations?.attributes?.['attr-wisdom'] || 0, 10));
    const finalCha = (draft.charisma || 0) + (parseInt(draft.speciesAllocations?.attributes?.['attr-charisma'] || 0, 10));

    const mightScore = (finalStr * 2) + 2 + parseInt(draft.speciesAllocations?.attributes?.['attr-might'] || 0, 10);
    const reflexScore = (finalAgi * 2) + 2 + parseInt(draft.speciesAllocations?.attributes?.['attr-reflex'] || 0, 10);
    const fortScore = (finalSta * 2) + 2 + parseInt(draft.speciesAllocations?.attributes?.['attr-fortitude'] || 0, 10);
    const logicScore = (finalInt * 2) + 2 + parseInt(draft.speciesAllocations?.attributes?.['attr-logic'] || 0, 10);
    const willScore = (finalWis * 2) + 2 + parseInt(draft.speciesAllocations?.attributes?.['attr-will'] || 0, 10);
    const etiqScore = (finalCha * 2) + 2 + parseInt(draft.speciesAllocations?.attributes?.['attr-etiquette'] || 0, 10);

    // Snap identity pillar names strictly to their matched Cortex records (preserving custom string if explicitly entered)
    const canonicalArchName = selectedArchetypeObj?.name || selectedArchetypeObj?.title || draft['char-archetype'] || '';
    const canonicalSpeciesName = selectedSpeciesObj?.name || selectedSpeciesObj?.title || draft['char-species'] || '';
    const canonicalOriginName = selectedOriginObj?.name || selectedOriginObj?.title || draft['char-origin'] || '';
    const canonicalSecOriginName = selectedSecondaryOriginObj?.name || selectedSecondaryOriginObj?.title || draft['char-secondary-origin'] || '';
    const canonicalFactionName = selectedFactionObj?.name || selectedFactionObj?.title || draft['char-faction'] || '';
    const canonicalOccuName = selectedOccupationObj?.name || selectedOccupationObj?.title || draft['char-occu'] || '';
    const canonicalSecOccuName = selectedSecondaryOccupationObj?.name || selectedSecondaryOccupationObj?.title || draft['char-secondary-occu'] || '';

    // Generate fully normalized sheet payload for the Persona Folio
    const payload = {
      'character-doc-id': docId,
      // Basic Identity Fields
      'char-name': draft['char-name']?.trim() || 'Unnamed Persona',
      'char-concept': draft['char-concept']?.trim() || '',
      'char-archetype': canonicalArchName,
      'char-species': canonicalSpeciesName,
      'char-origin': canonicalOriginName,
      'char-secondary-origin': canonicalSecOriginName,
      'char-faction': canonicalFactionName,
      'char-occu': canonicalOccuName,
      'char-secondary-occu': canonicalSecOccuName,
      'char-age': draft['char-age'] || '',
      'char-gender': draft['char-gender'] || '',
      'char-height': draft['char-height'] || '',
      'char-weight': draft['char-weight'] || '',
      'char-style': draft['char-style'] || '',
      'base-tech-level': draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3,
      'base-meta-level': draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3,
      'tech-level': draft.technologyLevel ?? 3,
      'magic-level': draft.metaLevel ?? 3,
      'meta-level': draft.metaLevel ?? 3,
      'starting-cp': 150,

      // Narrative & StoryFoundry Fields
      roleInStory: draft.role || draft.roleInStory || '',
      summary: draft.summary || draft['char-concept'] || '',
      appearance: draft['char-style'] || '',
      goals: draft['char-motive'] || '',
      backstory: draft.backstory || '',

      // Primary Core Attributes & Sub-Attributes Base Scores
      'attr-strength': finalStr,
      'attr-might': mightScore,
      'attr-agility': finalAgi,
      'attr-reflex': reflexScore,
      'attr-stamina': finalSta,
      'attr-fortitude': fortScore,
      'attr-intellect': finalInt,
      'attr-logic': logicScore,
      'attr-reason': logicScore,
      'attr-wisdom': finalWis,
      'attr-will': willScore,
      'attr-willpower': willScore,
      'attr-charisma': finalCha,
      'attr-etiquette': etiqScore,

      // Allocations metadata (never emit pillar allocations for unselected pillars)
      archetypeAllocations: selectedArchetypeObj ? { attributes: {}, traits: [], features: [], ...(draft.archetypeAllocations || {}), skills: cleanArchSkills } : { attributes: {}, ...emptyPool },
      speciesAllocations: selectedSpeciesObj ? { traits: [], features: [], attributes: {}, ...(draft.speciesAllocations || {}), skills: cleanSpeciesSkills } : { attributes: {}, ...emptyPool },
      originAllocations: selectedOriginObj ? { traits: [], features: [], ...(draft.originAllocations || {}), skills: cleanOriginSkills } : { ...emptyPool },
      factionAllocations: selectedFactionObj ? { traits: [], features: [], ...(draft.factionAllocations || {}), skills: cleanFactionSkills } : { ...emptyPool },
      occuAllocations: selectedOccupationObj ? { traits: [], features: [], ...(draft.occuAllocations || {}), skills: cleanOccuSkills } : { ...emptyPool },
      generalAllocations: { traits: [], features: [], ...(draft.generalAllocations || {}), skills: cleanGeneralSkills },

      // Structured Arrays
      traits: finalTraitsList,
      features: finalFeaturesList,
      disadvantages: [],
      augmentations: [],
      awakened: [],
      invocations: [],
      special_abilities: [],
      attacks: [],
      armor: draft.armor && draft.armor.length > 0 ? draft.armor : [],
      gear: draft.gear && draft.gear.length > 0 ? draft.gear : [],
      weapons: draft.weapons && draft.weapons.length > 0 ? draft.weapons : [],
      armoring: draft.armor && draft.armor.length > 0 ? draft.armor : [],
      mecha: draft.mecha && draft.mecha.length > 0 ? draft.mecha : [],
      architecture: draft.architecture && draft.architecture.length > 0 ? draft.architecture : [],
      other: draft.other && draft.other.length > 0 ? draft.other : [],
      specializations: [],
      skills: finalSkillsList,
      notes: draft.notes && draft.notes.length > 0 ? draft.notes : [{ text: draft.backstory ? `Backstory:\n${draft.backstory}` : '' }]
    };

    // Flat Skill Key Bindings for high-performance reactivity across all Folio tabs
    finalSkillsList.forEach((entry) => {
      const cleanId = String(entry.id || '').replace(/^skill[-_]/i, '');
      if (!cleanId) return;
      payload[`skill-${cleanId}-rank`] = Math.min(20, Math.max(0, parseInt(entry.rank, 10) || 0));
      payload[`skill-${cleanId}-base`] = entry.baseAttr || 'attr-intellect';
      payload[`skill-${cleanId}-mod`] = 0;
      if (entry.group) payload[`skill-${cleanId}-group`] = entry.group;
      if (entry.subcategory) payload[`skill-${cleanId}-subcategory`] = entry.subcategory;
      payload[`skill-${cleanId}-name`] = entry.name;
    });

    setIsFinalizing(true);
    try {
      const reconciledPayload = reconcileCharacterSkillRanks(payload, effectiveSkills);
      const syncedPayload = syncIdentitySettingLevels(reconciledPayload, dbData);
      const chosenTL = Math.min(5, Math.max(0, parseInt(draft.technologyLevel ?? syncedPayload['tech-level'] ?? 3, 10) || 0));
      const chosenML = Math.min(5, Math.max(0, parseInt(draft.metaLevel ?? syncedPayload['meta-level'] ?? 3, 10) || 0));
      const finalizedPayload = {
        ...syncedPayload,
        'base-tech-level': pillarSettingLevels.baseTechLevel ?? syncedPayload['base-tech-level'] ?? 3,
        'base-meta-level': pillarSettingLevels.baseMetaLevel ?? syncedPayload['base-meta-level'] ?? 3,
        'tech-level': chosenTL,
        'magic-level': chosenML,
        'meta-level': chosenML
      };
      const success = await applyGuidedCharacter(finalizedPayload);
      if (success) {
        onClose();
        if (onCharacterCreated) {
          onCharacterCreated(docId);
        }
        setTimeout(() => {
          setCurrentStep(0);
          setDraft(INITIAL_DRAFT);
          setTierOverrideMode('par');
          setChassisApplied(false);
          setBastionSynthesisReport(null);
        }, 300);
      } else {
        showToast({
          type: 'error',
          title: 'Deployment Failed',
          message: 'Unable to save operator folio to Folio. Please verify persona details and try again.'
        });
      }
    } catch (err) {
      console.error('[GuidedCreatorModal] handleFinish error:', err);
      showToast({
        type: 'error',
        title: 'Deployment Error',
        message: err.message || 'An error occurred during Cloud & Folio deployment.'
      });
    } finally {
      setIsFinalizing(false);
    }
  };

  const updateDraft = (key, value) => {
    setDraft(prev => applyGuidedDraftPillarChange(prev, key, value, dbData));
  };

  const applyArchetypeChassis = (arch) => {
    if (!arch) return;
    setDraft(prev => applyGuidedArchetypeChassis(prev, arch, dbData));
    setChassisApplied(true);
  };

  const handleBastionAutoBuild = async (customPrompt) => {
    setIsSynthesizing(true);
    try {
      const activePrompt = (customPrompt || bastionPrompt || draft['char-concept'] || 'Adventurous Space Persona').trim();
      const res = synthesizeCharacterWithBastion({
        prompt: activePrompt,
        preferredArchetype: draft['char-archetype'] || null,
        preferredSpecies: draft['char-species'] || null,
        dbData
      });

      if (res.success && res.character) {
        const { character, pillars, rawAttributes, allocationsReport } = res;

        setDraft(prev => ({
          ...prev,
          'char-name': character['char-name'] || prev['char-name'] || 'Unnamed Persona',
          'char-concept': character['char-concept'] || activePrompt,
          'char-archetype': pillars.archetype?.name || '',
          'char-species': pillars.species?.name || '',
          'char-origin': pillars.origin?.name || '',
          'char-secondary-origin': '',
          'char-faction': pillars.faction?.name || '',
          'char-occu': pillars.occupation?.name || '',
          'char-secondary-occu': '',
          'char-age': character['char-age'] || '28',
          'char-gender': character['char-gender'] || 'Unspecified',
          'char-height': character['char-height'] || "5'11\"",
          'char-weight': character['char-weight'] || '180 lbs',
          'char-style': character['char-style'] || '',
          'char-motive': character['char-motive'] || '',
          role: character.roleInStory || character.role || '',
          summary: character.summary || '',
          backstory: character.backstory || '',
          strength: rawAttributes?.['attr-strength'] ?? 0,
          agility: rawAttributes?.['attr-agility'] ?? 0,
          stamina: rawAttributes?.['attr-stamina'] ?? 0,
          intellect: rawAttributes?.['attr-intellect'] ?? 0,
          wisdom: rawAttributes?.['attr-wisdom'] ?? 0,
          charisma: rawAttributes?.['attr-charisma'] ?? 0,
          technologyLevel: character['tech-level'] || 3,
          metaLevel: character['magic-level'] ?? character['meta-level'] ?? 3,
          baseTechLevel: character['base-tech-level'] || 3,
          baseMetaLevel: character['base-meta-level'] || 3,
          archetypeAllocations: character.archetypeAllocations || { attributes: {}, skills: {}, traits: [], features: [] },
          speciesAllocations: character.speciesAllocations || { skills: {}, traits: [], features: [], attributes: {} },
          originAllocations: character.originAllocations || { skills: {}, traits: [], features: [] },
          factionAllocations: character.factionAllocations || { skills: {}, traits: [], features: [] },
          occuAllocations: character.occuAllocations || { skills: {}, traits: [], features: [] },
          generalAllocations: character.generalAllocations || { skills: {}, traits: [], features: [] },
          skills: character.skills || [],
          traits: character.traits || [],
          features: character.features || [],
          weapons: character.weapons || [],
          armor: character.armor || [],
          gear: character.gear || [],
          mecha: character.mecha || [],
          architecture: character.architecture || [],
          other: character.other || [],
          notes: character.notes || []
        }));

        setTierOverrideMode('par');
        setChassisApplied(true);
        setBastionSynthesisReport({
          pillars,
          allocationsReport
        });
      }
    } catch (err) {
      console.error('BASTION guided creator auto-build error:', err);
    } finally {
      setIsSynthesizing(false);
    }
  };

  const loadBastionDraft = (data) => {
    if (!data) return;
    setDraft(prev => ({
      ...prev,
      'char-name': data['char-name'] || prev['char-name'] || 'Unnamed Persona',
      'char-concept': data['char-concept'] || prev['char-concept'] || '',
      'char-archetype': data['char-archetype'] || '',
      'char-species': data['char-species'] || '',
      'char-origin': data['char-origin'] || '',
      'char-secondary-origin': data['char-secondary-origin'] || '',
      'char-faction': data['char-faction'] || '',
      'char-occu': data['char-occu'] || '',
      'char-secondary-occu': data['char-secondary-occu'] || '',
      'char-age': data['char-age'] || '28',
      'char-gender': data['char-gender'] || 'Unspecified',
      'char-height': data['char-height'] || "5'11\"",
      'char-weight': data['char-weight'] || '180 lbs',
      'char-style': data['char-style'] || '',
      'char-motive': data['char-motive'] || '',
      role: data.roleInStory || data.role || '',
      summary: data.summary || '',
      backstory: data.backstory || '',
      strength: data.strength ?? data.rawAttributes?.['attr-strength'] ?? data['attr-strength'] ?? 0,
      agility: data.agility ?? data.rawAttributes?.['attr-agility'] ?? data['attr-agility'] ?? 0,
      stamina: data.stamina ?? data.rawAttributes?.['attr-stamina'] ?? data['attr-stamina'] ?? 0,
      intellect: data.intellect ?? data.rawAttributes?.['attr-intellect'] ?? data['attr-intellect'] ?? 0,
      wisdom: data.wisdom ?? data.rawAttributes?.['attr-wisdom'] ?? data['attr-wisdom'] ?? 0,
      charisma: data.charisma ?? data.rawAttributes?.['attr-charisma'] ?? data['attr-charisma'] ?? 0,
      technologyLevel: data.technologyLevel ?? data['tech-level'] ?? 3,
      metaLevel: data.metaLevel ?? data['magic-level'] ?? data['meta-level'] ?? 3,
      baseTechLevel: data.baseTechLevel ?? data['base-tech-level'] ?? 3,
      baseMetaLevel: data.baseMetaLevel ?? data['base-meta-level'] ?? 3,
      archetypeAllocations: data.archetypeAllocations || { attributes: {}, skills: {}, traits: [], features: [] },
      speciesAllocations: data.speciesAllocations || { skills: {}, traits: [], features: [], attributes: {} },
      originAllocations: data.originAllocations || { skills: {}, traits: [], features: [] },
      factionAllocations: data.factionAllocations || { skills: {}, traits: [], features: [] },
      occuAllocations: data.occuAllocations || { skills: {}, traits: [], features: [] },
      generalAllocations: data.generalAllocations || { skills: {}, traits: [], features: [] },
      skills: data.skills || [],
      traits: data.traits || [],
      features: data.features || [],
      weapons: data.weapons || [],
      armor: data.armor || [],
      gear: data.gear || [],
      mecha: data.mecha || [],
      architecture: data.architecture || [],
      other: data.other || [],
      notes: data.notes || []
    }));

    if (data['char-archetype']) {
      const arch = findCanonicalCatalogItem('archetypes', data['char-archetype'], dbData);
      if (arch) {
        setChassisApplied(true);
      }
    }
    setBastionNotice(`Loaded persona draft "${data['char-name'] || 'Persona'}" from BASTION Staged Persona.`);
  };

  useEffect(() => {
    if (isOpen) {
      try {
        const stored = localStorage.getItem('bastion_staged_draft');
        if (stored) {
          const parsed = JSON.parse(stored);
          loadBastionDraft(parsed);
          localStorage.removeItem('bastion_staged_draft');
        }
      } catch (err) {
        console.warn('Failed to parse bastion_staged_draft:', err);
      }
    }
  }, [isOpen, dbData.species, dbData.archetypes]);

  useEffect(() => {
    const handleGuidedOpen = (e) => {
      if (e?.detail) {
        loadBastionDraft(e.detail);
      }
    };
    window.addEventListener('open-folio-guided-creator', handleGuidedOpen);
    return () => window.removeEventListener('open-folio-guided-creator', handleGuidedOpen);
  }, [dbData.species, dbData.archetypes]);

  const handleApplyArchetypeAttributeSplit = () => {
    const arch = selectedArchetypeObj || (dbData.archetypes || []).find(a => a.name === draft['char-archetype']);
    const prim = mapAttrToDraftKey(arch?.primary_attribute) || 'agility';
    const sec = mapAttrToDraftKey(arch?.secondary_attribute) || 'intellect';

    setDraft(prev => ({
      ...prev,
      strength: 0,
      agility: 0,
      stamina: 0,
      intellect: 0,
      wisdom: 0,
      charisma: 0,
      [prim]: 3,
      [sec]: 2
    }));
    setBastionNotice(`Allocated Archetype Standard Attributes: ${prim.toUpperCase()} (+3), ${sec.toUpperCase()} (+2) [25 CP].`);
  };

  const handleApplyBalancedAttributeSplit = () => {
    setDraft(prev => ({
      ...prev,
      strength: 1,
      agility: 1,
      stamina: 1,
      intellect: 1,
      wisdom: 1,
      charisma: 1
    }));
    setBastionNotice('Allocated Balanced Attributes: +1 across all 6 core attributes [30 CP].');
  };

  const handleAutoDistributeFoundation = () => {
    const expandCortexSkillNames = (rawEntries) => {
      const expanded = expandSkillGroupPatterns(rawEntries, dbData.skills);
      const names = [];
      const seen = new Set();
      (expanded.items || []).forEach((item) => {
        const resolved = resolveCanonicalOrCortexSkill(item, dbData.skills);
        const sName = resolved?.name || item?.name;
        if (!sName) return;
        const key = sName.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          names.push(sName);
        }
      });
      return names;
    };

    const distributeToSlice = (skillNames, maxTotal = 20) => {
      const allocMap = {};
      if (!skillNames || skillNames.length === 0) return allocMap;
      let remainingSP = maxTotal;
      const slice = skillNames.slice(0, 5);
      slice.forEach((sk, idx) => {
        const r = (idx === 0)
          ? Math.min(6, remainingSP - (Math.min(5, slice.length - 1) * 3))
          : Math.min(6, Math.floor(remainingSP / (slice.length - idx)));
        const alloc = Math.max(0, Math.min(r, remainingSP));
        if (alloc > 0) {
          allocMap[sk] = alloc;
          remainingSP -= alloc;
        }
      });
      if (remainingSP > 0 && slice[0]) {
        allocMap[slice[0]] = Math.min(6, (allocMap[slice[0]] || 0) + remainingSP);
      }
      return allocMap;
    };

    setDraft(prev => {
      const next = { ...prev };

      // 1. Origin Foundation: 20 SP across society skills + 2 traits
      if (selectedOriginObj) {
        const oSkills = expandCortexSkillNames(extractNameList(selectedOriginObj.society_skills || selectedOriginObj.skills));
        const oTraits = extractNameList(selectedOriginObj.traits || selectedOriginObj.trait);
        next.originAllocations = {
          ...next.originAllocations,
          skills: distributeToSlice(oSkills, 20),
          traits: oTraits.slice(0, 2)
        };
      }

      // 2. Faction Foundation: 20 SP across faction skills + 2 benefits/traits/features
      if (selectedFactionObj) {
        const fSkills = expandCortexSkillNames(extractNameList(selectedFactionObj.skill_package || selectedFactionObj.skills));
        const fTraits = extractNameList(selectedFactionObj.traits || selectedFactionObj.trait);
        const fFeats = extractNameList(selectedFactionObj.features || selectedFactionObj.bonus_features || selectedFactionObj.benefits);
        next.factionAllocations = {
          ...next.factionAllocations,
          skills: distributeToSlice(fSkills, 20),
          traits: fTraits.slice(0, 2),
          features: fFeats.slice(0, 1)
        };
      }

      // 3. Occupation Foundation: 20 SP across professional skills + 2 traits
      if (selectedOccupationObj) {
        const occSkillsList = expandCortexSkillNames(extractNameList(selectedOccupationObj.professional_skills || selectedOccupationObj.skills));
        const occTraitsList = extractNameList(selectedOccupationObj.traits || selectedOccupationObj.trait);
        next.occuAllocations = {
          ...next.occuAllocations,
          skills: distributeToSlice(occSkillsList, 20),
          traits: occTraitsList.slice(0, 2)
        };
      }

      return next;
    });
    setBastionNotice('Auto-distributed canonical foundation packages (20 Origin SR, 20 Faction SR, 20 Occupation SR) and background traits.');
  };

  // ------------------- ALLOCATION & PROPERTY HELPERS -------------------
  const updatePoolSkillRank = (poolKey, skillName, newRank, delta, maxSP, isGeneral = false) => {
    const isFoundationPool = ['speciesAllocations', 'originAllocations', 'factionAllocations', 'occuAllocations', 'archetypeAllocations'].includes(poolKey);
    const resolved = resolveCanonicalOrCortexSkill(skillName, dbData.skills, { allowOrSplit: true });
    if (isFoundationPool && !resolved && parseInt(newRank, 10) > 0) {
      return;
    }
    const targetSkillKey = resolved?.name || skillName;

    setDraft(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentSkills = { ...(pool.skills || {}) };
      if (targetSkillKey !== skillName && skillName in currentSkills) {
        delete currentSkills[skillName];
      }
      if (newRank > 0) {
        currentSkills[targetSkillKey] = newRank;
      } else {
        delete currentSkills[targetSkillKey];
      }
      return {
        ...prev,
        [poolKey]: {
          ...pool,
          skills: currentSkills
        }
      };
    });
  };

  const togglePoolTrait = (poolKey, traitName, traitObj, maxTraits, isGeneral = false) => {
    setDraft(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentTraits = [...(pool.traits || [])];
      const exists = currentTraits.includes(traitName);
      let nextTraits;
      if (exists) {
        nextTraits = currentTraits.filter(t => t !== traitName);
      } else {
        if (poolKey === 'originAllocations') {
          if (currentTraits.length >= maxTraits && bpRemaining < 1) {
            showToast({ type: 'warn', title: 'Insufficient CP', text: 'Not enough remaining CP to purchase an additional origin trait (Cost: 1 CP each beyond 2 free).' });
            return prev;
          }
        } else if (!isGeneral && currentTraits.length >= maxTraits) {
          showToast({ type: 'warn', title: 'Trait Limit Reached', text: `Maximum of ${maxTraits} traits already selected in this pool.` });
          return prev;
        }
        if (isGeneral && bpRemaining < 1) {
          showToast({ type: 'warn', title: 'Insufficient CP', text: 'Not enough remaining CP to purchase an additional trait (Cost: 1 CP).' });
          return prev;
        }
        nextTraits = [...currentTraits, traitName];
      }
      return {
        ...prev,
        [poolKey]: {
          ...pool,
          traits: nextTraits
        }
      };
    });
  };

  const removePoolTrait = (poolKey, traitName) => {
    setDraft(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentTraits = Array.isArray(pool.traits) ? pool.traits : [];
      return {
        ...prev,
        [poolKey]: {
          ...pool,
          traits: currentTraits.filter(t => t !== traitName)
        }
      };
    });
  };

  const togglePoolFeature = (poolKey, featName, featObj, maxFeats, isGeneral = false) => {
    setDraft(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentFeats = [...(pool.features || [])];
      const exists = currentFeats.includes(featName);
      let nextFeats;
      if (exists) {
        nextFeats = currentFeats.filter(f => f !== featName);
      } else {
        if (!isGeneral && currentFeats.length >= maxFeats) {
          showToast({ type: 'warn', title: 'Feature Limit Reached', text: `Maximum of ${maxFeats} features already selected in this pool.` });
          return prev;
        }
        if (isGeneral && bpRemaining < 3) {
          showToast({ type: 'warn', title: 'Insufficient CP', text: 'Not enough remaining CP to purchase an additional feature (Cost: 3 CP).' });
          return prev;
        }
        nextFeats = [...currentFeats, featName];
      }
      return {
        ...prev,
        [poolKey]: {
          ...pool,
          features: nextFeats
        }
      };
    });
  };

  const removePoolFeature = (poolKey, featName) => {
    setDraft(prev => {
      const pool = prev[poolKey] || { skills: {}, traits: [], features: [] };
      const currentFeats = Array.isArray(pool.features) ? pool.features : [];
      return {
        ...prev,
        [poolKey]: {
          ...pool,
          features: currentFeats.filter(f => f !== featName)
        }
      };
    });
  };

  const allocateSpeciesAttribute = (attrId, delta, maxPoints) => {
    setDraft(prev => {
      const pool = prev.speciesAllocations || { skills: {}, traits: [], features: [], attributes: {} };
      const currentAttrs = { ...(pool.attributes || {}) };
      const currentVal = parseInt(currentAttrs[attrId] || 0, 10);
      const totalSpent = Object.values(currentAttrs).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
      if (delta > 0 && totalSpent >= maxPoints) {
        showToast({ type: 'warn', title: 'Points Allocated', text: `All ${maxPoints} bonus attribute points have been allocated.` });
        return prev;
      }
      if (delta < 0 && currentVal <= 0) return prev;
      const newVal = currentVal + delta;
      if (newVal > 0) currentAttrs[attrId] = newVal;
      else delete currentAttrs[attrId];
      return {
        ...prev,
        speciesAllocations: {
          ...pool,
          attributes: currentAttrs
        }
      };
    });
  };

  const sumPropertyWeight = (list) => {
    return (list || []).reduce((acc, item) => {
      if (typeof item === 'object' && item !== null) {
        const wt = parseFloat(item.weight ?? item.wt ?? item.mass ?? 0) || 0;
        const qty = parseInt(item.qty ?? item.quantity ?? 1, 10) || 1;
        return acc + (wt * qty);
      }
      return acc;
    }, 0);
  };

  const handleAddPropertyItem = (category, item) => {
    if (!item) return;
    const catKey = category === 'weaponry' ? 'weapons' : category === 'armoring' ? 'armor' : category === 'mech' ? 'mecha' : category;
    const currentList = Array.isArray(draft[catKey]) ? [...draft[catKey]] : [];
    
    const existingIndex = currentList.findIndex(existing => {
      const eName = typeof existing === 'object' ? (existing.name || existing.id) : String(existing);
      const iName = typeof item === 'object' ? (item.name || item.id) : String(item);
      return eName.toLowerCase() === iName.toLowerCase();
    });

    if (existingIndex >= 0) {
      const existing = typeof currentList[existingIndex] === 'object' ? { ...currentList[existingIndex] } : { name: currentList[existingIndex] };
      existing.qty = (parseInt(existing.qty || existing.quantity || 1, 10)) + 1;
      currentList[existingIndex] = existing;
    } else {
      const costCr = parseInt(item.cost ?? item.price ?? item.credit_value ?? item.costs?.credits ?? 50, 10) || 0;
      const dcVal = item.craft_dc !== undefined && item.craft_dc !== null && item.craft_dc !== ''
        ? parseInt(item.craft_dc, 10)
        : (item.purchase_dc !== undefined && item.purchase_dc !== null && item.purchase_dc !== ''
          ? parseInt(item.purchase_dc, 10)
          : calculateDCFromCredits(costCr));

      currentList.push({
        id: item.id || `prop_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        name: item.name || item.id || 'Unnamed Item',
        category: category,
        qty: item.qty || 1,
        weight: parseFloat(item.weight ?? item.wt ?? item.mass ?? 0.5) || 0,
        craft_dc: dcVal,
        purchase_dc: dcVal,
        cost: costCr,
        credit_value: costCr,
        costs: {
          credits: costCr,
          bp: 0,
          cp: 0
        },
        tl: item.tl || item.tech_level || 3,
        ml: item.ml || item.meta_level || 0,
        recommended_tl: normalizeChipList(item.recommended_tl),
        recommended_ml: normalizeChipList(item.recommended_ml),
        keywords: item.keywords || '',
        negative_keywords: item.negative_keywords || '',
        description: item.description || item.notes || item.mechanics || '',
        damage: item.damage || '',
        armor: item.armor || item.armor_value || '',
        type: item.type || item.weapon_type || item.armor_type || item.gear_type || ''
      });
    }

    setDraft(prev => ({
      ...prev,
      [catKey]: currentList
    }));
    showToast({ type: 'success', title: 'Item Added', text: `Added "${item.name}" to ${category}.` });
  };

  const handleUpdatePropertyQty = (catKey, index, delta) => {
    const list = Array.isArray(draft[catKey]) ? [...draft[catKey]] : [];
    if (!list[index]) return;
    const item = typeof list[index] === 'object' ? { ...list[index] } : { name: list[index] };
    const newQty = (parseInt(item.qty || item.quantity || 1, 10)) + delta;
    if (newQty <= 0) {
      list.splice(index, 1);
    } else {
      item.qty = newQty;
      list[index] = item;
    }
    setDraft(prev => ({ ...prev, [catKey]: list }));
  };

  const handleRemovePropertyItem = (catKey, index) => {
    const list = Array.isArray(draft[catKey]) ? [...draft[catKey]] : [];
    list.splice(index, 1);
    setDraft(prev => ({ ...prev, [catKey]: list }));
  };

  const handleAddCustomPropertyItem = () => {
    if (!customPropertyForm.name.trim()) {
      showToast({ type: 'warn', title: 'Missing Name', text: 'Please enter a name for the custom item.' });
      return;
    }
    const cat = customPropertyForm.category || 'gear';
    const catKey = cat === 'weaponry' ? 'weapons' : cat === 'armoring' ? 'armor' : cat === 'mech' ? 'mecha' : cat;
    const currentList = Array.isArray(draft[catKey]) ? [...draft[catKey]] : [];

    const costCr = Math.max(0, parseInt(customPropertyForm.cost, 10) || 0);
    const dcVal = customPropertyForm.craft_dc !== undefined && customPropertyForm.craft_dc !== ''
      ? Math.max(0, parseInt(customPropertyForm.craft_dc, 10) || 0)
      : calculateDCFromCredits(costCr);

    currentList.push({
      id: `prop_custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: customPropertyForm.name.trim(),
      category: cat,
      qty: Math.max(1, parseInt(customPropertyForm.qty, 10) || 1),
      weight: Math.max(0, parseFloat(customPropertyForm.weight) || 0),
      craft_dc: dcVal,
      purchase_dc: dcVal,
      cost: costCr,
      credit_value: costCr,
      costs: {
        credits: costCr,
        bp: 0,
        cp: 0
      },
      tl: Math.min(5, Math.max(0, parseInt(customPropertyForm.tl, 10) || 3)),
      ml: Math.min(5, Math.max(0, parseInt(customPropertyForm.ml, 10) || 0)),
      recommended_tl: normalizeChipList(customPropertyForm.recommended_tl),
      recommended_ml: normalizeChipList(customPropertyForm.recommended_ml),
      keywords: customPropertyForm.keywords || '',
      negative_keywords: customPropertyForm.negative_keywords || '',
      description: customPropertyForm.notes || '',
      notes: customPropertyForm.notes || ''
    });

    setDraft(prev => ({ ...prev, [catKey]: currentList }));
    setCustomPropertyForm({
      name: '',
      category: cat,
      qty: 1,
      weight: 0.5,
      craft_dc: 10,
      purchase_dc: 10,
      cost: 160,
      credit_value: 160,
      notes: '',
      tl: 3,
      ml: 0,
      recommended_tl: '2, 3',
      recommended_ml: '0',
      keywords: '',
      negative_keywords: ''
    });
    setIsAddingCustomProperty(false);
    showToast({ type: 'success', title: 'Custom Item Created', text: `Added "${customPropertyForm.name.trim()}" to manifest.` });
  };

  const handleAddStarterKit = () => {
    const starterItems = [
      { cat: 'weapons', name: 'Laser Pistol', weight: 3, craft_dc: 14, purchase_dc: 14, cost: 500, credit_value: 500, tl: 3, damage: '2d6 Energy', description: 'Standard military and civilian directed-energy sidearm.' },
      { cat: 'armor', name: 'Ballistic Mesh Vest', weight: 6, craft_dc: 14, purchase_dc: 14, cost: 450, credit_value: 450, tl: 3, armor: 'AV 3', description: 'Flexible ballistic fiber torso protection against kinetic and energy lacerations.' },
      { cat: 'gear', name: 'Standard Field Commlink', weight: 0.5, craft_dc: 10, purchase_dc: 10, cost: 150, credit_value: 150, tl: 3, description: 'Secure multi-band planetary communicator and micro-data slate.' },
      { cat: 'gear', name: 'Trauma Medkit', weight: 2, craft_dc: 12, purchase_dc: 12, cost: 250, credit_value: 250, tl: 3, description: 'Emergency surgical foam, dermal sealants, and biomonitor injector.' },
      { cat: 'gear', name: 'Omni-Tool Utility Rig', weight: 1.5, craft_dc: 11, purchase_dc: 11, cost: 200, credit_value: 200, tl: 3, description: 'High-frequency rotary head, laser welder, and micro-diagnostics scanner.' },
      { cat: 'other', name: 'Emergency Ration Packs (x7)', weight: 3.5, qty: 7, craft_dc: 7, purchase_dc: 7, cost: 70, credit_value: 70, tl: 3, description: 'Standard high-nutrient compact planetary survival paste.' }
    ];

    setDraft(prev => {
      const next = { ...prev };
      starterItems.forEach(item => {
        const catKey = item.cat;
        const currentList = Array.isArray(next[catKey]) ? [...next[catKey]] : [];
        if (!currentList.some(existing => (existing.name || '').toLowerCase() === item.name.toLowerCase())) {
          currentList.push({
            id: `starter_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
            ...item
          });
        }
        next[catKey] = currentList;
      });
      return next;
    });
    showToast({ type: 'success', title: 'Starter Kit Added', text: 'Added standard persona survival field kit to property manifest.' });
  };

  // ------------------- STEP RENDERS -------------------
  
  const renderConcept = () => {
    const filteredArchetypes = (dbData.archetypes || [])
      .filter(a => {
        if (archetypeSphereFilter !== 'All') {
          if (!(a.sphere || '').toLowerCase().includes(archetypeSphereFilter.toLowerCase())) return false;
        }

        if (archetypeSearchQuery.trim()) {
          const q = archetypeSearchQuery.toLowerCase().trim();
          const name = (a.name || a.id || '').toLowerCase();
          const concept = (a.core_concept || a.concept || a.description || '').toLowerCase();
          const prim = (a.primary_attribute || '').toLowerCase();
          const sec = (a.secondary_attribute || '').toLowerCase();
          const role = (a.tactical_role || '').toLowerCase();
          const kw = (Array.isArray(a.keywords) ? a.keywords.join(' ') : String(a.keywords || '')).toLowerCase();
          const negKw = (Array.isArray(a.negative_keywords) ? a.negative_keywords.join(' ') : String(a.negative_keywords || '')).toLowerCase();
          return (
            name.includes(q) ||
            concept.includes(q) ||
            prim.includes(q) ||
            sec.includes(q) ||
            role.includes(q) ||
            kw.includes(q) ||
            negKw.includes(q)
          );
        }

        return true;
      })
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

    return (
      <div className="space-y-6 w-full">
        <div>
          <h3 className="text-xl font-bold text-cyan-400">Concept & Identity</h3>
          <p className="text-sm text-slate-400">Establish the baseline identity, physical profile, narrative foundation, and optional Archetype chassis of your persona.</p>
        </div>

        {/* BASTION 5-Pillar Auto-Synthesizer Panel */}
        <div className="p-4 sm:p-5 bg-gradient-to-br from-cyan-950/40 via-slate-900 to-indigo-950/30 border border-cyan-500/40 rounded-xl space-y-4 shadow-xl ring-1 ring-cyan-500/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-500/20 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Bot size={22} className="animate-pulse" />
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-blue-400 flex items-center gap-2">
                  BASTION 5-Pillar Auto-Synthesizer
                </h4>
                <p className="text-[11px] text-slate-400">
                  Strictly grounded in canonical database: Archetype → Species → Faction → Origin → Occupation.
                </p>
              </div>
            </div>
            <span className="self-start sm:self-auto text-[10px] uppercase font-mono px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-700/50 font-bold">
              Database Grounded • Zero Fabrications
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={bastionPrompt}
                onChange={e => setBastionPrompt(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleBastionAutoBuild();
                  }
                }}
                placeholder="Enter persona concept or trope (e.g. 'covert stealth sniper', 'void privateer', 'combat trauma medic')..."
                className="flex-1 bg-slate-950/90 border border-slate-700 focus:border-cyan-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none transition-all shadow-inner"
              />
              <button
                type="button"
                onClick={() => handleBastionAutoBuild()}
                disabled={isSynthesizing}
                className="px-4 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 cursor-pointer shrink-0"
              >
                {isSynthesizing ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Synthesizing...</span>
                  </>
                ) : (
                  <>
                    <Wand2 size={14} />
                    <span>Auto-Build</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* BASTION Synthesis Result Card */}
          {bastionSynthesisReport && (
            <div className="p-3.5 bg-slate-950/90 border border-emerald-500/40 rounded-lg space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  BASTION 5-Pillar Synthesis Applied to Wizard Draft
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  10 Steps Populated
                </span>
              </div>

              {/* 5 Pillar Badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2.5 py-1 rounded bg-amber-950/60 border border-amber-500/40 text-amber-300 text-[11px] font-bold flex items-center gap-1">
                  <Compass size={12} className="text-amber-400" />
                  1. Archetype: {bastionSynthesisReport.pillars.archetype.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 text-[11px] font-bold flex items-center gap-1">
                  <Dna size={12} className="text-cyan-400" />
                  2. Species: {bastionSynthesisReport.pillars.species.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-purple-950/60 border border-purple-500/40 text-purple-300 text-[11px] font-bold flex items-center gap-1">
                  <Shield size={12} className="text-purple-400" />
                  3. Faction: {bastionSynthesisReport.pillars.faction.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold flex items-center gap-1">
                  <BookOpen size={12} className="text-emerald-400" />
                  4. Origin: {bastionSynthesisReport.pillars.origin.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-sky-950/60 border border-sky-500/40 text-sky-300 text-[11px] font-bold flex items-center gap-1">
                  <User size={12} className="text-sky-400" />
                  5. Occupation: {bastionSynthesisReport.pillars.occupation.name}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                <span>
                  Allocated: {bastionSynthesisReport.allocationsReport.skillsCount} skills • {bastionSynthesisReport.allocationsReport.traitsCount} traits • {bastionSynthesisReport.allocationsReport.featuresCount} features • {bastionSynthesisReport.allocationsReport.weaponsCount} weapons • {bastionSynthesisReport.allocationsReport.armorCount} armor.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(9)}
                    className="px-2.5 py-1 bg-emerald-900/60 hover:bg-emerald-800 text-emerald-300 border border-emerald-600/40 rounded text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                  >
                    Jump to Review <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Persona Name / Callsign</label>
              <input 
                type="text" value={draft['char-name']} onChange={e => updateDraft('char-name', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all" 
                placeholder="e.g. Commander Xy'larra, Dash Rendar" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Persona Concept</label>
              <input 
                type="text" value={draft['char-concept']} onChange={e => updateDraft('char-concept', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all" 
                placeholder="e.g. Cybernetic Infiltrator, Void Diplomat" 
              />
            </div>
          </div>

          {/* Archetype Chassis Selector (Optional) */}
          <div className="p-4 bg-slate-900/90 border border-cyan-500/30 rounded-xl space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass size={18} className="text-cyan-400" />
                <span className="text-sm font-bold text-white uppercase tracking-wider">Archetype Chassis (Optional 80-CP Blueprint)</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">100 Tangent Archetypes</span>
            </div>

            {/* Search Input for Archetype */}
            <div className="relative">
              <input
                type="text"
                value={archetypeSearchQuery}
                onChange={e => setArchetypeSearchQuery(e.target.value)}
                placeholder="Search archetypes by name, concept, attributes, directives, or railguards..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-7 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
              />
              <Search size={13} className="absolute left-2.5 top-2.5 text-slate-500" />
              {archetypeSearchQuery && (
                <button
                  type="button"
                  onClick={() => setArchetypeSearchQuery('')}
                  className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
                >✕</button>
              )}
            </div>

            {/* Sphere Filter Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['Sentinels', 'Operatives', 'Visionaries', 'Savants', 'All'].map(sp => {
                const isSelected = archetypeSphereFilter === sp;
                const count = sp === 'All' ? (dbData.archetypes || []).length
                  : (dbData.archetypes || []).filter(a => (a.sphere || '').toLowerCase().includes(sp.toLowerCase())).length;

                return (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setArchetypeSphereFilter(sp)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{sp}</span>
                    <span className="text-[10px] opacity-75 font-mono">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Archetype Sortable List */}
            {draft['char-archetype'] && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    updateDraft('char-archetype', '');
                    setSelectedArchetypeObj(null);
                    setChassisApplied(false);
                  }}
                  className="text-[11px] font-mono text-slate-400 hover:text-rose-400 underline cursor-pointer"
                >
                  Clear Archetype (Use Open Point-Buy)
                </button>
              </div>
            )}
            <SortablePillarList
              caption="Archetype Blueprints"
              items={filteredArchetypes}
              getRowKey={(a) => a.id || a.name}
              isRowSelected={(a) => draft['char-archetype'] === a.name}
              onSelectRow={(a) => {
                updateDraft('char-archetype', a.name);
                setChassisApplied(false);
              }}
              maxHeightClass="max-h-[260px]"
              accentTheme="cyan"
              emptyMessage="No matching archetypes found."
              columns={[
                {
                  key: 'name',
                  label: 'Archetype',
                  sortValue: (a) => a.name || '',
                  render: (a, isSelected) => (
                    <div className="flex flex-col">
                      <span className={isSelected ? 'text-cyan-300 font-bold' : 'text-slate-100'}>{a.name}</span>
                      {a.core_concept && (
                        <span className="text-[10px] text-slate-400 truncate max-w-[220px] font-normal">{a.core_concept}</span>
                      )}
                    </div>
                  )
                },
                {
                  key: 'sphere',
                  label: 'Sphere',
                  sortValue: (a) => a.sphere || '',
                  render: (a) => (
                    <span className="text-[10px] font-mono text-slate-300">{a.sphere?.split(' ')[0] || 'General'}</span>
                  )
                },
                {
                  key: 'attrs',
                  label: 'Key Attrs',
                  sortValue: (a) => `${a.primary_attribute || ''} ${a.secondary_attribute || ''}`,
                  render: (a) => (
                    <span className="text-[10px] font-mono text-cyan-300">
                      +3 {a.primary_attribute || '—'} / +2 {a.secondary_attribute || '—'}
                    </span>
                  )
                },
                {
                  key: 'tier',
                  label: 'Tier',
                  sortValue: (a) => {
                    const { tl, ml } = formatNonBaselineTierTags(a);
                    return `${tl ?? 3}-${ml ?? 3}`;
                  },
                  render: (a) => {
                    const { tags } = formatNonBaselineTierTags(a);
                    if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                    return (
                      <div className="flex flex-wrap gap-1">
                        {tags.map(tag => (
                          <span
                            key={tag.axis}
                            className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border ${
                              tag.axis === 'TL'
                                ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
                                : 'bg-purple-950/80 text-purple-300 border-purple-500/40'
                            }`}
                          >
                            {tag.axis}{tag.value}
                          </span>
                        ))}
                      </div>
                    );
                  }
                },
                {
                  key: 'synergy',
                  label: 'Synergy',
                  type: 'number',
                  align: 'right',
                  sortValue: (a) => {
                    const rec = (stagedArchetypeRecs || []).find(r =>
                      (r.archetype?.name || r.name || '').toLowerCase() === (a.name || '').toLowerCase()
                    );
                    return rec ? rec.score : 0;
                  },
                  render: (a) => {
                    const rec = (stagedArchetypeRecs || []).find(r =>
                      (r.archetype?.name || r.name || '').toLowerCase() === (a.name || '').toLowerCase()
                    );
                    return rec ? (
                      <span className="text-[10px] font-mono text-cyan-300 font-bold">{rec.score} pts</span>
                    ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
                  }
                }
              ]}
            />

            {/* Archetype Details Card */}
            {selectedArchetypeObj && (
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div>
                    <span className="font-bold text-white text-sm">{selectedArchetypeObj.name}</span>
                    <span className="text-[10px] ml-2 px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                      {selectedArchetypeObj.sphere}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 font-bold">80 CP Chassis</span>
                </div>

                {selectedArchetypeObj.core_concept && (
                  <p className="text-slate-300 italic text-[11px]">
                    "{selectedArchetypeObj.core_concept}"
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-500 font-semibold block">Key Attributes:</span>
                    <span className="text-cyan-300 font-bold">+3 {selectedArchetypeObj.primary_attribute}</span>
                    <span className="text-slate-400">, </span>
                    <span className="text-amber-300 font-bold">+2 {selectedArchetypeObj.secondary_attribute}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold block">Tactical Role:</span>
                    <span className="text-slate-300">{selectedArchetypeObj.tactical_role || 'Specialist'}</span>
                  </div>
                </div>

                {selectedArchetypeObj.essential_skills?.length > 0 && (
                  <div className="text-[11px]">
                    <span className="text-slate-500 font-semibold block">Essential Skills:</span>
                    <span className="text-slate-300">{selectedArchetypeObj.essential_skills.join(', ')}</span>
                  </div>
                )}

                {(selectedArchetypeObj.signature_traits || selectedArchetypeObj.signature_features)?.length > 0 && (
                  <div className="text-[11px]">
                    <span className="text-slate-500 font-semibold block">Signature Traits (1 CP):</span>
                    <span className="text-slate-300">{(selectedArchetypeObj.signature_traits || selectedArchetypeObj.signature_features).join(', ')}</span>
                  </div>
                )}

                <div className="pt-2">
                  {!chassisApplied ? (
                    <button
                      type="button"
                      onClick={() => applyArchetypeChassis(selectedArchetypeObj)}
                      className="w-full py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 text-xs transition-all cursor-pointer"
                    >
                      <Sparkles size={14} />
                      Apply 80-CP Archetype Chassis (+3 Prim, +2 Sec, Skills & Signature Traits)
                    </button>
                  ) : (
                    <div className="p-2 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-xs text-emerald-300 flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check size={14} className="text-emerald-400"/>
                        80-CP Chassis Applied (+3 {selectedArchetypeObj.primary_attribute}, +2 {selectedArchetypeObj.secondary_attribute}, Skills & Signature Traits).
                      </span>
                      <button 
                        type="button"
                        onClick={() => applyArchetypeChassis(selectedArchetypeObj)} 
                        className="text-xs underline text-emerald-400 hover:text-emerald-200 cursor-pointer"
                      >
                        Re-apply
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Age</label>
              <input type="text" value={draft['char-age']} onChange={e => updateDraft('char-age', e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs" placeholder="28" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Gender / Pronouns</label>
              <input type="text" value={draft['char-gender']} onChange={e => updateDraft('char-gender', e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs" placeholder="Female / They" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-300">Height</label>
                {(() => {
                  const val = draft['char-height'] || '';
                  const conv = getHeightConversion(val);
                  if (conv && !val.includes(`[${conv}]`)) {
                    return <span className="text-[10px] font-mono text-cyan-300">≈ [{conv}]</span>;
                  }
                  return null;
                })()}
              </div>
              <input
                type="text"
                value={draft['char-height']}
                onChange={e => updateDraft('char-height', e.target.value)}
                onBlur={e => {
                  const formatted = formatHeightWithConversion(e.target.value);
                  if (formatted !== e.target.value) {
                    updateDraft('char-height', formatted);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs focus:border-cyan-500 outline-none"
                placeholder="5'11&quot; or 1.80m"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-300">Weight</label>
                {(() => {
                  const val = draft['char-weight'] || '';
                  const conv = getWeightConversion(val);
                  if (conv && !val.includes(`[${conv}]`)) {
                    return <span className="text-[10px] font-mono text-cyan-300">≈ [{conv}]</span>;
                  }
                  return null;
                })()}
              </div>
              <input
                type="text"
                value={draft['char-weight']}
                onChange={e => updateDraft('char-weight', e.target.value)}
                onBlur={e => {
                  const formatted = formatWeightWithConversion(e.target.value);
                  if (formatted !== e.target.value) {
                    updateDraft('char-weight', formatted);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs focus:border-cyan-500 outline-none"
                placeholder="180 lbs or 82kg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Physical Style & Appearance</label>
            <input 
              type="text" value={draft['char-style']} onChange={e => updateDraft('char-style', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-xs focus:border-cyan-500 outline-none" 
              placeholder="e.g. Scuffed blast-vest, neon cyber-optics, rugged traveler coat" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Core Motivation / Driving Goal</label>
            <input 
              type="text" value={draft['char-motive']} onChange={e => updateDraft('char-motive', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-xs focus:border-cyan-500 outline-none" 
              placeholder="e.g. Pay off debt to the Syndicate, unlock ancient Progenitor ruins" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Brief Backstory & Origins (Optional)</label>
            <textarea 
              rows={2}
              value={draft.backstory} onChange={e => updateDraft('backstory', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-xs focus:border-cyan-500 outline-none resize-none" 
              placeholder="Brief notes on background, past missions, or defining events..." 
            />
          </div>
        </div>
      </div>
    );
  };

  const renderSelectionList = (title, items, selectedName, onSelect, icon = <User size={16}/>) => (
    <div className="space-y-4 w-full h-full flex flex-col">
      <div>
        <h3 className="text-xl font-bold text-cyan-400">{title}</h3>
        <p className="text-sm text-slate-400">Select an option to define your persona's background archetype.</p>
      </div>
      
      {isLoadingData && items.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin text-cyan-500"><Search size={32} /></div>
        </div>
      ) : items.length === 0 ? (
        <div className="p-8 text-center bg-slate-900/50 rounded-xl border border-slate-800 text-slate-400">
          <p>No predefined database entries found. You may enter a custom {title} name below:</p>
          <div className="mt-4 max-w-md mx-auto flex gap-2">
            <input
              type="text"
              defaultValue={selectedName}
              placeholder={`Enter custom ${title}...`}
              id={`custom_${title}`}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-lg p-2 text-white"
            />
            <button
              onClick={() => {
                const el = document.getElementById(`custom_${title}`);
                if (el && el.value.trim()) onSelect({ name: el.value.trim() });
              }}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg"
            >
              Set
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 pb-4">
          {items.map(item => {
            const name = item.name || item.title || item.id;
            const isSelected = selectedName === name;
            return (
              <div 
                key={item.id || name} 
                onClick={() => onSelect(item)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-cyan-950/40 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]' 
                    : 'bg-slate-800/40 border-slate-700 hover:border-slate-500 hover:bg-slate-800/80'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className={`font-bold flex items-center gap-2 ${isSelected ? 'text-cyan-300' : 'text-slate-200'}`}>
                    {icon} {name}
                  </h4>
                  {item.cp !== undefined && item.cp !== 0 && (
                    <span className="text-xs font-bold bg-slate-900 px-2 py-1 rounded text-amber-400 border border-amber-500/30">
                      {item.cp} CP
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 line-clamp-3">{item.description || 'No description available.'}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderSpecies = () => {
    const activeLineages = Array.isArray(dbData?.species_lineage) && dbData.species_lineage.length > 0
      ? dbData.species_lineage
      : SPECIES_LINEAGES;
    const filteredSpecies = (dbData.species || []).filter(sp => {
      const resolvedParent = resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species || '';
      const parentName = resolvedParent.toLowerCase();
      const name = (sp.name || '').toLowerCase();
      const title = (sp.title || '').toLowerCase();
      const desc = (sp.description || '').toLowerCase();
      const homeworld = (sp.homeworld || '').toLowerCase();
      const kw = (sp.keywords || '').toLowerCase();
      const negKw = (sp.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(sp.recommended_tl) ? sp.recommended_tl.join(' ') : String(sp.recommended_tl || '');
      const recMl = Array.isArray(sp.recommended_ml) ? sp.recommended_ml.join(' ') : String(sp.recommended_ml || '');

      // Lineage filter
      if (speciesLineageFilter !== 'All') {
        if (!doesSpeciesMatchLineage(sp, speciesLineageFilter, activeLineages)) return false;
      }

      // Search query across name, description, lineage, homeworld, keywords, and railguards
      if (speciesSearchQuery.trim()) {
        const q = speciesSearchQuery.toLowerCase().trim();
        return (
          name.includes(q) ||
          title.includes(q) ||
          desc.includes(q) ||
          parentName.includes(q) ||
          homeworld.includes(q) ||
          kw.includes(q) ||
          negKw.includes(q) ||
          recTl.includes(q) ||
          recMl.includes(q)
        );
      }

      return true;
    });

    return (
      <div className="space-y-4 w-full h-full flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Dna className="text-cyan-400" size={22} />
              <span>Species &amp; Transhuman Lineages</span>
            </h3>
            <p className="text-sm text-slate-400">
              Select your persona's species to establish inherent traits, attribute modifiers, setting compatibility, and biology.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              value={speciesSearchQuery}
              onChange={e => setSpeciesSearchQuery(e.target.value)}
              placeholder="Search by name, TL/ML, keywords, or railguards..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
            />
            <Search size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
            {speciesSearchQuery && (
              <button
                onClick={() => setSpeciesSearchQuery('')}
                className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
              >✕</button>
            )}
          </div>
        </div>

        {/* Lineage Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-2 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setSpeciesLineageFilter('All')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
              speciesLineageFilter === 'All'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All ({(dbData.species || []).length})
          </button>
          {activeLineages.map(lin => {
            const count = (dbData.species || []).filter(s => doesSpeciesMatchLineage(s, lin, activeLineages)).length;
            const pillLabel = lin.name;
            return (
              <button
                key={lin.id}
                type="button"
                onClick={() => setSpeciesLineageFilter(lin.name)}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  speciesLineageFilter === lin.name
                    ? 'bg-purple-600 text-white font-bold shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
                title={lin.description}
              >
                <span>{pillLabel}</span>
                {count > 0 && (
                  <span className="text-[10px] px-1 py-0.2 rounded font-mono bg-slate-800 text-slate-400">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sortable Species List */}
        <SortablePillarList
          caption="Species & Transhuman Lineages"
          items={filteredSpecies}
          getRowKey={(sp) => sp.id || sp.name}
          isRowSelected={(sp) => draft['char-species'] === sp.name || draft['char-species'] === sp.title || draft['char-species'] === sp.id}
          onSelectRow={(sp) => {
            updateDraft('char-species', sp.name || sp.title || sp.id);
          }}
          maxHeightClass="max-h-[300px]"
          accentTheme="cyan"
          emptyMessage="No matching species found."
          columns={[
            {
              key: 'name',
              label: 'Species',
              sortValue: (sp) => sp.name || sp.title || '',
              render: (sp, isSelected) => {
                const railguardConflicts = getRailguardConflicts(sp.negative_keywords, draft);
                return (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={isSelected ? 'text-cyan-300 font-bold' : 'text-white font-semibold'}>{sp.name}</span>
                    {railguardConflicts.length > 0 && (
                      <span className="text-[9px] px-1 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-500/50 font-mono">
                        ⚠️ Clash
                      </span>
                    )}
                  </div>
                );
              }
            },
            {
              key: 'lineage',
              label: 'Lineage',
              sortValue: (sp) => resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species || '',
              render: (sp) => (
                <span className="text-[10px] text-purple-300 font-mono">
                  {resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species || '—'}
                </span>
              )
            },
            {
              key: 'cp_cost',
              label: 'Cost',
              type: 'number',
              align: 'right',
              sortValue: (sp) => parseInt(sp.cp_cost ?? sp.cp ?? 10, 10) || 0,
              render: (sp) => (
                <span className="text-[11px] font-mono font-bold text-amber-400">
                  {parseInt(sp.cp_cost ?? sp.cp ?? 10, 10)} CP
                </span>
              )
            },
            {
              key: 'tier',
              label: 'Tier',
              sortValue: (sp) => {
                const { tl, ml } = formatNonBaselineTierTags(sp);
                return `${tl ?? 3}-${ml ?? 3}`;
              },
              render: (sp) => {
                const { tags } = formatNonBaselineTierTags(sp);
                if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                return (
                  <div className="flex flex-wrap gap-1">
                    {tags.map(tag => (
                      <span
                        key={tag.axis}
                        className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border ${
                          tag.axis === 'TL'
                            ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/40'
                            : 'bg-purple-950/90 text-purple-300 border-purple-500/40'
                        }`}
                      >
                        {tag.axis}{tag.value}
                      </span>
                    ))}
                  </div>
                );
              }
            },
            {
              key: 'modifiers',
              label: 'Inherent Attrs',
              sortable: false,
              render: (sp) => {
                const mods = Array.isArray(sp.inherent_attribute_modifiers) ? sp.inherent_attribute_modifiers : [];
                if (mods.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                return (
                  <div className="flex flex-wrap gap-1">
                    {mods.slice(0, 3).map((m, idx) => {
                      const aName = typeof m === 'object' ? (m.attribute || m.name) : String(m);
                      const aVal = typeof m === 'object' ? (m.bonus ?? m.value ?? 1) : 1;
                      return (
                        <span key={idx} className="text-[9px] px-1 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-mono">
                          {aName} {aVal >= 0 ? `+${aVal}` : aVal}
                        </span>
                      );
                    })}
                  </div>
                );
              }
            },
            {
              key: 'synergy',
              label: 'Synergy',
              type: 'number',
              align: 'right',
              sortValue: (sp) => {
                const rec = (stagedSpeciesRecs || []).find(r =>
                  (r.species?.name || r.species?.id || r.name || r.id || '').toLowerCase() === (sp.name || sp.id || '').toLowerCase()
                );
                return rec ? rec.score : 0;
              },
              render: (sp) => {
                const rec = (stagedSpeciesRecs || []).find(r =>
                  (r.species?.name || r.species?.id || r.name || r.id || '').toLowerCase() === (sp.name || sp.id || '').toLowerCase()
                );
                return rec ? (
                  <span className="text-[10px] font-mono text-cyan-300 font-bold">{rec.score} pts</span>
                ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
              }
            }
          ]}
        />

        {/* Compact Selected Species Inspector */}
        {selectedSpeciesObj && (() => {
          const sp = selectedSpeciesObj;
          const bpCost = parseInt(sp.cp_cost ?? sp.cp ?? 10, 10);
          const inherentMods = Array.isArray(sp.inherent_attribute_modifiers) ? sp.inherent_attribute_modifiers : [];
          const inherentFeats = getInherentSpeciesTraits(sp);
          const { tags: tierTags } = formatNonBaselineTierTags(sp);
          const resonantKeywords = getResonantKeywords(sp.keywords, draft);
          const railguardConflicts = getRailguardConflicts(sp.negative_keywords, draft);
          const allKeywords = normalizeChipList(sp.keywords);
          const allNegativeKeywords = normalizeChipList(sp.negative_keywords);
          return (
            <div className="p-3.5 rounded-xl border border-cyan-500/40 bg-slate-900/80 space-y-2 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-sm text-cyan-300">{sp.name}</span>
                  {sp.parent_species && (
                    <span className="text-[10px] text-purple-300 font-mono">
                      🧬 {resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species}
                    </span>
                  )}
                  {tierTags.map(tag => (
                    <span key={tag.axis} className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-slate-950 text-cyan-300 border border-cyan-500/40">
                      {tag.axis}{tag.value}
                    </span>
                  ))}
                  {sp.homeworld && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-950/80 text-blue-300 border border-blue-500/30 font-mono">
                      🪐 {sp.homeworld.split('(')[0].trim()}
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono font-bold text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-amber-500/30">
                  {bpCost} CP
                </span>
              </div>
              <p className="text-xs text-slate-300">{sp.description || 'Canonical species baseline.'}</p>
              <div className="flex flex-wrap gap-1.5">
                {inherentMods.map((m, i) => {
                  const aName = typeof m === 'object' ? (m.attribute || m.name) : String(m);
                  const aVal = typeof m === 'object' ? (m.bonus ?? m.value ?? 1) : 1;
                  return (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 font-mono font-bold">
                      {aName} {aVal >= 0 ? `+${aVal}` : aVal}
                    </span>
                  );
                })}
                {sp.stigma && sp.stigma !== 'None' && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/30 font-mono">
                    ⚠️ {sp.stigma}
                  </span>
                )}
                {inherentFeats.slice(0, 4).map((f, i) => (
                  <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-700 font-mono">
                    {formatSpeciesTrait(f, sp).label}
                  </span>
                ))}
              </div>
              {(allKeywords.length > 0 || allNegativeKeywords.length > 0) && (
                <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-800/70">
                  {allKeywords.slice(0, 4).map((kw, i) => (
                    <span key={i} className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                      resonantKeywords.some(rk => rk.toLowerCase() === kw.toLowerCase())
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60 font-bold'
                        : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}>+{kw}</span>
                  ))}
                  {allNegativeKeywords.slice(0, 3).map((nk, i) => (
                    <span key={i} className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                      railguardConflicts.some(rc => rc.toLowerCase() === nk.toLowerCase())
                        ? 'bg-red-950 text-red-300 border border-red-500 font-bold'
                        : 'bg-slate-950 text-rose-400/80 border border-rose-900/40'
                    }`}>⚠️ {nk}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })()}
      </div>
    );
  };

  const renderOriginFaction = () => {
    // Filter Origins by search query
    const filteredOrigins = (dbData.origins || []).filter(org => {
      if (!originSearchQuery.trim()) return true;
      const q = originSearchQuery.toLowerCase().trim();
      const name = (org.name || org.title || org.id || '').toLowerCase();
      const desc = (org.description || '').toLowerCase();
      const skills = extractNameList(org.society_skills).join(' ').toLowerCase();
      const traits = extractNameList(org.traits || org.trait).join(' ').toLowerCase();
      const kw = (org.keywords || '').toLowerCase();
      const negKw = (org.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(org.recommended_tl) ? org.recommended_tl.join(' ') : String(org.recommended_tl || '');
      const recMl = Array.isArray(org.recommended_ml) ? org.recommended_ml.join(' ') : String(org.recommended_ml || '');
      return (
        name.includes(q) ||
        desc.includes(q) ||
        skills.includes(q) ||
        traits.includes(q) ||
        kw.includes(q) ||
        negKw.includes(q) ||
        recTl.includes(q) ||
        recMl.includes(q)
      );
    });

    // Filter Factions by search query
    const filteredFactions = (dbData.factions || []).filter(fac => {
      if (!factionSearchQuery.trim()) return true;
      const q = factionSearchQuery.toLowerCase().trim();
      const name = (fac.name || fac.title || fac.id || '').toLowerCase();
      const desc = (fac.description || '').toLowerCase();
      const skills = extractNameList(fac.skill_package || fac.skills).join(' ').toLowerCase();
      const feats = extractNameList(fac.features || fac.bonus_features || fac.benefits).join(' ').toLowerCase();
      const kw = (fac.keywords || '').toLowerCase();
      const negKw = (fac.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(fac.recommended_tl) ? fac.recommended_tl.join(' ') : String(fac.recommended_tl || '');
      const recMl = Array.isArray(fac.recommended_ml) ? fac.recommended_ml.join(' ') : String(fac.recommended_ml || '');
      return (
        name.includes(q) ||
        desc.includes(q) ||
        skills.includes(q) ||
        feats.includes(q) ||
        kw.includes(q) ||
        negKw.includes(q) ||
        recTl.includes(q) ||
        recMl.includes(q)
      );
    });

    return (
      <div className="space-y-5 w-full h-full flex flex-col">
        <div>
          <h3 className="text-xl font-bold text-cyan-400">Origin &amp; Faction</h3>
          <p className="text-sm text-slate-400">
            Choose your homeworld origin and faction allegiance. Your chosen origin grants 20 SP for society skills and 2 bonus features/traits reflecting your upbringing environment, while your faction grants a 20 SP skill package and 2 organizational benefits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          {/* Origin Column */}
          <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div>
                <h4 className="font-bold text-amber-400 uppercase tracking-widest text-sm flex items-center gap-2">
                  <BookOpen size={16} /> Origin Homeworld (Primary)
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Defines your upbringing environment (20 SP &amp; 2 traits).</p>
              </div>
              <div className="relative w-full sm:w-56">
                <input
                  type="text"
                  value={originSearchQuery}
                  onChange={e => setOriginSearchQuery(e.target.value)}
                  placeholder="Search origins..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-2 py-1 text-xs text-white placeholder-slate-500 focus:border-amber-400 outline-none"
                />
                <Search size={12} className="absolute left-2 top-2 text-slate-500" />
                {originSearchQuery && (
                  <button
                    onClick={() => setOriginSearchQuery('')}
                    className="absolute right-2 top-1 text-slate-500 hover:text-white text-xs cursor-pointer"
                  >✕</button>
                )}
              </div>
            </div>

            {dbData.origins.length === 0 ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-500 italic">No origin presets found. Enter custom origin:</p>
                <input 
                  type="text" 
                  value={draft['char-origin']} 
                  onChange={e => updateDraft('char-origin', e.target.value)}
                  placeholder="e.g. Core World, Outer Fringe, Orbital Station"
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-xs text-white"
                />
              </div>
            ) : (
              <div className="space-y-2.5 flex-1">
                <SortablePillarList
                  caption="Origin Homeworlds"
                  items={filteredOrigins}
                  getRowKey={(org) => org.id || org.name || org.title}
                  isRowSelected={(org) => draft['char-origin'] === (org.name || org.title || org.id)}
                  onSelectRow={(org) => updateDraft('char-origin', org.name || org.title || org.id)}
                  maxHeightClass="max-h-[260px]"
                  accentTheme="amber"
                  emptyMessage="No matching origins found."
                  columns={[
                    {
                      key: 'name',
                      label: 'Origin',
                      sortValue: (org) => org.name || org.title || '',
                      render: (org, isSelected) => (
                        <span className={isSelected ? 'text-amber-300 font-bold' : 'text-slate-200'}>
                          {org.name || org.title || org.id}
                        </span>
                      )
                    },
                    {
                      key: 'tier',
                      label: 'Tier',
                      sortValue: (org) => {
                        const { tl, ml } = formatNonBaselineTierTags(org);
                        return `${tl ?? 3}-${ml ?? 3}`;
                      },
                      render: (org) => {
                        const { tags } = formatNonBaselineTierTags(org);
                        if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                        return (
                          <div className="flex flex-wrap gap-1">
                            {tags.map(tag => (
                              <span
                                key={tag.axis}
                                className={`text-[9px] px-1 py-0.2 rounded font-mono font-bold border ${
                                  tag.axis === 'TL'
                                    ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/40'
                                    : 'bg-purple-950/90 text-purple-300 border-purple-500/40'
                                }`}
                              >
                                {tag.axis}{tag.value}
                              </span>
                            ))}
                          </div>
                        );
                      }
                    },
                    {
                      key: 'skills',
                      label: 'Society Skills',
                      sortable: false,
                      render: (org) => {
                        const sk = extractNameList(org.society_skills);
                        return <span className="text-[10px] text-slate-400">{sk.slice(0, 3).join(', ') || '—'}</span>;
                      }
                    },
                    {
                      key: 'synergy',
                      label: 'Synergy',
                      type: 'number',
                      align: 'right',
                      sortValue: (org) => {
                        const oName = (org.name || org.title || org.id || '').toLowerCase();
                        const rec = (stagedOriginRecs || []).find(r =>
                          (r.origin?.name || r.origin?.id || r.name || r.id || '').toLowerCase() === oName
                        );
                        return rec ? rec.score : 0;
                      },
                      render: (org) => {
                        const oName = (org.name || org.title || org.id || '').toLowerCase();
                        const rec = (stagedOriginRecs || []).find(r =>
                          (r.origin?.name || r.origin?.id || r.name || r.id || '').toLowerCase() === oName
                        );
                        return rec ? (
                          <span className="text-[10px] font-mono text-amber-300 font-bold">{rec.score} pts</span>
                        ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
                      }
                    }
                  ]}
                />

                {selectedOriginObj && (
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-amber-500/30 text-[11px] space-y-1">
                    <div className="font-bold text-amber-300">{selectedOriginObj.name}</div>
                    {selectedOriginObj.description && (
                      <p className="text-slate-300 line-clamp-2">{selectedOriginObj.description}</p>
                    )}
                    <div className="text-[10px] text-slate-400 font-mono">
                      Traits: {extractNameList(selectedOriginObj.traits || selectedOriginObj.trait).join(', ') || 'Choice'}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Optional Secondary Origin */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-amber-300/90 block uppercase tracking-wide">
                    Optional Secondary Origin
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Expands available skill &amp; trait options without gaining extra points.
                  </span>
                </div>
                {draft['char-secondary-origin'] && (
                  <button
                    type="button"
                    onClick={() => updateDraft('char-secondary-origin', '')}
                    className="text-[10px] text-slate-400 hover:text-red-400 uppercase font-mono cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <select
                value={draft['char-secondary-origin'] || ''}
                onChange={e => updateDraft('char-secondary-origin', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-lg p-2 text-xs text-slate-200 outline-none font-mono"
              >
                <option value="">-- No Secondary Origin --</option>
                {dbData.origins
                  .filter(o => (o.name || o.title || o.id) !== draft['char-origin'])
                  .map(org => {
                    const name = org.name || org.title || org.id;
                    return (
                      <option key={org.id || name} value={name}>
                        + {name}
                      </option>
                    );
                  })}
              </select>
            </div>
          </div>

          {/* Faction Column */}
          <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div>
                <h4 className="font-bold text-emerald-400 uppercase tracking-widest text-sm flex items-center gap-2">
                  <Shield size={16} /> Faction Allegiance
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Organizational benefits (20 SP &amp; 2 perks).</p>
              </div>
              <div className="relative w-full sm:w-56">
                <input
                  type="text"
                  value={factionSearchQuery}
                  onChange={e => setFactionSearchQuery(e.target.value)}
                  placeholder="Search factions..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-2 py-1 text-xs text-white placeholder-slate-500 focus:border-emerald-400 outline-none"
                />
                <Search size={12} className="absolute left-2 top-2 text-slate-500" />
                {factionSearchQuery && (
                  <button
                    onClick={() => setFactionSearchQuery('')}
                    className="absolute right-2 top-1 text-slate-500 hover:text-white text-xs cursor-pointer"
                  >✕</button>
                )}
              </div>
            </div>

            {dbData.factions.length === 0 ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-500 italic">No faction presets found. Enter custom faction:</p>
                <input 
                  type="text" 
                  value={draft['char-faction']} 
                  onChange={e => updateDraft('char-faction', e.target.value)}
                  placeholder="e.g. Sol Alliance, Syndicate Guild, Independent"
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-xs text-white"
                />
              </div>
            ) : (
              <div className="space-y-2.5 flex-1">
                <SortablePillarList
                  caption="Faction Allegiances"
                  items={filteredFactions}
                  getRowKey={(fac) => fac.id || fac.name || fac.title}
                  isRowSelected={(fac) => draft['char-faction'] === (fac.name || fac.title || fac.id)}
                  onSelectRow={(fac) => updateDraft('char-faction', fac.name || fac.title || fac.id)}
                  maxHeightClass="max-h-[260px]"
                  accentTheme="emerald"
                  emptyMessage="No matching factions found."
                  columns={[
                    {
                      key: 'name',
                      label: 'Faction',
                      sortValue: (fac) => fac.name || fac.title || '',
                      render: (fac, isSelected) => (
                        <span className={isSelected ? 'text-emerald-300 font-bold' : 'text-slate-200'}>
                          {fac.name || fac.title || fac.id}
                        </span>
                      )
                    },
                    {
                      key: 'tier',
                      label: 'Tier',
                      sortValue: (fac) => {
                        const { tl, ml } = formatNonBaselineTierTags(fac);
                        return `${tl ?? 3}-${ml ?? 3}`;
                      },
                      render: (fac) => {
                        const { tags } = formatNonBaselineTierTags(fac);
                        if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                        return (
                          <div className="flex flex-wrap gap-1">
                            {tags.map(tag => (
                              <span
                                key={tag.axis}
                                className={`text-[9px] px-1 py-0.2 rounded font-mono font-bold border ${
                                  tag.axis === 'TL'
                                    ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/40'
                                    : 'bg-purple-950/90 text-purple-300 border-purple-500/40'
                                }`}
                              >
                                {tag.axis}{tag.value}
                              </span>
                            ))}
                          </div>
                        );
                      }
                    },
                    {
                      key: 'package',
                      label: 'Skill Package',
                      sortable: false,
                      render: (fac) => {
                        const sk = extractNameList(fac.skill_package || fac.skills);
                        return <span className="text-[10px] text-slate-400">{sk.slice(0, 3).join(', ') || '—'}</span>;
                      }
                    },
                    {
                      key: 'synergy',
                      label: 'Synergy',
                      type: 'number',
                      align: 'right',
                      sortValue: (fac) => {
                        const fName = (fac.name || fac.title || fac.id || '').toLowerCase();
                        const rec = (stagedFactionRecs || []).find(r =>
                          (r.faction?.name || r.faction?.id || r.name || r.id || '').toLowerCase() === fName
                        );
                        return rec ? rec.score : 0;
                      },
                      render: (fac) => {
                        const fName = (fac.name || fac.title || fac.id || '').toLowerCase();
                        const rec = (stagedFactionRecs || []).find(r =>
                          (r.faction?.name || r.faction?.id || r.name || r.id || '').toLowerCase() === fName
                        );
                        return rec ? (
                          <span className="text-[10px] font-mono text-emerald-300 font-bold">{rec.score} pts</span>
                        ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
                      }
                    }
                  ]}
                />

                {selectedFactionObj && (
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-emerald-500/30 text-[11px] space-y-1">
                    <div className="font-bold text-emerald-300">{selectedFactionObj.name}</div>
                    {selectedFactionObj.description && (
                      <p className="text-slate-300 line-clamp-2">{selectedFactionObj.description}</p>
                    )}
                    <div className="text-[10px] text-slate-400 font-mono">
                      Benefits: {extractNameList(selectedFactionObj.bonus_features || selectedFactionObj.benefits || selectedFactionObj.features).join(', ') || 'Organizational'}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderOccupation = () => {
    const filteredOccupations = (dbData.occupations || []).filter(occ => {
      if (!occupationSearchQuery.trim()) return true;
      const q = occupationSearchQuery.toLowerCase().trim();
      const name = (occ.name || occ.title || occ.id || '').toLowerCase();
      const desc = (occ.description || '').toLowerCase();
      const skills = extractNameList(occ.professional_skills || occ.skills).join(' ').toLowerCase();
      const traits = extractNameList(occ.traits || occ.trait).join(' ').toLowerCase();
      const kw = (occ.keywords || '').toLowerCase();
      const negKw = (occ.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(occ.recommended_tl) ? occ.recommended_tl.join(' ') : String(occ.recommended_tl || '');
      const recMl = Array.isArray(occ.recommended_ml) ? occ.recommended_ml.join(' ') : String(occ.recommended_ml || '');
      return (
        name.includes(q) ||
        desc.includes(q) ||
        skills.includes(q) ||
        traits.includes(q) ||
        kw.includes(q) ||
        negKw.includes(q) ||
        recTl.includes(q) ||
        recMl.includes(q)
      );
    });

    return (
      <div className="space-y-4 w-full h-full flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Briefcase className="text-cyan-400" size={22} />
              <span>Occupation &amp; Professional Career</span>
            </h3>
            <p className="text-sm text-slate-400">
              Select your career archetype to establish your professional 20 SP skill package, career perks, and operational training.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={occupationSearchQuery}
              onChange={e => setOccupationSearchQuery(e.target.value)}
              placeholder="Search careers by name, skills, or TL/ML..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
            />
            <Search size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
            {occupationSearchQuery && (
              <button
                onClick={() => setOccupationSearchQuery('')}
                className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
              >✕</button>
            )}
          </div>
        </div>

        {/* Sortable Occupations List */}
        <SortablePillarList
          caption="Occupations & Professional Careers"
          items={filteredOccupations}
          getRowKey={(occ) => occ.id || occ.name || occ.title}
          isRowSelected={(occ) => draft['char-occu'] === (occ.name || occ.title || occ.id)}
          onSelectRow={(occ) => updateDraft('char-occu', occ.name || occ.title || occ.id)}
          maxHeightClass="max-h-[300px]"
          accentTheme="sky"
          emptyMessage="No matching careers found."
          columns={[
            {
              key: 'name',
              label: 'Occupation',
              sortValue: (occ) => occ.name || occ.title || '',
              render: (occ, isSelected) => {
                const name = occ.name || occ.title || occ.id;
                const railguardConflicts = getRailguardConflicts(occ.negative_keywords, draft);
                return (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={isSelected ? 'text-sky-300 font-bold' : 'text-slate-100 font-semibold'}>
                      {name}
                    </span>
                    {railguardConflicts.length > 0 && (
                      <span className="text-[9px] px-1 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-500/50 font-mono">
                        ⚠️ Clash
                      </span>
                    )}
                  </div>
                );
              }
            },
            {
              key: 'skills',
              label: 'Core Skills',
              sortValue: (occ) => extractNameList(occ.professional_skills || occ.skills).join(', '),
              render: (occ) => {
                const skillsList = extractNameList(occ.professional_skills || occ.skills);
                return (
                  <span className="text-[11px] text-slate-300">
                    {skillsList.slice(0, 4).join(', ')}
                    {skillsList.length > 4 ? ` +${skillsList.length - 4}` : ''}
                  </span>
                );
              }
            },
            {
              key: 'tier',
              label: 'Tier',
              sortValue: (occ) => {
                const { tl, ml } = formatNonBaselineTierTags(occ);
                return `${tl ?? 3}-${ml ?? 3}`;
              },
              render: (occ) => {
                const { tags } = formatNonBaselineTierTags(occ);
                if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                return (
                  <div className="flex flex-wrap gap-1">
                    {tags.map(tag => (
                      <span
                        key={tag.axis}
                        className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border ${
                          tag.axis === 'TL'
                            ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/40'
                            : 'bg-purple-950/90 text-purple-300 border-purple-500/40'
                        }`}
                      >
                        {tag.axis}{tag.value}
                      </span>
                    ))}
                  </div>
                );
              }
            },
            {
              key: 'synergy',
              label: 'Synergy',
              type: 'number',
              align: 'right',
              sortValue: (occ) => {
                const name = (occ.name || occ.title || occ.id || '').toLowerCase();
                const rec = (stagedOccupationRecs || []).find(r =>
                  (r.occupation?.name || r.occupation?.id || r.name || r.id || '').toLowerCase() === name
                );
                return rec ? rec.score : 0;
              },
              render: (occ) => {
                const name = (occ.name || occ.title || occ.id || '').toLowerCase();
                const rec = (stagedOccupationRecs || []).find(r =>
                  (r.occupation?.name || r.occupation?.id || r.name || r.id || '').toLowerCase() === name
                );
                return rec ? (
                  <span className="text-[10px] font-mono text-sky-300 font-bold">{rec.score} pts</span>
                ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
              }
            }
          ]}
        />

        {/* Selected Occupation Inspector */}
        {selectedOccupationObj && (() => {
          const occ = selectedOccupationObj;
          const skillsList = extractNameList(occ.professional_skills || occ.skills);
          const traitsList = extractNameList(occ.traits || occ.trait);
          const { tags: tierTags } = formatNonBaselineTierTags(occ);
          return (
            <div className="p-3.5 rounded-xl border border-sky-500/40 bg-slate-900/80 space-y-2 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Briefcase size={15} className="text-sky-400" />
                  <span className="font-bold text-sm text-sky-300">{occ.name || occ.title}</span>
                  {tierTags.map(tag => (
                    <span key={tag.axis} className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-slate-950 text-sky-300 border border-sky-500/40">
                      {tag.axis}{tag.value}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-mono font-bold text-sky-400">20 SP • 2 Traits</span>
              </div>
              {occ.description && <p className="text-xs text-slate-300">{occ.description}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="text-slate-300">
                  <span className="text-slate-500 uppercase text-[10px]">Skills: </span>
                  {skillsList.join(', ') || '—'}
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500 uppercase text-[10px]">Traits: </span>
                  {traitsList.join(', ') || '—'}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Optional Background Occupation (via Background Trait) */}
        <div className="bg-slate-900/60 border border-sky-900/50 p-3.5 rounded-xl space-y-2 shrink-0">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs font-bold text-sky-300 block uppercase tracking-wider">
                Optional Background Occupation (via Background Trait)
              </span>
              <span className="text-[10px] text-slate-400">
                The Background trait enables selecting training from another profession, expanding trait options from that background.
              </span>
            </div>
            {draft['char-secondary-occu'] && (
              <button
                type="button"
                onClick={() => updateDraft('char-secondary-occu', '')}
                className="text-[10px] text-slate-400 hover:text-red-400 uppercase font-mono cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <select
            value={draft['char-secondary-occu'] || ''}
            onChange={e => updateDraft('char-secondary-occu', e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 focus:border-sky-400 rounded-lg p-2 text-xs text-slate-200 outline-none font-mono"
          >
            <option value="">-- No Background Occupation --</option>
            {dbData.occupations
              .filter(oc => (oc.name || oc.title || oc.id) !== draft['char-occu'])
              .map(oc => {
                const name = oc.name || oc.title || oc.id;
                return (
                  <option key={oc.id || name} value={name}>
                    + {name}
                  </option>
                );
              })}
          </select>
        </div>
      </div>
    );
  };

  const renderAttributes = () => (
    <div className="space-y-6 w-full">
      <div>
        <h3 className="text-xl font-bold text-cyan-400">Core Stats (Attributes)</h3>
        <p className="text-sm text-slate-400">Allocate your base attributes. Maximum +4 before species modifiers. Each +1 point costs <strong className="text-amber-400">5 CP</strong>.</p>
        
        {/* BASTION Co-Pilot Quick Stats Allocation */}
        <div className="mt-3 p-3 bg-slate-900/80 border border-cyan-500/30 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-2">
            <Bot size={16} className="text-cyan-400 shrink-0" />
            <div>
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide block">
                BASTION Co-Pilot • Quick Stats Allocation
              </span>
              <span className="text-[10px] text-slate-400">
                Canonical baseline allocation: max +4 raw before species modifiers (5 CP / pt).
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleApplyArchetypeAttributeSplit}
              className="px-2.5 py-1.5 bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-500/50 text-cyan-200 rounded text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              title="Allocates Primary +3, Secondary +2, Stamina +1 (30 CP)"
            >
              <Zap size={12} />
              <span>Archetype Split (+3 / +2 / +1)</span>
            </button>
            <button
              type="button"
              onClick={handleApplyBalancedAttributeSplit}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-300 rounded text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              title="Allocates +1 across all 6 core attributes (30 CP)"
            >
              <span>Balanced (+1 All)</span>
            </button>
          </div>
        </div>

        {selectedSpeciesObj && (
          <div className="mt-3 p-3 bg-cyan-950/30 border border-cyan-800 rounded-lg text-xs">
            <span className="font-bold text-cyan-300 block mb-1">Species Modifiers ({selectedSpeciesObj.name || selectedSpeciesObj.title || 'Selected Species'}):</span>
            <div className="flex flex-wrap gap-4">
              {['strength', 'agility', 'stamina', 'intellect', 'wisdom', 'charisma'].map(attr => {
                const mod = getSpeciesAttrModifier(selectedSpeciesObj, attr);
                if (mod === 0) return null;
                return <span key={attr} className="text-slate-300 capitalize">{attr}: <span className={mod > 0 ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>{mod > 0 ? `+${mod}` : mod}</span></span>;
              })}
            </div>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {['strength', 'agility', 'stamina', 'intellect', 'wisdom', 'charisma'].map(attr => {
          const val = draft[attr];
          return (
            <div key={attr} className="flex items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-inner">
              <span className="capitalize font-bold text-slate-200 tracking-wide">{attr}</span>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => updateDraft(attr, Math.max(0, val - 1))} 
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center font-black text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  -
                </button>
                <div className="w-8 text-center text-xl font-black text-cyan-300">{val}</div>
                <button 
                  onClick={() => updateDraft(attr, Math.min(4, val + 1))} 
                  className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center font-black text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderTechLevel = () => {
    const currentTL = Math.min(5, Math.max(0, parseInt(draft.technologyLevel ?? 3, 10) || 0));
    const currentML = Math.min(5, Math.max(0, parseInt(draft.metaLevel ?? 3, 10) || 0));
    const baseTL = pillarSettingLevels.baseTechLevel ?? 3;
    const baseML = pillarSettingLevels.baseMetaLevel ?? 3;
    const speciesTL = speciesSettingLevels.tl;
    const speciesML = speciesSettingLevels.ml;
    const factionTL = factionSettingLevels.tl;
    const factionML = factionSettingLevels.ml;
    const tlDelta = (currentTL - 3) * 10;
    const mlDelta = (currentML - 3) * 10;

    const tlSources = pillarSettingLevels.tlSources || [];
    const mlSources = pillarSettingLevels.mlSources || [];
    const tlParDeltaFromBaseline = (baseTL - 3) * 10;
    const mlParDeltaFromBaseline = (baseML - 3) * 10;
    const combinedParCostFromBaseline = tlParDeltaFromBaseline + mlParDeltaFromBaseline;

    const isMatchingSpecies = speciesTL !== null && speciesML !== null && currentTL === speciesTL && currentML === speciesML;
    const isMatchingFaction = factionTL !== null && factionML !== null && currentTL === factionTL && currentML === factionML;
    const isMatchingHighest = currentTL === baseTL && currentML === baseML;
    const isAtBaseline3 = currentTL === 3 && currentML === 3;
    const hasNonBaselinePar = baseTL !== 3 || baseML !== 3;

    const setTierAxis = (axisKey, level) => {
      const nextTL = axisKey === 'technologyLevel' ? level : currentTL;
      const nextML = axisKey === 'metaLevel' ? level : currentML;
      if (nextTL === baseTL && nextML === baseML) {
        setTierOverrideMode('par');
      } else if (nextTL === 3 && nextML === 3) {
        setTierOverrideMode('baseline');
      } else {
        setTierOverrideMode('custom');
      }
      updateDraft(axisKey, level);
    };

    const setBothTiers = (targetTL, targetML, mode = 'custom', notice = null) => {
      setTierOverrideMode(mode);
      updateDraft('technologyLevel', targetTL);
      updateDraft('metaLevel', targetML);
      if (notice) setBastionNotice(notice);
    };

    const tlOptions = [
      { level: 0, label: 'TL0 - Stone Age', desc: 'Pre-metal stone tool cultures. Grants +30 CP award.', cost: -30 },
      { level: 1, label: 'TL1 - Primitive', desc: 'Pre-industrial bronze/iron & agrarian societies. Grants +20 CP award.', cost: -20 },
      { level: 2, label: 'TL2 - Industrial', desc: 'Combustion engines, steam, & early electrical grids. Grants +10 CP award.', cost: -10 },
      { level: 3, label: 'TL3 - Spacefaring (Standard)', desc: 'Interstellar baseline: grav-drives, blasters, kinetic shields. 0 CP Baseline.', cost: 0 },
      { level: 4, label: 'TL4 - Advanced', desc: 'Subspace relays, plasma lattice armor, quantum AI. Costs 10 CP.', cost: 10 },
      { level: 5, label: 'TL5 - Theoretical', desc: 'Post-scarcity matter transmuters, exotic dark-matter drives. Costs 20 CP.', cost: 20 },
    ];

    const mlOptions = [
      { level: 0, label: 'ML0 - Mundane / Null', desc: 'Null etheric presence; complete metaphysics absence. Grants +30 CP award.', cost: -30 },
      { level: 1, label: 'ML1 - Latent / Low Magic', desc: 'Subtle psychic intuition & raw metaphysical latency. Grants +20 CP award.', cost: -20 },
      { level: 2, label: 'ML2 - Practiced', desc: 'Structured ritualism, meditation, & basic channeling. Grants +10 CP award.', cost: -10 },
      { level: 3, label: 'ML3 - Standard Metaphysics', desc: 'Galactic baseline: awakened disciples, etheric shielding, psionic telemetry. 0 CP Baseline.', cost: 0 },
      { level: 4, label: 'ML4 - High Magic / Adept', desc: 'Master psionics, dimensional warping, reality shaping. Costs 10 CP.', cost: 10 },
      { level: 5, label: 'ML5 - Archon / Mythic', desc: 'Cosmic scale metaphysics, spontaneous materialization, void transcendence. Costs 20 CP.', cost: 20 },
    ];

    return (
      <div className="space-y-6 max-w-5xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h3 className="text-xl font-bold text-cyan-400">Setting Tiers: Technology Level &amp; Meta Level</h3>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className={`px-2 py-0.5 rounded font-bold border ${tlDelta + mlDelta > 0 ? 'bg-amber-950/60 border-amber-500/50 text-amber-300' : tlDelta + mlDelta < 0 ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-slate-900 border-slate-700 text-slate-300'}`}>
                Tier Net CP: {tlDelta + mlDelta > 0 ? `-${tlDelta + mlDelta} CP Cost` : tlDelta + mlDelta < 0 ? `+${Math.abs(tlDelta + mlDelta)} CP Awarded` : '0 CP (Baseline)'}
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            By rule, the highest individual <strong className="text-cyan-300">TL</strong> and highest individual <strong className="text-purple-300">ML</strong> across your selected pillars form your default setting par. Baseline is TL3 / ML3 (0 CP); scores below 3 award <strong className="text-emerald-400">+10 CP per level</strong> and scores above 3 cost <strong className="text-amber-400">10 CP per level</strong>.
          </p>

          {/* Highest Combined Setting Tiers & Operator Parity Choice */}
          <div className="mt-4 p-4 bg-slate-900/90 border border-cyan-500/40 rounded-xl space-y-3 shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-lg">🏛️</span>
                <div>
                  <span className="font-bold text-cyan-300 uppercase tracking-wider text-xs block">
                    Highest Combined Setting Tiers Across Active Pillars
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Individually takes the highest TL ({baseTL}) and highest ML ({baseML}) from all selected pillars.
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="text-slate-400">Current Setting:</span>
                <span className="font-bold text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  TL{currentTL} / ML{currentML}
                </span>
              </div>
            </div>

            {/* Active Pillar Tier Breakdown */}
            {(tlSources.length > 0 || mlSources.length > 0) && (
              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                {Array.from(new Set([...tlSources.map(s => `${s.pillar}:${s.name}`), ...mlSources.map(s => `${s.pillar}:${s.name}`)])).map((key) => {
                  const tlEntry = tlSources.find(s => `${s.pillar}:${s.name}` === key);
                  const mlEntry = mlSources.find(s => `${s.pillar}:${s.name}` === key);
                  const label = tlEntry ? `${tlEntry.pillar}: ${tlEntry.name}` : `${mlEntry.pillar}: ${mlEntry.name}`;
                  const tlVal = tlEntry?.value;
                  const mlVal = mlEntry?.value;
                  return (
                    <span key={key} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                      <span className="font-semibold text-slate-200">{label}</span>
                      {tlVal !== undefined && (
                        <span className={tlVal === baseTL ? 'text-cyan-300 font-bold' : 'text-slate-400'}>TL{tlVal}</span>
                      )}
                      {mlVal !== undefined && (
                        <span className={mlVal === baseML ? 'text-purple-300 font-bold' : 'text-slate-400'}>ML{mlVal}</span>
                      )}
                    </span>
                  );
                })}
              </div>
            )}

            {/* Upgrades / Shifts from Base TL3 / ML3 Notice with Remain at Par vs Downgrade to Baseline */}
            {hasNonBaselinePar && (
              <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-400" />
                    <span>Pillar Shifts from Baseline (TL3 / ML3)</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                    {baseTL !== 3 && (
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-cyan-500/40 text-cyan-200">
                        TL: Baseline 3 → Par {baseTL} ({pillarSettingLevels.highestTLSource?.pillar || 'Pillar'}) · {tlParDeltaFromBaseline > 0 ? `-${tlParDeltaFromBaseline} CP` : `+${Math.abs(tlParDeltaFromBaseline)} CP`}
                      </span>
                    )}
                    {baseML !== 3 && (
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-purple-500/40 text-purple-200">
                        ML: Baseline 3 → Par {baseML} ({pillarSettingLevels.highestMLSource?.pillar || 'Pillar'}) · {mlParDeltaFromBaseline > 0 ? `-${mlParDeltaFromBaseline} CP` : `+${Math.abs(mlParDeltaFromBaseline)} CP`}
                      </span>
                    )}
                    <span className="text-slate-400 self-center">
                      Combined Par Delta: {combinedParCostFromBaseline > 0 ? `-${combinedParCostFromBaseline} CP` : combinedParCostFromBaseline < 0 ? `+${Math.abs(combinedParCostFromBaseline)} CP` : '0 CP'}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setBothTiers(baseTL, baseML, 'par', `Remaining at pillar par: TL${baseTL} / ML${baseML}`)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      isMatchingHighest
                        ? 'bg-cyan-600 border-cyan-400 text-white shadow'
                        : 'bg-slate-950 hover:bg-cyan-950/60 border-cyan-500/40 text-cyan-300'
                    }`}
                  >
                    Remain at Par (TL{baseTL} / ML{baseML})
                  </button>
                  <button
                    type="button"
                    onClick={() => setBothTiers(3, 3, 'baseline', 'Downgraded setting tiers to standard Baseline (TL3 / ML3 · 0 CP)')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      isAtBaseline3
                        ? 'bg-emerald-600 border-emerald-400 text-white shadow'
                        : 'bg-slate-950 hover:bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                    }`}
                  >
                    Downgrade to Baseline (TL3 / ML3)
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Species Card */}
              <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
                isMatchingSpecies
                  ? 'bg-cyan-950/60 border-cyan-400 ring-1 ring-cyan-400/40 shadow-md'
                  : 'bg-slate-950/70 border-slate-800 hover:border-cyan-600/50'
              }`}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                      <Dna size={14} className="text-cyan-400" />
                      <span>Species Setting</span>
                    </span>
                    {isMatchingSpecies && (
                      <span className="text-[9px] bg-cyan-500 text-slate-950 font-black px-1.5 py-0.2 rounded">ACTIVE</span>
                    )}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mt-1 truncate">
                    {draft['char-species'] || 'No Species Selected'}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-1">
                    {speciesTL !== null ? `TL${speciesTL}` : 'TL3 (Def)'} • {speciesML !== null ? `ML${speciesML}` : 'ML3 (Def)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const targetTL = speciesTL ?? 3;
                    const targetML = speciesML ?? 3;
                    setBothTiers(targetTL, targetML, targetTL === baseTL && targetML === baseML ? 'par' : 'custom', `Set TL & ML from Species (${draft['char-species'] || 'Species'}): TL${targetTL} / ML${targetML}`);
                  }}
                  className="mt-2.5 w-full py-1.5 px-2 bg-cyan-900/60 hover:bg-cyan-800 text-cyan-200 border border-cyan-500/40 rounded text-[11px] font-bold transition-all cursor-pointer text-center"
                >
                  Set From Species (TL{speciesTL ?? 3} / ML{speciesML ?? 3})
                </button>
              </div>

              {/* Faction Card */}
              <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
                isMatchingFaction
                  ? 'bg-purple-950/60 border-purple-400 ring-1 ring-purple-400/40 shadow-md'
                  : 'bg-slate-950/70 border-slate-800 hover:border-purple-600/50'
              }`}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                      <Shield size={14} className="text-purple-400" />
                      <span>Faction Setting</span>
                    </span>
                    {isMatchingFaction && (
                      <span className="text-[9px] bg-purple-500 text-slate-950 font-black px-1.5 py-0.2 rounded">ACTIVE</span>
                    )}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mt-1 truncate">
                    {draft['char-faction'] || 'No Faction Selected'}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-1">
                    {factionTL !== null ? `TL${factionTL}` : 'TL3 (Def)'} • {factionML !== null ? `ML${factionML}` : 'ML3 (Def)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const targetTL = factionTL ?? 3;
                    const targetML = factionML ?? 3;
                    setBothTiers(targetTL, targetML, targetTL === baseTL && targetML === baseML ? 'par' : 'custom', `Set TL & ML from Faction (${draft['char-faction'] || 'Faction'}): TL${targetTL} / ML${targetML}`);
                  }}
                  className="mt-2.5 w-full py-1.5 px-2 bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-500/40 rounded text-[11px] font-bold transition-all cursor-pointer text-center"
                >
                  Set From Faction (TL{factionTL ?? 3} / ML{factionML ?? 3})
                </button>
              </div>

              {/* Highest Combined Base Card */}
              <div className={`p-3 rounded-lg border transition-all flex flex-col justify-between ${
                isMatchingHighest
                  ? 'bg-blue-950/60 border-blue-400 ring-1 ring-blue-400/40 shadow-md'
                  : 'bg-slate-950/70 border-slate-800 hover:border-blue-600/50'
              }`}>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                      <Zap size={14} className="text-blue-400" />
                      <span>Highest Combined Par</span>
                    </span>
                    {isMatchingHighest && (
                      <span className="text-[9px] bg-blue-500 text-slate-950 font-black px-1.5 py-0.2 rounded">ACTIVE</span>
                    )}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold mt-1">
                    Combined Individual Max
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-1">
                    TL{baseTL} ({pillarSettingLevels.highestTLSource?.pillar || 'Base'}) • ML{baseML} ({pillarSettingLevels.highestMLSource?.pillar || 'Base'})
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBothTiers(baseTL, baseML, 'par', `Applied highest combined setting tiers: TL${baseTL} / ML${baseML}`)}
                  className="mt-2.5 w-full py-1.5 px-2 bg-blue-900/60 hover:bg-blue-800 text-blue-200 border border-blue-500/40 rounded text-[11px] font-bold transition-all cursor-pointer text-center"
                >
                  Remain at Par (TL{baseTL} / ML{baseML})
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          {/* Column 1: Technology Level */}
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-cyan-900/50 pb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">⚙️</span>
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  Technology Level (TL 0–5)
                </h4>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {baseTL !== 3 && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('technologyLevel', 3)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentTL === 3 ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    Baseline TL3
                  </button>
                )}
                {speciesTL !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('technologyLevel', speciesTL)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentTL === speciesTL ? 'bg-cyan-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-800'
                    }`}
                    title={`Set TL from Species: TL${speciesTL}`}
                  >
                    Species TL{speciesTL}
                  </button>
                )}
                {factionTL !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('technologyLevel', factionTL)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentTL === factionTL ? 'bg-purple-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-purple-900/60 text-purple-300 border border-purple-800'
                    }`}
                    title={`Set TL from Faction: TL${factionTL}`}
                  >
                    Faction TL{factionTL}
                  </button>
                )}
                <span className={`text-xs font-mono font-bold ${tlDelta > 0 ? 'text-amber-400' : tlDelta < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {tlDelta > 0 ? `-${tlDelta} CP` : tlDelta < 0 ? `+${Math.abs(tlDelta)} CP` : '0 CP'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {tlOptions.map(tl => {
                const isSelected = currentTL === tl.level;
                const isBase = baseTL === tl.level;
                return (
                  <div
                    key={tl.level}
                    onClick={() => setTierAxis('technologyLevel', tl.level)}
                    className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${
                      isSelected
                        ? 'bg-cyan-950/50 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.25)] ring-1 ring-cyan-400/40'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-xs ${isSelected ? 'text-cyan-300' : 'text-slate-200'}`}>
                          {tl.label}
                        </span>
                        {isBase && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-900/80 text-cyan-200 border border-cyan-500/40">
                            Highest Par
                          </span>
                        )}
                        {isSelected && currentTL > baseTL && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-950/80 text-amber-300 border border-amber-500/40">
                            +{currentTL - baseTL} Upgraded
                          </span>
                        )}
                        {isSelected && currentTL === 3 && baseTL > 3 && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                            Baseline (0 CP)
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{tl.desc}</div>
                    </div>
                    <div className={`font-mono text-xs font-bold shrink-0 ml-3 ${tl.cost > 0 ? 'text-amber-400' : tl.cost < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {tl.cost > 0 ? `-${tl.cost} CP` : tl.cost < 0 ? `+${Math.abs(tl.cost)} CP` : '0 CP'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Column 2: Meta Level */}
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-purple-900/50 pb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-sm">🔮</span>
                <h4 className="font-bold text-sm uppercase tracking-wider text-purple-300">
                  Meta Level (ML 0–5)
                </h4>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {baseML !== 3 && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('metaLevel', 3)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentML === 3 ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    Baseline ML3
                  </button>
                )}
                {speciesML !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('metaLevel', speciesML)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentML === speciesML ? 'bg-cyan-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-800'
                    }`}
                    title={`Set ML from Species: ML${speciesML}`}
                  >
                    Species ML{speciesML}
                  </button>
                )}
                {factionML !== null && (
                  <button
                    type="button"
                    onClick={() => setTierAxis('metaLevel', factionML)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      currentML === factionML ? 'bg-purple-500 text-slate-950 shadow' : 'bg-slate-800 hover:bg-purple-900/60 text-purple-300 border border-purple-800'
                    }`}
                    title={`Set ML from Faction: ML${factionML}`}
                  >
                    Faction ML{factionML}
                  </button>
                )}
                <span className={`text-xs font-mono font-bold ${mlDelta > 0 ? 'text-amber-400' : mlDelta < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {mlDelta > 0 ? `-${mlDelta} CP` : mlDelta < 0 ? `+${Math.abs(mlDelta)} CP` : '0 CP'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {mlOptions.map(ml => {
                const isSelected = currentML === ml.level;
                const isBase = baseML === ml.level;
                return (
                  <div
                    key={ml.level}
                    onClick={() => setTierAxis('metaLevel', ml.level)}
                    className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center transition-all ${
                      isSelected
                        ? 'bg-purple-950/50 border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.25)] ring-1 ring-purple-400/40'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-xs ${isSelected ? 'text-purple-300' : 'text-slate-200'}`}>
                          {ml.label}
                        </span>
                        {isBase && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-purple-900/80 text-purple-200 border border-purple-500/40">
                            Highest Par
                          </span>
                        )}
                        {isSelected && currentML > baseML && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-950/80 text-amber-300 border border-amber-500/40">
                            +{currentML - baseML} Upgraded
                          </span>
                        )}
                        {isSelected && currentML === 3 && baseML > 3 && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                            Baseline (0 CP)
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">{ml.desc}</div>
                    </div>
                    <div className={`font-mono text-xs font-bold shrink-0 ml-3 ${ml.cost > 0 ? 'text-amber-400' : ml.cost < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {ml.cost > 0 ? `-${ml.cost} CP` : ml.cost < 0 ? `+${Math.abs(ml.cost)} CP` : '0 CP'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTraitsAndFeatures = () => {
    const primaryOrigTraits = selectedOriginObj ? extractNameList(selectedOriginObj.traits || selectedOriginObj.trait) : [];
    const secondaryOrigTraits = (selectedOriginObj && selectedSecondaryOriginObj)
      ? extractNameList(selectedSecondaryOriginObj.traits || selectedSecondaryOriginObj.trait)
      : [];
    const origTraits = Array.from(new Set([...primaryOrigTraits, ...secondaryOrigTraits])).sort(guidedCollator.compare);
    const origMaxTraits = selectedOriginObj ? parseInt(selectedOriginObj.bonus_traits || selectedOriginObj.bonus_features || 2, 10) : 0;

    const facFeats = selectedFactionObj
      ? extractNameList(selectedFactionObj.features || selectedFactionObj.bonus_features || selectedFactionObj.benefits).sort(guidedCollator.compare)
      : [];
    const facTraits = selectedFactionObj
      ? extractNameList(selectedFactionObj.traits || selectedFactionObj.trait).sort(guidedCollator.compare)
      : [];
    const facMaxFeats = selectedFactionObj ? parseInt(selectedFactionObj.bonus_features || (facFeats.length > 0 ? 1 : 0), 10) : 0;
    const facMaxTraits = selectedFactionObj ? parseInt(selectedFactionObj.bonus_traits || (facTraits.length > 0 ? 1 : 0), 10) : 0;

    const commonOccTraitNames = COMMON_OCCUPATIONAL_TRAITS.map(t => t.name);
    const primaryOccTraits = selectedOccupationObj ? extractNameList(selectedOccupationObj.traits || selectedOccupationObj.trait) : [];
    const secondaryOccTraits = (selectedOccupationObj && selectedSecondaryOccupationObj)
      ? extractNameList(selectedSecondaryOccupationObj.traits || selectedSecondaryOccupationObj.trait)
      : [];
    const occTraits = selectedOccupationObj
      ? Array.from(new Set([...primaryOccTraits, ...commonOccTraitNames, ...secondaryOccTraits])).sort(guidedCollator.compare)
      : [];
    const occMaxTraits = selectedOccupationObj ? parseInt(selectedOccupationObj.bonus_traits || selectedOccupationObj.bonus_features || 2, 10) : 0;

    const specAttrs = selectedSpeciesObj?.bonus_attribute_points || selectedSpeciesObj?.bonus_attribute_choices || 0;
    const rawSpecFeatPool = (Array.isArray(selectedSpeciesObj?.bonus_feature_choices) && selectedSpeciesObj.bonus_feature_choices.length > 0)
      ? selectedSpeciesObj.bonus_feature_choices
      : selectedSpeciesObj?.recommended_features;
    const specFeats = selectedSpeciesObj ? extractNameList(rawSpecFeatPool).sort(guidedCollator.compare) : [];
    const specTraits = selectedSpeciesObj ? extractNameList(selectedSpeciesObj.bonus_trait_choices).sort(guidedCollator.compare) : [];
    const recommendedSpeciesTraits = selectedSpeciesObj ? extractNameList(selectedSpeciesObj.recommended_traits).sort(guidedCollator.compare) : [];
    const specMaxTraits = parseInt(selectedSpeciesObj?.bonus_traits || 0, 10);
    const specMaxFeats = parseInt(selectedSpeciesObj?.bonus_features || 0, 10) + parseInt(selectedSpeciesObj?.bonus_recommended_features || 0, 10);

    const inherentSpeciesTraits = [...getInherentSpeciesTraits(selectedSpeciesObj)].sort((a, b) => {
      const aLabel = formatSpeciesTrait(a, selectedSpeciesObj).label || '';
      const bLabel = formatSpeciesTrait(b, selectedSpeciesObj).label || '';
      return guidedCollator.compare(aLabel, bLabel);
    });

    return (
      <div className="space-y-6 max-w-4xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Sparkles size={22} className="text-amber-400" />
              <span>Step 7: Traits &amp; Features Allocation</span>
            </h3>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                Budget: <strong className={bpRemaining >= 0 ? 'text-emerald-400' : 'text-red-400'}>{bpRemaining} CP</strong>
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Establish your persona's physiological traits, homeworld adaptations, organizational benefits, and acquired perks. Free traits are granted by background pillars; additional traits cost <strong className="text-cyan-300">1 CP each</strong> and features cost <strong className="text-purple-300">3 CP each</strong>.
          </p>
        </div>

        <div className="flex-1 space-y-4">
          {/* 1. Species Traits & Features (Inherent + Optional Pools) */}
          <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center justify-between border-b border-cyan-900/40 pb-2">
              <div className="flex items-center gap-2">
                <Dna size={18} className="text-cyan-400" />
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  Species Lineage Traits: {selectedSpeciesObj ? (selectedSpeciesObj.name || draft['char-species']) : (draft['char-species'] || 'No Species Selected')}
                </h4>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                Physiological Baseline
              </span>
            </div>

            {!selectedSpeciesObj && (
              <p className="text-xs text-slate-400 italic">
                No species selected — select a Species in Step 2 to unlock lineage traits and pools.
              </p>
            )}

            {/* Inherent species traits summary badges */}
            {inherentSpeciesTraits.length > 0 && (
              <div className="p-2.5 rounded-lg bg-slate-950/70 border border-cyan-500/30 space-y-2">
                <div className="text-[11px] font-bold text-cyan-300 flex items-center gap-1.5">
                  <span>🧬 Inherent Biological Traits (Granted Free):</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {inherentSpeciesTraits.map((t, idx) => {
                    const info = formatSpeciesTrait(t, selectedSpeciesObj);
                    return (
                      <div
                        key={idx}
                        className="p-2 rounded-lg bg-cyan-950/50 text-cyan-100 border border-cyan-500/40 flex flex-col gap-0.5"
                      >
                        <span className="text-xs font-mono font-bold text-cyan-200">
                          {info.label || info.name || t.name || t}
                        </span>
                        {info.description && (
                          <p className="text-[11px] text-slate-300 leading-snug">
                            {info.description}
                          </p>
                        )}
                        {info.mechanic && (
                          <p className="text-[10px] font-mono text-cyan-300/90 leading-snug">
                            [{info.mechanic}]
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {specAttrs > 0 && (
              <AttributePoolPulldown
                title="Species Bonus Attribute Points"
                maxPoints={parseInt(specAttrs, 10)}
                allocatedAttrs={draft.speciesAllocations?.attributes || {}}
                onAllocate={(attrId, delta) => allocateSpeciesAttribute(attrId, delta, parseInt(specAttrs, 10))}
                allowedOptions={selectedSpeciesObj?.bonus_attribute_options}
                colorTheme="cyan"
              />
            )}

            {(specTraits.length > 0 && specMaxTraits > 0) && (
              <TraitMultiselectPulldown
                title="Species Trait Choices"
                categoryLabel="Species Trait"
                maxSelectable={specMaxTraits}
                selectedTraits={draft.speciesAllocations?.traits || []}
                recommendedTraits={specTraits}
                allTraits={dbData.traits}
                onToggleTrait={(tName, tObj) => togglePoolTrait('speciesAllocations', tName, tObj, specMaxTraits)}
                onRemoveTrait={(tName) => removePoolTrait('speciesAllocations', tName)}
                colorTheme="cyan"
                presentation="modal"
              />
            )}

            {specMaxFeats > 0 && (
              <FeatureMultiselectPulldown
                title="Species Feature Choices"
                categoryLabel="Species Feature"
                maxSelectable={specMaxFeats}
                selectedFeatures={draft.speciesAllocations?.features || []}
                recommendedFeatures={specFeats}
                allFeatures={dbData.features}
                onToggleFeature={(fName, fObj) => togglePoolFeature('speciesAllocations', fName, fObj, specMaxFeats)}
                onRemoveFeature={(fName) => removePoolFeature('speciesAllocations', fName)}
                colorTheme="cyan"
                presentation="modal"
              />
            )}

            {recommendedSpeciesTraits.length > 0 && (
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-purple-500/30 space-y-1.5">
                <div className="text-[11px] font-bold text-purple-300 flex items-center justify-between gap-2">
                  <span>✨ Recommended Species Traits (Optional — Paid CP):</span>
                  <span className="text-[10px] font-mono text-slate-400">Available in Traits &amp; Features tab</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {recommendedSpeciesTraits.map((rt, idx) => {
                    const info = formatSpeciesTrait(rt, selectedSpeciesObj);
                    return (
                      <span key={idx} className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/40 text-purple-200 text-[11px] font-mono">
                        {info.name || rt}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {specMaxFeats === 0 && specFeats.length > 0 && (
              <div className="p-2.5 rounded-lg bg-slate-950/60 border border-cyan-500/20 space-y-1.5">
                <div className="text-[11px] font-bold text-cyan-300/90 flex items-center justify-between gap-2">
                  <span>★ Recommended Features (-1 CP Species Discount):</span>
                  <span className="text-[10px] font-mono text-slate-400">2 CP (1 CP floor w/ cross-pillar overlap)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {specFeats.map((rf, idx) => {
                    const matchedFeat = (dbData.features || []).find(f => f.id === rf || f.name?.toLowerCase() === String(rf).toLowerCase());
                    const displayLabel = matchedFeat?.name || (String(rf).startsWith('cat_') ? String(rf).replace(/^cat_/, '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : rf);
                    return (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 border border-cyan-700/40 text-cyan-200/90 text-[11px] font-mono">
                        {displayLabel}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 2. Origin Homeworld Traits */}
          <div className="p-4 rounded-xl border border-emerald-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-emerald-900/40 pb-2">
              <BookOpen size={18} className="text-emerald-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-emerald-300">
                Origin Homeworld Traits: {selectedOriginObj ? (selectedOriginObj.name || draft['char-origin']) : (draft['char-origin'] || 'No Origin Selected')}
              </h4>
            </div>

            {!selectedOriginObj && (
              <p className="text-xs text-slate-400 italic">
                No origin selected — select an Origin in Step 3 to unlock homeworld traits.
              </p>
            )}

            {selectedOriginObj && origMaxTraits > 0 && (
              <TraitMultiselectPulldown
                title="Origin Homeworld Traits Pool"
                categoryLabel="Origin Trait"
                maxSelectable={origMaxTraits}
                selectedTraits={draft.originAllocations?.traits || []}
                recommendedTraits={origTraits}
                allTraits={[
                  ...(selectedOriginObj?.traits_detail || []),
                  ...(selectedSecondaryOriginObj?.traits_detail || []),
                  ...(dbData.traits || [])
                ]}
                onToggleTrait={(tName, tObj) => togglePoolTrait('originAllocations', tName, tObj, origMaxTraits)}
                onRemoveTrait={(tName) => removePoolTrait('originAllocations', tName)}
                colorTheme="emerald"
                allowExtraWithCpCost={true}
                extraCpCost={1}
                subtitle="2 Free Traits • +1 CP each for additional"
                presentation="modal"
              />
            )}
          </div>

          {/* 3. Faction Allegiance Benefits & Traits */}
          <div className="p-4 rounded-xl border border-purple-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-purple-900/40 pb-2">
              <Shield size={18} className="text-purple-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-purple-300">
                Faction Allegiance Benefits &amp; Traits: {selectedFactionObj ? (selectedFactionObj.name || draft['char-faction']) : (draft['char-faction'] || 'No Faction Selected')}
              </h4>
            </div>

            {!selectedFactionObj && (
              <p className="text-xs text-slate-400 italic">
                No faction selected — select a Faction in Step 3 to unlock organizational benefits and traits.
              </p>
            )}

            {(selectedFactionObj && facFeats.length > 0 && facMaxFeats > 0) && (
              <FeatureMultiselectPulldown
                title="Faction Features & Benefits Pool"
                categoryLabel="Faction Feature"
                maxSelectable={facMaxFeats}
                selectedFeatures={draft.factionAllocations?.features || []}
                recommendedFeatures={facFeats}
                allFeatures={dbData.features}
                onToggleFeature={(fName, fObj) => togglePoolFeature('factionAllocations', fName, fObj, facMaxFeats)}
                onRemoveFeature={(fName) => removePoolFeature('factionAllocations', fName)}
                colorTheme="purple"
                presentation="modal"
              />
            )}

            {facMaxTraits > 0 && (
              <TraitMultiselectPulldown
                title="Faction Traits Pool"
                categoryLabel="Faction Trait"
                maxSelectable={facMaxTraits}
                selectedTraits={draft.factionAllocations?.traits || []}
                recommendedTraits={facTraits}
                allTraits={dbData.traits}
                onToggleTrait={(tName, tObj) => togglePoolTrait('factionAllocations', tName, tObj, facMaxTraits)}
                onRemoveTrait={(tName) => removePoolTrait('factionAllocations', tName)}
                colorTheme="purple"
                presentation="modal"
              />
            )}
          </div>

          {/* 4. Occupation Career Traits */}
          <div className="p-4 rounded-xl border border-sky-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-sky-900/40 pb-2">
              <Briefcase size={18} className="text-sky-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-sky-300">
                Occupation Career Traits: {selectedOccupationObj ? (selectedOccupationObj.name || draft['char-occu']) : (draft['char-occu'] || 'No Occupation Selected')}
              </h4>
            </div>

            {!selectedOccupationObj ? (
              <p className="text-xs text-slate-400 italic">
                No occupation selected — select an Occupation in Step 4 to unlock career traits.
              </p>
            ) : (
            <TraitMultiselectPulldown
              title={`Occupation Career Traits Pool${draft['char-secondary-occu'] ? ' (Combined with Background)' : ''}`}
              categoryLabel="Occupational Trait"
              maxSelectable={occMaxTraits}
              selectedTraits={draft.occuAllocations?.traits || []}
              recommendedTraits={occTraits}
              allTraits={[
                ...(selectedOccupationObj?.traits_detail || []),
                ...(selectedSecondaryOccupationObj?.traits_detail || []),
                ...COMMON_OCCUPATIONAL_TRAITS,
                ...(dbData.traits || [])
              ]}
              onToggleTrait={(tName, tObj) => togglePoolTrait('occuAllocations', tName, tObj, occMaxTraits)}
              onRemoveTrait={(tName) => removePoolTrait('occuAllocations', tName)}
              colorTheme="sky"
              presentation="modal"
            />
            )}
          </div>

          {/* 5. General Point Buy Traits & Features */}
          <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
            <div className="flex justify-between items-center border-b border-cyan-900/40 pb-2">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-cyan-400" />
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  General Point Buy (Open CP Budget)
                </h4>
              </div>
              <span className="text-xs font-mono font-bold text-cyan-400">
                {bpRemaining} CP Remaining
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TraitMultiselectPulldown
                title="Additional Traits (1 CP / Trait)"
                categoryLabel="General Trait"
                maxSelectable={99}
                hideCapacityCounter={true}
                selectedTraits={draft.generalAllocations?.traits || []}
                recommendedTraits={[]}
                allTraits={dbData.traits}
                onToggleTrait={(tName, tObj) => togglePoolTrait('generalAllocations', tName, tObj, 99, true)}
                onRemoveTrait={(tName) => removePoolTrait('generalAllocations', tName)}
                colorTheme="cyan"
                presentation="modal"
              />

              <FeatureMultiselectPulldown
                title="Additional Features & Perks (3 CP each)"
                categoryLabel="General Feature"
                maxSelectable={99}
                hideCapacityCounter={true}
                selectedFeatures={draft.generalAllocations?.features || []}
                recommendedFeatures={[]}
                allFeatures={dbData.features}
                onToggleFeature={(fName, fObj) => togglePoolFeature('generalAllocations', fName, fObj, 99, true)}
                onRemoveFeature={(fName) => removePoolFeature('generalAllocations', fName)}
                colorTheme="cyan"
                presentation="modal"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSkills = () => {
    const primaryOrigSkills = selectedOriginObj ? extractNameList(selectedOriginObj.society_skills) : [];
    const secondaryOrigSkills = selectedSecondaryOriginObj ? extractNameList(selectedSecondaryOriginObj.society_skills) : [];
    const origSkills = Array.from(new Set([...primaryOrigSkills, ...secondaryOrigSkills]));
    const origSP = parseInt(selectedOriginObj?.skill_points ?? (origSkills.length > 0 ? 20 : 0), 10);

    const facSkills = selectedFactionObj ? extractNameList(selectedFactionObj.skill_package || selectedFactionObj.skills) : [];
    const facSP = parseInt(selectedFactionObj?.skill_points || (facSkills.length > 0 ? 20 : 0), 10);

    const occSkills = selectedOccupationObj ? extractNameList(selectedOccupationObj.professional_skills || selectedOccupationObj.skills) : [];
    const occuSP = parseInt(selectedOccupationObj?.skill_points ?? (occSkills.length > 0 ? 20 : 0), 10);

    const specSkills = selectedSpeciesObj ? extractNameList(selectedSpeciesObj.bonus_skill_choices) : [];
    const specSP = parseInt(selectedSpeciesObj?.bonus_skills || selectedSpeciesObj?.bonus_skill_points || 0, 10);

    // Track SP spent in each pool
    const origSpent = Object.values(draft.originAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const facSpent = Object.values(draft.factionAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const occSpent = Object.values(draft.occuAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const generalSkillRanks = Object.values(draft.generalAllocations?.skills || {}).reduce((acc, v) => acc + (parseInt(v, 10) || 0), 0);
    const foundationSpent = origSpent + facSpent + occSpent;

    return (
      <div className="space-y-6 max-w-4xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-2">
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Target size={22} className="text-cyan-400" />
              <span>Step 8: Skill Proficiencies &amp; Foundation Packages</span>
            </h3>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                Foundation SP: <strong className={foundationSpent >= 60 ? 'text-emerald-400' : 'text-amber-400'}>{foundationSpent} / 60 SP</strong>
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                CP Budget: <strong className={bpRemaining >= 0 ? 'text-emerald-400' : 'text-red-400'}>{bpRemaining} CP</strong>
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Allocate your canonical 60 SP foundation across society, faction, and professional packages. Maximum rank at creation is Rank 11 (Rank 6 recommended for starting balance). Additional ranks beyond background pools cost <strong className="text-cyan-300">1 CP per rank</strong>.
          </p>
        </div>

        <div className="flex-1 space-y-4">
          {/* BASTION Foundation Co-Pilot Banner */}
          <div className="p-3.5 bg-gradient-to-r from-cyan-950/60 via-slate-900 to-sky-950/60 border border-cyan-500/40 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <Bot size={20} className="text-cyan-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider block">
                  BASTION Foundation Co-Pilot (60 SP Foundation)
                </span>
                <span className="text-[10px] text-slate-400">
                  Auto-distribute canonical 20 Origin SP, 20 Faction SP, and 20 Occupation SP across your primary packages.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleAutoDistributeFoundation}
              className="px-3 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer shrink-0"
            >
              <Zap size={14} />
              <span>Auto-Distribute Foundation (60 SP)</span>
            </button>
          </div>

          {/* Foundation Progress Meter Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-emerald-500/30">
              <div className="text-[10px] uppercase font-bold text-emerald-400">Origin Society SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{origSpent} / {origSP || 20} SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (origSpent / (origSP || 20)) * 100)}%` }} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-purple-500/30">
              <div className="text-[10px] uppercase font-bold text-purple-400">Faction Package SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{facSpent} / {facSP || 20} SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (facSpent / (facSP || 20)) * 100)}%` }} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-sky-500/30">
              <div className="text-[10px] uppercase font-bold text-sky-400">Professional SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{occSpent} / {occuSP || 20} SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (occSpent / (occuSP || 20)) * 100)}%` }} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-cyan-500/30">
              <div className="text-[10px] uppercase font-bold text-cyan-400">Total Foundation SP</div>
              <div className="text-sm font-black font-mono text-white mt-0.5">{foundationSpent} / 60 SP</div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-cyan-500 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (foundationSpent / 60) * 100)}%` }} />
              </div>
            </div>
          </div>

          {/* Species Skill Pool if present */}
          {specSP > 0 && (
            <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-900/40 pb-2">
                <div className="flex items-center gap-2">
                  <Dna size={18} className="text-cyan-400" />
                  <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                    Species Skill Pool: {draft['char-species'] || 'Selected Species'} ({specSP} SP)
                  </h4>
                </div>
                {selectedSpeciesObj?.species_skills_raw && (
                  <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    {selectedSpeciesObj.species_skills_raw}
                  </span>
                )}
              </div>
              <SkillPoolRankPulldown
                title="Species Skill Pool"
                categoryLabel="Species Skill"
                maxSP={specSP}
                allocatedSkills={draft.speciesAllocations?.skills || {}}
                recommendedSkills={specSkills}
                allSkills={dbData.skills}
                onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('speciesAllocations', sName, newRank, delta, specSP)}
                onRemoveSkill={(sName) => updatePoolSkillRank('speciesAllocations', sName, 0, 0, specSP)}
                colorTheme="cyan"
                presentation="modal"
              />
            </div>
          )}

          {/* Origin Society Skills */}
          <div className="p-4 rounded-xl border border-emerald-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-emerald-900/40 pb-2">
              <BookOpen size={18} className="text-emerald-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-emerald-300">
                Origin Homeworld Skills: {draft['char-origin'] || 'General Origin'} (20 SP)
              </h4>
            </div>
            <SkillPoolRankPulldown
              title="Society Skill Point Pool"
              categoryLabel="Society Skill"
              maxSP={origSP || 20}
              allocatedSkills={draft.originAllocations?.skills || {}}
              recommendedSkills={origSkills}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('originAllocations', sName, newRank, delta, origSP || 20)}
              onRemoveSkill={(sName) => updatePoolSkillRank('originAllocations', sName, 0, 0, origSP || 20)}
              colorTheme="emerald"
              presentation="modal"
            />
          </div>

          {/* Faction Skill Package */}
          <div className="p-4 rounded-xl border border-purple-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-purple-900/40 pb-2">
              <Shield size={18} className="text-purple-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-purple-300">
                Faction Allegiance Skills: {draft['char-faction'] || 'General Faction'} (20 SP)
              </h4>
            </div>
            <SkillPoolRankPulldown
              title="Faction Skill Package Pool"
              categoryLabel="Faction Skill"
              maxSP={facSP || 20}
              allocatedSkills={draft.factionAllocations?.skills || {}}
              recommendedSkills={facSkills}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('factionAllocations', sName, newRank, delta, facSP || 20)}
              onRemoveSkill={(sName) => updatePoolSkillRank('factionAllocations', sName, 0, 0, facSP || 20)}
              colorTheme="purple"
              presentation="modal"
            />
          </div>

          {/* Occupation Professional Skills */}
          <div className="p-4 rounded-xl border border-sky-500/40 bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 border-b border-sky-900/40 pb-2">
              <Briefcase size={18} className="text-sky-400" />
              <h4 className="font-bold text-sm uppercase tracking-wider text-sky-300">
                Occupation Career Skills: {draft['char-occu'] || 'General Occupation'} (20 SP)
              </h4>
            </div>
            <SkillPoolRankPulldown
              title="Professional Skill Package Pool"
              subtitle="Max Rank 11 • Recommended: Rank 6"
              categoryLabel="Professional Skill"
              maxSP={occuSP || 20}
              allocatedSkills={draft.occuAllocations?.skills || {}}
              recommendedSkills={occSkills}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('occuAllocations', sName, newRank, delta, occuSP || 20)}
              onRemoveSkill={(sName) => updatePoolSkillRank('occuAllocations', sName, 0, 0, occuSP || 20)}
              colorTheme="sky"
              presentation="modal"
            />
          </div>

          {/* General Point Buy Skills */}
          <div className="p-4 rounded-xl border border-cyan-500/40 bg-slate-900/60 space-y-3">
            <div className="flex justify-between items-center border-b border-cyan-900/40 pb-2">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-cyan-400" />
                <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-300">
                  Additional Skill Ranks (Point Buy: 1 CP / Rank)
                </h4>
              </div>
              <span className="text-xs font-mono font-bold text-cyan-400">
                {bpRemaining} CP Remaining • {generalSkillRanks} Ranks Purchased
              </span>
            </div>
            <SkillPoolRankPulldown
              title="Additional Skill Ranks (1 CP / Rank)"
              categoryLabel="General Skill"
              maxSP={Math.max(0, bpRemaining + generalSkillRanks)}
              allocatedSkills={draft.generalAllocations?.skills || {}}
              recommendedSkills={[]}
              allSkills={dbData.skills}
              onUpdateRank={(sName, newRank, delta) => updatePoolSkillRank('generalAllocations', sName, newRank, delta, 999, true)}
              onRemoveSkill={(sName) => updatePoolSkillRank('generalAllocations', sName, 0, 0, 999, true)}
              colorTheme="cyan"
              presentation="modal"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderProperty = () => {
    const weaponsList = Array.isArray(draft.weapons) ? draft.weapons : [];
    const armorList = Array.isArray(draft.armor) ? draft.armor : [];
    const gearList = Array.isArray(draft.gear) ? draft.gear : [];
    const mechaList = Array.isArray(draft.mecha) ? draft.mecha : [];
    const architectureList = Array.isArray(draft.architecture) ? draft.architecture : [];
    const otherList = Array.isArray(draft.other) ? draft.other : [];

    // Calculate Carried Weight (Weapons, Armor, Gear, Other)
    const carriedWeight = Math.round((sumPropertyWeight(weaponsList) + sumPropertyWeight(armorList) + sumPropertyWeight(gearList) + sumPropertyWeight(otherList)) * 10) / 10;
    const strScore = parseInt(draft.strength || 0, 10);
    const sizeKey = selectedSpeciesObj?.size || selectedSpeciesObj?.size_category || 'Medium';
    const baseMaxCapacity = (Math.max(0, strScore) + 2) * 50; // 100 lbs base at STR 0
    const maxCapacity = scaleCarryingCapacity(baseMaxCapacity, sizeKey);
    const lightCapacity = Math.round(maxCapacity * 0.5);
    const loadPercent = Math.min(100, Math.round((carriedWeight / Math.max(1, maxCapacity)) * 100));
    const isOverburdened = carriedWeight > maxCapacity;
    const isEncumbered = carriedWeight > lightCapacity && !isOverburdened;

    // Total Inventory Value in Credits
    const calculateTotalCost = (list) => (list || []).reduce((acc, item) => acc + ((parseInt(item.cost || item.price || 0, 10)) * (parseInt(item.qty || item.quantity || 1, 10))), 0);
    const totalInventoryValue = calculateTotalCost(weaponsList) + calculateTotalCost(armorList) + calculateTotalCost(gearList) + calculateTotalCost(mechaList) + calculateTotalCost(architectureList) + calculateTotalCost(otherList);
    const totalItemCount = weaponsList.length + armorList.length + gearList.length + mechaList.length + architectureList.length + otherList.length;

    // All property items unified for directive & railguard filtering
    const allCatalogPropertyItems = [
      ...(dbData.weapons || []).map(w => ({ ...w, propertyCategory: 'weapons' })),
      ...(dbData.armor || []).map(a => ({ ...a, propertyCategory: 'armor' })),
      ...(dbData.gear || []).map(g => ({ ...g, propertyCategory: 'gear' })),
      ...(dbData.mecha || []).map(m => ({ ...m, propertyCategory: 'mecha' })),
      ...(dbData.architecture || []).map(arc => ({ ...arc, propertyCategory: 'architecture' })),
      ...(dbData.other || []).map(o => ({ ...o, propertyCategory: 'other' }))
    ];

    // Catalog items based on active category
    let catalogItems = [];
    if (propertyCategoryFilter === 'all') {
      catalogItems = allCatalogPropertyItems;
    } else {
      catalogItems = allCatalogPropertyItems.filter(i => i.propertyCategory === propertyCategoryFilter);
    }

    if (propertySearchQuery.trim()) {
      const q = propertySearchQuery.toLowerCase().trim();
      catalogItems = catalogItems.filter(item => {
        const name = (item.name || item.id || '').toLowerCase();
        const desc = (item.description || item.notes || item.mechanics || '').toLowerCase();
        const type = (item.type || item.category || '').toLowerCase();
        const kw = (item.keywords || '').toLowerCase();
        const negKw = (item.negative_keywords || '').toLowerCase();
        const recTl = String(item.recommended_tl || item.tl || '').toLowerCase();
        const recMl = String(item.recommended_ml || item.ml || '').toLowerCase();
        return (
          name.includes(q) ||
          desc.includes(q) ||
          type.includes(q) ||
          kw.includes(q) ||
          negKw.includes(q) ||
          recTl.includes(q) ||
          recMl.includes(q)
        );
      });
    }

    // Category Tabs Configuration
    const categoryTabs = [
      { id: 'all', label: 'All Items', count: totalItemCount },
      { id: 'weapons', label: 'Weaponry', icon: '⚔️', count: weaponsList.length },
      { id: 'armor', label: 'Armoring', icon: '🛡️', count: armorList.length },
      { id: 'gear', label: 'Gear', icon: '🎒', count: gearList.length },
      { id: 'mecha', label: 'Mech', icon: '🤖', count: mechaList.length },
      { id: 'architecture', label: 'Architecture', icon: '🏛️', count: architectureList.length },
      { id: 'other', label: 'Other', icon: '📦', count: otherList.length }
    ];

    // Manifest categories to show in the right column
    const manifestCategoriesToShow = propertyCategoryFilter === 'all'
      ? [
          { key: 'weapons', label: 'Weaponry', icon: '⚔️', list: weaponsList, color: 'text-amber-400' },
          { key: 'armor', label: 'Armoring', icon: '🛡️', list: armorList, color: 'text-emerald-400' },
          { key: 'gear', label: 'Gear', icon: '🎒', list: gearList, color: 'text-cyan-400' },
          { key: 'mecha', label: 'Mech & Vehicles', icon: '🤖', list: mechaList, color: 'text-purple-400' },
          { key: 'architecture', label: 'Architecture & Bases', icon: '🏛️', list: architectureList, color: 'text-blue-400' },
          { key: 'other', label: 'Other Assets', icon: '📦', list: otherList, color: 'text-slate-400' }
        ]
      : [
          {
            key: propertyCategoryFilter,
            label: categoryTabs.find(t => t.id === propertyCategoryFilter)?.label || 'Items',
            icon: categoryTabs.find(t => t.id === propertyCategoryFilter)?.icon || '📦',
            list: Array.isArray(draft[propertyCategoryFilter]) ? draft[propertyCategoryFilter] : [],
            color: 'text-cyan-400'
          }
        ];

    return (
      <div className="space-y-5 max-w-5xl mx-auto h-full flex flex-col">
        <div>
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Package size={22} className="text-amber-400" />
              <span>Step 9: Property &amp; Equipment Manifest</span>
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAddStarterKit}
                className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-500 hover:to-emerald-500 text-white rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                title="Add a standard survival kit: Laser Pistol, Mesh Vest, Commlink, Medkit, Omni-Tool, Rations"
              >
                <Zap size={13} />
                <span>Equip Standard Field Kit</span>
              </button>
              <button
                type="button"
                onClick={() => setIsAddingCustomProperty(prev => !prev)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus size={13} />
                <span>{isAddingCustomProperty ? 'Close Custom Form' : '+ Custom Item'}</span>
              </button>
            </div>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Outfit your persona with weaponry, personal armoring, tactical field gear, mecha, architecture, and other assets. Monitor carrying capacity to avoid encumbrance penalties.
          </p>

          {/* Carrying Capacity & Encumbrance Meter */}
          <div className="mt-3 p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 font-mono">
                <Scale size={16} className={isOverburdened ? 'text-red-400' : isEncumbered ? 'text-amber-400' : 'text-emerald-400'} />
                <span className="text-slate-300 font-bold">Carried Load:</span>
                <span className="font-bold text-white">{carriedWeight} lbs</span>
                <span className="text-slate-500">/</span>
                <span className="text-slate-400">{maxCapacity} lbs Max</span>
                <span className="text-[11px] text-slate-500 hidden sm:inline">(Light Load &le; {lightCapacity} lbs)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded border font-mono ${
                  isOverburdened
                    ? 'bg-red-950/80 border-red-500 text-red-300'
                    : isEncumbered
                      ? 'bg-amber-950/80 border-amber-500 text-amber-300'
                      : 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                }`}>
                  {isOverburdened ? '⚠️ OVERBURDENED' : isEncumbered ? '⚡ ENCUMBERED' : '✅ LIGHT LOAD'}
                </span>
                <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  Value: {totalInventoryValue.toLocaleString()} Cr
                </span>
              </div>
            </div>

            {/* Load bar */}
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800 relative">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isOverburdened ? 'bg-red-500' : isEncumbered ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, loadPercent)}%` }}
              />
            </div>
            <div className="text-[10px] text-slate-400">
              {isOverburdened
                ? 'Overburdened: Persona cannot run; combat speed halved; disadvantage on Agility checks.'
                : isEncumbered
                  ? 'Encumbered: Movement speed reduced by 5 ft/rnd; mild athletic penalties.'
                  : 'Unimpeded: Persona carries gear with maximum agility and normal tactical movement speed.'}
            </div>
          </div>
        </div>

        {/* Custom Item Form Modal / Drawer */}
        {isAddingCustomProperty && (
          <div className="p-4 bg-slate-900 border border-cyan-500/50 rounded-xl space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide flex items-center gap-1.5">
                <Plus size={14} /> Create Custom Property Item
              </span>
              <button
                type="button"
                onClick={() => setIsAddingCustomProperty(false)}
                className="text-slate-400 hover:text-white text-xs"
              >✕</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Item Name</label>
                <input
                  type="text"
                  value={customPropertyForm.name}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Heavy Gauss Rifle, Grav Skiff"
                  className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Category</label>
                <select
                  value={customPropertyForm.category}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 font-mono"
                >
                  <option value="weapons">Weaponry (weapons)</option>
                  <option value="armor">Armoring (armor)</option>
                  <option value="gear">Field Gear (gear)</option>
                  <option value="mecha">Mech / Vehicle (mecha)</option>
                  <option value="architecture">Architecture (architecture)</option>
                  <option value="other">Other Property (other)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={customPropertyForm.qty}
                    onChange={e => setCustomPropertyForm(p => ({ ...p, qty: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 text-center font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Wt (lbs)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={customPropertyForm.weight}
                    onChange={e => setCustomPropertyForm(p => ({ ...p, weight: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 text-center font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-cyan-400 font-bold block mb-1" title="Crafting DC = Purchase DC = Cost DC">Craft/Buy DC</label>
                  <input
                    type="number"
                    min="0"
                    value={customPropertyForm.craft_dc !== undefined ? customPropertyForm.craft_dc : ''}
                    onChange={e => {
                      const val = e.target.value;
                      if (val === '') {
                        setCustomPropertyForm(p => ({ ...p, craft_dc: '', purchase_dc: '' }));
                      } else {
                        const dcNum = parseInt(val, 10);
                        const crVal = !isNaN(dcNum) ? calculateCreditValue(dcNum) : 0;
                        setCustomPropertyForm(p => ({
                          ...p,
                          craft_dc: dcNum,
                          purchase_dc: dcNum,
                          cost: crVal,
                          credit_value: crVal
                        }));
                      }
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-cyan-300 outline-none focus:border-cyan-500 text-center font-mono text-xs"
                    title="Crafting DC = Purchase DC = Cost DC"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-amber-400 font-bold block mb-1" title="Tangent Standard Curve Credit Value">Cost (Cr)</label>
                  <input
                    type="number"
                    min="0"
                    value={customPropertyForm.cost !== undefined ? customPropertyForm.cost : ''}
                    onChange={e => {
                      const val = e.target.value;
                      if (val === '') {
                        setCustomPropertyForm(p => ({ ...p, cost: '', credit_value: '' }));
                      } else {
                        const crNum = parseInt(val, 10);
                        const dcVal = !isNaN(crNum) ? calculateDCFromCredits(crNum) : 0;
                        setCustomPropertyForm(p => ({
                          ...p,
                          cost: crNum,
                          credit_value: crNum,
                          craft_dc: dcVal,
                          purchase_dc: dcVal
                        }));
                      }
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-amber-300 outline-none focus:border-cyan-500 text-center font-mono text-xs"
                    title="Cost in Credits (Cr)"
                  />
                </div>
              </div>
            </div>

            {/* Recommended TL & ML + Searchable Keywords & Railguards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
              <div>
                <label className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <Sliders size={11} /> Recommended TL
                </label>
                <input
                  type="text"
                  value={customPropertyForm.recommended_tl}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, recommended_tl: e.target.value }))}
                  placeholder="e.g. 2, 3"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white font-mono text-xs outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-purple-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <Sliders size={11} /> Recommended ML
                </label>
                <input
                  type="text"
                  value={customPropertyForm.recommended_ml}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, recommended_ml: e.target.value }))}
                  placeholder="e.g. 0, 1"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white font-mono text-xs outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <Tag size={11} /> Keywords (+Weight)
                </label>
                <input
                  type="text"
                  value={customPropertyForm.keywords}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, keywords: e.target.value }))}
                  placeholder="e.g. Tactical, Kinetic, Mil-Spec"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white text-xs outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-red-400 font-bold uppercase tracking-wider block mb-1 flex items-center gap-1">
                  <AlertTriangle size={11} /> Railguards (Negative)
                </label>
                <input
                  type="text"
                  value={customPropertyForm.negative_keywords}
                  onChange={e => setCustomPropertyForm(p => ({ ...p, negative_keywords: e.target.value }))}
                  placeholder="e.g. Fragile, Bulky, Civilian"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white text-xs outline-none focus:border-red-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Notes / Description / Damage / AV</label>
              <input
                type="text"
                value={customPropertyForm.notes}
                onChange={e => setCustomPropertyForm(p => ({ ...p, notes: e.target.value }))}
                placeholder="e.g. Damage 3d6 Kinetic, AV 4, Thermal optic, Range 200 ft"
                className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-white outline-none focus:border-cyan-500 text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsAddingCustomProperty(false)}
                className="px-3 py-1 bg-slate-800 text-slate-300 rounded text-xs hover:bg-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAddCustomPropertyItem}
                className="px-4 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold transition-all cursor-pointer shadow"
              >
                Add Custom Item to Manifest
              </button>
            </div>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-2 rounded-xl border border-slate-800">
          {categoryTabs.map(tab => {
            const isActive = propertyCategoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPropertyCategoryFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/80'
                }`}
              >
                {tab.icon && <span>{tab.icon}</span>}
                <span>{tab.label}</span>
                {tab.count > 0 && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-bold ${
                    isActive ? 'bg-slate-950 text-cyan-300' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Two-Column Browser & Manifest View */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          {/* Left Column: Catalog Browser */}
          <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5 mb-2.5">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide flex items-center gap-1.5">
                <Search size={14} /> Catalog Browser ({catalogItems.length})
              </span>
              <div className="relative w-48">
                <input
                  type="text"
                  value={propertySearchQuery}
                  onChange={e => setPropertySearchQuery(e.target.value)}
                  placeholder="Search catalog, TL, directives, railguards..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-2 py-1 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
                />
                <Search size={12} className="absolute left-2 top-2 text-slate-500" />
                {propertySearchQuery && (
                  <button
                    onClick={() => setPropertySearchQuery('')}
                    className="absolute right-2 top-1.5 text-slate-500 hover:text-white text-xs"
                  >✕</button>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-2">
              {catalogItems.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 italic">
                  No catalog items found matching "{propertySearchQuery}". Try another category or add a custom item.
                </div>
              ) : (
                catalogItems.map((item, idx) => {
                  const cat = item.propertyCategory || 'gear';
                  const catKey = cat === 'weaponry' ? 'weapons' : cat === 'armoring' ? 'armor' : cat === 'mech' ? 'mecha' : cat;
                  const equippedList = Array.isArray(draft[catKey]) ? draft[catKey] : [];
                  const existingItem = equippedList.find(e => {
                    const eName = typeof e === 'object' ? (e.name || e.id) : String(e);
                    const iName = typeof item === 'object' ? (item.name || item.id) : String(item);
                    return eName.toLowerCase() === iName.toLowerCase();
                  });
                  const isEquipped = Boolean(existingItem);
                  const equippedQty = existingItem ? (parseInt(existingItem.qty || existingItem.quantity || 1, 10)) : 0;

                  const itemTL = parseInt(item.tl || item.tech_level || 3, 10);
                  const itemML = parseInt(item.ml || item.meta_level || 0, 10);
                  const itemDC = resolveItemCostDC(item);
                  const itemCr = parseInt(item.cost || item.price || item.credit_value || 0, 10) || calculateCreditValue(itemDC);
                  const recTL = item.recommended_tl || item.tl || '2, 3';
                  const recML = item.recommended_ml || item.ml || '0';
                  const exceedsTL = itemTL > (draft.technologyLevel ?? 3);
                  const exceedsML = itemML > (draft.metaLevel ?? 3);

                  const posChips = normalizeChipList(item.keywords);
                  const negChips = normalizeChipList(item.negative_keywords);
                  const resonantKw = getResonantKeywords(item.keywords, draft);
                  const railguardClashes = getRailguardConflicts(item.negative_keywords, draft);

                  return (
                    <div
                      key={item.id || `${item.name}-${idx}`}
                      className={`p-2.5 rounded-lg border flex flex-col justify-between gap-1.5 transition-all text-xs ${
                        railguardClashes.length > 0
                          ? 'border-red-500/40 bg-red-950/20'
                          : resonantKw.length > 0
                          ? 'border-cyan-500/40 bg-cyan-950/20'
                          : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-slate-200 flex items-center gap-1.5 flex-wrap">
                            <span>{item.name || item.id}</span>
                            <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800" title={`Crafting/Purchase DC: ${itemDC}`}>
                              DC {itemDC}
                            </span>
                            <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800">
                              TL{itemTL}
                            </span>
                            {itemML > 0 && (
                              <span className="text-[9px] font-mono text-purple-400 bg-purple-950/80 px-1.5 py-0.5 rounded border border-purple-800">
                                ML{itemML}
                              </span>
                            )}
                            {exceedsTL ? (
                              <span className="text-[9px] font-mono text-amber-300 bg-amber-950/80 px-1.5 py-0.2 rounded border border-amber-600/50">
                                ⚠️ Exceeds TL{draft.technologyLevel ?? 3}
                              </span>
                            ) : exceedsML ? (
                              <span className="text-[9px] font-mono text-purple-300 bg-purple-950/80 px-1.5 py-0.2 rounded border border-purple-600/50">
                                ⚠️ Exceeds ML{draft.metaLevel ?? 3}
                              </span>
                            ) : (
                              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-700/40">
                                ✅ TL/ML OK
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5">{item.description}</p>
                          )}

                          {/* Recommended TL & ML info */}
                          <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400 font-mono">
                            <span>Rec TL: <strong className="text-cyan-300">{recTL}</strong></span>
                            <span>•</span>
                            <span>Rec ML: <strong className="text-purple-300">{recML}</strong></span>
                          </div>

                          {/* Positive Keywords with Resonance */}
                          {posChips.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {posChips.map((chip, cIdx) => {
                                const isResonant = resonantKw.some(r => r.toLowerCase() === chip.toLowerCase());
                                return (
                                  <span
                                    key={cIdx}
                                    className={`px-1.5 py-0.2 rounded text-[9px] font-mono flex items-center gap-0.5 ${
                                      isResonant
                                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold shadow-sm'
                                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                                    }`}
                                  >
                                    <Tag size={8} className={isResonant ? 'text-emerald-400' : 'text-slate-500'} />
                                    <span>{chip}</span>
                                    {isResonant && <span className="text-[8px] text-emerald-400 font-bold ml-0.5">(+Resonance)</span>}
                                  </span>
                                );
                              })}
                            </div>
                          )}

                          {/* Negative Keywords / Railguards */}
                          {negChips.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {negChips.map((chip, cIdx) => {
                                const isClash = railguardClashes.some(r => r.toLowerCase() === chip.toLowerCase());
                                return (
                                  <span
                                    key={cIdx}
                                    className={`px-1.5 py-0.2 rounded text-[9px] font-mono flex items-center gap-0.5 ${
                                      isClash
                                        ? 'bg-red-950 text-red-300 border border-red-500 font-bold animate-pulse'
                                        : 'bg-slate-900/60 text-slate-500 border border-slate-800'
                                    }`}
                                  >
                                    <AlertTriangle size={8} className={isClash ? 'text-red-400' : 'text-slate-600'} />
                                    <span>{chip}</span>
                                    {isClash && <span className="text-[8px] text-red-300 font-bold ml-0.5">(⚠️ Conflict)</span>}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-mono font-bold text-cyan-400 text-[11px] block" title="Crafting & Purchase DC">
                            DC {itemDC}
                          </span>
                          <span className="font-mono font-bold text-amber-300 text-xs block">
                            {itemCr.toLocaleString()} Cr
                          </span>
                          <span className="font-mono text-[10px] text-slate-400 block">
                            {parseFloat(item.weight || item.wt || 0) || 0} lbs
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-[10px]">
                        <div className="flex items-center gap-2 text-slate-400">
                          {item.damage && (
                            <span className="text-red-400 font-mono font-semibold">⚔️ {item.damage}</span>
                          )}
                          {(item.armor || item.armor_value) && (
                            <span className="text-emerald-400 font-mono font-semibold">🛡️ {item.armor || item.armor_value}</span>
                          )}
                          {item.type && (
                            <span className="text-slate-500 uppercase">{item.type}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddPropertyItem(cat, item)}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer ${
                            isEquipped
                              ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-900'
                              : 'bg-slate-800 hover:bg-cyan-600 text-white'
                          }`}
                        >
                          <Plus size={11} />
                          <span>{isEquipped ? `Add Another (${equippedQty})` : 'Equip'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Persona Manifest */}
          <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-2.5">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                <Briefcase size={14} /> Persona Manifest ({totalItemCount} Assets)
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Total Mass: <strong className="text-white">{carriedWeight} lbs</strong>
              </span>
            </div>

            <div className="flex-1 space-y-3">
              {totalItemCount === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 flex flex-col items-center justify-center h-full space-y-2">
                  <Package size={28} className="text-slate-600" />
                  <p>Your property manifest is currently empty.</p>
                  <p className="text-[11px] text-slate-600">Select items from the catalog or click "Equip Standard Field Kit" above.</p>
                </div>
              ) : (
                manifestCategoriesToShow.map(catGroup => {
                  if (catGroup.list.length === 0) return null;
                  return (
                    <div key={catGroup.key} className="space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 border-b border-slate-800/80 pb-1">
                        <span>{catGroup.icon}</span>
                        <span>{catGroup.label}</span>
                        <span className="text-[10px] text-slate-500 font-mono">({catGroup.list.length})</span>
                      </div>
                      <div className="space-y-1.5">
                        {catGroup.list.map((item, idx) => {
                          const itemName = typeof item === 'object' ? (item.name || item.id || 'Item') : String(item);
                          const qty = parseInt(item.qty || item.quantity || 1, 10) || 1;
                          const wt = parseFloat(item.weight || item.wt || 0) || 0;
                          const itemDC = resolveItemCostDC(item);
                          const cost = parseInt(item.cost || item.price || item.credit_value || 0, 10) || calculateCreditValue(itemDC);
                          const totalWt = Math.round(wt * qty * 10) / 10;
                          const totalCost = cost * qty;

                          return (
                            <div
                              key={item.id || `${catGroup.key}-${idx}`}
                              className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/90 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="flex-1 min-w-0">
                                <div className="font-bold text-slate-200 truncate flex items-center gap-1.5">
                                  <span>{itemName}</span>
                                  <span className="text-[9px] font-mono text-cyan-300 bg-cyan-950/80 px-1 rounded border border-cyan-800" title={`Crafting/Purchase DC: ${itemDC}`}>
                                    DC {itemDC}
                                  </span>
                                  {item.tl !== undefined && (
                                    <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 px-1 rounded">
                                      TL{item.tl}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2 mt-0.5">
                                  <span>{totalWt} lbs</span>
                                  {qty > 1 && <span className="text-slate-500">({wt} ea)</span>}
                                  <span>•</span>
                                  <span className="text-cyan-300 font-semibold">DC {itemDC}</span>
                                  <span>•</span>
                                  <span className="text-amber-300 font-semibold">{totalCost.toLocaleString()} Cr</span>
                                  {item.damage && <span className="text-red-400">⚔️ {item.damage}</span>}
                                  {(item.armor || item.armor_value) && <span className="text-emerald-400">🛡️ {item.armor || item.armor_value}</span>}
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {/* Quantity controls */}
                                <div className="flex items-center bg-slate-900 rounded border border-slate-800">
                                  <button
                                    type="button"
                                    onClick={() => handleUpdatePropertyQty(catGroup.key, idx, -1)}
                                    className="px-1.5 py-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                                    title="Decrease Quantity"
                                  >
                                    <Minus size={11} />
                                  </button>
                                  <span className="px-1 text-[11px] font-mono font-bold text-cyan-300 min-w-5 text-center">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdatePropertyQty(catGroup.key, idx, 1)}
                                    className="px-1.5 py-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                                    title="Increase Quantity"
                                  >
                                    <Plus size={11} />
                                  </button>
                                </div>

                                {/* Delete item */}
                                <button
                                  type="button"
                                  onClick={() => handleRemovePropertyItem(catGroup.key, idx)}
                                  className="p-1 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                                  title="Remove Item"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderReview = () => {
    // Combine all skills for summary display
    const summarySkills = {};
    const skillSources = {};
    const countSkills = (pool, sourceLabel) => {
      Object.entries(pool?.skills || {}).forEach(([n, r]) => {
        const val = parseInt(r, 10) || 0;
        if (val > 0) {
          summarySkills[n] = (summarySkills[n] || 0) + val;
          if (!skillSources[n]) skillSources[n] = [];
          if (sourceLabel && !skillSources[n].includes(sourceLabel)) {
            skillSources[n].push(sourceLabel);
          }
        }
      });
    };
    countSkills(draft.speciesAllocations, 'Species');
    countSkills(draft.originAllocations, 'Origin');
    countSkills(draft.factionAllocations, 'Faction');
    countSkills(draft.occuAllocations, 'Occupation');
    countSkills(draft.generalAllocations, 'Point Buy');

    const allTrainedSkillsList = Object.entries(summarySkills)
      .filter(([_, rank]) => rank > 0)
      .map(([name, rank], idx) => ({
        id: `summary_skill_${idx}_${name}`,
        name,
        rank,
        source: (skillSources[name] || []).join(', ')
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    // Combine all traits
    const summaryTraits = new Set();
    draft.speciesAllocations?.traits?.forEach(t => summaryTraits.add(t));
    draft.originAllocations?.traits?.forEach(t => summaryTraits.add(t));
    draft.factionAllocations?.traits?.forEach(t => summaryTraits.add(t));
    draft.occuAllocations?.traits?.forEach(t => summaryTraits.add(t));
    draft.generalAllocations?.traits?.forEach(t => summaryTraits.add(t));

    // Combine all features
    const summaryFeatures = new Set();
    draft.speciesAllocations?.features?.forEach(f => summaryFeatures.add(f));
    draft.originAllocations?.features?.forEach(f => summaryFeatures.add(f));
    draft.factionAllocations?.features?.forEach(f => summaryFeatures.add(f));
    draft.occuAllocations?.features?.forEach(f => summaryFeatures.add(f));
    draft.generalAllocations?.features?.forEach(f => summaryFeatures.add(f));

    return (
      <div className="space-y-6 max-w-3xl mx-auto h-full flex flex-col">
        <div className="text-center">
          <h3 className="text-2xl font-black text-emerald-400 uppercase tracking-widest">Initialization Matrix Complete</h3>
          <p className="text-slate-400 mt-1 text-sm">Review your persona parameters before deploying to the Persona Folio.</p>
        </div>
        
        {/* Cloud Persistence Readiness Status */}
        {currentUser?.uid ? (
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-emerald-500/40 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-emerald-950/40 text-emerald-200 text-xs font-mono shadow-md">
            <div className="flex items-center gap-2.5">
              <Cloud size={18} className="text-emerald-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">Terran Net Cloud Vault Ready</span>
                <span className="text-slate-300 text-[11px]">
                  Authenticated as <span className="text-emerald-300 font-bold">@{userHandle || getEffectiveUserHandle(currentUser)}</span>. Finalizing will persist this operator directly to Cloud Storage and your local Roster.
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-900/80 border border-emerald-500/50 text-[10px] uppercase font-bold text-emerald-300 shrink-0 shadow-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Cloud Sync Active
            </span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-950/60 via-slate-900 to-amber-950/40 text-amber-200 text-xs font-mono shadow-md">
            <div className="flex items-center gap-2.5">
              <CloudOff size={18} className="text-amber-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">Local Storage Mode</span>
                <span className="text-slate-300 text-[11px]">
                  Sign in with Google to enable cross-device cloud persistence and save directly to Terran Net Cloud Storage.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={loginWithGoogle}
              className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg uppercase text-[11px] shrink-0 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <span>Sign In with Google</span>
            </button>
          </div>
        )}
        
        <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-xl space-y-5 shadow-xl flex-1">
          <div className="grid grid-cols-2 gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Persona Name</span>
              <span className="text-lg font-bold text-white">{draft['char-name'] || 'Unnamed Persona'}</span>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Concept</span>
              <span className="text-sm text-slate-300">{draft['char-concept'] || '—'}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Archetype</span>
              <span className="font-bold text-emerald-400">{draft['char-archetype'] || 'Custom'}</span>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Species</span>
              <span className="font-bold text-cyan-300">{draft['char-species'] || 'None'}</span>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Origin</span>
              <span className="font-bold text-amber-300 block">{draft['char-origin'] || 'None'}</span>
              {draft['char-secondary-origin'] && (
                <span className="text-[10px] text-amber-400 font-mono block">
                  + {draft['char-secondary-origin']}
                </span>
              )}
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Occupation</span>
              <span className="font-bold text-purple-400 block">{draft['char-occu'] || 'None'}</span>
              {draft['char-secondary-occu'] && (
                <span className="text-[10px] text-purple-300 font-mono block">
                  + {draft['char-secondary-occu']}
                </span>
              )}
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Faction</span>
              <span className="font-bold text-blue-300 block">{draft['char-faction'] || 'Independent'}</span>
            </div>
          </div>

          {/* Setting Tiers (Tech Level & Meta Level) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-slate-800 pb-4 bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Tech Level (TL)</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="font-mono font-bold text-cyan-400 text-base">TL{draft.technologyLevel ?? 3}</span>
                <span className="text-[11px] text-slate-400 font-mono">
                  (Par {draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3}
                  {(draft.technologyLevel ?? 3) > (draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3)
                    ? ` +${(draft.technologyLevel ?? 3) - (draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3)} Upgraded`
                    : (draft.technologyLevel ?? 3) === 3 && (draft.baseTechLevel ?? pillarSettingLevels.baseTechLevel ?? 3) > 3
                      ? ' · Downgraded to Baseline'
                      : ''})
                </span>
              </div>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Meta Level (ML)</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="font-mono font-bold text-purple-400 text-base">ML{draft.metaLevel ?? 3}</span>
                <span className="text-[11px] text-slate-400 font-mono">
                  (Par {draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3}
                  {(draft.metaLevel ?? 3) > (draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3)
                    ? ` +${(draft.metaLevel ?? 3) - (draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3)} Upgraded`
                    : (draft.metaLevel ?? 3) === 3 && (draft.baseMetaLevel ?? pillarSettingLevels.baseMetaLevel ?? 3) > 3
                      ? ' · Downgraded to Baseline'
                      : ''})
                </span>
              </div>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 block uppercase">Tier CP Impact</span>
              <div className="font-mono font-bold text-xs mt-1">
                {(() => {
                  const tlCost = ((draft.technologyLevel ?? 3) - 3) * 10;
                  const mlCost = ((draft.metaLevel ?? 3) - 3) * 10;
                  const total = tlCost + mlCost;
                  if (total === 0) return <span className="text-slate-400">0 CP (Standard Baseline)</span>;
                  if (total < 0) return <span className="text-emerald-400">+{Math.abs(total)} CP Awarded</span>;
                  return <span className="text-amber-400">{total} CP Cost</span>;
                })()}
              </div>
            </div>
          </div>

          {/* Core Stats */}
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-bold text-slate-500 block uppercase mb-2">Allocated Core Stats</span>
            <div className="grid grid-cols-6 gap-2 text-center">
              {['Strength', 'Agility', 'Stamina', 'Intellect', 'Wisdom', 'Charisma'].map(stat => (
                <div key={stat} className="bg-slate-950 p-2 rounded border border-slate-800">
                  <span className="text-[10px] text-slate-400 block uppercase">{stat.slice(0, 3)}</span>
                  <span className="font-bold font-mono text-cyan-400">
                    +{draft[stat.toLowerCase()] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* All Trained Skills Tag Cloud */}
          <div className="border-b border-slate-800 pb-4 space-y-2">
            <span className="text-xs font-bold text-slate-500 block uppercase">All Trained Skills</span>
            <div className="flex flex-wrap gap-1.5">
              {allTrainedSkillsList.length === 0 ? (
                <span className="text-xs text-slate-500 italic">No skills trained.</span>
              ) : (
                allTrainedSkillsList.map(s => (
                  <span key={s.id || s.name} className="text-xs bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-slate-300 flex items-center gap-1">
                    <span>{s.name}</span>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950/60 px-1 rounded">R{s.rank}</span>
                    {s.source && <span className="text-[9px] text-slate-500 uppercase">({s.source})</span>}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* All Acquired Traits & Features Tag Cloud */}
          <div className="border-b border-slate-800 pb-4 space-y-2">
            <span className="text-xs font-bold text-slate-500 block uppercase">Acquired Traits &amp; Features</span>
            <div className="flex flex-wrap gap-1.5">
              {summaryTraits.size === 0 && summaryFeatures.size === 0 ? (
                <span className="text-xs text-slate-500 italic">None selected.</span>
              ) : (
                <>
                  {Array.from(summaryTraits).map(tName => (
                    <span key={tName} className="text-xs bg-slate-950 border border-amber-500/40 px-2 py-0.5 rounded text-amber-200 flex items-center gap-1">
                      <Sparkles size={10} className="text-amber-400" /> {tName}
                    </span>
                  ))}
                  {Array.from(summaryFeatures).map(fName => (
                    <span key={fName} className="text-xs bg-slate-950 border border-purple-500/40 px-2 py-0.5 rounded text-purple-200 flex items-center gap-1">
                      <Sparkles size={10} className="text-purple-400" /> {fName}
                    </span>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Selected Chassis Features */}
          <div className="border-b border-slate-800 pb-4 space-y-2">
            <span className="text-xs font-bold text-slate-500 block uppercase">Selected Chassis Features</span>
            <div className="flex flex-wrap gap-1.5">
              {summaryFeatures.size === 0 ? (
                <span className="text-xs text-slate-500 italic">No features selected.</span>
              ) : (
                Array.from(summaryFeatures).map(fName => (
                  <span key={fName} className="text-xs bg-slate-900 border border-purple-500/40 px-2.5 py-1 rounded text-purple-200 flex items-center gap-1">
                    <Sparkles size={11} className="text-purple-400" /> {fName}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Property & Equipment Summary Card */}
          <div className="border-b border-slate-800 pb-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5">
                <Package size={14} className="text-amber-400" />
                <span>Property &amp; Equipment Manifest</span>
              </span>
              <span className="text-xs font-mono text-cyan-400">
                {(
                  (draft.weapons?.length || 0) +
                  (draft.armor?.length || 0) +
                  (draft.gear?.length || 0) +
                  (draft.mecha?.length || 0) +
                  (draft.architecture?.length || 0) +
                  (draft.other?.length || 0)
                )} Assets Equipped
              </span>
            </div>

            {((draft.weapons?.length || 0) + (draft.armor?.length || 0) + (draft.gear?.length || 0) + (draft.mecha?.length || 0) + (draft.architecture?.length || 0) + (draft.other?.length || 0)) === 0 ? (
              <span className="text-xs text-slate-500 italic block">No equipment or property items in manifest.</span>
            ) : (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {(draft.weapons || []).map((w, idx) => (
                    <span key={w.id || idx} className="text-xs bg-slate-950 border border-amber-500/40 px-2 py-0.5 rounded text-amber-200 flex items-center gap-1">
                      <Sword size={10} className="text-amber-400" />
                      <span>{typeof w === 'object' ? (w.name || w.id) : w}</span>
                      {w.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{w.qty}</span>}
                    </span>
                  ))}
                  {(draft.armor || []).map((a, idx) => (
                    <span key={a.id || idx} className="text-xs bg-slate-950 border border-emerald-500/40 px-2 py-0.5 rounded text-emerald-200 flex items-center gap-1">
                      <Shield size={10} className="text-emerald-400" />
                      <span>{typeof a === 'object' ? (a.name || a.id) : a}</span>
                      {a.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{a.qty}</span>}
                    </span>
                  ))}
                  {(draft.gear || []).map((g, idx) => (
                    <span key={g.id || idx} className="text-xs bg-slate-950 border border-cyan-500/40 px-2 py-0.5 rounded text-cyan-200 flex items-center gap-1">
                      <Package size={10} className="text-cyan-400" />
                      <span>{typeof g === 'object' ? (g.name || g.id) : g}</span>
                      {g.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{g.qty}</span>}
                    </span>
                  ))}
                  {(draft.mecha || []).map((m, idx) => (
                    <span key={m.id || idx} className="text-xs bg-slate-950 border border-purple-500/40 px-2 py-0.5 rounded text-purple-200 flex items-center gap-1">
                      <Bot size={10} className="text-purple-400" />
                      <span>{typeof m === 'object' ? (m.name || m.id) : m}</span>
                      {m.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{m.qty}</span>}
                    </span>
                  ))}
                  {(draft.architecture || []).map((arc, idx) => (
                    <span key={arc.id || idx} className="text-xs bg-slate-950 border border-blue-500/40 px-2 py-0.5 rounded text-blue-200 flex items-center gap-1">
                      <Building2 size={10} className="text-blue-400" />
                      <span>{typeof arc === 'object' ? (arc.name || arc.id) : arc}</span>
                      {arc.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{arc.qty}</span>}
                    </span>
                  ))}
                  {(draft.other || []).map((o, idx) => (
                    <span key={o.id || idx} className="text-xs bg-slate-950 border border-slate-700 px-2 py-0.5 rounded text-slate-300 flex items-center gap-1">
                      <Boxes size={10} className="text-slate-400" />
                      <span>{typeof o === 'object' ? (o.name || o.id) : o}</span>
                      {o.qty > 1 && <span className="text-[10px] text-slate-400 font-mono">x{o.qty}</span>}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* BASTION Tactical Assessment & Rules Ledger Panel */}
          {(() => {
            const pillarsList = [
              { label: '1. Archetype', value: draft['char-archetype'], color: 'text-emerald-400', isSet: Boolean(draft['char-archetype'] && draft['char-archetype'] !== 'Custom') },
              { label: '2. Species', value: draft['char-species'], color: 'text-cyan-400', isSet: Boolean(draft['char-species'] && draft['char-species'] !== 'None') },
              { label: '3. Faction', value: draft['char-faction'], color: 'text-blue-400', isSet: Boolean(draft['char-faction'] && draft['char-faction'] !== 'Independent') },
              { label: '4. Origin', value: draft['char-origin'], color: 'text-amber-400', isSet: Boolean(draft['char-origin'] && draft['char-origin'] !== 'None') },
              { label: '5. Occupation', value: draft['char-occu'], color: 'text-purple-400', isSet: Boolean(draft['char-occu'] && draft['char-occu'] !== 'None') },
            ];
            const completedPillars = pillarsList.filter(p => p.isSet).length;

            const allEquippedItems = [
              ...(draft.weapons || []).map(w => ({ ...w, cat: 'Weapons' })),
              ...(draft.armor || []).map(a => ({ ...a, cat: 'Armor' })),
              ...(draft.gear || []).map(g => ({ ...g, cat: 'Gear' })),
              ...(draft.mecha || []).map(m => ({ ...m, cat: 'Mecha' })),
              ...(draft.architecture || []).map(arc => ({ ...arc, cat: 'Architecture' })),
              ...(draft.other || []).map(o => ({ ...o, cat: 'Other' }))
            ];

            const charTL = draft.technologyLevel ?? 3;
            const charML = draft.metaLevel ?? 3;

            const outOfTierItems = allEquippedItems.filter(item => {
              const itemTL = parseInt(item.tl || item.tech_level || 0, 10);
              const itemML = parseInt(item.ml || item.meta_level || 0, 10);
              return itemTL > charTL || itemML > charML;
            });

            const allPositiveKeywords = new Set();
            const allNegativeKeywords = new Set();
            const harvest = (kws, negKws) => {
              normalizeChipList(kws).forEach(k => allPositiveKeywords.add(k));
              normalizeChipList(negKws).forEach(nk => allNegativeKeywords.add(nk));
            };

            if (selectedArchetypeObj) harvest(selectedArchetypeObj.keywords, selectedArchetypeObj.negative_keywords);
            if (selectedSpeciesObj) harvest(selectedSpeciesObj.keywords, selectedSpeciesObj.negative_keywords);
            if (selectedFactionObj) harvest(selectedFactionObj.keywords, selectedFactionObj.negative_keywords);
            if (selectedOriginObj) harvest(selectedOriginObj.keywords, selectedOriginObj.negative_keywords);
            if (selectedOccupationObj) harvest(selectedOccupationObj.keywords, selectedOccupationObj.negative_keywords);

            allEquippedItems.forEach(item => harvest(item.keywords, item.negative_keywords));

            const posKeywordsList = Array.from(allPositiveKeywords);
            const negKeywordsList = Array.from(allNegativeKeywords);

            const resonantKeywords = getResonantKeywords(posKeywordsList, draft);
            const railguardClashes = getRailguardConflicts(negKeywordsList, draft);

            return (
              <div className="p-4 rounded-xl border border-cyan-500/40 bg-gradient-to-b from-cyan-950/30 via-slate-900/60 to-slate-950/80 space-y-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-800/50 pb-2.5">
                  <div className="flex items-center gap-2">
                    <Bot size={18} className="text-cyan-400" />
                    <h4 className="font-black text-sm uppercase tracking-wider text-cyan-300">
                      BASTION Tactical Assessment &amp; Rules Ledger
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className={`px-2 py-0.5 rounded border font-bold ${
                      completedPillars === 5
                        ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                        : 'bg-amber-950/80 border-amber-500 text-amber-300'
                    }`}>
                      {completedPillars === 5 ? '✅ 5/5 Pillars Synthesized' : `⚡ ${completedPillars}/5 Pillars Established`}
                    </span>
                    <span className={`px-2 py-0.5 rounded border font-bold ${
                      railguardClashes.length === 0
                        ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                        : 'bg-red-950/80 border-red-500 text-red-300 animate-pulse'
                    }`}>
                      {railguardClashes.length === 0 ? '🛡️ Railguards Clear' : `⚠️ ${railguardClashes.length} Railguard Clash`}
                    </span>
                  </div>
                </div>

                {/* 5 Canonical Pillars Status */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                    Canonical 5-Pillar Architecture
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                    {pillarsList.map((p, idx) => (
                      <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800 space-y-0.5">
                        <span className="text-[9px] text-slate-500 uppercase font-bold block">{p.label}</span>
                        <span className={`font-bold block truncate ${p.color}`}>
                          {p.value || 'Not Configured'}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500 block">
                          {p.isSet ? '✅ Grounded' : '⚠️ Pending'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Setting Envelope & Hardware Alignment */}
                <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-bold uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                      <Sliders size={12} className="text-cyan-400" /> Setting Envelope Check (TL{charTL} / ML{charML})
                    </span>
                    <span className={`font-mono text-[10px] font-bold ${outOfTierItems.length === 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {outOfTierItems.length === 0 ? '✅ 100% Operational Compliance' : `⚠️ ${outOfTierItems.length} Assets Exceed Tiers`}
                    </span>
                  </div>
                  {outOfTierItems.length > 0 ? (
                    <div className="p-2 rounded bg-amber-950/40 border border-amber-600/40 text-[11px] text-amber-200">
                      <span>The following assets exceed your persona's setting baseline: </span>
                      <strong>{outOfTierItems.map(i => `${i.name || i.id} (TL${i.tl || 3}/ML${i.ml || 0})`).join(', ')}</strong>.
                      <span className="block text-[10px] text-amber-400/80 mt-0.5">Consider upgrading your Tech/Meta Level or swapping equipment to prevent Architect deployment warnings.</span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400">
                      All equipped weapons, armor, field gear, mecha, architecture, and other assets are fully certified within your operational envelope.
                    </p>
                  )}
                </div>

                {/* Keyword Directives & Positive Resonance (+Weight) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider flex items-center gap-1">
                      <Tag size={11} className="text-emerald-400" /> Directives &amp; Keywords (+Weight Resonance)
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      {resonantKeywords.length} Resonances / {posKeywordsList.length} Total
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {posKeywordsList.length === 0 ? (
                      <span className="text-[11px] text-slate-500 italic">No keywords registered on current chassis.</span>
                    ) : (
                      posKeywordsList.map((kw, idx) => {
                        const isResonant = resonantKeywords.some(r => r.toLowerCase() === kw.toLowerCase());
                        return (
                          <span
                            key={idx}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 ${
                              isResonant
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold shadow-sm'
                                : 'bg-slate-950 text-slate-400 border border-slate-800'
                            }`}
                          >
                            <Tag size={9} className={isResonant ? 'text-emerald-400' : 'text-slate-500'} />
                            <span>{kw}</span>
                            {isResonant && <span className="text-[8px] text-emerald-400 font-bold">(+Resonance)</span>}
                          </span>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Railguards & Negative Keywords (Contraindications) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider flex items-center gap-1">
                      <AlertTriangle size={11} className="text-red-400" /> Railguards &amp; Contraindications
                    </span>
                    <span className={`text-[10px] font-mono font-bold ${railguardClashes.length === 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {railguardClashes.length === 0 ? '✅ 0 Conflicts' : `⚠️ ${railguardClashes.length} Active Conflicts`}
                    </span>
                  </div>
                  {railguardClashes.length > 0 ? (
                    <div className="p-2.5 rounded bg-red-950/40 border border-red-500/60 text-[11px] text-red-200 space-y-1">
                      <div className="font-bold flex items-center gap-1.5">
                        <AlertTriangle size={13} className="text-red-400" />
                        <span>Railguard Conflicts Detected:</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {railguardClashes.map((c, cIdx) => (
                          <span key={cIdx} className="px-1.5 py-0.5 rounded bg-red-900/80 border border-red-500 text-white font-mono text-[9px]">
                            {c}
                          </span>
                        ))}
                      </div>
                      <p className="text-[10px] text-red-300/80">
                        These negative keywords conflict with your current persona concept, archetype, or traits. Review allocations to ensure lore consistency.
                      </p>
                    </div>
                  ) : (
                    <div className="p-2 bg-slate-950/60 rounded border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                      <span>Zero railguard conflicts detected. Persona allocations respect all canonical boundaries and exclusions.</span>
                    </div>
                  )}
                </div>

                {/* Dual 2d10 Resolution Combat Summary */}
                <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800 text-[11px] space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-cyan-300 font-bold uppercase text-[10px] tracking-wider flex items-center gap-1.5">
                      🎲 Dual 2d10 Resolution Engine Ledger
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">Critical Rating: <strong>CR 15</strong></span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono text-slate-300 pt-1">
                    <div className="p-1.5 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[9px] uppercase">Core Roll</span>
                      <span className="font-bold text-cyan-300">2d10 + Stat + Skill Rank</span>
                    </div>
                    <div className="p-1.5 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[9px] uppercase">Contested Tiebreaker</span>
                      <span className="font-bold text-amber-300">Defender Wins Ties</span>
                    </div>
                    <div className="p-1.5 rounded bg-slate-900 border border-slate-800">
                      <span className="text-slate-500 block text-[9px] uppercase">Action Economy</span>
                      <span className="font-bold text-emerald-300">2 Actions + 1 Reaction / Rnd</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Budget Display */}
          <div className="bg-slate-950 p-4 rounded-lg flex justify-between items-center border border-slate-800">
            <div>
              <span className="font-bold text-slate-400 uppercase tracking-widest text-xs block">Remaining Creation Points</span>
              <span className="text-[11px] text-slate-500">Starting Budget: 150 CP</span>
            </div>
            <span className={`text-2xl font-black font-mono ${bpRemaining < 0 ? 'text-red-400' : 'text-emerald-400'}`}>
              {bpRemaining} CP
            </span>
          </div>
          
          {bpRemaining < 0 && (
            <div className="p-3 bg-red-950/30 border border-red-900 rounded text-red-400 text-xs font-bold text-center">
              ⚠️ Warning: Your build exceeds the 150 CP starting pool by {Math.abs(bpRemaining)} CP. You can still finalize and balance it manually in the Persona Folio.
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderStepContent = () => {
    switch (STEPS[currentStep]?.id) {
      case 'concept': return renderConcept();
      case 'species': return renderSpecies();
      case 'origin': return renderOriginFaction();
      case 'occupation': return renderOccupation();
      case 'attributes': return renderAttributes();
      case 'tech': return renderTechLevel();
      case 'traits-features': return renderTraitsAndFeatures();
      case 'skills': return renderSkills();
      case 'property': return renderProperty();
      case 'review': return renderReview();
      default: return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center p-2 sm:p-4 md:p-6 pt-6 sm:pt-10 md:pt-12 pb-8 bg-black/80 backdrop-blur-md overflow-y-auto select-none font-sans">
      <div className="bg-[#0d1117] border border-cyan-500/30 rounded-xl shadow-2xl w-[96vw] max-w-7xl max-h-[96vh] sm:max-h-[96dvh] flex flex-col overflow-hidden ring-1 ring-white/10">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase tracking-widest flex items-center gap-2">
              <Shield size={20} className="text-cyan-400"/>
              Guided Creator
            </h2>
            <div className="h-4 w-px bg-slate-700" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Budget</span>
              <span className={`font-mono text-sm font-bold px-2 py-0.5 rounded border ${
                bpRemaining >= 0 
                  ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-400' 
                  : 'bg-red-950/30 border-red-500/30 text-red-400'
              }`}>
                {bpRemaining} CP
              </span>
            </div>
            <div className="h-4 w-px bg-slate-700 hidden sm:block" />
            <button
              type="button"
              onClick={() => {
                setCurrentStep(0);
                if (!bastionPrompt && draft['char-concept']) {
                  setBastionPrompt(draft['char-concept']);
                }
              }}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all cursor-pointer shadow-sm hover:border-cyan-400"
              title="Jump to BASTION 5-Pillar Auto-Build in Step 1"
            >
              <Bot size={13} className="text-cyan-400" />
              <span>BASTION Auto-Build</span>
            </button>
            <button
              type="button"
              onClick={() => setIsBastionRulesOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/60 hover:bg-purple-900/60 text-purple-300 border border-purple-500/40 text-xs font-bold transition-all cursor-pointer shadow-sm hover:border-purple-400"
              title="Open BASTION Key Instructions & Rules Manifesto"
            >
              <HelpCircle size={13} className="text-purple-400" />
              <span>BASTION Instructions</span>
            </button>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
            <X size={20} />
          </button>
        </div>

        {/* Layout */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* Sidebar Steps */}
          <div className="w-56 bg-slate-950 border-r border-slate-800 p-4 hidden md:flex flex-col gap-1 overflow-y-auto">
            {STEPS.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;
              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(idx)}
                  className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-cyan-950/40 border-cyan-500/50' 
                      : isPast 
                        ? 'bg-slate-900/50 border-transparent hover:bg-slate-800' 
                        : 'bg-transparent border-transparent hover:bg-slate-900 text-slate-600'
                  }`}
                >
                  <div className={`text-xs font-black uppercase tracking-wider ${isActive ? 'text-cyan-400' : isPast ? 'text-slate-300' : 'text-slate-600'}`}>
                    Step {idx + 1}
                  </div>
                  <div className={`text-sm font-bold ${isActive ? 'text-white' : isPast ? 'text-slate-400' : 'text-slate-600'}`}>
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col bg-[#0d1117] overflow-hidden relative">
            {bastionNotice && (
              <div className="mx-6 mt-4 p-3 bg-cyan-950/80 border border-cyan-500/50 rounded-xl text-xs text-cyan-200 flex items-center justify-between shadow-lg shrink-0">
                <div className="flex items-center gap-2.5">
                  <Bot size={16} className="text-cyan-400 shrink-0" />
                  <span className="font-semibold">{bastionNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setBastionNotice(null)}
                  className="text-cyan-400 hover:text-white text-xs px-2 py-0.5 rounded hover:bg-cyan-900/50 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-8">
              {renderStepContent()}
            </div>

            {/* Footer / Navigation */}
            <div className="p-4 border-t border-slate-800 bg-slate-900 flex justify-between items-center shrink-0 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
              <button
                onClick={handlePrev}
                disabled={currentStep === 0}
                className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-lg font-bold uppercase tracking-wider text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-700 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <ChevronLeft size={16} /> Back
              </button>
              
              <div className="flex gap-3">
                {currentStep < STEPS.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-bold uppercase tracking-wider text-xs shadow-[0_0_15px_rgba(8,145,178,0.3)] transition-all flex items-center gap-2 cursor-pointer"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={handleFinish}
                    disabled={isFinalizing}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold uppercase tracking-wider text-xs shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Check size={16} /> {isFinalizing ? 'Saving to Cloud & Folio...' : currentUser?.uid ? 'Finalize & Save to Cloud' : 'Finalize & Deploy to Folio'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* BASTION Key Instructions & Rules Modal */}
        {isBastionRulesOpen && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div className="bg-[#0d1117] border border-purple-500/50 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden ring-1 ring-white/10">
              <div className="flex justify-between items-center p-4 border-b border-purple-900/60 bg-purple-950/40">
                <div className="flex items-center gap-2.5">
                  <Bot size={22} className="text-purple-400" />
                  <div>
                    <h3 className="text-base font-black text-white uppercase tracking-wider">
                      BASTION Key Instructions &amp; Rules Manifesto
                    </h3>
                    <p className="text-[11px] text-purple-300/80">Canonical Protocols, Setting Economatrix &amp; Resolution Rules</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBastionRulesOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-300 leading-relaxed font-sans">
                {/* 1. The 5 Pillars Synthesis Protocol */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🏛️</span>
                    <h4 className="font-bold text-sm text-cyan-300 uppercase tracking-wider">
                      1. The 5 Canonical Pillars Pipeline
                    </h4>
                  </div>
                  <p className="text-slate-300">
                    Personas in Tangent SFF RPG must be canonically synthesized through the 5-pillar sequence:
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/60 font-bold">1. Concept &amp; Archetype</span>
                    <span className="text-slate-500">→</span>
                    <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-600/60 font-bold">2. Species Lineage</span>
                    <span className="text-slate-500">→</span>
                    <span className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-600/60 font-bold">3. Faction Allegiance</span>
                    <span className="text-slate-500">→</span>
                    <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-600/60 font-bold">4. Homeworld Origin</span>
                    <span className="text-slate-500">→</span>
                    <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-600/60 font-bold">5. Professional Occupation</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    BASTION never fabricates lore outside the Cortex database. Every option provides calibrated attribute modifiers, traits, features, and dedicated skill packages.
                  </p>
                </div>

                {/* 2. Budget & Point Buy Economics */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/40 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">⚖️</span>
                    <h4 className="font-bold text-sm text-amber-300 uppercase tracking-wider">
                      2. 150 CP Starting Budget &amp; 60 SP Foundation
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[11px]">
                    <div className="p-2 bg-slate-950 rounded border border-slate-800">
                      <span className="text-amber-400 font-bold block">150 Creation Points (CP):</span>
                      <ul className="list-disc list-inside text-slate-400 space-y-0.5 mt-1">
                        <li>Raw Core Attributes: 5 CP per point</li>
                        <li>General Traits: 1 CP each</li>
                        <li>General Features: 3 CP each</li>
                        <li>Tech/Meta Tier Upgrades: 10 CP per level</li>
                      </ul>
                    </div>
                    <div className="p-2 bg-slate-950 rounded border border-slate-800">
                      <span className="text-emerald-400 font-bold block">60 SP Foundation Packages:</span>
                      <ul className="list-disc list-inside text-slate-400 space-y-0.5 mt-1">
                        <li>Origin Society Package: 20 SP</li>
                        <li>Faction Allegiance Package: 20 SP</li>
                        <li>Occupation Career Package: 20 SP</li>
                        <li>Open Skill Point Buy: 1 CP per rank</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 3. Setting Tiers & Economatrix Law */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-purple-500/40 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🔮</span>
                    <h4 className="font-bold text-sm text-purple-300 uppercase tracking-wider">
                      3. Setting Tiers (TL/ML) &amp; Economatrix Law
                    </h4>
                  </div>
                  <p className="text-slate-300">
                    Technology Level (TL 0–5) and Meta Level (ML 0–5) define the operational paradigm of the campaign setting and hardware capabilities. Baseline setting for standard personas is <strong>TL3 / ML3 (0 CP)</strong>.
                  </p>
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-purple-800/60 font-mono text-[11px] text-purple-200">
                    <div className="font-bold text-cyan-300">Canonical Economatrix Pricing Formula (TSC):</div>
                    <div className="text-base text-amber-300 font-black py-1">
                      Value (Cr) = 10 &times; 4<sup>(Crafting DC / 5)</sup>
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Cost is determined solely by final Crafting DC (which incorporates chassis, sockets, design aspects, and TL/ML modifiers). Purchase DC = Crafting DC &le; Wealth Score.
                    </div>
                  </div>
                </div>

                {/* 4. Searchable Keywords (+Weight) vs. Negative Railguards */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-emerald-500/40 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🏷️</span>
                    <h4 className="font-bold text-sm text-emerald-300 uppercase tracking-wider">
                      4. Keywords (+Weight) &amp; Negative Railguards
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 bg-slate-950 rounded border border-emerald-800/40 space-y-1">
                      <span className="text-emerald-400 font-bold block flex items-center gap-1">
                        <Tag size={12} /> Positive Keywords (+Weight)
                      </span>
                      <p className="text-slate-400">
                        Open descriptors entered by operators or tagged canonically. When persona concept matches positive keywords, BASTION awards synergy score boosts and operators gain situational competence.
                      </p>
                    </div>
                    <div className="p-2 bg-slate-950 rounded border border-red-800/40 space-y-1">
                      <span className="text-red-400 font-bold block flex items-center gap-1">
                        <AlertTriangle size={12} /> Negative Keywords (Railguards)
                      </span>
                      <p className="text-slate-400">
                        Canonical boundaries, contraindications, and forbidden interactions. BASTION alerts operators whenever selections violate negative railguards to prevent contradictory narrative builds.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 5. Dual 2d10 Combat Resolution Engine */}
                <div className="p-3.5 rounded-xl bg-slate-900/90 border border-blue-500/40 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🎲</span>
                    <h4 className="font-bold text-sm text-blue-300 uppercase tracking-wider">
                      5. Dual 2d10 Resolution Engine &amp; Combat Economy
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[10px]">
                    <div className="p-2 bg-slate-950 rounded border border-slate-800">
                      <span className="text-cyan-400 font-bold block">CR 15 Benchmark:</span>
                      <span className="text-slate-400 block mt-0.5">2d10 + Stat + Skill Rank vs. Critical Rating 15.</span>
                    </div>
                    <div className="p-2 bg-slate-950 rounded border border-slate-800">
                      <span className="text-amber-400 font-bold block">Defender Wins Ties:</span>
                      <span className="text-slate-400 block mt-0.5">Contested rolls favor the defending party on equal totals.</span>
                    </div>
                    <div className="p-2 bg-slate-950 rounded border border-slate-800">
                      <span className="text-emerald-400 font-bold block">Action Economy:</span>
                      <span className="text-slate-400 block mt-0.5">2 Standard Actions + 1 Reaction per tactical round.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsBastionRulesOpen(false)}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
                >
                  Understood, Return to Guided Creator
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuidedCreatorModal;
