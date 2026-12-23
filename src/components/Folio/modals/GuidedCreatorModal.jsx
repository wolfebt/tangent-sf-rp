import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useAuth } from '../../../context/AuthContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { showToast } from '../../../context/ToastContext';
import { 
  X, ChevronRight, ChevronLeft, Check, Search, Shield, Target, User, Sparkles, BookOpen, 
  Layers, Plus, Compass, Dna, Bot, RefreshCw, Wand2, ArrowRight, Zap,
  Briefcase, Sword, Package, Boxes, Scale, Trash2, Minus, Building2,
  Tag, AlertTriangle, Info, CheckCircle2, Sliders, HelpCircle, Cloud, CloudOff
} from 'lucide-react';
import { resolveCanonicalOrCortexSkill, resolveAllCortexSkillsFromSpec, BANNED_SKILL_CATEGORY_TOKENS } from '../../../data/skillsData';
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
import {
  normalizeChipList,
  getResonantKeywords,
  getRailguardConflicts,
  getSpeciesAttrModifier,
  mapAttrToDraftKey,
  extractNameList,
  STEPS,
  INITIAL_DRAFT,
  guidedCollator,
  mergeAndDeduplicateCatalog,
  ALL_CANONICAL_SKILLS,
  fetchCollectionWithFallback
} from './guided/guidedCreatorUtils';
import { BastionRulesManifestoModal } from './guided/BastionRulesManifestoModal';
import { GuidedStepReview } from './guided/GuidedStepReview';
import { GuidedStepConcept } from './guided/GuidedStepConcept';
import { GuidedStepSpecies } from './guided/GuidedStepSpecies';
import { GuidedStepOriginFaction } from './guided/GuidedStepOriginFaction';
import { GuidedStepOccupation } from './guided/GuidedStepOccupation';
import { GuidedStepAttributes } from './guided/GuidedStepAttributes';
import { GuidedStepTechMeta } from './guided/GuidedStepTechMeta';
import { GuidedStepTraitsFeatures } from './guided/GuidedStepTraitsFeatures';
import { GuidedStepSkills } from './guided/GuidedStepSkills';
import { GuidedStepProperty } from './guided/GuidedStepProperty';

export { mergeAndDeduplicateCatalog };

const GuidedCreatorModal = ({ isOpen, onClose, onCharacterCreated }) => {
  const { applyGuidedCharacter } = useFolioIdentity();
  const { currentUser, userHandle, loginWithGoogle } = useAuth();
  const dbm = useDBMCatalog();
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
    if (typeof data === 'object' && data.conceptPrompt && !data['char-name'] && !data['char-species']) {
      setBastionPrompt(data.conceptPrompt);
      setDraft(prev => ({
        ...prev,
        'char-concept': prev['char-concept'] || data.conceptPrompt
      }));
      setCurrentStep(0);
      setBastionNotice('Concept loaded from BASTION. Click Auto-Synthesize to fast-fill all 5 Pillars.');
      return;
    }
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
  
    const renderConcept = () => (
    <GuidedStepConcept
      applyArchetypeChassis={applyArchetypeChassis}
      archetypeSearchQuery={archetypeSearchQuery}
      archetypeSphereFilter={archetypeSphereFilter}
      bastionPrompt={bastionPrompt}
      bastionSynthesisReport={bastionSynthesisReport}
      chassisApplied={chassisApplied}
      dbData={dbData}
      draft={draft}
      handleBastionAutoBuild={handleBastionAutoBuild}
      isSynthesizing={isSynthesizing}
      selectedArchetypeObj={selectedArchetypeObj}
      setArchetypeSearchQuery={setArchetypeSearchQuery}
      setArchetypeSphereFilter={setArchetypeSphereFilter}
      setBastionPrompt={setBastionPrompt}
      setChassisApplied={setChassisApplied}
      setCurrentStep={setCurrentStep}
      stagedArchetypeRecs={stagedArchetypeRecs}
      updateDraft={updateDraft}
    />
  );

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

    const renderSpecies = () => (
    <GuidedStepSpecies
      dbData={dbData}
      draft={draft}
      selectedSpeciesObj={selectedSpeciesObj}
      setSpeciesLineageFilter={setSpeciesLineageFilter}
      setSpeciesSearchQuery={setSpeciesSearchQuery}
      speciesLineageFilter={speciesLineageFilter}
      speciesSearchQuery={speciesSearchQuery}
      stagedSpeciesRecs={stagedSpeciesRecs}
      updateDraft={updateDraft}
    />
  );

    const renderOriginFaction = () => (
    <GuidedStepOriginFaction
      dbData={dbData}
      draft={draft}
      factionSearchQuery={factionSearchQuery}
      originSearchQuery={originSearchQuery}
      selectedFactionObj={selectedFactionObj}
      selectedOriginObj={selectedOriginObj}
      setFactionSearchQuery={setFactionSearchQuery}
      setOriginSearchQuery={setOriginSearchQuery}
      stagedFactionRecs={stagedFactionRecs}
      stagedOriginRecs={stagedOriginRecs}
      updateDraft={updateDraft}
    />
  );

    const renderOccupation = () => (
    <GuidedStepOccupation
      dbData={dbData}
      draft={draft}
      occupationSearchQuery={occupationSearchQuery}
      selectedOccupationObj={selectedOccupationObj}
      setOccupationSearchQuery={setOccupationSearchQuery}
      stagedOccupationRecs={stagedOccupationRecs}
      updateDraft={updateDraft}
    />
  );

    const renderAttributes = () => (
    <GuidedStepAttributes
      draft={draft}
      handleApplyArchetypeAttributeSplit={handleApplyArchetypeAttributeSplit}
      handleApplyBalancedAttributeSplit={handleApplyBalancedAttributeSplit}
      selectedSpeciesObj={selectedSpeciesObj}
      updateDraft={updateDraft}
    />
  );

    const renderTechLevel = () => (
    <GuidedStepTechMeta
      draft={draft}
      factionSettingLevels={factionSettingLevels}
      pillarSettingLevels={pillarSettingLevels}
      setBastionNotice={setBastionNotice}
      setTierOverrideMode={setTierOverrideMode}
      speciesSettingLevels={speciesSettingLevels}
      updateDraft={updateDraft}
    />
  );

    const renderTraitsAndFeatures = () => (
    <GuidedStepTraitsFeatures
      allocateSpeciesAttribute={allocateSpeciesAttribute}
      bpRemaining={bpRemaining}
      dbData={dbData}
      draft={draft}
      removePoolFeature={removePoolFeature}
      removePoolTrait={removePoolTrait}
      selectedFactionObj={selectedFactionObj}
      selectedOccupationObj={selectedOccupationObj}
      selectedOriginObj={selectedOriginObj}
      selectedSecondaryOccupationObj={selectedSecondaryOccupationObj}
      selectedSecondaryOriginObj={selectedSecondaryOriginObj}
      selectedSpeciesObj={selectedSpeciesObj}
      togglePoolFeature={togglePoolFeature}
      togglePoolTrait={togglePoolTrait}
    />
  );

    const renderSkills = () => (
    <GuidedStepSkills
      bpRemaining={bpRemaining}
      dbData={dbData}
      draft={draft}
      handleAutoDistributeFoundation={handleAutoDistributeFoundation}
      selectedFactionObj={selectedFactionObj}
      selectedOccupationObj={selectedOccupationObj}
      selectedOriginObj={selectedOriginObj}
      selectedSecondaryOriginObj={selectedSecondaryOriginObj}
      selectedSpeciesObj={selectedSpeciesObj}
      updatePoolSkillRank={updatePoolSkillRank}
    />
  );

    const renderProperty = () => (
    <GuidedStepProperty
      customPropertyForm={customPropertyForm}
      dbData={dbData}
      draft={draft}
      handleAddCustomPropertyItem={handleAddCustomPropertyItem}
      handleAddPropertyItem={handleAddPropertyItem}
      handleAddStarterKit={handleAddStarterKit}
      handleRemovePropertyItem={handleRemovePropertyItem}
      handleUpdatePropertyQty={handleUpdatePropertyQty}
      isAddingCustomProperty={isAddingCustomProperty}
      propertyCategoryFilter={propertyCategoryFilter}
      propertySearchQuery={propertySearchQuery}
      selectedSpeciesObj={selectedSpeciesObj}
      setCustomPropertyForm={setCustomPropertyForm}
      setIsAddingCustomProperty={setIsAddingCustomProperty}
      setPropertyCategoryFilter={setPropertyCategoryFilter}
      setPropertySearchQuery={setPropertySearchQuery}
      sumPropertyWeight={sumPropertyWeight}
    />
  );

  const renderReview = () => (
    <GuidedStepReview
      draft={draft}
      currentUser={currentUser}
      userHandle={userHandle}
      loginWithGoogle={loginWithGoogle}
      bpRemaining={bpRemaining}
      pillarSettingLevels={pillarSettingLevels}
      selectedArchetypeObj={selectedArchetypeObj}
      selectedSpeciesObj={selectedSpeciesObj}
      selectedFactionObj={selectedFactionObj}
      selectedOriginObj={selectedOriginObj}
      selectedOccupationObj={selectedOccupationObj}
    />
  );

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
        <BastionRulesManifestoModal
          isOpen={isBastionRulesOpen}
          onClose={() => setIsBastionRulesOpen(false)}
        />
      </div>
    </div>
  );
};

export default GuidedCreatorModal;
