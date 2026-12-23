import React from 'react';
import { Sparkles, X, ArrowRight, Plus } from 'lucide-react';
import { getRelationshipMeta } from '../assetGraphUtils';

export function WeaverGraphSuggestionsPopover({
  isSuggestionsOpen,
  suggestedLinks,
  isStoryReadOnly,
  handleConfirmAllSuggestions,
  setIsSuggestionsOpen,
  handleConfirmSuggestion
}) {
  return (
    <>
            {isSuggestionsOpen && (
              <div className="absolute top-3 right-4 z-30 w-96 max-w-[calc(100%-2rem)] bg-[#0a1020]/98 border border-amber-500/40 rounded-2xl shadow-2xl overflow-hidden">
                <div className="p-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles size={13} />
                      <span>Discovered Lore References ({suggestedLinks.length})</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-sans">
                      Pin detected worldbuilding links onto your connection graph
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {suggestedLinks.length > 0 && (
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={handleConfirmAllSuggestions}
                        className="px-2 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 text-[10px] font-bold uppercase cursor-pointer"
                      >
                        Pin All
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsSuggestionsOpen(false)}
                      aria-label="Close lore suggestions"
                      className="p-1 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                {suggestedLinks.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-400 font-sans">
                    All detected cross-asset lore references are already connected.
                  </div>
                ) : (
                  <div className="max-h-72 overflow-y-auto p-2.5 space-y-1.5">
                    {suggestedLinks.map((s) => {
                      const relMeta = getRelationshipMeta(s.type);
                      return (
                        <div
                          key={s.id}
                          className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-100">
                              <span className="break-words whitespace-normal leading-snug">{s.sourceAsset.title}</span>
                              <ArrowRight size={11} style={{ color: relMeta.color }} className="shrink-0" />
                              <span className="break-words whitespace-normal leading-snug">{s.targetAsset.title}</span>
                            </div>
                            <div className="text-[10px] text-slate-400 font-sans truncate">
                              <span
                                className="uppercase font-mono font-bold text-[9px] mr-1.5"
                                style={{ color: relMeta.color }}
                              >
                                [{relMeta.shortLabel}]
                              </span>
                              {s.reason}
                            </div>
                          </div>

                          <button
                            type="button"
                            disabled={isStoryReadOnly}
                            onClick={() => handleConfirmSuggestion(s)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-950 hover:bg-emerald-900 disabled:opacity-40 disabled:cursor-not-allowed border border-emerald-500/50 text-emerald-300 text-[10px] font-bold uppercase flex items-center gap-1 cursor-pointer shrink-0"
                          >
                            <Plus size={11} />
                            <span>Pin</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
    </>
  );
}

export default WeaverGraphSuggestionsPopover;
