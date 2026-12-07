/**
 * @file ElementsTab.jsx
 * @description In-Situ World Elements Palette for Story Weaver.
 * Displays all elements in the universe, categorized by type (Persona, Faction, Location, Object, Lore).
 * Supports drag-and-drop element insertion into the active story text canvas,
 * quick search, type filtering, and direct element editing.
 */

import React, { useState, useMemo } from 'react';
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
  ChevronDown
} from 'lucide-react';
import { useStory } from '../../../../context/CampaignContext';
import { useDBM } from '../../../../context/DBMContext';
import { useFolio } from '../../../../context/FolioContext';
import { buildUnifiedAdeCatalog } from '../../../../utils/cortexAdeAssetBridge';
import { showConfirm } from '../../../../context/ConfirmContext';
import { ELEMENT_TYPES, getTypePillStyle, normalizeElementType } from '../../ElementForge/elementSchemas';
import { useAdeStore } from '../../store/adeStore';
import { AudioService } from '../../../../services/audioService';
import { v4 as uuidv4 } from 'uuid';

export default function ElementsTab({ activeNode, onInsertElementMention }) {
  const { 
    elementsCatalog, 
    updateSavedElement,
    deleteSavedElement,
    isStoryReadOnly = false
  } = useStory();
  const { dbData } = useDBM() || { dbData: {} };
  const { personaRoster = [], publicCatalog = [] } = useFolio() || {};

  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('All');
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

  // Check if an element is mentioned in the active story text
  const isMentionedInStory = (elem) => {
    if (!activeNode?.content || !elem?.title) return false;
    const cleanContent = activeNode.content.toLowerCase();
    const cleanTitle = elem.title.toLowerCase();
    return cleanContent.includes(cleanTitle) || cleanContent.includes(`[[${cleanTitle}]]`);
  };

  const filteredElements = useMemo(() => {
    return (unifiedCatalog || []).filter((elem) => {
      const matchesSearch = !search ||
        (elem.title || '').toLowerCase().includes(search.toLowerCase()) ||
        (elem.fields?.description || elem.fields?.summary || '').toLowerCase().includes(search.toLowerCase()) ||
        (elem.type || '').toLowerCase().includes(search.toLowerCase());
      
      const matchesType = selectedType === 'All' || normalizeElementType(elem.type) === selectedType;
      return matchesSearch && matchesType;
    });
  }, [unifiedCatalog, search, selectedType]);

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
              Drag elements or click Insert Mention to link directly into the active story canvas
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search box */}
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search elements..."
              className="bg-slate-950 border border-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-44 sm:w-56"
            />
          </div>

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
          <div className="p-8 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-900/20 space-y-2">
            <Layers size={28} className="mx-auto text-slate-700" />
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wide">
              No matching elements found.
            </p>
            <p className="text-[11px] text-slate-600 max-w-sm mx-auto">
              Change the search query or category filter, or forge a new element above.
            </p>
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
                    const mentioned = isMentionedInStory(elem);

                    return (
                      <tr
                        key={elem.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, elem)}
                        className={`transition-colors cursor-grab active:cursor-grabbing ${
                          mentioned ? 'bg-cyan-950/20 hover:bg-cyan-950/35' : 'hover:bg-slate-800/40'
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
                            {mentioned && (
                              <span className="text-[9px] text-cyan-400 font-bold inline-flex items-center gap-0.5" title="Mentioned in current story">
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
                            {typeof onInsertElementMention === 'function' && (
                              <button
                                type="button"
                                disabled={isStoryReadOnly || !activeNode}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isStoryReadOnly || !activeNode) return;
                                  AudioService.playTerminalBeep(1080, 0.03);
                                  onInsertElementMention(elem);
                                }}
                                className="px-2 py-0.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 disabled:opacity-40 disabled:cursor-not-allowed border border-cyan-500/40 text-cyan-300 font-bold text-[9.5px] uppercase tracking-wide inline-flex items-center gap-1 cursor-pointer transition-colors"
                              >
                                <Plus size={10} />
                                <span>Insert Mention</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                useAdeStore.getState().setEditingElement(elem);
                              }}
                              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                              title="Edit in Element Forge"
                            >
                              <Edit3 size={12} />
                            </button>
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
                            ) : !elem.isCortexAsset && !elem.isFolioPersona && !elem.fields?.dbmRef ? (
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
              const mentioned = isMentionedInStory(elem);

              return (
                <div
                  key={elem.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, elem)}
                  className={`p-3 rounded-2xl border transition-all flex flex-col justify-between space-y-2.5 group cursor-grab active:cursor-grabbing select-none shadow-md ${
                    mentioned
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
                      </div>
                      <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity shrink-0">
                        {mentioned && (
                          <span className="text-[9px] text-cyan-400 font-bold flex items-center gap-0.5" title="Mentioned in current story">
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
                    {typeof onInsertElementMention === 'function' ? (
                      <button
                        type="button"
                        disabled={isStoryReadOnly || !activeNode}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isStoryReadOnly || !activeNode) return;
                          AudioService.playTerminalBeep(1080, 0.03);
                          onInsertElementMention(elem);
                        }}
                        className="px-2 py-0.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 disabled:opacity-40 disabled:cursor-not-allowed border border-cyan-500/40 text-cyan-300 font-bold text-[9.5px] uppercase tracking-wide flex items-center gap-1 cursor-pointer transition-colors"
                        title={isStoryReadOnly ? 'Read-only story' : activeNode ? `Insert [[${elem.title}]] into active scenario` : 'Select a scenario first'}
                      >
                        <Plus size={10} />
                        <span>Insert Mention</span>
                      </button>
                    ) : (
                      <span className="text-slate-500 font-mono text-[9px]">
                        DRAG TO WRITE
                      </span>
                    )}

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          useAdeStore.getState().setEditingElement(elem);
                        }}
                        className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        title="Edit in Element Forge"
                      >
                        <Edit3 size={12} />
                      </button>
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
                      ) : !elem.isCortexAsset && !elem.isFolioPersona && !elem.fields?.dbmRef ? (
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
