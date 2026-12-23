import React from 'react';
import { ArrowRight, ArrowUpDown, Trash2, X } from 'lucide-react';
import { MANUAL_RELATIONSHIP_OPTIONS } from '../assetGraphUtils';

export function WeaverGraphEdgeQuickBar({
  selectedEdge,
  inlineEdgeEditorId,
  catalogById,
  editingEdgeType,
  isStoryReadOnly,
  setEditingEdgeType,
  editingEdgeNote,
  setEditingEdgeNote,
  handleSaveEdgeDetails,
  handleReverseEdgeDirection,
  handleDeleteLink,
  setIsInspectorOpen,
  setInlineEdgeEditorId
}) {
  return (
    <>
              {selectedEdge && inlineEdgeEditorId === selectedEdge.id && (
                <div
                  role="region"
                  aria-label="Edge Quick-Bar"
                  onMouseDown={(e) => e.stopPropagation()}
                  className="asset-edge-pill absolute bottom-14 left-1/2 -translate-x-1/2 z-30 max-w-[94%] bg-[#090e1a]/98 border border-amber-500/50 rounded-2xl px-3 py-2 shadow-2xl flex flex-wrap items-center gap-2 backdrop-blur-md"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-200 shrink-0">
                    <span className="truncate max-w-[110px] text-cyan-300">
                      {catalogById.get(selectedEdge.source)?.title || selectedEdge.source}
                    </span>
                    <ArrowRight size={11} className="text-amber-400 shrink-0" />
                    <span className="truncate max-w-[110px] text-emerald-300">
                      {catalogById.get(selectedEdge.target)?.title || selectedEdge.target}
                    </span>
                  </div>

                  <select
                    aria-label="Quick Relationship Type"
                    value={editingEdgeType}
                    disabled={isStoryReadOnly}
                    onChange={(e) => setEditingEdgeType(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-[10px] text-slate-100 outline-none cursor-pointer"
                  >
                    {MANUAL_RELATIONSHIP_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    aria-label="Quick Edge Note"
                    value={editingEdgeNote}
                    readOnly={isStoryReadOnly}
                    onChange={(e) => setEditingEdgeNote(e.target.value)}
                    placeholder="Add quick context note..."
                    className="w-40 sm:w-48 bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-lg px-2 py-1 text-[10px] text-slate-100 placeholder-slate-500 font-sans outline-none"
                  />

                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={handleSaveEdgeDetails}
                    className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 text-[10px] font-bold uppercase cursor-pointer"
                  >
                    Save
                  </button>

                  {selectedEdge.isManual && (
                    <>
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={handleReverseEdgeDirection}
                        className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 cursor-pointer"
                        title="Reverse Direction"
                        aria-label="Reverse Edge Direction"
                      >
                        <ArrowUpDown size={11} />
                      </button>
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={() => handleDeleteLink(selectedEdge.id)}
                        className="p-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-500/40 text-red-300 cursor-pointer"
                        title="Sever Link (Delete)"
                        aria-label="Sever Quick Edge"
                      >
                        <Trash2 size={11} />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsInspectorOpen(true)}
                    className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[10px] font-bold uppercase cursor-pointer"
                    title="Open Full Connection Inspector"
                  >
                    Inspect
                  </button>

                  <button
                    type="button"
                    onClick={() => setInlineEdgeEditorId(null)}
                    aria-label="Close Edge Quick-Bar"
                    className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
    </>
  );
}

export default WeaverGraphEdgeQuickBar;
