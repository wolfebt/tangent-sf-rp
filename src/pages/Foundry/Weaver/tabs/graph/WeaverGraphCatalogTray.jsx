import React from 'react';
import { Layers, X, Search } from 'lucide-react';
import { getTypePillStyle } from '../../../ElementForge/elementSchemas';

export function WeaverGraphCatalogTray({
  isPickerOpen,
  activeSelectedIds,
  clearGraphSelection,
  setIsPickerOpen,
  pickerSearch,
  setPickerSearch,
  categories,
  setPickerCategory,
  pickerCategory,
  onlyLinkedInPicker,
  setOnlyLinkedInPicker,
  activeNode,
  catalogById,
  activeSelectedSet,
  addGraphElements,
  toggleGraphElement,
  filteredPickerItems,
  totalDegreeMap,
  graphScopeMode,
  visibleNodeIdSet
}) {
  return (
    <>
            {isPickerOpen && (
              <aside
                aria-label="Asset Graph Element Selector"
                className="absolute inset-y-0 left-0 w-72 sm:w-80 bg-[#090e1a]/98 border-r border-slate-800 flex flex-col z-30 shadow-2xl backdrop-blur-md"
              >
                <div className="p-3 border-b border-slate-800 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Layers size={13} />
                      <span>Select Elements</span>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[9px]">
                        {activeSelectedIds.length} selected
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-sans mt-0.5">
                      Check elements below to display them on the graph
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {activeSelectedIds.length > 0 && (
                      <button
                        type="button"
                        onClick={clearGraphSelection}
                        className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-500/40 text-[10px] font-bold text-slate-300 hover:text-rose-200 cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsPickerOpen(false)}
                      aria-label="Close element selector"
                      className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {/* Search & Category Filters */}
                <div className="p-2.5 border-b border-slate-800/80 space-y-2">
                  <div className="relative">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    <input
                      type="text"
                      value={pickerSearch}
                      onChange={(e) => setPickerSearch(e.target.value)}
                      placeholder="Search elements to show..."
                      aria-label="Search elements to show"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-400 rounded-lg pl-7 pr-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none"
                    />
                  </div>

                  {/* Category Filter Chips */}
                  <div className="flex flex-wrap gap-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPickerCategory(cat)}
                        className={`px-2 py-0.5 rounded-md text-[9.5px] font-bold border cursor-pointer transition-colors ${
                          pickerCategory === cat
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                            : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Linked Only Toggle + Active Scene Quick Add */}
                  <div className="flex items-center justify-between gap-2 pt-0.5 text-[10px]">
                    <label className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlyLinkedInPicker}
                        onChange={(e) => setOnlyLinkedInPicker(e.target.checked)}
                        className="accent-emerald-500 rounded cursor-pointer"
                      />
                      <span>Linked only</span>
                    </label>
                    {activeNode?.id && catalogById.has(activeNode.id) && !activeSelectedSet.has(activeNode.id) && (
                      <button
                        type="button"
                        onClick={() => addGraphElements([activeNode.id])}
                        className="px-2 py-0.5 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 font-bold cursor-pointer"
                      >
                        + Active Scene
                      </button>
                    )}
                  </div>
                </div>

                {/* Selected Chips Summary */}
                {activeSelectedIds.length > 0 && (
                  <div className="p-2 border-b border-slate-800/80 bg-slate-950/60 flex flex-wrap gap-1 max-h-24 overflow-y-auto">
                    {activeSelectedIds.map((id) => {
                      const asset = catalogById.get(id);
                      if (!asset) return null;
                      return (
                        <span
                          key={id}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 text-[10px] font-bold max-w-full"
                        >
                          <span className="break-words whitespace-normal leading-snug">{asset.title}</span>
                          <button
                            type="button"
                            onClick={() => toggleGraphElement(id)}
                            aria-label={`Remove ${asset.title}`}
                            className="text-emerald-300/80 hover:text-white cursor-pointer shrink-0"
                          >
                            ×
                          </button>
                        </span>
                      );
                    })}
                  </div>
                )}

                {/* Scrollable Multiselect Checkbox List */}
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {filteredPickerItems.length === 0 ? (
                    <div className="p-4 text-center text-[11px] text-slate-500">
                      No elements match your search or category filter.
                    </div>
                  ) : (
                    filteredPickerItems.map((asset) => {
                      const deg = totalDegreeMap.get(asset.id) || 0;
                      const isChecked =
                        graphScopeMode === 'selected'
                          ? activeSelectedSet.has(asset.id)
                          : visibleNodeIdSet.has(asset.id);
                      return (
                        <label
                          key={asset.id}
                          className={`p-2 rounded-xl border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isChecked
                              ? 'bg-emerald-950/40 border-emerald-500/40'
                              : 'bg-slate-900/60 hover:bg-slate-900 border-slate-800/90 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleGraphElement(asset.id)}
                              className="accent-emerald-500 rounded shrink-0 cursor-pointer"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-slate-200 break-words whitespace-normal leading-snug" title={asset.title}>
                                {asset.title}
                              </div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span
                                  className={`text-[8px] px-1.5 py-0.2 rounded border font-bold uppercase shrink-0 ${getTypePillStyle(
                                    asset.type
                                  )}`}
                                >
                                  {asset.isScenario ? 'Scenario' : asset.type}
                                </span>
                                {deg > 0 && (
                                  <span className="text-[9px] text-emerald-400 font-bold">
                                    {deg}🔗
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </label>
                      );
                    })
                  )}
                </div>
              </aside>
            )}
    </>
  );
}

export default WeaverGraphCatalogTray;
