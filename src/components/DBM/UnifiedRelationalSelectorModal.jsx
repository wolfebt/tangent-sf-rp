import React, { useState, useEffect, useRef, Suspense } from 'react';
import { db, auth } from '../../firebase';
import { collection, getDocs, setDoc, doc } from 'firebase/firestore';
import { categoryConfig } from './categoryConfig';
import { VirtualizedList } from './VirtualizedList';
import { useDBMCatalog, useDBMSync } from '../../context/DBMContext';
import { mergeSeedsWithDocs, deduplicateOmnicortexItems } from '../../utils/omnicortexPersistence';
import {
  ALL_CANONICAL_SKILLS,
  CANONICAL_SKILL_GROUP_ITEMS,
  SKILL_SUBCATEGORY_FILTERS,
  SKILL_ATTRIBUTE_FILTERS,
  buildNormalizedSkillsCatalog
} from '../../data/skillsData';
import {
  DEFAULT_FEATURES,
  FEATURE_CATEGORIES,
  buildNormalizedFeaturesCatalog
} from '../../data/featuresData';
import { ALL_SPECIES_TRAITS, ALL_PILLAR_TRAITS } from '../../data/speciesTraitsData';
import { getSizeTierIndex } from '../../data/speciesSizeData';
import { getMovementClassification, getMovementClassificationOrderIndex } from '../../data/speciesMovementData';

// Dynamically import DBMItemModal to enable full manage modal build flow without circular bundling
const DBMItemModal = React.lazy(() => import('./DBMItemModal').then(m => ({ default: m.DBMItemModal })));

const EMPTY_CONFIG = {};
const DEFAULT_SCHEMA_FIELDS = {
  name: { type: 'text', required: true },
  description: { type: 'textarea' }
};

const getCollectionConfig = (colKey) => {
  if (!colKey) return null;
  if (categoryConfig[colKey]) return categoryConfig[colKey];
  for (const parentKey of Object.keys(categoryConfig)) {
    const parent = categoryConfig[parentKey];
    if (parent?.subcategories?.[colKey]) {
      return parent.subcategories[colKey];
    }
  }
  return null;
};

export const FEATURE_CATEGORY_ITEMS = [
  { id: 'cat_any_feature', name: 'Any Feature', type: 'Category Group', description: 'Operator may choose any feature from the full feature database.' },
  { id: 'cat_general_features', name: 'General Features', type: 'Category Group', description: 'Operator may choose any feature classified under General features.' },
  { id: 'cat_combat_features', name: 'Combat Features', type: 'Category Group', description: 'Operator may choose any feature classified under Combat features.' },
  { id: 'cat_ability_features', name: 'Ability Features', type: 'Category Group', description: 'Operator may choose any feature classified under Ability features.' },
  { id: 'cat_discipline_features', name: 'Discipline Features', type: 'Category Group', description: 'Operator may choose any feature classified under Discipline features.' },
  { id: 'cat_meta_features', name: 'Meta Features', type: 'Category Group', description: 'Operator may choose any feature classified under Meta / Discipline features.' },
  { id: 'cat_karma_features', name: 'Karma Features', type: 'Category Group', description: 'Operator may choose any feature classified under Karma features.' },
  { id: 'cat_skill_features', name: 'Skill Features', type: 'Category Group', description: 'Operator may choose any feature classified under Skill features.' },
  { id: 'cat_special_features', name: 'Special Features', type: 'Category Group', description: 'Operator may choose any feature classified under Special features.' },
  { id: 'cat_exotic_features', name: 'Exotic Features', type: 'Category Group', description: 'Operator may choose any feature classified under Exotic features.' },
  { id: 'cat_special_abilities', name: 'Special Abilities', type: 'Category Group', description: 'Operator may choose any feature classified under Special Abilities.' }
];

export const SKILL_GROUP_ITEMS = CANONICAL_SKILL_GROUP_ITEMS;

export const CANONICAL_TECH_LEVEL_ITEMS = [
  { id: 'tl_0', name: 'TL 0', title: 'Stone Age / Primitive', type: 'Tech Level', level: 0, description: 'Primitive tools, fire, stone, muscle and wind power. Pre-industrial societies.' },
  { id: 'tl_1', name: 'TL 1', title: 'Metal Age / Industrial', type: 'Tech Level', level: 1, description: 'Steam engines, early firearms, coal, mechanical clockwork, and combustion.' },
  { id: 'tl_2', name: 'TL 2', title: 'Data Age / Digital', type: 'Tech Level', level: 2, description: 'Computers, fission, semiconductors, planetary networks, early robotics.' },
  { id: 'tl_3', name: 'TL 3', title: 'Space Age / Stellar', type: 'Tech Level', level: 3, description: 'Fusion power, antigravity, laser weaponry, interplanetary travel, sub-light drives.' },
  { id: 'tl_4', name: 'TL 4', title: 'Stellar Age / Galactic', type: 'Tech Level', level: 4, description: 'FTL jump drives, plasma armaments, neural cybernetics, nanotech, antimatter.' },
  { id: 'tl_5', name: 'TL 5', title: 'Cosmological / Singularity', type: 'Tech Level', level: 5, description: 'Precursor artifacts, dark energy siphons, dimensional shifting, reality-bending.' }
];

export const CANONICAL_META_LEVEL_ITEMS = [
  { id: 'ml_0', name: 'ML 0', title: 'Dormant / Mundane', type: 'Meta Level', level: 0, description: 'Standard physical baseline with no psionic sensitivity or meta-energy manipulation.' },
  { id: 'ml_1', name: 'ML 1', title: 'Latent / Awakening', type: 'Meta Level', level: 1, description: 'Subconscious psychic resonance, intuitive premonitions, minor cantrips, empathic sparks.' },
  { id: 'ml_2', name: 'ML 2', title: 'Manifested / Awakened', type: 'Meta Level', level: 2, description: 'Conscious psionic discipline mastery, kinetic manipulation, telepathic projections.' },
  { id: 'ml_3', name: 'ML 3', title: 'Adept / Resonant', type: 'Meta Level', level: 3, description: 'High-order psychic techniques, barrier manifestation, temporal and spatial warping.' },
  { id: 'ml_4', name: 'ML 4', title: 'Master / Conduit', type: 'Meta Level', level: 4, description: 'Profound reality distortion, localized dimensional breaches, planetary sensory range.' },
  { id: 'ml_5', name: 'ML 5', title: 'Transcendent / Ascendant', type: 'Meta Level', level: 5, description: 'Cosmic consciousness, near-instantaneous manifestation, singularity metaphysical mastery.' }
];

const getAspectSubtypeOptions = (aspect, itemsMap = {}) => {
  if (aspect === 'attribute') {
    return [
      'Any Attribute',
      'Any Primary Attribute',
      'Any Sub-Attribute',
      'Strength',
      'Might',
      'Agility',
      'Reflex',
      'Stamina',
      'Fortitude',
      'Intellect',
      'Logic',
      'Wisdom',
      'Will',
      'Charisma',
      'Etiquette'
    ];
  } else if (aspect === 'skill') {
    const baseSkillNames = ALL_CANONICAL_SKILLS.map(s => s.name);
    const dbSkillNames = (itemsMap['skills'] || []).map(s => s.name || s.id);
    const allUniqueSkillNames = Array.from(new Set([...baseSkillNames, ...dbSkillNames]));
    return [
      'Any Skill',
      'Any Mental Skill',
      'Any Physical Skill',
      'Any Social Skill',
      'Any Combat Skill',
      'Any Meta Skill',
      ...allUniqueSkillNames
    ];
  } else if (aspect === 'combat') {
    return [
      'Any Combat Stat',
      'Attack',
      'Defense',
      'Initiative',
      'Movement',
      'Range',
      'Armor Piercing',
      'Critical Score',
      'Damage'
    ];
  } else if (aspect === 'feature') {
    const features = (itemsMap['features'] || []).map(f => f.name || f.id);
    return [
      'Any Feature',
      'Any Ability',
      'Any Combat Feature',
      'Any Meta Feature',
      'Any General Feature',
      'Any Karma Feature',
      'Any Skill Feature',
      'Any Exotic Feature',
      ...features
    ];
  } else if (aspect === 'other') {
    return [
      'Any',
      'Health',
      'Vitality',
      'Karma',
      'Plot Points',
      'Essence',
      'Tech Level',
      'Meta Level'
    ];
  }
  return ['Any'];
};

export const UnifiedRelationalSelectorModal = ({
  isOpen,
  onClose,
  sourceCollection: rawSourceCollection,
  fieldKey,
  fieldDef,
  isMulti = true,
  selectedValues: rawSelectedValues,
  currentValue,
  onSelect,
  onChange,
  fieldLabel: rawFieldLabel,
  onItemCreated,
  dbData = {},
  saveEntry,
  devMode = false
}) => {
  let sourceCollection = rawSourceCollection || fieldDef?.source || fieldDef?.collection || fieldKey;
  if (sourceCollection === 'size') sourceCollection = 'species_size';
  if (sourceCollection === 'movement') sourceCollection = 'species_movement';
  if (sourceCollection === 'species_traits') sourceCollection = 'trait';
  if (sourceCollection === 'species_disadvantages') sourceCollection = 'disadvantages';

  const selectedValues = rawSelectedValues !== undefined ? rawSelectedValues : (currentValue !== undefined ? currentValue : []);
  const fieldLabel = rawFieldLabel !== undefined && rawFieldLabel !== 'Items'
    ? rawFieldLabel
    : (fieldDef?.label || (typeof fieldKey === 'string' ? fieldKey.toUpperCase() : 'Items'));

  const dbCatalog = useDBMCatalog() || {};
  const dbSync = useDBMSync() || {};
  const activeDbData = (dbData && Object.keys(dbData).length > 0) ? dbData : (dbCatalog.dbData || dbCatalog.activeDbData || {});
  const activeSaveEntry = saveEntry || dbSync.saveEntry || dbSync.activeSaveEntry;

  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [subcategoryFilter, setSubcategoryFilter] = useState('all');
  const [attrFilter, setAttrFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [currentSelected, setCurrentSelected] = useState([]);
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('tangent_catalog_view_mode') || 'cards';
    } catch {
      return 'cards';
    }
  });

  // Dedicated Manage Modal State for building/editing a record
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [manageSelectedItem, setManageSelectedItem] = useState(null);
  const [manageFormData, setManageFormData] = useState({});

  const selectorFetchedRef = useRef({});

  const colConfig = getCollectionConfig(sourceCollection) || EMPTY_CONFIG;

  // Reset modal state on open or sourceCollection change
  useEffect(() => {
    if (!isOpen) {
      selectorFetchedRef.current = {};
      return;
    }
    setCurrentSelected(Array.isArray(selectedValues) ? selectedValues : (selectedValues ? [selectedValues] : []));
    setSearchTerm('');
    setSubcategoryFilter('all');
    setAttrFilter('all');
    if (sourceCollection === 'traits') {
      const lbl = String(fieldLabel || '').toLowerCase();
      if (lbl.includes('origin')) setCategoryFilter('Origin Trait');
      else if (lbl.includes('occupation') || lbl.includes('career') || lbl.includes('profession')) setCategoryFilter('Occupational Trait');
      else if (lbl.includes('archetype') || lbl.includes('signature')) setCategoryFilter('Archetype Trait');
      else if (lbl.includes('faction')) setCategoryFilter('Faction Trait');
      else setCategoryFilter('all');
    } else {
      setCategoryFilter('all');
    }
    setIsManageModalOpen(false);
    setManageSelectedItem(null);
    setManageFormData({});
    setItems([]);
  }, [isOpen, sourceCollection]);

  const cortexCollectionItems = activeDbData[sourceCollection] || (
    sourceCollection === 'species_disadvantages' ? (activeDbData['disadvantages'] || []) : []
  );
  const hasCortexItems = Array.isArray(cortexCollectionItems) && cortexCollectionItems.length > 0;

  // Only fetch from Firestore if Cortex dbData does not already hold this collection
  useEffect(() => {
    if (!isOpen || !sourceCollection) return;
    if (hasCortexItems) {
      setLoading(false);
      return;
    }
    if (selectorFetchedRef.current[sourceCollection]) return;
    selectorFetchedRef.current[sourceCollection] = true;

    let isMounted = true;
    setLoading(true);

    const fetchCollection = async () => {
      try {
        const colRef = collection(db, sourceCollection);
        const fetchPromise = getDocs(colRef);
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Firestore timeout')), 1200)
        );
        
        const snapshot = await Promise.race([fetchPromise, timeoutPromise]);
        const fetched = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
        const curated = mergeSeedsWithDocs(fetched, sourceCollection);
        if (isMounted && curated.length > 0) {
          setItems(curated);
        }
      } catch (err) {
        // Silently fallback to local state without disrupting UI
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCollection();

    return () => {
      isMounted = false;
    };
  }, [isOpen, sourceCollection, hasCortexItems]);

  const handleExplicitCloudSearch = async () => {
    setLoading(true);
    try {
      const colRef = collection(db, sourceCollection);
      const snapshot = await getDocs(colRef);
      const fetched = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
      const curated = mergeSeedsWithDocs(fetched, sourceCollection);
      setItems(curated);
    } catch (err) {
      console.warn("Explicit cloud search query warning:", err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // Prefer authoritative Cortex collection items; fallback to canonical traits only if Cortex is unpopulated
  const localFallback = hasCortexItems
    ? cortexCollectionItems
    : (
      sourceCollection === 'trait' ? ALL_SPECIES_TRAITS :
      sourceCollection === 'traits' ? ALL_PILLAR_TRAITS : []
    );
  const rawItems = deduplicateOmnicortexItems(items.length > 0 ? items : localFallback).filter(i => {
    if (sourceCollection === 'trait') {
      return (i.trait_type === 'Species Trait' || !i.trait_type) && Number(i.cp ?? i.costs?.cp ?? 1) > 0;
    }
    if (sourceCollection === 'traits') {
      return i.trait_type !== 'Species Trait';
    }
    return true;
  });

  // Build normalized, deduplicated catalog for skills & features; use canonical Cortex deduplication for all other collections
  let allAvailableItems = [];
  if (sourceCollection === 'skills') {
    allAvailableItems = buildNormalizedSkillsCatalog(rawItems, { includeSkillGroups: true });
  } else if (sourceCollection === 'features') {
    allAvailableItems = buildNormalizedFeaturesCatalog([...FEATURE_CATEGORY_ITEMS, ...rawItems], {
      includeFeatureGroups: true
    });
  } else {
    let categoryOptions = [];
    if (sourceCollection === 'technology' || sourceCollection === 'tech_level' || sourceCollection === 'tl') {
      categoryOptions = CANONICAL_TECH_LEVEL_ITEMS;
    } else if (sourceCollection === 'meta_level' || sourceCollection === 'ml') {
      categoryOptions = CANONICAL_META_LEVEL_ITEMS;
    }
    allAvailableItems = deduplicateOmnicortexItems([...categoryOptions, ...rawItems]);
  }

  if (sourceCollection === 'species_size') {
    allAvailableItems.sort((a, b) => getSizeTierIndex(a) - getSizeTierIndex(b));
  } else if (sourceCollection === 'species_movement') {
    allAvailableItems.sort((a, b) => {
      const tierDiff = getMovementClassificationOrderIndex(a) - getMovementClassificationOrderIndex(b);
      if (tierDiff !== 0) return tierDiff;
      return (a.name || a.id || '').localeCompare(b.name || b.id || '');
    });
  }

  const filteredItems = allAvailableItems.filter(item => {
    if (sourceCollection === 'skills') {
      if (categoryFilter === 'groups') {
        if (item.group !== 'groups' && item.type !== 'Skill Group' && !item.isSkillGroup) return false;
      } else if (categoryFilter !== 'all') {
        if (item.group !== categoryFilter) return false;
      }
      if (subcategoryFilter !== 'all') {
        if (String(item.subcategory || '').toLowerCase() !== subcategoryFilter.toLowerCase()) return false;
      }
      if (attrFilter !== 'all') {
        if (!Array.isArray(item.attrCodes) || !item.attrCodes.includes(attrFilter)) return false;
      }
    } else if (categoryFilter !== 'all') {
      if (sourceCollection === 'species_movement') {
        if (getMovementClassification(item) !== categoryFilter) return false;
      } else if (sourceCollection === 'traits' && ['Origin Trait', 'Occupational Trait', 'Signature Trait', 'Archetype Trait', 'Faction Trait'].includes(categoryFilter)) {
        const itemType = item.trait_type || item.type;
        if (categoryFilter === 'Signature Trait' || categoryFilter === 'Archetype Trait') {
          if (itemType !== 'Signature Trait' && itemType !== 'Archetype Trait') return false;
        } else if (itemType !== categoryFilter) {
          return false;
        }
      } else if (sourceCollection === 'trait' && ['Basic (1 CP)', 'Advanced (2 CP)', 'Elite (4 CP)', 'Basic', 'Advanced', 'Elite'].includes(categoryFilter)) {
        const tierKey = String(item.trait_tier || '').trim().toLowerCase();
        if (!tierKey || !categoryFilter.toLowerCase().startsWith(tierKey)) return false;
      } else if (categoryFilter === 'groups') {
        if (item.type !== 'Category Group' && item.type !== 'Skill Group' && item.group !== 'groups') return false;
      } else if (sourceCollection === 'features') {
        if (item.type === 'Category Group' || item.group === 'groups') return false;
        const featCat = String(item.category || item.group || item.type || '').trim().toLowerCase();
        if (featCat !== categoryFilter.toLowerCase()) return false;
      } else if (item.group !== categoryFilter) {
        return false;
      }
    }
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      (item.name && item.name.toLowerCase().includes(term)) ||
      (item.description && item.description.toLowerCase().includes(term)) ||
      (item.type && item.type.toLowerCase().includes(term)) ||
      (item.subcategory && String(item.subcategory).toLowerCase().includes(term)) ||
      (item.governing_attribute && String(item.governing_attribute).toLowerCase().includes(term)) ||
      (item.primaryAttrBadge && String(item.primaryAttrBadge).toLowerCase().includes(term)) ||
      (item.categoryLabel && item.categoryLabel.toLowerCase().includes(term)) ||
      (item.keywords && String(item.keywords).toLowerCase().includes(term)) ||
      (item.negative_keywords && String(item.negative_keywords).toLowerCase().includes(term)) ||
      (Array.isArray(item.tags) && item.tags.some(t => String(t).toLowerCase().includes(term)))
    );
  });

  const toggleItem = (val) => {
    if (isMulti) {
      if (currentSelected.includes(val)) {
        setCurrentSelected(currentSelected.filter(v => v !== val));
      } else {
        setCurrentSelected([...currentSelected, val]);
      }
    } else {
      setCurrentSelected([val]);
    }
  };

  const handleConfirm = () => {
    if (onSelect) {
      if (isMulti) {
        onSelect(currentSelected);
      } else {
        onSelect(currentSelected[0] || '');
      }
    }
    if (onChange) {
      const selectedObjects = currentSelected.map(sel => {
        const found = allAvailableItems.find(i => (i.name || i.id) === sel || i.id === sel);
        return found || { name: sel, id: sel };
      });
      onChange(isMulti ? selectedObjects : (selectedObjects.length > 0 ? selectedObjects : []));
    }
    onClose();
  };

  const handleOpenBuildManage = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setManageSelectedItem(null);
    setManageFormData({
      name: searchTerm.trim() || '',
      category: categoryFilter !== 'all' && categoryFilter !== 'groups' ? categoryFilter : ''
    });
    setIsManageModalOpen(true);
  };

  const handleOpenEditManage = (item, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setManageSelectedItem(item);
    setManageFormData({ ...item });
    setIsManageModalOpen(true);
  };

  const handleManageSave = async (arg1, arg2 = null) => {
    const savedItem = (arg1 && typeof arg1 === 'object') ? arg1 : (arg2 && typeof arg2 === 'object' ? arg2 : null);
    if (!savedItem) {
      setIsManageModalOpen(false);
      return;
    }
    const itemToSave = {
      ...savedItem,
      id: savedItem.id || manageSelectedItem?.id || `custom_${Date.now()}`,
      userModified: true
    };

    // 1. Update local items list if cloud-fetched override list is active
    setItems(prev => {
      if (prev.length === 0) return prev;
      const idx = prev.findIndex(i => (i.id && i.id === itemToSave.id) || (i.name && i.name === itemToSave.name));
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = itemToSave;
        return next;
      }
      return [...prev, itemToSave];
    });

    // 2. Update global activeDbData state & local storage if not already persisted by AssetStudio
    if (activeSaveEntry && !savedItem.updatedAt) {
      const savedOk = await activeSaveEntry(itemToSave, sourceCollection);
      if (savedOk === false) return;
    }

    // 3. Notify parent DBMItemModal
    if (onItemCreated) {
      onItemCreated(sourceCollection, itemToSave);
    }

    // 4. Update selection array & confirm to parent form
    const selectVal = itemToSave.name || itemToSave.id;
    let updatedSelected = [...currentSelected];
    if (isMulti) {
      if (!updatedSelected.includes(selectVal)) {
        updatedSelected.push(selectVal);
      }
    } else {
      updatedSelected = [selectVal];
    }

    setCurrentSelected(updatedSelected);

    if (onSelect) {
      if (isMulti) {
        onSelect(updatedSelected);
      } else {
        onSelect(updatedSelected[0] || '');
      }
    }
    if (onChange) {
      onChange([itemToSave]);
    }

    // 5. Close manage modal and selector modal
    setIsManageModalOpen(false);
    onClose();
  };

  return (
    <div className="fixed top-[var(--header-height,52px)] left-0 md:left-18 right-0 bottom-0 z-[95] flex flex-col bg-[#070a13] border-2 border-cyan-400/80 shadow-[0_0_30px_rgba(6,182,212,0.25)] select-none font-sans overflow-hidden p-0 m-0">
      <div className="bg-slate-900 w-full h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-base font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <span>📋</span> Select {fieldLabel}
            </h3>
            <span className="text-xs text-slate-400 font-mono">Collection: {colConfig.label || sourceCollection}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-white font-bold text-lg p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Body: Always directly presents the sorted catalog */}
            {/* Search Bar */}
            <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex items-center gap-3 shrink-0">
              <input
                type="text"
                placeholder={`Search ${colConfig.label || sourceCollection}, directives, railguards...`}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleExplicitCloudSearch();
                  }
                }}
                className="flex-1 bg-slate-950 border border-slate-700 text-white px-3 py-2 rounded text-xs outline-none focus:border-cyan-500"
              />
              <button
                type="button"
                onClick={handleExplicitCloudSearch}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 rounded text-xs font-bold uppercase transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
                title="Execute Database Search"
              >
                <span>🔍</span> Search DB
              </button>
              {/* View Mode Toggle: Clean Table vs Cards */}
              <div className="flex items-center bg-slate-900 border border-slate-700/80 rounded p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('table');
                    try { localStorage.setItem('tangent_catalog_view_mode', 'table'); } catch {}
                  }}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition-all cursor-pointer ${
                    viewMode === 'table'
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Clean Table Listing View"
                >
                  Table
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('cards');
                    try { localStorage.setItem('tangent_catalog_view_mode', 'cards'); } catch {}
                  }}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition-all cursor-pointer ${
                    viewMode === 'cards'
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/60 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Sharp High-Tech Cards View"
                >
                  Cards
                </button>
              </div>
              {loading && <span className="text-[10px] text-cyan-400 font-mono animate-pulse">Syncing cloud...</span>}
              <span className="text-xs text-slate-400 font-mono">
                {currentSelected.length} Selected
              </span>
            </div>

            {/* Category, Subcategory & Governing Ability Sub-Filter Header Bar for Skills */}
            {sourceCollection === 'skills' && (() => {
              const skillGroupsCount = allAvailableItems.filter(i => i.group === 'groups' || i.type === 'Skill Group').length;
              const physicalCount = allAvailableItems.filter(i => i.group === 'physical').length;
              const mentalCount = allAvailableItems.filter(i => i.group === 'mental').length;
              const socialCount = allAvailableItems.filter(i => i.group === 'social').length;
              const combatCount = allAvailableItems.filter(i => i.group === 'combat').length;
              const metaCount = allAvailableItems.filter(i => i.group === 'meta').length;
              const activeSubOptions = SKILL_SUBCATEGORY_FILTERS[categoryFilter] || [];
              const attrScopeItems = allAvailableItems.filter(i => {
                if (i.group === 'groups' || i.type === 'Skill Group') return false;
                if (categoryFilter !== 'all' && categoryFilter !== 'groups' && i.group !== categoryFilter) return false;
                if (subcategoryFilter !== 'all' && String(i.subcategory || '').toLowerCase() !== subcategoryFilter.toLowerCase()) return false;
                return true;
              });

              return (
                <div className="bg-slate-950/80 border-b border-slate-800 shrink-0">
                  <div className="px-4 py-2 flex items-center gap-1.5 overflow-x-auto">
                    <button
                      type="button"
                      onClick={() => { setCategoryFilter('all'); setSubcategoryFilter('all'); }}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === 'all'
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      All ({allAvailableItems.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => { setCategoryFilter('groups'); setSubcategoryFilter('all'); }}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === 'groups'
                          ? 'bg-amber-950 text-amber-300 border border-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                          : 'bg-slate-900 text-amber-400/80 hover:text-amber-300 border border-slate-800'
                      }`}
                    >
                      📂 Skill Groups ({skillGroupsCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => { setCategoryFilter('physical'); setSubcategoryFilter('all'); }}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === 'physical'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      🏃 Physical ({physicalCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => { setCategoryFilter('mental'); setSubcategoryFilter('all'); }}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === 'mental'
                          ? 'bg-blue-950 text-blue-300 border border-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      🧠 Mental ({mentalCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => { setCategoryFilter('social'); setSubcategoryFilter('all'); }}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === 'social'
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      💬 Social ({socialCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => { setCategoryFilter('combat'); setSubcategoryFilter('all'); }}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === 'combat'
                          ? 'bg-amber-950 text-amber-300 border border-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      ⚔️ Combat ({combatCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => { setCategoryFilter('meta'); setSubcategoryFilter('all'); }}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === 'meta'
                          ? 'bg-purple-950 text-purple-300 border border-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      🔮 Metafocus ({metaCount})
                    </button>
                  </div>

                  {categoryFilter !== 'groups' && (
                    <div className="px-4 pb-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/60 pt-1.5">
                      {activeSubOptions.length > 0 ? (
                        <div className="flex items-center gap-1 flex-wrap">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mr-1">
                            Subcategory:
                          </span>
                          <button
                            type="button"
                            onClick={() => setSubcategoryFilter('all')}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                              subcategoryFilter === 'all'
                                ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/60'
                                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                            }`}
                          >
                            All Subtypes
                          </button>
                          {activeSubOptions.map((sub) => {
                            const subCount = allAvailableItems.filter(
                              (i) => i.group === categoryFilter && String(i.subcategory || '').toLowerCase() === sub.toLowerCase()
                            ).length;
                            return (
                              <button
                                key={sub}
                                type="button"
                                onClick={() => setSubcategoryFilter(subcategoryFilter === sub ? 'all' : sub)}
                                className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                                  subcategoryFilter === sub
                                    ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/60'
                                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                                }`}
                              >
                                {sub} ({subCount})
                              </button>
                            );
                          })}
                        </div>
                      ) : <span />}

                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mr-1">
                          Ability:
                        </span>
                        <button
                          type="button"
                          onClick={() => setAttrFilter('all')}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer ${
                            attrFilter === 'all'
                              ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/60'
                              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                          }`}
                        >
                          All
                        </button>
                        {SKILL_ATTRIBUTE_FILTERS.map((attrCode) => {
                          const attrCount = attrScopeItems.filter(
                            (i) => Array.isArray(i.attrCodes) && i.attrCodes.includes(attrCode)
                          ).length;
                          return (
                            <button
                              key={attrCode}
                              type="button"
                              title={`Filter by ${attrCode}`}
                              onClick={() => setAttrFilter(attrFilter === attrCode ? 'all' : attrCode)}
                              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer ${
                                attrFilter === attrCode
                                  ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/60'
                                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                              }`}
                            >
                              {attrCode} ({attrCount})
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Category Sub-Filter Header Bar for Features */}
            {sourceCollection === 'features' && (
              <div className="px-4 py-2 bg-slate-950/80 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                    categoryFilter === 'all'
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  All ({allAvailableItems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('groups')}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                    categoryFilter === 'groups'
                      ? 'bg-amber-950 text-amber-300 border border-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                      : 'bg-slate-900 text-amber-400/80 hover:text-amber-300 border border-slate-800'
                  }`}
                >
                  📂 Feature Groups ({allAvailableItems.filter(i => i.type === 'Category Group' || i.group === 'groups').length})
                </button>
                {FEATURE_CATEGORIES.map((fCat) => {
                  const count = allAvailableItems.filter(
                    (i) => i.type !== 'Category Group' && i.group !== 'groups' && String(i.category || i.group || i.type || '').trim().toLowerCase() === fCat.toLowerCase()
                  ).length;
                  return (
                    <button
                      key={fCat}
                      type="button"
                      onClick={() => setCategoryFilter(fCat)}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === fCat
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {fCat} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            {/* Category Sub-Filter Header Bar for Species Movement */}
            {sourceCollection === 'species_movement' && (
              <div className="px-4 py-2 bg-slate-950/80 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                    categoryFilter === 'all'
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  All ({allAvailableItems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('basic')}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                    categoryFilter === 'basic'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  🚶 Basic ({allAvailableItems.filter(i => getMovementClassification(i) === 'basic').length})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('advanced')}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                    categoryFilter === 'advanced'
                      ? 'bg-blue-950 text-blue-300 border border-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  🦅 Advanced ({allAvailableItems.filter(i => getMovementClassification(i) === 'advanced').length})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('modifier')}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                    categoryFilter === 'modifier'
                      ? 'bg-amber-950 text-amber-300 border border-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  ⚡ Modifiers ({allAvailableItems.filter(i => getMovementClassification(i) === 'modifier').length})
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('stage')}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                    categoryFilter === 'stage'
                      ? 'bg-purple-950 text-purple-300 border border-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  ⏱️ Stages ({allAvailableItems.filter(i => getMovementClassification(i) === 'stage').length})
                </button>
              </div>
            )}

            {/* Category Sub-Filter Header Bar for Pillar Traits ('traits') */}
            {sourceCollection === 'traits' && (
              <div className="px-4 py-2 bg-slate-950/80 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto shrink-0">
                {[
                  { key: 'all', label: 'All Traits', icon: '✨' },
                  { key: 'Origin Trait', label: 'Origins', icon: '🌍' },
                  { key: 'Occupational Trait', label: 'Occupations', icon: '💼' },
                  { key: 'Archetype Trait', label: 'Archetypes', icon: '🎭' },
                  { key: 'Faction Trait', label: 'Factions', icon: '🏛️' }
                ].map(tab => {
                  const count = tab.key === 'all'
                    ? allAvailableItems.length
                    : allAvailableItems.filter(i => {
                        const it = i.trait_type || i.type;
                        return tab.key === 'Archetype Trait'
                          ? (it === 'Archetype Trait' || it === 'Signature Trait')
                          : it === tab.key;
                      }).length;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setCategoryFilter(tab.key)}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === tab.key
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {tab.icon} {tab.label} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            {/* Category Sub-Filter Header Bar for Species Traits ('trait') */}
            {sourceCollection === 'trait' && (
              <div className="px-4 py-2 bg-slate-950/80 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto shrink-0">
                {[
                  { key: 'all', label: 'All Species Traits', icon: '🧬' },
                  { key: 'Basic (1 CP)', label: 'Basic (1 CP)', icon: '🔹' },
                  { key: 'Advanced (2 CP)', label: 'Advanced (2 CP)', icon: '🔷' },
                  { key: 'Elite (4 CP)', label: 'Elite (4 CP)', icon: '💠' }
                ].map(tab => {
                  const count = tab.key === 'all'
                    ? allAvailableItems.length
                    : allAvailableItems.filter(i => i.trait_tier === tab.key).length;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setCategoryFilter(tab.key)}
                      className={`px-2.5 py-1 rounded text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer ${
                        categoryFilter === tab.key
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {tab.icon} {tab.label} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            {/* Items List */}
            {filteredItems.length === 0 ? (
              <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-slate-950/40">
                <div className="p-8 text-center bg-slate-900/60 border border-slate-800/80 rounded-xl my-4 space-y-3">
                  <div className="text-2xl">📂</div>
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    No Records Found in {colConfig.label || sourceCollection}
                  </h4>
                  <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                    This database collection in Omnicortex is currently empty. You can create the very first record right now.
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenBuildManage}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase rounded shadow transition-all inline-flex items-center gap-1.5 mt-1 cursor-pointer"
                  >
                    <span>✨</span> + Build New {colConfig.label || sourceCollection} Record
                  </button>
                </div>
              </div>
            ) : viewMode === 'table' ? (
              <div className="flex-1 overflow-y-auto p-4 bg-slate-950/40">
                <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950/80 shadow-lg">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-400 uppercase tracking-wider font-bold text-[10px]">
                        <th className="py-2.5 px-3 w-10 text-center">Sel</th>
                        <th className="py-2.5 px-3">Designation / Record</th>
                        <th className="py-2.5 px-3">Type / Category</th>
                        <th className="py-2.5 px-3 hidden md:table-cell">Overview</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredItems.map((item, idx) => {
                        const val = item.name || item.id;
                        const isChecked = currentSelected.includes(val) || currentSelected.includes(item.id);
                        return (
                          <tr
                            key={item.id || idx}
                            onClick={() => toggleItem(val)}
                            className={`transition-colors cursor-pointer ${
                              isChecked ? 'bg-cyan-950/60 border-l-2 border-l-cyan-400' : 'hover:bg-cyan-950/20'
                            }`}
                          >
                            <td className="py-2.5 px-3 text-center" onClick={e => e.stopPropagation()}>
                              <input
                                type={isMulti ? 'checkbox' : 'radio'}
                                checked={isChecked}
                                onChange={() => toggleItem(val)}
                                className="accent-cyan-500 w-3.5 h-3.5 cursor-pointer"
                              />
                            </td>
                            <td className="py-2.5 px-3 font-bold text-slate-200 whitespace-normal break-words leading-snug">
                              {item.name || item.id}
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[10px] font-mono text-cyan-300">
                                  {item.categoryLabel || item.type || item.category || 'Standard'}
                                </span>
                                {item.primaryAttrBadge && (
                                  <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-300">
                                    {item.primaryAttrBadge}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-slate-400 max-w-xs hidden md:table-cell">
                              <div className="truncate">{item.description || '—'}</div>
                              {(item.mechanic || item.mechanics) && (
                                <div className="text-[10px] font-mono text-emerald-400/90 truncate">
                                  [{String(item.mechanic || item.mechanics).replace(/^\[|\]$/g, '')}]
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <VirtualizedList
                items={filteredItems}
                itemHeight={84}
                variableHeight={true}
                resetScrollDeps={[searchTerm, categoryFilter, subcategoryFilter, attrFilter, sourceCollection, items.length]}
                getKey={(item, index) => item.id || item.name || index}
                containerClassName="flex-1 overflow-y-auto p-4 bg-slate-950/40"
                renderItem={(item) => {
                  const val = item.name || item.id;
                  const itemKey = item.id || item.name;
                  const isChecked = currentSelected.includes(val) || currentSelected.includes(item.id);
                  const isCategoryGroup = item.type === 'Category Group' || item.type === 'Skill Group';

                  return (
                    <div className="pb-2 box-border">
                      <div
                        key={itemKey}
                        onClick={() => toggleItem(val)}
                        className={`p-2.5 rounded-lg border cursor-pointer transition-all flex items-start gap-3 min-h-[76px] box-border ${
                          isChecked
                            ? 'bg-cyan-950/80 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                            : isCategoryGroup
                            ? 'bg-amber-950/30 border-amber-500/40 text-amber-200 hover:border-amber-500/70 hover:bg-amber-950/50'
                            : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80'
                        }`}
                      >
                        <input
                          type={isMulti ? 'checkbox' : 'radio'}
                          checked={isChecked}
                          onChange={() => {}}
                          className="mt-0.5 accent-cyan-500 w-4 h-4 cursor-pointer shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className={`text-xs font-bold text-slate-100 whitespace-normal break-words leading-snug flex items-start gap-1.5 ${isCategoryGroup ? 'text-amber-300 font-semibold' : ''}`}>
                            {isCategoryGroup && <span className="shrink-0">📂</span>}
                            <span>{item.name || item.id}</span>
                          </div>
                          {(item.primaryAttrBadge || item.categoryLabel || item.type) && (
                            <div className="flex flex-wrap items-center gap-1 mt-1">
                              {item.primaryAttrBadge && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded font-mono font-bold bg-slate-800/90 text-slate-200 border border-slate-700 shrink-0">
                                  {item.primaryAttrBadge}
                                </span>
                              )}
                              {(item.categoryLabel || item.type) && (
                                <span className={`text-[10px] px-2 py-0.5 rounded font-mono shrink-0 ${
                                  isCategoryGroup
                                    ? 'bg-amber-950/90 text-amber-300 border border-amber-500/50 font-bold'
                                    : item.group === 'physical'
                                    ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 font-bold'
                                    : item.group === 'mental'
                                    ? 'bg-blue-950/90 text-blue-300 border border-blue-500/50 font-bold'
                                    : item.group === 'social'
                                    ? 'bg-cyan-950/90 text-cyan-300 border border-cyan-500/50 font-bold'
                                    : item.group === 'combat'
                                    ? 'bg-amber-950/90 text-amber-300 border border-amber-500/50 font-bold'
                                    : item.group === 'meta'
                                    ? 'bg-purple-950/90 text-purple-300 border border-purple-500/50 font-bold'
                                    : 'bg-slate-800 text-cyan-300'
                                }`}>
                                  {item.categoryLabel || item.type}
                                </span>
                              )}
                            </div>
                          )}
                          {item.description && (
                            <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{item.description}</p>
                          )}
                          {(item.mechanic || item.mechanics) && (
                            <p className="text-[10px] font-mono text-emerald-400/90 line-clamp-1">
                              [{String(item.mechanic || item.mechanics).replace(/^\[|\]$/g, '')}]
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }}
              />
            )}

        {/* Footer Actions */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentSelected([])}
              className="text-xs text-slate-400 hover:text-slate-200 underline uppercase cursor-pointer"
            >
              Clear Selection
            </button>
            <span className="text-[11px] text-slate-500 font-mono">
              ({filteredItems.length} records available)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenBuildManage}
              className="px-3.5 py-2 bg-amber-950 hover:bg-amber-900 border border-amber-500/60 text-amber-300 rounded text-xs font-bold uppercase cursor-pointer flex items-center gap-1.5 transition-colors"
            >
              <span>✨</span> + Build Record
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-bold uppercase cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded text-xs uppercase shadow-md transition-colors cursor-pointer"
            >
              Confirm Selection ({currentSelected.length})
            </button>
          </div>
        </div>

        {/* Dedicated DBM Manage Modal for Building New Record */}
        <Suspense fallback={null}>
          {isManageModalOpen && (
            <DBMItemModal
              isOpen={isManageModalOpen}
              onClose={() => setIsManageModalOpen(false)}
              isEditMode={true}
              setIsEditMode={() => {}}
              selectedItem={manageSelectedItem}
              editFormData={manageFormData}
              setEditFormData={setManageFormData}
              currentConfig={colConfig}
              currentKey={sourceCollection}
              onSave={handleManageSave}
              onDelete={() => setIsManageModalOpen(false)}
              dbData={activeDbData}
              saveEntry={activeSaveEntry}
              devMode={true}
              isAdmin={true}
            />
          )}
        </Suspense>
      </div>
    </div>
  );
};
