import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import FolioInput from '../shared/FolioInput';
import { useFolio } from '../../../context/FolioContext';
import { useAuth } from '../../../context/AuthContext';
import { useDBM } from '../../../context/DBMContext';
import { showConfirm } from '../../../context/ConfirmContext';
import { extractCreatorInfo } from '../../../utils/creatorUtils';
import { db } from '../../../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { DEFAULT_SPECIES, SPECIES_LINEAGES, resolveSpeciesLineageName } from '../../../data/speciesData';
import { DEFAULT_ARCHETYPES } from '../../../data/archetypesData';
import { DEFAULT_OCCUPATIONS, COMMON_OCCUPATIONAL_TRAITS } from '../../../data/occupationsData';
import { DEFAULT_ORIGINS } from '../../../data/originsData';
import { DEFAULT_FACTIONS } from '../../../data/factionsData';
import { DEFAULT_FEATURES } from '../../../data/featuresData';
import { ALL_CANONICAL_TRAITS } from '../../../data/speciesTraitsData';
import { ALL_CANONICAL_SKILLS, resolveCanonicalOrCortexSkill } from '../../../data/skillsData';
import {
  AttributePoolPulldown,
  FeatureMultiselectPulldown,
  TraitMultiselectPulldown,
  SkillPoolRankPulldown
} from '../shared/IdentityPoolPulldown';
import FolioTooltip from '../shared/FolioTooltip';
import SkillChoiceSelector from '../shared/SkillChoiceSelector';
import {
  formatSpeciesType,
  formatSpeciesSize,
  formatSpeciesMovement,
  formatSpeciesTrait,
  getInherentSpeciesTraits
} from '../../../utils/speciesDisplayUtils';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Eye,
  X,
  BookOpen,
  Shield,
  Check,
  Sparkles,
  Dna,
  User,
  Users,
  Briefcase,
  Globe,
  Building2,
  Layers,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Search,
  Filter
} from 'lucide-react';
import { AudioService } from '../../../services/audioService';
import {
  formatHeightWithConversion,
  getHeightConversion,
  formatWeightWithConversion,
  getWeightConversion
} from '../../../engines/tangentMeasurementEngine';
import { findCanonicalCatalogItem } from '../../../engines/tangentIdentityEngine';

const normalizeTraitName = (trait) => {
  if (!trait) return '';
  const raw = typeof trait === 'object' ? (trait.name || trait.title || trait.id || '') : String(trait);
  const cleaned = raw.replace(/^(trait|feature)-/i, '').replace(/[-_]/g, ' ').trim();
  return cleaned.replace(/\b\w/g, c => c.toUpperCase());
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

const formatList = (items) => {
  if (!items) return '—';
  if (Array.isArray(items)) {
    if (items.length === 0) return '—';
    return items.map(i => typeof i === 'object' ? (i.name || i.title || i.id || '') : String(i)).join(', ');
  }
  return String(items);
};

const formatTraitsList = (items) => {
  if (!items) return '—';
  const list = Array.isArray(items) ? items : [items];
  if (list.length === 0) return '—';
  return list.map(normalizeTraitName).join(', ');
};

// Check if a skill name is trained on characterData and return rank
const getSkillTrainingStatus = (skillName, characterData) => {
  if (!skillName) return { isTrained: false, rank: 0 };
  const cleanTarget = skillName.toLowerCase().replace(/[^a-z0-9]/g, '');

  if (Array.isArray(characterData.skills)) {
    const match = characterData.skills.find(s => {
      const n = (typeof s === 'object' ? (s.name || s.id) : String(s)).toLowerCase().replace(/[^a-z0-9]/g, '');
      return n === cleanTarget;
    });
    if (match) {
      const r = typeof match === 'object' ? (match.rank || match.value || 1) : 1;
      return { isTrained: true, rank: r };
    }
  } else if (characterData.skills && typeof characterData.skills === 'object') {
    for (const [k, v] of Object.entries(characterData.skills)) {
      if (k.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanTarget) {
        const r = typeof v === 'object' ? (v.rank || v.value || 1) : Number(v) || 1;
        return { isTrained: true, rank: r };
      }
    }
  }

  for (const key of Object.keys(characterData)) {
    if (key.startsWith('skill-') && key.endsWith('-rank')) {
      const rawId = key.replace('skill-', '').replace('-rank', '');
      const cleanId = rawId.replace(/[^a-z0-9]/g, '');
      const storedName = characterData[`skill-${rawId}-name`];
      if (storedName && storedName.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanTarget) {
        const r = parseInt(characterData[key], 10);
        if (!isNaN(r) && r > 0) return { isTrained: true, rank: r };
      }
      if (cleanId === cleanTarget || cleanId.includes(cleanTarget) || cleanTarget.includes(cleanId)) {
        const r = parseInt(characterData[key], 10);
        if (!isNaN(r) && r > 0) return { isTrained: true, rank: r };
      }
    }
  }

  return { isTrained: false, rank: 0 };
};

// Check if a trait or feature is acquired on characterData
const getFeatureAcquiredStatus = (featRef, characterData) => {
  if (!featRef) return false;
  const targetNorm = normalizeTraitName(featRef).toLowerCase();
  const targetRaw = (typeof featRef === 'object' ? (featRef.name || featRef.id || '') : String(featRef)).toLowerCase();

  const items = [
    ...(Array.isArray(characterData.features) ? characterData.features : []),
    ...(Array.isArray(characterData.traits) ? characterData.traits : [])
  ];
  return items.some(f => {
    const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
    const norm = normalizeTraitName(fName).toLowerCase();
    const raw = fName.toLowerCase();
    return norm === targetNorm || raw === targetRaw || (targetNorm.length > 3 && (norm.includes(targetNorm) || targetNorm.includes(norm)));
  });
};

// Check if a disadvantage is active on characterData
const getDisadvantageActiveStatus = (disRef, characterData) => {
  if (!disRef) return false;
  const targetNorm = normalizeTraitName(disRef).toLowerCase();
  const targetRaw = (typeof disRef === 'object' ? (disRef.name || disRef.id || '') : String(disRef)).toLowerCase();

  const disList = Array.isArray(characterData.disadvantages) ? characterData.disadvantages : [];
  return disList.some(d => {
    const dName = typeof d === 'object' ? (d.name || d.title || d.id || '') : String(d);
    const norm = normalizeTraitName(dName).toLowerCase();
    const raw = dName.toLowerCase();
    return norm === targetNorm || raw === targetRaw || (targetNorm.length > 3 && (norm.includes(targetNorm) || targetNorm.includes(norm)));
  });
};

const IdentityTab = ({ onOpenSelectorModal, onOpenAssetModal, onReturnToCatalog }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const { 
    characterData, 
    updateField, 
    applyArchetypeChassis, 
    applySpeciesAdjustments, 
    economyBreakdown, 
    calculateFullSpeciesCost,
    allocatePoolSkillRank,
    togglePoolTrait,
    removePoolTrait,
    togglePoolFeature,
    removePoolFeature,
    allocatePoolAttribute,
    isLocked,
    isPlayerOverride,
    triggerSave,
    saveCurrentToRoster,
    setActiveTab
  } = useFolio();

  const handleReturnToCatalogClick = () => {
    AudioService.playTerminalBeep(1150, 0.02);
    if (typeof onReturnToCatalog === 'function') {
      onReturnToCatalog();
      return;
    }
    if (triggerSave) triggerSave();
    const searchParams = new URLSearchParams(location.search);
    searchParams.set('tab', 'catalog');
    searchParams.delete('char');
    navigate({ pathname: location.pathname, search: `?${searchParams.toString()}` });
    if (setActiveTab) setActiveTab('catalog');
  };

  const dbm = useDBM();
  const dbData = dbm?.dbData;
  const isSheetLocked = Boolean(isLocked && !isPlayerOverride);

  const dbOptions = useMemo(() => ({
    species: dbm?.dbData?.species || DEFAULT_SPECIES,
    occupations: dbm?.dbData?.occupations || DEFAULT_OCCUPATIONS,
    origins: dbm?.dbData?.origins || DEFAULT_ORIGINS,
    factions: dbm?.dbData?.factions || DEFAULT_FACTIONS,
    archetypes: dbm?.dbData?.archetypes || DEFAULT_ARCHETYPES,
    skills: dbm?.dbData?.skills || ALL_CANONICAL_SKILLS,
    features: dbm?.dbData?.features || DEFAULT_FEATURES,
    traits: dbm?.dbData?.traits || ALL_CANONICAL_TRAITS,
    trait: dbm?.dbData?.trait || ALL_CANONICAL_TRAITS
  }), [dbm?.dbData]);
  const [manualMode, setManualMode] = useState({});
  const userManualOverrideRef = useRef({});

  const toggleManualMode = (fieldId, currentVal) => {
    const activeDocId = characterData['character-doc-id'] || '';
    const nextManual = !manualMode[fieldId];
    if (nextManual) {
      userManualOverrideRef.current[fieldId] = {
        docId: activeDocId,
        value: String(currentVal || '')
      };
    } else {
      delete userManualOverrideRef.current[fieldId];
    }
    setManualMode(prev => ({ ...prev, [fieldId]: nextManual }));
  };
  const [expandedCards, setExpandedCards] = useState({
    archetype: true,
    species: true,
    occupation: true,
    origin: true,
    faction: true
  });
  const [inspectItem, setInspectItem] = useState(null);
  const [activePillarModal, setActivePillarModal] = useState(null); // 'archetype' | 'species' | 'occupation' | 'origin' | 'faction'
  const [isPillarDropdownOpen, setIsPillarDropdownOpen] = useState(false);
  const pillarDropdownRef = useRef(null);

  // Close pillar switcher dropdown on outside click or Escape key
  useEffect(() => {
    if (!isPillarDropdownOpen) return;
    const handleClickOutside = (e) => {
      if (pillarDropdownRef.current && !pillarDropdownRef.current.contains(e.target)) {
        setIsPillarDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsPillarDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPillarDropdownOpen]);

  const getFieldIdForPillar = (pillarKey) => {
    switch (pillarKey) {
      case 'archetype': return 'char-archetype';
      case 'species': return 'char-species';
      case 'occupation': return 'char-occu';
      case 'origin': return 'char-origin';
      case 'faction': return 'char-faction';
      default: return '';
    }
  };

  const [pillarSubTabs, setPillarSubTabs] = useState({
    archetype: 'allocations',
    species: 'allocations',
    occupation: 'allocations',
    origin: 'allocations',
    faction: 'allocations'
  });

  const getActiveSubTab = (pillarKey) => {
    const fieldId = getFieldIdForPillar(pillarKey);
    const val = characterData[fieldId];
    if (!val) return 'catalog';
    return pillarSubTabs[pillarKey] || 'allocations';
  };

  const setSubTab = (pillarKey, tabId) => {
    setPillarSubTabs(prev => ({ ...prev, [pillarKey]: tabId }));
  };

  const modalInitialSnapshotRef = useRef(null);
  const backdropMouseDownRef = useRef(false);
  const characterDataRef = useRef(characterData);

  useEffect(() => {
    characterDataRef.current = characterData;
  }, [characterData]);

  const getIdentitySnapshot = (data) => {
    if (!data) return '';
    return JSON.stringify({
      archetype: data['char-archetype'] || '',
      archetypeAlloc: data.archetypeAllocations || {},
      species: data['char-species'] || '',
      speciesAlloc: data.speciesAllocations || {},
      occu: data['char-occu'] || '',
      secOccu: data['char-secondary-occu'] || data['char-background-occu'] || data['char-occu-secondary'] || '',
      occuAlloc: data.occuAllocations || {},
      origin: data['char-origin'] || '',
      secOrigin: data['char-secondary-origin'] || data['char-origin-secondary'] || '',
      originAlloc: data.originAllocations || {},
      faction: data['char-faction'] || '',
      factionAlloc: data.factionAllocations || {}
    });
  };

  const openPillarModal = (pillarKey, targetSubTab = null) => {
    if (!activePillarModal) {
      modalInitialSnapshotRef.current = getIdentitySnapshot(characterDataRef.current || characterData);
    }
    setIsPillarDropdownOpen(false);
    setActivePillarModal(pillarKey);
    setExpandedCards(prev => ({ ...prev, [pillarKey]: true }));
    if (targetSubTab) {
      setPillarSubTabs(prev => ({ ...prev, [pillarKey]: targetSubTab }));
    }
  };

  const handleConfirmAndClose = () => {
    const cur = characterDataRef.current || characterData;
    triggerSave?.(cur);
    saveCurrentToRoster?.(cur);
    modalInitialSnapshotRef.current = null;
    backdropMouseDownRef.current = false;
    setIsPillarDropdownOpen(false);
    setActivePillarModal(null);
  };

  const handleRequestCloseModal = async () => {
    const currentData = characterDataRef.current || characterData;
    const isDirty = Boolean(
      modalInitialSnapshotRef.current &&
      modalInitialSnapshotRef.current !== getIdentitySnapshot(currentData)
    );

    if (isDirty) {
      const pillarTitle = activePillarModal
        ? activePillarModal.charAt(0).toUpperCase() + activePillarModal.slice(1)
        : 'Pillar';
      const ok = await showConfirm({
        title: `Close ${pillarTitle} Configurator?`,
        message: 'You have modified your identity choices or point allocations. Are you sure you want to close without saving / confirming?',
        confirmLabel: 'Discard / Close',
        cancelLabel: 'Keep Editing',
        danger: false
      });
      if (ok) {
        modalInitialSnapshotRef.current = null;
        backdropMouseDownRef.current = false;
        setIsPillarDropdownOpen(false);
        setActivePillarModal(null);
      }
    } else {
      modalInitialSnapshotRef.current = null;
      backdropMouseDownRef.current = false;
      setIsPillarDropdownOpen(false);
      setActivePillarModal(null);
    }
  };

  const handleBackdropMouseDown = (e) => {
    if (e.target === e.currentTarget) {
      backdropMouseDownRef.current = true;
    }
  };

  const handleBackdropClick = async (e) => {
    if (e.target === e.currentTarget && backdropMouseDownRef.current) {
      backdropMouseDownRef.current = false;
      await handleRequestCloseModal();
    }
    backdropMouseDownRef.current = false;
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (inspectItem) {
          setInspectItem(null);
        } else if (activePillarModal) {
          handleRequestCloseModal();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePillarModal, inspectItem]);

  const toggleCard = (key) => setExpandedCards(prev => ({ ...prev, [key]: !prev[key] }));

  const expandAllCards = () => {
    setExpandedCards({
      archetype: true,
      species: true,
      occupation: true,
      origin: true,
      faction: true
    });
  };

  const collapseAllCards = () => {
    setExpandedCards({
      archetype: false,
      species: false,
      occupation: false,
      origin: false,
      faction: false
    });
  };

  const [showCatalog, setShowCatalog] = useState({
    archetype: false,
    species: false,
    occupation: false,
    origin: false,
    faction: false
  });
  const [catalogSearch, setCatalogSearch] = useState({
    archetype: '',
    species: '',
    occupation: '',
    origin: '',
    faction: ''
  });
  const [catalogFilter, setCatalogFilter] = useState({
    archetype: 'all',
    species: 'all',
    occupation: 'all',
    origin: 'all',
    faction: 'all'
  });
  const [showDossier, setShowDossier] = useState({
    archetype: false,
    species: false,
    occupation: false,
    origin: false,
    faction: false
  });

  const toggleCatalog = (pillarKey) => {
    setShowCatalog(prev => ({ ...prev, [pillarKey]: !prev[pillarKey] }));
    setPillarSubTabs(prev => ({
      ...prev,
      [pillarKey]: getActiveSubTab(pillarKey) === 'catalog' ? 'allocations' : 'catalog'
    }));
  };

  const toggleDossier = (pillarKey) => {
    setShowDossier(prev => ({ ...prev, [pillarKey]: !prev[pillarKey] }));
    setPillarSubTabs(prev => ({
      ...prev,
      [pillarKey]: getActiveSubTab(pillarKey) === 'dossier' ? 'allocations' : 'dossier'
    }));
  };

  const handleInspectItem = (item, categoryKey, title) => {
    if (!item) return;
    setInspectItem({ item, categoryKey, title: title || item.name || item.title || 'Entry Details' });
  };

  // Reference catalog options are provided synchronously by DBMContext (dbOptions memo above)

  useEffect(() => {
    // Synchronize manual mode against live Cortex dbOptions (and clear stale manual locks when matched)
    if (Object.keys(dbOptions).length > 0) {
      const activeDocId = characterData['character-doc-id'] || '';
      let changed = false;

      setManualMode((prev) => {
        const newManualModes = { ...prev };
        const checkField = (id, browsePath) => {
          const val = characterData[id];
          if (!val || typeof val !== 'string' || !val.trim()) {
            if (newManualModes[id]) {
              newManualModes[id] = false;
              changed = true;
            }
            return;
          }
          const matched = Boolean(findCanonicalCatalogItem(browsePath, val, dbOptions));
          const userOverride = userManualOverrideRef.current[id];
          const hasUserOverride = Boolean(
            userOverride &&
            userOverride.docId === activeDocId &&
            userOverride.value === val
          );
          if (matched) {
            if (newManualModes[id] && !hasUserOverride) {
              newManualModes[id] = false;
              changed = true;
            }
          } else if (!newManualModes[id]) {
            newManualModes[id] = true;
            changed = true;
          }
        };

        checkField('char-species', 'species');
        checkField('char-occu', 'occupations');
        checkField('char-origin', 'origins');
        checkField('char-faction', 'factions');

        return changed ? newManualModes : prev;
      });
    }
  }, [characterData, dbOptions]);

  // Comprehensive Trait Catalog (Canonical baseline + DBM custom + Firestore cloud)
  const allCanonicalAndDbTraits = useMemo(() => {
    const isDupMech = (m, d) => {
      if (!m || typeof m !== 'string') return true;
      const cm = m.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
      if (!cm) return true;
      if (!d || typeof d !== 'string') return false;
      const cd = d.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
      return cm === cd;
    };
    const mergeTraitSafe = (base, incoming) => {
      if (!base) return incoming;
      const desc = incoming.description || incoming.desc || base.description || base.desc || '';
      const incMech = incoming.mechanic || incoming.mechanics || '';
      const validIncMech = (!isDupMech(incMech, desc) && !isDupMech(incMech, base.description)) ? incMech : '';
      const mechanic = base.mechanic || base.mechanics || validIncMech || '';
      return {
        ...base,
        ...incoming,
        description: desc,
        desc,
        mechanic,
        mechanics: mechanic,
        modifiers: (Array.isArray(base.modifiers) && base.modifiers.length > 0) ? base.modifiers : (incoming.modifiers || []),
        modifier_options: base.modifier_options?.enabled ? base.modifier_options : (incoming.modifier_options || base.modifier_options)
      };
    };
    const map = new Map();
    ALL_CANONICAL_TRAITS.forEach(t => {
      const idKey = (t.id || '').toLowerCase();
      const normKey = normalizeTraitName(t.name || t.title || '').toLowerCase();
      if (idKey) map.set(idKey, t);
      if (normKey) map.set(normKey, t);
    });
    const dbmTraits = [...(dbm?.dbData?.trait || []), ...(dbm?.dbData?.traits || [])];
    if (Array.isArray(dbmTraits)) {
      dbmTraits.forEach(t => {
        if (!t) return;
        const idKey = (t.id || '').toLowerCase();
        const normKey = normalizeTraitName(t.name || t.title || '').toLowerCase();
        const merged = mergeTraitSafe(map.get(idKey) || map.get(normKey), t);
        if (idKey) map.set(idKey, merged);
        if (normKey) map.set(normKey, merged);
      });
    }
    const cloudTraits = [...(dbOptions.traits || []), ...(dbOptions.trait || [])];
    cloudTraits.forEach(t => {
      if (!t) return;
      const idKey = (t.id || '').toLowerCase();
      const normKey = normalizeTraitName(t.name || t.title || '').toLowerCase();
      const merged = mergeTraitSafe(map.get(idKey) || map.get(normKey), t);
      if (idKey) map.set(idKey, merged);
      if (normKey) map.set(normKey, merged);
    });
    return Array.from(new Set(map.values()));
  }, [dbOptions.traits, dbOptions.trait, dbm?.dbData?.trait, dbm?.dbData?.traits]);

  // Catalog option lists
  const archetypesCatalog = useMemo(() => {
    return (dbOptions.archetypes && dbOptions.archetypes.length > 0) ? dbOptions.archetypes : DEFAULT_ARCHETYPES;
  }, [dbOptions.archetypes]);

  const speciesCatalog = useMemo(() => {
    return (dbOptions.species && dbOptions.species.length > 0) ? dbOptions.species : DEFAULT_SPECIES;
  }, [dbOptions.species]);

  const occupationsCatalog = useMemo(() => {
    const raw = (dbOptions.occupations && dbOptions.occupations.length > 0)
      ? dbOptions.occupations
      : ((dbm?.dbData?.occupations && dbm.dbData.occupations.length > 0) ? dbm.dbData.occupations : DEFAULT_OCCUPATIONS);
    return raw.map(occ => {
      const seed = DEFAULT_OCCUPATIONS.find(s => s.id === occ.id || (s.name || '').toLowerCase() === (occ.name || '').toLowerCase());
      return seed && Array.isArray(seed.traits_detail) ? { ...occ, traits_detail: seed.traits_detail } : occ;
    });
  }, [dbOptions.occupations, dbm?.dbData?.occupations]);

  const originsCatalog = useMemo(() => {
    const raw = (dbOptions.origins && dbOptions.origins.length > 0)
      ? dbOptions.origins
      : ((dbm?.dbData?.origins && dbm.dbData.origins.length > 0) ? dbm.dbData.origins : DEFAULT_ORIGINS);
    return raw.map(org => {
      const seed = DEFAULT_ORIGINS.find(s => s.id === org.id || (s.name || '').toLowerCase() === (org.name || '').toLowerCase());
      return seed && Array.isArray(seed.traits_detail) ? { ...org, traits_detail: seed.traits_detail } : org;
    });
  }, [dbOptions.origins, dbm?.dbData?.origins]);

  const factionsCatalog = useMemo(() => {
    return (dbOptions.factions && dbOptions.factions.length > 0)
      ? dbOptions.factions
      : ((dbm?.dbData?.factions && dbm.dbData.factions.length > 0) ? dbm.dbData.factions : DEFAULT_FACTIONS);
  }, [dbOptions.factions, dbm?.dbData?.factions]);

  // Selected Archetype Object lookup
  const selectedArchetype = useMemo(() => {
    const raw = characterData['char-archetype'];
    if (!raw) return null;
    return findCanonicalCatalogItem('archetypes', raw, { archetypes: archetypesCatalog });
  }, [characterData['char-archetype'], archetypesCatalog]);

  // Selected Species Object lookup
  const selectedSpecies = useMemo(() => {
    const raw = characterData['char-species'];
    if (!raw) return null;
    return findCanonicalCatalogItem('species', raw, { species: speciesCatalog });
  }, [characterData['char-species'], speciesCatalog]);

  // Selected Occupation Object lookup
  const selectedOccupation = useMemo(() => {
    const raw = characterData['char-occu'];
    if (!raw) return null;
    return findCanonicalCatalogItem('occupations', raw, { occupations: occupationsCatalog });
  }, [characterData['char-occu'], occupationsCatalog]);

  // Selected Secondary / Background Occupation lookup (via Background Trait)
  const selectedSecondaryOccupation = useMemo(() => {
    const raw = characterData['char-secondary-occu'] || characterData['char-background-occu'] || characterData['char-occu-secondary'];
    if (!raw) return null;
    return findCanonicalCatalogItem('occupations', raw, { occupations: occupationsCatalog });
  }, [characterData['char-secondary-occu'], characterData['char-background-occu'], characterData['char-occu-secondary'], occupationsCatalog]);

  // Selected Origin Object lookup
  const selectedOrigin = useMemo(() => {
    const raw = characterData['char-origin'];
    if (!raw) return null;
    return findCanonicalCatalogItem('origins', raw, { origins: originsCatalog });
  }, [characterData['char-origin'], originsCatalog]);

  // Selected Secondary Origin Object lookup (expands skill and trait options without adding points)
  const selectedSecondaryOrigin = useMemo(() => {
    const raw = characterData['char-secondary-origin'] || characterData['char-origin-secondary'];
    if (!raw) return null;
    return findCanonicalCatalogItem('origins', raw, { origins: originsCatalog });
  }, [characterData['char-secondary-origin'], characterData['char-origin-secondary'], originsCatalog]);

  // Selected Faction Object lookup
  const selectedFaction = useMemo(() => {
    const raw = characterData['char-faction'];
    if (!raw) return null;
    return findCanonicalCatalogItem('factions', raw, { factions: factionsCatalog });
  }, [characterData['char-faction'], factionsCatalog]);

  // Combined catalogs for identity setting levels resolution (TL/ML)
  const dbCombinedCatalogs = useMemo(() => ({
    species: speciesCatalog,
    archetypes: archetypesCatalog,
    occupations: occupationsCatalog,
    origins: originsCatalog,
    factions: factionsCatalog
  }), [speciesCatalog, archetypesCatalog, occupationsCatalog, originsCatalog, factionsCatalog]);

  // Faction Benefits & Hindrances
  const { factionBenefits, factionHindrances } = useMemo(() => {
    if (!selectedFaction) return { factionBenefits: [], factionHindrances: [] };

    const benefits = new Set();
    const hindrances = new Set();

    const rawBonus = selectedFaction.bonus_features || selectedFaction.bonusFeatures || selectedFaction.benefits;
    if (Array.isArray(rawBonus)) {
      rawBonus.forEach(b => benefits.add(typeof b === 'object' ? (b.name || b.id) : String(b)));
    } else if (typeof rawBonus === 'string' && rawBonus.trim()) {
      rawBonus.split(',').forEach(b => benefits.add(b.trim()));
    }

    if (selectedFaction.social_strengths) {
      benefits.add(String(selectedFaction.social_strengths).trim());
    }

    const rawHind = selectedFaction.hindrances || selectedFaction.disadvantages || selectedFaction.social_weaknesses;
    if (Array.isArray(rawHind)) {
      rawHind.forEach(h => hindrances.add(typeof h === 'object' ? (h.name || h.id) : String(h)));
    } else if (typeof rawHind === 'string' && rawHind.trim()) {
      rawHind.split(',').forEach(h => hindrances.add(h.trim()));
    }

    if (Array.isArray(selectedFaction.modifiers)) {
      selectedFaction.modifiers.forEach(m => {
        const val = typeof m === 'object' ? (m.value ?? 1) : 1;
        const desc = typeof m === 'object' ? (m.name || m.description || `${m.aspect || 'Modifier'} ${val > 0 ? `+${val}` : val}`) : String(m);
        if (Number(val) < 0) {
          hindrances.add(desc);
        } else {
          benefits.add(desc);
        }
      });
    }

    const feats = Array.isArray(characterData.features) ? characterData.features : [];
    feats.forEach(f => {
      const fCat = typeof f === 'object' ? (f.category || '') : '';
      const fName = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
      if (fCat.toLowerCase().includes('faction') || fName.toLowerCase().startsWith('benefit (')) {
        benefits.add(`[Gained] ${fName}`);
      }
    });

    const disList = Array.isArray(characterData.disadvantages) ? characterData.disadvantages : [];
    disList.forEach(d => {
      const dCat = typeof d === 'object' ? (d.category || '') : '';
      const dName = typeof d === 'object' ? (d.name || d.title || d.id || '') : String(d);
      if (dCat.toLowerCase().includes('faction')) {
        hindrances.add(`[Gained] ${dName}`);
      }
    });

    return {
      factionBenefits: Array.from(benefits),
      factionHindrances: Array.from(hindrances)
    };
  }, [selectedFaction, characterData.features, characterData.disadvantages]);

  // Allocation metrics computation for status badges
  const speciesAllocationMetrics = useMemo(() => {
    if (!selectedSpecies) return null;
    const bonusAttrPoints = parseInt(selectedSpecies.bonus_attribute_points || selectedSpecies.bonus_attribute_choices || 0, 10);
    const bonusTraitChoices = extractNameList(selectedSpecies.bonus_trait_choices || selectedSpecies.recommended_traits);
    const bonusFeatureChoices = extractNameList(selectedSpecies.bonus_feature_choices || selectedSpecies.recommended_features);
    const bonusSkillChoices = extractNameList(selectedSpecies.bonus_skill_choices);
    const maxTraits = parseInt(selectedSpecies.bonus_traits || (Array.isArray(selectedSpecies.bonus_trait_choices) && selectedSpecies.bonus_trait_choices.length > 0 ? 1 : 0), 10);
    const maxFeats = parseInt(selectedSpecies.bonus_features || (Array.isArray(selectedSpecies.bonus_feature_choices) && selectedSpecies.bonus_feature_choices.length > 0 ? 1 : 0), 10);
    const speciesSkillSP = parseInt(selectedSpecies.bonus_skills || selectedSpecies.bonus_skill_points || 0, 10);

    const allocatedAttrsCount = Object.values(characterData.speciesAllocations?.attributes || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
    const allocatedTraitsCount = (characterData.speciesAllocations?.traits || []).length;
    const allocatedFeaturesCount = (characterData.speciesAllocations?.features || []).length;
    const allocatedSPCount = Object.values(characterData.speciesAllocations?.skills || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);

    const pendingAttrs = bonusAttrPoints > 0 && allocatedAttrsCount < bonusAttrPoints;
    const pendingTraits = maxTraits > 0 && allocatedTraitsCount < maxTraits;
    const pendingFeats = maxFeats > 0 && allocatedFeaturesCount < maxFeats;
    const pendingSP = speciesSkillSP > 0 && allocatedSPCount < speciesSkillSP;

    const isComplete = !pendingAttrs && !pendingTraits && !pendingFeats && !pendingSP;
    const hasAllocations = bonusAttrPoints > 0 || maxTraits > 0 || maxFeats > 0 || speciesSkillSP > 0;

    return {
      bonusAttrPoints,
      allocatedAttrsCount,
      maxTraits,
      allocatedTraitsCount,
      maxFeats,
      allocatedFeaturesCount,
      speciesSkillSP,
      allocatedSPCount,
      hasAllocations,
      isComplete,
      hasPending: !isComplete
    };
  }, [selectedSpecies, characterData.speciesAllocations]);

  const occuAllocationMetrics = useMemo(() => {
    if (!selectedOccupation) return null;
    const profSkills = extractNameList(selectedOccupation.professional_skills || selectedOccupation.skills);
    const occuSP = parseInt(selectedOccupation.skill_points ?? (profSkills.length > 0 ? 20 : 0), 10);
    const maxTraits = parseInt(selectedOccupation.bonus_traits || selectedOccupation.bonus_features || 2, 10);
    const occFeatures = extractNameList(selectedOccupation.features || selectedOccupation.bonus_features);
    const maxFeats = parseInt(selectedOccupation.bonus_features || (occFeatures.length > 0 ? 1 : 0), 10);

    const allocatedSPCount = Object.values(characterData.occuAllocations?.skills || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
    const allocatedTraitsCount = (characterData.occuAllocations?.traits || []).length;
    const allocatedFeaturesCount = (characterData.occuAllocations?.features || []).length;

    const pendingSP = occuSP > 0 && allocatedSPCount < occuSP;
    const pendingTraits = maxTraits > 0 && allocatedTraitsCount < maxTraits;
    const pendingFeats = maxFeats > 0 && allocatedFeaturesCount < maxFeats;

    const isComplete = !pendingSP && !pendingTraits && !pendingFeats;

    return {
      occuSP,
      allocatedSPCount,
      maxTraits,
      allocatedTraitsCount,
      maxFeats,
      allocatedFeaturesCount,
      isComplete,
      hasPending: !isComplete
    };
  }, [selectedOccupation, characterData.occuAllocations]);

  const originAllocationMetrics = useMemo(() => {
    if (!selectedOrigin) return null;
    const socSkills = extractNameList(selectedOrigin.society_skills);
    const origSP = parseInt(selectedOrigin.skill_points ?? (socSkills.length > 0 ? 20 : 0), 10);
    const maxTraits = parseInt(selectedOrigin.bonus_traits || selectedOrigin.bonus_features || 2, 10);
    const origFeatures = extractNameList(selectedOrigin.features || selectedOrigin.bonus_features);
    const maxFeats = parseInt(selectedOrigin.bonus_features || 0, 10);

    const allocatedSPCount = Object.values(characterData.originAllocations?.skills || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
    const allocatedTraitsCount = (characterData.originAllocations?.traits || []).length;
    const allocatedFeaturesCount = (characterData.originAllocations?.features || []).length;

    const pendingSP = origSP > 0 && allocatedSPCount < origSP;
    const pendingTraits = maxTraits > 0 && allocatedTraitsCount < maxTraits;
    const pendingFeats = maxFeats > 0 && allocatedFeaturesCount < maxFeats;

    const isComplete = !pendingSP && !pendingTraits && !pendingFeats;

    return {
      origSP,
      allocatedSPCount,
      maxTraits,
      allocatedTraitsCount,
      maxFeats,
      allocatedFeaturesCount,
      isComplete,
      hasPending: !isComplete
    };
  }, [selectedOrigin, characterData.originAllocations]);

  const factionAllocationMetrics = useMemo(() => {
    const rawVal = characterData['char-faction'];
    if (!rawVal) return null;

    if (!selectedFaction) {
      // Independent or custom text faction with no formal catalog allocation pools
      return {
        facSP: 0,
        allocatedSPCount: 0,
        maxFeats: 0,
        allocatedFeaturesCount: 0,
        maxTraits: 0,
        allocatedTraitsCount: 0,
        isComplete: true,
        hasPending: false
      };
    }

    const pkgSkills = extractNameList(selectedFaction.skill_package || selectedFaction.skills);
    const facSP = parseInt(selectedFaction.skill_points || (pkgSkills.length > 0 ? 20 : 0), 10) || 0;
    const maxFeats = typeof selectedFaction.bonus_features === 'number'
      ? selectedFaction.bonus_features
      : (parseInt(selectedFaction.bonus_feature_choices || 0, 10) || 0);
    const factionTraits = extractNameList(selectedFaction.traits || selectedFaction.trait);
    const maxTraits = typeof selectedFaction.bonus_traits === 'number'
      ? selectedFaction.bonus_traits
      : (parseInt(selectedFaction.bonus_traits || 0, 10) || 0);

    const allocatedSPCount = Object.values(characterData.factionAllocations?.skills || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
    const allocatedFeaturesCount = (characterData.factionAllocations?.features || []).length;
    const allocatedTraitsCount = (characterData.factionAllocations?.traits || []).length;

    const pendingSP = facSP > 0 && allocatedSPCount < facSP;
    const pendingFeats = maxFeats > 0 && allocatedFeaturesCount < maxFeats;
    const pendingTraits = maxTraits > 0 && allocatedTraitsCount < maxTraits;

    const isComplete = !pendingSP && !pendingFeats && !pendingTraits;

    return {
      facSP,
      allocatedSPCount,
      maxFeats,
      allocatedFeaturesCount,
      maxTraits,
      allocatedTraitsCount,
      isComplete,
      hasPending: !isComplete
    };
  }, [selectedFaction, characterData['char-faction'], characterData.factionAllocations, factionBenefits]);

  const handleRemovePillarChoice = async (pillarKey) => {
    if (isSheetLocked) return;

    if (pillarKey === 'archetype') {
      const name = characterData['char-archetype'];
      if (!name) return;
      const ok = await showConfirm({
        title: 'Remove Archetype',
        message: `Are you sure you want to remove Archetype "${name}"? This will reset archetype attribute bonuses, signature traits, and allocated skills.`,
        danger: true,
        confirmLabel: 'Remove'
      });
      if (ok) {
        updateField('char-archetype', '');
      }
    } else if (pillarKey === 'species') {
      const name = characterData['char-species'];
      if (!name) return;
      const ok = await showConfirm({
        title: 'Remove Species',
        message: `Are you sure you want to remove Species "${name}"? This will reset species attribute adjustments, inherent traits, and species point allocations.`,
        danger: true,
        confirmLabel: 'Remove'
      });
      if (ok) {
        updateField('char-species', '');
      }
    } else if (pillarKey === 'occupation') {
      const name = characterData['char-occu'];
      const secName = characterData['char-secondary-occu'] || characterData['char-background-occu'] || characterData['char-occu-secondary'];
      if (!name) return;
      const secNotice = secName
        ? ` Removing your primary occupation will also automatically remove your background occupation ("${secName}") and reset occupational allocations.`
        : ' This will reset all occupational skill and trait allocations.';
      const ok = await showConfirm({
        title: 'Remove Occupation',
        message: `Are you sure you want to remove Occupation "${name}"?${secNotice}`,
        danger: true,
        confirmLabel: 'Remove'
      });
      if (ok) {
        updateField('char-occu', '');
        if (secName) {
          updateField('char-secondary-occu', '');
        }
      }
    } else if (pillarKey === 'secondary-occupation') {
      const secName = characterData['char-secondary-occu'] || characterData['char-background-occu'] || characterData['char-occu-secondary'];
      if (!secName) return;
      const ok = await showConfirm({
        title: 'Remove Background Occupation',
        message: `Are you sure you want to remove Background Occupation "${secName}"?`,
        danger: true,
        confirmLabel: 'Remove'
      });
      if (ok) {
        updateField('char-secondary-occu', '');
      }
    } else if (pillarKey === 'origin') {
      const name = characterData['char-origin'];
      const secName = characterData['char-secondary-origin'] || characterData['char-origin-secondary'];
      if (!name) return;
      const secNotice = secName
        ? ` Removing your primary origin will also automatically remove your secondary origin ("${secName}") and reset society skill allocations.`
        : ' This will reset all society skill and origin trait allocations.';
      const ok = await showConfirm({
        title: 'Remove Origin',
        message: `Are you sure you want to remove Origin "${name}"?${secNotice}`,
        danger: true,
        confirmLabel: 'Remove'
      });
      if (ok) {
        updateField('char-origin', '');
        if (secName) {
          updateField('char-secondary-origin', '');
        }
      }
    } else if (pillarKey === 'secondary-origin') {
      const secName = characterData['char-secondary-origin'] || characterData['char-origin-secondary'];
      if (!secName) return;
      const ok = await showConfirm({
        title: 'Remove Secondary Origin',
        message: `Are you sure you want to remove Secondary Origin "${secName}"?`,
        danger: true,
        confirmLabel: 'Remove'
      });
      if (ok) {
        updateField('char-secondary-origin', '');
      }
    } else if (pillarKey === 'faction') {
      const name = characterData['char-faction'];
      if (!name) return;
      const ok = await showConfirm({
        title: 'Remove Faction Allegiance',
        message: `Are you sure you want to remove Faction Allegiance "${name}"? This will reset faction skill package allocations and faction benefits.`,
        danger: true,
        confirmLabel: 'Remove'
      });
      if (ok) {
        updateField('char-faction', '');
      }
    }
  };

  const handleSpeciesChange = async (value) => {
    if (!value && characterData['char-species']) {
      await handleRemovePillarChoice('species');
      return;
    }
    delete userManualOverrideRef.current['char-species'];
    updateField('char-species', value);
  };

  const handleArchetypeChange = async (value) => {
    if (!value && characterData['char-archetype']) {
      await handleRemovePillarChoice('archetype');
      return;
    }
    updateField('char-archetype', value);
  };

  const handleOccupationChange = async (value) => {
    if (!value && characterData['char-occu']) {
      await handleRemovePillarChoice('occupation');
      return;
    }
    delete userManualOverrideRef.current['char-occu'];
    updateField('char-occu', value);
  };

  const handleOriginChange = async (value) => {
    if (!value && characterData['char-origin']) {
      await handleRemovePillarChoice('origin');
      return;
    }
    delete userManualOverrideRef.current['char-origin'];
    updateField('char-origin', value);
  };

  const handleFactionChange = async (value) => {
    if (!value && characterData['char-faction']) {
      await handleRemovePillarChoice('faction');
      return;
    }
    delete userManualOverrideRef.current['char-faction'];
    updateField('char-faction', value);
  };

  // ----------------------------------------------------------------------------------
  // MODERNIZED PILLAR CATALOG & DOSSIER SHARED HELPERS
  // ----------------------------------------------------------------------------------
  const THEME_CLASSES = {
    amber: {
      border: 'border-amber-500/40',
      borderActive: 'border-amber-400',
      bgBadge: 'bg-amber-950/80',
      textBadge: 'text-amber-300',
      borderBadge: 'border-amber-500/50',
      textAccent: 'text-amber-400',
      btnBg: 'bg-amber-600 hover:bg-amber-500 text-slate-950',
      cardBg: 'bg-slate-900/60 hover:bg-slate-900/90',
      cardActive: 'border-amber-400 bg-amber-950/30',
      subTabActive: 'bg-amber-950/90 text-amber-200 border-amber-500/70 shadow-sm ring-1 ring-amber-500/30'
    },
    cyan: {
      border: 'border-cyan-500/40',
      borderActive: 'border-cyan-400',
      bgBadge: 'bg-cyan-950/80',
      textBadge: 'text-cyan-300',
      borderBadge: 'border-cyan-500/50',
      textAccent: 'text-cyan-400',
      btnBg: 'bg-cyan-600 hover:bg-cyan-500 text-slate-950',
      cardBg: 'bg-slate-900/60 hover:bg-slate-900/90',
      cardActive: 'border-cyan-400 bg-cyan-950/30',
      subTabActive: 'bg-cyan-950/90 text-cyan-200 border-cyan-500/70 shadow-sm ring-1 ring-cyan-500/30'
    },
    sky: {
      border: 'border-sky-500/40',
      borderActive: 'border-sky-400',
      bgBadge: 'bg-sky-950/80',
      textBadge: 'text-sky-300',
      borderBadge: 'border-sky-500/50',
      textAccent: 'text-sky-400',
      btnBg: 'bg-sky-600 hover:bg-sky-500 text-slate-950',
      cardBg: 'bg-slate-900/60 hover:bg-slate-900/90',
      cardActive: 'border-sky-400 bg-sky-950/30',
      subTabActive: 'bg-sky-950/90 text-sky-200 border-sky-500/70 shadow-sm ring-1 ring-sky-500/30'
    },
    emerald: {
      border: 'border-emerald-500/40',
      borderActive: 'border-emerald-400',
      bgBadge: 'bg-emerald-950/80',
      textBadge: 'text-emerald-300',
      borderBadge: 'border-emerald-500/50',
      textAccent: 'text-emerald-400',
      btnBg: 'bg-emerald-600 hover:bg-emerald-500 text-slate-950',
      cardBg: 'bg-slate-900/60 hover:bg-slate-900/90',
      cardActive: 'border-emerald-400 bg-emerald-950/30',
      subTabActive: 'bg-emerald-950/90 text-emerald-200 border-emerald-500/70 shadow-sm ring-1 ring-emerald-500/30'
    },
    purple: {
      border: 'border-purple-500/40',
      borderActive: 'border-purple-400',
      bgBadge: 'bg-purple-950/80',
      textBadge: 'text-purple-300',
      borderBadge: 'border-purple-500/50',
      textAccent: 'text-purple-400',
      btnBg: 'bg-purple-600 hover:bg-purple-500 text-slate-950',
      cardBg: 'bg-slate-900/60 hover:bg-slate-900/90',
      cardActive: 'border-purple-400 bg-purple-950/30',
      subTabActive: 'bg-purple-950/90 text-purple-200 border-purple-500/70 shadow-sm ring-1 ring-purple-500/30'
    }
  };

  const renderPillarCatalogPicker = ({
    pillarKey,
    title,
    label,
    catalog,
    items,
    selectedValue,
    selectedId,
    onSelect,
    browsePath,
    categoryExtractor,
    filterExtractor,
    colorTheme = 'cyan',
    renderCardBadges,
    secondaryInfoExtractor
  }) => {
    const pickerTitle = title || label || '';
    const rawCatalog = Array.isArray(catalog) ? catalog : (Array.isArray(items) ? items : []);
    const currentSelected = selectedValue ?? selectedId ?? '';
    const extractor = categoryExtractor || filterExtractor || ((item) => item?.category || 'General');
    const badgeRenderer = renderCardBadges || secondaryInfoExtractor;

    const search = catalogSearch[pillarKey] || '';
    const filter = catalogFilter[pillarKey] || 'all';

    const categories = ['all', ...Array.from(new Set(rawCatalog.map(extractor).filter(Boolean)))];

    const filteredItems = rawCatalog.filter(item => {
      const name = (item.name || item.title || item.id || '').toLowerCase();
      const desc = (item.description || item.summary || item.core_concept || '').toLowerCase();
      const cat = (extractor(item) || '').toLowerCase();
      const searchMatch = !search || name.includes(search.toLowerCase()) || desc.includes(search.toLowerCase()) || cat.includes(search.toLowerCase());
      const filterMatch = filter === 'all' || extractor(item) === filter;
      return searchMatch && filterMatch;
    });

    const theme = THEME_CLASSES[colorTheme] || THEME_CLASSES.cyan;

    return (
      <div className={`p-3 bg-slate-950/85 rounded-xl border ${theme.border} space-y-3 shadow-inner`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${theme.bgBadge} ${theme.textBadge} border ${theme.borderBadge}`}>
              {pickerTitle} Catalog ({filteredItems.length})
            </span>
            <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
              Select an option below or filter by category
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setCatalogSearch(prev => ({ ...prev, [pillarKey]: e.target.value }))}
                placeholder={`Search ${pickerTitle.toLowerCase()}...`}
                className="bg-slate-900 border border-slate-700 focus:border-cyan-400 rounded-lg pl-8 pr-6 py-1 text-xs text-slate-200 outline-none font-mono w-40 sm:w-56"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setCatalogSearch(prev => ({ ...prev, [pillarKey]: '' }))}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {currentSelected && (
              <button
                type="button"
                onClick={() => setShowCatalog(prev => ({ ...prev, [pillarKey]: false }))}
                className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                title="Collapse catalog view"
              >
                Hide Catalog
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[10px] font-mono uppercase text-slate-500 flex items-center gap-1 mr-1">
              <Filter className="w-3 h-3" /> Filter:
            </span>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatalogFilter(prev => ({ ...prev, [pillarKey]: cat }))}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                  filter === cat
                    ? `${theme.bgBadge} ${theme.textBadge} border ${theme.borderBadge}`
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>
        )}

        {/* Catalog Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredItems.map(item => {
            const itemName = item.name || item.title || item.id;
            const isSelected = (currentSelected || '').toLowerCase() === itemName.toLowerCase();
            return (
              <div
                key={item.id || itemName}
                onClick={() => onSelect(item)}
                className={`p-2.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? `${theme.cardActive} shadow-sm`
                    : `${theme.cardBg} border-slate-800 hover:${theme.border}`
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-1.5">
                    <span className={`text-xs font-bold font-mono uppercase ${isSelected ? theme.textAccent : 'text-slate-200 group-hover:' + theme.textAccent} truncate`}>
                      {itemName}
                    </span>
                    {isSelected && (
                      <span className="px-1.5 py-0.2 rounded bg-emerald-950 border border-emerald-500 text-emerald-300 text-[9px] font-mono font-bold flex items-center gap-0.5 shrink-0">
                        <Check className="w-2.5 h-2.5" /> Selected
                      </span>
                    )}
                  </div>

                  {badgeRenderer && (
                    <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                      {badgeRenderer(item)}
                    </div>
                  )}

                  {(item.core_concept || item.summary || item.tactical_role || item.description) && (
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                      {item.core_concept || item.summary || item.tactical_role || item.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-800/80 shrink-0" onClick={e => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => onSelect(item)}
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-900/60 border border-emerald-500/80 text-emerald-200'
                        : `${theme.btnBg}`
                    }`}
                  >
                    {isSelected ? 'Active' : 'Select'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleInspectItem(item, browsePath, `${pickerTitle}: ${itemName}`)}
                    className="p-1 rounded text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
                    title={`Inspect full details for ${itemName}`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
          {filteredItems.length === 0 && (
            <div className="col-span-full p-4 text-center text-xs font-mono text-slate-500">
              No matching {pickerTitle.toLowerCase()} found for "{search}".
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderConsolidatedDossier = (pillarKey, label, children, item, browsePath, forceOpen = false) => {
    const isOpen = forceOpen || Boolean(showDossier[pillarKey]);
    return (
      <div className="bg-slate-900/40 rounded-xl border border-slate-800/80 overflow-hidden">
        <div
          onClick={() => toggleDossier(pillarKey)}
          className="flex items-center justify-between p-2.5 px-3 bg-slate-900/70 hover:bg-slate-900 transition-colors cursor-pointer select-none"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
              {label} Reference Folio & Specifications
            </span>
            <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
              (Lore, Inherent Traits & System Specs)
            </span>
          </div>

          <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
            {item && (
              <button
                type="button"
                onClick={() => handleInspectItem(item, browsePath, `${label}: ${item.name || item.title || item.id}`)}
                className="px-2.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-mono flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
                title="Open full database record in inspector"
              >
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                <span>Inspect Database Record</span>
              </button>
            )}

            {!forceOpen && (
              <button
                type="button"
                onClick={() => toggleDossier(pillarKey)}
                className="p-1 rounded text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {isOpen && (
          <div className="p-3.5 border-t border-slate-800/80 space-y-3 animate-in fade-in duration-150">
            {children}
          </div>
        )}
      </div>
    );
  };

  const renderPillarSubTabBar = ({
    pillarKey,
    themeColor,
    allocationsLabel = 'Point Allocations',
    allocationsIcon = '⚡',
    catalogCount = 0,
    isComplete = false
  }) => {
    const activeSubTab = getActiveSubTab(pillarKey);
    const theme = THEME_CLASSES[themeColor] || THEME_CLASSES.cyan;
    const fieldId = getFieldIdForPillar(pillarKey);
    const hasSelection = Boolean(characterData[fieldId]);

    const tabs = [
      {
        id: 'allocations',
        label: allocationsLabel,
        icon: allocationsIcon,
        badge: isComplete ? '✓ Ready' : (hasSelection ? 'Pending' : null),
        badgeClass: isComplete ? 'bg-emerald-950 border-emerald-500/60 text-emerald-300' : 'bg-amber-950 border-amber-500/60 text-amber-300'
      },
      {
        id: 'catalog',
        label: 'Catalog Browser',
        icon: '✨',
        count: catalogCount
      },
      {
        id: 'dossier',
        label: 'Folio & Specs',
        icon: '📖'
      }
    ];

    return (
      <div className="flex flex-wrap items-center justify-between gap-2 p-1.5 bg-slate-900/90 rounded-xl border border-slate-800 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5 max-w-full">
          {tabs.map(tab => {
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(pillarKey, tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer border shrink-0 ${
                  isActive
                    ? `${theme.subTabActive || theme.bgBadge + ' ' + theme.textBadge + ' ' + theme.borderBadge} shadow-sm`
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border-transparent'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className="text-[10px] opacity-75 font-normal">({tab.count})</span>
                )}
                {tab.badge && (
                  <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono border ${tab.badgeClass}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // ----------------------------------------------------------------------------------
  // RENDER: ARCHETYPE CARD / WORKBENCH
  // ----------------------------------------------------------------------------------
  const renderArchetypeSection = () => {
    const fieldId = 'char-archetype';
    const label = 'Archetype';
    const browsePath = 'archetypes';
    const val = characterData[fieldId] || '';
    const activeSubTab = getActiveSubTab('archetype');
    const essentialSkills = extractNameList(selectedArchetype?.essential_skills);
    const signatureTraits = extractNameList(selectedArchetype?.signature_traits || selectedArchetype?.traits || selectedArchetype?.signature_features);
    const recOccs = extractNameList(selectedArchetype?.recommended_occupations);
    const recOrigins = extractNameList(selectedArchetype?.recommended_origins);
    const recFactions = extractNameList(selectedArchetype?.recommended_factions);

    return (
      <div className="bg-slate-950/90 border border-amber-500/40 rounded-xl overflow-hidden transition-all shadow-none space-y-3 p-3">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🛡️</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-950/80 border border-amber-500/50 text-amber-300 shrink-0">
              {label}
            </span>
            {val ? (
              <span className="text-sm font-bold font-mono uppercase text-amber-400 truncate">
                {val}
              </span>
            ) : (
              <span className="text-xs font-mono text-slate-400 italic truncate">
                None Selected <span className="text-slate-600 hidden sm:inline">(Optional)</span>
              </span>
            )}
            {selectedArchetype?.sphere && val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • 80 CP Blueprint ({selectedArchetype.sphere})
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && (
              <div className="relative">
                <select
                  value={val}
                  onChange={(e) => {
                    handleArchetypeChange(e.target.value);
                    if (e.target.value) setSubTab('archetype', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-amber-400"
                  title="Quick select archetype from list"
                >
                  <option value="">-- Quick Select Archetype --</option>
                  {(() => {
                    const groups = {};
                    archetypesCatalog.forEach(a => {
                      const sphere = a.sphere || a.category || 'General';
                      if (!groups[sphere]) groups[sphere] = [];
                      groups[sphere].push(a);
                    });
                    return Object.entries(groups).map(([sphere, list]) => (
                      <optgroup key={sphere} label={sphere} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id}
                          </option>
                        ))}
                      </optgroup>
                    ));
                  })()}
                </select>
              </div>
            )}

            {!isSheetLocked && val && (
              <button
                type="button"
                onClick={() => handleRemovePillarChoice('archetype')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Archetype"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {selectedArchetype && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedArchetype, browsePath, `Archetype: ${selectedArchetype.name || selectedArchetype.title}`)}
                className="p-1 rounded text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                title="View entire archetype database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'archetype',
          themeColor: 'amber',
          allocationsLabel: 'Blueprint & Pre-build',
          allocationsIcon: '🛡️',
          catalogCount: archetypesCatalog.length,
          isComplete: Boolean(val)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Catalog Browser */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'archetype',
              title: 'Archetype',
              catalog: archetypesCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'amber',
              categoryExtractor: (item) => item.sphere || item.category || 'General',
              renderCardBadges: (item) => (
                <>
                  {item.sphere && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-950 border border-amber-600/40 text-amber-300 font-bold">
                      {item.sphere}
                    </span>
                  )}
                  {item.primary_attribute && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {item.primary_attribute} (+3) / {item.secondary_attribute} (+2)
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleArchetypeChange(item.name || item.id);
                setSubTab('archetype', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Allocations / Blueprint Workbench */}
          {activeSubTab === 'allocations' && (
            selectedArchetype ? (
              <div className="space-y-3">
                {/* Top Blueprint Banner & 80 CP Pre-build Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-gradient-to-r from-amber-950/30 to-slate-900/60 border border-amber-500/30 rounded-lg">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-amber-400/90 font-bold block">
                      Core Concept Blueprint
                    </span>
                    <p className="text-xs font-mono text-slate-300">
                      {selectedArchetype.core_concept || selectedArchetype.summary || selectedArchetype.tactical_role || 'Chassis Blueprint'}
                    </p>
                  </div>

                  {!isSheetLocked && applyArchetypeChassis && (
                    <button
                      type="button"
                      onClick={() => applyArchetypeChassis(selectedArchetype)}
                      className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all shadow cursor-pointer active:scale-95 flex items-center gap-1.5 shrink-0"
                      title="Apply 80 CP Archetype Pre-build: +3 Primary Attr, +2 Secondary Attr, Essential Skills & Signature Traits (1 CP)"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Apply 80 CP Pre-build</span>
                    </button>
                  )}
                </div>

                {/* Attributes Specification */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-slate-300 bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">Primary Attribute:</span>
                    <strong className="text-amber-300 text-sm">{selectedArchetype.primary_attribute || 'Strength'} (+3)</strong>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-slate-400">Secondary Attribute:</span>
                    <strong className="text-amber-300 text-sm">{selectedArchetype.secondary_attribute || 'Agility'} (+2)</strong>
                  </div>
                </div>

                {/* Essential Skills */}
                {essentialSkills.length > 0 && (
                  <div className="p-3 bg-slate-900/60 rounded-xl border border-amber-500/30 space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase text-amber-400 block">
                      Essential Skills (Rank 6 Blueprint Options & Selections):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {essentialSkills.map(skName => {
                        const status = getSkillTrainingStatus(skName, characterData);
                        return (
                          <span
                            key={skName}
                            className={`px-2.5 py-1 rounded text-xs font-mono border ${
                              status.isTrained
                                ? 'bg-amber-950/80 border-amber-500/70 text-amber-200 font-bold'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400'
                            }`}
                          >
                            {skName} {status.isTrained ? `[Rank ${status.rank}] ✓` : ''}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Signature Traits (1 CP) */}
                {signatureTraits.length > 0 && (
                  <div className="p-3 bg-slate-900/60 rounded-xl border border-amber-500/30 space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase text-amber-400 block">
                      Signature Traits (1 CP Each • Options & Selections):
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {signatureTraits.map(tName => {
                        const acquired = getFeatureAcquiredStatus(tName, characterData);
                        const info = formatSpeciesTrait(tName, selectedArchetype);
                        return (
                          <FolioTooltip
                            key={tName}
                            title={info.tooltip.title || tName}
                            badge="Signature Trait (1 CP)"
                            badgeColor="amber"
                            description={info.description || info.tooltip.description}
                            formula={info.mechanic ? `[${info.mechanic}]` : info.tooltip.formula}
                            rules={info.tooltip.rules}
                            showInfoIcon={false}
                          >
                            <div
                              className={`p-2.5 rounded-lg text-xs border flex flex-col gap-0.5 cursor-help transition-all ${
                                acquired
                                  ? 'bg-amber-950/60 border-amber-500/70 text-amber-100'
                                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 font-mono font-bold">
                                <span className={acquired ? 'text-amber-200' : 'text-slate-200'}>
                                  {info.name || tName}
                                </span>
                                <span className="text-[10px] text-amber-400 shrink-0">
                                  [1 CP] {acquired ? '✓' : ''}
                                </span>
                              </div>
                              {info.description && (
                                <p className="text-[11px] text-slate-300 font-sans leading-snug">
                                  {info.description}
                                </p>
                              )}
                              {info.mechanic && (
                                <p className="text-[10px] font-mono text-amber-300/90 leading-snug">
                                  [{info.mechanic}]
                                </p>
                              )}
                              {acquired && (
                                <SkillChoiceSelector
                                  item={info.canonical || { name: info.name || info.label, mechanic: info.mechanic }}
                                  itemType="trait"
                                  compact
                                />
                              )}
                            </div>
                          </FolioTooltip>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-amber-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🛡️</span>
                <h4 className="text-sm font-mono font-bold uppercase text-amber-300">No Archetype Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Archetypes provide an optional 80 CP core chassis blueprint, primary and secondary attribute allocations, essential skills, and 1 CP signature traits.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('archetype', 'catalog')}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Archetypes Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Dossier & Specifications */}
          {activeSubTab === 'dossier' && (
            selectedArchetype ? (
              renderConsolidatedDossier('archetype', 'Archetype', (
                <div className="space-y-3">
                  {/* Archetype Recommended Pathways Dossier */}
                  {(recOccs.length > 0 || recOrigins.length > 0 || recFactions.length > 0) && (
                    <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-400 tracking-wider">
                        <span>★</span> Recommended Pathways & Synergies
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recOccs.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-amber-900/40 space-y-1.5">
                            <span className="text-sky-400 font-bold uppercase block text-[10px]">Occupations:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOccs.map(occName => {
                                const rawOcc = characterData['char-occu'];
                                const occVal = typeof rawOcc === 'object' ? (rawOcc?.name || rawOcc?.title || '') : String(rawOcc || '');
                                const isCurrent = occVal.toLowerCase().includes(occName.toLowerCase());
                                return (
                                  <span
                                    key={occName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-sky-950 border-sky-500 text-sky-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {occName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOrigins.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-amber-900/40 space-y-1.5">
                            <span className="text-emerald-400 font-bold uppercase block text-[10px]">Origins:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOrigins.map(origName => {
                                const rawOrig = characterData['char-origin'];
                                const origVal = typeof rawOrig === 'object' ? (rawOrig?.name || rawOrig?.title || '') : String(rawOrig || '');
                                const isCurrent = origVal.toLowerCase().includes(origName.toLowerCase());
                                return (
                                  <span
                                    key={origName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {origName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recFactions.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-amber-900/40 space-y-1.5">
                            <span className="text-purple-400 font-bold uppercase block text-[10px]">Factions:</span>
                            <div className="flex flex-wrap gap-1">
                              {recFactions.map(facName => {
                                const rawFac = characterData['char-faction'];
                                const facVal = typeof rawFac === 'object' ? (rawFac?.name || rawFac?.title || '') : String(rawFac || '');
                                const isCurrent = facVal.toLowerCase().includes(facName.toLowerCase());
                                return (
                                  <span
                                    key={facName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-purple-950 border-purple-500 text-purple-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {facName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedArchetype.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedArchetype.description}
                    </p>
                  )}
                </div>
              ), selectedArchetype, browsePath, true)
            ) : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Archetype Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select an archetype to view recommended synergies, essential skills options, and tactical lore.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('archetype', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Open Archetype Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

  // ----------------------------------------------------------------------------------
  // RENDER: SPECIES CARD / WORKBENCH
  // ----------------------------------------------------------------------------------
  const renderSpeciesSection = () => {
    const fieldId = 'char-species';
    const label = 'Species';
    const browsePath = 'species';
    const val = characterData[fieldId] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('species');
    const inherentTraitsList = getInherentSpeciesTraits(selectedSpecies);
    const inherentFeatures = extractNameList(selectedSpecies?.inherent_features);
    const bonusFeatureChoices = extractNameList(selectedSpecies?.bonus_feature_choices || selectedSpecies?.recommended_features);
    const bonusTraitChoices = extractNameList(selectedSpecies?.bonus_trait_choices || selectedSpecies?.recommended_traits);
    const bonusSkillChoices = extractNameList(selectedSpecies?.bonus_skill_choices);
    const maxTraits = parseInt(selectedSpecies?.bonus_traits || (Array.isArray(selectedSpecies?.bonus_trait_choices) && selectedSpecies?.bonus_trait_choices.length > 0 ? 1 : 0), 10);
    const maxFeats = parseInt(selectedSpecies?.bonus_features || (Array.isArray(selectedSpecies?.bonus_feature_choices) && selectedSpecies?.bonus_feature_choices.length > 0 ? 1 : 0), 10);
    const attrMods = Array.isArray(selectedSpecies?.inherent_attribute_modifiers) ? selectedSpecies.inherent_attribute_modifiers : [];
    const skillBonuses = Array.isArray(selectedSpecies?.specific_skill_bonuses) ? selectedSpecies.specific_skill_bonuses : [];
    const speciesCost = economyBreakdown?.speciesCostBreakdown || (selectedSpecies ? calculateFullSpeciesCost?.(selectedSpecies, dbOptions) : null);
    const speciesSkillSP = parseInt(selectedSpecies?.bonus_skills || selectedSpecies?.bonus_skill_points || 0, 10);
    const recFactions = extractNameList(selectedSpecies?.recommended_factions);
    const recOrigins = extractNameList(selectedSpecies?.recommended_origins);
    const recOccs = extractNameList(selectedSpecies?.recommended_occupations);
    const keywordsList = selectedSpecies?.keywords ? String(selectedSpecies.keywords).split(/[,;\n]+/).map(k => k.trim()).filter(Boolean) : [];
    const negKeywordsList = selectedSpecies?.negative_keywords ? String(selectedSpecies.negative_keywords).split(/[,;\n]+/).map(k => k.trim()).filter(Boolean) : [];

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🧬</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 shrink-0">
              {label}
            </span>
            {val ? (
              <span className="text-sm font-bold font-mono uppercase text-cyan-400 truncate">
                {val}
              </span>
            ) : (
              <span className="text-xs font-mono text-slate-400/80 italic truncate">
                None Selected <span className="text-cyan-400 font-semibold hidden sm:inline">(Required)</span>
              </span>
            )}
            {speciesCost && speciesCost.totalCost > 0 && (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-950/80 border border-purple-500/50 text-purple-300 shrink-0">
                {speciesCost.totalCost} CP
              </span>
            )}
            {val && (
              speciesAllocationMetrics?.isComplete ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950 border border-emerald-500/60 text-emerald-300 flex items-center gap-1 shrink-0">
                  <Check className="w-3 h-3" /> Ready
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-950 border border-amber-500/60 text-amber-300 shrink-0">
                  Pending
                </span>
              )
            )}
            {selectedSpecies?.parent_species && val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • Lineage: {resolveSpeciesLineageName(selectedSpecies, dbData?.species_lineage || SPECIES_LINEAGES) || selectedSpecies.parent_species}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedSpecies?.name || selectedSpecies?.id || val}
                  onChange={(e) => {
                    handleSpeciesChange(e.target.value);
                    if (e.target.value) setSubTab('species', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-cyan-500/40 text-cyan-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-cyan-400"
                  title="Quick select species from list"
                >
                  <option value="">-- Quick Select Species --</option>
                  {(() => {
                    const groups = {};
                    speciesCatalog.forEach(s => {
                      const lin = resolveSpeciesLineageName(s, dbData?.species_lineage || SPECIES_LINEAGES) || s.parent_species || s.lineage || 'Independent Xenotypes';
                      if (!groups[lin]) groups[lin] = [];
                      groups[lin].push(s);
                    });
                    return Object.entries(groups).map(([lin, list]) => (
                      <optgroup key={lin} label={lin} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id} {item.type ? `(${formatSpeciesType(item.type).label})` : ''}
                          </option>
                        ))}
                      </optgroup>
                    ));
                  })()}
                </select>
              </div>
            )}

            {!isSheetLocked && val && (
              <button
                type="button"
                onClick={() => handleRemovePillarChoice('species')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Species"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-cyan-500 text-cyan-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedSpecies && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedSpecies, browsePath, `Species: ${selectedSpecies.name || selectedSpecies.title}`)}
                className="p-1 rounded text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                title="View entire species database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Species:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => handleSpeciesChange(e.target.value)}
              placeholder="Enter custom species name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'species',
          themeColor: 'cyan',
          allocationsLabel: 'Point Allocations',
          allocationsIcon: '⚡',
          catalogCount: speciesCatalog.length,
          isComplete: Boolean(speciesAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Species Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'species',
              title: 'Species',
              catalog: speciesCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'cyan',
              categoryExtractor: (item) => resolveSpeciesLineageName(item, dbData?.species_lineage || SPECIES_LINEAGES) || item.parent_species || item.lineage || 'Independent Xenotypes',
              renderCardBadges: (item) => (
                <>
                  {item.parent_species && (
                    <span className="px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-600/40 text-cyan-300 font-bold">
                      {resolveSpeciesLineageName(item, dbData?.species_lineage || SPECIES_LINEAGES) || item.parent_species}
                    </span>
                  )}
                  {item.type && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {formatSpeciesType(item.type).label}
                    </span>
                  )}
                  {item.size && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
                      Size {formatSpeciesSize(item.size).label}
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleSpeciesChange(item.name || item.id);
                setSubTab('species', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedSpecies ? (
              <div className="space-y-4">
                {/* Real-time Allocation Overview Bar */}
                {speciesAllocationMetrics?.hasAllocations && (
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-900/90 border border-cyan-500/30 font-mono text-xs">
                    <div className="flex items-center gap-1.5 text-cyan-300 font-bold uppercase">
                      <span>🧬</span>
                      <span>Species Allocations:</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      {speciesAllocationMetrics.bonusAttrPoints > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedAttrsCount >= speciesAllocationMetrics.bonusAttrPoints
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Attributes: {speciesAllocationMetrics.allocatedAttrsCount}/{speciesAllocationMetrics.bonusAttrPoints}
                        </span>
                      )}
                      {speciesAllocationMetrics.maxTraits > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedTraitsCount >= speciesAllocationMetrics.maxTraits
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Traits: {speciesAllocationMetrics.allocatedTraitsCount}/{speciesAllocationMetrics.maxTraits}
                        </span>
                      )}
                      {speciesAllocationMetrics.maxFeats > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedFeaturesCount >= speciesAllocationMetrics.maxFeats
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Features: {speciesAllocationMetrics.allocatedFeaturesCount}/{speciesAllocationMetrics.maxFeats}
                        </span>
                      )}
                      {speciesAllocationMetrics.speciesSkillSP > 0 && (
                        <span className={`px-2 py-0.5 rounded border ${
                          speciesAllocationMetrics.allocatedSPCount >= speciesAllocationMetrics.speciesSkillSP
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                            : 'bg-amber-950/80 border-amber-500 text-amber-300'
                        }`}>
                          Skills: {speciesAllocationMetrics.allocatedSPCount}/{speciesAllocationMetrics.speciesSkillSP} SP
                        </span>
                      )}
                      {speciesAllocationMetrics.isComplete && (
                        <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-200 font-bold flex items-center gap-1">
                          <Check className="w-3 h-3 text-emerald-400" /> Complete
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Interactive Species Allocation Suite Workbench */}
                {speciesAllocationMetrics?.hasAllocations ? (
                  <div className="space-y-4">
                    {/* Interactive Species Skill Choices Rank Pulldown */}
                    {speciesSkillSP > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <SkillPoolRankPulldown
                          title="Species Skill Point Pool"
                          categoryLabel="Species Skill"
                          maxSP={speciesSkillSP}
                          allocatedSkills={characterData.speciesAllocations?.skills || {}}
                          recommendedSkills={bonusSkillChoices}
                          allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                          onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('speciesAllocations', sName, newRank, delta, speciesSkillSP)}
                          onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('speciesAllocations', sName, 0, 0, speciesSkillSP)}
                          colorTheme="cyan"
                        />
                      </div>
                    )}

                    {/* Interactive Species Bonus Attribute Pool */}
                    {(selectedSpecies.bonus_attribute_points > 0 || selectedSpecies.bonus_attribute_choices > 0 || (Array.isArray(selectedSpecies.bonus_attribute_options) && selectedSpecies.bonus_attribute_options.length > 0)) && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <AttributePoolPulldown
                          title="Species Bonus Attribute Pool"
                          maxPoints={parseInt(selectedSpecies.bonus_attribute_points || selectedSpecies.bonus_attribute_choices || 1, 10)}
                          allocatedAttrs={characterData.speciesAllocations?.attributes || {}}
                          onAllocate={(attrId, delta) => allocatePoolAttribute && allocatePoolAttribute('speciesAllocations', attrId, delta, parseInt(selectedSpecies.bonus_attribute_points || selectedSpecies.bonus_attribute_choices || 1, 10))}
                          allowedOptions={selectedSpecies.bonus_attribute_options}
                          colorTheme="cyan"
                        />
                      </div>
                    )}

                    {/* Interactive Species Trait Choices Multiselect Pulldown */}
                    {maxTraits > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <TraitMultiselectPulldown
                          title="Species Trait Choices Pool"
                          categoryLabel="Species Trait"
                          maxSelectable={maxTraits}
                          selectedTraits={characterData.speciesAllocations?.traits || []}
                          recommendedTraits={bonusTraitChoices}
                          allTraits={allCanonicalAndDbTraits}
                          onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('speciesAllocations', tName, tObj, maxTraits)}
                          onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('speciesAllocations', tName)}
                          colorTheme="cyan"
                        />
                      </div>
                    )}

                    {/* Interactive Species Feature Choices Multiselect Pulldown */}
                    {maxFeats > 0 && (
                      <div className="bg-slate-900/60 p-3 rounded-xl border border-cyan-500/30">
                        <FeatureMultiselectPulldown
                          title="Species Feature Choices Pool"
                          categoryLabel="Species Feature"
                          maxSelectable={maxFeats}
                          selectedFeatures={characterData.speciesAllocations?.features || []}
                          recommendedFeatures={bonusFeatureChoices}
                          allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                          onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('speciesAllocations', fName, fObj, maxFeats)}
                          onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('speciesAllocations', fName)}
                          colorTheme="cyan"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/30 text-xs font-mono text-slate-300 space-y-2">
                    <div className="flex items-center gap-2 text-cyan-300 font-bold uppercase">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>All traits and features for {val} are inherent</span>
                    </div>
                    <p className="text-slate-400 font-sans">
                      This species profile does not require supplemental point allocation. All racial traits, size, movement modes, and attribute adjustments apply automatically.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubTab('species', 'dossier')}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded text-xs font-mono inline-flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View Species Folio & Specs</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-cyan-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🧬</span>
                <h4 className="text-sm font-mono font-bold uppercase text-cyan-300">No Species Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  A biological or synthetic species xenotype is required to establish your physical chassis, attribute baselines, and inherent abilities.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('species', 'catalog')}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Species Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedSpecies ? (
              renderConsolidatedDossier('species', 'Species', (
                <div className="space-y-3">
                  {/* Cost Breakdown */}
                  {speciesCost && (
                    <div className="bg-slate-900/80 p-3 rounded-lg border border-purple-500/30 text-[11px] font-mono space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-purple-300 font-bold uppercase flex items-center gap-1">
                          <span>🧬</span> Component Breakdown:
                        </span>
                        <span className="text-purple-200 font-bold px-2 py-0.5 rounded bg-purple-950/90 border border-purple-500/60">
                          Total: {speciesCost.totalCost} CP
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-slate-300">
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Type: <strong className="text-purple-300">{speciesCost.breakdown.typeBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Size: <strong className="text-purple-300">{speciesCost.breakdown.sizeBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Movement: <strong className="text-purple-300">{speciesCost.breakdown.movementBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Attributes: <strong className="text-purple-300">{speciesCost.breakdown.attributeBP >= 0 ? `+${speciesCost.breakdown.attributeBP}` : speciesCost.breakdown.attributeBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Skills: <strong className="text-purple-300">{speciesCost.breakdown.skillsBP} CP</strong>
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                          Traits: <strong className="text-purple-300">{speciesCost.breakdown.traitsBP} CP</strong>
                        </span>
                        {speciesCost.breakdown.featuresBP > 0 && (
                          <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                            Features: <strong className="text-purple-300">+{speciesCost.breakdown.featuresBP} CP</strong>
                          </span>
                        )}
                        {speciesCost.breakdown.disadvantagesRefund > 0 && (
                          <span className="px-2 py-0.5 rounded bg-red-950/40 border border-red-800/60 text-red-300">
                            Disadvantages: <strong>-{speciesCost.breakdown.disadvantagesRefund} CP</strong>
                          </span>
                        )}
                        {speciesCost.breakdown.stigmaRefund > 0 && (
                          <span className="px-2 py-0.5 rounded bg-red-950/40 border border-red-800/60 text-red-300">
                            Stigma: <strong>-{speciesCost.breakdown.stigmaRefund} CP</strong>
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Physiology Specs */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Lineage</span>
                      <strong className="text-cyan-300">{resolveSpeciesLineageName(selectedSpecies, dbData?.species_lineage || SPECIES_LINEAGES) || selectedSpecies.parent_species || 'Species'}</strong>
                    </div>
                    {selectedSpecies.type && (() => {
                      const info = formatSpeciesType(selectedSpecies.type);
                      return (
                        <div>
                          <span className="text-slate-500 block text-[10px]">Type</span>
                          <FolioTooltip
                            title={info.tooltip.title}
                            badge={info.tooltip.badge}
                            badgeColor="cyan"
                            description={info.tooltip.description}
                            rules={info.tooltip.rules}
                            cost={info.tooltip.cost}
                          >
                            <strong className="text-cyan-300 cursor-help hover:text-cyan-100 transition-colors">
                              {info.label}
                            </strong>
                          </FolioTooltip>
                        </div>
                      );
                    })()}
                    {selectedSpecies.size && (() => {
                      const info = formatSpeciesSize(selectedSpecies.size);
                      return (
                        <div>
                          <span className="text-slate-500 block text-[10px]">Size</span>
                          <FolioTooltip
                            title={info.tooltip.title}
                            badge={info.tooltip.badge}
                            badgeColor="purple"
                            description={info.tooltip.description}
                            rules={info.tooltip.rules}
                          >
                            <strong className="text-cyan-300 cursor-help hover:text-cyan-100 transition-colors">
                              {info.label}
                            </strong>
                          </FolioTooltip>
                        </div>
                      );
                    })()}
                    {selectedSpecies.movement && (() => {
                      const info = formatSpeciesMovement(selectedSpecies.movement);
                      return (
                        <div>
                          <span className="text-slate-500 block text-[10px]">Movement</span>
                          <FolioTooltip
                            title={info.tooltip.title}
                            badge={info.tooltip.badge}
                            badgeColor="amber"
                            description={info.tooltip.description}
                            rules={info.tooltip.rules}
                          >
                            <strong className="text-cyan-300 cursor-help hover:text-cyan-100 transition-colors">
                              {info.label}
                            </strong>
                          </FolioTooltip>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Inherent Attributes */}
                  {attrMods.length > 0 && (
                    <div className="text-xs font-mono space-y-1 bg-slate-900/40 p-3 rounded-lg border border-slate-800/60">
                      <span className="text-cyan-400 font-bold uppercase block text-[10px]">Inherent Attribute Adjustments:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {attrMods.map((m, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/50 text-cyan-200 font-bold">
                            {m.attribute}: {Number(m.bonus) > 0 ? `+${m.bonus}` : m.bonus}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Guaranteed Inherent Traits */}
                  {inherentTraitsList.length > 0 && (
                    <div className="text-xs font-mono space-y-1.5 bg-slate-900/40 p-3 rounded-lg border border-slate-800/60">
                      <span className="text-cyan-400 font-bold uppercase block text-[10px]">Inherent Guaranteed Traits:</span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {inherentTraitsList.map((traitItem, idx) => {
                          const info = formatSpeciesTrait(traitItem, selectedSpecies);
                          const badgeColor = info.category === 'Humanoid Special Ability'
                            ? 'purple'
                            : info.category === 'Special Ability'
                            ? 'amber'
                            : 'cyan';
                          return (
                            <FolioTooltip
                              key={idx}
                              title={info.tooltip.title}
                              badge={info.tooltip.badge}
                              badgeColor={badgeColor}
                              description={info.tooltip.description}
                              formula={info.tooltip.formula}
                              rules={info.tooltip.rules}
                              cost={info.tooltip.cost}
                            >
                              <div className="p-2.5 rounded-lg bg-cyan-950/50 border border-cyan-500/50 text-cyan-100 flex flex-col gap-0.5 cursor-help hover:border-cyan-300 hover:bg-cyan-900/40 transition-all select-none">
                                <div className="flex items-center gap-1.5 font-semibold">
                                  <span>🧬</span>
                                  <span>{info.label} ✓</span>
                                </div>
                                {info.description && (
                                  <p className="text-[11px] text-slate-300 font-sans leading-snug pl-5">
                                    {info.description}
                                  </p>
                                )}
                                {info.mechanic && (
                                  <p className="text-[10px] font-mono text-cyan-300/90 leading-snug pl-5">
                                    [{info.mechanic}]
                                  </p>
                                )}
                                <div className="pl-5">
                                  <SkillChoiceSelector
                                    item={info.canonical || { name: info.name || info.label, mechanic: info.mechanic }}
                                    itemType="trait"
                                    compact
                                  />
                                </div>
                              </div>
                            </FolioTooltip>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Skill Bonuses */}
                  {skillBonuses.length > 0 && (
                    <div className="text-xs font-mono space-y-1 bg-slate-900/40 p-3 rounded-lg border border-slate-800/60">
                      <span className="text-cyan-400 font-bold uppercase block text-[10px]">Specific Skill Bonuses:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {skillBonuses.map((sb, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded bg-slate-900 border border-cyan-900/60 text-cyan-300">
                            {sb.skill}: +{sb.bonus}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Species Recommended Cultural Pathways & Guidance Directives */}
                  {(recFactions.length > 0 || recOrigins.length > 0 || recOccs.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-cyan-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recFactions.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
                            <span className="text-purple-400 font-bold uppercase block text-[10px]">Factions:</span>
                            <div className="flex flex-wrap gap-1">
                              {recFactions.map(facName => {
                                const rawFac = characterData['char-faction'];
                                const facVal = typeof rawFac === 'object' ? (rawFac?.name || rawFac?.title || '') : String(rawFac || '');
                                const isCurrent = facVal.toLowerCase().includes(facName.toLowerCase());
                                return (
                                  <span
                                    key={facName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-purple-950 border-purple-500 text-purple-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {facName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOrigins.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
                            <span className="text-emerald-400 font-bold uppercase block text-[10px]">Origins:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOrigins.map(origName => {
                                const rawOrig = characterData['char-origin'];
                                const origVal = typeof rawOrig === 'object' ? (rawOrig?.name || rawOrig?.title || '') : String(rawOrig || '');
                                const isCurrent = origVal.toLowerCase().includes(origName.toLowerCase());
                                return (
                                  <span
                                    key={origName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {origName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOccs.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
                            <span className="text-sky-400 font-bold uppercase block text-[10px]">Occupations:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOccs.map(occName => {
                                const rawOcc = characterData['char-occu'];
                                const occVal = typeof rawOcc === 'object' ? (rawOcc?.name || rawOcc?.title || '') : String(rawOcc || '');
                                const isCurrent = occVal.toLowerCase().includes(occName.toLowerCase());
                                return (
                                  <span
                                    key={occName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-sky-950 border-sky-500 text-sky-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {occName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Keywords & Railguards */}
                      {(keywordsList.length > 0 || negKeywordsList.length > 0) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5 border-t border-slate-800/60 text-[10px] font-mono">
                          {keywordsList.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-purple-400 font-bold uppercase block">Guidance Directives:</span>
                              <div className="flex flex-wrap gap-1">
                                {keywordsList.map(kw => (
                                  <span key={kw} className="px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-200">
                                    #{kw}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {negKeywordsList.length > 0 && (
                            <div className="space-y-1">
                              <span className="text-rose-400 font-bold uppercase block">Negative Railguards:</span>
                              <div className="flex flex-wrap gap-1">
                                {negKeywordsList.map(kw => (
                                  <span key={kw} className="px-1.5 py-0.5 rounded bg-rose-950/60 border border-rose-500/30 text-rose-200">
                                    🚫 #{kw}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {selectedSpecies.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedSpecies.description}
                    </p>
                  )}
                </div>
              ), selectedSpecies, browsePath, true)
            ) : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Species Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select a species to view its physiological folio, inherent traits, and component cost breakdown.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('species', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Open Species Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

  // ----------------------------------------------------------------------------------
  // RENDER: OCCUPATION CARD / WORKBENCH
  // ----------------------------------------------------------------------------------
  const renderOccupationSection = () => {
    const fieldId = 'char-occu';
    const label = 'Occupation';
    const browsePath = 'occupations';
    const val = characterData[fieldId] || '';
    const secOccVal = characterData['char-secondary-occu'] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('occupation');
    const profSkills = extractNameList(selectedOccupation?.professional_skills || selectedOccupation?.skills);

    const commonTraitNames = COMMON_OCCUPATIONAL_TRAITS.map(t => t.name);
    const primaryOccTraits = extractNameList(selectedOccupation?.traits || selectedOccupation?.trait);
    const secondaryOccTraits = extractNameList(selectedSecondaryOccupation?.traits || selectedSecondaryOccupation?.trait);
    const occTraits = Array.from(new Set([...primaryOccTraits, ...commonTraitNames, ...secondaryOccTraits]));
    const occFeatures = extractNameList(selectedOccupation?.features || selectedOccupation?.bonus_features);
    const occMaxFeats = parseInt(selectedOccupation?.bonus_features || (occFeatures.length > 0 ? 1 : 0), 10);
    const occuSP = parseInt(selectedOccupation?.skill_points ?? (profSkills.length > 0 ? 20 : 0), 10);
    const occMaxTraits = parseInt(selectedOccupation?.bonus_traits || selectedOccupation?.bonus_features || 2, 10);

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-sky-500/40 shadow-[0_0_10px_rgba(14,165,233,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🛠️</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-sky-950/80 border border-sky-500/50 text-sky-300 shrink-0">
              {label}
            </span>
            {val ? (
              <div className="flex items-center gap-1.5 truncate">
                <span className="text-sm font-bold font-mono uppercase text-sky-400 truncate">
                  {val}
                </span>
                {secOccVal && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-sky-400/80 bg-sky-950/40 px-1.5 py-0.5 rounded border border-sky-800/40">
                    <span>(+ {secOccVal})</span>
                    {!isSheetLocked && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemovePillarChoice('secondary-occupation');
                        }}
                        className="hover:text-red-400 p-0.5 rounded transition-colors cursor-pointer"
                        title="Remove Background Occupation"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-xs font-mono text-slate-400/80 italic truncate">
                None Selected <span className="text-cyan-400 font-semibold hidden sm:inline">(Required)</span>
              </span>
            )}
            {val && (
              occuAllocationMetrics?.isComplete ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950 border border-emerald-500/60 text-emerald-300 flex items-center gap-1 shrink-0">
                  <Check className="w-3 h-3" /> Ready
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-950 border border-amber-500/60 text-amber-300 shrink-0">
                  Pending
                </span>
              )
            )}
            {val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • {selectedOccupation?.skill_points ? `${selectedOccupation.skill_points} SP Pool` : 'Career'}
                {selectedOccupation?.tech_level !== undefined ? ` (TL ${selectedOccupation.tech_level})` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedOccupation?.name || selectedOccupation?.id || val}
                  onChange={(e) => {
                    handleOccupationChange(e.target.value);
                    if (e.target.value) setSubTab('occupation', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-sky-500/40 text-sky-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-sky-400"
                  title="Quick select occupation from list"
                >
                  <option value="">-- Quick Select Occupation --</option>
                  {(() => {
                    const groups = {};
                    occupationsCatalog.forEach(o => {
                      const f = o.field || o.category_type || (o.tech_level !== undefined ? `Tech Level ${o.tech_level}` : 'General Careers');
                      if (!groups[f]) groups[f] = [];
                      groups[f].push(o);
                    });
                    return Object.entries(groups).map(([grp, list]) => (
                      <optgroup key={grp} label={grp} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id} {item.tech_level !== undefined ? `(TL ${item.tech_level})` : ''}
                          </option>
                        ))}
                      </optgroup>
                    ));
                  })()}
                </select>
              </div>
            )}

            {!isSheetLocked && val && (
              <button
                type="button"
                onClick={() => handleRemovePillarChoice('occupation')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Occupation"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-sky-500 text-sky-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedOccupation && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedOccupation, browsePath, `Occupation: ${selectedOccupation.name || selectedOccupation.title}`)}
                className="p-1 rounded text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
                title="View entire occupation database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Occupation:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => updateField(fieldId, e.target.value)}
              placeholder="Enter custom occupation name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-sky-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'occupation',
          themeColor: 'sky',
          allocationsLabel: 'Career & Skills',
          allocationsIcon: '🛠️',
          catalogCount: occupationsCatalog.length,
          isComplete: Boolean(occuAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Occupation Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'occupation',
              title: 'Occupation',
              catalog: occupationsCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'sky',
              categoryExtractor: (item) => item.field || item.category_type || (item.tech_level !== undefined ? `Tech Level ${item.tech_level}` : 'General Careers'),
              renderCardBadges: (item) => (
                <>
                  {item.field && (
                    <span className="px-1.5 py-0.5 rounded bg-sky-950 border border-sky-600/40 text-sky-300 font-bold">
                      {item.field}
                    </span>
                  )}
                  {item.tech_level !== undefined && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      TL {item.tech_level}
                    </span>
                  )}
                  {item.skill_points && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-sky-300">
                      {item.skill_points} SP
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleOccupationChange(item.name || item.id);
                setSubTab('occupation', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedOccupation ? (
              <div className="space-y-4">
                {/* Background Occupation Sub-Bar */}
                <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-500/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-mono font-bold uppercase text-sky-300 shrink-0">
                      Background Career / Dual Training:
                    </span>
                    {secOccVal ? (
                      <span className="text-xs font-bold text-white truncate">
                        {secOccVal}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 italic truncate">
                        None (Optional: grants additional career training via Background Trait)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                    {!isSheetLocked && onOpenSelectorModal && (
                      <button
                        type="button"
                        onClick={() => onOpenSelectorModal('char-secondary-occu', 'Background Occupation', 'occupations')}
                        className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase border bg-slate-900 hover:bg-slate-800 border-slate-700 text-sky-300 hover:text-sky-100 cursor-pointer"
                      >
                        {secOccVal ? 'Change Background' : '+ Add Background'}
                      </button>
                    )}
                    {!isSheetLocked && secOccVal && (
                      <button
                        type="button"
                        onClick={() => handleRemovePillarChoice('secondary-occupation')}
                        className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                        title="Remove Background Occupation"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Professional Skill Package Pool */}
                {profSkills.length > 0 && occuSP > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-500/30">
                    <SkillPoolRankPulldown
                      title="Professional Skill Package Pool"
                      subtitle="Max Rank 11 • Recommended: Rank 6"
                      categoryLabel="Professional Skill"
                      maxSP={occuSP}
                      allocatedSkills={characterData.occuAllocations?.skills || {}}
                      recommendedSkills={profSkills}
                      allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                      onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('occuAllocations', sName, newRank, delta, occuSP)}
                      onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('occuAllocations', sName, 0, 0, occuSP)}
                      colorTheme="sky"
                    />
                  </div>
                )}

                {/* Career Traits Pool */}
                <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-500/30">
                  <TraitMultiselectPulldown
                    title={`Occupation Career Traits Pool${secOccVal ? ' (Combined with Background)' : ''}`}
                    categoryLabel="Occupational Trait"
                    maxSelectable={occMaxTraits}
                    selectedTraits={characterData.occuAllocations?.traits || []}
                    recommendedTraits={occTraits}
                    allTraits={[
                      ...(selectedOccupation?.traits_detail || []),
                      ...(selectedSecondaryOccupation?.traits_detail || []),
                      ...COMMON_OCCUPATIONAL_TRAITS,
                      ...allCanonicalAndDbTraits
                    ]}
                    onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('occuAllocations', tName, tObj, occMaxTraits)}
                    onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('occuAllocations', tName)}
                    colorTheme="sky"
                  />
                </div>

                {/* Feature Choices Pool */}
                {occFeatures.length > 0 && occMaxFeats > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-sky-500/30">
                    <FeatureMultiselectPulldown
                      title="Occupation Feature Choices Pool (0 CP Supplemental)"
                      categoryLabel="Occupation Feature"
                      maxSelectable={occMaxFeats}
                      selectedFeatures={characterData.occuAllocations?.features || []}
                      recommendedFeatures={occFeatures}
                      allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                      onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('occuAllocations', fName, fObj, occMaxFeats)}
                      onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('occuAllocations', fName)}
                      colorTheme="sky"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-sky-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🛠️</span>
                <h4 className="text-sm font-mono font-bold uppercase text-sky-300">No Occupation Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Choose a primary career to establish your professional skills package, specialized training, and career traits.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('occupation', 'catalog')}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Occupations Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedOccupation ? (() => {
              const recSpecies = Array.isArray(selectedOccupation.recommended_species) ? selectedOccupation.recommended_species : [];
              const recFactions = Array.isArray(selectedOccupation.recommended_factions) ? selectedOccupation.recommended_factions : [];
              const recOrigins = Array.isArray(selectedOccupation.recommended_origins) ? selectedOccupation.recommended_origins : [];
              const keywordsList = selectedOccupation.keywords ? String(selectedOccupation.keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];
              const negKeywordsList = selectedOccupation.negative_keywords ? String(selectedOccupation.negative_keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];

              return renderConsolidatedDossier('occupation', 'Occupation', (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Skill Points Pool</span>
                      <strong className="text-sky-300">{selectedOccupation.skill_points || 20} SP</strong>
                    </div>
                    {selectedOccupation.tech_level !== undefined && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Tech Level</span>
                        <strong className="text-sky-300">TL {selectedOccupation.tech_level}</strong>
                      </div>
                    )}
                    {selectedOccupation.field && (
                      <div className="col-span-2">
                        <span className="text-slate-500 block text-[10px]">Professional Field</span>
                        <strong className="text-slate-200">{selectedOccupation.field}</strong>
                      </div>
                    )}
                  </div>

                  {selectedOccupation.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedOccupation.description}
                    </p>
                  )}

                  {/* Occupation Recommended Cultural Pathways & Guidance Directives */}
                  {(recSpecies.length > 0 || recFactions.length > 0 || recOrigins.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-sky-950/20 border border-sky-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-sky-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-sky-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recSpecies.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
                            <span className="text-cyan-400 font-bold uppercase block text-[10px]">Species:</span>
                            <div className="flex flex-wrap gap-1">
                              {recSpecies.map(spName => {
                                const rawSp = characterData['char-species'];
                                const spVal = typeof rawSp === 'object' ? (rawSp?.name || rawSp?.title || '') : String(rawSp || '');
                                const isCurrent = spVal.toLowerCase().includes(spName.toLowerCase()) || spName.toLowerCase().includes(spVal.toLowerCase());
                                return (
                                  <span
                                    key={spName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-cyan-950 border-cyan-500 text-cyan-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {spName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recFactions.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
                            <span className="text-purple-400 font-bold uppercase block text-[10px]">Factions:</span>
                            <div className="flex flex-wrap gap-1">
                              {recFactions.map(facName => {
                                const rawFac = characterData['char-faction'];
                                const facVal = typeof rawFac === 'object' ? (rawFac?.name || rawFac?.title || '') : String(rawFac || '');
                                const isCurrent = facVal.toLowerCase().includes(facName.toLowerCase());
                                return (
                                  <span
                                    key={facName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-purple-950 border-purple-500 text-purple-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {facName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOrigins.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-sky-900/40 space-y-1.5">
                            <span className="text-emerald-400 font-bold uppercase block text-[10px]">Origins:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOrigins.map(origName => {
                                const rawOrig = characterData['char-origin'];
                                const origVal = typeof rawOrig === 'object' ? (rawOrig?.name || rawOrig?.title || '') : String(rawOrig || '');
                                const isCurrent = origVal.toLowerCase().includes(origName.toLowerCase());
                                return (
                                  <span
                                    key={origName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {origName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Keywords / Directives */}
                      {keywordsList.length > 0 && (
                        <div className="bg-slate-950/70 p-2.5 rounded border border-sky-900/40 space-y-1.5">
                          <span className="text-sky-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                            <span>✦</span> Guidance Directives (Vocational & Aesthetic Prompt Cues):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {keywordsList.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-950/60 border border-sky-800/40 text-sky-300"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Negative Keywords / Railguards */}
                      {negKeywordsList.length > 0 && (
                        <div className="bg-slate-950/70 p-2.5 rounded border border-rose-900/40 space-y-1.5">
                          <span className="text-rose-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                            <span>🚫</span> Lore Guardrails (Avoid Incongruous Tropes):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {negKeywordsList.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-950/40 border border-rose-900/40 text-rose-300"
                              >
                                🚫 #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ), selectedOccupation, browsePath, true);
            })() : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Occupation Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select an occupation to view professional specs, duties, and skill package details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('occupation', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>Open Occupation Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

  // ----------------------------------------------------------------------------------
  // RENDER: ORIGIN CARD / WORKBENCH
  // ----------------------------------------------------------------------------------
  const renderOriginSection = () => {
    const fieldId = 'char-origin';
    const label = 'Origin';
    const browsePath = 'origins';
    const val = characterData[fieldId] || '';
    const secVal = characterData['char-secondary-origin'] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('origin');

    const socSkills = Array.from(new Set([
      ...extractNameList(selectedOrigin?.society_skills),
      ...extractNameList(selectedSecondaryOrigin?.society_skills)
    ]));

    const origTraits = Array.from(new Set([
      ...extractNameList(selectedOrigin?.traits || selectedOrigin?.trait),
      ...extractNameList(selectedSecondaryOrigin?.traits || selectedSecondaryOrigin?.trait)
    ]));

    const origFeatures = Array.from(new Set([
      ...extractNameList(selectedOrigin?.features || selectedOrigin?.bonus_features),
      ...extractNameList(selectedSecondaryOrigin?.features || selectedSecondaryOrigin?.bonus_features)
    ]));

    const origSP = parseInt(selectedOrigin?.skill_points ?? (socSkills.length > 0 ? 20 : 0), 10);
    const maxOrigTraits = parseInt(selectedOrigin?.bonus_traits || selectedOrigin?.bonus_features || 2, 10);
    const origMaxFeats = parseInt(selectedOrigin?.bonus_features || 0, 10);

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🌍</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 shrink-0">
              {label}
            </span>
            {val ? (
              <div className="flex items-center gap-1.5 truncate">
                <span className="text-sm font-bold font-mono uppercase text-emerald-400 truncate">
                  {val}
                </span>
                {secVal && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400/80 bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-800/40">
                    <span>(+ {secVal})</span>
                    {!isSheetLocked && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemovePillarChoice('secondary-origin');
                        }}
                        className="hover:text-red-400 p-0.5 rounded transition-colors cursor-pointer"
                        title="Remove Secondary Origin"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-xs font-mono text-slate-400/80 italic truncate">
                None Selected <span className="text-cyan-400 font-semibold hidden sm:inline">(Required)</span>
              </span>
            )}
            {val && (
              originAllocationMetrics?.isComplete ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950 border border-emerald-500/60 text-emerald-300 flex items-center gap-1 shrink-0">
                  <Check className="w-3 h-3" /> Ready
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-950 border border-amber-500/60 text-amber-300 shrink-0">
                  Pending
                </span>
              )
            )}
            {val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • {selectedOrigin?.skill_points ? `${selectedOrigin.skill_points} SP Society Pool` : 'Homeworld'}
                {selectedOrigin?.environment_type ? ` (${selectedOrigin.environment_type})` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedOrigin?.name || selectedOrigin?.id || val}
                  onChange={(e) => {
                    handleOriginChange(e.target.value);
                    if (e.target.value) setSubTab('origin', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-emerald-400"
                  title="Quick select origin from list"
                >
                  <option value="">-- Quick Select Origin --</option>
                  {(() => {
                    const groups = {};
                    originsCatalog.forEach(o => {
                      const hab = o.habitat || o.origin_type || o.environment_type || 'Homeworlds';
                      if (!groups[hab]) groups[hab] = [];
                      groups[hab].push(o);
                    });
                    return Object.entries(groups).map(([grp, list]) => (
                      <optgroup key={grp} label={grp} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id} {item.habitat ? `(${item.habitat})` : ''}
                          </option>
                        ))}
                      </optgroup>
                    ));
                  })()}
                </select>
              </div>
            )}

            {!isSheetLocked && val && (
              <button
                type="button"
                onClick={() => handleRemovePillarChoice('origin')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Origin"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-emerald-500 text-emerald-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedOrigin && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedOrigin, browsePath, `Origin: ${selectedOrigin.name || selectedOrigin.title}`)}
                className="p-1 rounded text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
                title="View entire origin database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Origin:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => updateField(fieldId, e.target.value)}
              placeholder="Enter custom origin homeworld name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-emerald-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'origin',
          themeColor: 'emerald',
          allocationsLabel: 'Homeworld & Society',
          allocationsIcon: '🌍',
          catalogCount: originsCatalog.length,
          isComplete: Boolean(originAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Origin Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'origin',
              title: 'Origin',
              catalog: originsCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'emerald',
              categoryExtractor: (item) => item.environment_type || item.habitat || item.origin_type || 'Homeworlds',
              renderCardBadges: (item) => (
                <>
                  {(item.environment_type || item.habitat) && (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-600/40 text-emerald-300 font-bold">
                      {item.environment_type || item.habitat}
                    </span>
                  )}
                  {item.gravity_baseline && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {item.gravity_baseline}
                    </span>
                  )}
                  {item.skill_points && (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-emerald-300">
                      {item.skill_points} SP
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleOriginChange(item.name || item.id);
                setSubTab('origin', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedOrigin ? (
              <div className="space-y-4">
                {/* Secondary Origin Sub-Bar */}
                <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-mono font-bold uppercase text-emerald-300 shrink-0">
                      Secondary Origin / Diaspora:
                    </span>
                    {secVal ? (
                      <span className="text-xs font-bold text-white truncate">
                        {secVal}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 italic truncate">
                        None (Optional: expands society skill & trait choices without extra points)
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                    {!isSheetLocked && onOpenSelectorModal && (
                      <button
                        type="button"
                        onClick={() => onOpenSelectorModal('char-secondary-origin', 'Secondary Origin', 'origins')}
                        className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase border bg-slate-900 hover:bg-slate-800 border-slate-700 text-emerald-300 hover:text-emerald-100 cursor-pointer"
                      >
                        {secVal ? 'Change Secondary' : '+ Add Secondary'}
                      </button>
                    )}
                    {!isSheetLocked && secVal && (
                      <button
                        type="button"
                        onClick={() => handleRemovePillarChoice('secondary-origin')}
                        className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                        title="Remove Secondary Origin"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Society Skills Pool */}
                {socSkills.length > 0 && origSP > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-500/30">
                    <SkillPoolRankPulldown
                      title={`Society Skill Point Pool${secVal ? ' (Combined)' : ''}`}
                      categoryLabel="Society Skill"
                      maxSP={origSP}
                      allocatedSkills={characterData.originAllocations?.skills || {}}
                      recommendedSkills={socSkills}
                      allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                      onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('originAllocations', sName, newRank, delta, origSP)}
                      onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('originAllocations', sName, 0, 0, origSP)}
                      colorTheme="emerald"
                    />
                  </div>
                )}

                {/* Homeworld Traits Pool */}
                <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-500/30">
                  <TraitMultiselectPulldown
                    title={`Origin Homeworld Traits Pool${secVal ? ' (Combined)' : ''}`}
                    categoryLabel="Origin Trait"
                    maxSelectable={maxOrigTraits}
                    selectedTraits={characterData.originAllocations?.traits || []}
                    recommendedTraits={origTraits}
                    allTraits={[
                      ...(selectedOrigin?.traits_detail || []),
                      ...(selectedSecondaryOrigin?.traits_detail || []),
                      ...allCanonicalAndDbTraits
                    ]}
                    onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('originAllocations', tName, tObj, maxOrigTraits)}
                    onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('originAllocations', tName)}
                    colorTheme="emerald"
                    allowExtraWithCpCost={true}
                    extraCpCost={1}
                    subtitle="2 Free Traits • +1 CP each for additional"
                  />
                </div>

                {/* Bonus Features Pool */}
                {origFeatures.length > 0 && origMaxFeats > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-emerald-500/30">
                    <FeatureMultiselectPulldown
                      title="Origin Bonus Features"
                      categoryLabel="Origin Feature"
                      maxSelectable={origMaxFeats}
                      selectedFeatures={characterData.originAllocations?.features || []}
                      recommendedFeatures={origFeatures}
                      allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                      onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('originAllocations', fName, fObj, origMaxFeats)}
                      onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('originAllocations', fName)}
                      colorTheme="emerald"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-emerald-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🌍</span>
                <h4 className="text-sm font-mono font-bold uppercase text-emerald-300">No Origin Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select your persona's homeworld or environment to configure society skills, cultural traits, and gravity adaptation.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('origin', 'catalog')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Origins Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedOrigin ? (() => {
              const recSpecies = Array.isArray(selectedOrigin.recommended_species) ? selectedOrigin.recommended_species : [];
              const recFactions = Array.isArray(selectedOrigin.recommended_factions) ? selectedOrigin.recommended_factions : [];
              const recOccs = Array.isArray(selectedOrigin.recommended_occupations) ? selectedOrigin.recommended_occupations : [];
              const keywordsList = selectedOrigin.keywords ? String(selectedOrigin.keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];
              const negKeywordsList = selectedOrigin.negative_keywords ? String(selectedOrigin.negative_keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];

              return renderConsolidatedDossier('origin', 'Origin', (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Society Skill Points</span>
                      <strong className="text-emerald-300">{selectedOrigin.skill_points || 20} SP</strong>
                    </div>
                    {selectedOrigin.habitat && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Habitat</span>
                        <strong className="text-emerald-300">{selectedOrigin.habitat}</strong>
                      </div>
                    )}
                    {selectedOrigin.environment_type && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Environment</span>
                        <strong className="text-slate-200">{selectedOrigin.environment_type}</strong>
                      </div>
                    )}
                    {selectedOrigin.gravity_baseline && (
                      <div>
                        <span className="text-slate-500 block text-[10px]">Gravity Baseline</span>
                        <strong className="text-slate-200">{selectedOrigin.gravity_baseline}</strong>
                      </div>
                    )}
                  </div>

                  {selectedOrigin.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedOrigin.description}
                    </p>
                  )}

                  {/* Origin Recommended Cultural Pathways & Guidance Directives */}
                  {(recSpecies.length > 0 || recFactions.length > 0 || recOccs.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-emerald-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-emerald-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recSpecies.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
                            <span className="text-cyan-400 font-bold uppercase block text-[10px]">Species:</span>
                            <div className="flex flex-wrap gap-1">
                              {recSpecies.map(spName => {
                                const rawSp = characterData['char-species'];
                                const spVal = typeof rawSp === 'object' ? (rawSp?.name || rawSp?.title || '') : String(rawSp || '');
                                const isCurrent = spVal.toLowerCase().includes(spName.toLowerCase()) || spName.toLowerCase().includes(spVal.toLowerCase());
                                return (
                                  <span
                                    key={spName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-cyan-950 border-cyan-500 text-cyan-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {spName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recFactions.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
                            <span className="text-purple-400 font-bold uppercase block text-[10px]">Factions:</span>
                            <div className="flex flex-wrap gap-1">
                              {recFactions.map(facName => {
                                const rawFac = characterData['char-faction'];
                                const facVal = typeof rawFac === 'object' ? (rawFac?.name || rawFac?.title || '') : String(rawFac || '');
                                const isCurrent = facVal.toLowerCase().includes(facName.toLowerCase());
                                return (
                                  <span
                                    key={facName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-purple-950 border-purple-500 text-purple-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {facName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOccs.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
                            <span className="text-sky-400 font-bold uppercase block text-[10px]">Occupations:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOccs.map(occName => {
                                const rawOcc = characterData['char-occu'];
                                const occVal = typeof rawOcc === 'object' ? (rawOcc?.name || rawOcc?.title || '') : String(rawOcc || '');
                                const isCurrent = occVal.toLowerCase().includes(occName.toLowerCase());
                                return (
                                  <span
                                    key={occName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-sky-950 border-sky-500 text-sky-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {occName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Keywords / Directives */}
                      {keywordsList.length > 0 && (
                        <div className="bg-slate-950/70 p-2.5 rounded border border-emerald-900/40 space-y-1.5">
                          <span className="text-emerald-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                            <span>✦</span> Guidance Directives (Atmosphere & Aesthetic Prompt Cues):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {keywordsList.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/60 border border-emerald-800/40 text-emerald-300"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Negative Keywords / Railguards */}
                      {negKeywordsList.length > 0 && (
                        <div className="bg-slate-950/70 p-2.5 rounded border border-rose-900/40 space-y-1.5">
                          <span className="text-rose-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                            <span>🚫</span> Lore Guardrails (Avoid Incongruous Tropes):
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {negKeywordsList.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-950/40 border border-rose-900/40 text-rose-300"
                              >
                                🚫 #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ), selectedOrigin, browsePath, true);
            })() : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Origin Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select an origin to view environmental parameters, cultural lore, and society skill details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('origin', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Open Origin Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

  // ----------------------------------------------------------------------------------
  // RENDER: FACTION CARD / WORKBENCH
  // ----------------------------------------------------------------------------------
  const renderFactionSection = () => {
    const fieldId = 'char-faction';
    const label = 'Faction';
    const browsePath = 'factions';
    const val = characterData[fieldId] || '';
    const isManual = Boolean(manualMode[fieldId]);
    const activeSubTab = getActiveSubTab('faction');
    const pkgSkills = extractNameList(selectedFaction?.skill_package || selectedFaction?.skills);
    const factionTraits = extractNameList(selectedFaction?.traits || selectedFaction?.trait);
    const maxTraits = typeof selectedFaction?.bonus_traits === 'number'
      ? selectedFaction.bonus_traits
      : (parseInt(selectedFaction?.bonus_traits || 0, 10) || 0);
    const facSP = parseInt(selectedFaction?.skill_points || (pkgSkills.length > 0 ? 20 : 0), 10) || 0;
    const facMaxFeats = typeof selectedFaction?.bonus_features === 'number'
      ? selectedFaction.bonus_features
      : (parseInt(selectedFaction?.bonus_feature_choices || 0, 10) || 0);

    const autoApplyFactionSkillPackage = () => {
      if (!selectedFaction || !allocatePoolSkillRank) return;
      const skillsRaw = selectedFaction.skill_package || selectedFaction.skills || [];
      if (!Array.isArray(skillsRaw) || skillsRaw.length === 0) return;

      skillsRaw.forEach(rawStr => {
        let str = String(rawStr).trim();
        let rank = 0;
        const parenRank = str.match(/\(\s*\+?(\d+)\s*\)/);
        if (parenRank) {
          rank = parseInt(parenRank[1], 10);
          str = str.replace(/\(\s*\+?\d+\s*\).*/, '').trim();
        } else {
          const colonRank = str.match(/:\s*\+?(\d+)/);
          if (colonRank) {
            rank = parseInt(colonRank[1], 10);
            str = str.replace(/:\s*\+?\d+.*/, '').trim();
          } else {
            const remainMatch = str.match(/Remaining\s+(\d+)\s+allocated\s+to\s+(.+)/i);
            if (remainMatch) {
              rank = parseInt(remainMatch[1], 10);
              str = 'Combat';
            }
          }
        }
        str = str.replace(/\s*\(\s*\d+\s+or\s+\d+\s+skills?\s*\)/i, '').trim();
        const resolved = resolveCanonicalOrCortexSkill(str, dbOptions.skills, { allowOrSplit: true });
        if (resolved && rank > 0) {
          allocatePoolSkillRank('factionAllocations', resolved.name, rank, rank, facSP);
        }
      });
    };

    return (
      <div className={`bg-slate-950/90 rounded-xl overflow-hidden transition-all space-y-3 p-3 ${
        !val
          ? 'border border-cyan-500/60 shadow-[0_0_16px_rgba(34,211,238,0.22)] ring-1 ring-cyan-500/30'
          : 'border border-purple-500/40 shadow-[0_0_10px_rgba(168,85,247,0.08)]'
      }`}>
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between p-3 select-none transition-colors bg-slate-900/60 rounded-xl border border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="text-lg shrink-0">🏛️</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-purple-950/80 border border-purple-500/50 text-purple-300 shrink-0">
              {label}
            </span>
            {val ? (
              <span className="text-sm font-bold font-mono uppercase text-purple-400 truncate">
                {val}
              </span>
            ) : (
              <span className="text-xs font-mono text-slate-400/80 italic truncate">
                None Selected <span className="text-purple-400 font-semibold hidden sm:inline">(Optional)</span>
              </span>
            )}
            {val && (
              factionAllocationMetrics?.isComplete ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-950 border border-emerald-500/60 text-emerald-300 flex items-center gap-1 shrink-0">
                  <Check className="w-3 h-3" /> Ready
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-amber-950 border border-amber-500/60 text-amber-300 shrink-0">
                  Pending
                </span>
              )
            )}
            {val && (
              <span className="text-xs font-mono text-slate-400 truncate hidden md:inline">
                • {selectedFaction?.archetype || selectedFaction?.faction_type || 'Allegiance'}
                {selectedFaction?.tech_level !== undefined ? ` (TL ${selectedFaction.tech_level})` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto" onClick={e => e.stopPropagation()}>
            {/* Inline Quick Selector Dropdown */}
            {!isSheetLocked && !isManual && (
              <div className="relative">
                <select
                  value={selectedFaction?.name || selectedFaction?.id || val}
                  onChange={(e) => {
                    handleFactionChange(e.target.value);
                    if (e.target.value) setSubTab('faction', 'allocations');
                  }}
                  className="bg-slate-900 hover:bg-slate-800 border border-purple-500/40 text-purple-200 text-xs rounded px-2.5 py-1 font-mono outline-none cursor-pointer focus:border-purple-400"
                  title="Quick select faction from list"
                >
                  <option value="">-- Quick Select Faction --</option>
                  {(() => {
                    const groups = {};
                    factionsCatalog.forEach(f => {
                      const c = f.faction_classification || f.faction_type || 'Factions & Organizations';
                      if (!groups[c]) groups[c] = [];
                      groups[c].push(f);
                    });
                    return Object.entries(groups).map(([grp, list]) => (
                      <optgroup key={grp} label={grp} className="bg-slate-950 text-slate-200">
                        {list.map(item => (
                          <option key={item.name || item.id} value={item.name || item.id}>
                            {item.name || item.id} {item.tech_level !== undefined ? `(TL ${item.tech_level})` : ''}
                          </option>
                        ))}
                      </optgroup>
                    ));
                  })()}
                </select>
              </div>
            )}

            {!isSheetLocked && onOpenSelectorModal && (
              <button
                type="button"
                onClick={() => onOpenSelectorModal(fieldId, label, browsePath)}
                className="px-2 py-1 rounded text-[10px] font-mono font-bold uppercase border bg-slate-900 hover:bg-slate-800 border-slate-700 text-purple-300 hover:text-purple-100 hover:border-purple-400 transition-all flex items-center gap-1 cursor-pointer"
                title="Browse Full Database Modal Window"
              >
                <Sparkles className="w-3 h-3 text-purple-400" />
                <span className="hidden sm:inline">DB Modal</span>
              </button>
            )}

            {!isSheetLocked && val && (
              <button
                type="button"
                onClick={() => handleRemovePillarChoice('faction')}
                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-red-950/40 border border-transparent hover:border-red-800/60 transition-colors cursor-pointer"
                title="Remove Faction"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSheetLocked && (
              <button
                type="button"
                onClick={() => toggleManualMode(fieldId, val)}
                className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                  isManual ? 'bg-slate-800 border-purple-500 text-purple-300' : 'bg-transparent border-slate-800 text-slate-500 hover:text-slate-400'
                }`}
                title="Toggle custom text input"
              >
                {isManual ? 'Custom' : 'Text'}
              </button>
            )}

            {selectedFaction && (
              <button
                type="button"
                onClick={() => handleInspectItem(selectedFaction, browsePath, `Faction: ${selectedFaction.name || selectedFaction.title}`)}
                className="p-1 rounded text-slate-400 hover:text-purple-300 transition-colors cursor-pointer"
                title="View entire faction database entry"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Manual Text Edit Field */}
        {!isSheetLocked && isManual && (
          <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Custom Faction:</span>
            <input
              type="text"
              value={val}
              onChange={(e) => updateField(fieldId, e.target.value)}
              placeholder="Enter custom faction allegiance name..."
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-purple-400 rounded px-2.5 py-1 text-xs text-slate-100 outline-none font-mono"
            />
          </div>
        )}

        {/* Sub-Tab Navigation Bar */}
        {renderPillarSubTabBar({
          pillarKey: 'faction',
          themeColor: 'purple',
          allocationsLabel: 'Mandate & Allegiance',
          allocationsIcon: '🏛️',
          catalogCount: factionsCatalog.length,
          isComplete: Boolean(factionAllocationMetrics?.isComplete)
        })}

        {/* Body Content by Sub-Tab */}
        <div className="space-y-4">
          {/* Sub-Tab 1: Visual Faction Catalog Cards Picker */}
          {activeSubTab === 'catalog' && (
            renderPillarCatalogPicker({
              pillarKey: 'faction',
              title: 'Faction',
              catalog: factionsCatalog,
              selectedValue: val,
              browsePath,
              colorTheme: 'purple',
              categoryExtractor: (item) => item.faction_classification || item.faction_type || 'Factions & Organizations',
              renderCardBadges: (item) => (
                <>
                  {item.tech_level !== undefined && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300">
                      TL {item.tech_level}
                    </span>
                  )}
                  {item.skill_points && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                      {item.skill_points} SP
                    </span>
                  )}
                  {item.archetype && (
                    <span className="text-[10px] font-mono text-slate-400 italic">
                      {item.archetype}
                    </span>
                  )}
                </>
              ),
              onSelect: (item) => {
                handleFactionChange(item.name || item.id);
                setSubTab('faction', 'allocations');
              }
            })
          )}

          {/* Sub-Tab 2: Point Allocations Suite Workbench */}
          {activeSubTab === 'allocations' && (
            selectedFaction ? (
              <div className="space-y-4">
                {/* Driving Mandate Banner */}
                {(selectedFaction.driving_mandate || selectedFaction.mandate) && (
                  <div className="text-xs text-slate-200 italic font-serif bg-purple-950/30 p-3 rounded-lg border border-purple-500/40">
                    <span className="text-purple-400 not-italic font-bold font-mono text-[10px] uppercase block mb-1">
                      Driving Mandate:
                    </span>
                    "{selectedFaction.driving_mandate || selectedFaction.mandate}"
                  </div>
                )}

                {/* Skill Package Pool */}
                {pkgSkills.length > 0 && facSP > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-purple-500/30 space-y-2">
                    {/* Quick-Apply Faction Package Button */}
                    {factionAllocationMetrics?.allocatedSPCount < facSP && (
                      <div className="flex items-center justify-between p-2 rounded-lg bg-purple-950/40 border border-purple-500/30 text-xs">
                        <span className="text-slate-300 font-mono text-[11px]">
                          Canonical Skill Package ({facSP} SP):
                        </span>
                        <button
                          type="button"
                          onClick={autoApplyFactionSkillPackage}
                          className="px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase bg-purple-600 hover:bg-purple-500 text-slate-950 flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                          title="Instantly distribute canonical skill ranks for this faction"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Quick-Apply Package</span>
                        </button>
                      </div>
                    )}
                    <SkillPoolRankPulldown
                      title="Faction Skill Package Pool"
                      categoryLabel="Faction Skill"
                      maxSP={facSP}
                      allocatedSkills={characterData.factionAllocations?.skills || {}}
                      recommendedSkills={pkgSkills}
                      allSkills={dbOptions.skills?.length > 0 ? dbOptions.skills : ALL_CANONICAL_SKILLS}
                      onUpdateRank={(sName, newRank, delta) => allocatePoolSkillRank && allocatePoolSkillRank('factionAllocations', sName, newRank, delta, facSP)}
                      onRemoveSkill={(sName) => allocatePoolSkillRank && allocatePoolSkillRank('factionAllocations', sName, 0, 0, facSP)}
                      colorTheme="purple"
                    />
                  </div>
                )}

                {/* Features & Benefits Pool */}
                {factionBenefits.length > 0 && facMaxFeats > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-purple-500/30">
                    <FeatureMultiselectPulldown
                      title="Faction Features & Benefits Pool"
                      categoryLabel="Faction Feature"
                      maxSelectable={facMaxFeats}
                      selectedFeatures={characterData.factionAllocations?.features || []}
                      recommendedFeatures={factionBenefits.length > 0 ? factionBenefits : (selectedFaction.features || selectedFaction.bonus_features || selectedFaction.benefits || [])}
                      allFeatures={dbOptions.features?.length > 0 ? dbOptions.features : DEFAULT_FEATURES}
                      onToggleFeature={(fName, fObj) => togglePoolFeature && togglePoolFeature('factionAllocations', fName, fObj, facMaxFeats)}
                      onRemoveFeature={(fName) => removePoolFeature && removePoolFeature('factionAllocations', fName)}
                      colorTheme="purple"
                    />
                  </div>
                )}

                {/* Traits Pool */}
                {maxTraits > 0 && (
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-purple-500/30">
                    <TraitMultiselectPulldown
                      title="Faction Traits Pool"
                      categoryLabel="Faction Trait"
                      maxSelectable={maxTraits}
                      selectedTraits={characterData.factionAllocations?.traits || []}
                      recommendedTraits={factionTraits}
                      allTraits={allCanonicalAndDbTraits}
                      onToggleTrait={(tName, tObj) => togglePoolTrait && togglePoolTrait('factionAllocations', tName, tObj, maxTraits)}
                      onRemoveTrait={(tName) => removePoolTrait && removePoolTrait('factionAllocations', tName)}
                      colorTheme="purple"
                    />
                  </div>
                )}

                {/* Hindrances & Restrictions Banner */}
                {factionHindrances.length > 0 && (
                  <div className="text-xs font-mono space-y-1.5 bg-rose-950/20 p-3 rounded-lg border border-rose-900/40">
                    <span className="text-rose-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Hindrances & Restrictions:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {factionHindrances.map((hind, idx) => {
                        const active = hind.startsWith('[Gained]') || getDisadvantageActiveStatus(hind, characterData);
                        return (
                          <span
                            key={idx}
                            className={`px-2.5 py-1 rounded text-xs font-mono border ${
                              active
                                ? 'bg-rose-950/90 border-rose-400 text-rose-100 font-bold shadow-[0_0_8px_rgba(244,63,94,0.2)]'
                                : 'bg-slate-900/80 border-slate-800 text-slate-400'
                            }`}
                          >
                            {hind} {active ? '⚠' : ''}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 border border-dashed border-purple-500/30 rounded-xl bg-slate-900/30 text-center space-y-3">
                <span className="text-3xl block">🏛️</span>
                <h4 className="text-sm font-mono font-bold uppercase text-purple-300">No Faction Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Choose a faction allegiance or organization to configure your mandate, specialized skill package, and corporate/military perks.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('faction', 'catalog')}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Factions Catalog</span>
                </button>
              </div>
            )
          )}

          {/* Sub-Tab 3: Consolidated Reference Dossier */}
          {activeSubTab === 'dossier' && (
            selectedFaction ? (() => {
              const recSpecies = Array.isArray(selectedFaction.recommended_species) ? selectedFaction.recommended_species : [];
              const recOrigins = Array.isArray(selectedFaction.recommended_origins) ? selectedFaction.recommended_origins : [];
              const recOccs = Array.isArray(selectedFaction.recommended_occupations) ? selectedFaction.recommended_occupations : [];
              const keywordsList = selectedFaction.keywords ? String(selectedFaction.keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];
              const negKeywordsList = selectedFaction.negative_keywords ? String(selectedFaction.negative_keywords).split(/[,;\n]+/).map(s => s.trim()).filter(Boolean) : [];

              return renderConsolidatedDossier('faction', 'Faction Allegiance & Strategic Folio', (
                <div className="space-y-3">
                  {/* Faction Recommended Cultural Pathways & Guidance Directives */}
                  {(recSpecies.length > 0 || recOrigins.length > 0 || recOccs.length > 0 || keywordsList.length > 0 || negKeywordsList.length > 0) && (
                    <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/30 space-y-2.5">
                      <div className="flex items-center justify-between gap-1.5 text-xs font-mono font-bold uppercase text-purple-400 tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <span>★</span> Recommended Cultural Pathways & Guidance Directives
                        </span>
                        <span className="text-[10px] text-purple-400/70 font-normal hidden sm:inline">
                          Operator & AI Reference
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
                        {recSpecies.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
                            <span className="text-cyan-400 font-bold uppercase block text-[10px]">Species:</span>
                            <div className="flex flex-wrap gap-1">
                              {recSpecies.map(spName => {
                                const rawSp = characterData['char-species'];
                                const spVal = typeof rawSp === 'object' ? (rawSp?.name || rawSp?.title || '') : String(rawSp || '');
                                const isCurrent = spVal.toLowerCase().includes(spName.toLowerCase()) || spName.toLowerCase().includes(spVal.toLowerCase());
                                return (
                                  <span
                                    key={spName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-cyan-950 border-cyan-500 text-cyan-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {spName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOrigins.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
                            <span className="text-emerald-400 font-bold uppercase block text-[10px]">Origins:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOrigins.map(origName => {
                                const rawOrig = characterData['char-origin'];
                                const origVal = typeof rawOrig === 'object' ? (rawOrig?.name || rawOrig?.title || '') : String(rawOrig || '');
                                const isCurrent = origVal.toLowerCase().includes(origName.toLowerCase());
                                return (
                                  <span
                                    key={origName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {origName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {recOccs.length > 0 && (
                          <div className="bg-slate-950/80 p-2.5 rounded border border-purple-900/40 space-y-1.5">
                            <span className="text-sky-400 font-bold uppercase block text-[10px]">Occupations:</span>
                            <div className="flex flex-wrap gap-1">
                              {recOccs.map(occName => {
                                const rawOcc = characterData['char-occu'];
                                const occVal = typeof rawOcc === 'object' ? (rawOcc?.name || rawOcc?.title || '') : String(rawOcc || '');
                                const isCurrent = occVal.toLowerCase().includes(occName.toLowerCase());
                                return (
                                  <span
                                    key={occName}
                                    className={`px-2 py-0.5 rounded text-[10px] border ${
                                      isCurrent
                                        ? 'bg-sky-950 border-sky-500 text-sky-200 font-bold'
                                        : 'bg-slate-900 border-slate-800 text-slate-400'
                                    }`}
                                  >
                                    {occName} {isCurrent ? '✓' : ''}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Directives & Guardrails */}
                      {(keywordsList.length > 0 || negKeywordsList.length > 0) && (
                        <div className="pt-2 border-t border-purple-900/40 space-y-1.5 text-xs font-mono">
                          {keywordsList.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] font-bold uppercase text-purple-400 shrink-0">Guidance Directives:</span>
                              {keywordsList.map((kw, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded-full bg-purple-950/80 border border-purple-600/50 text-purple-200 text-[10px]">
                                  #{kw}
                                </span>
                              ))}
                            </div>
                          )}
                          {negKeywordsList.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span className="text-[10px] font-bold uppercase text-rose-400 shrink-0">Lore Guardrails:</span>
                              {negKeywordsList.map((nkw, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-300 text-[10px]">
                                  🚫 #{nkw}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Sociological profile */}
                  {(selectedFaction.core_beliefs || selectedFaction.social_structure) && (
                    <div className="space-y-2 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                      {selectedFaction.core_beliefs && (
                        <div>
                          <span className="text-slate-400 text-[10px] font-mono uppercase block">Core Beliefs:</span>
                          <p className="text-slate-300">{selectedFaction.core_beliefs}</p>
                        </div>
                      )}
                      {selectedFaction.social_structure && (
                        <div className="pt-2 border-t border-slate-800/60">
                          <span className="text-slate-400 text-[10px] font-mono uppercase block">Social Structure:</span>
                          <p className="text-slate-300">{selectedFaction.social_structure}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Hindrances & Restrictions */}
                  {factionHindrances.length > 0 && (
                    <div className="text-xs font-mono space-y-1.5 bg-rose-950/20 p-3 rounded-lg border border-rose-900/40">
                      <span className="text-rose-400 font-bold uppercase block text-[10px] flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Hindrances & Restrictions:</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {factionHindrances.map((hind, idx) => {
                          const active = hind.startsWith('[Gained]') || getDisadvantageActiveStatus(hind, characterData);
                          return (
                            <span
                              key={idx}
                              className={`px-2.5 py-1 rounded text-xs font-mono border ${
                                active
                                  ? 'bg-rose-950/90 border-rose-400 text-rose-100 font-bold shadow-[0_0_8px_rgba(244,63,94,0.2)]'
                                  : 'bg-slate-900/80 border-slate-800 text-slate-400'
                              }`}
                            >
                              {hind} {active ? '⚠' : ''}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedFaction.description && (
                    <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/60 font-sans">
                      {selectedFaction.description}
                    </p>
                  )}
                </div>
              ), selectedFaction, browsePath, true);
            })() : (
              <div className="p-8 border border-dashed border-slate-800 rounded-xl bg-slate-900/30 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-slate-500 mx-auto" />
                <h4 className="text-sm font-mono font-bold uppercase text-slate-300">No Faction Selected</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
                  Select a faction to view ideological mandates, sociological profile, and strategic doctrine.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('faction', 'catalog')}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-purple-300 border border-slate-700 rounded-lg text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>Open Faction Catalog</span>
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

  // ----------------------------------------------------------------------------------
  // RENDER: BIO & EXECUTIVE DOSSIER
  // ----------------------------------------------------------------------------------
  const renderBioSection = () => {
    const creatorInfo = extractCreatorInfo(characterData, typeof window !== 'undefined' ? localStorage.getItem('userHandle') : '');
    const ownerHandle = creatorInfo.creatorTag || (typeof window !== 'undefined' ? localStorage.getItem('userHandle') : '') || 'Local Persona';

    return (
      <div className="space-y-4">
        <FolioInput
          id="char-name"
          label="Persona Name"
          value={characterData['char-name'] || ''}
          onChange={updateField}
          placeholder="Enter Persona Name..."
        />

        <FolioInput
          id="char-concept"
          label="Concept"
          value={characterData['char-concept'] || ''}
          onChange={updateField}
          placeholder="Enter Persona Concept..."
        />

        <div className="grid grid-cols-2 gap-4">
          <FolioInput
            id="char-age"
            label="Age"
            value={characterData['char-age'] || ''}
            onChange={updateField}
            placeholder="28"
          />

          <FolioInput
            id="char-gender"
            label="Gender"
            value={characterData['char-gender'] || ''}
            onChange={updateField}
            placeholder="Non-Binary / Female / Male"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FolioInput
            id="char-height"
            label="Height"
            value={characterData['char-height'] || ''}
            onChange={updateField}
            onBlur={(id, val) => {
              const formatted = formatHeightWithConversion(val);
              if (formatted !== val) {
                updateField(id, formatted);
              }
            }}
            placeholder="e.g. 5'11&quot; or 1.80m"
            rightLabel={
              (() => {
                const val = characterData['char-height'] || '';
                const conv = getHeightConversion(val);
                if (conv && !val.includes(`[${conv}]`)) {
                  return `≈ [${conv}]`;
                }
                return null;
              })()
            }
          />

          <FolioInput
            id="char-weight"
            label="Weight"
            value={characterData['char-weight'] || ''}
            onChange={updateField}
            onBlur={(id, val) => {
              const formatted = formatWeightWithConversion(val);
              if (formatted !== val) {
                updateField(id, formatted);
              }
            }}
            placeholder="e.g. 180 lbs or 82kg"
            rightLabel={
              (() => {
                const val = characterData['char-weight'] || '';
                const conv = getWeightConversion(val);
                if (conv && !val.includes(`[${conv}]`)) {
                  return `≈ [${conv}]`;
                }
                return null;
              })()
            }
          />
        </div>

        <FolioInput
          id="char-style"
          label="Description / Style"
          type="textarea"
          value={characterData['char-style'] || ''}
          onChange={updateField}
          placeholder="Physical features, clothing style, distinctive markings..."
        />

        <FolioInput
          id="char-motive"
          label="Personality / Motive"
          type="textarea"
          value={characterData['char-motive'] || ''}
          onChange={updateField}
          placeholder="Personal goals, flaws, motivations, quirks..."
        />

        {/* Owner Handle Identification */}
        <div className="pt-3 pb-1 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Owner Handle:</span>
          <span className="px-2.5 py-1 bg-slate-900 border border-slate-700/80 text-cyan-300 rounded text-xs font-mono font-bold">
            @{ownerHandle.replace(/^@/, '')}
          </span>
        </div>
      </div>
    );
  };

  const getPillarStatus = (pillarId) => {
    switch (pillarId) {
      case 'archetype':
        return characterData['char-archetype']
          ? { label: 'Ready', isReady: true, badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60' }
          : { label: 'Optional', isReady: false, badgeClass: 'bg-slate-900 text-slate-400 border-slate-700' };
      case 'species':
        return speciesAllocationMetrics?.isComplete
          ? { label: 'Ready', isReady: true, badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60' }
          : characterData['char-species']
          ? { label: 'Pending', isReady: false, badgeClass: 'bg-amber-950/90 text-amber-300 border-amber-500/60' }
          : { label: 'Required', isReady: false, badgeClass: 'bg-cyan-950/90 text-cyan-300 border-cyan-500/60 font-bold' };
      case 'occupation':
        return occuAllocationMetrics?.isComplete
          ? { label: 'Ready', isReady: true, badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60' }
          : characterData['char-occu']
          ? { label: 'Pending', isReady: false, badgeClass: 'bg-amber-950/90 text-amber-300 border-amber-500/60' }
          : { label: 'Required', isReady: false, badgeClass: 'bg-sky-950/90 text-sky-300 border-sky-500/60 font-bold' };
      case 'origin':
        return originAllocationMetrics?.isComplete
          ? { label: 'Ready', isReady: true, badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60' }
          : characterData['char-origin']
          ? { label: 'Pending', isReady: false, badgeClass: 'bg-amber-950/90 text-amber-300 border-amber-500/60' }
          : { label: 'Required', isReady: false, badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60 font-bold' };
      case 'faction':
        return factionAllocationMetrics?.isComplete
          ? { label: 'Ready', isReady: true, badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/60' }
          : characterData['char-faction']
          ? { label: 'Pending', isReady: false, badgeClass: 'bg-amber-950/90 text-amber-300 border-amber-500/60' }
          : { label: 'Optional', isReady: false, badgeClass: 'bg-slate-900 text-slate-400 border-slate-700' };
      default:
        return { label: '', isReady: false, badgeClass: '' };
    }
  };

  const renderExecutiveDossier = () => {
    const pendingPillars = [
      characterData['char-species'] && !speciesAllocationMetrics?.isComplete ? { id: 'species', label: 'Species', color: 'border-cyan-500/60 bg-cyan-950/60 text-cyan-200 hover:bg-cyan-900' } : null,
      characterData['char-occu'] && !occuAllocationMetrics?.isComplete ? { id: 'occupation', label: 'Occupation', color: 'border-sky-500/60 bg-sky-950/60 text-sky-200 hover:bg-sky-900' } : null,
      characterData['char-origin'] && !originAllocationMetrics?.isComplete ? { id: 'origin', label: 'Origin', color: 'border-emerald-500/60 bg-emerald-950/60 text-emerald-200 hover:bg-emerald-900' } : null,
      characterData['char-faction'] && !factionAllocationMetrics?.isComplete ? { id: 'faction', label: 'Faction', color: 'border-purple-500/60 bg-purple-950/60 text-purple-200 hover:bg-purple-900' } : null
    ].filter(Boolean);

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              Identity Pillars Matrix
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">
            Click any pillar to configure
          </span>
        </div>

        {/* Proactive Unspent Identity Pool Prompt (Auto-hides once all selected pillars are allocated) */}
        {pendingPillars.length > 0 && (
          <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/40 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-1.5 text-amber-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-bold">Unallocated Pillar Pools:</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {pendingPillars.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openPillarModal(p.id)}
                  className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 ${p.color}`}
                >
                  <span>Allocate {p.label}</span>
                  <span>&rarr;</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 5 Pillar Summary Cards */}
        <div className="grid grid-cols-1 gap-3">
          {/* Archetype Summary Card */}
          <div 
            onClick={() => openPillarModal('archetype')}
            className="p-3 bg-slate-900/60 hover:bg-slate-900/90 border border-amber-500/30 hover:border-amber-500/70 rounded-xl transition-all cursor-pointer group shadow-sm hover:shadow-amber-500/10"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">🛡️</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-amber-950/80 border border-amber-500/50 text-amber-300">
                  Archetype
                </span>
                <span className="text-xs font-bold font-mono uppercase text-amber-300">
                  {characterData['char-archetype'] || 'None Selected (Optional)'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-amber-300 text-xs font-mono">
                <span>Configure</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
            {selectedArchetype && (
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 font-mono">
                {selectedArchetype.core_concept || selectedArchetype.summary || selectedArchetype.tactical_role}
              </p>
            )}
          </div>

          {/* Species Summary Card */}
          <div 
            onClick={() => openPillarModal('species')}
            className={`p-3 bg-slate-900/60 hover:bg-slate-900/90 border rounded-xl transition-all cursor-pointer group shadow-sm hover:shadow-cyan-500/10 ${
              !characterData['char-species']
                ? 'border-cyan-500/50 shadow-[0_0_12px_rgba(34,211,238,0.15)]'
                : 'border-cyan-500/30 hover:border-cyan-500/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">🧬</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-cyan-950/80 border border-cyan-500/50 text-cyan-300">
                  Species
                </span>
                <span className="text-xs font-bold font-mono uppercase text-cyan-300">
                  {characterData['char-species'] || 'Required — Not Selected'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-cyan-300 text-xs font-mono">
                {speciesAllocationMetrics?.isComplete ? (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500 text-emerald-300 text-[10px] flex items-center gap-1 font-mono">
                    <Check className="w-3 h-3" /> Ready
                  </span>
                ) : characterData['char-species'] ? (
                  <span className="px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500 text-amber-300 text-[10px] font-mono">
                    Pending Allocation
                  </span>
                ) : null}
                <span>Configure</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
            {selectedSpecies && (
              <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-400 mt-1">
                <span>Lineage: <strong className="text-cyan-200">{resolveSpeciesLineageName(selectedSpecies, dbData?.species_lineage || SPECIES_LINEAGES) || selectedSpecies.parent_species || 'Species'}</strong></span>
                {selectedSpecies.size && (
                  <span>
                    • Size:{' '}
                    <strong className="text-cyan-200" title={formatSpeciesSize(selectedSpecies.size).tooltip.description}>
                      {formatSpeciesSize(selectedSpecies.size).label}
                    </strong>
                  </span>
                )}
                {selectedSpecies.movement && (
                  <span>
                    • Movement:{' '}
                    <strong className="text-cyan-200" title={formatSpeciesMovement(selectedSpecies.movement).tooltip.description}>
                      {formatSpeciesMovement(selectedSpecies.movement).label}
                    </strong>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Occupation Summary Card */}
          <div 
            onClick={() => openPillarModal('occupation')}
            className={`p-3 bg-slate-900/60 hover:bg-slate-900/90 border rounded-xl transition-all cursor-pointer group shadow-sm hover:shadow-sky-500/10 ${
              !characterData['char-occu']
                ? 'border-sky-500/50 shadow-[0_0_12px_rgba(14,165,233,0.15)]'
                : 'border-sky-500/30 hover:border-sky-500/70'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2 min-w-0">
                <span className="text-base shrink-0 mt-0.5">🛠️</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-sky-950/80 border border-sky-500/50 text-sky-300 shrink-0">
                      Occupation
                    </span>
                    <span className="text-xs font-bold font-mono uppercase text-sky-300 truncate">
                      {characterData['char-occu'] || 'Required — Not Selected'}
                    </span>
                  </div>
                  {characterData['char-secondary-occu'] && (
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-sky-400/90 bg-sky-950/50 px-1.5 py-0.5 rounded border border-sky-800/40">
                        <span className="text-slate-400 text-[9px] uppercase tracking-wider">Secondary:</span>
                        <span className="text-sky-300 font-bold">+{characterData['char-secondary-occu']}</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-sky-300 text-xs font-mono shrink-0 mt-0.5">
                {occuAllocationMetrics?.isComplete ? (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500 text-emerald-300 text-[10px] flex items-center gap-1 font-mono">
                    <Check className="w-3 h-3" /> Ready
                  </span>
                ) : characterData['char-occu'] ? (
                  <span className="px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500 text-amber-300 text-[10px] font-mono">
                    Pending Allocation
                  </span>
                ) : null}
                <span>Configure</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
            {selectedOccupation && (
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 font-mono">
                {selectedOccupation.field ? `${selectedOccupation.field} • ` : ''}
                {selectedOccupation.skill_points ? `${selectedOccupation.skill_points} SP Package` : 'Standard Package'}
              </p>
            )}
          </div>

          {/* Origin Summary Card */}
          <div 
            onClick={() => openPillarModal('origin')}
            className={`p-3 bg-slate-900/60 hover:bg-slate-900/90 border rounded-xl transition-all cursor-pointer group shadow-sm hover:shadow-emerald-500/10 ${
              !characterData['char-origin']
                ? 'border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
                : 'border-emerald-500/30 hover:border-emerald-500/70'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2 min-w-0">
                <span className="text-base shrink-0 mt-0.5">🌍</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 shrink-0">
                      Origin
                    </span>
                    <span className="text-xs font-bold font-mono uppercase text-emerald-300 truncate">
                      {characterData['char-origin'] || 'Required — Not Selected'}
                    </span>
                  </div>
                  {characterData['char-secondary-origin'] && (
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400/90 bg-emerald-950/50 px-1.5 py-0.5 rounded border border-emerald-800/40">
                        <span className="text-slate-400 text-[9px] uppercase tracking-wider">Secondary:</span>
                        <span className="text-emerald-300 font-bold">+{characterData['char-secondary-origin']}</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-emerald-300 text-xs font-mono shrink-0 mt-0.5">
                {originAllocationMetrics?.isComplete ? (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500 text-emerald-300 text-[10px] flex items-center gap-1 font-mono">
                    <Check className="w-3 h-3" /> Ready
                  </span>
                ) : characterData['char-origin'] ? (
                  <span className="px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500 text-amber-300 text-[10px] font-mono">
                    Pending Allocation
                  </span>
                ) : null}
                <span>Configure</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
            {selectedOrigin && (
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 font-mono">
                {selectedOrigin.environment_type ? `${selectedOrigin.environment_type} • ` : ''}
                {selectedOrigin.gravity_baseline ? `Gravity: ${selectedOrigin.gravity_baseline}` : (selectedOrigin.summary || 'Origin Details')}
              </p>
            )}
          </div>

          {/* Faction Summary Card */}
          <div 
            onClick={() => openPillarModal('faction')}
            className={`p-3 bg-slate-900/60 hover:bg-slate-900/90 border rounded-xl transition-all cursor-pointer group shadow-sm hover:shadow-purple-500/10 ${
              !characterData['char-faction']
                ? 'border-purple-500/50 shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                : 'border-purple-500/30 hover:border-purple-500/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">🏛️</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-purple-950/80 border border-purple-500/50 text-purple-300">
                  Faction
                </span>
                <span className="text-xs font-bold font-mono uppercase text-purple-300">
                  {characterData['char-faction'] || 'Optional — Not Selected'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-purple-300 text-xs font-mono">
                {factionAllocationMetrics?.isComplete ? (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500 text-emerald-300 text-[10px] flex items-center gap-1 font-mono">
                    <Check className="w-3 h-3" /> Ready
                  </span>
                ) : characterData['char-faction'] ? (
                  <span className="px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500 text-amber-300 text-[10px] font-mono">
                    Pending Allocation
                  </span>
                ) : null}
                <span>Configure</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
            {selectedFaction && (
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 font-mono">
                {selectedFaction.driving_mandate || selectedFaction.mandate || selectedFaction.faction_classification || 'Allegiance'}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="tab-panel active p-4 space-y-6 pb-20 w-full">
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Persona Profile */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 min-w-0">
              <User className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 truncate">
                Persona Profile
              </span>
            </div>

            {characterData?.['char-archetype'] && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/40 font-bold uppercase tracking-wider shrink-0">
                {characterData['char-archetype']}
              </span>
            )}
          </div>
          {renderBioSection()}
        </div>

        {/* Right Column: Identity Pillars Matrix */}
        <div className="space-y-4">
          {renderExecutiveDossier()}
        </div>
      </section>

      {/* Dedicated Pillar Configuration Modal */}
      {activePillarModal && (
        <div 
          className="fixed inset-0 z-[220] flex items-start justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pt-8 sm:pt-12 md:pt-14 pb-12 overflow-y-auto select-none"
          onMouseDown={handleBackdropMouseDown}
          onClick={handleBackdropClick}
        >
          <div 
            className="bg-slate-900 border border-cyan-500/50 rounded-2xl max-w-4xl w-full p-4 sm:p-6 shadow-2xl flex flex-col max-h-[88vh] text-slate-100 animate-in fade-in zoom-in-95 duration-150"
            onMouseDown={e => {
              backdropMouseDownRef.current = false;
              e.stopPropagation();
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 shrink-0 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xl shrink-0">
                  {activePillarModal === 'archetype' && '🛡️'}
                  {activePillarModal === 'species' && '🧬'}
                  {activePillarModal === 'occupation' && '🛠️'}
                  {activePillarModal === 'origin' && '🌍'}
                  {activePillarModal === 'faction' && '🏛️'}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 text-cyan-400 border border-cyan-500/40 shrink-0">
                      Pillar Configurator
                    </span>
                    <span className="text-xs font-mono font-bold uppercase text-slate-300 truncate">
                      {activePillarModal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pillar Switcher Pull Down & Header Close */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="relative" ref={pillarDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsPillarDropdownOpen(prev => !prev)}
                    className="px-2.5 sm:px-3 py-1.5 bg-slate-950/90 hover:bg-slate-800 text-slate-200 border border-cyan-500/40 hover:border-cyan-400 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                    title="Switch Identity Pillar Configurator"
                    aria-expanded={isPillarDropdownOpen}
                    aria-haspopup="true"
                  >
                    <span className="text-[10px] text-slate-400 font-normal uppercase hidden sm:inline">Pillar:</span>
                    <span className="flex items-center gap-1.5">
                      <span>
                        {activePillarModal === 'archetype' && '🛡️'}
                        {activePillarModal === 'species' && '🧬'}
                        {activePillarModal === 'occupation' && '🛠️'}
                        {activePillarModal === 'origin' && '🌍'}
                        {activePillarModal === 'faction' && '🏛️'}
                      </span>
                      <span className="text-white capitalize">{activePillarModal}</span>
                    </span>
                    {(() => {
                      const curSt = getPillarStatus(activePillarModal);
                      return curSt.label ? (
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono border ${curSt.badgeClass}`}>
                          {curSt.isReady ? '✓' : curSt.label}
                        </span>
                      ) : null;
                    })()}
                    <ChevronDown
                      size={13}
                      className={`text-cyan-400 transition-transform duration-200 ${isPillarDropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isPillarDropdownOpen && (
                    <div className="absolute right-0 top-full mt-1.5 w-60 sm:w-64 bg-slate-950/98 border border-cyan-500/50 rounded-xl shadow-2xl p-1.5 z-50 backdrop-blur-md flex flex-col gap-1 animate-in fade-in zoom-in-95 duration-100">
                      <div className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 flex items-center justify-between">
                        <span>Identity Pillars</span>
                        <span className="text-slate-500 font-normal">5 Pillars</span>
                      </div>
                      <div className="flex flex-col gap-0.5 pt-1">
                        {[
                          { id: 'archetype', label: 'Archetype', icon: '🛡️', themeColor: 'amber' },
                          { id: 'species', label: 'Species', icon: '🧬', themeColor: 'cyan' },
                          { id: 'occupation', label: 'Occupation', icon: '🛠️', themeColor: 'sky' },
                          { id: 'origin', label: 'Origin', icon: '🌍', themeColor: 'emerald' },
                          { id: 'faction', label: 'Faction', icon: '🏛️', themeColor: 'purple' }
                        ].map(p => {
                          const st = getPillarStatus(p.id);
                          const isActive = activePillarModal === p.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => {
                                openPillarModal(p.id);
                                setIsPillarDropdownOpen(false);
                              }}
                              className={`w-full px-2.5 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition-all cursor-pointer ${
                                isActive
                                  ? 'bg-slate-800 text-white border border-cyan-400/80 shadow-sm ring-1 ring-cyan-500/30'
                                  : 'text-slate-300 hover:text-white hover:bg-slate-900 border border-transparent'
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className="text-sm">{p.icon}</span>
                                <span className={`font-bold ${isActive ? 'text-cyan-300' : 'text-slate-200'}`}>
                                  {p.label}
                                </span>
                              </span>
                              <div className="flex items-center gap-1.5">
                                {st.label && (
                                  <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono border ${st.badgeClass}`}>
                                    {st.isReady ? '✓' : st.label}
                                  </span>
                                )}
                                {isActive && (
                                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Close Button in Header */}
                <button
                  type="button"
                  onClick={handleRequestCloseModal}
                  className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer border border-transparent hover:border-slate-700"
                  title="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body: Scrollable Section */}
            <div className="overflow-y-auto pr-1 flex-1 custom-scrollbar">
              {activePillarModal === 'archetype' && renderArchetypeSection()}
              {activePillarModal === 'species' && renderSpeciesSection()}
              {activePillarModal === 'occupation' && renderOccupationSection()}
              {activePillarModal === 'origin' && renderOriginSection()}
              {activePillarModal === 'faction' && renderFactionSection()}
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-[11px] font-mono text-slate-400">
                All allocations save automatically to persona folio
              </span>
              <button
                type="button"
                onClick={handleConfirmAndClose}
                className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-sm"
              >
                Confirm & Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Full Database Entry Inspector Modal */}
      {inspectItem && (
        <div 
          className="fixed inset-0 z-[250] flex items-start justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pt-10 sm:pt-14 md:pt-16 pb-12 overflow-y-auto select-none font-sans"
          onClick={() => setInspectItem(null)}
        >
          <div 
            className="bg-slate-900 border border-cyan-500/60 rounded-xl max-w-3xl w-full p-4 sm:p-6 shadow-2xl flex flex-col max-h-[85vh] sm:max-h-[88vh] text-slate-100 animate-in fade-in zoom-in-95 duration-150"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-800 pb-3 mb-4 shrink-0">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 text-cyan-400 border border-cyan-500/40">
                    {inspectItem.categoryKey}
                  </span>
                  {inspectItem.item.id && (
                    <span className="text-[10px] font-mono text-slate-500">
                      #{inspectItem.item.id}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-slate-100 mt-1 flex items-center gap-2">
                  <span>{inspectItem.item.name || inspectItem.item.title || inspectItem.title}</span>
                </h2>
                {inspectItem.item.parent_species && (
                  <p className="text-xs text-cyan-400/90 font-mono">
                    Lineage: {resolveSpeciesLineageName(inspectItem.item, dbData?.species_lineage || SPECIES_LINEAGES) || inspectItem.item.parent_species}
                  </p>
                )}
                {inspectItem.item.sphere && (
                  <p className="text-xs text-amber-400/90 font-mono">
                    Sphere: {inspectItem.item.sphere}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {onOpenAssetModal && !inspectItem.categoryKey?.toLowerCase().includes('archetype') && !inspectItem.title?.toLowerCase().includes('archetype') && (
                  <button
                    type="button"
                    onClick={() => {
                      const itemToEdit = inspectItem.item;
                      const colKey = inspectItem.categoryKey;
                      const modalTitle = inspectItem.title;
                      setInspectItem(null);
                      onOpenAssetModal(colKey, modalTitle, 'edit', null, itemToEdit);
                    }}
                    className="px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-slate-700 border border-amber-500/60 text-amber-300 hover:text-amber-100 transition-all flex items-center gap-1 cursor-pointer"
                    title="Edit database record"
                  >
                    <span>✏️</span>
                    <span className="hidden sm:inline">Edit in Database</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setInspectItem(null)}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer text-xl leading-none"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-xs text-slate-300">
              {/* Quote / Mandate */}
              {(inspectItem.item.quote || inspectItem.item.driving_mandate || inspectItem.item.mandate) && (
                <div className="bg-slate-950/80 p-3 rounded-lg border border-cyan-500/30 text-cyan-200 italic font-serif text-sm">
                  "{inspectItem.item.quote || inspectItem.item.driving_mandate || inspectItem.item.mandate}"
                </div>
              )}

              {/* Specification Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                {inspectItem.item.tech_level !== undefined && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Tech Level</span>
                    <strong className="text-slate-200 font-mono">TL {inspectItem.item.tech_level}</strong>
                  </div>
                )}
                {inspectItem.item.meta_level !== undefined && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Meta Level</span>
                    <strong className="text-slate-200 font-mono">ML {inspectItem.item.meta_level}</strong>
                  </div>
                )}
                {inspectItem.item.skill_points !== undefined && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Skill Points</span>
                    <strong className="text-cyan-300 font-mono">{inspectItem.item.skill_points} SP</strong>
                  </div>
                )}
                {inspectItem.item.capital_world && (
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Capital World</span>
                    <strong className="text-slate-200">{inspectItem.item.capital_world}</strong>
                  </div>
                )}
                {inspectItem.item.archetype && (
                  <div className="col-span-2">
                    <span className="text-[10px] text-slate-500 block uppercase">Archetype / Focus</span>
                    <strong className="text-amber-300">{inspectItem.item.archetype}</strong>
                  </div>
                )}
              </div>

              {/* Lore / Description */}
              {(inspectItem.item.description || inspectItem.item.body || inspectItem.item.summary) && (
                <div className="space-y-1.5">
                  <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-cyan-400">
                    Comprehensive Folio & Lore
                  </h4>
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 leading-relaxed whitespace-pre-line text-slate-300">
                    {inspectItem.item.description || inspectItem.item.body || inspectItem.item.summary}
                  </div>
                </div>
              )}

              {/* Skills Section */}
              {(() => {
                const allSkills = extractNameList(
                  inspectItem.item.professional_skills || 
                  inspectItem.item.society_skills || 
                  inspectItem.item.skill_package || 
                  inspectItem.item.essential_skills || 
                  inspectItem.item.bonus_skill_choices || 
                  inspectItem.item.skills
                );
                if (allSkills.length === 0) return null;

                return (
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-emerald-400">
                      Associated Skills ({allSkills.length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {allSkills.map(sk => {
                        const status = getSkillTrainingStatus(sk, characterData);
                        return (
                          <span 
                            key={sk}
                            className={`px-2.5 py-1 rounded text-xs font-mono border ${
                              status.isTrained
                                ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold'
                                : 'bg-slate-950 border-slate-800 text-slate-400'
                            }`}
                          >
                            {sk} {status.isTrained ? `[Trained Rank ${status.rank}] ✓` : ''}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Traits & Features Section */}
              {(() => {
                const allTraits = extractNameList(
                  inspectItem.item.inherent_features || 
                  inspectItem.item.signature_traits || 
                  inspectItem.item.signature_features || 
                  inspectItem.item.bonus_feature_choices || 
                  inspectItem.item.traits || 
                  inspectItem.item.trait || 
                  inspectItem.item.bonus_features || 
                  inspectItem.item.features
                );
                if (allTraits.length === 0) return null;

                return (
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-amber-400">
                      Features, Traits & Bonuses ({allTraits.length})
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {allTraits.map(t => {
                        const acquired = getFeatureAcquiredStatus(t, characterData);
                        const info = formatSpeciesTrait(t, inspectItem.item);
                        return (
                          <FolioTooltip
                            key={info.label}
                            title={info.tooltip.title}
                            badge={info.tooltip.badge}
                            badgeColor={info.category === 'Humanoid Special Ability' ? 'purple' : info.category === 'Special Ability' ? 'amber' : 'cyan'}
                            description={info.tooltip.description}
                            formula={info.tooltip.formula}
                            rules={info.tooltip.rules}
                            cost={info.tooltip.cost}
                          >
                            <div 
                              className={`p-2.5 rounded-lg text-xs border cursor-help transition-colors flex flex-col gap-0.5 ${
                                acquired
                                  ? 'bg-amber-950/60 border-amber-500 text-amber-100'
                                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 font-mono font-bold">
                                <span className={acquired ? 'text-amber-200' : 'text-slate-200'}>
                                  {info.label}
                                </span>
                                {acquired && <span className="text-amber-400">✓</span>}
                              </div>
                              {info.description && (
                                <p className="text-[11px] text-slate-300 font-sans leading-snug">
                                  {info.description}
                                </p>
                              )}
                              {info.mechanic && (
                                <p className="text-[10px] font-mono text-amber-300/90 leading-snug">
                                  [{info.mechanic}]
                                </p>
                              )}
                              {acquired && (
                                <SkillChoiceSelector
                                  item={info.canonical || { name: info.name || info.label, mechanic: info.mechanic }}
                                  itemType="trait"
                                  compact
                                />
                              )}
                            </div>
                          </FolioTooltip>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Faction Sociological Profile */}
              {inspectItem.categoryKey === 'factions' && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-purple-400">
                    Sociological & Strategic Profile
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    {inspectItem.item.core_beliefs && (
                      <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                        <span className="text-purple-400 font-bold block mb-0.5">Core Beliefs:</span>
                        <p className="text-slate-300">{inspectItem.item.core_beliefs}</p>
                      </div>
                    )}
                    {inspectItem.item.social_structure && (
                      <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                        <span className="text-purple-400 font-bold block mb-0.5">Social Structure:</span>
                        <p className="text-slate-300">{inspectItem.item.social_structure}</p>
                      </div>
                    )}
                    {inspectItem.item.social_strengths && (
                      <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                        <span className="text-emerald-400 font-bold block mb-0.5">Social Strengths:</span>
                        <p className="text-slate-300">{inspectItem.item.social_strengths}</p>
                      </div>
                    )}
                    {inspectItem.item.social_weaknesses && (
                      <div className="bg-slate-950/60 p-2 rounded border border-slate-800">
                        <span className="text-rose-400 font-bold block mb-0.5">Social Weaknesses:</span>
                        <p className="text-slate-300">{inspectItem.item.social_weaknesses}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Mechanics & Rules Notes */}
              {(inspectItem.item.mechanic || inspectItem.item.note) && (
                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] text-cyan-400">
                    Mechanics & System Rules
                  </h4>
                  <p className="bg-slate-950/60 p-2.5 rounded border border-slate-800 text-slate-300 leading-relaxed font-mono text-[11px]">
                    {inspectItem.item.mechanic || inspectItem.item.note}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="pt-3 mt-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500 shrink-0">
              <span className="font-mono text-[10px]">
                {inspectItem.item.id ? `Record ID: ${inspectItem.item.id}` : 'Canonical Record'}
              </span>
              <button
                type="button"
                onClick={() => setInspectItem(null)}
                className="px-4 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(IdentityTab);
