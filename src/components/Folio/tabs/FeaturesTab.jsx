import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioInventory } from '../../../context/folio/FolioInventoryContext';
import { useAuth } from '../../../context/AuthContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { useDice } from '../../../context/DiceContext';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { AudioService } from '../../../services/audioService';
import { 
  Sparkles, 
  AlertTriangle, 
  Cpu, 
  Zap, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  Lock, 
  BookOpen, 
  Dices, 
  Search, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  Award,
  Layers,
  ArrowRight,
  ShieldCheck,
  Compass,
  Info,
  ArrowUpDown,
  Repeat,
  TrendingUp,
  Shuffle,
  Target
} from 'lucide-react';
import FolioTooltip from '../shared/FolioTooltip';
import { UnspentPoolBanner } from '../shared/UnspentPoolBanner';
import SkillChoiceSelector from '../shared/SkillChoiceSelector';
import { showToast } from '../../../context/ToastContext';
import { checkPrerequisite, fulfillItemPrerequisites } from '../../../utils/prerequisiteEvaluator';
import { enrichItemWithModifiers } from '../../../engines/tangentModifierEngine';
import AugmentationsManager from '../augmentations/AugmentationsManager';
import { FeaturesMetaphysicsPanel } from './features/FeaturesMetaphysicsPanel';
import { FeaturesHindrancesPanel } from './features/FeaturesHindrancesPanel';
import { DEFAULT_ARCHETYPES } from '../../../data/archetypesData';
import { DEFAULT_OCCUPATIONS } from '../../../data/occupationsData';
import { DEFAULT_SPECIES } from '../../../data/speciesData';
import { DEFAULT_ORIGINS } from '../../../data/originsData';
import { DEFAULT_FACTIONS } from '../../../data/factionsData';
import { DEFAULT_FEATURES, getEnrichedFeatureData } from '../../../data/featuresData';
import { 
  ALL_CANONICAL_TRAITS,
  SPECIES_TRAITS_BASIC,
  SPECIES_TRAITS_ADVANCED,
  SPECIES_TRAITS_ELITE,
  OCCUPATIONAL_TRAITS,
  ORIGIN_TRAITS,
  getEnrichedTraitData
} from '../../../data/speciesTraitsData';
import { DEFAULT_INVOCATIONS, getEnrichedInvocationData } from '../../../data/invocationsData';
import { getEnrichedHindranceData } from '../../../data/speciesDisadvantagesData';
import {
  formatSpeciesTrait,
  getInherentSpeciesTraits,
  isGeneratedTraitId,
  isCorruptedTraitDescription,
  cleanTraitDescriptionText,
  extractInlineMarkdownMechanic,
  normalizeTraitLookupKey,
  cleanTraitName
} from '../../../utils/speciesDisplayUtils';
import { METAPHYSICAL_DISCIPLINES, SKILL_CATEGORY_SECTIONS } from '../../../data/skillsData';
import { findCanonicalCatalogItem } from '../../../engines/tangentIdentityEngine';
import { getCanonicalTraitCost, formatGrantedCost } from '../../../engines/tangentEntityEngines';
import {
  extractPillarFeatureSets,
  getPillarFeatureRecommendations,
  getFeatureDiscountedCost,
  FEATURE_SYNONYMS,
  PillarMarkerDots,
  PillarRecommendationLegend
} from '../../../utils/pillarRecommendations.jsx';
import { FeaturesOverviewPanel } from './features/FeaturesOverviewPanel';
import { FeaturesStandardPanel } from './features/FeaturesStandardPanel';
import { FeaturesTraitsPanel } from './features/FeaturesTraitsPanel';

/**
 * Normalizes feat/trait strings or objects for matching
 */
const normalizeLookupName = (nameOrObj) => {
  if (!nameOrObj) return '';
  if (typeof nameOrObj === 'object') {
    const cand = [nameOrObj.name, nameOrObj.title, nameOrObj.id].find(c => c && !isGeneratedTraitId(c));
    return normalizeTraitLookupKey(cand || '');
  }
  return normalizeTraitLookupKey(nameOrObj);
};

// Unified trait lookup pool covering all canonical categories and species lineages
const ALL_TRAIT_LOOKUP = [
  ...ALL_CANONICAL_TRAITS,
  ...SPECIES_TRAITS_ADVANCED,
  ...SPECIES_TRAITS_BASIC,
  ...SPECIES_TRAITS_ELITE,
  ...OCCUPATIONAL_TRAITS,
  ...ORIGIN_TRAITS
];

const isDupMechText = (mech, desc) => {
  if (!mech || typeof mech !== 'string') return true;
  const cleanM = mech.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
  if (!cleanM) return true;
  if (!desc || typeof desc !== 'string') return false;
  const cleanD = desc.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
  return cleanM === cleanD;
};

/**
 * Resolves a canonical trait object from ID or name
 */
const findCanonicalTrait = (traitIdOrName, speciesContext = null) => {
  if (!traitIdOrName) return null;
  const candidates = typeof traitIdOrName === 'object'
    ? [traitIdOrName.name, traitIdOrName.title, traitIdOrName.id].filter(c => c && !isGeneratedTraitId(c)).map(c => String(c).trim())
    : (!isGeneratedTraitId(traitIdOrName) ? [String(traitIdOrName).trim()] : []);

  const rawStr = candidates[0] || (typeof traitIdOrName === 'object' ? (traitIdOrName.name || traitIdOrName.title || traitIdOrName.id || '') : String(traitIdOrName));
  const clean = String(rawStr).trim().toLowerCase();
  const normCandidates = candidates.map(c => normalizeTraitLookupKey(c)).filter(Boolean);
  const normalized = normCandidates[0] || normalizeTraitLookupKey(clean);

  const rawObjDesc = typeof traitIdOrName === 'object' ? (traitIdOrName.description || traitIdOrName.desc || '') : '';
  const inlineMech = extractInlineMarkdownMechanic(rawObjDesc);
  const candidateObjMech = (typeof traitIdOrName === 'object' ? (traitIdOrName.mechanic || traitIdOrName.mechanics || '') : '') || inlineMech;
  const rawObjMech = isDupMechText(candidateObjMech, rawObjDesc) ? (inlineMech || '') : candidateObjMech;
  const cleanObjDesc = isCorruptedTraitDescription(rawObjDesc) ? '' : cleanTraitDescriptionText(rawObjDesc, rawObjMech);

  // Check pillar-specific traits_detail first (e.g. Occupation or Origin specific traits)
  if (speciesContext && Array.isArray(speciesContext.traits_detail)) {
    const detailFound = speciesContext.traits_detail.find(t => {
      const tId = (t.id || '').toLowerCase();
      const tName = (t.name || t.title || '').toLowerCase();
      const tNormId = normalizeTraitLookupKey(tId);
      const tNormName = normalizeTraitLookupKey(tName);
      return candidates.some(c => {
        const cl = c.toLowerCase();
        return tId === cl || tName === cl;
      }) || normCandidates.some(nc => nc === tNormId || nc === tNormName);
    });
    if (detailFound) {
      const canonicalMatch = ALL_TRAIT_LOOKUP.find(t => {
        const tId = (t.id || '').toLowerCase();
        const tName = (t.name || t.title || '').toLowerCase();
        const tNormId = normalizeTraitLookupKey(tId);
        const tNormName = normalizeTraitLookupKey(tName);
        return candidates.some(c => {
          const cl = c.toLowerCase();
          return tId === cl || tName === cl;
        }) || normCandidates.some(nc => nc === tNormId || nc === tNormName);
      });
      const baseDesc = detailFound.description || detailFound.desc || cleanObjDesc || canonicalMatch?.description || '';
      const detailMech = detailFound.mechanic || detailFound.mechanics || '';
      const resolvedMech = (!isDupMechText(detailMech, baseDesc) ? detailMech : '') ||
                           canonicalMatch?.mechanic ||
                           (!isDupMechText(rawObjMech, baseDesc) ? rawObjMech : '') || '';
      const resolvedDesc = cleanTraitDescriptionText(baseDesc, resolvedMech);
      return {
        ...(canonicalMatch || {}),
        ...detailFound,
        ...(typeof traitIdOrName === 'object' ? traitIdOrName : {}),
        id: detailFound.id || canonicalMatch?.id || (!isGeneratedTraitId(traitIdOrName?.id) && traitIdOrName?.id) || clean,
        name: detailFound.name || canonicalMatch?.name || cleanTraitName(rawStr),
        description: resolvedDesc,
        mechanic: resolvedMech
      };
    }
  }

  const found = ALL_TRAIT_LOOKUP.find(t => {
    const tId = (t.id || '').toLowerCase();
    const tName = (t.name || t.title || '').toLowerCase();
    const tNormId = normalizeTraitLookupKey(tId);
    const tNormName = normalizeTraitLookupKey(tName);
    return candidates.some(c => {
      const cl = c.toLowerCase();
      return tId === cl || tName === cl;
    }) || normCandidates.some(nc => nc === tNormId || nc === tNormName);
  });

  const formatted = formatSpeciesTrait(traitIdOrName, speciesContext);

  if (found) {
    // If KNOWN_SPECIES_TRAIT_DESCRIPTIONS has a curated short name/description for species traits (e.g. Aeld Lineage), prefer its clean name/description when found.description is generic
    const baseDesc = cleanObjDesc || found.description || found.desc || formatted?.description || '';
    const resolvedMech = found.mechanic || found.mechanics || formatted?.mechanic || (!isDupMechText(rawObjMech, baseDesc) ? rawObjMech : '') || '';
    const resolvedDesc = cleanTraitDescriptionText(baseDesc, resolvedMech);
    const resolvedName = found.name || formatted?.name || cleanTraitName(rawStr);
    return typeof traitIdOrName === 'object'
      ? {
          ...found,
          ...traitIdOrName,
          id: found.id || (!isGeneratedTraitId(traitIdOrName.id) ? traitIdOrName.id : `trait-${ normalized.replace(/\s+/g, '-') }`),
          name: resolvedName,
          description: resolvedDesc,
          mechanic: resolvedMech
        }
      : {
          ...found,
          name: resolvedName,
          description: resolvedDesc,
          mechanic: resolvedMech
        };
  }

  if (formatted && formatted.name && formatted.name !== 'Species Adaptation') {
    const baseDesc = cleanObjDesc || formatted.description || formatted.tooltip?.description || `${formatted.name} species trait.`;
    const resolvedMech = formatted.mechanic || formatted.tooltip?.rules || (!isDupMechText(rawObjMech, baseDesc) ? rawObjMech : '') || '';
    const resolvedDesc = cleanTraitDescriptionText(baseDesc, resolvedMech);
    return {
      id: (!isGeneratedTraitId(formatted.id) && formatted.id) || clean,
      name: formatted.name,
      category: 'traits',
      trait_type: formatted.category || 'Species Trait',
      trait_tier: 'Basic',
      cp: 1,
      description: resolvedDesc,
      mechanic: resolvedMech,
      rules: formatted.tooltip?.rules || '',
      modifiers: []
    };
  }

  const formattedName = cleanTraitName(rawStr) || 'Trait';

  return {
    id: (!isGeneratedTraitId(clean) && clean.startsWith('trait-')) ? clean : `trait-${(normalized || 'custom').replace(/\s+/g, '-')}`,
    name: formattedName,
    category: 'traits',
    trait_type: 'Column Trait',
    trait_tier: 'Basic',
    cp: 1,
    description: cleanObjDesc || 'Persona trait from chosen identity column.',
    mechanic: rawObjMech || '',
    modifiers: []
  };
};

export const FeaturesTab = ({ 
  onOpenSelectorModal, 
  onOpenAssetModal, 
  activeSection = 'features', 
  onOpenMetaphysicsModal,
  onBackToHub,
  onNavigate
}) => {
  const { characterData, updateField } = useFolioIdentity();
  const { handleAddItem, handleUpdateItem, handleDeleteItem } = useFolioInventory();
  const { isAdmin } = useAuth() || {};
  const { dbData } = useDBMCatalog() || {};
  const { openDiceRoller } = useDice();
  
  const handleOpenFeatureDataset = useCallback((feat, itemIndex = null) => {
    const enriched = getEnrichedFeatureData(feat);
    if (onOpenAssetModal) {
      onOpenAssetModal('features', `${enriched?.name || 'Feature'} Matrix`, 'edit', itemIndex, enriched);
    } else {
      window.dispatchEvent(new CustomEvent('open-folio-asset', {
        detail: {
          key: 'features',
          title: `${enriched?.name || 'Feature'} Matrix`,
          mode: 'edit',
          itemIndex,
          initialData: enriched
        }
      }));
    }
  }, [onOpenAssetModal]);

  const handleOpenTraitDataset = useCallback((trait, itemIndex = null) => {
    const enriched = getEnrichedTraitData(trait);
    if (onOpenAssetModal) {
      onOpenAssetModal('traits', `${enriched?.name || 'Trait'} Matrix`, 'edit', itemIndex, enriched);
    } else {
      window.dispatchEvent(new CustomEvent('open-folio-asset', {
        detail: {
          key: 'traits',
          title: `${enriched?.name || 'Trait'} Matrix`,
          mode: 'edit',
          itemIndex,
          initialData: enriched
        }
      }));
    }
  }, [onOpenAssetModal]);

  const handleOpenInvocationDataset = useCallback((inv, itemIndex = null) => {
    const enriched = getEnrichedInvocationData(inv);
    if (onOpenAssetModal) {
      onOpenAssetModal('invocations', `${enriched?.name || 'Invocation'} Matrix`, 'edit', itemIndex, enriched);
    } else {
      window.dispatchEvent(new CustomEvent('open-folio-asset', {
        detail: {
          key: 'invocations',
          title: `${enriched?.name || 'Invocation'} Matrix`,
          mode: 'edit',
          itemIndex,
          initialData: enriched
        }
      }));
    }
  }, [onOpenAssetModal]);

  const handleOpenHindranceDataset = useCallback((hind, itemIndex = null) => {
    const enriched = getEnrichedHindranceData(hind);
    const targetKey = hind?.sourceList === 'hindrances' ? 'hindrances' : 'disadvantages';
    if (onOpenAssetModal) {
      onOpenAssetModal(targetKey, `${enriched?.name || 'Hindrance'} Matrix`, 'edit', itemIndex, enriched);
    } else {
      window.dispatchEvent(new CustomEvent('open-folio-asset', {
        detail: {
          key: targetKey,
          title: `${enriched?.name || 'Hindrance'} Matrix`,
          mode: 'edit',
          itemIndex,
          initialData: enriched
        }
      }));
    }
  }, [onOpenAssetModal]);

  // Active main sub-tab
  const [selectedSubTab, setSelectedSubTab] = useState(
    activeSection === 'traits' ? 'traits' :
    activeSection === 'hindrances' ? 'hindrances' :
    activeSection === 'augmentations' ? 'augmentations' :
    activeSection === 'metaphysics' || activeSection === 'awakened' ? 'metaphysics' :
    activeSection === 'features' ? 'features' :
    'overview'
  );

  // Features View Mode: 'my-features' | 'recommended' | 'catalog'
  const [featuresViewMode, setFeaturesViewMode] = useState('catalog');

  // Complete Catalog Mode controls
  const [featuresSearchQuery, setFeaturesSearchQuery] = useState('');
  const [catalogCategoryTab, setCatalogCategoryTab] = useState(null);
  const [catalogSortOption, setCatalogSortOption] = useState('recommended');

  // My Features Mode controls
  const [myFeaturesCategoryTab, setMyFeaturesCategoryTab] = useState(null);
  const [myFeaturesSearchQuery, setMyFeaturesSearchQuery] = useState('');
  const [myFeaturesSortOption, setMyFeaturesSortOption] = useState('az');

  // Recommended Features Mode controls
  const [recommendedCategoryTab, setRecommendedCategoryTab] = useState(null);
  const [recommendedSearchQuery, setRecommendedSearchQuery] = useState('');
  const [recommendedSortOption, setRecommendedSortOption] = useState('recommended');

  // Traits Filter / Column Selector: 'species' | 'origin' | 'occupation' | 'faction' | 'ALL'
  const [traitsColumnTab, setTraitsColumnTab] = useState('species');
  const [traitsSearchQuery, setTraitsSearchQuery] = useState('');

  // Metaphysics inner tab: 'disciplines' | 'invocations'
  const [metaInnerTab, setMetaInnerTab] = useState('disciplines');
  const [metaSearchQuery, setMetaSearchQuery] = useState('');
  const [metaTypeFilter, setMetaTypeFilter] = useState('all');
  const [metaDisciplineFilter, setMetaDisciplineFilter] = useState('all');

  // Overview Manifest search filter & category filter
  const [overviewSearchQuery, setOverviewSearchQuery] = useState('');
  const [overviewManifestFilter, setOverviewManifestFilter] = useState('all');

  // Synchronize internal subtab state when parent activeSection changes
  useEffect(() => {
    if (activeSection) {
      if (activeSection === 'traits') setSelectedSubTab('traits');
      else if (activeSection === 'hindrances') setSelectedSubTab('hindrances');
      else if (activeSection === 'augmentations') setSelectedSubTab('augmentations');
      else if (activeSection === 'metaphysics' || activeSection === 'awakened') setSelectedSubTab('metaphysics');
      else if (activeSection === 'features') setSelectedSubTab('features');
      else setSelectedSubTab('overview');
    }
  }, [activeSection]);

  const handleNavigateToSubsystem = useCallback((subTabKey, navRouteKey) => {
    AudioService.playTerminalBeep(1100, 0.02);
    setSelectedSubTab(subTabKey);
    if (onNavigate && navRouteKey) {
      onNavigate(navRouteKey);
    }
  }, [onNavigate]);

  // Helper to extract items array safely
  const getItemList = (key) => {
    const data = characterData[key];
    if (Array.isArray(data)) return data;
    if (typeof data === 'string' && data.trim()) {
      try {
        const parsed = JSON.parse(data);
        return Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        return [data];
      }
    }
    return [];
  };

  // Helper to check item types
  const isAwakenedItem = (item) => {
    if (!item) return false;
    const name = (typeof item === 'object' ? (item.name || item.title || '') : String(item)).toLowerCase();
    const type = (typeof item === 'object' ? (item.type || item.category || '') : '').toLowerCase();
    const id = (typeof item === 'object' ? (item.id || '') : '').toLowerCase();
    return (
      type.includes('awakened') ||
      type.includes('discipline') ||
      name.startsWith('awakened') ||
      name.includes('awakened:') ||
      id.startsWith('awakened') ||
      ['dimension', 'energy', 'entropy', 'illusion', 'matter', 'mental'].some(d => name === `awakened: ${d}` || name === `awakened ${d}`)
    );
  };

  const isAugmentationItem = (item) => {
    if (!item) return false;
    const name = (typeof item === 'object' ? (item.name || item.title || '') : String(item)).toLowerCase();
    const type = (typeof item === 'object' ? (item.type || item.category || '') : '').toLowerCase();
    return type.includes('aug') || type.includes('cyber') || type.includes('bio-mod') || name.startsWith('aug:');
  };

  const isHindranceItem = (item) => {
    if (!item) return false;
    const type = (typeof item === 'object' ? (item.type || item.category || '') : '').toLowerCase();
    return type.includes('hindrance') || type.includes('disadvantage') || type.includes('flaw');
  };

  const isTraitItem = (item) => {
    if (!item) return false;
    const name = (typeof item === 'object' ? (item.name || item.title || item.id || '') : String(item)).toLowerCase();
    const type = (typeof item === 'object' ? (item.type || item.category || item.trait_type || '') : '').toLowerCase();
    return (
      type.includes('trait') ||
      name.startsWith('trait:') ||
      name.startsWith('trait-') ||
      (typeof item === 'object' && (item.trait_tier !== undefined || item.trait_type !== undefined))
    );
  };

  // ═════════════════════════════════════════════════════════════════════════
  // 1. STANDARD FEATURES DATA (Base Cost: 3 CP, -1 CP Pillar Discount)
  // ═════════════════════════════════════════════════════════════════════════

  const standardFeatures = useMemo(() => {
    const rawFeatures = getItemList('features');
    const result = [];
    rawFeatures.forEach((item, idx) => {
      if (!isAwakenedItem(item) && !isAugmentationItem(item) && !isHindranceItem(item) && !isTraitItem(item)) {
        const enriched = getEnrichedFeatureData(item) || {};
        const itemObj = typeof item === 'object' ? item : { name: item };
        const rawDesc = itemObj.description || itemObj.desc || '';
        const inlineMech = extractInlineMarkdownMechanic(rawDesc);
        const rawItemMech = itemObj.mechanic || itemObj.mechanics || '';
        const validItemMech = (!isDupMechText(rawItemMech, rawDesc) && !isDupMechText(rawItemMech, enriched.description)) ? rawItemMech : '';
        const mech = enriched.mechanic || validItemMech || inlineMech || '';
        const desc = cleanTraitDescriptionText((!isCorruptedTraitDescription(rawDesc) ? rawDesc : '') || enriched.description || '', mech);
        const rawName = itemObj.name || itemObj.title || '';
        const isSlugOrGen = !rawName || /^(?:feature|trait|ability|combat|discipline|general|karma|skill|special)[-_]/i.test(rawName) || isGeneratedTraitId(rawName);
        const cleanTitle = (!isSlugOrGen && (!enriched.name || normalizeTraitLookupKey(rawName) !== normalizeTraitLookupKey(enriched.name)))
          ? rawName
          : (enriched.name || cleanTraitName(rawName) || 'Feature');
        result.push({
          ...enriched,
          ...itemObj,
          id: (!isGeneratedTraitId(itemObj.id) && itemObj.id) || enriched.id || itemObj.id,
          name: cleanTitle,
          description: desc,
          mechanic: mech,
          sourceList: 'features',
          sourceIndex: idx
        });
      }
    });
    return result;
  }, [characterData.features]);

  // Pillar Feature Sets for Recommendations and Discounts
  const pillarFeatureSets = useMemo(() => {
    return extractPillarFeatureSets(characterData, dbData || {});
  }, [
    characterData?.['char-archetype'],
    characterData?.['char-species'],
    characterData?.['char-occu'],
    characterData?.['char-origin'],
    characterData?.['char-faction'],
    characterData?.speciesAllocations,
    characterData?.occuAllocations,
    characterData?.originAllocations,
    characterData?.factionAllocations,
    dbData
  ]);

  const isFeatureAcquired = (featName) => {
    if (!featName) return false;
    const normTarget = normalizeLookupName(featName);
    const targetSyns = FEATURE_SYNONYMS?.[normTarget] || [];
    return standardFeatures.some(item => {
      const n = typeof item === 'object' ? (item.name || item.title || item.id || '') : String(item);
      const normN = normalizeLookupName(n);
      return normN === normTarget || targetSyns.includes(normN);
    });
  };

  const getAcquiredFeature = (featName) => {
    if (!featName) return null;
    const normTarget = normalizeLookupName(featName);
    const targetSyns = FEATURE_SYNONYMS?.[normTarget] || [];
    return standardFeatures.find(item => {
      const n = typeof item === 'object' ? (item.name || item.title || item.id || '') : String(item);
      const normN = normalizeLookupName(n);
      return normN === normTarget || targetSyns.includes(normN);
    });
  };

  const getAcquiredFeatureCount = (featName) => {
    if (!featName) return 0;
    const normTarget = normalizeLookupName(featName);
    const targetSyns = FEATURE_SYNONYMS?.[normTarget] || [];
    return standardFeatures.filter(item => {
      const n = typeof item === 'object' ? (item.name || item.title || item.id || '') : String(item);
      const normN = normalizeLookupName(n);
      return normN === normTarget || targetSyns.includes(normN);
    }).length;
  };

  // Group acquired standard features by category
  const groupedStandardFeatures = useMemo(() => {
    const groups = {};
    standardFeatures.forEach((item) => {
      let typeStr = 'General';
      if (typeof item === 'object' && (item.type || item.category)) {
        typeStr = item.type || item.category;
      }
      const type = typeStr.trim() || 'General';
      if (!groups[type]) groups[type] = [];
      groups[type].push(item);
    });

    Object.keys(groups).forEach((type) => {
      groups[type].sort((a, b) => {
        const nameA = typeof a === 'object' ? (a.name || a.title || '') : String(a);
        const nameB = typeof b === 'object' ? (b.name || b.title || '') : String(b);
        return nameA.localeCompare(nameB, undefined, { sensitivity: 'base' });
      });
    });

    const sortedTypes = Object.keys(groups).sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: 'base' })
    );

    return sortedTypes.map((type) => ({
      type,
      items: groups[type]
    }));
  }, [standardFeatures]);

  // Total CP of Standard Features (Base 3 CP, discounted or 0 if inherent, scaled by rank for ranked features)
  const totalStandardFeaturesCP = useMemo(() => {
    return standardFeatures.reduce((acc, feat) => {
      const isSpeciesInherent = typeof feat === 'object' && (
        feat.isInherent === true ||
        feat.category === 'Species Inherent' ||
        feat.isGranted === true ||
        Number(feat.cp) === 0
      );
      if (isSpeciesInherent) return acc;
      const cost = typeof feat === 'object' && feat.cp !== undefined ? parseInt(feat.cp, 10) : 3;
      const rank = typeof feat === 'object' && feat.rank !== undefined ? Math.max(1, parseInt(feat.rank, 10)) : 1;
      return acc + ((isNaN(cost) ? 3 : cost) * rank);
    }, 0);
  }, [standardFeatures]);

  // Canonical Features Catalog Categories
  const catalogCategories = useMemo(() => {
    const categoriesSet = new Set();
    DEFAULT_FEATURES.forEach(f => {
      if (!isAwakenedItem(f) && !isAugmentationItem(f) && !isHindranceItem(f)) {
        const cat = f.category || f.type || 'General';
        if (cat) categoriesSet.add(cat);
      }
    });
    const sorted = Array.from(categoriesSet).sort((a, b) => a.localeCompare(b));
    return [...sorted, 'ALL'];
  }, []);

  const catalogCategoryData = useMemo(() => {
    const counts = { ALL: 0 };
    const pillarsMap = {};

    DEFAULT_FEATURES.forEach(f => {
      if (!isAwakenedItem(f) && !isAugmentationItem(f) && !isHindranceItem(f)) {
        counts.ALL += 1;
        const cat = f.category || f.type || 'General';
        counts[cat] = (counts[cat] || 0) + 1;
      }
    });

    catalogCategories.forEach(cat => {
      if (cat !== 'ALL') {
        pillarsMap[cat] = getPillarFeatureRecommendations(cat, pillarFeatureSets, characterData);
      } else {
        pillarsMap[cat] = [];
      }
    });

    return { counts, pillarsMap };
  }, [catalogCategories, pillarFeatureSets, characterData]);

  // My Features Distinct Categories & Counts
  const myFeaturesCategories = useMemo(() => {
    const categoriesSet = new Set();
    standardFeatures.forEach(f => {
      const cat = f.category || f.type || 'General';
      if (cat) categoriesSet.add(cat);
    });
    const sorted = Array.from(categoriesSet).sort((a, b) => a.localeCompare(b));
    return [...sorted, 'ALL'];
  }, [standardFeatures]);

  const myFeaturesCategoryCounts = useMemo(() => {
    const counts = { ALL: standardFeatures.length };
    standardFeatures.forEach(f => {
      const cat = f.category || f.type || 'General';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [standardFeatures]);

  // Enriched features catalog entries
  const allEnrichedCatalogFeatures = useMemo(() => {
    return DEFAULT_FEATURES.filter(f => !isAwakenedItem(f) && !isAugmentationItem(f) && !isHindranceItem(f))
      .map(rawFeat => {
        const feat = getEnrichedFeatureData(rawFeat);
        const recs = getPillarFeatureRecommendations(feat, pillarFeatureSets, characterData);
        const discountInfo = getFeatureDiscountedCost(feat, pillarFeatureSets, characterData);
        const acquired = isFeatureAcquired(feat.name || feat.title || feat.id);
        const acquiredCount = getAcquiredFeatureCount(feat.name || feat.title || feat.id);
        return {
          ...feat,
          recommendingPillars: recs,
          discountInfo,
          isAcquired: acquired,
          acquiredCount
        };
      });
  }, [pillarFeatureSets, characterData, standardFeatures]);

  // Curated Pillar Recommended Features (-1 CP Discount)
  const recommendedFeatures = useMemo(() => {
    return allEnrichedCatalogFeatures.filter(f => f.recommendingPillars.length > 0 || f.discountInfo.isDiscounted);
  }, [allEnrichedCatalogFeatures]);

  // Recommended Distinct Categories & Counts
  const recommendedCategories = useMemo(() => {
    const categoriesSet = new Set();
    recommendedFeatures.forEach(f => {
      const cat = f.category || f.type || 'General';
      if (cat) categoriesSet.add(cat);
    });
    const sorted = Array.from(categoriesSet).sort((a, b) => a.localeCompare(b));
    return [...sorted, 'ALL'];
  }, [recommendedFeatures]);

  const recommendedCategoryCounts = useMemo(() => {
    const counts = { ALL: recommendedFeatures.length };
    recommendedFeatures.forEach(f => {
      const cat = f.category || f.type || 'General';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [recommendedFeatures]);

  // Filtered & Sorted My Features (Acquired)
  const filteredMyFeatures = useMemo(() => {
    const q = myFeaturesSearchQuery.trim().toLowerCase();
    const activeCat = myFeaturesCategoryTab || myFeaturesCategories[0] || 'ALL';
    const targetCat = activeCat.toLowerCase();

    let list = standardFeatures.filter(f => {
      const cat = (f.category || f.type || 'General').toLowerCase();
      if (targetCat !== 'all' && cat !== targetCat) return false;

      if (q) {
        const name = (f.name || f.title || f.id || '').toLowerCase();
        const desc = (f.description || f.mechanic || f.summary || '').toLowerCase();
        const prereq = (f.prerequisites || f.prereq || '').toLowerCase();
        const normName = normalizeLookupName(name);
        const qSyns = FEATURE_SYNONYMS?.[q] || [];
        const matchesSyn = qSyns.some(syn => normName.includes(syn) || syn.includes(normName));
        if (!name.includes(q) && !desc.includes(q) && !cat.includes(q) && !prereq.includes(q) && !matchesSyn) {
          return false;
        }
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const nameA = a.name || a.title || '';
      const nameB = b.name || b.title || '';
      const costA = typeof a === 'object' && a.cp !== undefined ? parseInt(a.cp, 10) : 3;
      const costB = typeof b === 'object' && b.cp !== undefined ? parseInt(b.cp, 10) : 3;
      if (myFeaturesSortOption === 'az') return nameA.localeCompare(nameB);
      if (myFeaturesSortOption === 'za') return nameB.localeCompare(nameA);
      if (myFeaturesSortOption === 'cost_desc') return costB - costA;
      if (myFeaturesSortOption === 'cost_asc') return costA - costB;
      if (myFeaturesSortOption === 'category') {
        const catA = a.category || a.type || 'General';
        const catB = b.category || b.type || 'General';
        const cmp = catA.localeCompare(catB);
        if (cmp !== 0) return cmp;
      }
      return nameA.localeCompare(nameB);
    });
  }, [standardFeatures, myFeaturesCategoryTab, myFeaturesCategories, myFeaturesSearchQuery, myFeaturesSortOption]);

  // Filtered & Sorted Recommended Features
  const filteredRecommendedFeatures = useMemo(() => {
    const q = recommendedSearchQuery.trim().toLowerCase();
    const activeCat = recommendedCategoryTab || recommendedCategories[0] || 'ALL';
    const targetCat = activeCat.toLowerCase();

    let list = recommendedFeatures.filter(f => {
      const cat = (f.category || f.type || 'General').toLowerCase();
      if (targetCat !== 'all' && cat !== targetCat) return false;

      if (q) {
        const name = (f.name || f.title || f.id || '').toLowerCase();
        const desc = (f.description || f.mechanic || f.summary || '').toLowerCase();
        const prereq = (f.prerequisites || f.prereq || '').toLowerCase();
        const pillarNames = (f.recommendingPillars || []).map(p => `${p.name} ${p.detail}`).join(' ').toLowerCase();
        const normName = normalizeLookupName(name);
        const qSyns = FEATURE_SYNONYMS?.[q] || [];
        const matchesSyn = qSyns.some(syn => normName.includes(syn) || syn.includes(normName));
        if (!name.includes(q) && !desc.includes(q) && !cat.includes(q) && !prereq.includes(q) && !pillarNames.includes(q) && !matchesSyn) {
          return false;
        }
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const nameA = a.name || a.title || '';
      const nameB = b.name || b.title || '';
      const costA = a.discountInfo?.finalCost ?? 3;
      const costB = b.discountInfo?.finalCost ?? 3;
      if (recommendedSortOption === 'az') return nameA.localeCompare(nameB);
      if (recommendedSortOption === 'za') return nameB.localeCompare(nameA);
      if (recommendedSortOption === 'cost_desc') return costB - costA;
      if (recommendedSortOption === 'cost_asc') return costA - costB;
      if (recommendedSortOption === 'discount') {
        const discA = a.discountInfo?.isDiscounted ? 1 : 0;
        const discB = b.discountInfo?.isDiscounted ? 1 : 0;
        if (discA !== discB) return discB - discA;
      }
      // 'recommended'
      const recsA = (a.recommendingPillars || []).length;
      const recsB = (b.recommendingPillars || []).length;
      if (recsA !== recsB) return recsB - recsA;
      return nameA.localeCompare(nameB);
    });
  }, [recommendedFeatures, recommendedCategoryTab, recommendedCategories, recommendedSearchQuery, recommendedSortOption]);

  // Filtered & Sorted Complete Catalog Features
  const filteredCatalogFeatures = useMemo(() => {
    const q = featuresSearchQuery.trim().toLowerCase();
    const activeCat = catalogCategoryTab || catalogCategories[0] || 'ALL';
    const targetCat = activeCat.toLowerCase();

    let list = allEnrichedCatalogFeatures.filter(f => {
      const cat = (f.category || f.type || 'General').toLowerCase();
      if (targetCat !== 'all' && cat !== targetCat) return false;

      if (q) {
        const name = (f.name || f.title || f.id || '').toLowerCase();
        const desc = (f.description || f.mechanic || f.summary || '').toLowerCase();
        const prereq = (f.prerequisites || f.prereq || '').toLowerCase();
        const normName = normalizeLookupName(name);
        const qSyns = FEATURE_SYNONYMS?.[q] || [];
        const matchesSyn = qSyns.some(syn => normName.includes(syn) || syn.includes(normName));
        if (!name.includes(q) && !desc.includes(q) && !cat.includes(q) && !prereq.includes(q) && !matchesSyn) {
          return false;
        }
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const nameA = a.name || a.title || '';
      const nameB = b.name || b.title || '';
      const costA = a.discountInfo?.finalCost ?? 3;
      const costB = b.discountInfo?.finalCost ?? 3;
      if (catalogSortOption === 'az') return nameA.localeCompare(nameB);
      if (catalogSortOption === 'za') return nameB.localeCompare(nameA);
      if (catalogSortOption === 'cost_desc') return costB - costA;
      if (catalogSortOption === 'cost_asc') return costA - costB;
      if (catalogSortOption === 'prereq') {
        const checkA = checkPrerequisite(a, characterData, 'features');
        const checkB = checkPrerequisite(b, characterData, 'features');
        const scoreA = checkA.isPossessed ? 2 : (checkA.hasPrerequisite ? 0 : 1);
        const scoreB = checkB.isPossessed ? 2 : (checkB.hasPrerequisite ? 0 : 1);
        if (scoreA !== scoreB) return scoreB - scoreA;
      }
      // 'recommended'
      const recsA = (a.recommendingPillars || []).length;
      const recsB = (b.recommendingPillars || []).length;
      if (recsA !== recsB) return recsB - recsA;
      return nameA.localeCompare(nameB);
    });
  }, [allEnrichedCatalogFeatures, catalogCategoryTab, catalogCategories, featuresSearchQuery, catalogSortOption, characterData]);

  // Remove Feature Item
  const handleRemoveFeature = async (item) => {
    if (!item) return;
    const itemName = typeof item === 'object' ? (item.name || item.title || item.id || 'Feature') : String(item);
    if (!(await confirmTypedDeletion(itemName, 'feature'))) return;

    const listKey = item.sourceList || 'features';
    const currentList = getItemList(listKey);
    let updated;
    if (typeof item.sourceIndex === 'number' && item.sourceIndex >= 0 && item.sourceIndex < currentList.length) {
      updated = currentList.filter((_, i) => i !== item.sourceIndex);
    } else {
      const normTarget = normalizeLookupName(itemName);
      let removed = false;
      updated = currentList.filter((entry) => {
        if (removed) return true;
        const entryName = typeof entry === 'object' ? (entry.name || entry.title || entry.id || '') : String(entry);
        if (normalizeLookupName(entryName) === normTarget) {
          removed = true;
          return false;
        }
        return true;
      });
    }
    updateField(listKey, updated);
  };

  // Adjust Rank on Ranked Feature
  const handleUpdateFeatureRank = (item, newRank) => {
    const listKey = item.sourceList || 'features';
    const currentList = getItemList(listKey);
    const maxRank = item.max_rank || 5;
    const clamped = Math.min(maxRank, Math.max(1, parseInt(newRank, 10) || 1));
    const updated = [...currentList];
    if (updated[item.sourceIndex]) {
      const existing = updated[item.sourceIndex];
      updated[item.sourceIndex] = typeof existing === 'object'
        ? { ...existing, rank: clamped }
        : { name: existing, rank: clamped };
      updateField(listKey, updated);
    }
  };

  // Select Active Skill Option on Feature with Modifier Choice Options
  const handleSelectFeatureOption = (item, optionId) => {
    const listKey = item.sourceList || 'features';
    const currentList = getItemList(listKey);
    const updated = [...currentList];
    if (updated[item.sourceIndex]) {
      const existing = updated[item.sourceIndex];
      updated[item.sourceIndex] = typeof existing === 'object'
        ? { ...existing, selected_option_id: optionId }
        : { name: existing, selected_option_id: optionId };
      updateField(listKey, updated);
    }
  };

  // Toggle / Select Active Skill on Feature with Group Choice Pool
  const handleToggleFeatureGroupSkill = (item, skillName, maxSkills = 2) => {
    const listKey = item.sourceList || 'features';
    const currentList = getItemList(listKey);
    const updated = [...currentList];
    if (updated[item.sourceIndex]) {
      const existing = updated[item.sourceIndex];
      const currentSelected = Array.isArray(existing.selected_skills)
        ? [...existing.selected_skills]
        : (existing.selected_skill ? [existing.selected_skill] : []);
      
      let nextSelected;
      if (currentSelected.includes(skillName)) {
        nextSelected = currentSelected.filter(s => s !== skillName);
      } else {
        if (currentSelected.length >= maxSkills) {
          // If already at max, replace the last item
          nextSelected = [...currentSelected.slice(0, maxSkills - 1), skillName];
        } else {
          nextSelected = [...currentSelected, skillName];
        }
      }
      updated[item.sourceIndex] = typeof existing === 'object'
        ? { ...existing, selected_skills: nextSelected }
        : { name: existing, selected_skills: nextSelected };
      updateField(listKey, updated);
    }
  };

  // ═════════════════════════════════════════════════════════════════════════
  // 2. COLUMN-SPECIFIC TRAITS DATA (Cost: 1 CP Flat, Half-Features, No Discounts)
  // ═════════════════════════════════════════════════════════════════════════

  // Resolved Column Definitions (Primary + Secondary choices)
  const columnsData = useMemo(() => {
    const activeDb = dbData || {};
    // A. Species Column
    const specName = characterData['char-species'];
    const specObj = specName ? findCanonicalCatalogItem('species', specName, activeDb) : null;
    const subSpecName = characterData['char-subspecies'] || characterData['char-species-sub'];
    const subSpecObj = subSpecName ? findCanonicalCatalogItem('species', subSpecName, activeDb) : null;

    // B. Origin Column (Primary + Secondary)
    const origName = characterData['char-origin'];
    const origObj = origName ? findCanonicalCatalogItem('origins', origName, activeDb) : null;
    const secOrigName = characterData['char-secondary-origin'] || characterData['char-origin-secondary'];
    const secOrigObj = secOrigName ? findCanonicalCatalogItem('origins', secOrigName, activeDb) : null;

    // C. Occupation Column (Primary + Secondary)
    const occuName = characterData['char-occu'];
    const occuObj = occuName ? findCanonicalCatalogItem('occupations', occuName, activeDb) : null;
    const secOccuName = characterData['char-secondary-occu'] || characterData['char-occu-secondary'];
    const secOccuObj = secOccuName ? findCanonicalCatalogItem('occupations', secOccuName, activeDb) : null;

    // D. Faction Column (Primary + Secondary)
    const facName = characterData['char-faction'];
    const facObj = facName ? findCanonicalCatalogItem('factions', facName, activeDb) : null;
    const secFacName = characterData['char-secondary-faction'] || characterData['char-faction-secondary'];
    const secFacObj = secFacName ? findCanonicalCatalogItem('factions', secFacName, activeDb) : null;

    // E. Archetype Column (Signature Traits — 1 CP)
    const archName = characterData['char-archetype'];
    const archObj = archName ? findCanonicalCatalogItem('archetypes', archName, activeDb) : null;

    return {
      species: { name: specName, obj: specObj, subName: subSpecName, subObj: subSpecObj },
      origin: { name: origName, obj: origObj, secName: secOrigName, secObj: secOrigObj },
      occupation: { name: occuName, obj: occuObj, secName: secOccuName, secObj: secOccuObj },
      faction: { name: facName, obj: facObj, secName: secFacName, secObj: secFacObj },
      archetype: { name: archName, obj: archObj }
    };
  }, [
    characterData['char-species'],
    characterData['char-subspecies'],
    characterData['char-species-sub'],
    characterData['char-origin'],
    characterData['char-secondary-origin'],
    characterData['char-origin-secondary'],
    characterData['char-occu'],
    characterData['char-secondary-occu'],
    characterData['char-occu-secondary'],
    characterData['char-faction'],
    characterData['char-secondary-faction'],
    characterData['char-faction-secondary'],
    characterData['char-archetype'],
    dbData
  ]);

  // Acquired Traits on Character
  const characterTraits = useMemo(() => {
    const rawTraits = getItemList('traits').map((t, idx) => ({
      ...(typeof t === 'object' ? t : { name: t }),
      sourceList: 'traits',
      sourceIndex: idx
    }));

    const fromFeatures = getItemList('features').map((item, idx) => {
      if (isTraitItem(item)) {
        return {
          ...(typeof item === 'object' ? item : { name: item }),
          sourceList: 'features',
          sourceIndex: idx
        };
      }
      return null;
    }).filter(Boolean);

    const fromAllocations = [
      ...(characterData.archetypeAllocations?.traits || []).map((t, i) => ({ ...(typeof t === 'object' ? t : { name: t }), source: 'archetype', allocationIndex: i })),
      ...(characterData.speciesAllocations?.traits || []).map((t, i) => ({ ...(typeof t === 'object' ? t : { name: t }), source: 'species', allocationIndex: i })),
      ...(characterData.occuAllocations?.traits || []).map((t, i) => ({ ...(typeof t === 'object' ? t : { name: t }), source: 'occupation', allocationIndex: i })),
      ...(characterData.originAllocations?.traits || []).map((t, i) => ({ ...(typeof t === 'object' ? t : { name: t }), source: 'origin', allocationIndex: i })),
      ...(characterData.factionAllocations?.traits || []).map((t, i) => ({ ...(typeof t === 'object' ? t : { name: t }), source: 'faction', allocationIndex: i }))
    ];

    const seen = new Set();
    const combined = [];
    [...rawTraits, ...fromFeatures, ...fromAllocations].forEach((item) => {
      const cleanName = normalizeLookupName(item);
      if (cleanName && !seen.has(cleanName)) {
        seen.add(cleanName);
        
        // Resolve source column
        const src = (typeof item === 'object' ? (item.source || item.columnSource || '') : '').toLowerCase();
        const tType = (typeof item === 'object' ? (item.trait_type || item.category || '') : '').toLowerCase();
        let columnCategory = 'Species';
        if (src.includes('archetype') || tType.includes('archetype trait') || tType.includes('signature trait') || (characterData.archetypeAllocations?.traits || []).some(t => normalizeLookupName(t) === cleanName)) {
          columnCategory = 'Archetype';
        } else if (src.includes('origin') || (characterData.originAllocations?.traits || []).some(t => normalizeLookupName(t) === cleanName)) {
          columnCategory = 'Origin';
        } else if (src.includes('occu') || (characterData.occuAllocations?.traits || []).some(t => normalizeLookupName(t) === cleanName)) {
          columnCategory = 'Occupation';
        } else if (src.includes('faction') || (characterData.factionAllocations?.traits || []).some(t => normalizeLookupName(t) === cleanName)) {
          columnCategory = 'Faction';
        }

        const isInherent = typeof item === 'object' && (
          item.isInherent === true ||
          item.category === 'Species Inherent' ||
          (item.source === 'species' && item.isInherent !== false && item.category !== 'Species Recommended Trait' && Number(item.cp ?? 0) === 0)
        );

        const canonicalCost = getCanonicalTraitCost(item);
        const pillarContext = columnCategory === 'Occupation'
          ? (columnsData.occupation?.obj || columnsData.occupation?.secObj)
          : columnCategory === 'Origin'
          ? (columnsData.origin?.obj || columnsData.origin?.secObj)
          : columnCategory === 'Species'
          ? columnsData.species?.obj
          : null;
        const resolvedTrait = findCanonicalTrait(item, pillarContext);
        const canonicalTrait = ALL_CANONICAL_TRAITS.find(ct => (!isGeneratedTraitId(item?.id) && ct.id === item?.id) || normalizeLookupName(ct.name) === cleanName || normalizeLookupName(ct.id) === cleanName);
        const package_traits = (item.package_traits && item.package_traits.length > 0) ? item.package_traits : (resolvedTrait?.package_traits || canonicalTrait?.package_traits || []);

        const rawItemName = typeof item === 'object' ? (item.name || item.title || '') : String(item || '');
        const isSlugOrGenName = !rawItemName || /^(?:trait|feature)[-_]/i.test(rawItemName) || isGeneratedTraitId(rawItemName);
        const bestCanonicalName = resolvedTrait?.name || canonicalTrait?.name || '';
        const finalName = (!isSlugOrGenName && (!bestCanonicalName || normalizeLookupName(rawItemName) !== normalizeLookupName(bestCanonicalName)))
          ? rawItemName
          : (bestCanonicalName || cleanTraitName(rawItemName) || 'Trait');

        const rawItemDesc = typeof item === 'object' ? (item.description || item.desc || '') : '';
        const inlineMech = extractInlineMarkdownMechanic(rawItemDesc);
        const baseTraitDesc = (!isCorruptedTraitDescription(rawItemDesc) ? rawItemDesc : '') || resolvedTrait?.description || canonicalTrait?.description || '';
        const rawItemMech = typeof item === 'object' ? (item.mechanic || item.mechanics || '') : '';
        const validItemMech = (!isDupMechText(rawItemMech, rawItemDesc) && !isDupMechText(rawItemMech, baseTraitDesc) && !isDupMechText(rawItemMech, canonicalTrait?.description))
          ? rawItemMech
          : '';
        const finalMechanic = resolvedTrait?.mechanic || canonicalTrait?.mechanic || validItemMech || inlineMech || '';
        const finalDescription = cleanTraitDescriptionText(baseTraitDesc, finalMechanic);

        combined.push({
          ...(canonicalTrait || {}),
          ...(resolvedTrait || {}),
          ...(typeof item === 'object' ? item : { name: finalName }),
          id: (!isGeneratedTraitId(item?.id) && item?.id) || resolvedTrait?.id || canonicalTrait?.id || item?.id,
          name: finalName,
          description: finalDescription,
          mechanic: finalMechanic,
          columnCategory,
          cleanName,
          package_traits,
          cp: isInherent ? 0 : (typeof item === 'object' && item.cp !== undefined && item.cp !== null ? Number(item.cp) : canonicalCost)
        });
      }
    });

    return combined;
  }, [
    characterData.traits,
    characterData.features,
    characterData.archetypeAllocations,
    characterData.speciesAllocations,
    characterData.occuAllocations,
    characterData.originAllocations,
    characterData.factionAllocations,
    columnsData
  ]);

  const isTraitAcquired = (traitNameOrId) => {
    if (!traitNameOrId) return false;
    const norm = normalizeLookupName(traitNameOrId);
    return characterTraits.some(t => {
      const tNorm = t.cleanName || normalizeLookupName(t.name || t.title);
      const tIdNorm = normalizeLookupName(t.id);
      return tNorm === norm || tIdNorm === norm;
    });
  };

  // Extract Column Available Traits (strictly from chosen columns + secondary choices)
  const columnAvailableTraits = useMemo(() => {
    const result = {
      species: [],
      origin: [],
      occupation: [],
      faction: [],
      archetype: []
    };

    // 1. Species Column Available Traits (Primary + Subspecies)
    const collectSpeciesTraits = (spec, label, isSub = false) => {
      if (!spec) return;
      const seen = new Set(result.species.map(t => normalizeLookupName(t.name || t.id)));

      // Inherent species traits (traits, species_traits, inherent_traits, inherent_features)
      const inherentList = getInherentSpeciesTraits(spec);
      inherentList.forEach(tItem => {
        const canonical = findCanonicalTrait(tItem, spec);
        if (canonical && !seen.has(normalizeLookupName(canonical.name || canonical.id))) {
          seen.add(normalizeLookupName(canonical.name || canonical.id));
          result.species.push({
            ...canonical,
            sourceColumn: 'Species',
            sourceDetail: isSub ? `${label}: ${spec.name}` : spec.name,
            isInherent: true
          });
        }
      });

      // Bonus feature choices / trait choices / recommended traits
      const choicePool = [
        ...(Array.isArray(spec.bonus_trait_choices) ? spec.bonus_trait_choices : []),
        ...(Array.isArray(spec.bonus_feature_choices) ? spec.bonus_feature_choices : []),
        ...(Array.isArray(spec.recommended_traits) ? spec.recommended_traits : [])
      ];
      choicePool.forEach(tItem => {
        const canonical = findCanonicalTrait(tItem, spec);
        if (canonical && !seen.has(normalizeLookupName(canonical.name || canonical.id))) {
          seen.add(normalizeLookupName(canonical.name || canonical.id));
          result.species.push({
            ...canonical,
            sourceColumn: 'Species',
            sourceDetail: isSub ? `${label}: ${spec.name} (Choice)` : `${spec.name} (Choice)`,
            isInherent: false
          });
        }
      });
    };

    if (columnsData.species.obj) collectSpeciesTraits(columnsData.species.obj, 'Primary Species', false);
    if (columnsData.species.subObj) collectSpeciesTraits(columnsData.species.subObj, 'Subspecies', true);

    // 2. Origin Column Available Traits (Primary + Secondary)
    const collectOriginTraits = (orig, label) => {
      if (!orig || !Array.isArray(orig.traits)) return;
      orig.traits.forEach(tId => {
        const canonical = findCanonicalTrait(tId, orig);
        if (canonical) {
          result.origin.push({
            ...canonical,
            sourceColumn: 'Origin',
            sourceDetail: `${label}: ${orig.name}`,
            isInherent: false
          });
        }
      });
    };
    if (columnsData.origin.obj) collectOriginTraits(columnsData.origin.obj, 'Primary Origin');
    if (columnsData.origin.secObj) collectOriginTraits(columnsData.origin.secObj, 'Secondary Origin');

    // 3. Occupation Column Available Traits (Primary + Secondary)
    const collectOccuTraits = (occu, label) => {
      if (!occu || !Array.isArray(occu.traits)) return;
      occu.traits.forEach(tId => {
        const canonical = findCanonicalTrait(tId, occu);
        if (canonical) {
          result.occupation.push({
            ...canonical,
            sourceColumn: 'Occupation',
            sourceDetail: `${label}: ${occu.name}`,
            isInherent: false
          });
        }
      });
    };
    if (columnsData.occupation.obj) collectOccuTraits(columnsData.occupation.obj, 'Primary Occupation');
    if (columnsData.occupation.secObj) collectOccuTraits(columnsData.occupation.secObj, 'Secondary Occupation');

    // 4. Faction Column Available Traits (Primary + Secondary)
    const collectFactionTraits = (fac, label) => {
      if (!fac || !Array.isArray(fac.traits)) return;
      fac.traits.forEach(tId => {
        const canonical = findCanonicalTrait(tId);
        if (canonical) {
          result.faction.push({
            ...canonical,
            sourceColumn: 'Faction',
            sourceDetail: `${label}: ${fac.name}`,
            isInherent: false
          });
        }
      });
    };
    if (columnsData.faction.obj) collectFactionTraits(columnsData.faction.obj, 'Primary Faction');
    if (columnsData.faction.secObj) collectFactionTraits(columnsData.faction.secObj, 'Secondary Faction');

    // 5. Archetype Column Signature Traits (1 CP each)
    if (columnsData.archetype?.obj) {
      const arch = columnsData.archetype.obj;
      const sigList = Array.isArray(arch.signature_traits) && arch.signature_traits.length > 0
        ? arch.signature_traits
        : (Array.isArray(arch.traits) && arch.traits.length > 0
          ? arch.traits
          : (Array.isArray(arch.signature_features) ? arch.signature_features : []));
      sigList.forEach(tId => {
        const canonical = findCanonicalTrait(tId);
        if (canonical) {
          result.archetype.push({
            ...canonical,
            trait_type: 'Archetype Trait',
            cp: 1,
            bp: 1,
            sourceColumn: 'Archetype',
            sourceDetail: `Primary Archetype: ${arch.name}`,
            isInherent: false
          });
        }
      });
    }

    return result;
  }, [columnsData]);

  // Total CP of Character Traits (1, 2, or 4 CP for purchased based on tier, 0 for inherent)
  const totalTraitsCP = useMemo(() => {
    return characterTraits.reduce((acc, t) => {
      if (t.isInherent || t.cp === 0) return acc;
      const cost = typeof t === 'object' && t.cp !== undefined && t.cp !== null ? parseInt(t.cp, 10) : getCanonicalTraitCost(t);
      return acc + (isNaN(cost) ? 1 : cost);
    }, 0);
  }, [characterTraits]);

  // Remove Trait Item
  const handleRemoveTrait = async (trait) => {
    const traitName = typeof trait === 'object' ? (trait.name || trait.title || 'Trait') : String(trait);
    if (!(await confirmTypedDeletion(traitName, 'trait'))) return;

    const norm = normalizeLookupName(traitName);

    if (Array.isArray(characterData.traits)) {
      const updated = characterData.traits.filter(t => normalizeLookupName(typeof t === 'object' ? (t.name || t.title || '') : t) !== norm);
      updateField('traits', updated);
    }
    if (Array.isArray(characterData.features)) {
      const updatedFeats = characterData.features.filter(f => normalizeLookupName(typeof f === 'object' ? (f.name || f.title || '') : f) !== norm);
      updateField('features', updatedFeats);
    }
  };

  // ═════════════════════════════════════════════════════════════════════════
  // 3. METAPHYSICS, AWAKENED & POWERS
  // ═════════════════════════════════════════════════════════════════════════

  const awakenedList = useMemo(() => {
    const fromAwakened = getItemList('awakened').map((w, idx) => ({
      ...(typeof w === 'object' ? { ...w, type: 'Awakened', cp: w.cp || 3 } : { name: typeof w === 'string' && !w.startsWith('Awakened') ? `Awakened: ${w}` : w, type: 'Awakened', cp: 3 }),
      sourceList: 'awakened',
      sourceIndex: idx
    }));

    const fromFeatures = getItemList('features').map((item, idx) => {
      if (isAwakenedItem(item)) {
        return {
          ...(typeof item === 'object' ? { ...item, type: 'Awakened', cp: item.cp || 3 } : { name: item, type: 'Awakened', cp: 3 }),
          sourceList: 'features',
          sourceIndex: idx
        };
      }
      return null;
    }).filter(Boolean);

    const seen = new Set();
    const combined = [];
    [...fromAwakened, ...fromFeatures].forEach(item => {
      const name = (item.name || item.title || '').toLowerCase().replace('awakened:', '').replace('awakened', '').trim();
      if (!seen.has(name)) {
        seen.add(name);
        combined.push(item);
      }
    });

    return combined;
  }, [characterData.awakened, characterData.features]);

  const isDisciplineAwakened = (discName) => {
    const target = discName.toLowerCase();
    return awakenedList.some(item => {
      const n = (item.name || item.title || item.discipline || '').toLowerCase();
      return n.includes(target);
    });
  };

  const handleToggleAwakenedDiscipline = async (disc) => {
    const isCurrentlyAwakened = isDisciplineAwakened(disc.name);
    const targetKey = disc.name.toLowerCase();

    if (isCurrentlyAwakened) {
      if (!(await confirmTypedDeletion(`Awakened: ${disc.name}`, 'awakened discipline feature'))) return;
      
      const rawAwakened = getItemList('awakened');
      const updatedAwakened = rawAwakened.filter(d => {
        const n = typeof d === 'object' ? (d.name || d.discipline || '') : String(d);
        return !n.toLowerCase().includes(targetKey);
      });
      updateField('awakened', updatedAwakened);

      const rawFeatures = getItemList('features');
      const updatedFeatures = rawFeatures.filter(f => {
        const n = typeof f === 'object' ? (f.name || f.title || '') : String(f);
        return !n.toLowerCase().includes(`awakened: ${targetKey}`) && !n.toLowerCase().includes(`awakened ${targetKey}`);
      });
      updateField('features', updatedFeatures);
    } else {
      const newItem = {
        id: `awakened_${disc.id}_${Date.now()}`,
        name: `Awakened: ${disc.name}`,
        discipline: disc.name,
        type: 'Awakened',
        category: 'Awakened Discipline',
        cp: 3,
        description: disc.description
      };

      const rawAwakened = getItemList('awakened');
      updateField('awakened', [...rawAwakened, newItem]);
      handleAddItem('features', newItem);

      const currentAttuneRank = parseInt(characterData['skill-meta-attune-rank'] || 0, 10);
      if (currentAttuneRank === 0) {
        updateField('skill-meta-attune-rank', 1);
        updateField('skill-meta-attune-name', 'Attune');
        updateField('skill-meta-attune-group', 'meta');
      }
    }
  };

  const learnedInvocations = useMemo(() => {
    return getItemList('invocations').map((inv, idx) => ({
      ...(typeof inv === 'object' ? inv : { name: inv }),
      sourceIndex: idx
    }));
  }, [characterData.invocations]);

  const invocationsByDiscipline = useMemo(() => {
    const map = {};
    learnedInvocations.forEach((inv) => {
      const disc = (inv.discipline || '').toLowerCase();
      METAPHYSICAL_DISCIPLINES.forEach((d) => {
        const dNameLower = d.name.toLowerCase();
        if (disc.includes(dNameLower)) {
          if (!map[dNameLower]) map[dNameLower] = [];
          map[dNameLower].push(inv);
        }
      });
    });
    return map;
  }, [learnedInvocations]);

  const totalAwakenedCP = useMemo(() => {
    return awakenedList.reduce((acc, feat) => {
      const cost = typeof feat === 'object' && feat.cp !== undefined ? parseInt(feat.cp, 10) : 3;
      return acc + (isNaN(cost) ? 3 : cost);
    }, 0);
  }, [awakenedList]);

  const totalInvocationsCP = useMemo(() => {
    return learnedInvocations.reduce((sum, inv) => {
      const cp = inv.cp !== undefined ? parseInt(inv.cp, 10) : 1;
      return sum + (isNaN(cp) ? 1 : cp);
    }, 0);
  }, [learnedInvocations]);

  const characterSpecialAbilities = useMemo(() => {
    return getItemList('special_abilities').map((abil, idx) => ({
      ...(typeof abil === 'object' ? abil : { name: abil }),
      sourceIndex: idx,
      powerType: 'special_ability'
    }));
  }, [characterData.special_abilities]);

  const totalSpecialAbilitiesCP = useMemo(() => {
    return characterSpecialAbilities.reduce((sum, abil) => {
      const cp = abil.cp !== undefined ? parseInt(abil.cp, 10) : 5;
      return sum + (isNaN(cp) ? 5 : cp);
    }, 0);
  }, [characterSpecialAbilities]);

  const characterPowers = useMemo(() => {
    const invs = learnedInvocations.map(inv => ({ ...inv, powerType: 'invocation' }));
    const abs = characterSpecialAbilities.map(abil => ({ ...abil, powerType: 'special_ability' }));
    return [...invs, ...abs];
  }, [learnedInvocations, characterSpecialAbilities]);

  const filteredCharacterPowers = useMemo(() => {
    return characterPowers.filter(p => {
      if (metaTypeFilter === 'invocations' && p.powerType !== 'invocation') return false;
      if (metaTypeFilter === 'special_abilities' && p.powerType !== 'special_ability') return false;

      if (metaDisciplineFilter !== 'all') {
        const disc = (p.discipline || '').toLowerCase();
        if (!disc.includes(metaDisciplineFilter.toLowerCase())) return false;
      }

      if (metaSearchQuery.trim()) {
        const q = metaSearchQuery.toLowerCase();
        const matchName = (p.name || '').toLowerCase().includes(q);
        const matchDesc = (p.description || p.body || '').toLowerCase().includes(q);
        const matchDisc = (p.discipline || '').toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchDisc) return false;
      }

      return true;
    });
  }, [characterPowers, metaTypeFilter, metaDisciplineFilter, metaSearchQuery]);

  const handleUpdateInvocationRank = (idx, newRank) => {
    const raw = getItemList('invocations');
    const clamped = Math.min(10, Math.max(1, parseInt(newRank, 10) || 1));
    const updated = [...raw];
    if (updated[idx]) {
      updated[idx] = typeof updated[idx] === 'object' ? { ...updated[idx], rank: clamped } : { name: updated[idx], rank: clamped };
      updateField('invocations', updated);
    }
  };

  const totalMetaphysicsCP = totalAwakenedCP + totalInvocationsCP + totalSpecialAbilitiesCP;

  // ═════════════════════════════════════════════════════════════════════════
  // 4. AUGMENTATIONS & HINDRANCES
  // ═════════════════════════════════════════════════════════════════════════

  const augmentationsList = useMemo(() => {
    const fromAugs = getItemList('augmentations').map((a, idx) => ({
      ...(typeof a === 'object' ? { ...a, type: a.type || 'Augmentation', cp: a.cp || 2 } : { name: a, type: 'Augmentation', cp: 2 }),
      sourceList: 'augmentations',
      sourceIndex: idx
    }));

    const fromFeatures = getItemList('features').map((item, idx) => {
      if (isAugmentationItem(item)) {
        return {
          ...(typeof item === 'object' ? { ...item, type: 'Augmentation', cp: item.cp || 2 } : { name: item, type: 'Augmentation', cp: 2 }),
          sourceList: 'features',
          sourceIndex: idx
        };
      }
      return null;
    }).filter(Boolean);

    const seen = new Set();
    const combined = [];
    [...fromAugs, ...fromFeatures].forEach(item => {
      const name = (item.name || item.title || '').toLowerCase();
      if (!seen.has(name)) {
        seen.add(name);
        combined.push(item);
      }
    });

    return combined;
  }, [characterData.augmentations, characterData.features]);

  const totalAugmentationsCP = useMemo(() => {
    return augmentationsList.reduce((acc, aug) => {
      const cost = typeof aug === 'object' && aug.cp !== undefined ? parseInt(aug.cp, 10) : 2;
      return acc + (isNaN(cost) ? 2 : cost);
    }, 0);
  }, [augmentationsList]);

  const hindrancesList = useMemo(() => {
    const fromHindrances = getItemList('hindrances').map((item, idx) => ({
      ...(typeof item === 'object' ? item : { name: item }),
      sourceList: 'hindrances',
      sourceIndex: idx
    }));

    const fromDisadvantages = getItemList('disadvantages').map((item, idx) => ({
      ...(typeof item === 'object' ? item : { name: item }),
      sourceList: 'disadvantages',
      sourceIndex: idx
    }));

    const seen = new Set();
    const combined = [];
    [...fromHindrances, ...fromDisadvantages].forEach((item) => {
      const key = (item.id || item.name || item.title || '').toLowerCase().trim();
      if (key && !seen.has(key)) {
        seen.add(key);
        combined.push({
          ...item,
          originalIndex: combined.length
        });
      }
    });

    return combined;
  }, [characterData.hindrances, characterData.disadvantages]);

  const groupedHindrances = useMemo(() => {
    const groups = {};
    hindrancesList.forEach((item) => {
      let typeStr = 'Hindrance';
      if (typeof item === 'object' && (item.type || item.category)) {
        typeStr = item.type || item.category;
      }
      const type = typeStr.trim() || 'Hindrance';
      if (!groups[type]) groups[type] = [];
      groups[type].push(item);
    });

    Object.keys(groups).forEach((type) => {
      groups[type].sort((a, b) => {
        const nameA = typeof a === 'object' ? (a.name || a.title || '') : String(a);
        const nameB = typeof b === 'object' ? (b.name || b.title || '') : String(b);
        return nameA.localeCompare(nameB, undefined, { sensitivity: 'base' });
      });
    });

    const sortedTypes = Object.keys(groups).sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: 'base' })
    );

    return sortedTypes.map((type) => ({
      type,
      items: groups[type]
    }));
  }, [hindrancesList]);

  const totalHindrancesRefund = useMemo(() => {
    return hindrancesList.reduce((acc, dis) => {
      const refund = typeof dis === 'object' && dis.cp !== undefined
        ? parseInt(dis.cp, 10)
        : (typeof dis === 'object' && (dis.refundBP || dis.bp) ? parseInt(dis.refundBP || dis.bp, 10) : 3);
      return acc + (isNaN(refund) ? 3 : refund);
    }, 0);
  }, [hindrancesList]);

  const handleRemoveHindrance = async (item) => {
    const itemName = typeof item === 'object' ? (item.name || item.title || 'Hindrance') : String(item);
    if (!(await confirmTypedDeletion(itemName, 'hindrance'))) return;

    const normName = itemName.toLowerCase().trim();
    const hindrancesArr = getItemList('hindrances');
    const disadvantagesArr = getItemList('disadvantages');

    const updatedHindrances = hindrancesArr.filter(h => {
      const n = (typeof h === 'object' ? (h.name || h.title || h.id || '') : String(h)).toLowerCase().trim();
      return n !== normName;
    });
    const updatedDisadvantages = disadvantagesArr.filter(d => {
      const n = (typeof d === 'object' ? (d.name || d.title || d.id || '') : String(d)).toLowerCase().trim();
      return n !== normName;
    });

    if (hindrancesArr.length !== updatedHindrances.length) {
      updateField('hindrances', updatedHindrances);
    }
    if (disadvantagesArr.length !== updatedDisadvantages.length) {
      updateField('disadvantages', updatedDisadvantages);
    }
  };

  const handleRemoveAugmentation = async (aug) => {
    const augName = typeof aug === 'object' ? (aug.name || aug.title || 'Augmentation') : String(aug);
    if (!(await confirmTypedDeletion(augName, 'augmentation'))) return;
    const listKey = aug.sourceList || 'augmentations';
    const raw = getItemList(listKey);
    const updated = raw.filter((item, idx) => {
      if (aug.sourceIndex !== undefined && idx === aug.sourceIndex) return false;
      const itemName = typeof item === 'object' ? (item.name || item.title || '') : String(item);
      return itemName.toLowerCase() !== augName.toLowerCase();
    });
    updateField(listKey, updated);
  };

  const handleRemoveMetaItem = async (power) => {
    const name = typeof power === 'object' ? (power.name || power.title || 'Power') : String(power);
    if (!(await confirmTypedDeletion(name, power.powerType === 'invocation' ? 'invocation' : 'power'))) return;
    if (power.powerType === 'invocation') {
      const raw = getItemList('invocations');
      const updated = raw.filter((_, idx) => idx !== power.sourceIndex);
      updateField('invocations', updated);
    } else if (power.powerType === 'special_ability') {
      const raw = getItemList('special_abilities');
      const updated = raw.filter((_, idx) => idx !== power.sourceIndex);
      updateField('special_abilities', updated);
    } else {
      const listKey = power.sourceList || 'awakened';
      const raw = getItemList(listKey);
      const updated = raw.filter((_, idx) => idx !== power.sourceIndex);
      updateField(listKey, updated);
    }
  };

  // Grand Capabilities Totals
  const totalCapabilitiesCP = totalStandardFeaturesCP + totalTraitsCP + totalMetaphysicsCP + totalAugmentationsCP;
  const netCapabilitiesCP = totalCapabilitiesCP - totalHindrancesRefund;

  const getTypeBadgeStyle = (typeStr) => {
    const lower = (typeStr || '').toLowerCase();
    if (lower.includes('combat')) return 'bg-rose-950/80 text-rose-300 border-rose-800';
    if (lower.includes('ability')) return 'bg-amber-950/80 text-amber-300 border-amber-800';
    if (lower.includes('karma')) return 'bg-purple-950/80 text-purple-300 border-purple-800';
    if (lower.includes('skill')) return 'bg-emerald-950/80 text-emerald-300 border-emerald-800';
    return 'bg-cyan-950/80 text-cyan-300 border-cyan-800';
  };

  const getAcquisitionBadgeConfig = (itemOrFeat) => {
    if (!itemOrFeat) return null;
    const acq = itemOrFeat.acquisition_type || (
      (itemOrFeat.is_multiple || itemOrFeat.multi) && (itemOrFeat.is_ranked || itemOrFeat.staged)
        ? 'Multi/Staged'
        : (itemOrFeat.is_ranked || itemOrFeat.staged)
        ? 'Staged'
        : (itemOrFeat.is_multiple || itemOrFeat.multi)
        ? 'Multiple'
        : 'Basic'
    );

    switch (acq) {
      case 'Multiple':
        return {
          type: 'Multiple',
          label: 'Multiple',
          badgeClass: 'bg-blue-950/80 text-blue-300 border-blue-700/80',
          title: 'Multiple: Can be chosen multiple times for different assets/effects'
        };
      case 'Staged':
        return {
          type: 'Staged',
          label: 'Staged',
          badgeClass: 'bg-amber-950/80 text-amber-300 border-amber-700/80',
          title: 'Staged: Improves effect through ranked progression with additional purchases'
        };
      case 'Multi/Staged':
        return {
          type: 'Multi/Staged',
          label: 'Multi/Staged',
          badgeClass: 'bg-purple-950/80 text-purple-300 border-purple-700/80',
          title: 'Multi/Staged: Can be purchased for multiple assets AND ranked up per purchase'
        };
      case 'Basic':
      default:
        return {
          type: 'Basic',
          label: 'Basic',
          badgeClass: 'bg-slate-900/90 text-slate-400 border-slate-700/70',
          title: 'Basic: Single purchase feature'
        };
    }
  };

  return (
    <div className="tab-panel active p-4 space-y-6 w-full pb-24">
      <UnspentPoolBanner />
      
      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* MASTER TOP TELEMETRY & SUB-NAVIGATION BAR                          */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div className="bg-slate-900/90 border border-cyan-900/50 rounded-xl p-2.5 sm:p-3 shadow-lg backdrop-blur-xl space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
          <div className="flex items-center gap-2">
            {selectedSubTab !== 'overview' && (
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1100, 0.02);
                  setSelectedSubTab('overview');
                  if (onBackToHub) onBackToHub();
                  else if (onNavigate) onNavigate('features');
                }}
                className="px-2 py-1 rounded-md text-xs font-mono font-bold transition-all flex items-center gap-1 cursor-pointer bg-slate-950 hover:bg-cyan-950 border border-cyan-500/40 text-cyan-300 hover:border-cyan-400 shadow-sm shrink-0"
                title="Return to Aspect Hub &amp; Overview"
              >
                <span>◀</span>
                <span>Hub</span>
              </button>
            )}

            <div className="flex items-baseline gap-2">
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-white flex items-center gap-1.5 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  {selectedSubTab === 'overview' ? 'Aspect Hub & Overview' : 'Features & Traits Command'}
                </span>
              </h2>
              <p className="text-[10px] text-slate-400 hidden xl:inline">
                {selectedSubTab === 'overview'
                  ? '(Persona Capabilities, Column Heritage & Subsystems)'
                  : '(3 CP base · Pillar discounted · Traits 1 CP)'}
              </p>
            </div>
          </div>

          {/* Aggregate Telemetry Chips (Compact) */}
          <div className="flex flex-wrap items-center gap-1 text-[10px] sm:text-[11px] font-mono">
            <span className="px-2 py-0.5 bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 rounded font-bold shadow-sm" title="Standard Persona Features">
              Features: {totalStandardFeaturesCP} CP
            </span>
            <span className="px-2 py-0.5 bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 rounded font-bold shadow-sm" title="Column Traits (1 CP each)">
              Traits: {totalTraitsCP} CP
            </span>
            {totalMetaphysicsCP > 0 && (
              <span className="px-2 py-0.5 bg-purple-950/80 border border-purple-700/60 text-purple-300 rounded font-bold shadow-sm">
                Meta: {totalMetaphysicsCP} CP
              </span>
            )}
            {totalAugmentationsCP > 0 && (
              <span className="px-2 py-0.5 bg-amber-950/80 border border-amber-700/60 text-amber-300 rounded font-bold shadow-sm">
                Augs: {totalAugmentationsCP} CP
              </span>
            )}
            {totalHindrancesRefund > 0 && (
              <span className="px-2 py-0.5 bg-rose-950/80 border border-rose-700/60 text-rose-300 rounded font-bold shadow-sm">
                Refund: -{totalHindrancesRefund} CP
              </span>
            )}
            <span className="px-2.5 py-0.5 bg-cyan-900/90 border border-cyan-400 text-white rounded font-black shadow-[0_0_8px_rgba(34,211,238,0.25)]">
              Net: {netCapabilitiesCP} CP
            </span>
          </div>
        </div>

        {/* Asset Navigation Pulldown & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold hidden sm:inline">
              Category:
            </span>
            <div className="relative">
              <select
                value={selectedSubTab}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedSubTab(val);
                  if (onNavigate) {
                    if (val === 'overview') onNavigate('features');
                    else if (val === 'features') onNavigate('features-standard');
                    else if (val === 'traits') onNavigate('features-traits');
                    else if (val === 'metaphysics') onNavigate('features-metaphysics');
                    else if (val === 'augmentations') onNavigate('features-augmentations');
                    else if (val === 'hindrances') onNavigate('features-hindrances');
                  }
                }}
                className="bg-slate-950 border border-cyan-500/50 hover:border-cyan-400 text-cyan-200 font-mono text-xs font-bold py-1.5 pl-3 pr-8 rounded-lg shadow-[0_0_10px_rgba(6,182,212,0.15)] focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer appearance-none"
              >
                <option value="overview">Aspect Hub &amp; Overview</option>
                <option value="features">Standard Features ({standardFeatures.length})</option>
                <option value="traits">Traits (1 CP) ({characterTraits.length})</option>
                <option value="metaphysics">Metaphysics ({awakenedList.length + characterPowers.length})</option>
                <option value="augmentations">Augmentations ({augmentationsList.length})</option>
                <option value="hindrances">Hindrances ({hindrancesList.length})</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-cyan-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {onOpenAssetModal && (
            <button
              type="button"
              onClick={() => onOpenAssetModal('features', 'Custom Feature', 'create')}
              className="px-2 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1 cursor-pointer"
              title="Create custom feature or trait"
            >
              <Plus className="w-3 h-3" />
              <span>Custom Asset</span>
            </button>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* VIEW 0: CONSOLIDATED ASPECT HUB & OVERVIEW DASHBOARD               */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {selectedSubTab === 'overview' && <FeaturesOverviewPanel
      augmentationsList={augmentationsList}
      awakenedList={awakenedList}
      characterData={characterData}
      characterPowers={characterPowers}
      characterTraits={characterTraits}
      getAcquisitionBadgeConfig={getAcquisitionBadgeConfig}
      getTypeBadgeStyle={getTypeBadgeStyle}
      handleNavigateToSubsystem={handleNavigateToSubsystem}
      handleOpenFeatureDataset={handleOpenFeatureDataset}
      handleOpenTraitDataset={handleOpenTraitDataset}
      handleRemoveAugmentation={handleRemoveAugmentation}
      handleRemoveFeature={handleRemoveFeature}
      handleRemoveHindrance={handleRemoveHindrance}
      handleRemoveMetaItem={handleRemoveMetaItem}
      handleRemoveTrait={handleRemoveTrait}
      hindrancesList={hindrancesList}
      isAdmin={isAdmin}
      isDupMechText={isDupMechText}
      overviewManifestFilter={overviewManifestFilter}
      overviewSearchQuery={overviewSearchQuery}
      pillarFeatureSets={pillarFeatureSets}
      setOverviewManifestFilter={setOverviewManifestFilter}
      setOverviewSearchQuery={setOverviewSearchQuery}
      standardFeatures={standardFeatures}
      totalAugmentationsCP={totalAugmentationsCP}
      totalHindrancesRefund={totalHindrancesRefund}
      totalMetaphysicsCP={totalMetaphysicsCP}
      totalStandardFeaturesCP={totalStandardFeaturesCP}
      totalTraitsCP={totalTraitsCP}
    />}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* VIEW 1: STANDARD FEATURES (3 CP BASE · PILLAR DISCOUNTS AVAILABLE) */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {selectedSubTab === 'features' && (
        <FeaturesStandardPanel
      catalogCategories={catalogCategories}
      catalogCategoryData={catalogCategoryData}
      catalogCategoryTab={catalogCategoryTab}
      catalogSortOption={catalogSortOption}
      characterData={characterData}
      featuresSearchQuery={featuresSearchQuery}
      featuresViewMode={featuresViewMode}
      filteredCatalogFeatures={filteredCatalogFeatures}
      filteredMyFeatures={filteredMyFeatures}
      filteredRecommendedFeatures={filteredRecommendedFeatures}
      getAcquiredFeature={getAcquiredFeature}
      getAcquisitionBadgeConfig={getAcquisitionBadgeConfig}
      getTypeBadgeStyle={getTypeBadgeStyle}
      handleAddItem={handleAddItem}
      handleOpenFeatureDataset={handleOpenFeatureDataset}
      handleRemoveFeature={handleRemoveFeature}
      handleUpdateFeatureRank={handleUpdateFeatureRank}
      isAdmin={isAdmin}
      myFeaturesCategories={myFeaturesCategories}
      myFeaturesCategoryCounts={myFeaturesCategoryCounts}
      myFeaturesCategoryTab={myFeaturesCategoryTab}
      myFeaturesSearchQuery={myFeaturesSearchQuery}
      myFeaturesSortOption={myFeaturesSortOption}
      onOpenAssetModal={onOpenAssetModal}
      pillarFeatureSets={pillarFeatureSets}
      recommendedCategories={recommendedCategories}
      recommendedCategoryCounts={recommendedCategoryCounts}
      recommendedCategoryTab={recommendedCategoryTab}
      recommendedFeatures={recommendedFeatures}
      recommendedSearchQuery={recommendedSearchQuery}
      recommendedSortOption={recommendedSortOption}
      setCatalogCategoryTab={setCatalogCategoryTab}
      setCatalogSortOption={setCatalogSortOption}
      setFeaturesSearchQuery={setFeaturesSearchQuery}
      setFeaturesViewMode={setFeaturesViewMode}
      setMyFeaturesCategoryTab={setMyFeaturesCategoryTab}
      setMyFeaturesSearchQuery={setMyFeaturesSearchQuery}
      setMyFeaturesSortOption={setMyFeaturesSortOption}
      setRecommendedCategoryTab={setRecommendedCategoryTab}
      setRecommendedSearchQuery={setRecommendedSearchQuery}
      setRecommendedSortOption={setRecommendedSortOption}
      standardFeatures={standardFeatures}
      updateField={updateField}
    />
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* VIEW 2: COLUMN-SPECIFIC TRAITS (1 CP FLAT · CHOSEN FROM COLUMNS)   */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {selectedSubTab === 'traits' && (
        <FeaturesTraitsPanel
      characterData={characterData}
      characterTraits={characterTraits}
      columnAvailableTraits={columnAvailableTraits}
      columnsData={columnsData}
      handleAddItem={handleAddItem}
      handleOpenTraitDataset={handleOpenTraitDataset}
      handleRemoveTrait={handleRemoveTrait}
      isAdmin={isAdmin}
      isDupMechText={isDupMechText}
      isTraitAcquired={isTraitAcquired}
      onNavigate={onNavigate}
      setTraitsColumnTab={setTraitsColumnTab}
      totalTraitsCP={totalTraitsCP}
      traitsColumnTab={traitsColumnTab}
      updateField={updateField}
    />
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* VIEW 3: METAPHYSICS & AWAKENED DISCIPLINES                         */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {selectedSubTab === 'metaphysics' && (
        <FeaturesMetaphysicsPanel
          disciplines={METAPHYSICAL_DISCIPLINES}
          metaInnerTab={metaInnerTab}
          setMetaInnerTab={setMetaInnerTab}
          awakenedList={awakenedList}
          characterPowers={characterPowers}
          isDisciplineAwakened={isDisciplineAwakened}
          invocationsByDiscipline={invocationsByDiscipline}
          handleToggleAwakenedDiscipline={handleToggleAwakenedDiscipline}
          metaTypeFilter={metaTypeFilter}
          setMetaTypeFilter={setMetaTypeFilter}
          learnedInvocations={learnedInvocations}
          characterSpecialAbilities={characterSpecialAbilities}
          metaSearchQuery={metaSearchQuery}
          setMetaSearchQuery={setMetaSearchQuery}
          onOpenSelectorModal={onOpenSelectorModal}
          onOpenMetaphysicsModal={onOpenMetaphysicsModal}
          filteredCharacterPowers={filteredCharacterPowers}
          isAdmin={isAdmin}
          handleOpenInvocationDataset={handleOpenInvocationDataset}
          handleOpenFeatureDataset={handleOpenFeatureDataset}
          handleUpdateInvocationRank={handleUpdateInvocationRank}
          handleDeleteItem={handleDeleteItem}
        />
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* VIEW 4: AUGMENTATIONS MANAGER                                      */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {selectedSubTab === 'augmentations' && (
        <AugmentationsManager
          onOpenSelectorModal={onOpenSelectorModal}
          onOpenAssetModal={onOpenAssetModal}
        />
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* VIEW 5: HINDRANCES & DISADVANTAGES                                 */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {selectedSubTab === 'hindrances' && (
        <FeaturesHindrancesPanel
          hindrancesList={hindrancesList}
          totalHindrancesRefund={totalHindrancesRefund}
          isAdmin={isAdmin}
          onOpenAssetModal={onOpenAssetModal}
          onOpenSelectorModal={onOpenSelectorModal}
          handleOpenHindranceDataset={handleOpenHindranceDataset}
          handleRemoveHindrance={handleRemoveHindrance}
        />
      )}

    </div>
  );
};

export default React.memo(FeaturesTab);
