/**
 * @file ElementsTab.jsx
 * @description In-Situ World Elements Palette for Story Weaver.
 * Displays all elements in the universe, categorized by type (Persona, Faction, Location, Object, Lore).
 * Supports drag-and-drop element insertion into the active story text canvas,
 * quick search, type filtering, and direct element editing.
 */

import React, { useState, useMemo, useEffect, useRef, useCallback, useDeferredValue } from 'react';
import { 
  Plus, 
  Layers, 
  Edit3, 
  Trash2, 
  Move, 
  Sparkles, 
  ExternalLink,
  CheckCircle2,
  LayoutGrid,
  List,
  ChevronDown,
  Link2,
  Unlink
} from 'lucide-react';
import {
  SOURCE_LABELS,
  extractElementsCatalogFacets,
  filterAndSortElements,
  getElementSourceCollection,
  groupElementsBySource
} from './elementsCatalogFilters';
import {
  AdeCortexSearchToggleButton,
  AdeCortexSearchFilterDrawer,
  AdeCortexActiveFilterGems
} from '../../components/AdeCortexSearchFilterBar';
import {
  AdeGroupBySourceToggleButton,
  AdeSourceGroupSection
} from '../../components/AdeSourceGroupSection';
import { useStory } from '../../../../context/CampaignContext';
import { useDBMCatalog } from '../../../../context/DBMContext';
import { useFolioIdentity, useFolioInventory } from '../../../../context/FolioContext';
import { hydrateAdeElement } from '../../../../utils/cortex/cortexToAdeProjector';
import {
  useUnifiedAdeCatalog,
  buildActiveScenarioLinkIndex,
  isElementLinkedUsingIndex,
  stripElementMentionFromContent
} from '../../hooks/useUnifiedAdeCatalog';
import { showConfirm } from '../../../../context/ConfirmContext';
import { ELEMENT_TYPES, getTypePillStyle, normalizeElementType } from '../../ElementForge/elementSchemas';
import { useAdeStore } from '../../store/adeStore';
import { AudioService } from '../../../../services/audioService';
import { v4 as uuidv4 } from 'uuid';

export { stripElementMentionFromContent };

const PAGE_BATCH_SIZE = 36;

export default function ElementsTab({ activeNode, onToggleElementLink }) {
  const { 
    elementsCatalog, 
    layerStack = null,
    updateSavedElement,
    deleteSavedElement,
    promoteElementToLayer,
    isStoryReadOnly = false
  } = useStory();
  const parentLayerTarget = layerStack?.up?.[0] || null;
  const { dbData } = useDBMCatalog() || { dbData: {} };
  const { personaRoster = [] } = useFolioIdentity() || {};
  const { publicCatalog = [] } = useFolioInventory() || {};

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState(false);
  const [linkStatusFilter, setLinkStatusFilter] = useState('all'); // 'all' | 'linked' | 'unlinked'
  const [filterSources, setFilterSources] = useState([]);
  const [filterSourceCollections, setFilterSourceCollections] = useState([]);
  const [filterSubtypes, setFilterSubtypes] = useState([]);
  const [filterTLs, setFilterTLs] = useState([]);
  const [filterMLs, setFilterMLs] = useState([]);
  const [filterTags, setFilterTags] = useState([]);
  const [filterDirectives, setFilterDirectives] = useState([]);
  const [filterRailguards, setFilterRailguards] = useState([]);
  const [sortBy, setSortBy] = useState('name_asc');
  const [groupBySource, setGroupBySource] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_weaver_group_by_source') === 'true';
    } catch {
      return false;
    }
  });
  const handleToggleGroupBySource = () => {
    setGroupBySource((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_weaver_group_by_source', String(next));
      } catch {}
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
      return localStorage.getItem('tangent_ade_weaver_elements_view_mode') || 'card';
    } catch {
      return 'card';
    }
  });
  const handleSetViewMode = (mode) => {
    setViewMode(mode);
    try {
      localStorage.setItem('tangent_ade_weaver_elements_view_mode', mode);
    } catch {}
  };
  const [isCategoryFilterOpen, setIsCategoryFilterOpen] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_weaver_cat_filter_open') !== 'false';
    } catch {
      return true;
    }
  });
  const toggleCategoryFilterOpen = () => {
    setIsCategoryFilterOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_weaver_cat_filter_open', String(next));
      } catch {}
      return next;
    });
  };

  const unifiedCatalog = useUnifiedAdeCatalog({
    elementsCatalog,
    dbData,
    personaRoster,
    publicCatalog,
    targetType: selectedType === 'All' ? null : selectedType,
    skipSynthesisEnrichment: true
  });

  const deferredSearch = useDeferredValue(search);

  const categories = ['All', ...ELEMENT_TYPES];

  const activeNodeLinkIndex = useMemo(
    () => buildActiveScenarioLinkIndex(activeNode),
    [activeNode]
  );

  // O(1) link check against precomputed scenario link Sets
  const isElementLinked = useCallback(
    (elem) => isElementLinkedUsingIndex(elem, activeNodeLinkIndex),
    [activeNodeLinkIndex]
  );

  const renderLinkToggleButton = (elem, linked, compact = false) => {
    if (typeof onToggleElementLink !== 'function') {
      return compact ? null : (
        <span className="text-slate-500 font-mono text-[9px]">
          DRAG TO WRITE
        </span>
      );
    }

    const titleText = isStoryReadOnly
      ? 'Read-only story'
      : !activeNode
      ? 'Select a scenario first'
      : linked
      ? `Unlink "${elem.title}" from active scenario`
      : `Link "${elem.title}" to active scenario`;

    return (
      <button
        type="button"
        disabled={isStoryReadOnly || !activeNode}
        aria-pressed={linked}
        onClick={(e) => {
          e.stopPropagation();
          if (isStoryReadOnly || !activeNode) return;
          AudioService.playTerminalBeep(linked ? 920 : 1080, 0.03);
          onToggleElementLink(elem, !linked);
        }}
        className={`px-2 py-0.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed border font-bold text-[9.5px] uppercase tracking-wide inline-flex items-center gap-1 cursor-pointer transition-colors ${
          linked
            ? 'bg-amber-950/80 hover:bg-rose-950/90 border-amber-500/50 hover:border-rose-500/60 text-amber-300 hover:text-rose-200'
            : 'bg-cyan-950/80 hover:bg-cyan-900 border-cyan-500/40 text-cyan-300'
        }`}
        title={titleText}
      >
        {linked ? <Unlink size={10} /> : <Link2 size={10} />}
        <span>{linked ? 'Unlink' : 'Link'}</span>
      </button>
    );
  };

  const typeScopedElements = useMemo(() => {
    if (selectedType === 'All') return unifiedCatalog || [];
    return (unifiedCatalog || []).filter((elem) => elem && normalizeElementType(elem.type) === selectedType);
  }, [unifiedCatalog, selectedType]);

  const facets = useMemo(
    () => extractElementsCatalogFacets(typeScopedElements, isElementLinked),
    [typeScopedElements, isElementLinked]
  );

  const filteredElements = useMemo(
    () =>
      filterAndSortElements(
        unifiedCatalog,
        {
          selectedType,
          search: deferredSearch,
          linkStatus: linkStatusFilter,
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
        isElementLinked
      ),
    [
      unifiedCatalog,
      selectedType,
      deferredSearch,
      linkStatusFilter,
      filterSources,
      filterSourceCollections,
      filterSubtypes,
      filterTLs,
      filterMLs,
      filterTags,
      filterDirectives,
      filterRailguards,
      sortBy,
      isElementLinked
    ]
  );

  // Progressive windowed rendering for large catalogs
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH_SIZE);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    setVisibleLimit(PAGE_BATCH_SIZE);
    setGroupLimits({});
  }, [
    selectedType,
    deferredSearch,
    linkStatusFilter,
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
    () => (groupBySource ? groupElementsBySource(filteredElements) : []),
    [groupBySource, filteredElements]
  );

  const toggleFacetValue = (setter, value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const activeFacetCount =
    (linkStatusFilter !== 'all' ? 1 : 0) +
    filterSources.length +
    filterSourceCollections.length +
    filterSubtypes.length +
    filterTLs.length +
    filterMLs.length +
    filterTags.length +
    filterDirectives.length +
    filterRailguards.length;

  const totalActiveFilterCount = activeFacetCount + (selectedType !== 'All' ? 1 : 0);
  const hasSearchQuery = Boolean(search.trim());
  const isAnyFilterActive = totalActiveFilterCount > 0 || hasSearchQuery;

  const clearAllFilters = () => {
    setSearch('');
    setSelectedType('All');
    setLinkStatusFilter('all');
    setFilterSources([]);
    setFilterSourceCollections([]);
    setFilterSubtypes([]);
    setFilterTLs([]);
    setFilterMLs([]);
    setFilterTags([]);
    setFilterDirectives([]);
    setFilterRailguards([]);
  };

  const facetSections = useMemo(
    () => [
      {
        id: 'linkStatus',
        label: 'Link Status',
        type: 'pills',
        tone: 'cyan',
        emptyHidden: false,
        options: [
          { id: 'linked', label: 'Linked', pillLabel: `Linked (${facets.linkCounts.linked})`, count: facets.linkCounts.linked },
          { id: 'unlinked', label: 'Unlinked', pillLabel: `Unlinked (${facets.linkCounts.unlinked})`, count: facets.linkCounts.unlinked }
        ],
        selected: linkStatusFilter !== 'all' ? [linkStatusFilter] : [],
        onToggle: (id) => setLinkStatusFilter((prev) => (prev === id ? 'all' : id)),
        onClear: () => setLinkStatusFilter('all')
      },
      {
        id: 'sources',
        label: 'Source',
        type: 'checkboxes',
        tone: 'cyan',
        options: facets.sources,
        selected: filterSources,
        onToggle: (id) => toggleFacetValue(setFilterSources, id),
        onClear: () => setFilterSources([])
      },
      {
        id: 'sourceCollections',
        label: 'Source Collection',
        type: 'checkboxes',
        tone: 'amber',
        options: facets.sourceCollections || [],
        selected: filterSourceCollections,
        onToggle: (id) => toggleFacetValue(setFilterSourceCollections, id),
        onClear: () => setFilterSourceCollections([])
      },
      {
        id: 'subtypes',
        label: 'Subtype / Category',
        type: 'checkboxes',
        tone: 'purple',
        options: facets.subtypes,
        selected: filterSubtypes,
        onToggle: (id) => toggleFacetValue(setFilterSubtypes, id),
        onClear: () => setFilterSubtypes([])
      },
      {
        id: 'techLevels',
        label: 'Tech Level (TL)',
        type: 'pills',
        tone: 'amber',
        options: facets.techLevels.map((tl) => ({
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
        options: facets.metaLevels.map((ml) => ({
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
        options: facets.tags,
        selected: filterTags,
        onToggle: (id) => toggleFacetValue(setFilterTags, id),
        onClear: () => setFilterTags([])
      },
      {
        id: 'directives',
        label: 'Directives (+Keywords)',
        type: 'checkboxes',
        tone: 'amber',
        options: facets.directives || [],
        selected: filterDirectives,
        onToggle: (id) => toggleFacetValue(setFilterDirectives, id),
        onClear: () => setFilterDirectives([])
      },
      {
        id: 'railguards',
        label: 'Railguards (-Keywords)',
        type: 'checkboxes',
        tone: 'rose',
        options: facets.railguards || [],
        selected: filterRailguards,
        onToggle: (id) => toggleFacetValue(setFilterRailguards, id),
        onClear: () => setFilterRailguards([])
      }
    ],
    [
      facets,
      linkStatusFilter,
      filterSources,
      filterSourceCollections,
      filterSubtypes,
      filterTLs,
      filterMLs,
      filterTags,
      filterDirectives,
      filterRailguards
    ]
  );

  const activeFilterGems = useMemo(() => {
    const list = [];
    if (hasSearchQuery) {
      list.push({
        key: 'search',
        label: `"${search.trim()}"`,
        tone: 'slate',
        removeAriaLabel: 'Remove search filter',
        onRemove: () => setSearch('')
      });
    }
    if (selectedType !== 'All') {
      list.push({
        key: 'selectedType',
        label: selectedType,
        tone: 'cyan',
        removeAriaLabel: 'Remove category filter',
        onRemove: () => setSelectedType('All')
      });
    }
    if (linkStatusFilter !== 'all') {
      list.push({
        key: 'linkStatus',
        label: linkStatusFilter === 'linked' ? 'Linked' : 'Unlinked',
        tone: 'cyan',
        removeAriaLabel: 'Remove link status filter',
        onRemove: () => setLinkStatusFilter('all')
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
    search,
    selectedType,
    linkStatusFilter,
    filterSources,
    filterSourceCollections,
    filterSubtypes,
    filterTLs,
    filterMLs,
    filterTags,
    filterDirectives,
    filterRailguards
  ]);

  const handleDragStart = (e, elem) => {
    AudioService.playTerminalBeep(940, 0.02);
    e.dataTransfer.setData('text/plain', `[[${elem.title}]]`);
    e.dataTransfer.setData('application/x-tangent-wiki-element', JSON.stringify(elem));
    e.dataTransfer.setData('application/json', JSON.stringify({
      id: elem.id,
      title: elem.title,
      type: elem.type,
      description: elem.fields?.description || '',
      token: `[[${elem.title}]]`
    }));
    e.dataTransfer.effectAllowed = 'copyMove';
  };

  const handleCreateNewElement = () => {
    if (isStoryReadOnly) return;
    const targetType = selectedType === 'All' ? 'Persona' : normalizeElementType(selectedType);
    const newElem = {
      id: uuidv4(),
      title: `New ${targetType}`,
      type: targetType,
      content: '',
      fields: {
        description: 'Newly forged world element.',
        oneLinePitch: 'A critical figure or location in the sector.',
        tags: 'new'
      },
      createdAt: Date.now()
    };
    useAdeStore.getState().setEditingElement(newElem);
    AudioService.playCriticalChime(true);
  };

  return (
    <div className="flex-1 h-full w-full bg-[#080d16] flex flex-col overflow-hidden font-mono text-slate-100">
      {/* Top Header & Search Bar */}
      <div className="p-3 px-4 bg-[#0a0f1d] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">
            <Layers size={16} />
          </div>
          <div>
            <h2 className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
              <span>Elements Palette</span>
            </h2>
            <p className="text-[10px] text-slate-400">
              Drag elements into prose or toggle Link / Unlink to attach elements to the active scenario
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Consolidated Search & Filters Collapsible Drawer Toggle */}
          <AdeCortexSearchToggleButton
            isOpen={isSearchDrawerOpen}
            onToggle={() => setIsSearchDrawerOpen((prev) => !prev)}
            activeFilterCount={totalActiveFilterCount + (hasSearchQuery ? 1 : 0)}
            accent="cyan"
            controlsId="weaver-elements-search-drawer"
          />

          <AdeGroupBySourceToggleButton
            isGrouped={groupBySource}
            onToggle={handleToggleGroupBySource}
            accent="cyan"
          />

          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
            <button
              type="button"
              onClick={() => handleSetViewMode('card')}
              aria-pressed={viewMode === 'card'}
              aria-label="Card View"
              title="Card Grid View"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'card'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <LayoutGrid size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleSetViewMode('list')}
              aria-pressed={viewMode === 'list'}
              aria-label="List View"
              title="List View"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <List size={14} aria-hidden="true" />
            </button>
          </div>

          {/* Create Button */}
          <button
            type="button"
            disabled={isStoryReadOnly}
            onClick={handleCreateNewElement}
            className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md transition-colors"
          >
            <Plus size={13} />
            <span>Forge Element</span>
          </button>
        </div>
      </div>

      {/* Collapsible Cortex-Style Search & Filters Drawer */}
      <AdeCortexSearchFilterDrawer
        id="weaver-elements-search-drawer"
        isOpen={isSearchDrawerOpen}
        onClose={() => setIsSearchDrawerOpen(false)}
        searchTerm={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search elements..."
        clearSearchAriaLabel="Clear search"
        facetSections={facetSections}
        activePopoverFilterCount={activeFacetCount}
        onClearAllFilters={clearAllFilters}
        onResetAll={clearAllFilters}
        hasAnyActiveFilter={isAnyFilterActive}
        sortBy={sortBy}
        onSortChange={setSortBy}
        sortAriaLabel="Sort elements"
        sortOptions={[
          { value: 'name_asc', label: 'Name (A–Z)' },
          { value: 'name_desc', label: 'Name (Z–A)' },
          { value: 'source_group', label: 'Source Group' },
          { value: 'type_asc', label: 'Type' },
          { value: 'linked_first', label: 'Linked First' }
        ]}
        accent="cyan"
      />

      {/* Active Filter Gems Bar */}
      <AdeCortexActiveFilterGems
        testId="weaver-active-filter-gems"
        gems={activeFilterGems}
        filteredCount={filteredElements.length}
        totalCount={(unifiedCatalog || []).length}
        itemLabel="elements"
        onClearAll={clearAllFilters}
        clearAllLabel="✕ Clear All Gems"
      />

      {/* Scrollable Catalog Area (Collapsible Filter Block + Elements Grid/List) */}
      <div
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4"
        data-testid="weaver-elements-scroll"
      >
        {/* Collapsible Category Filter Block */}
        <search aria-label="Element category filters" className="rounded-xl bg-[#070b13] border border-slate-800/90 font-mono text-xs">
          <button
            type="button"
            onClick={toggleCategoryFilterOpen}
            aria-expanded={isCategoryFilterOpen}
            aria-controls="weaver-elements-category-panel"
            className="w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-left cursor-pointer hover:bg-slate-900/50 rounded-xl transition-colors"
          >
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <ChevronDown
                size={13}
                aria-hidden="true"
                className={`text-cyan-400 transition-transform duration-150 shrink-0 ${isCategoryFilterOpen ? '' : '-rotate-90'}`}
              />
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Category Filter:</span>
              {!isCategoryFilterOpen && (
                <span className="px-2 py-0.5 rounded-md bg-cyan-950 text-cyan-300 border border-cyan-500/40 uppercase font-bold text-[10px]">
                  {selectedType}
                </span>
              )}
            </div>
            <span className="text-[10px] text-slate-400">
              {filteredElements.length} element{filteredElements.length === 1 ? '' : 's'}
            </span>
          </button>

          {isCategoryFilterOpen && (
            <div id="weaver-elements-category-panel" className="flex flex-wrap items-center gap-1.5 px-3.5 pb-2.5 pt-0.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedType(cat)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wide transition-all cursor-pointer shrink-0 ${
                    selectedType === cat
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50 shadow-xs'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-slate-800/70'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </search>

        {(() => {
          const renderWeaverRow = (elem, idx) => {
            const pill = getTypePillStyle(elem.type || 'Custom');
            const pillClasses = typeof pill === 'string' ? pill : `${pill?.bg || ''} ${pill?.border || ''} ${pill?.text || ''}`;
            const linked = isElementLinked(elem);
            const sourceCol = getElementSourceCollection(elem);

            return (
              <tr
                key={elem.id}
                draggable
                onDragStart={(e) => handleDragStart(e, elem)}
                className={`transition-colors cursor-grab active:cursor-grabbing ${
                  linked ? 'bg-cyan-950/20 hover:bg-cyan-950/35' : 'hover:bg-slate-800/40'
                } ${idx >= 16 ? 'ade-row-deferred' : ''}`}
                title="Drag this element into the story canvas to insert a live wiki mention"
              >
                <td className="py-3 px-4 font-bold text-slate-100 min-w-[160px]">
                  <div className="flex items-start gap-1.5">
                    <Move size={11} className="text-slate-500 shrink-0 mt-0.5" />
                    <span className="break-words whitespace-normal leading-snug">
                      {elem.title || 'Untitled Element'}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="flex flex-wrap items-center gap-1">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase border ${pillClasses}`}>
                      {elem.type || 'Asset'}
                    </span>
                    {sourceCol && (
                      <span className="text-[8.5px] px-1.5 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 font-bold">
                        {sourceCol}
                      </span>
                    )}
                    {elem.sourceLabel && (
                      <span className="text-[8.5px] px-1.5 py-0.5 rounded-full bg-slate-950 border border-slate-700 text-cyan-300 font-bold uppercase">
                        {elem.sourceLabel}
                      </span>
                    )}
                    {elem.layerDirection && elem.layerDirection !== 'self' && (
                      <span
                        className={`text-[8.5px] px-1.5 py-0.5 rounded-full border font-bold uppercase ${
                          elem.layerDirection === 'up'
                            ? 'bg-sky-950/70 border-sky-500/40 text-sky-300'
                            : elem.layerDirection === 'side'
                            ? 'bg-fuchsia-950/70 border-fuchsia-500/40 text-fuchsia-300'
                            : 'bg-amber-950/70 border-amber-500/40 text-amber-300'
                        }`}
                        title={`Inherited from ${elem.sourceLayerTitle || 'mounted layer'}`}
                      >
                        {elem.layerDirection.toUpperCase()} · {elem.sourceLayerTitle || elem.sourceLayerScale || 'Layer'}
                      </span>
                    )}
                    {elem.layerSyncStatus === 'local_override' && (
                      <span className="text-[8.5px] px-1.5 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-bold uppercase">
                        OVERRIDE
                      </span>
                    )}
                    {linked && (
                      <span className="text-[9px] text-cyan-400 font-bold inline-flex items-center gap-0.5" title="Linked to active scenario">
                        <CheckCircle2 size={10} />
                        <span>Linked</span>
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4 text-[11px] text-slate-400 font-sans max-w-sm">
                  <div className="line-clamp-1">{elem.fields?.description || elem.fields?.oneLinePitch || 'No description provided.'}</div>
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    {renderLinkToggleButton(elem, linked, true)}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        useAdeStore.getState().setEditingElement(hydrateAdeElement(elem, dbData) || elem);
                      }}
                      className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                      title={elem.isInheritedReadOnly ? 'Edit as Local Layer Override' : 'Edit in Element Forge'}
                    >
                      <Edit3 size={12} />
                    </button>
                    {parentLayerTarget && !elem.isInheritedReadOnly && !elem.isCortexAsset && !elem.isFolioPersona && typeof promoteElementToLayer === 'function' && (
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={(e) => {
                          e.stopPropagation();
                          promoteElementToLayer(elem.id, parentLayerTarget.storyId);
                        }}
                        className="px-1.5 py-0.5 rounded bg-sky-950/60 hover:bg-sky-900/70 disabled:opacity-40 border border-sky-500/40 text-[9px] text-sky-300 font-bold uppercase transition-colors cursor-pointer"
                        title={`Promote "${elem.title}" to parent layer "${parentLayerTarget.title}"`}
                      >
                        Promote
                      </button>
                    )}
                    {elem.isPinnedToModule && (elem.isCortexAsset || elem.isFolioPersona) ? (
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={async (e) => {
                          e.stopPropagation();
                          if (isStoryReadOnly || !deleteSavedElement) return;
                          await deleteSavedElement(elem.moduleElementId || elem.id);
                        }}
                        className="px-1.5 py-0.5 rounded bg-emerald-950/60 hover:bg-emerald-900/60 disabled:opacity-40 border border-emerald-500/40 text-[9px] text-emerald-300 font-bold uppercase transition-colors cursor-pointer"
                      >
                        Unpin
                      </button>
                    ) : !elem.isInheritedReadOnly && !elem.isCortexAsset && !elem.isFolioPersona && !elem.fields?.dbmRef ? (
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={async (e) => {
                          e.stopPropagation();
                          if (isStoryReadOnly || !deleteSavedElement) return;
                          const confirmed = await showConfirm({
                            title: 'Delete Element',
                            message: `Delete "${elem.title}"?`,
                            confirmText: 'Delete',
                            danger: true
                          });
                          if (confirmed) {
                            deleteSavedElement(elem.id);
                          }
                        }}
                        className="p-1 rounded hover:bg-red-950/40 disabled:opacity-40 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Delete Story Module Element"
                      >
                        <Trash2 size={12} />
                      </button>
                    ) : null}
                  </div>
                </td>
              </tr>
            );
          };

          const renderWeaverTable = (items) => (
            <div className="bg-[#121722]/90 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs text-slate-300">
                  <thead className="bg-slate-950/80 border-b border-slate-800 text-[10px] uppercase text-slate-400 tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Element Name</th>
                      <th className="py-3 px-4">Type &amp; Source</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {items.map((elem, idx) => renderWeaverRow(elem, idx))}
                  </tbody>
                </table>
              </div>
            </div>
          );

          const renderWeaverCard = (elem, idx) => {
            const pill = getTypePillStyle(elem.type || 'Custom');
            const pillClasses = typeof pill === 'string' ? pill : `${pill?.bg || ''} ${pill?.border || ''} ${pill?.text || ''}`;
            const linked = isElementLinked(elem);
            const sourceCol = getElementSourceCollection(elem);

            return (
              <div
                key={elem.id}
                draggable
                onDragStart={(e) => handleDragStart(e, elem)}
                className={`p-3 rounded-2xl border transition-all flex flex-col justify-between space-y-2.5 group cursor-grab active:cursor-grabbing select-none shadow-md ${
                  linked
                    ? 'bg-slate-900/80 border-cyan-500/50 shadow-cyan-950/20'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                } ${idx >= 12 ? 'ade-card-deferred' : ''}`}
                title="Drag this element into the story canvas to insert a live wiki mention"
              >
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-slate-100 break-words leading-snug group-hover:text-cyan-300 transition-colors">
                    {elem.title || 'Untitled Element'}
                  </h4>

                  {/* Labels & status row beneath the name */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase border ${pillClasses}`}>
                        {elem.type || 'Asset'}
                      </span>
                      {sourceCol && (
                        <span className="text-[8.5px] px-1.5 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 font-bold">
                          {sourceCol}
                        </span>
                      )}
                      {elem.sourceLabel && (
                        <span className="text-[8.5px] px-1.5 py-0.5 rounded-full bg-slate-950 border border-slate-700 text-cyan-300 font-bold uppercase">
                          {elem.sourceLabel}
                        </span>
                      )}
                      {elem.layerDirection && elem.layerDirection !== 'self' && (
                        <span
                          className={`text-[8.5px] px-1.5 py-0.5 rounded-full border font-bold uppercase ${
                            elem.layerDirection === 'up'
                              ? 'bg-sky-950/70 border-sky-500/40 text-sky-300'
                              : elem.layerDirection === 'side'
                              ? 'bg-fuchsia-950/70 border-fuchsia-500/40 text-fuchsia-300'
                              : 'bg-amber-950/70 border-amber-500/40 text-amber-300'
                          }`}
                          title={`Inherited from ${elem.sourceLayerTitle || 'mounted layer'}`}
                        >
                          {elem.layerDirection.toUpperCase()} · {elem.sourceLayerTitle || elem.sourceLayerScale || 'Layer'}
                        </span>
                      )}
                      {elem.layerSyncStatus === 'local_override' && (
                        <span className="text-[8.5px] px-1.5 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-bold uppercase">
                          OVERRIDE
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity shrink-0">
                      {linked && (
                        <span className="text-[9px] text-cyan-400 font-bold flex items-center gap-0.5" title="Linked to active scenario">
                          <CheckCircle2 size={11} />
                          <span>Linked</span>
                        </span>
                      )}
                      <Move size={11} className="text-slate-500" />
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2 font-sans">
                    {elem.fields?.description || elem.fields?.oneLinePitch || 'No description provided.'}
                  </p>
                </div>

                {/* Actions footer */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px]">
                  {renderLinkToggleButton(elem, linked, false)}

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        useAdeStore.getState().setEditingElement(hydrateAdeElement(elem, dbData) || elem);
                      }}
                      className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                      title={elem.isInheritedReadOnly ? 'Edit as Local Layer Override' : 'Edit in Element Forge'}
                    >
                      <Edit3 size={12} />
                    </button>
                    {parentLayerTarget && !elem.isInheritedReadOnly && !elem.isCortexAsset && !elem.isFolioPersona && typeof promoteElementToLayer === 'function' && (
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={(e) => {
                          e.stopPropagation();
                          promoteElementToLayer(elem.id, parentLayerTarget.storyId);
                        }}
                        className="px-1.5 py-0.5 rounded bg-sky-950/60 hover:bg-sky-900/70 disabled:opacity-40 border border-sky-500/40 text-[9px] text-sky-300 font-bold uppercase transition-colors cursor-pointer"
                        title={`Promote "${elem.title}" to parent layer "${parentLayerTarget.title}"`}
                      >
                        Promote
                      </button>
                    )}
                    {elem.isPinnedToModule && (elem.isCortexAsset || elem.isFolioPersona) ? (
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={async (e) => {
                          e.stopPropagation();
                          if (isStoryReadOnly || !deleteSavedElement) return;
                          await deleteSavedElement(elem.moduleElementId || elem.id);
                        }}
                        className="px-1.5 py-0.5 rounded bg-emerald-950/60 hover:bg-emerald-900/60 disabled:opacity-40 disabled:cursor-not-allowed border border-emerald-500/40 text-[9px] text-emerald-300 font-bold uppercase transition-colors cursor-pointer"
                        title={isStoryReadOnly ? 'Read-only story' : 'Unpin from Story Module (canonical record preserved)'}
                      >
                        Unpin
                      </button>
                    ) : !elem.isInheritedReadOnly && !elem.isCortexAsset && !elem.isFolioPersona && !elem.fields?.dbmRef ? (
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={async (e) => {
                          e.stopPropagation();
                          if (isStoryReadOnly || !deleteSavedElement) return;
                          const confirmed = await showConfirm({
                            title: 'Delete Element',
                            message: `Delete "${elem.title}"?`,
                            confirmText: 'Delete',
                            danger: true
                          });
                          if (confirmed) {
                            deleteSavedElement(elem.id);
                          }
                        }}
                        className="p-1 rounded hover:bg-red-950/40 disabled:opacity-40 disabled:cursor-not-allowed text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                        title={isStoryReadOnly ? 'Read-only story' : 'Delete Story Module Element'}
                      >
                        <Trash2 size={12} />
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          };

          if (filteredElements.length === 0) {
            return (
              <div className="p-8 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/20 space-y-3">
                <Layers size={28} className="mx-auto text-slate-700" />
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wide">
                  No matching elements found.
                </p>
                <p className="text-[11px] text-slate-600 max-w-sm mx-auto">
                  Change the search query or active filters, or forge a new element above.
                </p>
                {isAnyFilterActive && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-3 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900 border border-rose-500/40 text-rose-200 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                  >
                    Reset Active Filters
                  </button>
                )}
              </div>
            );
          }

          if (groupBySource) {
            return (
              <div className="space-y-4 pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400">
                  <span>
                    Grouped into <strong className="text-cyan-300">{groupedElements.length}</strong> source group{groupedElements.length === 1 ? '' : 's'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCollapsedGroups({})}
                      className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 uppercase font-bold cursor-pointer"
                    >
                      Expand All
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = {};
                        for (const grp of groupedElements) next[grp.id] = true;
                        setCollapsedGroups(next);
                      }}
                      className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 uppercase font-bold cursor-pointer"
                    >
                      Collapse All
                    </button>
                  </div>
                </div>

                {groupedElements.map((grp) => {
                  const isCollapsed = Boolean(collapsedGroups[grp.id]);
                  const limit = groupLimits[grp.id] || PAGE_BATCH_SIZE;
                  const visibleGrpItems = grp.items.length > limit ? grp.items.slice(0, limit) : grp.items;

                  return (
                    <AdeSourceGroupSection
                      key={grp.id}
                      group={grp}
                      isCollapsed={isCollapsed}
                      onToggleCollapse={() => toggleGroupCollapse(grp.id)}
                    >
                      {viewMode === 'list' ? (
                        renderWeaverTable(visibleGrpItems)
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                          {visibleGrpItems.map((elem, idx) => renderWeaverCard(elem, idx))}
                        </div>
                      )}
                      {grp.items.length > limit && (
                        <div className="flex justify-center pt-3">
                          <button
                            type="button"
                            onClick={() =>
                              setGroupLimits((prev) => ({
                                ...prev,
                                [grp.id]: Math.min((prev[grp.id] || PAGE_BATCH_SIZE) + PAGE_BATCH_SIZE, grp.items.length)
                              }))
                            }
                            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-xs font-mono font-bold text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                          >
                            Show More in {grp.label} ({grp.items.length - visibleGrpItems.length} remaining)
                          </button>
                        </div>
                      )}
                    </AdeSourceGroupSection>
                  );
                })}
              </div>
            );
          }

          return (
            <>
              {viewMode === 'list' ? (
                renderWeaverTable(visibleElements)
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {visibleElements.map((elem, idx) => renderWeaverCard(elem, idx))}
                </div>
              )}
              {filteredElements.length > 0 && visibleLimit < filteredElements.length && (
                <div ref={loadMoreRef} className="flex justify-center pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => Math.min(prev + PAGE_BATCH_SIZE, filteredElements.length))}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-xs font-mono font-bold text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    Show More ({filteredElements.length - visibleElements.length} remaining)
                  </button>
                </div>
              )}
            </>
          );
        })()}
      </div>
    </div>
  );
}
