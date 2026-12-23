/**
 * @file DashboardCatalogPanel.jsx
 * @description Tabbed catalog panel for Stories, Maps, VTT Sessions, Personas, and Activity Feed.
 * Features clickable links to open items, folder filtering, and custom sorting.
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Map, 
  Play, 
  User, 
  Activity, 
  Folder, 
  ExternalLink, 
  Plus, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  Database,
  ArrowUp,
  ArrowDown,
  Trash2,
  LayoutGrid,
  List
} from 'lucide-react';
import { useStory } from '../../../context/CampaignContext';
import { useDBM } from '../../../context/DBMContext';
import { useFolio } from '../../../context/FolioContext';
import { useConfirm } from '../../../context/ConfirmContext';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { buildUnifiedAdeCatalog } from '../../../utils/cortexAdeAssetBridge';
import { getTypePillStyle } from '../ElementForge/elementSchemas';
import {
  SOURCE_LABELS,
  extractElementsCatalogFacets,
  filterAndSortElements,
  getElementSourceCollection,
  groupElementsBySource
} from '../Weaver/tabs/elementsCatalogFilters';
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
  getFolders, 
  getItemFolderAssignments, 
  assignItemToFolder, 
  moveItemInFolder, 
  sortContentItems, 
  FOLDERS_UPDATE_EVENT 
} from '../../../services/customFolderService';
import FolderOrganizerModal from '../../../components/StoryFoundry/FolderOrganizerModal';
import { AudioService } from '../../../services/audioService';

export const DashboardCatalogPanel = () => {
  const navigate = useNavigate();
  const confirm = useConfirm();
  const { 
    universeState, 
    storyCatalog, 
    mapsCatalog, 
    elementsCatalog, 
    openStory, 
    createNewStory,
    deleteStoryProject,
    deleteSavedMap,
    deleteMap
  } = useStory();
  
  const { dbData = {} } = useDBM() || {};
  const folio = useFolio() || {};
  const personaRoster = folio.personaRoster || folio.roster || [];
  const switchRosterCharacter = folio.switchRosterCharacter;

  // Active Tab: 'stories' | 'elements' | 'maps' | 'vtt' | 'personas' | 'activity'
  const [activeTab, setActiveTab] = useState('stories');

  // Search, Sort, and Cortex Multi-Select Facet states
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent'); // 'custom' | 'recent' | 'name_asc' | 'name_desc' | 'tl_desc' | 'tl_asc' | 'ml_desc' | 'ml_asc' | 'type_asc'
  const [activeFolderId, setActiveFolderId] = useState('all'); // 'unfiled' | folderId | 'all'
  const [elementsLimit, setElementsLimit] = useState(80);

  // Tab-aware Cortex facet states
  const [filterTypes, setFilterTypes] = useState([]);
  const [filterSources, setFilterSources] = useState([]);
  const [filterSourceCollections, setFilterSourceCollections] = useState([]);
  const [filterSubtypes, setFilterSubtypes] = useState([]);
  const [filterTLs, setFilterTLs] = useState([]);
  const [filterMLs, setFilterMLs] = useState([]);
  const [filterTags, setFilterTags] = useState([]);
  const [filterDirectives, setFilterDirectives] = useState([]);
  const [filterRailguards, setFilterRailguards] = useState([]);
  const [filterStoryStatus, setFilterStoryStatus] = useState([]);
  const [filterGridTypes, setFilterGridTypes] = useState([]);
  const [filterVttEntryTypes, setFilterVttEntryTypes] = useState([]);
  const [filterPersonaSpecies, setFilterPersonaSpecies] = useState([]);
  const [filterPersonaRoles, setFilterPersonaRoles] = useState([]);

  const toggleFacetValue = useCallback((setter, value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  }, []);

  const clearTabFacets = useCallback(() => {
    setFilterTypes([]);
    setFilterSources([]);
    setFilterSourceCollections([]);
    setFilterSubtypes([]);
    setFilterTLs([]);
    setFilterMLs([]);
    setFilterTags([]);
    setFilterDirectives([]);
    setFilterRailguards([]);
    setFilterStoryStatus([]);
    setFilterGridTypes([]);
    setFilterVttEntryTypes([]);
    setFilterPersonaSpecies([]);
    setFilterPersonaRoles([]);
  }, []);

  const clearAllFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFolderId('all');
    clearTabFacets();
  }, [clearTabFacets]);

  useEffect(() => {
    clearTabFacets();
    if (activeTab !== 'elements' && ['tl_desc', 'tl_asc', 'ml_desc', 'ml_asc', 'type_asc', 'source_group'].includes(sortBy)) {
      setSortBy('recent');
    }
  }, [activeTab, clearTabFacets, sortBy]);
  const [elementsGroupBySource, setElementsGroupBySource] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_dashboard_elements_group_by_source') === 'true';
    } catch {
      return false;
    }
  });
  const handleToggleElementsGroupBySource = () => {
    setElementsGroupBySource((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_dashboard_elements_group_by_source', String(next));
      } catch {}
      return next;
    });
  };
  const [collapsedElementGroups, setCollapsedElementGroups] = useState({});
  const [elementGroupLimits, setElementGroupLimits] = useState({});
  const toggleElementGroupCollapse = useCallback((groupId) => {
    setCollapsedElementGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  }, []);
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_dashboard_catalog_view_mode') || 'card';
    } catch {
      return 'card';
    }
  });
  const handleSetViewMode = (mode) => {
    setViewMode(mode);
    try {
      localStorage.setItem('tangent_ade_dashboard_catalog_view_mode', mode);
    } catch {}
  };
  const [isFolderFilterOpen, setIsFolderFilterOpen] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_dashboard_folder_filter_open') !== 'false';
    } catch {
      return true;
    }
  });
  const toggleFolderFilterOpen = () => {
    setIsFolderFilterOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_dashboard_folder_filter_open', String(next));
      } catch {}
      return next;
    });
  };

  useEffect(() => {
    setElementsLimit(80);
    setElementGroupLimits({});
  }, [activeTab, searchQuery, sortBy, filterSourceCollections]);

  // Folder system state
  const [folders, setFolders] = useState(() => getFolders());
  const [assignments, setAssignments] = useState(() => getItemFolderAssignments());
  const [isOrganizerOpen, setIsOrganizerOpen] = useState(false);

  // Sync folders when updated
  useEffect(() => {
    const handleFoldersUpdate = () => {
      setFolders(getFolders());
      setAssignments(getItemFolderAssignments());
    };
    window.addEventListener(FOLDERS_UPDATE_EVENT, handleFoldersUpdate);
    return () => window.removeEventListener(FOLDERS_UPDATE_EVENT, handleFoldersUpdate);
  }, []);

  // ── 1. STORY ITEMS ──
  const allStoriesList = useMemo(() => {
    const list = [...(storyCatalog || [])];
    if (universeState?.id && !list.some((s) => s.id === universeState.id)) {
      list.unshift(universeState);
    }
    return list;
  }, [storyCatalog, universeState]);

  const storyFacets = useMemo(() => {
    let activeCount = 0;
    let populatedCount = 0;
    let emptyCount = 0;
    for (const s of allStoriesList) {
      if (s?.id === universeState?.id) activeCount += 1;
      const scCount = Array.isArray(s?.scenarios) ? s.scenarios.length : (s?.scenarioCount || 0);
      if (scCount > 0) populatedCount += 1;
      else emptyCount += 1;
    }
    return [
      { id: 'active', label: 'Active Module', count: activeCount },
      { id: 'has_scenarios', label: 'Has Scenarios', count: populatedCount },
      { id: 'empty', label: 'Empty Module', count: emptyCount }
    ].filter((opt) => opt.count > 0);
  }, [allStoriesList, universeState?.id]);

  const processedStories = useMemo(() => {
    let list = [...allStoriesList];

    // Folder filtering
    if (activeFolderId === 'unfiled') {
      list = list.filter((s) => !assignments[s.id]);
    } else if (activeFolderId !== 'all') {
      list = list.filter((s) => assignments[s.id] === activeFolderId);
    }

    // Story status multi-select facets
    if (filterStoryStatus.length > 0) {
      list = list.filter((s) => {
        const scCount = Array.isArray(s?.scenarios) ? s.scenarios.length : (s?.scenarioCount || 0);
        const matchesActive = filterStoryStatus.includes('active') && s?.id === universeState?.id;
        const matchesPop = filterStoryStatus.includes('has_scenarios') && scCount > 0;
        const matchesEmpty = filterStoryStatus.includes('empty') && scCount === 0;
        return matchesActive || matchesPop || matchesEmpty;
      });
    }

    // Keyword search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (s) =>
          (s.projectName && s.projectName.toLowerCase().includes(q)) ||
          (s.description && s.description.toLowerCase().includes(q))
      );
    }

    return sortContentItems(list, sortBy, activeFolderId, 'id');
  }, [allStoriesList, assignments, activeFolderId, filterStoryStatus, universeState?.id, searchQuery, sortBy]);

  // ── 1B. ELEMENTS ITEMS (Lazy-built only when Elements tab is active) ──
  const allUnifiedElements = useMemo(() => {
    if (activeTab !== 'elements') return [];
    return buildUnifiedAdeCatalog({
      elementsCatalog: elementsCatalog || [],
      dbData: dbData || {},
      folioRoster: personaRoster
    });
  }, [activeTab, elementsCatalog, dbData, personaRoster]);

  const elementsFacets = useMemo(
    () => (activeTab === 'elements' ? extractElementsCatalogFacets(allUnifiedElements) : null),
    [activeTab, allUnifiedElements]
  );

  const processedElements = useMemo(() => {
    if (activeTab !== 'elements') return [];
    return filterAndSortElements(allUnifiedElements, {
      search: searchQuery,
      filterTypes,
      filterSources,
      filterSourceCollections,
      filterSubtypes,
      filterTLs,
      filterMLs,
      filterTags,
      filterDirectives,
      filterRailguards,
      sortBy
    });
  }, [
    activeTab,
    allUnifiedElements,
    searchQuery,
    filterTypes,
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

  const groupedElements = useMemo(
    () => (activeTab === 'elements' && elementsGroupBySource ? groupElementsBySource(processedElements) : []),
    [activeTab, elementsGroupBySource, processedElements]
  );

  // ── 2. MAP ITEMS ──
  const combinedMapsList = useMemo(
    () => [
      ...(mapsCatalog || []),
      ...((universeState?.maps || []).filter((m) => !(mapsCatalog || []).some((catM) => catM.id === m.id)))
    ],
    [mapsCatalog, universeState?.maps]
  );

  const mapGridTypeOptions = useMemo(() => {
    const counts = new globalThis.Map();
    for (const m of combinedMapsList) {
      const gt = String(m?.gridType || m?.gridMode || 'Hex');
      counts.set(gt, (counts.get(gt) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([id, count]) => ({ id, label: id, count }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [combinedMapsList]);

  const processedMaps = useMemo(() => {
    let list = [...combinedMapsList];
    if (filterGridTypes.length > 0) {
      list = list.filter((m) => filterGridTypes.includes(String(m?.gridType || m?.gridMode || 'Hex')));
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((m) => (m.name || m.title || '').toLowerCase().includes(q));
    }

    list.sort((a, b) => {
      if (sortBy === 'name_asc') return (a.name || a.title || '').localeCompare(b.name || b.title || '');
      if (sortBy === 'name_desc') return (b.name || b.title || '').localeCompare(a.name || a.title || '');
      return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
    });

    return list;
  }, [combinedMapsList, filterGridTypes, searchQuery, sortBy]);

  // ── 3. VTT SESSIONS ──
  const processedVttSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const manifestRows = Array.isArray(universeState?.stageManifests)
      ? universeState.stageManifests
          .filter(Boolean)
          .filter((m) => !q || (m.title || 'Stage Manifest').toLowerCase().includes(q))
          .map((m) => ({
            id: `stage_${m.id}`,
            stageId: m.id,
            mapId: m.mapId || '',
            title: m.title || 'Stage Manifest',
            isStageManifest: true,
            anchorCount: Array.isArray(m.anchors) ? m.anchors.length : 0,
            triggerCount: Array.isArray(m.triggers) ? m.triggers.length : 0,
            updatedAt: m.updatedAt
          }))
      : [];

    const mapRows = processedMaps.map((m) => ({
      id: m.id,
      mapId: m.id,
      title: m.name || m.title || 'Sector Recon Encounter',
      dimensions: `${m.width || 2000}x${m.height || 1500}`,
      gridType: m.gridType || m.gridMode || 'Hex',
      gridSize: m.gridSize || 40,
      updatedAt: m.updatedAt,
      isTacticalReady: true
    }));

    const combined = [...manifestRows, ...mapRows];
    if (filterVttEntryTypes.length === 0) return combined;
    return combined.filter((row) => {
      const kind = row.isStageManifest ? 'manifest' : 'map';
      return filterVttEntryTypes.includes(kind);
    });
  }, [universeState?.stageManifests, processedMaps, searchQuery, filterVttEntryTypes]);

  // ── 4. PERSONA ITEMS ──
  const personaFacets = useMemo(() => {
    const speciesCounts = new globalThis.Map();
    const roleCounts = new globalThis.Map();
    for (const p of personaRoster || []) {
      const sp = String(p?.['char-species'] || '').trim();
      const occ = String(p?.['char-occu'] || '').trim();
      if (sp) speciesCounts.set(sp, (speciesCounts.get(sp) || 0) + 1);
      if (occ) roleCounts.set(occ, (roleCounts.get(occ) || 0) + 1);
    }
    const toOpts = (m) =>
      Array.from(m.entries())
        .map(([id, count]) => ({ id, label: id, count }))
        .sort((a, b) => a.label.localeCompare(b.label));
    return { species: toOpts(speciesCounts), roles: toOpts(roleCounts) };
  }, [personaRoster]);

  const processedPersonas = useMemo(() => {
    let list = [...personaRoster];

    // Folder filtering
    if (activeFolderId === 'unfiled') {
      list = list.filter((p) => !assignments[p['character-doc-id'] || p.id]);
    } else if (activeFolderId !== 'all') {
      list = list.filter((p) => assignments[p['character-doc-id'] || p.id] === activeFolderId);
    }

    if (filterPersonaSpecies.length > 0) {
      list = list.filter((p) => filterPersonaSpecies.includes(String(p?.['char-species'] || '').trim()));
    }
    if (filterPersonaRoles.length > 0) {
      list = list.filter((p) => filterPersonaRoles.includes(String(p?.['char-occu'] || '').trim()));
    }

    // Keyword search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          (p['char-name'] && p['char-name'].toLowerCase().includes(q)) ||
          (p['char-species'] && p['char-species'].toLowerCase().includes(q)) ||
          (p['char-occu'] && p['char-occu'].toLowerCase().includes(q))
      );
    }

    return sortContentItems(list, sortBy, activeFolderId, 'character-doc-id');
  }, [personaRoster, assignments, activeFolderId, filterPersonaSpecies, filterPersonaRoles, searchQuery, sortBy]);

  const dashboardFacetSections = useMemo(() => {
    if (activeTab === 'stories') {
      return [
        {
          id: 'storyStatus',
          label: 'Module Status',
          type: 'checkboxes',
          tone: 'purple',
          options: storyFacets,
          selected: filterStoryStatus,
          onToggle: (id) => toggleFacetValue(setFilterStoryStatus, id),
          onClear: () => setFilterStoryStatus([])
        }
      ];
    }
    if (activeTab === 'elements' && elementsFacets) {
      return [
        {
          id: 'types',
          label: 'Element Type',
          type: 'checkboxes',
          tone: 'cyan',
          options: elementsFacets.types || [],
          selected: filterTypes,
          onToggle: (id) => toggleFacetValue(setFilterTypes, id),
          onClear: () => setFilterTypes([])
        },
        {
          id: 'sources',
          label: 'Source',
          type: 'checkboxes',
          tone: 'cyan',
          options: elementsFacets.sources || [],
          selected: filterSources,
          onToggle: (id) => toggleFacetValue(setFilterSources, id),
          onClear: () => setFilterSources([])
        },
        {
          id: 'sourceCollections',
          label: 'Source Collection',
          type: 'checkboxes',
          tone: 'amber',
          options: elementsFacets.sourceCollections || [],
          selected: filterSourceCollections,
          onToggle: (id) => toggleFacetValue(setFilterSourceCollections, id),
          onClear: () => setFilterSourceCollections([])
        },
        {
          id: 'subtypes',
          label: 'Subtype / Category',
          type: 'checkboxes',
          tone: 'purple',
          options: elementsFacets.subtypes || [],
          selected: filterSubtypes,
          onToggle: (id) => toggleFacetValue(setFilterSubtypes, id),
          onClear: () => setFilterSubtypes([])
        },
        {
          id: 'techLevels',
          label: 'Tech Level (TL)',
          type: 'pills',
          tone: 'amber',
          options: (elementsFacets.techLevels || []).map((tl) => ({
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
          options: (elementsFacets.metaLevels || []).map((ml) => ({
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
          options: elementsFacets.tags || [],
          selected: filterTags,
          onToggle: (id) => toggleFacetValue(setFilterTags, id),
          onClear: () => setFilterTags([])
        },
        {
          id: 'directives',
          label: 'Directives (+Keywords)',
          type: 'checkboxes',
          tone: 'amber',
          options: elementsFacets.directives || [],
          selected: filterDirectives,
          onToggle: (id) => toggleFacetValue(setFilterDirectives, id),
          onClear: () => setFilterDirectives([])
        },
        {
          id: 'railguards',
          label: 'Railguards (-Keywords)',
          type: 'checkboxes',
          tone: 'rose',
          options: elementsFacets.railguards || [],
          selected: filterRailguards,
          onToggle: (id) => toggleFacetValue(setFilterRailguards, id),
          onClear: () => setFilterRailguards([])
        }
      ];
    }
    if (activeTab === 'maps') {
      return [
        {
          id: 'gridTypes',
          label: 'Grid Type',
          type: 'checkboxes',
          tone: 'cyan',
          options: mapGridTypeOptions,
          selected: filterGridTypes,
          onToggle: (id) => toggleFacetValue(setFilterGridTypes, id),
          onClear: () => setFilterGridTypes([])
        }
      ];
    }
    if (activeTab === 'vtt') {
      return [
        {
          id: 'vttEntryTypes',
          label: 'Session Type',
          type: 'pills',
          tone: 'amber',
          options: [
            {
              id: 'manifest',
              label: 'Stage Manifest',
              count: Array.isArray(universeState?.stageManifests) ? universeState.stageManifests.filter(Boolean).length : 0
            },
            {
              id: 'map',
              label: 'Tactical Map',
              count: processedMaps.length
            }
          ].filter((o) => o.count > 0),
          selected: filterVttEntryTypes,
          onToggle: (id) => toggleFacetValue(setFilterVttEntryTypes, id),
          onClear: () => setFilterVttEntryTypes([])
        },
        {
          id: 'gridTypes',
          label: 'Grid Type',
          type: 'checkboxes',
          tone: 'cyan',
          options: mapGridTypeOptions,
          selected: filterGridTypes,
          onToggle: (id) => toggleFacetValue(setFilterGridTypes, id),
          onClear: () => setFilterGridTypes([])
        }
      ];
    }
    if (activeTab === 'personas') {
      return [
        {
          id: 'species',
          label: 'Species',
          type: 'checkboxes',
          tone: 'emerald',
          options: personaFacets.species,
          selected: filterPersonaSpecies,
          onToggle: (id) => toggleFacetValue(setFilterPersonaSpecies, id),
          onClear: () => setFilterPersonaSpecies([])
        },
        {
          id: 'roles',
          label: 'Occupation / Role',
          type: 'checkboxes',
          tone: 'cyan',
          options: personaFacets.roles,
          selected: filterPersonaRoles,
          onToggle: (id) => toggleFacetValue(setFilterPersonaRoles, id),
          onClear: () => setFilterPersonaRoles([])
        }
      ];
    }
    return [];
  }, [
    activeTab,
    storyFacets,
    filterStoryStatus,
    elementsFacets,
    filterTypes,
    filterSources,
    filterSourceCollections,
    filterSubtypes,
    filterTLs,
    filterMLs,
    filterTags,
    filterDirectives,
    filterRailguards,
    mapGridTypeOptions,
    filterGridTypes,
    universeState?.stageManifests,
    processedMaps.length,
    filterVttEntryTypes,
    personaFacets,
    filterPersonaSpecies,
    filterPersonaRoles,
    toggleFacetValue
  ]);

  const activePopoverFacetCount =
    filterTypes.length +
    filterSources.length +
    filterSourceCollections.length +
    filterSubtypes.length +
    filterTLs.length +
    filterMLs.length +
    filterTags.length +
    filterDirectives.length +
    filterRailguards.length +
    filterStoryStatus.length +
    filterGridTypes.length +
    filterVttEntryTypes.length +
    filterPersonaSpecies.length +
    filterPersonaRoles.length;

  const hasSearchQuery = Boolean(searchQuery.trim());
  const folderFilterActive = (activeTab === 'stories' || activeTab === 'personas') && activeFolderId !== 'all';
  const totalActiveFilterCount = activePopoverFacetCount + (hasSearchQuery ? 1 : 0) + (folderFilterActive ? 1 : 0);

  const dashboardFilterGems = useMemo(() => {
    const gems = [];
    if (hasSearchQuery) {
      gems.push({
        key: 'search',
        label: `"${searchQuery.trim()}"`,
        tone: 'slate',
        removeAriaLabel: 'Remove search filter',
        onRemove: () => setSearchQuery('')
      });
    }
    if (folderFilterActive) {
      const folderLabel =
        activeFolderId === 'unfiled'
          ? 'Unfiled'
          : folders.find((f) => f.id === activeFolderId)?.name || 'Folder';
      gems.push({
        key: 'folder',
        label: `Folder: ${folderLabel}`,
        tone: 'cyan',
        removeAriaLabel: 'Remove folder filter',
        onRemove: () => setActiveFolderId('all')
      });
    }
    filterStoryStatus.forEach((st) => {
      const label = storyFacets.find((o) => o.id === st)?.label || st;
      gems.push({
        key: `st_${st}`,
        label,
        tone: 'purple',
        removeAriaLabel: `Remove status filter ${label}`,
        onRemove: () => toggleFacetValue(setFilterStoryStatus, st)
      });
    });
    filterTypes.forEach((t) => {
      gems.push({
        key: `type_${t}`,
        label: t,
        tone: 'cyan',
        removeAriaLabel: `Remove type filter ${t}`,
        onRemove: () => toggleFacetValue(setFilterTypes, t)
      });
    });
    filterSources.forEach((src) => {
      gems.push({
        key: `src_${src}`,
        label: SOURCE_LABELS[src] || src,
        tone: 'cyan',
        removeAriaLabel: `Remove source filter ${SOURCE_LABELS[src] || src}`,
        onRemove: () => toggleFacetValue(setFilterSources, src)
      });
    });
    filterSourceCollections.forEach((col) => {
      gems.push({
        key: `col_${col}`,
        label: col,
        tone: 'amber',
        removeAriaLabel: `Remove collection filter ${col}`,
        onRemove: () => toggleFacetValue(setFilterSourceCollections, col)
      });
    });
    filterSubtypes.forEach((sub) => {
      gems.push({
        key: `sub_${sub}`,
        label: sub,
        tone: 'purple',
        removeAriaLabel: `Remove subtype filter ${sub}`,
        onRemove: () => toggleFacetValue(setFilterSubtypes, sub)
      });
    });
    filterTLs.forEach((tl) => {
      gems.push({
        key: `tl_${tl}`,
        label: `TL ${tl}`,
        tone: 'amber',
        removeAriaLabel: `Remove TL ${tl} filter`,
        onRemove: () => toggleFacetValue(setFilterTLs, tl)
      });
    });
    filterMLs.forEach((ml) => {
      gems.push({
        key: `ml_${ml}`,
        label: `ML ${ml}`,
        tone: 'purple',
        removeAriaLabel: `Remove ML ${ml} filter`,
        onRemove: () => toggleFacetValue(setFilterMLs, ml)
      });
    });
    filterTags.forEach((tag) => {
      gems.push({
        key: `tag_${tag}`,
        label: tag,
        tone: 'emerald',
        removeAriaLabel: `Remove tag filter ${tag}`,
        onRemove: () => toggleFacetValue(setFilterTags, tag)
      });
    });
    filterDirectives.forEach((kw) => {
      gems.push({
        key: `dir_${kw}`,
        label: `+${kw}`,
        tone: 'amber',
        removeAriaLabel: `Remove directive filter ${kw}`,
        onRemove: () => toggleFacetValue(setFilterDirectives, kw)
      });
    });
    filterRailguards.forEach((kw) => {
      gems.push({
        key: `rg_${kw}`,
        label: `-${kw}`,
        tone: 'rose',
        removeAriaLabel: `Remove railguard filter ${kw}`,
        onRemove: () => toggleFacetValue(setFilterRailguards, kw)
      });
    });
    filterGridTypes.forEach((gt) => {
      gems.push({
        key: `grid_${gt}`,
        label: `Grid: ${gt}`,
        tone: 'cyan',
        removeAriaLabel: `Remove grid filter ${gt}`,
        onRemove: () => toggleFacetValue(setFilterGridTypes, gt)
      });
    });
    filterVttEntryTypes.forEach((vt) => {
      const label = vt === 'manifest' ? 'Stage Manifest' : 'Tactical Map';
      gems.push({
        key: `vtt_${vt}`,
        label,
        tone: 'amber',
        removeAriaLabel: `Remove VTT type filter ${label}`,
        onRemove: () => toggleFacetValue(setFilterVttEntryTypes, vt)
      });
    });
    filterPersonaSpecies.forEach((sp) => {
      gems.push({
        key: `sp_${sp}`,
        label: sp,
        tone: 'emerald',
        removeAriaLabel: `Remove species filter ${sp}`,
        onRemove: () => toggleFacetValue(setFilterPersonaSpecies, sp)
      });
    });
    filterPersonaRoles.forEach((rl) => {
      gems.push({
        key: `role_${rl}`,
        label: rl,
        tone: 'cyan',
        removeAriaLabel: `Remove role filter ${rl}`,
        onRemove: () => toggleFacetValue(setFilterPersonaRoles, rl)
      });
    });
    return gems;
  }, [
    hasSearchQuery,
    searchQuery,
    folderFilterActive,
    activeFolderId,
    folders,
    filterStoryStatus,
    storyFacets,
    filterTypes,
    filterSources,
    filterSourceCollections,
    filterSubtypes,
    filterTLs,
    filterMLs,
    filterTags,
    filterDirectives,
    filterRailguards,
    filterGridTypes,
    filterVttEntryTypes,
    filterPersonaSpecies,
    filterPersonaRoles,
    toggleFacetValue
  ]);

  const tabCounts = useMemo(() => {
    if (activeTab === 'stories') return { filtered: processedStories.length, total: allStoriesList.length, label: 'stories' };
    if (activeTab === 'elements') return { filtered: processedElements.length, total: allUnifiedElements.length, label: 'elements' };
    if (activeTab === 'maps') return { filtered: processedMaps.length, total: combinedMapsList.length, label: 'maps' };
    if (activeTab === 'vtt') {
      const manifestTotal = Array.isArray(universeState?.stageManifests) ? universeState.stageManifests.filter(Boolean).length : 0;
      return { filtered: processedVttSessions.length, total: manifestTotal + combinedMapsList.length, label: 'sessions' };
    }
    if (activeTab === 'personas') return { filtered: processedPersonas.length, total: personaRoster.length, label: 'personas' };
    return { filtered: 0, total: 0, label: 'items' };
  }, [
    activeTab,
    processedStories.length,
    allStoriesList.length,
    processedElements.length,
    allUnifiedElements.length,
    processedMaps.length,
    combinedMapsList.length,
    universeState?.stageManifests,
    processedVttSessions.length,
    processedPersonas.length,
    personaRoster.length
  ]);

  const dashboardSortOptions = useMemo(() => {
    const base = [
      { value: 'recent', label: '⏱️ Newest' },
      { value: 'custom', label: '⚡ Custom Order' },
      { value: 'name_asc', label: '🔤 Name (A-Z)' },
      { value: 'name_desc', label: '🔤 Name (Z-A)' }
    ];
    if (activeTab === 'elements') {
      base.push(
        { value: 'source_group', label: '📦 Source Group' },
        { value: 'type_asc', label: '🏷️ Type' },
        { value: 'tl_desc', label: '⚙️ TL (High → Low)' },
        { value: 'tl_asc', label: '⚙️ TL (Low → High)' },
        { value: 'ml_desc', label: '✨ ML (High → Low)' },
        { value: 'ml_asc', label: '✨ ML (Low → High)' }
      );
    }
    return base;
  }, [activeTab]);

  // ── 5. ACTIVITY FEED ──
  const activityData = useMemo(() => {
    const extractScenarios = (nodes) => {
      let list = [];
      if (!nodes) return list;
      nodes.forEach(n => {
        list.push({ 
          id: n.id,
          title: n.title || 'Untitled Scenario', 
          date: n.updatedAt || universeState?.updatedAt,
          type: 'scenario'
        });
        if (n.children && n.children.length > 0) {
          list = list.concat(extractScenarios(n.children));
        }
      });
      return list;
    };

    const storyItems = extractScenarios(universeState?.scenarios || [])
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8);

    const elemItems = (elementsCatalog || [])
      .map(e => ({ id: e.id, title: e.title || e.name || 'Untitled Element', date: e.updatedAt, type: 'element' }))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8);

    const mapItems = (mapsCatalog || [])
      .map(m => ({ id: m.id, title: m.name || m.title || 'Untitled Map', date: m.updatedAt, type: 'map' }))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8);

    const aimeItems = (universeState?.creativeState?.storyCards || [])
      .map(c => ({ id: c.id, title: c.title || 'Idea Card', date: c.createdAt || universeState?.updatedAt, type: 'aime' }))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8);

    return { storyItems, elemItems, mapItems, aimeItems };
  }, [universeState, elementsCatalog, mapsCatalog]);

  // Navigation Click Handlers
  const handleOpenStory = (storyId) => {
    AudioService.playTerminalBeep(1200, 0.03);
    openStory(storyId);
    navigate(`/foundry/story?storyId=${storyId}`);
  };

  const handleOpenMap = (mapId) => {
    AudioService.playTerminalBeep(1200, 0.03);
    navigate(`/foundry/map-maker?mapId=${encodeURIComponent(mapId || '')}`);
  };

  const handleLaunchVtt = (mapId) => {
    AudioService.playTerminalBeep(1400, 0.04);
    navigate(`/stage?mapId=${encodeURIComponent(mapId || '')}`);
  };

  const handleOpenPersona = (charDocId) => {
    AudioService.playTerminalBeep(1200, 0.03);
    if (switchRosterCharacter) {
      switchRosterCharacter(charDocId);
    }
    navigate('/folio');
  };

  const handleCreateNewStoryClick = async () => {
    const res = await confirm({
      title: 'New Story Project',
      message: 'Enter a title for your new story project:',
      inputLabel: 'Story Title',
      inputValue: 'New Story Arc',
      confirmLabel: 'Create Project'
    });
    if (!res) return;
    const title = typeof res === 'object' ? res?.value : res;
    if (title && title.trim()) {
      AudioService.playTerminalBeep(1300, 0.03);
      const newProj = createNewStory(title.trim());
      navigate(`/foundry/story?storyId=${newProj.id}`);
    }
  };

  const handleDeleteStory = async (e, story) => {
    e.stopPropagation();
    const targetTitle = story.projectName || story.title || 'Untitled Story';
    const ok = await confirmTypedDeletion(targetTitle, 'story module project');
    if (ok) {
      AudioService.playTerminalBeep(500, 0.08);
      if (deleteStoryProject) {
        deleteStoryProject(story.id);
      }
    }
  };

  const handleDeleteMap = async (e, map) => {
    e.stopPropagation();
    const ok = await confirm({
      title: 'Delete Tactical Map',
      message: `Are you sure you want to permanently delete "${map.name || map.title || 'Untitled Map'}"?`,
      danger: true,
      confirmLabel: 'Delete Map'
    });
    if (ok) {
      AudioService.playTerminalBeep(500, 0.08);
      if (deleteSavedMap) deleteSavedMap(map.id);
      if (deleteMap) deleteMap(map.id);
    }
  };

  const handleMoveOrder = (itemId, direction, list) => {
    AudioService.playTerminalBeep(1000, 0.02);
    moveItemInFolder(activeFolderId, itemId, direction, list);
    setAssignments(getItemFolderAssignments());
  };

  const handleFolderAssignment = (itemId, folderId) => {
    AudioService.playTerminalBeep(1000, 0.02);
    assignItemToFolder(itemId, folderId);
    setAssignments(getItemFolderAssignments());
  };

  return (
    <div className="dashboard-catalog-panel flex flex-col h-full bg-[#0a0d14]/95 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      
      {/* Panel Top Header with Tabs */}
      <div className="p-3 bg-[#0c1017] border-b border-slate-800 shrink-0 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
              ADE Studio Catalog & Feed
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {activeTab !== 'activity' && (
              <>
                <AdeCortexSearchToggleButton
                  isOpen={isSearchDrawerOpen}
                  onToggle={() => setIsSearchDrawerOpen((prev) => !prev)}
                  activeFilterCount={totalActiveFilterCount}
                  accent="cyan"
                  controlsId="dashboard-search-drawer"
                  compact
                />

                {/* Card / List View Toggle */}
                <div className="flex items-center gap-0.5 bg-slate-950 p-0.5 rounded-lg border border-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSetViewMode('card')}
                    aria-pressed={viewMode === 'card'}
                    aria-label="Card View"
                    title="Card View"
                    className={`p-1 rounded transition-colors cursor-pointer ${
                      viewMode === 'card'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <LayoutGrid size={12} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetViewMode('list')}
                    aria-pressed={viewMode === 'list'}
                    aria-label="List View"
                    title="List View"
                    className={`p-1 rounded transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <List size={12} aria-hidden="true" />
                  </button>
                </div>
              </>
            )}

            <button
              onClick={() => {
                AudioService.playTerminalBeep(900, 0.02);
                setIsOrganizerOpen(true);
              }}
              className="px-2.5 py-1 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 rounded-lg text-[11px] font-bold font-mono uppercase flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(34,211,238,0.2)] cursor-pointer"
              title="Manage Custom Folders and Organize Lists"
            >
              <Folder size={12} />
              <span>Folders</span>
            </button>
          </div>
        </div>

        {/* Catalog Navigation Tabs */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-mono font-bold select-none">
          <button
            onClick={() => { AudioService.playTerminalBeep(900, 0.02); setActiveTab('stories'); }}
            className={`py-1.5 rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'stories'
                ? 'bg-purple-950 text-purple-300 border border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
            title="Stories Catalog"
          >
            <BookOpen size={13} />
            <span className="truncate">Stories</span>
          </button>

          <button
            onClick={() => { AudioService.playTerminalBeep(900, 0.02); setActiveTab('elements'); }}
            className={`py-1.5 rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'elements'
                ? 'bg-teal-950 text-teal-300 border border-teal-500/50 shadow-[0_0_10px_rgba(20,184,166,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
            title="World Elements Catalog"
          >
            <Database size={13} />
            <span className="truncate">Elements</span>
          </button>

          <button
            onClick={() => { AudioService.playTerminalBeep(900, 0.02); setActiveTab('maps'); }}
            className={`py-1.5 rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'maps'
                ? 'bg-sky-950 text-sky-300 border border-sky-500/50 shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
            title="Maps Catalog"
          >
            <Map size={13} />
            <span className="truncate">Maps</span>
          </button>

          <button
            onClick={() => { AudioService.playTerminalBeep(900, 0.02); setActiveTab('vtt'); }}
            className={`py-1.5 rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'vtt'
                ? 'bg-amber-950 text-amber-300 border border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
            title="VTT Tactical Sessions"
          >
            <Play size={13} />
            <span className="truncate">VTT</span>
          </button>

          <button
            onClick={() => { AudioService.playTerminalBeep(900, 0.02); setActiveTab('personas'); }}
            className={`py-1.5 rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'personas'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
            title="Personas Catalog"
          >
            <User size={13} />
            <span className="truncate">Folio</span>
          </button>

          <button
            onClick={() => { AudioService.playTerminalBeep(900, 0.02); setActiveTab('activity'); }}
            className={`py-1.5 rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 cursor-pointer ${
              activeTab === 'activity'
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 shadow-[0_0_10px_rgba(34,211,238,0.3)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
            title="Recent Activity Feed"
          >
            <Activity size={13} />
            <span className="truncate">Feed</span>
          </button>
        </div>

      </div>

      {/* Cortex Search & Dynamic Filters Drawer + Active Filter Gems */}
      {activeTab !== 'activity' && (
        <div className="shrink-0 relative z-20 empty:hidden">
          <AdeCortexSearchFilterDrawer
            id="dashboard-search-drawer"
            isOpen={isSearchDrawerOpen}
            onClose={() => setIsSearchDrawerOpen(false)}
            searchTerm={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder={`Filter ${activeTab}...`}
            facetSections={dashboardFacetSections}
            activePopoverFilterCount={activePopoverFacetCount}
            onClearAllFilters={clearAllFilters}
            onResetAll={clearAllFilters}
            hasAnyActiveFilter={totalActiveFilterCount > 0}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortAriaLabel="Sort catalog items"
            sortOptions={dashboardSortOptions}
            compact
            accent="cyan"
          />

          <AdeCortexActiveFilterGems
            testId="dashboard-active-filter-gems"
            gems={dashboardFilterGems}
            filteredCount={tabCounts.filtered}
            totalCount={tabCounts.total}
            itemLabel={tabCounts.label}
            onClearAll={clearAllFilters}
            clearAllLabel="Clear All Filters"
            className="px-3 py-1.5"
          />
        </div>
      )}

      {/* Panel Scrollable Body */}
      <div
        className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin"
        data-testid="dashboard-catalog-scroll"
      >
        {/* Collapsible Folder Filter Chips inside scroll body (for Stories and Personas) */}
        {(activeTab === 'stories' || activeTab === 'personas') && (
          <search aria-label="Folder filters" className="rounded-xl bg-slate-900/50 border border-slate-800/80 font-mono text-[10px]">
            <button
              type="button"
              onClick={toggleFolderFilterOpen}
              aria-expanded={isFolderFilterOpen}
              aria-controls="dashboard-folder-filter-panel"
              className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 text-left cursor-pointer hover:bg-slate-800/40 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <ChevronDown
                  size={12}
                  aria-hidden="true"
                  className={`text-slate-400 transition-transform duration-150 shrink-0 ${isFolderFilterOpen ? '' : '-rotate-90'}`}
                />
                <span className="uppercase font-bold text-slate-400">Folders:</span>
                {!isFolderFilterOpen && (
                  <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold truncate max-w-[120px]">
                    {activeFolderId === 'all'
                      ? 'All'
                      : activeFolderId === 'unfiled'
                      ? 'Unfiled'
                      : (folders.find((f) => f.id === activeFolderId)?.name || 'Folder')}
                  </span>
                )}
              </div>
              <span className="text-[9px] text-slate-500">{folders.length + 2}</span>
            </button>

            {isFolderFilterOpen && (
              <div id="dashboard-folder-filter-panel" className="flex flex-wrap items-center gap-1 px-2.5 pb-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setActiveFolderId('unfiled')}
                  className={`px-2 py-0.5 rounded-full shrink-0 transition-colors cursor-pointer ${
                    activeFolderId === 'unfiled'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  Unfiled
                </button>
                {folders.map(f => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFolderId(f.id)}
                    className={`px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1 transition-colors cursor-pointer ${
                      activeFolderId === f.id
                        ? 'font-bold border'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                    style={activeFolderId === f.id ? {
                      borderColor: f.color,
                      backgroundColor: `${f.color}22`,
                      color: f.color
                    } : {}}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: f.color }} />
                    <span className="truncate max-w-[85px]">{f.name}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setActiveFolderId('all')}
                  className={`px-2 py-0.5 rounded-full shrink-0 transition-colors cursor-pointer ${
                    activeFolderId === 'all'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  All
                </button>
              </div>
            )}
          </search>
        )}
        
        {/* ── TAB 1: STORIES CATALOG ── */}
        {activeTab === 'stories' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>{processedStories.length} Story Projects</span>
              <button
                onClick={handleCreateNewStoryClick}
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-bold cursor-pointer"
              >
                <Plus size={12} /> + New Story
              </button>
            </div>

            {processedStories.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No story projects found.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedStories.map((story) => {
                  const isActive = universeState?.id === story.id;
                  return (
                    <div
                      key={story.id}
                      onClick={() => handleOpenStory(story.id)}
                      className={`px-3 py-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        isActive ? 'bg-cyan-950/30 hover:bg-cyan-950/50' : 'hover:bg-slate-900/80'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                          {story.projectName || 'Untitled Story'}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] font-mono text-slate-500">
                          {isActive && (
                            <span className="px-1.5 py-0.2 rounded bg-cyan-400/20 border border-cyan-400/40 text-[9px] text-cyan-300 font-bold uppercase">
                              Active
                            </span>
                          )}
                          <span>{story.scenarios?.length || 0} scenarios</span>
                          <span>•</span>
                          <span>{story.maps?.length || 0} maps</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => handleOpenStory(story.id)}
                          className="px-2 py-1 bg-purple-950/70 hover:bg-purple-900 text-purple-300 border border-purple-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open Story in ADE Editor"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteStory(e, story)}
                          className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                          title="Delete Story Module"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              processedStories.map((story, index) => {
                const isActive = universeState?.id === story.id;

                return (
                  <div
                    key={story.id}
                    className={`group bg-slate-900/60 hover:bg-slate-900 border rounded-xl p-3 transition-all relative space-y-2 ${
                      isActive 
                        ? 'border-cyan-500/80 bg-gradient-to-r from-cyan-950/40 to-slate-900 shadow-[0_0_15px_rgba(34,211,238,0.15)]' 
                        : 'border-slate-800 hover:border-purple-500/50'
                    }`}
                  >
                    <div 
                      onClick={() => handleOpenStory(story.id)}
                      className="cursor-pointer space-y-1.5"
                    >
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-purple-300 transition-colors break-words leading-snug">
                        {story.projectName || 'Untitled Story'}
                      </h4>

                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                        {isActive && (
                          <span className="px-1.5 py-0.2 rounded bg-cyan-400/20 border border-cyan-400/40 text-[9px] font-mono text-cyan-300 font-bold uppercase">
                            Active
                          </span>
                        )}
                        <span>{story.scenarios?.length || 0} scenarios</span>
                        <span>•</span>
                        <span>{story.maps?.length || 0} maps</span>
                        {story.updatedAt && (
                          <>
                            <span>•</span>
                            <span>{new Date(story.updatedAt).toLocaleDateString()}</span>
                          </>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-1">
                        {story.description || `${story.scenarios?.length || 0} scenarios • ${story.maps?.length || 0} maps`}
                      </p>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-800/70">
                      <select
                        value={assignments[story.id] || ''}
                        onChange={(e) => handleFolderAssignment(story.id, e.target.value || null)}
                        className="bg-slate-950 border border-slate-800 text-[9px] font-mono text-slate-400 hover:text-cyan-300 rounded px-1.5 py-0.5 focus:outline-none focus:border-cyan-400 max-w-[115px] truncate cursor-pointer"
                        title="Change Folder"
                      >
                        <option value="">(Unfiled)</option>
                        {folders.map(f => (
                          <option key={f.id} value={f.id}>
                            📁 {f.name}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1 shrink-0">
                        {sortBy === 'custom' && (
                          <div className="flex items-center gap-0.5 mr-1">
                            <button
                              onClick={() => handleMoveOrder(story.id, 'up', processedStories)}
                              disabled={index === 0}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Up"
                            >
                              <ArrowUp size={11} />
                            </button>
                            <button
                              onClick={() => handleMoveOrder(story.id, 'down', processedStories)}
                              disabled={index === processedStories.length - 1}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Down"
                            >
                              <ArrowDown size={11} />
                            </button>
                          </div>
                        )}
                        <button
                          onClick={() => handleOpenStory(story.id)}
                          className="px-2 py-1 bg-purple-950/70 hover:bg-purple-900 text-purple-300 border border-purple-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open Story in ADE Editor"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                        <button
                          onClick={(e) => handleDeleteStory(e, story)}
                          className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                          title="Delete Story Module"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* ── TAB 1B: ELEMENTS CATALOG ── */}
        {activeTab === 'elements' && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-1 text-[11px] font-mono text-slate-400">
              <span>{processedElements.length} World Elements</span>
              <div className="flex items-center gap-2">
                <AdeGroupBySourceToggleButton
                  isGrouped={elementsGroupBySource}
                  onToggle={handleToggleElementsGroupBySource}
                  accent="teal"
                  compact
                />
                <button
                  type="button"
                  onClick={() => navigate('/foundry?view=elements&create=1')}
                  className="text-teal-400 hover:text-teal-300 flex items-center gap-1 font-bold cursor-pointer"
                >
                  <Plus size={12} /> + Forge Element
                </button>
              </div>
            </div>

            {(() => {
              const renderDashElementList = (items) => (
                <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                  {items.map((el) => {
                    const originLabel = el.isFolioPersona ? 'Folio' : el.isCortexAsset ? 'Cortex' : 'Module';
                    const sourceCol = getElementSourceCollection(el);
                    return (
                      <div
                        key={el.id}
                        onClick={() => navigate(`/foundry?view=elements&elementId=${encodeURIComponent(el.id)}`)}
                        className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-900/80 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                            {el.title || el.name || 'Untitled Element'}
                          </div>
                          <div className="flex flex-wrap items-center gap-1 mt-0.5">
                            <span className={`px-1.5 py-0.2 rounded border text-[9px] font-mono font-bold uppercase ${getTypePillStyle(el.type)}`}>
                              {el.type || 'Custom'}
                            </span>
                            <span className="px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-[9px] font-mono text-slate-400 uppercase">
                              {originLabel}
                            </span>
                            {sourceCol && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-950/80 border border-amber-500/40 text-[9px] font-mono text-amber-300 font-bold">
                                {sourceCol}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/foundry?view=elements&elementId=${encodeURIComponent(el.id)}`);
                          }}
                          className="px-2 py-1 bg-teal-950/70 hover:bg-teal-900 text-teal-300 border border-teal-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              );

              const renderDashElementCards = (items) =>
                items.map((el) => {
                  const originLabel = el.isFolioPersona ? 'Folio' : el.isCortexAsset ? 'Cortex' : 'Module';
                  const sourceCol = getElementSourceCollection(el);
                  return (
                    <div
                      key={el.id}
                      onClick={() => navigate(`/foundry?view=elements&elementId=${encodeURIComponent(el.id)}`)}
                      className="group bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-teal-500/50 rounded-xl p-3 transition-all space-y-2 cursor-pointer"
                    >
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-bold text-slate-200 group-hover:text-teal-300 transition-colors break-words leading-snug">
                          {el.title || el.name || 'Untitled Element'}
                        </h4>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`px-1.5 py-0.2 rounded border text-[9px] font-mono font-bold uppercase ${getTypePillStyle(el.type)}`}>
                            {el.type || 'Custom'}
                          </span>
                          <span className="px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800 text-[9px] font-mono text-slate-400 uppercase">
                            {originLabel}
                          </span>
                          {sourceCol && (
                            <span className="px-1.5 py-0.2 rounded bg-amber-950/80 border border-amber-500/40 text-[9px] font-mono text-amber-300 font-bold">
                              {sourceCol}
                            </span>
                          )}
                        </div>
                        {el.fields?.summary && (
                          <p className="text-[11px] text-slate-400 line-clamp-1">{el.fields.summary}</p>
                        )}
                      </div>
                      <div className="flex justify-end pt-1.5 border-t border-slate-800/70">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/foundry?view=elements&elementId=${encodeURIComponent(el.id)}`);
                          }}
                          className="px-2 py-1 bg-teal-950/70 hover:bg-teal-900 text-teal-300 border border-teal-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                      </div>
                    </div>
                  );
                });

              if (processedElements.length === 0) {
                return (
                  <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                    No world elements found.
                  </div>
                );
              }

              if (elementsGroupBySource) {
                return (
                  <div className="space-y-3">
                    {groupedElements.map((grp) => {
                      const isCollapsed = Boolean(collapsedElementGroups[grp.id]);
                      const limit = elementGroupLimits[grp.id] || 40;
                      const visibleGrpItems = grp.items.length > limit ? grp.items.slice(0, limit) : grp.items;

                      return (
                        <AdeSourceGroupSection
                          key={grp.id}
                          group={grp}
                          compact
                          isCollapsed={isCollapsed}
                          onToggleCollapse={() => toggleElementGroupCollapse(grp.id)}
                        >
                          {viewMode === 'list' ? (
                            renderDashElementList(visibleGrpItems)
                          ) : (
                            <div className="space-y-2">{renderDashElementCards(visibleGrpItems)}</div>
                          )}
                          {grp.items.length > limit && (
                            <button
                              type="button"
                              onClick={() =>
                                setElementGroupLimits((prev) => ({
                                  ...prev,
                                  [grp.id]: (prev[grp.id] || 40) + 40
                                }))
                              }
                              className="mt-2 w-full py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-mono text-teal-300 font-bold uppercase cursor-pointer"
                            >
                              Show More in {grp.label} ({grp.items.length - visibleGrpItems.length} remaining)
                            </button>
                          )}
                        </AdeSourceGroupSection>
                      );
                    })}
                  </div>
                );
              }

              return (
                <>
                  {viewMode === 'list'
                    ? renderDashElementList(processedElements.slice(0, elementsLimit))
                    : renderDashElementCards(processedElements.slice(0, elementsLimit))}
                  {processedElements.length > elementsLimit && (
                    <button
                      type="button"
                      onClick={() => setElementsLimit((prev) => prev + 80)}
                      className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-mono text-teal-300 font-bold uppercase cursor-pointer"
                    >
                      Show More ({processedElements.length - elementsLimit} remaining)
                    </button>
                  )}
                </>
              );
            })()}
          </div>
        )}

        {/* ── TAB 2: MAPS CATALOG ── */}
        {activeTab === 'maps' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>{processedMaps.length} Tactical Maps</span>
              <button
                onClick={() => navigate('/foundry/map-maker')}
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-bold cursor-pointer"
              >
                <Plus size={12} /> + Create Map
              </button>
            </div>

            {processedMaps.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No maps found.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedMaps.map((map) => (
                  <div
                    key={map.id}
                    onClick={() => handleOpenMap(map.id)}
                    className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-900/80 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                        {map.name || map.title || 'Untitled Map'}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-slate-400 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                        <span>Grid: {map.gridSize || 40}px • {map.width || 2000}x{map.height || 1500}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleOpenMap(map.id)}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                        title="Open in 2D Map Maker"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleLaunchVtt(map.id)}
                        className="px-2 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
                        title="Launch in WebGPU Stage VTT"
                      >
                        <Play size={10} fill="currentColor" /> VTT
                      </button>
                      <button
                        onClick={(e) => handleDeleteMap(e, map)}
                        className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                        title="Delete Tactical Map"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              processedMaps.map((map) => (
                <div
                  key={map.id}
                  className="group bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/50 rounded-xl p-3 transition-all relative space-y-2"
                >
                  <div 
                    onClick={() => handleOpenMap(map.id)}
                    className="cursor-pointer space-y-1.5"
                  >
                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-sky-300 transition-colors break-words leading-snug">
                      {map.name || map.title || 'Untitled Map'}
                    </h4>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                      <span>Grid: {map.gridSize || 40}px • {map.width || 2000}x{map.height || 1500}</span>
                      <span>•</span>
                      <span className="text-slate-500">{map.updatedAt ? new Date(map.updatedAt).toLocaleDateString() : 'Ready'}</span>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-800/70">
                    <button
                      onClick={() => handleOpenMap(map.id)}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                      title="Open in 2D Map Maker"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleLaunchVtt(map.id)}
                      className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-[0_0_10px_rgba(34,211,238,0.3)] cursor-pointer"
                      title="Launch in WebGPU Stage VTT"
                    >
                      <Play size={10} fill="currentColor" /> VTT
                    </button>
                    <button
                      onClick={(e) => handleDeleteMap(e, map)}
                      className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                      title="Delete Tactical Map"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── TAB 3: VTT SESSIONS CATALOG ── */}
        {activeTab === 'vtt' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>Tactical Encounter Sessions</span>
              <button
                onClick={() => navigate('/foundry/stage?options=true')}
                className="text-amber-400 hover:text-amber-300 text-[10px] font-bold uppercase cursor-pointer"
              >
                Control Console →
              </button>
            </div>

            {/* Quick Master Launch Button */}
            <div 
              onClick={() => handleLaunchVtt(processedVttSessions[0]?.id || '')}
              className="p-3 rounded-xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-cyan-950/60 border border-amber-500/50 hover:border-amber-400 cursor-pointer transition-all shadow-md group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                    <Play size={14} fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-300 group-hover:text-amber-200">
                      Launch THE STAGE VTT
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono">
                      Real-time WebGPU combat & tactical encounter
                    </p>
                  </div>
                </div>
                <span className="text-amber-400 font-mono font-bold text-xs">→</span>
              </div>
            </div>

            {/* List of tactical map encounter setups */}
            {processedVttSessions.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No tactical map sessions configured yet.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedVttSessions.map((session) => (
                  <div
                    key={session.id}
                    className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-900/80 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                        {session.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-slate-500 font-mono">
                        <span className={`w-1.5 h-1.5 rounded-full ${session.isStageManifest ? 'bg-purple-400' : 'bg-emerald-400'}`} />
                        <span>
                          {session.isStageManifest
                            ? `Stage Manifest • ${session.anchorCount} anchors • ${session.triggerCount} triggers`
                            : `Grid: ${session.gridType} (${session.gridSize}px) • ${session.dimensions}`}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() =>
                          session.isStageManifest
                            ? navigate(`/foundry?view=stage&tab=setup&stageId=${encodeURIComponent(session.stageId)}`)
                            : navigate(`/foundry/stage?mapId=${encodeURIComponent(session.mapId || session.id)}&options=true`)
                        }
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono uppercase rounded-lg transition-colors cursor-pointer"
                        title={session.isStageManifest ? 'Open Stage Manifest setup' : 'Setup tokens and tactical stage settings'}
                      >
                        Config
                      </button>
                      <button
                        onClick={() =>
                          session.isStageManifest
                            ? navigate(`/foundry?view=stage&tab=run&stageId=${encodeURIComponent(session.stageId)}`)
                            : handleLaunchVtt(session.mapId || session.id)
                        }
                        className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <Play size={10} fill="currentColor" /> Play
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              processedVttSessions.map((session) => (
                <div
                  key={session.id}
                  className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-3 space-y-2 transition-all"
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-200 break-words leading-snug">
                      {session.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                      <span className={`w-2 h-2 rounded-full ${session.isStageManifest ? 'bg-purple-400' : 'bg-emerald-400'}`} />
                      <span>
                        {session.isStageManifest
                          ? `Stage Manifest • ${session.anchorCount} anchors • ${session.triggerCount} triggers`
                          : `Grid: ${session.gridType} (${session.gridSize}px) • ${session.dimensions}`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-1.5 pt-1.5 border-t border-slate-800/70">
                    <button
                      onClick={() =>
                        session.isStageManifest
                          ? navigate(`/foundry?view=stage&tab=setup&stageId=${encodeURIComponent(session.stageId)}`)
                          : navigate(`/foundry/stage?mapId=${encodeURIComponent(session.mapId || session.id)}&options=true`)
                      }
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono uppercase rounded-lg transition-colors cursor-pointer"
                      title={session.isStageManifest ? 'Open Stage Manifest setup' : 'Setup tokens and tactical stage settings'}
                    >
                      Config
                    </button>
                    <button
                      onClick={() =>
                        session.isStageManifest
                          ? navigate(`/foundry?view=stage&tab=run&stageId=${encodeURIComponent(session.stageId)}`)
                          : handleLaunchVtt(session.mapId || session.id)
                      }
                      className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-[0_0_10px_rgba(245,158,11,0.3)] cursor-pointer"
                    >
                      <Play size={10} fill="currentColor" /> Play
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── TAB 4: PERSONAS CATALOG ── */}
        {activeTab === 'personas' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>{processedPersonas.length} Operator Personas</span>
              <button
                onClick={() => navigate('/folio')}
                className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-bold cursor-pointer"
              >
                <Plus size={12} /> + Open Folio
              </button>
            </div>

            {processedPersonas.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No operator personas found in your roster.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedPersonas.map((persona) => {
                  const docId = persona['character-doc-id'] || persona.id;
                  return (
                    <div
                      key={docId}
                      onClick={() => handleOpenPersona(docId)}
                      className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-900/80 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                          {persona['char-name'] || 'Unnamed Operator'}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-slate-400 font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>{persona['char-species'] || 'Species'} • {persona['char-archetype'] || persona['char-occu'] || 'Operator'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleOpenPersona(docId)}
                          className="px-2 py-1 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open in Persona Folio"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                        <button
                          onClick={async (e) => {
                            e.stopPropagation();
                            const charName = persona['char-name'] || 'Unnamed Operator';
                            if (await confirmTypedDeletion(charName, 'operator persona')) {
                              AudioService.playTerminalBeep(900, 0.03);
                              if (folio.deleteRosterCharacter) {
                                folio.deleteRosterCharacter(persona || docId);
                              }
                            }
                          }}
                          className="p-1 bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                          title="Delete Operator Persona"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              processedPersonas.map((persona, index) => {
                const docId = persona['character-doc-id'] || persona.id;

                return (
                  <div
                    key={docId}
                    className="group bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-xl p-3 transition-all relative space-y-2"
                  >
                    <div 
                      onClick={() => handleOpenPersona(docId)}
                      className="cursor-pointer space-y-1.5"
                    >
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-emerald-300 transition-colors break-words leading-snug">
                        {persona['char-name'] || 'Unnamed Operator'}
                      </h4>

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        <span>{persona['char-species'] || 'Species'} • {persona['char-archetype'] || persona['char-occu'] || 'Operator'}</span>
                      </div>

                      <div className="text-[10px] text-slate-500 font-mono">
                        {persona.updatedAt ? new Date(persona.updatedAt).toLocaleDateString() : 'Ready'}
                      </div>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-800/70">
                      <select
                        value={assignments[docId] || ''}
                        onChange={(e) => handleFolderAssignment(docId, e.target.value || null)}
                        className="bg-slate-950 border border-slate-800 text-[9px] font-mono text-slate-400 hover:text-emerald-300 rounded px-1.5 py-0.5 focus:outline-none focus:border-emerald-400 max-w-[115px] truncate cursor-pointer"
                        title="Assign Folder"
                      >
                        <option value="">(Unfiled)</option>
                        {folders.map(f => (
                          <option key={f.id} value={f.id}>
                            📁 {f.name}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1 shrink-0">
                        {sortBy === 'custom' && (
                          <div className="flex items-center gap-0.5 mr-1">
                            <button
                              onClick={() => handleMoveOrder(docId, 'up', processedPersonas)}
                              disabled={index === 0}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Up"
                            >
                              <ArrowUp size={11} />
                            </button>
                            <button
                              onClick={() => handleMoveOrder(docId, 'down', processedPersonas)}
                              disabled={index === processedPersonas.length - 1}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Down"
                            >
                              <ArrowDown size={11} />
                            </button>
                          </div>
                        )}
                        <button
                          onClick={() => handleOpenPersona(docId)}
                          className="px-2 py-1 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open in Persona Folio"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>

                        <button
                          onClick={async (e) => {
                            e.stopPropagation();
                            const charName = persona['char-name'] || 'Unnamed Operator';
                            if (await confirmTypedDeletion(charName, 'operator persona')) {
                              AudioService.playTerminalBeep(900, 0.03);
                              if (folio.deleteRosterCharacter) {
                                folio.deleteRosterCharacter(persona || docId);
                              }
                            }
                          }}
                          className="p-1 bg-slate-900 hover:bg-red-950/80 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
                          title="Delete Operator Persona"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* ── TAB 5: ACTIVITY FEED ── */}
        {activeTab === 'activity' && (
          <div className="space-y-2">
            <div className="pb-1 text-[11px] font-mono text-slate-400">
              Recent Cross-System Activity
            </div>

            {/* Story Recent Activity */}
            <ActivityBlock
              title="Stories & Scenarios"
              icon={<BookOpen size={14} />}
              color="var(--accent-primary)"
              items={activityData.storyItems}
              onItemClick={(item) =>
                navigate(item?.id ? `/foundry?view=scenarios&scenarioId=${encodeURIComponent(item.id)}` : '/foundry/story')
              }
            />

            {/* Elements Recent Activity */}
            <ActivityBlock
              title="Elements"
              icon={<Database size={14} />}
              color="var(--accent-green-dark)"
              items={activityData.elemItems}
              onItemClick={(item) =>
                navigate(item?.id ? `/foundry?view=elements&elementId=${encodeURIComponent(item.id)}` : '/foundry/elements')
              }
            />

            {/* Maps Recent Activity */}
            <ActivityBlock
              title="Maps"
              icon={<Map size={14} />}
              color="#34EBF7"
              items={activityData.mapItems}
              onItemClick={(item) => handleOpenMap(item.id)}
            />

            {/* AIME Recent Activity */}
            <ActivityBlock
              title="AIME Cards"
              icon={<Sparkles size={14} />}
              color="var(--accent-cyan-dark)"
              items={activityData.aimeItems}
              onItemClick={(item) => navigate('/foundry?view=scenarios&tab=brainstorm')}
            />
          </div>
        )}
      </div>

      {/* Folder Organizer Modal */}
      {isOrganizerOpen && (
        <FolderOrganizerModal
          isOpen={isOrganizerOpen}
          onClose={() => setIsOrganizerOpen(false)}
          stories={storyCatalog || []}
          personas={personaRoster || []}
          initialFolderId={activeFolderId !== 'all' && activeFolderId !== 'unfiled' ? activeFolderId : null}
        />
      )}
    </div>
  );
};

const ActivityBlock = ({ title, icon, color, items = [], onItemClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const latestItem = items[0];

  if (!latestItem) {
    return (
      <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 opacity-50 flex items-center gap-2 text-xs text-slate-500">
        <div style={{ color }}>{icon}</div>
        <span>No recent activity for {title}</span>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 overflow-hidden bg-slate-900/40">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-2.5 flex items-center justify-between gap-2 hover:bg-slate-800/40 cursor-pointer transition-colors"
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-1 rounded-md bg-black/40" style={{ color }}>
            {icon}
          </div>
          <div className="min-w-0">
            <span className="text-xs font-semibold text-slate-200 break-words whitespace-normal leading-snug block">
              {title}: <span style={{ color }}>"{latestItem.title}"</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {latestItem.date ? new Date(latestItem.date).toLocaleDateString() : 'Recently'}
            </span>
          </div>
        </div>

        <div className="text-slate-500">
          {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>
      </div>

      {isOpen && (
        <div className="px-3 py-2 bg-black/30 border-t border-slate-800/60 space-y-1.5">
          {items.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onItemClick && onItemClick(item)}
              className="text-xs text-slate-400 hover:text-cyan-300 flex items-center justify-between cursor-pointer py-1 group transition-colors"
            >
              <span className="break-words whitespace-normal leading-snug pr-2 group-hover:underline">{item.title}</span>
              <span className="text-[10px] text-slate-500 font-mono shrink-0">
                {item.date ? new Date(item.date).toLocaleDateString() : ''}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardCatalogPanel;
