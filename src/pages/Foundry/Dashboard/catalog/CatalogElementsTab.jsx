import React from 'react';
import { AdeGroupBySourceToggleButton, AdeSourceGroupSection } from '../../components/AdeSourceGroupSection';
import { Plus, ExternalLink } from 'lucide-react';
import { getElementSourceCollection } from '../../Weaver/tabs/elementsCatalogFilters';
import { getTypePillStyle } from '../../ElementForge/elementSchemas';

export function CatalogElementsTab({
  activeTab,
  processedElements,
  elementsGroupBySource,
  handleToggleElementsGroupBySource,
  navigate,
  groupedElements,
  collapsedElementGroups,
  elementGroupLimits,
  toggleElementGroupCollapse,
  viewMode,
  setElementGroupLimits,
  elementsLimit,
  setElementsLimit
}) {
  return (
    <>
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
    </>
  );
}

export default CatalogElementsTab;
