/**
 * @file ElementsTab.jsx
 * @description In-Situ World Elements Palette for Story Weaver.
 * Displays all elements in the universe, categorized by type (Persona, Faction, Location, Object, Lore).
 * Supports drag-and-drop element insertion into the active story text canvas,
 * quick search, type filtering, and direct element editing.
 */

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { 
  Search, 
  Plus, 
  Layers, 
  Edit3, 
  Trash2, 
  Move, 
  Sparkles, 
  ExternalLink,
  Tag,
  CheckCircle2,
  LayoutGrid,
  List,
  ChevronDown,
  Link2,
  Unlink,
  SlidersHorizontal,
  X,
  Filter
} from 'lucide-react';
import {
  SOURCE_LABELS,
  extractElementsCatalogFacets,
  filterAndSortElements
} from './elementsCatalogFilters';
import { useStory } from '../../../../context/CampaignContext';
import { useDBM } from '../../../../context/DBMContext';
import { useFolio } from '../../../../context/FolioContext';
import { buildUnifiedAdeCatalog } from '../../../../utils/cortexAdeAssetBridge';
import { showConfirm } from '../../../../context/ConfirmContext';
import { ELEMENT_TYPES, getTypePillStyle, normalizeElementType } from '../../ElementForge/elementSchemas';
import { useAdeStore } from '../../store/adeStore';
import { AudioService } from '../../../../services/audioService';
import { v4 as uuidv4 } from 'uuid';

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function stripElementMentionFromContent(content, elem) {
  const original = String(content || '');
  if (!original || !elem) return original;

  let next = original;
  const ids = [elem.id, elem.moduleElementId].filter(Boolean);
  for (const rawId of ids) {
    const escapedId = escapeRegExp(rawId);
    const pChipPattern = new RegExp(
      `<p[^>]*>\\s*<span[^>]*\\bdata-(?:entity|element)-id=["']${escapedId}["'][^>]*>[\\s\\S]*?<\\/span>(?:&nbsp;|\\s)*<\\/p>`,
      'gi'
    );
    const inlineChipPattern = new RegExp(
      `<span[^>]*\\bdata-(?:entity|element)-id=["']${escapedId}["'][^>]*>[\\s\\S]*?<\\/span>(?:&nbsp;)?`,
      'gi'
    );
    next = next.replace(pChipPattern, '').replace(inlineChipPattern, '');
  }

  if (elem.title) {
    const escapedTitle = escapeRegExp(elem.title);
    const pWikiPattern = new RegExp(
      `<p[^>]*>\\s*\\[\\[${escapedTitle}\\]\\]\\s*<\\/p>`,
      'gi'
    );
    const inlineWikiPattern = new RegExp(
      `\\[\\[${escapedTitle}\\]\\]`,
      'gi'
    );
    next = next.replace(pWikiPattern, '').replace(inlineWikiPattern, '');
  }

  if (next === original) return original;

  return next
    .replace(/<p[^>]*>(?:&nbsp;|\s|<br\s*\/?>)*<\/p>/gi, '')
    .replace(/ {2,}/g, ' ')
    .trim();
}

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
  const { dbData } = useDBM() || { dbData: {} };
  const { personaRoster = [], publicCatalog = [] } = useFolio() || {};

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState(false);
  const [isFiltersMenuOpen, setIsFiltersMenuOpen] = useState(false);
  const [filterSearchTerm, setFilterSearchTerm] = useState('');
  const [linkStatusFilter, setLinkStatusFilter] = useState('all'); // 'all' | 'linked' | 'unlinked'
  const [filterSources, setFilterSources] = useState([]);
  const [filterSubtypes, setFilterSubtypes] = useState([]);
  const [filterTLs, setFilterTLs] = useState([]);
  const [filterMLs, setFilterMLs] = useState([]);
  const [filterTags, setFilterTags] = useState([]);
  const [sortBy, setSortBy] = useState('name_asc');
  const filtersDropdownRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (e) => {
      if (filtersDropdownRef.current && !filtersDropdownRef.current.contains(e.target)) {
        setIsFiltersMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFiltersMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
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

  const unifiedCatalog = useMemo(() => {
    return buildUnifiedAdeCatalog({
      elementsCatalog,
      dbData,
      folioRoster: personaRoster,
      publicPersonas: publicCatalog
    });
  }, [elementsCatalog, dbData, personaRoster, publicCatalog]);

  const categories = ['All', ...ELEMENT_TYPES];

  // Check if an element is linked to the active scenario (linkedElements, assetHub, or explicit mention in content)
  const isElementLinked = useCallback((elem) => {
    if (!activeNode || !elem) return false;
    const ids = [elem.id, elem.moduleElementId].filter(Boolean);
    const linkedIds = Array.isArray(activeNode.linkedElements) ? activeNode.linkedElements : [];
    if (ids.some((id) => linkedIds.includes(id))) return true;

    const hubEntries = Array.isArray(activeNode.assetHub) ? activeNode.assetHub : [];
    if (
      hubEntries.some((entry) => {
        const assetId = typeof entry === 'string' ? entry : entry?.assetId;
        return assetId && ids.includes(assetId);
      })
    ) {
      return true;
    }

    const content = String(activeNode.content || '');
    if (!content) return false;
    const lowerContent = content.toLowerCase();
    if (elem.title && lowerContent.includes(`[[${elem.title.toLowerCase()}]]`)) return true;
    return ids.some(
      (id) =>
        lowerContent.includes(`data-entity-id="${String(id).toLowerCase()}"`) ||
        lowerContent.includes(`data-entity-id='${String(id).toLowerCase()}'`) ||
        lowerContent.includes(`data-element-id="${String(id).toLowerCase()}"`) ||
        lowerContent.includes(`data-element-id='${String(id).toLowerCase()}'`)
    );
  }, [activeNode]);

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
          search,
          linkStatus: linkStatusFilter,
          filterSources,
          filterSubtypes,
          filterTLs,
          filterMLs,
          filterTags,
          sortBy
        },
        isElementLinked
      ),
    [
      unifiedCatalog,
      selectedType,
      search,
      linkStatusFilter,
      filterSources,
      filterSubtypes,
      filterTLs,
      filterMLs,
      filterTags,
      sortBy,
      isElementLinked
    ]
  );

  const toggleFacetValue = (setter, value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const activeFacetCount =
    (linkStatusFilter !== 'all' ? 1 : 0) +
    filterSources.length +
    filterSubtypes.length +
    filterTLs.length +
    filterMLs.length +
    filterTags.length;

  const totalActiveFilterCount = activeFacetCount + (selectedType !== 'All' ? 1 : 0);
  const hasSearchQuery = Boolean(search.trim());
  const isAnyFilterActive = totalActiveFilterCount > 0 || hasSearchQuery;

  const clearAllFilters = () => {
    setSearch('');
    setSelectedType('All');
    setLinkStatusFilter('all');
    setFilterSources([]);
    setFilterSubtypes([]);
    setFilterTLs([]);
    setFilterMLs([]);
    setFilterTags([]);
    setFilterSearchTerm('');
  };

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
          <button
            type="button"
            onClick={() => {
              setIsSearchDrawerOpen((prev) => !prev);
              setIsFiltersMenuOpen(false);
            }}
            aria-expanded={isSearchDrawerOpen}
            aria-controls="weaver-elements-search-drawer"
            className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5 cursor-pointer ${
              isSearchDrawerOpen || isAnyFilterActive
                ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/70 shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
            }`}
            title="Toggle Search & Filters drawer"
          >
            <Search size={13} aria-hidden="true" />
            <span>Search &amp; Filters</span>
            {isAnyFilterActive && (
              <span className="px-1.5 py-0.2 bg-amber-900/80 text-amber-200 border border-amber-500/50 rounded-full text-[10px] font-mono font-bold">
                {totalActiveFilterCount + (hasSearchQuery ? 1 : 0)}
              </span>
            )}
            <ChevronDown
              size={12}
              aria-hidden="true"
              className={`transition-transform duration-150 ${isSearchDrawerOpen ? 'rotate-180' : ''}`}
            />
          </button>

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
      {isSearchDrawerOpen && (
        <div
          id="weaver-elements-search-drawer"
          className="px-4 py-2.5 bg-slate-950/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2.5 relative z-30 shrink-0 shadow-lg"
        >
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
            {/* Search Box */}
            <div className="relative w-full sm:w-64">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search elements..."
                className="bg-slate-900 border border-slate-700 text-white pl-8 pr-7 py-1.5 rounded-lg text-xs outline-none focus:border-cyan-500 w-full shadow-inner font-mono"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs px-1 cursor-pointer"
                  title="Clear search"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Dynamic Multi-Select Filters Pulldown */}
            <div className="relative" ref={filtersDropdownRef}>
              <button
                type="button"
                onClick={() => setIsFiltersMenuOpen((prev) => !prev)}
                aria-expanded={isFiltersMenuOpen}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeFacetCount > 0
                    ? 'bg-amber-950/80 text-amber-300 border-amber-500/70 shadow-[0_0_10px_rgba(245,158,11,0.25)]'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                }`}
                title="Open dynamic multi-select filter options"
              >
                <SlidersHorizontal size={12} aria-hidden="true" />
                <span>Filters</span>
                {activeFacetCount > 0 && (
                  <span className="px-1.5 py-0.2 bg-amber-900/80 text-amber-200 border border-amber-500/50 rounded-full text-[10px] font-mono font-bold">
                    {activeFacetCount}
                  </span>
                )}
                <ChevronDown
                  size={11}
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${isFiltersMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isFiltersMenuOpen && (
                <div className="max-sm:fixed max-sm:inset-x-3 max-sm:top-36 max-sm:w-auto sm:absolute sm:left-0 mt-2 w-72 sm:w-84 bg-slate-900 border-2 border-amber-500/60 rounded-xl shadow-2xl z-50 p-3 flex flex-col gap-3 backdrop-blur-xl">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Filter size={12} aria-hidden="true" />
                      <span>Dynamic Filter Options</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsFiltersMenuOpen(false)}
                      className="text-slate-400 hover:text-white text-xs px-1 cursor-pointer"
                      aria-label="Close filter options"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Search within filter options */}
                  <input
                    type="text"
                    placeholder="Search filter options..."
                    value={filterSearchTerm}
                    onChange={(e) => setFilterSearchTerm(e.target.value)}
                    className="bg-slate-950 border border-slate-700 text-white px-2.5 py-1.5 rounded-lg text-xs outline-none focus:border-amber-500 font-mono"
                  />

                  <div className="max-h-72 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
                    {/* 1. Link Status */}
                    <div>
                      <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider mb-1.5 flex justify-between items-center">
                        <span>Link Status</span>
                        {linkStatusFilter !== 'all' && (
                          <button
                            type="button"
                            onClick={() => setLinkStatusFilter('all')}
                            className="text-[10px] text-slate-500 hover:text-slate-300 lowercase cursor-pointer"
                          >
                            clear
                          </button>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { id: 'linked', label: `Linked (${facets.linkCounts.linked})` },
                          { id: 'unlinked', label: `Unlinked (${facets.linkCounts.unlinked})` }
                        ].map((opt) => {
                          const active = linkStatusFilter === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setLinkStatusFilter(active ? 'all' : opt.id)}
                              className={`px-2 py-0.5 rounded text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-cyan-950 text-cyan-300 border-cyan-500/70 shadow-sm'
                                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Source */}
                    {facets.sources.length > 0 && (
                      <div>
                        <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider mb-1.5 flex justify-between items-center">
                          <span>Source</span>
                          {filterSources.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setFilterSources([])}
                              className="text-[10px] text-slate-500 hover:text-slate-300 lowercase cursor-pointer"
                            >
                              clear
                            </button>
                          )}
                        </div>
                        <div className="space-y-1">
                          {facets.sources
                            .filter((src) => !filterSearchTerm || src.label.toLowerCase().includes(filterSearchTerm.toLowerCase()))
                            .map((src) => {
                              const checked = filterSources.includes(src.id);
                              return (
                                <label
                                  key={src.id}
                                  className={`flex items-center justify-between px-2 py-1 rounded text-xs cursor-pointer select-none transition-colors ${
                                    checked ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/40' : 'bg-slate-950/40 text-slate-300 hover:bg-slate-800'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 truncate">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleFacetValue(setFilterSources, src.id)}
                                      className="rounded border-slate-700 text-cyan-500 focus:ring-0 cursor-pointer accent-cyan-500"
                                    />
                                    <span className="truncate">{src.label}</span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono ml-2">({src.count})</span>
                                </label>
                              );
                            })}
                        </div>
                      </div>
                    )}

                    {/* 3. Subtype / Category */}
                    {facets.subtypes.length > 0 && (
                      <div>
                        <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-1.5 flex justify-between items-center">
                          <span>Subtype / Category</span>
                          {filterSubtypes.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setFilterSubtypes([])}
                              className="text-[10px] text-slate-500 hover:text-slate-300 lowercase cursor-pointer"
                            >
                              clear
                            </button>
                          )}
                        </div>
                        <div className="space-y-1">
                          {facets.subtypes
                            .filter((sub) => !filterSearchTerm || sub.label.toLowerCase().includes(filterSearchTerm.toLowerCase()))
                            .map((sub) => {
                              const checked = filterSubtypes.includes(sub.id);
                              return (
                                <label
                                  key={sub.id}
                                  className={`flex items-center justify-between px-2 py-1 rounded text-xs cursor-pointer select-none transition-colors ${
                                    checked ? 'bg-purple-950/70 text-purple-200 border border-purple-500/50' : 'bg-slate-950/40 text-slate-300 hover:bg-slate-800'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 truncate">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleFacetValue(setFilterSubtypes, sub.id)}
                                      className="rounded border-slate-700 text-purple-500 focus:ring-0 cursor-pointer accent-purple-500"
                                    />
                                    <span className="truncate">{sub.label}</span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono ml-2">({sub.count})</span>
                                </label>
                              );
                            })}
                        </div>
                      </div>
                    )}

                    {/* 4. Tech Level (TL) & Meta Level (ML) */}
                    {(facets.techLevels.length > 0 || facets.metaLevels.length > 0) && (
                      <div className="space-y-2">
                        {facets.techLevels.length > 0 && (
                          <div>
                            <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1 flex justify-between items-center">
                              <span>Tech Level (TL)</span>
                              {filterTLs.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setFilterTLs([])}
                                  className="text-[10px] text-slate-500 hover:text-slate-300 lowercase cursor-pointer"
                                >
                                  clear
                                </button>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {facets.techLevels.map((tl) => {
                                const checked = filterTLs.includes(tl.id);
                                return (
                                  <button
                                    key={tl.id}
                                    type="button"
                                    onClick={() => toggleFacetValue(setFilterTLs, tl.id)}
                                    className={`px-2 py-0.5 rounded text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                      checked
                                        ? 'bg-amber-950 text-amber-300 border-amber-500/70 shadow-sm'
                                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                                    }`}
                                  >
                                    TL {tl.id} ({tl.count})
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {facets.metaLevels.length > 0 && (
                          <div>
                            <div className="text-[10px] font-bold text-purple-400 uppercase tracking-wider mb-1 flex justify-between items-center">
                              <span>Meta Level (ML)</span>
                              {filterMLs.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setFilterMLs([])}
                                  className="text-[10px] text-slate-500 hover:text-slate-300 lowercase cursor-pointer"
                                >
                                  clear
                                </button>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {facets.metaLevels.map((ml) => {
                                const checked = filterMLs.includes(ml.id);
                                return (
                                  <button
                                    key={ml.id}
                                    type="button"
                                    onClick={() => toggleFacetValue(setFilterMLs, ml.id)}
                                    className={`px-2 py-0.5 rounded text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                      checked
                                        ? 'bg-purple-950 text-purple-300 border-purple-500/70 shadow-sm'
                                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                                    }`}
                                  >
                                    ML {ml.id} ({ml.count})
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 5. Tags & Creators */}
                    {facets.tags.length > 0 && (
                      <div>
                        <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1.5 flex justify-between items-center">
                          <span className="flex items-center gap-1">
                            <Tag size={10} aria-hidden="true" />
                            <span>Tags &amp; Creators</span>
                          </span>
                          {filterTags.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setFilterTags([])}
                              className="text-[10px] text-slate-500 hover:text-slate-300 lowercase cursor-pointer"
                            >
                              clear
                            </button>
                          )}
                        </div>
                        <div className="space-y-1">
                          {facets.tags
                            .filter((tag) => !filterSearchTerm || tag.label.toLowerCase().includes(filterSearchTerm.toLowerCase()))
                            .map((tag) => {
                              const checked = filterTags.includes(tag.id);
                              return (
                                <label
                                  key={tag.id}
                                  className={`flex items-center justify-between px-2 py-1 rounded text-xs cursor-pointer select-none transition-colors ${
                                    checked ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40' : 'bg-slate-950/40 text-slate-300 hover:bg-slate-800'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 truncate">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleFacetValue(setFilterTags, tag.id)}
                                      className="rounded border-slate-700 text-emerald-500 focus:ring-0 cursor-pointer accent-emerald-500"
                                    />
                                    <span className={`truncate ${tag.label.startsWith('@') ? 'font-mono text-cyan-400' : ''}`}>
                                      {tag.label}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono ml-2">({tag.count})</span>
                                </label>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Popover Footer */}
                  <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-xs font-bold text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                    >
                      ✕ Clear All
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsFiltersMenuOpen(false)}
                      className="px-3.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Sort Order */}
            <select
              aria-label="Sort elements"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-mono outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="name_asc">Name (A–Z)</option>
              <option value="name_desc">Name (Z–A)</option>
              <option value="type_asc">Type</option>
              <option value="linked_first">Linked First</option>
            </select>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {isAnyFilterActive && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-rose-950/70 hover:bg-rose-900 text-rose-300 border border-rose-500/40 transition-colors cursor-pointer"
                title="Clear search and all active filters"
              >
                ✕ Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setIsSearchDrawerOpen(false);
                setIsFiltersMenuOpen(false);
              }}
              className="p-1 text-slate-400 hover:text-white text-xs cursor-pointer"
              title="Collapse Search & Filters Drawer"
              aria-label="Collapse Search & Filters Drawer"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Active Filter Gems Bar */}
      {isAnyFilterActive && (
        <div
          data-testid="weaver-active-filter-gems"
          className="flex flex-wrap items-center gap-1.5 px-4 py-1.5 bg-slate-950/85 border-b border-slate-800/90 shrink-0 shadow-inner"
        >
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mr-1 font-mono">
            ACTIVE GEMS:
          </span>

          {hasSearchQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-slate-900 text-cyan-300 border border-cyan-500/50 rounded-full text-xs font-mono shadow-[0_0_8px_rgba(34,211,238,0.2)]">
              <span>&quot;{search.trim()}&quot;</span>
              <button type="button" onClick={() => setSearch('')} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label="Remove search filter">✕</button>
            </span>
          )}

          {selectedType !== 'All' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-cyan-950/90 text-cyan-300 border border-cyan-500/60 rounded-full text-xs font-mono font-medium">
              <span>{selectedType}</span>
              <button type="button" onClick={() => setSelectedType('All')} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label="Remove category filter">✕</button>
            </span>
          )}

          {linkStatusFilter !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-cyan-950/90 text-cyan-300 border border-cyan-500/60 rounded-full text-xs font-mono font-medium">
              <span>{linkStatusFilter === 'linked' ? 'Linked' : 'Unlinked'}</span>
              <button type="button" onClick={() => setLinkStatusFilter('all')} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label="Remove link status filter">✕</button>
            </span>
          )}

          {filterSources.map((src) => (
            <span key={src} className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-cyan-950/90 text-cyan-300 border border-cyan-500/60 rounded-full text-xs font-mono font-medium">
              <span>{SOURCE_LABELS[src] || src}</span>
              <button type="button" onClick={() => toggleFacetValue(setFilterSources, src)} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label={`Remove source filter ${SOURCE_LABELS[src] || src}`}>✕</button>
            </span>
          ))}

          {filterSubtypes.map((sub) => (
            <span key={sub} className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-purple-950/90 text-purple-200 border border-purple-500/60 rounded-full text-xs font-mono font-medium">
              <span>{sub}</span>
              <button type="button" onClick={() => toggleFacetValue(setFilterSubtypes, sub)} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label={`Remove subtype filter ${sub}`}>✕</button>
            </span>
          ))}

          {filterTLs.map((tl) => (
            <span key={tl} className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-950/90 text-amber-300 border border-amber-500/60 rounded-full text-xs font-mono font-medium">
              <span>TL {tl}</span>
              <button type="button" onClick={() => toggleFacetValue(setFilterTLs, tl)} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label={`Remove TL ${tl} filter`}>✕</button>
            </span>
          ))}

          {filterMLs.map((ml) => (
            <span key={ml} className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-purple-950/90 text-purple-300 border border-purple-500/60 rounded-full text-xs font-mono font-medium">
              <span>ML {ml}</span>
              <button type="button" onClick={() => toggleFacetValue(setFilterMLs, ml)} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label={`Remove ML ${ml} filter`}>✕</button>
            </span>
          ))}

          {filterTags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-950/90 text-emerald-300 border border-emerald-500/60 rounded-full text-xs font-mono font-medium">
              <span>{tag}</span>
              <button type="button" onClick={() => toggleFacetValue(setFilterTags, tag)} className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer" aria-label={`Remove tag filter ${tag}`}>✕</button>
            </span>
          ))}

          <button
            type="button"
            onClick={clearAllFilters}
            className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-500/50 hover:bg-rose-900 transition-colors ml-1 cursor-pointer"
          >
            ✕ Clear All Gems
          </button>

          <span className="text-[10px] text-slate-500 ml-auto font-mono">
            Showing {filteredElements.length} of {(unifiedCatalog || []).length} elements
          </span>
        </div>
      )}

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

        {filteredElements.length === 0 ? (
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
        ) : viewMode === 'list' ? (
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
                  {filteredElements.map((elem) => {
                    const pill = getTypePillStyle(elem.type || 'Custom');
                    const pillClasses = typeof pill === 'string' ? pill : `${pill?.bg || ''} ${pill?.border || ''} ${pill?.text || ''}`;
                    const linked = isElementLinked(elem);

                    return (
                      <tr
                        key={elem.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, elem)}
                        className={`transition-colors cursor-grab active:cursor-grabbing ${
                          linked ? 'bg-cyan-950/20 hover:bg-cyan-950/35' : 'hover:bg-slate-800/40'
                        }`}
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
                                useAdeStore.getState().setEditingElement(elem);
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
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredElements.map((elem) => {
              const pill = getTypePillStyle(elem.type || 'Custom');
              const pillClasses = typeof pill === 'string' ? pill : `${pill?.bg || ''} ${pill?.border || ''} ${pill?.text || ''}`;
              const linked = isElementLinked(elem);

              return (
                <div
                  key={elem.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, elem)}
                  className={`p-3 rounded-2xl border transition-all flex flex-col justify-between space-y-2.5 group cursor-grab active:cursor-grabbing select-none shadow-md ${
                    linked
                      ? 'bg-slate-900/80 border-cyan-500/50 shadow-cyan-950/20'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70'
                  }`}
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
                          useAdeStore.getState().setEditingElement(elem);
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
            })}
          </div>
        )}
      </div>
    </div>
  );
}
