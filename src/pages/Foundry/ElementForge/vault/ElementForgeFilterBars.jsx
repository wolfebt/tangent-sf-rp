import React from 'react';
import { CORTEX_BACKED_ADE_TYPES } from '../../../../utils/cortexAdeAssetBridge.js';
import { PROPERTY_SUBCATEGORIES, PERSONA_SUBCATEGORIES, METAPHYSICS_SUBCATEGORIES } from '../elementSchemas';
import { ChevronDown, FolderOpen } from 'lucide-react';
import { AudioService } from '../../../../services/audioService';

export function ElementForgeFilterBars({
  activeType,
  typeElements,
  filterCounts,
  sourceFilter,
  activePropertySubcategory,
  activePersonaSource,
  activeMetaphysicsSubcategory,
  toggleSourceFilterOpen,
  isSourceFilterOpen,
  filteredElements,
  loadPublicElements,
  setSourceFilter,
  isStoryReadOnly,
  setIsSourceAssignOpen,
  catalogFacets,
  filterSourceCollections,
  toggleFacetValue,
  setFilterSourceCollections,
  toggleSubcategoryFilterOpen,
  isSubcategoryFilterOpen,
  setActivePropertySubcategory,
  setActivePersonaSource,
  setActiveMetaphysicsSubcategory
}) {
  return (
    <>
          {(() => {
            const sourceOptions = [
              { id: 'all', label: `All ${activeType}`, count: typeElements.length },
              ...(CORTEX_BACKED_ADE_TYPES.has(activeType)
                ? [
                    { id: 'cortex', label: activeType === 'Persona' ? 'OmniCortex & Folio' : 'OmniCortex / Codex', count: filterCounts.cortex },
                    { id: 'module', label: 'Pinned in Story Module', count: filterCounts.modulePinned }
                  ]
                : [
                    { id: 'module', label: 'Story Module', count: filterCounts.moduleLocal }
                  ]),
              { id: 'public', label: 'Public / Shared', count: filterCounts.publicShared || 0 }
            ];
            const activeSourceOption = sourceOptions.find((opt) => opt.id === sourceFilter) || sourceOptions[0];

            const activePropertySub = PROPERTY_SUBCATEGORIES.find((s) => s.id === activePropertySubcategory);
            const activePersonaSub = PERSONA_SUBCATEGORIES.find((s) => s.id === activePersonaSource);
            const activeMetaphysicsSub = METAPHYSICS_SUBCATEGORIES.find((s) => s.id === activeMetaphysicsSubcategory);

            return (
              <search aria-label="Catalog source and subcategory filters" className="mb-4 flex flex-col gap-2">
                {/* Row 1: Collapsible Source Scope Filter */}
                <div className="rounded-xl bg-slate-900/60 border border-slate-800/80 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={toggleSourceFilterOpen}
                    aria-expanded={isSourceFilterOpen}
                    aria-controls="forge-source-filter-panel"
                    className="w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-left cursor-pointer hover:bg-slate-800/30 rounded-xl transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <ChevronDown
                        size={13}
                        aria-hidden="true"
                        className={`text-slate-400 transition-transform duration-150 shrink-0 ${isSourceFilterOpen ? '' : '-rotate-90'}`}
                      />
                      <span className="text-slate-400 uppercase font-bold text-[10px]">Source:</span>
                      {!isSourceFilterOpen && (
                        <span className="px-2 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-500/50 text-cyan-200 uppercase font-bold text-[10px]">
                          {activeSourceOption.label} ({activeSourceOption.count})
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      Showing <strong className="text-amber-300">{filteredElements.length}</strong> unified asset{filteredElements.length === 1 ? '' : 's'}
                    </span>
                  </button>

                  {isSourceFilterOpen && (
                    <div id="forge-source-filter-panel" className="px-3.5 pb-2.5 pt-0.5 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {sourceOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              AudioService.playTerminalBeep(1080, 0.02);
                              if (opt.id === 'public' && typeof loadPublicElements === 'function') {
                                loadPublicElements();
                              }
                              setSourceFilter(opt.id);
                            }}
                            className={`px-2.5 py-1 rounded-lg uppercase tracking-wider font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                              sourceFilter === opt.id
                                ? 'bg-cyan-950/80 border-cyan-500/60 text-cyan-200 shadow-sm'
                                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <span>{opt.label}</span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-black/40 text-slate-300">{opt.count}</span>
                          </button>
                        ))}
                        <button
                          type="button"
                          disabled={isStoryReadOnly}
                          onClick={() => setIsSourceAssignOpen(true)}
                          className="ml-auto px-2.5 py-1 rounded-lg uppercase tracking-wider font-bold border border-amber-500/40 bg-amber-950/40 hover:bg-amber-950/80 text-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1"
                          title="Assign or group Story Module elements into a Source Collection"
                        >
                          <FolderOpen size={11} aria-hidden="true" />
                          <span>Assign Source</span>
                        </button>
                      </div>

                      {catalogFacets.sourceCollections?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-slate-800/70">
                          <span className="text-[10px] uppercase font-bold text-amber-300/90 mr-1">
                            Collections:
                          </span>
                          {catalogFacets.sourceCollections.map((col) => {
                            const active = filterSourceCollections.includes(col.id);
                            return (
                              <button
                                key={col.id}
                                type="button"
                                onClick={() => toggleFacetValue(setFilterSourceCollections, col.id)}
                                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                                  active
                                    ? 'bg-amber-950/90 border-amber-400 text-amber-200 shadow-sm'
                                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-amber-500/40'
                                }`}
                              >
                                <span>{col.label}</span>
                                <span className="text-[9px] text-slate-400">({col.count})</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Row 2A: Collapsible Property Subcategory Filter Pills */}
                {activeType === 'Property' && (
                  <div className="rounded-xl bg-amber-950/20 border border-amber-500/25 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={toggleSubcategoryFilterOpen}
                      aria-expanded={isSubcategoryFilterOpen}
                      aria-controls="forge-subcategory-filter-panel"
                      className="w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-left cursor-pointer hover:bg-amber-950/30 rounded-xl transition-colors"
                    >
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <ChevronDown
                          size={13}
                          aria-hidden="true"
                          className={`text-amber-400/90 transition-transform duration-150 shrink-0 ${isSubcategoryFilterOpen ? '' : '-rotate-90'}`}
                        />
                        <span className="text-amber-400/90 uppercase font-bold text-[10px]">Property Subcategory:</span>
                        {!isSubcategoryFilterOpen && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-950/90 border border-amber-400/60 text-amber-200 uppercase font-bold text-[10px]">
                            {activePropertySub
                              ? `${activePropertySub.icon} ${activePropertySub.shortLabel} (${filterCounts.propertySub[activePropertySub.id] || 0})`
                              : `All (${typeElements.length})`}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-amber-300/70">
                        {isSubcategoryFilterOpen ? 'Hide' : 'Show'} ({PROPERTY_SUBCATEGORIES.length + 1})
                      </span>
                    </button>

                    {isSubcategoryFilterOpen && (
                      <div id="forge-subcategory-filter-panel" className="flex flex-wrap items-center gap-1.5 px-3.5 pb-2.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            AudioService.playTerminalBeep(1100, 0.02);
                            if (setActivePropertySubcategory) setActivePropertySubcategory('all');
                          }}
                          className={`px-2.5 py-1 rounded-lg uppercase font-bold border transition-all cursor-pointer ${
                            activePropertySubcategory === 'all'
                              ? 'bg-amber-950/90 border-amber-400 text-amber-200 shadow-sm'
                              : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          All ({typeElements.length})
                        </button>
                        {PROPERTY_SUBCATEGORIES.map((sub) => {
                          const count = filterCounts.propertySub[sub.id] || 0;
                          const active = activePropertySubcategory === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => {
                                AudioService.playTerminalBeep(1100, 0.02);
                                if (setActivePropertySubcategory) setActivePropertySubcategory(sub.id);
                              }}
                              className={`px-2.5 py-1 rounded-lg uppercase font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                                active
                                  ? 'bg-amber-950/90 border-amber-400 text-amber-200 shadow-sm'
                                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              <span>{sub.icon}</span>
                              <span>{sub.shortLabel}</span>
                              <span className="text-[9px] text-slate-400">({count})</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Row 2B: Collapsible Persona Source Track Filter Pills */}
                {activeType === 'Persona' && (
                  <div className="rounded-xl bg-purple-950/20 border border-purple-500/25 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={toggleSubcategoryFilterOpen}
                      aria-expanded={isSubcategoryFilterOpen}
                      aria-controls="forge-subcategory-filter-panel"
                      className="w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-left cursor-pointer hover:bg-purple-950/30 rounded-xl transition-colors"
                    >
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <ChevronDown
                          size={13}
                          aria-hidden="true"
                          className={`text-purple-300 transition-transform duration-150 shrink-0 ${isSubcategoryFilterOpen ? '' : '-rotate-90'}`}
                        />
                        <span className="text-purple-300 uppercase font-bold text-[10px]">Persona Track:</span>
                        {!isSubcategoryFilterOpen && (
                          <span className="px-2 py-0.5 rounded-md bg-purple-950/90 border border-purple-400/60 text-purple-200 uppercase font-bold text-[10px]">
                            {activePersonaSub
                              ? `${activePersonaSub.icon} ${activePersonaSub.label} (${filterCounts.personaSub[activePersonaSub.id] || 0})`
                              : `All (${typeElements.length})`}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-purple-300/70">
                        {isSubcategoryFilterOpen ? 'Hide' : 'Show'} ({PERSONA_SUBCATEGORIES.length + 1})
                      </span>
                    </button>

                    {isSubcategoryFilterOpen && (
                      <div id="forge-subcategory-filter-panel" className="flex flex-wrap items-center gap-1.5 px-3.5 pb-2.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            AudioService.playTerminalBeep(1100, 0.02);
                            if (setActivePersonaSource) setActivePersonaSource('all');
                          }}
                          className={`px-2.5 py-1 rounded-lg uppercase font-bold border transition-all cursor-pointer ${
                            activePersonaSource === 'all'
                              ? 'bg-purple-950/90 border-purple-400 text-purple-200 shadow-sm'
                              : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          All ({typeElements.length})
                        </button>
                        {PERSONA_SUBCATEGORIES.map((sub) => {
                          const count = filterCounts.personaSub[sub.id] || 0;
                          const active = activePersonaSource === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => {
                                AudioService.playTerminalBeep(1100, 0.02);
                                if (setActivePersonaSource) setActivePersonaSource(sub.id);
                              }}
                              className={`px-2.5 py-1 rounded-lg uppercase font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                                active
                                  ? 'bg-purple-950/90 border-purple-400 text-purple-200 shadow-sm'
                                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              <span>{sub.icon}</span>
                              <span>{sub.label}</span>
                              <span className="text-[9px] text-slate-400">({count})</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Row 2C: Collapsible Metaphysics Subcategory Filter Pills */}
                {activeType === 'Metaphysics' && (
                  <div className="rounded-xl bg-violet-950/20 border border-violet-500/25 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={toggleSubcategoryFilterOpen}
                      aria-expanded={isSubcategoryFilterOpen}
                      aria-controls="forge-subcategory-filter-panel"
                      className="w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-left cursor-pointer hover:bg-violet-950/30 rounded-xl transition-colors"
                    >
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <ChevronDown
                          size={13}
                          aria-hidden="true"
                          className={`text-violet-300 transition-transform duration-150 shrink-0 ${isSubcategoryFilterOpen ? '' : '-rotate-90'}`}
                        />
                        <span className="text-violet-300 uppercase font-bold text-[10px]">Metaphysics Subcategory:</span>
                        {!isSubcategoryFilterOpen && (
                          <span className="px-2 py-0.5 rounded-md bg-violet-950/90 border border-violet-400/60 text-violet-200 uppercase font-bold text-[10px]">
                            {activeMetaphysicsSub
                              ? `${activeMetaphysicsSub.icon} ${activeMetaphysicsSub.label} (${filterCounts.metaphysicsSub[activeMetaphysicsSub.id] || 0})`
                              : `All (${typeElements.length})`}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-violet-300/70">
                        {isSubcategoryFilterOpen ? 'Hide' : 'Show'} ({METAPHYSICS_SUBCATEGORIES.length + 1})
                      </span>
                    </button>

                    {isSubcategoryFilterOpen && (
                      <div id="forge-subcategory-filter-panel" className="flex flex-wrap items-center gap-1.5 px-3.5 pb-2.5 pt-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            AudioService.playTerminalBeep(1100, 0.02);
                            if (setActiveMetaphysicsSubcategory) setActiveMetaphysicsSubcategory('all');
                          }}
                          className={`px-2.5 py-1 rounded-lg uppercase font-bold border transition-all cursor-pointer ${
                            activeMetaphysicsSubcategory === 'all'
                              ? 'bg-violet-950/90 border-violet-400 text-violet-200 shadow-sm'
                              : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          All ({typeElements.length})
                        </button>
                        {METAPHYSICS_SUBCATEGORIES.map((sub) => {
                          const count = filterCounts.metaphysicsSub[sub.id] || 0;
                          const active = activeMetaphysicsSubcategory === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => {
                                AudioService.playTerminalBeep(1100, 0.02);
                                if (setActiveMetaphysicsSubcategory) setActiveMetaphysicsSubcategory(sub.id);
                              }}
                              className={`px-2.5 py-1 rounded-lg uppercase font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                                active
                                  ? 'bg-violet-950/90 border-violet-400 text-violet-200 shadow-sm'
                                  : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              <span>{sub.icon}</span>
                              <span>{sub.label}</span>
                              <span className="text-[9px] text-slate-400">({count})</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </search>
            );
          })()}
    </>
  );
}

export default ElementForgeFilterBars;
