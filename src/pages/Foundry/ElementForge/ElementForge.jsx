import React, { useState, useMemo, useRef, useEffect, useDeferredValue, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCampaign } from '../../../context/CampaignContext';
import { useAuth } from '../../../context/AuthContext';
import {
  ELEMENT_TYPES,
  PROPERTY_SUBCATEGORIES,
  PERSONA_SUBCATEGORIES,
  METAPHYSICS_SUBCATEGORIES,
  getTypePillStyle,
  getElementFileExtension,
  normalizeElementType,
  inferPropertySubcategory,
  inferMetaphysicsSubcategory
} from './elementSchemas';
import { useAdeStore } from '../store/adeStore';
import EditElementModal from './EditElementModal';
import { ArtistHubModal } from '../../../components/StoryFoundry/ArtistHubModal';
import { AimeGuidanceFlyout } from '../../../components/StoryFoundry/AimeGuidanceFlyout';
import { AudioService } from '../../../services/audioService';
import { Sparkles, Palette, BookOpen, Plus, Wand2, Upload, Download, Database, RefreshCw, ChevronDown, LayoutGrid, List, FileCode2, FolderOpen } from 'lucide-react';
import {
  AdeCortexSearchToggleButton,
  AdeCortexSearchFilterDrawer,
  AdeCortexActiveFilterGems
} from '../components/AdeCortexSearchFilterBar';
import {
  AdeGroupBySourceToggleButton,
  AdeSourceGroupSection
} from '../components/AdeSourceGroupSection';
import {
  SOURCE_LABELS,
  extractElementsCatalogFacets,
  filterAndSortElements,
  getElementSourceCollection,
  groupElementsBySource
} from '../Weaver/tabs/elementsCatalogFilters';
import { ElementCardActions } from './components/ElementCardActions';
import { DbmBulkPinModal } from './components/DbmBulkPinModal';
import { IngestionFrameworkModal } from './components/IngestionFrameworkModal';
import { SourceCollectionAssignModal } from './components/SourceCollectionAssignModal';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { showToast } from '../../../context/ToastContext';
import DOMPurify from 'dompurify';
import { downloadElementMarkdownFile } from '../../../services/elementIngestionService.js';
import { downloadAimeAssetFile, downloadAimeAssetBundle, batchIngestAimeFiles } from '../../../services/aimeAssetFileService.js';
import { useDBMCatalog } from '../../../context/DBMContext';
import { useFolioIdentity, useFolioInventory } from '../../../context/FolioContext';
import { pullElementFromOmnicortexDBM } from '../../../utils/storyAssetAdapter.js';
import {
  ADE_TYPE_TO_CORTEX_COLLECTIONS,
  CORTEX_BACKED_ADE_TYPES,
  projectOmnicortexRecordToAdeElement
} from '../../../utils/cortexAdeAssetBridge.js';
import {
  hydrateAdeElement,
  yieldToMainThread
} from '../../../utils/cortex/cortexToAdeProjector.js';
import {
  useUnifiedAdeCatalog,
  buildActiveScenarioLinkIndex,
  isElementLinkedUsingIndex,
  stripElementMentionFromContent
} from '../hooks/useUnifiedAdeCatalog';
import { persistAdeElement } from '../../../utils/adeElementPersistence.js';
import { buildArtistConceptPatch } from '../../../services/artistHubFramework';
import { ElementForgeHeader } from './vault/ElementForgeHeader';
import { ElementForgeFilterBars } from './vault/ElementForgeFilterBars';
import { ElementForgeCatalogView } from './vault/ElementForgeCatalogView';
import { ElementForgeModals } from './vault/ElementForgeModals';

const EMPTY_ARRAY = [];
const EMPTY_OBJ = {};
const PAGE_BATCH_SIZE = 36;

export const ElementForge = ({ onBackToStory, activeType: propActiveType, onSelectType, hideSidebar = false }) => {
  const navigate = useNavigate();
  const { elementsCatalog, updateSavedElement, batchUpdateSavedElements, deleteSavedElement, toggleElementVisibility, loadPublicElements, universeState, activeScenarioId, updateStory, isStoryReadOnly = false } = useCampaign();
  const { isAdmin = false } = useAuth() || {};
  const storeActiveElementType = useAdeStore((state) => state.activeElementType);
  const setStoreActiveElementType = useAdeStore((state) => state.setActiveElementType);
  const activePropertySubcategory = useAdeStore((state) => state.activePropertySubcategory || 'all');
  const setActivePropertySubcategory = useAdeStore((state) => state.setActivePropertySubcategory);
  const activePersonaSource = useAdeStore((state) => state.activePersonaSource || 'all');
  const setActivePersonaSource = useAdeStore((state) => state.setActivePersonaSource);
  const activeMetaphysicsSubcategory = useAdeStore((state) => state.activeMetaphysicsSubcategory || 'all');
  const setActiveMetaphysicsSubcategory = useAdeStore((state) => state.setActiveMetaphysicsSubcategory);
  
  const [localActiveType, setLocalActiveType] = useState(ELEMENT_TYPES[0]);
  const [sourceFilter, setSourceFilter] = useState('all'); // 'all' | 'module' | 'cortex'
  const [sortBy, setSortBy] = useState('name_asc'); // 'name_asc' | 'name_desc' | 'updated' | 'origin'
  const activeType = normalizeElementType(propActiveType || storeActiveElementType || localActiveType || ELEMENT_TYPES[0]);

  const setActiveType = (nextType) => {
    const normalized = normalizeElementType(nextType);
    setLocalActiveType(normalized);
    setSourceFilter('all');
    setFilterLinkStatus('all');
    setFilterSources([]);
    setFilterSourceCollections([]);
    setFilterSubtypes([]);
    setFilterTLs([]);
    setFilterMLs([]);
    setFilterTags([]);
    setFilterDirectives([]);
    setFilterRailguards([]);
    if (setStoreActiveElementType) setStoreActiveElementType(normalized);
    if (onSelectType) onSelectType(normalized);
  };
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [modalInitialMode, setModalInitialMode] = useState('guided');
  const [modalInitialSeedTab, setModalInitialSeedTab] = useState('spark');
  const [isArtistHubOpen, setIsArtistHubOpen] = useState(false);
  const [selectedElement, setSelectedElement] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState(false);
  const [filterLinkStatus, setFilterLinkStatus] = useState('all');
  const [filterSources, setFilterSources] = useState([]);
  const [filterSourceCollections, setFilterSourceCollections] = useState([]);
  const [filterSubtypes, setFilterSubtypes] = useState([]);
  const [filterTLs, setFilterTLs] = useState([]);
  const [filterMLs, setFilterMLs] = useState([]);
  const [filterTags, setFilterTags] = useState([]);
  const [filterDirectives, setFilterDirectives] = useState([]);
  const [filterRailguards, setFilterRailguards] = useState([]);
  const [isSourceAssignOpen, setIsSourceAssignOpen] = useState(false);
  const [groupBySource, setGroupBySource] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_forge_group_by_source') === 'true';
    } catch {
      return false;
    }
  });
  const handleToggleGroupBySource = () => {
    setGroupBySource((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_forge_group_by_source', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const [groupLimits, setGroupLimits] = useState({});
  const toggleGroupCollapse = useCallback((groupId) => {
    setCollapsedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  }, []);
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_forge_view_mode') || 'card';
    } catch {
      return 'card';
    }
  });
  const handleSetViewMode = (nextMode) => {
    setViewMode(nextMode);
    try {
      localStorage.setItem('tangent_ade_forge_view_mode', nextMode);
    } catch {
      // ignore storage errors
    }
  };
  const [isSourceFilterOpen, setIsSourceFilterOpen] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_forge_source_filter_open') !== 'false';
    } catch {
      return true;
    }
  });
  const toggleSourceFilterOpen = () => {
    setIsSourceFilterOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_forge_source_filter_open', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const [isSubcategoryFilterOpen, setIsSubcategoryFilterOpen] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_forge_subcat_filter_open') !== 'false';
    } catch {
      return true;
    }
  });
  const toggleSubcategoryFilterOpen = () => {
    setIsSubcategoryFilterOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_forge_subcat_filter_open', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const [isAimeFlyoutOpen, setIsAimeFlyoutOpen] = useState(false);
  const [isIngestionGuideOpen, setIsIngestionGuideOpen] = useState(false);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isActionsMenuOpen, setIsActionsMenuOpen] = useState(false);
  const actionsMenuRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (actionsMenuRef.current && !actionsMenuRef.current.contains(e.target)) {
        setIsActionsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const processImportFiles = async (files) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before importing assets.' });
      return;
    }
    const results = await batchIngestAimeFiles(files);
    const normalizedElements = [];
    for (const res of results) {
      if (res.success && res.element) {
        const cleanFields = { ...(res.element.fields || {}) };
        delete cleanFields.dbmRef;
        delete cleanFields.dbmId;
        delete cleanFields.dbmCategory;
        const normalizedType = normalizeElementType(res.element.type);
        const techSub =
          res.element.type === 'Technology' && !res.element.propertySubcategory && !cleanFields.propertySubcategory
            ? 'technology'
            : undefined;
        if (techSub) {
          cleanFields.propertySubcategory = techSub;
        }
        const normalizedElem = {
          ...res.element,
          type: normalizedType,
          ...(techSub ? { propertySubcategory: techSub } : {}),
          fields: cleanFields,
          dbmSyncStatus: 'standalone'
        };
        delete normalizedElem.isCortexAsset;
        delete normalizedElem.isFolioPersona;
        delete normalizedElem.isPinnedToModule;
        delete normalizedElem.folioDocId;
        delete normalizedElem.dbmId;
        delete normalizedElem.dbmCategory;
        delete normalizedElem.dbmRef;
        normalizedElements.push(normalizedElem);
      }
    }
    let count = 0;
    if (normalizedElements.length > 0) {
      if (typeof batchUpdateSavedElements === 'function') {
        const savedList = await batchUpdateSavedElements(normalizedElements);
        count = Array.isArray(savedList) ? savedList.length : normalizedElements.length;
      } else {
        for (const normalizedElem of normalizedElements) {
          const saved = await updateSavedElement(normalizedElem.id, normalizedElem);
          if (saved !== false && saved !== null) count++;
          if (count % 15 === 0) await yieldToMainThread();
        }
      }
    }
    if (count > 0) {
      showToast({ type: 'success', text: `Ingested ${count} AIME portable asset(s)!` });
    } else {
      showToast({ type: 'warning', text: 'No valid element files could be ingested.' });
    }
  };

  // Omnicortex DBM & Persona Folio Live State
  const { dbData = EMPTY_OBJ, saveEntry, deleteEntry: dbmDeleteEntry } = useDBMCatalog() || EMPTY_OBJ;
  const {
    roster: folioRoster = EMPTY_ARRAY,
    personaRoster = EMPTY_ARRAY,
    saveCurrentToRoster,
    switchRosterCharacter
  } = useFolioIdentity() || EMPTY_OBJ;
  const {
    publicPersonas = EMPTY_ARRAY,
    publicCatalog = EMPTY_ARRAY
  } = useFolioInventory() || EMPTY_OBJ;
  const liveFolioRoster = useMemo(
    () => (Array.isArray(folioRoster) && folioRoster.length > 0 ? folioRoster : (Array.isArray(personaRoster) ? personaRoster : EMPTY_ARRAY)),
    [folioRoster, personaRoster]
  );
  const livePublicPersonas = useMemo(
    () => (Array.isArray(publicPersonas) && publicPersonas.length > 0 ? publicPersonas : (Array.isArray(publicCatalog) ? publicCatalog : EMPTY_ARRAY)),
    [publicPersonas, publicCatalog]
  );

  const [isDbmImportOpen, setIsDbmImportOpen] = useState(false);
  const [selectedDbmIds, setSelectedDbmIds] = useState(new Set());
  const [dbmSearchTerm, setDbmSearchTerm] = useState('');
  const getDbmItemKey = (item) => `${item?.dbmCategory || 'dbm'}::${item?.id || ''}`;

  useEffect(() => {
    setSelectedDbmIds(new Set());
  }, [activeType]);

  // Discover matching DBM canonical records for the active element type (for bulk Story Module pinning)
  const matchingDbmItems = useMemo(() => {
    if (!dbData) return EMPTY_ARRAY;
    const cols = ADE_TYPE_TO_CORTEX_COLLECTIONS[activeType] || EMPTY_ARRAY;
    const items = [];
    for (const col of cols) {
      for (const entry of dbData[col] || EMPTY_ARRAY) {
        if (!entry || typeof entry !== 'object') continue;
        items.push({
          ...entry,
          dbmCategory: col,
          title: entry.name || entry.title || entry.factionName || entry.speciesName || 'Cortex Asset'
        });
      }
    }
    return items;
  }, [dbData, activeType]);

  const handleImportSelectedDbm = async () => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before pinning DBM entries.' });
      return;
    }
    if (selectedDbmIds.size === 0) return;
    const itemsToImport = matchingDbmItems.filter(item => selectedDbmIds.has(getDbmItemKey(item)));
    let count = 0;
    for (const item of itemsToImport) {
      const projected = projectOmnicortexRecordToAdeElement(item, item.dbmCategory) || {};
      const resolvedType = projected.type || activeType;
      const newElem = {
        ...projected,
        id: `elem_dbm_${item.dbmCategory}_${item.id || Date.now()}`,
        title: projected.title || item.title || item.name || 'Omnicortex Element',
        type: resolvedType,
        ...(resolvedType === 'Property' && !projected.propertySubcategory ? { propertySubcategory: item.dbmCategory } : {}),
        ...(resolvedType === 'Metaphysics' && !projected.metaphysicsSubcategory ? { metaphysicsSubcategory: item.dbmCategory } : {}),
        ...(resolvedType === 'Persona' && item.dbmCategory === 'modular_characters' ? { personaSubcategory: 'mcm' } : {}),
        content: projected.content || item.description || item.concept || item.notes || item.summary || '',
        dbmSyncStatus: 'synced',
        dbmCategory: item.dbmCategory,
        dbmId: item.id,
        fields: {
          dbmRef: item.id,
          dbmId: item.id,
          dbmCategory: item.dbmCategory,
          ...(resolvedType === 'Property' ? { propertySubcategory: projected.propertySubcategory || item.dbmCategory } : {}),
          ...(resolvedType === 'Metaphysics' ? { metaphysicsSubcategory: projected.metaphysicsSubcategory || item.dbmCategory } : {}),
          ...(projected.fields || {})
        }
      };
      const saved = await updateSavedElement(newElem.id, newElem);
      if (saved !== false && saved !== null) count++;
    }
    showToast({ type: 'success', text: `Pinned ${count} ${activeType} element(s) from OmniCortex into Story Module!` });
    setSelectedDbmIds(new Set());
    setIsDbmImportOpen(false);
  };

  const handleRefreshAllDbmLinks = async () => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before refreshing pinned elements.' });
      return;
    }
    const linked = (elementsCatalog || EMPTY_ARRAY).filter(el => el.fields?.dbmRef || el.dbmRef || el.dbmId || el.fields?.dbmId);
    if (linked.length === 0) {
      showToast({ type: 'info', text: 'No DBM-linked elements found in this Story Module.' });
      return;
    }
    let updatedCount = 0;
    for (const el of linked) {
      const updated = pullElementFromOmnicortexDBM(el, dbData);
      if (updated) {
        await updateSavedElement(updated.id, updated);
        updatedCount++;
      }
    }
    showToast({ type: 'success', text: `Refreshed ${updatedCount} element(s) with canonical OmniCortex DBM records!` });
  };

  // Scoped lightweight catalog projection for activeType only (avoids projecting all 1,100+ items on tab/view mount)
  const typeElements = useUnifiedAdeCatalog({
    elementsCatalog: elementsCatalog || EMPTY_ARRAY,
    dbData,
    folioRoster: liveFolioRoster,
    publicPersonas: livePublicPersonas,
    targetType: activeType,
    skipSynthesisEnrichment: true
  });

  const deferredSearchTerm = useDeferredValue(searchTerm);

  const activeScenario = useMemo(() => {
    const list = universeState?.scenarios || [];
    const targetId = activeScenarioId || universeState?.activeScenarioId;
    const findNode = (nodes) => {
      for (const n of nodes || []) {
        if (n.id === targetId) return n;
        if (n.children?.length) {
          const found = findNode(n.children);
          if (found) return found;
        }
      }
      return null;
    };
    return findNode(list) || list[0] || null;
  }, [universeState, activeScenarioId]);

  const activeScenarioLinkIndex = useMemo(
    () => buildActiveScenarioLinkIndex(activeScenario),
    [activeScenario]
  );

  const isForgeElementLinked = useCallback(
    (elem) => isElementLinkedUsingIndex(elem, activeScenarioLinkIndex),
    [activeScenarioLinkIndex]
  );

  // Precompute source & subcategory counts in a single pass over typeElements
  const filterCounts = useMemo(() => {
    let cortex = 0;
    let modulePinned = 0;
    let moduleLocal = 0;
    let publicShared = 0;
    const propertySub = {};
    const personaSub = {};
    const metaphysicsSub = {};

    for (const e of typeElements) {
      if (e.isCortexAsset || e.isFolioPersona) cortex++;
      else moduleLocal++;
      if (e.isPinnedToModule) modulePinned++;
      if (e.isPublic) publicShared++;

      if (activeType === 'Property') {
        const sub = e.propertySubcategory || inferPropertySubcategory(e);
        propertySub[sub] = (propertySub[sub] || 0) + 1;
      } else if (activeType === 'Persona') {
        const pSub = e.personaSubcategory || (e.isFolioPersona ? 'folio' : e.dbmCategory === 'modular_characters' ? 'mcm' : 'story');
        personaSub[pSub] = (personaSub[pSub] || 0) + 1;
      } else if (activeType === 'Metaphysics') {
        const mSub = e.metaphysicsSubcategory || inferMetaphysicsSubcategory(e);
        metaphysicsSub[mSub] = (metaphysicsSub[mSub] || 0) + 1;
      }
    }
    return { cortex, modulePinned, moduleLocal, publicShared, propertySub, personaSub, metaphysicsSub };
  }, [typeElements, activeType]);

  const catalogFacets = useMemo(
    () => extractElementsCatalogFacets(typeElements, isForgeElementLinked),
    [typeElements, isForgeElementLinked]
  );

  const toggleFacetValue = useCallback((setter, value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  }, []);

  const clearAllCortexFilters = useCallback(() => {
    setSearchTerm('');
    setSourceFilter('all');
    setFilterLinkStatus('all');
    setFilterSources([]);
    setFilterSourceCollections([]);
    setFilterSubtypes([]);
    setFilterTLs([]);
    setFilterMLs([]);
    setFilterTags([]);
    setFilterDirectives([]);
    setFilterRailguards([]);
    if (activeType === 'Property' && setActivePropertySubcategory) setActivePropertySubcategory('all');
    if (activeType === 'Persona' && setActivePersonaSource) setActivePersonaSource('all');
    if (activeType === 'Metaphysics' && setActiveMetaphysicsSubcategory) setActiveMetaphysicsSubcategory('all');
  }, [activeType, setActivePropertySubcategory, setActivePersonaSource, setActiveMetaphysicsSubcategory]);

  const activeSubcategoryFilter =
    activeType === 'Property'
      ? activePropertySubcategory
      : activeType === 'Persona'
        ? activePersonaSource
        : activeType === 'Metaphysics'
          ? activeMetaphysicsSubcategory
          : 'all';

  const activePopoverFacetCount =
    (filterLinkStatus !== 'all' ? 1 : 0) +
    filterSources.length +
    filterSourceCollections.length +
    filterSubtypes.length +
    filterTLs.length +
    filterMLs.length +
    filterTags.length +
    filterDirectives.length +
    filterRailguards.length;

  const hasSearchQuery = Boolean(searchTerm.trim());
  const totalActiveFilterCount =
    activePopoverFacetCount +
    (hasSearchQuery ? 1 : 0) +
    (sourceFilter !== 'all' ? 1 : 0) +
    (activeSubcategoryFilter !== 'all' ? 1 : 0);

  // Filter & sort elements by source scope, subcategory, Cortex facets, search term, and sort order
  const filteredElements = useMemo(() => {
    const isCortexType = CORTEX_BACKED_ADE_TYPES.has(activeType);
    const preScoped = typeElements.filter((el) => {
      if (sourceFilter === 'module') {
        if (isCortexType ? !el.isPinnedToModule : (el.isCortexAsset || el.isFolioPersona)) return false;
      }
      if (sourceFilter === 'cortex' && isCortexType && !el.isCortexAsset && !el.isFolioPersona) return false;
      if (sourceFilter === 'public' && !el.isPublic) return false;

      if (activeType === 'Property' && activePropertySubcategory !== 'all') {
        const sub = el.propertySubcategory || inferPropertySubcategory(el);
        if (sub !== activePropertySubcategory) return false;
      }

      if (activeType === 'Persona' && activePersonaSource !== 'all') {
        const pSub = el.personaSubcategory || (el.isFolioPersona ? 'folio' : el.dbmCategory === 'modular_characters' ? 'mcm' : 'story');
        if (pSub !== activePersonaSource) return false;
      }

      if (activeType === 'Metaphysics' && activeMetaphysicsSubcategory !== 'all') {
        const mSub = el.metaphysicsSubcategory || inferMetaphysicsSubcategory(el);
        if (mSub !== activeMetaphysicsSubcategory) return false;
      }

      return true;
    });

    return filterAndSortElements(
      preScoped,
      {
        search: deferredSearchTerm,
        linkStatus: filterLinkStatus,
        filterSources,
        filterSourceCollections,
        filterSubtypes,
        filterTLs,
        filterMLs,
        filterTags,
        filterDirectives,
        filterRailguards,
        sortBy
      },
      isForgeElementLinked
    );
  }, [
    typeElements,
    sourceFilter,
    activeType,
    activePropertySubcategory,
    activePersonaSource,
    activeMetaphysicsSubcategory,
    deferredSearchTerm,
    filterLinkStatus,
    filterSources,
    filterSourceCollections,
    filterSubtypes,
    filterTLs,
    filterMLs,
    filterTags,
    filterDirectives,
    filterRailguards,
    sortBy,
    isForgeElementLinked
  ]);

  const forgeFacetSections = useMemo(() => {
    const sections = [];
    if (activeScenario) {
      sections.push({
        id: 'linkStatus',
        label: 'Link Status',
        type: 'pills',
        tone: 'cyan',
        emptyHidden: false,
        options: [
          { id: 'linked', label: 'Linked', pillLabel: `Linked (${catalogFacets.linkCounts.linked})`, count: catalogFacets.linkCounts.linked },
          { id: 'unlinked', label: 'Unlinked', pillLabel: `Unlinked (${catalogFacets.linkCounts.unlinked})`, count: catalogFacets.linkCounts.unlinked }
        ],
        selected: filterLinkStatus !== 'all' ? [filterLinkStatus] : [],
        onToggle: (id) => setFilterLinkStatus((prev) => (prev === id ? 'all' : id)),
        onClear: () => setFilterLinkStatus('all')
      });
    }
    sections.push(
      {
        id: 'sources',
        label: 'Source',
        type: 'checkboxes',
        tone: 'cyan',
        options: catalogFacets.sources,
        selected: filterSources,
        onToggle: (id) => toggleFacetValue(setFilterSources, id),
        onClear: () => setFilterSources([])
      },
      {
        id: 'sourceCollections',
        label: 'Source Collection',
        type: 'checkboxes',
        tone: 'amber',
        options: catalogFacets.sourceCollections || [],
        selected: filterSourceCollections,
        onToggle: (id) => toggleFacetValue(setFilterSourceCollections, id),
        onClear: () => setFilterSourceCollections([])
      },
      {
        id: 'subtypes',
        label: 'Subtype / Category',
        type: 'checkboxes',
        tone: 'purple',
        options: catalogFacets.subtypes,
        selected: filterSubtypes,
        onToggle: (id) => toggleFacetValue(setFilterSubtypes, id),
        onClear: () => setFilterSubtypes([])
      },
      {
        id: 'techLevels',
        label: 'Tech Level (TL)',
        type: 'pills',
        tone: 'amber',
        options: catalogFacets.techLevels.map((tl) => ({
          id: tl.id,
          label: `TL ${tl.id}`,
          pillLabel: `TL ${tl.id} (${tl.count})`,
          count: tl.count
        })),
        selected: filterTLs,
        onToggle: (id) => toggleFacetValue(setFilterTLs, id),
        onClear: () => setFilterTLs([])
      },
      {
        id: 'metaLevels',
        label: 'Meta Level (ML)',
        type: 'pills',
        tone: 'purple',
        options: catalogFacets.metaLevels.map((ml) => ({
          id: ml.id,
          label: `ML ${ml.id}`,
          pillLabel: `ML ${ml.id} (${ml.count})`,
          count: ml.count
        })),
        selected: filterMLs,
        onToggle: (id) => toggleFacetValue(setFilterMLs, id),
        onClear: () => setFilterMLs([])
      },
      {
        id: 'tags',
        label: 'Tags & Creators',
        type: 'checkboxes',
        tone: 'emerald',
        icon: 'tag',
        options: catalogFacets.tags,
        selected: filterTags,
        onToggle: (id) => toggleFacetValue(setFilterTags, id),
        onClear: () => setFilterTags([])
      },
      {
        id: 'directives',
        label: 'Directives (+Keywords)',
        type: 'checkboxes',
        tone: 'amber',
        options: catalogFacets.directives || [],
        selected: filterDirectives,
        onToggle: (id) => toggleFacetValue(setFilterDirectives, id),
        onClear: () => setFilterDirectives([])
      },
      {
        id: 'railguards',
        label: 'Railguards (-Keywords)',
        type: 'checkboxes',
        tone: 'rose',
        options: catalogFacets.railguards || [],
        selected: filterRailguards,
        onToggle: (id) => toggleFacetValue(setFilterRailguards, id),
        onClear: () => setFilterRailguards([])
      }
    );
    return sections;
  }, [
    activeScenario,
    catalogFacets,
    filterLinkStatus,
    filterSources,
    filterSourceCollections,
    filterSubtypes,
    filterTLs,
    filterMLs,
    filterTags,
    filterDirectives,
    filterRailguards,
    toggleFacetValue
  ]);

  const forgeFilterGems = useMemo(() => {
    const list = [];
    if (hasSearchQuery) {
      list.push({
        key: 'search',
        label: `"${searchTerm.trim()}"`,
        tone: 'slate',
        removeAriaLabel: 'Remove search filter',
        onRemove: () => setSearchTerm('')
      });
    }
    if (sourceFilter !== 'all') {
      list.push({
        key: 'sourceScope',
        label: SOURCE_LABELS[sourceFilter] || sourceFilter,
        tone: 'cyan',
        removeAriaLabel: 'Remove quick source filter',
        onRemove: () => setSourceFilter('all')
      });
    }
    if (activeSubcategoryFilter !== 'all') {
      const subMatch =
        PROPERTY_SUBCATEGORIES.find((s) => s.id === activeSubcategoryFilter) ||
        PERSONA_SUBCATEGORIES.find((s) => s.id === activeSubcategoryFilter) ||
        METAPHYSICS_SUBCATEGORIES.find((s) => s.id === activeSubcategoryFilter);
      const subLabel = subMatch?.label || activeSubcategoryFilter;
      list.push({
        key: 'subcatScope',
        label: subLabel,
        tone: 'amber',
        removeAriaLabel: 'Remove subcategory filter',
        onRemove: () => {
          if (activeType === 'Property' && setActivePropertySubcategory) setActivePropertySubcategory('all');
          if (activeType === 'Persona' && setActivePersonaSource) setActivePersonaSource('all');
          if (activeType === 'Metaphysics' && setActiveMetaphysicsSubcategory) setActiveMetaphysicsSubcategory('all');
        }
      });
    }
    if (filterLinkStatus !== 'all') {
      list.push({
        key: 'linkStatus',
        label: filterLinkStatus === 'linked' ? 'Linked' : 'Unlinked',
        tone: 'cyan',
        removeAriaLabel: 'Remove link status filter',
        onRemove: () => setFilterLinkStatus('all')
      });
    }
    filterSources.forEach((src) => {
      list.push({
        key: `src_${src}`,
        label: SOURCE_LABELS[src] || src,
        tone: 'cyan',
        removeAriaLabel: `Remove source filter ${SOURCE_LABELS[src] || src}`,
        onRemove: () => toggleFacetValue(setFilterSources, src)
      });
    });
    filterSourceCollections.forEach((col) => {
      list.push({
        key: `col_${col}`,
        label: col,
        tone: 'amber',
        removeAriaLabel: `Remove collection filter ${col}`,
        onRemove: () => toggleFacetValue(setFilterSourceCollections, col)
      });
    });
    filterSubtypes.forEach((sub) => {
      list.push({
        key: `sub_${sub}`,
        label: sub,
        tone: 'purple',
        removeAriaLabel: `Remove subtype filter ${sub}`,
        onRemove: () => toggleFacetValue(setFilterSubtypes, sub)
      });
    });
    filterTLs.forEach((tl) => {
      list.push({
        key: `tl_${tl}`,
        label: `TL ${tl}`,
        tone: 'amber',
        removeAriaLabel: `Remove TL ${tl} filter`,
        onRemove: () => toggleFacetValue(setFilterTLs, tl)
      });
    });
    filterMLs.forEach((ml) => {
      list.push({
        key: `ml_${ml}`,
        label: `ML ${ml}`,
        tone: 'purple',
        removeAriaLabel: `Remove ML ${ml} filter`,
        onRemove: () => toggleFacetValue(setFilterMLs, ml)
      });
    });
    filterTags.forEach((tag) => {
      list.push({
        key: `tag_${tag}`,
        label: tag,
        tone: 'emerald',
        removeAriaLabel: `Remove tag filter ${tag}`,
        onRemove: () => toggleFacetValue(setFilterTags, tag)
      });
    });
    filterDirectives.forEach((kw) => {
      list.push({
        key: `dir_${kw}`,
        label: `+${kw}`,
        tone: 'amber',
        removeAriaLabel: `Remove directive filter ${kw}`,
        onRemove: () => toggleFacetValue(setFilterDirectives, kw)
      });
    });
    filterRailguards.forEach((kw) => {
      list.push({
        key: `rg_${kw}`,
        label: `-${kw}`,
        tone: 'rose',
        removeAriaLabel: `Remove railguard filter ${kw}`,
        onRemove: () => toggleFacetValue(setFilterRailguards, kw)
      });
    });
    return list;
  }, [
    hasSearchQuery,
    searchTerm,
    sourceFilter,
    activeSubcategoryFilter,
    activeType,
    filterLinkStatus,
    filterSources,
    filterSourceCollections,
    filterSubtypes,
    filterTLs,
    filterMLs,
    filterTags,
    filterDirectives,
    filterRailguards,
    setActivePropertySubcategory,
    setActivePersonaSource,
    setActiveMetaphysicsSubcategory,
    toggleFacetValue
  ]);

  // Progressive windowed rendering for large catalogs (e.g., Property 800+, Metaphysics 200+)
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH_SIZE);
  const loadMoreRef = useRef(null);
  const dragDepthRef = useRef(0);

  useEffect(() => {
    setVisibleLimit(PAGE_BATCH_SIZE);
    setGroupLimits({});
  }, [
    activeType,
    sourceFilter,
    activePropertySubcategory,
    activePersonaSource,
    activeMetaphysicsSubcategory,
    deferredSearchTerm,
    filterLinkStatus,
    filterSources,
    filterSourceCollections,
    filterSubtypes,
    filterTLs,
    filterMLs,
    filterTags,
    filterDirectives,
    filterRailguards,
    sortBy
  ]);

  useEffect(() => {
    const node = loadMoreRef.current;
    if (!node || visibleLimit >= filteredElements.length) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleLimit((prev) => Math.min(prev + PAGE_BATCH_SIZE, filteredElements.length));
        }
      },
      { rootMargin: '320px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visibleLimit, filteredElements.length]);

  const visibleElements = useMemo(
    () => (filteredElements.length > visibleLimit ? filteredElements.slice(0, visibleLimit) : filteredElements),
    [filteredElements, visibleLimit]
  );

  const groupedElements = useMemo(
    () => (groupBySource ? groupElementsBySource(filteredElements) : EMPTY_ARRAY),
    [groupBySource, filteredElements]
  );

  const handleApplySourceCollection = async (selectedElements, targetCollection) => {
    if (isStoryReadOnly || !Array.isArray(selectedElements) || selectedElements.length === 0) return;
    const cleanCollection = String(targetCollection || '').trim();
    const now = new Date().toISOString();
    const updates = selectedElements.map((el) => {
      const nextFields = { ...(el.fields || {}) };
      if (cleanCollection) {
        nextFields.sourceCollection = cleanCollection;
      } else {
        delete nextFields.sourceCollection;
      }
      const nextEl = {
        ...el,
        fields: nextFields,
        updatedAt: now
      };
      if (cleanCollection) {
        nextEl.sourceCollection = cleanCollection;
      } else {
        delete nextEl.sourceCollection;
      }
      return nextEl;
    });

    if (typeof batchUpdateSavedElements === 'function') {
      await batchUpdateSavedElements(updates);
    } else if (typeof updateSavedElement === 'function') {
      for (const updated of updates) {
        await updateSavedElement(updated.id, updated);
      }
    }
    showToast({
      type: 'success',
      text: cleanCollection
        ? `Assigned "${cleanCollection}" to ${updates.length} element(s)!`
        : `Cleared source collection from ${updates.length} element(s).`
    });
  };

  const handleTogglePinToModule = async (el, e) => {
    if (e) e.stopPropagation();
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before pinning or unpinning elements.' });
      return;
    }
    AudioService.playTerminalBeep(1160, 0.025);

    if (el.isPinnedToModule && (el.isCortexAsset || el.isFolioPersona)) {
      const targetModuleId = el.moduleElementId || el.id;
      const ok = await deleteSavedElement(targetModuleId);
      if (ok !== false) {
        showToast({
          type: 'info',
          text: `Unpinned "${el.title || el.name}" from active Story Module (Cortex/Folio asset preserved).`
        });
      }
      return;
    }

    const pinId = el.moduleElementId || `pin_${el.id}`;
    const cleanSource = { ...el };
    delete cleanSource.cortexRaw;
    delete cleanSource.searchHaystack;
    delete cleanSource.previewText;
    delete cleanSource.personaData;
    delete cleanSource.vttUnitData;

    const pinnedElem = {
      ...cleanSource,
      id: pinId,
      moduleElementId: pinId,
      type: normalizeElementType(el.type),
      isPinnedToModule: true,
      dbmSyncStatus: el.isCortexAsset ? 'synced' : (el.dbmSyncStatus || 'standalone'),
      fields: {
        ...(el.fields || {}),
        ...(el.dbmId ? { dbmRef: el.dbmId, dbmId: el.dbmId, dbmCategory: el.dbmCategory } : {})
      },
      updatedAt: new Date().toISOString()
    };
    const saved = await updateSavedElement(pinnedElem.id, pinnedElem);
    if (saved !== false && saved !== null) {
      showToast({
        type: 'success',
        text: `Pinned "${pinnedElem.title || pinnedElem.name}" into active Story Module!`
      });
    }
  };

  const handleToggleScenarioLink = useCallback(
    (elem, shouldLink) => {
      if (isStoryReadOnly || typeof updateStory !== 'function' || !activeScenario?.id || !elem) return;
      const elemIds = [elem.id, elem.moduleElementId].filter(Boolean);
      const primaryId = elem.id || elem.moduleElementId;
      if (!primaryId) return;

      const existingLinked = Array.isArray(activeScenario.linkedElements) ? activeScenario.linkedElements : [];
      const existingHub = Array.isArray(activeScenario.assetHub) ? activeScenario.assetHub : [];

      if (shouldLink) {
        const nextLinked = elemIds.some((id) => existingLinked.includes(id))
          ? existingLinked
          : [...existingLinked, primaryId];
        const alreadyInHub = existingHub.some((entry) => {
          const assetId = typeof entry === 'string' ? entry : entry?.assetId;
          return assetId && elemIds.includes(assetId);
        });
        const nextHub = alreadyInHub
          ? existingHub
          : [
              ...existingHub,
              {
                assetId: primaryId,
                assetTitle: elem.title || elem.name || 'Untitled',
                assetType: elem.type || 'Element',
                importance: 'typical',
                annotation: ''
              }
            ];
        updateStory(activeScenario.id, {
          linkedElements: nextLinked,
          assetHub: nextHub
        });
        showToast({ type: 'success', text: `Linked "${elem.title || elem.name}" to ${activeScenario.title || 'Active Scenario'}` });
      } else {
        const nextLinked = existingLinked.filter((id) => !elemIds.includes(id));
        const nextHub = existingHub.filter((entry) => {
          const assetId = typeof entry === 'string' ? entry : entry?.assetId;
          return !assetId || !elemIds.includes(assetId);
        });
        const patch = {
          linkedElements: nextLinked,
          assetHub: nextHub
        };
        const currentContent = String(activeScenario.content || '');
        const strippedContent = stripElementMentionFromContent(currentContent, elem);
        if (strippedContent !== currentContent) {
          patch.content = strippedContent;
        }
        updateStory(activeScenario.id, patch);
        showToast({ type: 'info', text: `Unlinked "${elem.title || elem.name}" from ${activeScenario.title || 'Active Scenario'}` });
      }
    },
    [isStoryReadOnly, updateStory, activeScenario]
  );

  const handleCreateNew = () => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before creating elements.' });
      return;
    }
    AudioService.playTerminalBeep(1180, 0.03);
    setModalInitialMode('guided');
    setModalInitialSeedTab('spark');
    const seedSubcategory =
      activeType === 'Property'
        ? (activePropertySubcategory !== 'all' ? activePropertySubcategory : 'gear')
        : undefined;
    const seedPersonaTrack =
      activeType === 'Persona'
        ? (activePersonaSource !== 'all' ? activePersonaSource : 'story')
        : undefined;
    const seedMetaphysicsSub =
      activeType === 'Metaphysics'
        ? (activeMetaphysicsSubcategory !== 'all' ? activeMetaphysicsSubcategory : 'invocations')
        : undefined;
    const seedCollection = filterSourceCollections.length === 1 ? filterSourceCollections[0] : '';
    setSelectedElement({
      id: `elem_${Date.now()}`,
      title: '',
      type: activeType,
      ...(seedCollection ? { sourceCollection: seedCollection } : {}),
      ...(seedSubcategory ? { propertySubcategory: seedSubcategory } : {}),
      ...(seedPersonaTrack ? { personaSubcategory: seedPersonaTrack } : {}),
      ...(seedMetaphysicsSub ? { metaphysicsSubcategory: seedMetaphysicsSub } : {}),
      content: '',
      fields: {
        ...(seedCollection ? { sourceCollection: seedCollection } : {}),
        ...(seedSubcategory ? { propertySubcategory: seedSubcategory, itemCategory: seedSubcategory } : {}),
        ...(seedPersonaTrack ? { personaSubcategory: seedPersonaTrack } : {}),
        ...(seedMetaphysicsSub ? { metaphysicsSubcategory: seedMetaphysicsSub } : {})
      }
    });
    setIsEditModalOpen(true);
  };

  const handleOpenBlueprints = () => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before seeding blueprints.' });
      return;
    }
    AudioService.playTerminalBeep(1240, 0.03);
    setModalInitialMode('guided');
    setModalInitialSeedTab('blueprint');
    const seedSubcategory =
      activeType === 'Property'
        ? (activePropertySubcategory !== 'all' ? activePropertySubcategory : 'gear')
        : undefined;
    const seedMetaphysicsSub =
      activeType === 'Metaphysics'
        ? (activeMetaphysicsSubcategory !== 'all' ? activeMetaphysicsSubcategory : 'invocations')
        : undefined;
    const seedCollection = filterSourceCollections.length === 1 ? filterSourceCollections[0] : '';
    setSelectedElement({
      id: `elem_${Date.now()}`,
      title: '',
      type: activeType,
      ...(seedCollection ? { sourceCollection: seedCollection } : {}),
      ...(seedSubcategory ? { propertySubcategory: seedSubcategory } : {}),
      ...(seedMetaphysicsSub ? { metaphysicsSubcategory: seedMetaphysicsSub } : {}),
      content: '',
      fields: {
        ...(seedCollection ? { sourceCollection: seedCollection } : {}),
        ...(seedSubcategory ? { propertySubcategory: seedSubcategory, itemCategory: seedSubcategory } : {}),
        ...(seedMetaphysicsSub ? { metaphysicsSubcategory: seedMetaphysicsSub } : {})
      }
    });
    setIsEditModalOpen(true);
  };

  const handleEdit = (el) => {
    const hydrated = hydrateAdeElement(el, dbData) || el;
    setModalInitialMode('sheet');
    setModalInitialSeedTab('spark');
    setSelectedElement({
      ...hydrated,
      type: normalizeElementType(hydrated.type)
    });
    setIsEditModalOpen(true);
  };

  const handleSave = async (updatedElement, options = {}) => {
    const res = await persistAdeElement({
      element: updatedElement,
      elementsCatalog,
      updateSavedElement,
      saveEntry,
      saveCurrentToRoster,
      showToast,
      isStoryReadOnly: Boolean(isStoryReadOnly),
      fromEditModal: true,
      isAdmin: Boolean(isAdmin),
      activeStoryId: universeState?.id || null
    });
    if (!res) return null;
    if (options?.closeAfter !== false) {
      setIsEditModalOpen(false);
      setSelectedElement(null);
    }
    return res;
  };

  const handleDeleteAsset = async (el) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before deleting module elements.' });
      return false;
    }
    const targetModuleId = el.moduleElementId || el.id;
    const inModule = (elementsCatalog || []).some(e => e.id === el.id || e.id === el.moduleElementId);
    if (!inModule && (el.isCortexAsset || el.isFolioPersona || el.fields?.dbmRef || el.dbmRef || el.dbmId)) {
      return false;
    }
    return await deleteSavedElement(targetModuleId);
  };

  const handleOpenFolioAsset = (el) => {
    if (el?.folioDocId && typeof switchRosterCharacter === 'function') {
      switchRosterCharacter(el.folioDocId);
    }
    navigate('/folio');
  };

  const handleOpenCodexAsset = (el) => {
    if (el?.codexMatrixId) {
      navigate(`/codex?matrix=${el.codexMatrixId}`);
    }
  };

  const handlePullDbmAsset = async (el) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone this project before pulling DBM updates.' });
      return;
    }
    const updated = pullElementFromOmnicortexDBM(el, dbData);
    if (updated) {
      await updateSavedElement(updated.id, updated);
      showToast({ type: 'success', text: `Pulled canonical updates from DBM for ${updated.title}!` });
    } else {
      showToast({ type: 'warning', text: `No matching record found in Omnicortex DBM for ${el.title}.` });
    }
  };

  const handleExportAimeAsset = (el) => {
    const hydrated = hydrateAdeElement(el, dbData) || el;
    downloadAimeAssetFile(hydrated);
    showToast({
      type: 'success',
      text: `Exported ${hydrated.title || hydrated.name} as portable ${getElementFileExtension(hydrated.type, hydrated.propertySubcategory)} asset!`
    });
  };

  const handleExportMarkdownAsset = (el) => {
    const hydrated = hydrateAdeElement(el, dbData) || el;
    downloadElementMarkdownFile({ ...hydrated, name: hydrated.title || hydrated.name });
    showToast({ type: 'info', text: `Exported ${hydrated.title || hydrated.name} to ELEMENTS.md markdown.` });
  };

  const handleDeleteDraftAsset = async (el) => {
    const targetName = el.title || 'Untitled Element';
    if (await confirmTypedDeletion(targetName, (el.type || 'story element').toLowerCase())) {
      await handleDeleteAsset(el);
    }
  };

  return (
    <div 
      className="flex h-full w-full overflow-hidden bg-[#0a0a0e] text-slate-100 font-sans relative select-none"
      onDragEnter={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragDepthRef.current += 1;
        setIsDraggingOver(true);
      }}
      onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
      onDragLeave={(e) => {
        e.preventDefault();
        e.stopPropagation();
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
        if (dragDepthRef.current === 0) setIsDraggingOver(false);
      }}
      onDrop={async (e) => {
        e.preventDefault();
        e.stopPropagation();
        dragDepthRef.current = 0;
        setIsDraggingOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          await processImportFiles(Array.from(e.dataTransfer.files));
        }
      }}
    >
      {/* Drag & Drop Visual Overlay */}
      {isDraggingOver && (
        <div className="absolute inset-0 z-50 bg-black/85 border-2 border-dashed border-amber-500 rounded-2xl flex flex-col items-center justify-center p-6 text-center backdrop-blur-md animate-in fade-in pointer-events-none">
          <Sparkles size={48} className="text-amber-400 animate-pulse mb-3" />
          <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-1">
            Drop Portable AIME Assets Here
          </h3>
          <p className="text-xs text-amber-200/80 max-w-md">
            Instantly ingest .persona, .property, .setting, .world, .species, .tech, .item, .philosophy, .scene, .aime, .json, .zip, or .md packs into your project.
          </p>
        </div>
      )}

      {/* Forge Glow Background */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Left Sidebar for Element Types (only shown when standalone outside ADE Nav Rail) */}
      {!hideSidebar && (
        <aside className="w-64 h-full bg-[#0d1117]/80 backdrop-blur-xl border-r border-slate-800/60 flex flex-col shrink-0 p-4 gap-2 overflow-y-auto relative z-10">
          <div className="text-[10px] font-bold text-cyan-400/80 uppercase tracking-widest px-2 mb-2 border-b border-slate-800 pb-2 flex items-center justify-between">
            <span>Element Types</span>
          </div>
          
          {ELEMENT_TYPES.map(type => {
            const isActive = activeType === type;
            return (
              <button
                key={type}
                onClick={() => { setActiveType(type); setSearchTerm(''); }}
                className={`w-full text-left px-3 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-between group border ${
                  isActive
                    ? `${getTypePillStyle(type)} shadow-[0_0_15px_rgba(245,158,11,0.15)] ring-1 ring-amber-500/30`
                    : 'bg-slate-900/60 text-slate-400 border-slate-800/80 hover:text-white hover:bg-slate-800/80 hover:border-slate-700/60'
                }`}
              >
                <span className="truncate">{type}</span>
              </button>
            );
          })}
        </aside>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden p-4 md:p-6 relative z-10">
        {/* Header Bar */}
      <ElementForgeHeader
        onBackToStory={onBackToStory}
        hideSidebar={hideSidebar}
        activeType={activeType}
        setActiveType={setActiveType}
        setSearchTerm={setSearchTerm}
        isSearchDrawerOpen={isSearchDrawerOpen}
        setIsSearchDrawerOpen={setIsSearchDrawerOpen}
        totalActiveFilterCount={totalActiveFilterCount}
        groupBySource={groupBySource}
        handleToggleGroupBySource={handleToggleGroupBySource}
        handleSetViewMode={handleSetViewMode}
        viewMode={viewMode}
        handleCreateNew={handleCreateNew}
        actionsMenuRef={actionsMenuRef}
        setIsActionsMenuOpen={setIsActionsMenuOpen}
        isActionsMenuOpen={isActionsMenuOpen}
        handleOpenBlueprints={handleOpenBlueprints}
        setIsArtistHubOpen={setIsArtistHubOpen}
        setIsAimeFlyoutOpen={setIsAimeFlyoutOpen}
        fileInputRef={fileInputRef}
        setIsIngestionGuideOpen={setIsIngestionGuideOpen}
        isStoryReadOnly={isStoryReadOnly}
        setIsSourceAssignOpen={setIsSourceAssignOpen}
        filteredElements={filteredElements}
        matchingDbmItems={matchingDbmItems}
        elementsCatalog={elementsCatalog}
        setIsDbmImportOpen={setIsDbmImportOpen}
        handleRefreshAllDbmLinks={handleRefreshAllDbmLinks}
        processImportFiles={processImportFiles}
      />

        {/* Collapsible OmniCortex Search & Dynamic Multi-Select Filters Drawer */}
        <div className="mb-3 rounded-2xl border border-slate-800/80 shadow-lg shrink-0 relative z-20 empty:hidden">
          <AdeCortexSearchFilterDrawer
            id="forge-search-drawer"
            isOpen={isSearchDrawerOpen}
            onClose={() => setIsSearchDrawerOpen(false)}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            searchPlaceholder={`Search ${activeType.toLowerCase()}...`}
            facetSections={forgeFacetSections}
            activePopoverFilterCount={activePopoverFacetCount}
            onClearAllFilters={clearAllCortexFilters}
            onResetAll={clearAllCortexFilters}
            hasAnyActiveFilter={totalActiveFilterCount > 0}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortAriaLabel="Sort elements"
            sortOptions={[
              { value: 'name_asc', label: 'Sort: A → Z' },
              { value: 'name_desc', label: 'Sort: Z → A' },
              { value: 'source_group', label: 'Sort: Source Group' },
              { value: 'updated', label: 'Sort: Updated' },
              { value: 'origin', label: 'Sort: Module First' },
              { value: 'tl_desc', label: 'Tech Level (High → Low)' },
              { value: 'tl_asc', label: 'Tech Level (Low → High)' },
              { value: 'ml_desc', label: 'Meta Level (High → Low)' },
              { value: 'ml_asc', label: 'Meta Level (Low → High)' },
              { value: 'linked_first', label: 'Linked First' }
            ]}
            accent="amber"
          />

          <AdeCortexActiveFilterGems
            testId="forge-active-filter-gems"
            gems={forgeFilterGems}
            filteredCount={filteredElements.length}
            totalCount={typeElements.length}
            itemLabel={`${activeType.toLowerCase()} elements`}
            onClearAll={clearAllCortexFilters}
            clearAllLabel="Clear All Filters"
          />
        </div>

        {/* Scrollable Catalog Area (Filters + Assets scroll together) */}
        <div
          className="flex-1 overflow-y-auto min-h-0 pr-2 relative z-0"
          data-testid="forge-catalog-scroll"
        >
          {/* Consolidated Source & Subcategory Filter Bars (Collapsible & Scrollable with Catalog) */}
      <ElementForgeFilterBars
        activeType={activeType}
        typeElements={typeElements}
        filterCounts={filterCounts}
        sourceFilter={sourceFilter}
        activePropertySubcategory={activePropertySubcategory}
        activePersonaSource={activePersonaSource}
        activeMetaphysicsSubcategory={activeMetaphysicsSubcategory}
        toggleSourceFilterOpen={toggleSourceFilterOpen}
        isSourceFilterOpen={isSourceFilterOpen}
        filteredElements={filteredElements}
        loadPublicElements={loadPublicElements}
        setSourceFilter={setSourceFilter}
        isStoryReadOnly={isStoryReadOnly}
        setIsSourceAssignOpen={setIsSourceAssignOpen}
        catalogFacets={catalogFacets}
        filterSourceCollections={filterSourceCollections}
        toggleFacetValue={toggleFacetValue}
        setFilterSourceCollections={setFilterSourceCollections}
        toggleSubcategoryFilterOpen={toggleSubcategoryFilterOpen}
        isSubcategoryFilterOpen={isSubcategoryFilterOpen}
        setActivePropertySubcategory={setActivePropertySubcategory}
        setActivePersonaSource={setActivePersonaSource}
        setActiveMetaphysicsSubcategory={setActiveMetaphysicsSubcategory}
      />

      <ElementForgeCatalogView
        activeScenarioLinkIndex={activeScenarioLinkIndex}
        handleEdit={handleEdit}
        isStoryReadOnly={isStoryReadOnly}
        updateStory={updateStory}
        activeScenario={activeScenario}
        handleToggleScenarioLink={handleToggleScenarioLink}
        handleTogglePinToModule={handleTogglePinToModule}
        handleOpenFolioAsset={handleOpenFolioAsset}
        handleOpenCodexAsset={handleOpenCodexAsset}
        handlePullDbmAsset={handlePullDbmAsset}
        handleExportAimeAsset={handleExportAimeAsset}
        handleExportMarkdownAsset={handleExportMarkdownAsset}
        handleDeleteDraftAsset={handleDeleteDraftAsset}
        activeType={activeType}
        filteredElements={filteredElements}
        handleCreateNew={handleCreateNew}
        handleOpenBlueprints={handleOpenBlueprints}
        groupBySource={groupBySource}
        groupedElements={groupedElements}
        setCollapsedGroups={setCollapsedGroups}
        collapsedGroups={collapsedGroups}
        groupLimits={groupLimits}
        PAGE_BATCH_SIZE={PAGE_BATCH_SIZE}
        toggleGroupCollapse={toggleGroupCollapse}
        viewMode={viewMode}
        setGroupLimits={setGroupLimits}
        visibleElements={visibleElements}
        visibleLimit={visibleLimit}
        loadMoreRef={loadMoreRef}
        setVisibleLimit={setVisibleLimit}
      />
        </div>
      </main>

      {/* Artist Hub Modal */}
      <ElementForgeModals
        isArtistHubOpen={isArtistHubOpen}
        setIsArtistHubOpen={setIsArtistHubOpen}
        isStoryReadOnly={isStoryReadOnly}
        activeType={activeType}
        activePropertySubcategory={activePropertySubcategory}
        activePersonaSource={activePersonaSource}
        activeMetaphysicsSubcategory={activeMetaphysicsSubcategory}
        searchTerm={searchTerm}
        elementsCatalog={elementsCatalog}
        updateSavedElement={updateSavedElement}
        saveEntry={saveEntry}
        saveCurrentToRoster={saveCurrentToRoster}
        isAdmin={isAdmin}
        universeState={universeState}
        isAimeFlyoutOpen={isAimeFlyoutOpen}
        setIsAimeFlyoutOpen={setIsAimeFlyoutOpen}
        filteredElements={filteredElements}
        isDbmImportOpen={isDbmImportOpen}
        setIsDbmImportOpen={setIsDbmImportOpen}
        matchingDbmItems={matchingDbmItems}
        dbmSearchTerm={dbmSearchTerm}
        setDbmSearchTerm={setDbmSearchTerm}
        selectedDbmIds={selectedDbmIds}
        setSelectedDbmIds={setSelectedDbmIds}
        handleImportSelectedDbm={handleImportSelectedDbm}
        isIngestionGuideOpen={isIngestionGuideOpen}
        setIsIngestionGuideOpen={setIsIngestionGuideOpen}
        isSourceAssignOpen={isSourceAssignOpen}
        setIsSourceAssignOpen={setIsSourceAssignOpen}
        EMPTY_ARRAY={EMPTY_ARRAY}
        catalogFacets={catalogFacets}
        handleApplySourceCollection={handleApplySourceCollection}
        isEditModalOpen={isEditModalOpen}
        setIsEditModalOpen={setIsEditModalOpen}
        setSelectedElement={setSelectedElement}
        selectedElement={selectedElement}
        handleSave={handleSave}
        handleDeleteAsset={handleDeleteAsset}
        deleteSavedElement={deleteSavedElement}
        dbmDeleteEntry={dbmDeleteEntry}
        modalInitialMode={modalInitialMode}
        modalInitialSeedTab={modalInitialSeedTab}
        activeScenario={activeScenario}
      />
    </div>
  );
};

export default ElementForge;
