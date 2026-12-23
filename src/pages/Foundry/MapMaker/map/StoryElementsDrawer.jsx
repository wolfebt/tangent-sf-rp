import React, { useState, useMemo, useCallback } from 'react';
import { useCampaignElements, useCampaignScenarios, useStoryActions } from '../../../../context/CampaignContext';
import { useDBMCatalog } from '../../../../context/DBMContext';
import { useFolioIdentity, useFolioInventory } from '../../../../context/FolioContext';
import { buildUnifiedAdeCatalog } from '../../../../utils/cortexAdeAssetBridge';
import { AudioService } from '../../../../services/audioService';
import DraggablePanel from '../../../../components/Tactical/panels/DraggablePanel';
import { 
  BookOpen, Search, Sparkles, Plus, 
  MapPin, User, Shield, Swords, Gem, FileText, 
  Globe, Compass, Eye, X, Move
} from 'lucide-react';
import { getTypePillStyle, normalizeElementType } from '../../ElementForge/elementSchemas';
import {
  SOURCE_LABELS,
  extractElementsCatalogFacets,
  filterAndSortElements,
  getElementSourceCollection,
  groupElementsBySource
} from '../../Weaver/tabs/elementsCatalogFilters';
import {
  AdeCortexSearchToggleButton,
  AdeCortexSearchFilterDrawer,
  AdeCortexActiveFilterGems
} from '../../components/AdeCortexSearchFilterBar';
import {
  AdeGroupBySourceToggleButton,
  AdeSourceGroupSection
} from '../../components/AdeSourceGroupSection';

export const ADE_ELEMENT_SLOTS = [
  { id: 'Scene', label: 'Scenes & Rooms', icon: MapPin, color: 'text-rose-400', category: 'Scene' },
  { id: 'Persona', label: 'Personas, Folio & MCM', icon: User, color: 'text-purple-400', category: 'Persona' },
  { id: 'Encounter', label: 'Tactical Encounters & Traps', icon: Swords, color: 'text-red-400', category: 'Encounter' },
  { id: 'Property', label: 'Property, Gear & Tech', icon: Gem, color: 'text-amber-400', category: 'Property' },
  { id: 'Setting', label: 'Settings & Locations', icon: MapPin, color: 'text-emerald-400', category: 'Setting' },
  { id: 'Clue', label: 'Clues & Evidence', icon: Search, color: 'text-amber-400', category: 'Clue' },
  { id: 'Handout', label: 'Operator Handouts', icon: FileText, color: 'text-sky-400', category: 'Handout' },
  { id: 'Faction', label: 'Factions & Outposts', icon: Shield, color: 'text-indigo-400', category: 'Faction' },
  { id: 'Story Arc', label: 'Story Arcs & Acts', icon: Compass, color: 'text-amber-300', category: 'Story Arc' },
  { id: 'Adventure', label: 'Adventure Modules', icon: BookOpen, color: 'text-yellow-400', category: 'Adventure' },
  { id: 'Species', label: 'Species & Xenofauna', icon: Globe, color: 'text-teal-400', category: 'Species' },
  { id: 'World', label: 'World & Planetary', icon: Globe, color: 'text-blue-400', category: 'World' },
  { id: 'Universe', label: 'Universe & Physics', icon: Globe, color: 'text-cyan-300', category: 'Universe' },
  { id: 'Philosophy', label: 'Philosophies', icon: Compass, color: 'text-indigo-300', category: 'Philosophy' },
  { id: 'Metaphysics', label: 'Metaphysics & Invocations', icon: Sparkles, color: 'text-violet-300', category: 'Metaphysics' },
  { id: 'Custom', label: 'Custom Markers', icon: Sparkles, color: 'text-slate-300', category: 'Custom' },
  { id: 'all', label: 'All Elements', icon: BookOpen, color: 'text-cyan-400' }
];

const EMPTY_ARRAY = [];
const EMPTY_OBJ = {};

export const StoryElementsDrawer = ({
  showDrawer,
  setShowDrawer,
  onSummonElement,
  onInspectElement
}) => {
  const { elementsCatalog, isStoryReadOnly = false } = useCampaignElements();
  const { scenarios } = useCampaignScenarios();
  const { saveElementToCloud, updateSavedElement } = useStoryActions();
  const { dbData = EMPTY_OBJ } = useDBMCatalog() || EMPTY_OBJ;
  const { roster: folioRoster = EMPTY_ARRAY, personaRoster = EMPTY_ARRAY } = useFolioIdentity() || EMPTY_OBJ;
  const { publicPersonas = EMPTY_ARRAY } = useFolioInventory() || EMPTY_OBJ;
  const [activeSlot, setActiveSlot] = useState('Scene');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchDrawerOpen, setIsSearchDrawerOpen] = useState(true);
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
      return localStorage.getItem('tangent_ade_map_elements_group_by_source') === 'true';
    } catch {
      return false;
    }
  });
  const handleToggleGroupBySource = () => {
    setGroupBySource((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_map_elements_group_by_source', String(next));
      } catch {}
      return next;
    });
  };
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const toggleGroupCollapse = useCallback((groupId) => {
    setCollapsedGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  }, []);

  const toggleFacetValue = useCallback((setter, value) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  }, []);

  const clearAllDrawerFilters = useCallback(() => {
    setSearchQuery('');
    setFilterSources([]);
    setFilterSourceCollections([]);
    setFilterSubtypes([]);
    setFilterTLs([]);
    setFilterMLs([]);
    setFilterTags([]);
    setFilterDirectives([]);
    setFilterRailguards([]);
  }, []);

  // Collect all elements from unified Cortex + Folio + MCM + Story Module catalog as well as scenarios tree
  const allStoryElements = useMemo(() => {
    const unified = buildUnifiedAdeCatalog({
      elementsCatalog: elementsCatalog || [],
      dbData,
      folioRoster: Array.isArray(folioRoster) && folioRoster.length > 0 ? folioRoster : personaRoster,
      publicPersonas
    });
    const list = [...unified];

    // Also extract scenario nodes from universeState
    const traverseScenarios = (nodes) => {
      if (!Array.isArray(nodes)) return;
      nodes.forEach(n => {
        if (n && n.id) {
          // Avoid duplicate IDs
          if (!list.some(el => el.id === n.id)) {
            list.push({
              id: n.id,
              name: n.title || n.name || 'Scenario Node',
              type: n.type || 'Scene',
              summary: n.summary || n.content ? String(n.content).replace(/<[^>]*>?/gm, '').substring(0, 120) : '',
              isScenarioNode: true,
              tags: n.tags || 'Scenario'
            });
          }
        }
        if (n.children && n.children.length > 0) {
          traverseScenarios(n.children);
        }
      });
    };

    if (scenarios) {
      traverseScenarios(scenarios);
    }

    return list;
  }, [elementsCatalog, dbData, folioRoster, personaRoster, publicPersonas, scenarios]);

  // Counts by element type
  const typeCounts = useMemo(() => {
    const counts = { all: allStoryElements.length };
    allStoryElements.forEach(item => {
      const rawT = item.type || 'Custom';
      const canonicalT = normalizeElementType(rawT);
      counts[canonicalT] = (counts[canonicalT] || 0) + 1;
      if (rawT === 'Hazard' || rawT === 'Trap' || rawT === 'hazard') {
        counts['Hazard'] = (counts['Hazard'] || 0) + 1;
      }
    });
    return counts;
  }, [allStoryElements]);

  // Slot-scoped elements (before search & multi-select facets)
  const slotElements = useMemo(() => {
    if (activeSlot === 'all') return allStoryElements;
    const slotType = activeSlot.toLowerCase();
    return allStoryElements.filter((item) => {
      const rawType = (item.type || 'Custom').toLowerCase();
      const canonicalType = normalizeElementType(item.type || 'Custom').toLowerCase();
      if (slotType === 'hazard') {
        return rawType.includes('hazard') || rawType.includes('trap');
      }
      return canonicalType === slotType || rawType === slotType;
    });
  }, [allStoryElements, activeSlot]);

  const drawerFacets = useMemo(
    () => extractElementsCatalogFacets(slotElements),
    [slotElements]
  );

  // Filtered & sorted elements using Cortex multi-select facets
  const filteredElements = useMemo(
    () =>
      filterAndSortElements(slotElements, {
        search: searchQuery,
        filterSources,
        filterSourceCollections,
        filterSubtypes,
        filterTLs,
        filterMLs,
        filterTags,
        filterDirectives,
        filterRailguards,
        sortBy
      }),
    [
      slotElements,
      searchQuery,
      filterSources,
      filterSourceCollections,
      filterSubtypes,
      filterTLs,
      filterMLs,
      filterTags,
      filterDirectives,
      filterRailguards,
      sortBy
    ]
  );

  const groupedElements = useMemo(
    () => (groupBySource ? groupElementsBySource(filteredElements) : []),
    [groupBySource, filteredElements]
  );

  const drawerFacetSections = useMemo(
    () => [
      {
        id: 'sources',
        label: 'Source',
        type: 'checkboxes',
        tone: 'cyan',
        options: drawerFacets.sources,
        selected: filterSources,
        onToggle: (id) => toggleFacetValue(setFilterSources, id),
        onClear: () => setFilterSources([])
      },
      {
        id: 'sourceCollections',
        label: 'Source Collection',
        type: 'checkboxes',
        tone: 'amber',
        options: drawerFacets.sourceCollections || [],
        selected: filterSourceCollections,
        onToggle: (id) => toggleFacetValue(setFilterSourceCollections, id),
        onClear: () => setFilterSourceCollections([])
      },
      {
        id: 'subtypes',
        label: 'Subtype / Category',
        type: 'checkboxes',
        tone: 'purple',
        options: drawerFacets.subtypes,
        selected: filterSubtypes,
        onToggle: (id) => toggleFacetValue(setFilterSubtypes, id),
        onClear: () => setFilterSubtypes([])
      },
      {
        id: 'techLevels',
        label: 'Tech Level (TL)',
        type: 'pills',
        tone: 'amber',
        options: drawerFacets.techLevels.map((tl) => ({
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
        options: drawerFacets.metaLevels.map((ml) => ({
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
        options: drawerFacets.tags,
        selected: filterTags,
        onToggle: (id) => toggleFacetValue(setFilterTags, id),
        onClear: () => setFilterTags([])
      },
      {
        id: 'directives',
        label: 'Directives (+Keywords)',
        type: 'checkboxes',
        tone: 'amber',
        options: drawerFacets.directives || [],
        selected: filterDirectives,
        onToggle: (id) => toggleFacetValue(setFilterDirectives, id),
        onClear: () => setFilterDirectives([])
      },
      {
        id: 'railguards',
        label: 'Railguards (-Keywords)',
        type: 'checkboxes',
        tone: 'rose',
        options: drawerFacets.railguards || [],
        selected: filterRailguards,
        onToggle: (id) => toggleFacetValue(setFilterRailguards, id),
        onClear: () => setFilterRailguards([])
      }
    ],
    [
      drawerFacets,
      filterSources,
      filterSourceCollections,
      filterSubtypes,
      filterTLs,
      filterMLs,
      filterTags,
      filterDirectives,
      filterRailguards,
      toggleFacetValue
    ]
  );

  const activePopoverFacetCount =
    filterSources.length +
    filterSourceCollections.length +
    filterSubtypes.length +
    filterTLs.length +
    filterMLs.length +
    filterTags.length +
    filterDirectives.length +
    filterRailguards.length;
  const hasSearchQuery = Boolean(searchQuery.trim());
  const totalActiveFilterCount = activePopoverFacetCount + (hasSearchQuery ? 1 : 0);

  const drawerFilterGems = useMemo(() => {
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
    return gems;
  }, [
    hasSearchQuery,
    searchQuery,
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

  // Quick preset creator for empty slots
  const handleCreateQuickPreset = async (type) => {
    if (isStoryReadOnly) {
      AudioService.playTerminalBeep(420, 0.08);
      return;
    }
    const normalizedType = normalizeElementType(type);
    const newId = `elem_${normalizedType.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Date.now()}`;
    const newElement = {
      id: newId,
      title: `New ${normalizedType}`,
      name: `New ${normalizedType}`,
      type: normalizedType,
      summary: `Authored ${normalizedType} element for ADE narrative & tactical VTT placement.`,
      tags: `ADE, ${normalizedType}`,
      fields: type === 'Hazard' ? { isTrap: true } : {},
      dc: 14,
      damage: '2d10',
      createdAt: new Date().toISOString()
    };

    if (updateSavedElement) {
      await updateSavedElement(newId, newElement);
    } else if (saveElementToCloud) {
      await saveElementToCloud(newElement);
    }

    AudioService.playTerminalBeep(920, 0.1);
  };

  if (!showDrawer) return null;

  return (
    <DraggablePanel
      id="story_elements_drawer"
      defaultPosition={{ x: 16, y: 70 }}
      className="fixed z-40 w-[420px] max-w-[95vw] bg-slate-950/95 border border-cyan-500/50 rounded-2xl shadow-[0_0_35px_rgba(6,182,212,0.3)] backdrop-blur-2xl flex flex-col max-h-[85vh] overflow-hidden text-slate-200 font-sans"
    >
      {/* Header */}
      <div className="drag-handle px-4 py-3 bg-gradient-to-r from-cyan-950/80 via-slate-900 to-slate-900 border-b border-cyan-500/40 flex items-center justify-between cursor-move select-none">
        <div className="flex items-center gap-2">
          <BookOpen size={16} className="text-cyan-400 animate-pulse" />
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
              ADE • Story Module Elements
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Drag or summon narrative elements onto tactical grid
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5" data-no-drag>
          <AdeCortexSearchToggleButton
            isOpen={isSearchDrawerOpen}
            onToggle={() => setIsSearchDrawerOpen((prev) => !prev)}
            activeFilterCount={totalActiveFilterCount}
            accent="cyan"
            controlsId="map-elements-search-drawer"
            compact
          />
          <AdeGroupBySourceToggleButton
            isGrouped={groupBySource}
            onToggle={handleToggleGroupBySource}
            accent="cyan"
            compact
          />
          <button
            type="button"
            onClick={() => setShowDrawer(false)}
            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
            aria-label="Close Story Elements Drawer"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Cortex Search & Dynamic Filters Drawer + Active Filter Gems */}
      <div className="relative z-30 empty:hidden" data-no-drag>
        <AdeCortexSearchFilterDrawer
          id="map-elements-search-drawer"
          isOpen={isSearchDrawerOpen}
          onClose={() => setIsSearchDrawerOpen(false)}
          searchTerm={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search story arcs, personas, scenes, clues..."
          facetSections={drawerFacetSections}
          activePopoverFilterCount={activePopoverFacetCount}
          onClearAllFilters={clearAllDrawerFilters}
          onResetAll={clearAllDrawerFilters}
          hasAnyActiveFilter={totalActiveFilterCount > 0}
          sortBy={sortBy}
          onSortChange={setSortBy}
          sortAriaLabel="Sort map elements"
          sortOptions={[
            { value: 'name_asc', label: 'Name (A–Z)' },
            { value: 'name_desc', label: 'Name (Z–A)' },
            { value: 'source_group', label: 'Source Group' },
            { value: 'tl_desc', label: 'TL ↓' },
            { value: 'ml_desc', label: 'ML ↓' }
          ]}
          compact
          accent="cyan"
        />

        <AdeCortexActiveFilterGems
          testId="map-drawer-active-filter-gems"
          gems={drawerFilterGems}
          filteredCount={filteredElements.length}
          totalCount={slotElements.length}
          itemLabel="elements"
          onClearAll={clearAllDrawerFilters}
          clearAllLabel="Clear All Filters"
          className="px-3 py-1.5"
        />
      </div>

      {/* Element Type Menu Slots Pills (Horizontal Carousel) */}
      <div className="px-3 py-2 bg-slate-900/80 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-thin select-none" data-no-drag>
        {ADE_ELEMENT_SLOTS.map((slot) => {
          const Icon = slot.icon;
          const count = typeCounts[slot.category || slot.id] || 0;
          const isActive = activeSlot === (slot.category || slot.id);

          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1050, 0.02);
                setActiveSlot(slot.category || slot.id);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer border shrink-0 ${
                isActive
                  ? 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Icon size={12} className={slot.color} />
              <span>{slot.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-400'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Elements List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[480px] scrollbar-thin" data-no-drag>
        {(() => {
          const renderDrawerCard = (item) => {
            const pillStyle = getTypePillStyle(item.type || 'Custom');
            const sourceCol = getElementSourceCollection(item);

            return (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('application/json', JSON.stringify({
                    type: 'story_element',
                    element: item
                  }));
                  e.dataTransfer.effectAllowed = 'copy';
                }}
                className="group p-2.5 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl transition-all shadow-sm flex flex-col gap-1.5 cursor-grab active:cursor-grabbing relative"
              >
                {/* Header row */}
                <div className="space-y-1">
                  <div className="flex items-start gap-2 min-w-0">
                    <span className="text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0 mt-0.5">
                      <Move size={12} />
                    </span>
                    <span className="font-bold text-xs text-slate-200 group-hover:text-cyan-300 font-mono break-words whitespace-normal leading-snug flex-1 min-w-0">
                      {item.name || item.title || 'Untitled Element'}
                    </span>
                  </div>

                  <div className="pl-5 flex flex-wrap items-center gap-1">
                    <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full border font-mono font-bold uppercase tracking-wider ${pillStyle}`}>
                      {item.type || 'Element'}
                    </span>
                    {['up', 'side', 'down'].includes(item.layerDirection) && (
                      <span
                        data-testid={`drawer-layer-badge-${item.layerDirection}`}
                        title={`Inherited from ${item.sourceLayerTitle || 'Mounted Layer'}${item.sourceLayerScale ? ` [${item.sourceLayerScale}]` : ''}`}
                        className={`inline-block text-[9px] px-1.5 py-0.5 rounded-full border font-mono font-bold uppercase ${
                          item.layerDirection === 'up'
                            ? 'bg-indigo-950/80 border-indigo-500/40 text-indigo-300'
                            : item.layerDirection === 'side'
                            ? 'bg-fuchsia-950/80 border-fuchsia-500/40 text-fuchsia-300'
                            : 'bg-sky-950/80 border-sky-500/40 text-sky-300'
                        }`}
                      >
                        {item.layerDirection.toUpperCase()}
                      </span>
                    )}
                    {item.isInheritedReadOnly && (
                      <span className="inline-block text-[9px] px-1.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-400 font-mono">
                        Inherited (Read-Only)
                      </span>
                    )}
                    {sourceCol && (
                      <span className="inline-block text-[9px] px-1.5 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 font-mono font-bold">
                        {sourceCol}
                      </span>
                    )}
                  </div>
                </div>

                {/* Summary / Description preview */}
                {(item.summary || item.description || item.concept || item.hook) && (
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {item.summary || item.description || item.concept || item.hook}
                  </p>
                )}

                {/* Footer action buttons */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[10px] font-mono text-slate-400">
                  <span className="text-slate-500 truncate max-w-[140px]">
                    {item.tags || 'Drag to place'}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onInspectElement?.(item)}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      title="Inspect Narrative Dossier"
                    >
                      <Eye size={11} className="text-amber-400" />
                      <span>Inspect</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        AudioService.playTerminalBeep(980, 0.05);
                        onSummonElement?.(item);
                      }}
                      className="px-2 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      title="Summon to Canvas Center"
                    >
                      <Plus size={11} className="text-cyan-400" />
                      <span>Summon</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          };

          if (filteredElements.length === 0) {
            return (
              <div className="py-8 text-center text-slate-500 font-mono text-xs flex flex-col items-center gap-3">
                <BookOpen size={24} className="opacity-40 text-cyan-400" />
                <p>No story elements found in this slot.</p>
                {activeSlot !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleCreateQuickPreset(activeSlot)}
                    className="px-3 py-1.5 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-500/50 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer transition-all shadow-md"
                  >
                    <Plus size={13} />
                    <span>Create Preset {activeSlot}</span>
                  </button>
                )}
              </div>
            );
          }

          if (groupBySource) {
            return (
              <div className="space-y-2.5">
                {groupedElements.map((grp) => (
                  <AdeSourceGroupSection
                    key={grp.id}
                    group={grp}
                    compact
                    isCollapsed={Boolean(collapsedGroups[grp.id])}
                    onToggleCollapse={() => toggleGroupCollapse(grp.id)}
                  >
                    <div className="space-y-2">
                      {grp.items.map((item) => renderDrawerCard(item))}
                    </div>
                  </AdeSourceGroupSection>
                ))}
              </div>
            );
          }

          return filteredElements.map((item) => renderDrawerCard(item));
        })()}
      </div>

      {/* Footer Info */}
      <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
        <span>{filteredElements.length} elements available</span>
        <span className="text-cyan-400/80">✨ Drag any card onto canvas</span>
      </div>
    </DraggablePanel>
  );
};

export default StoryElementsDrawer;
