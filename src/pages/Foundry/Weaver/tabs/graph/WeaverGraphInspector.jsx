import React from 'react';
import { Link2, X, ArrowUpDown, Check, Trash2, Plus, BookOpen, Layers, Edit3 } from 'lucide-react';
import { getRelationshipMeta, MANUAL_RELATIONSHIP_OPTIONS } from '../assetGraphUtils';
import { getTypePillStyle } from '../../../ElementForge/elementSchemas';
import { useAdeStore } from '../../../store/adeStore';

export function WeaverGraphInspector({
  isInspectorOpen,
  selectedEdge,
  selectedNode,
  setIsInspectorOpen,
  setSelectedNodeId,
  setSelectedEdgeId,
  catalogById,
  isStoryReadOnly,
  handleReverseEdgeDirection,
  editingEdgeType,
  setEditingEdgeType,
  editingEdgeNote,
  setEditingEdgeNote,
  handleSaveEdgeDetails,
  handleDeleteLink,
  confirmedConnections,
  getDirectNeighborIds,
  visibleNodeIdSet,
  openConnectModal,
  addGraphElements,
  toggleGraphElement,
  setActiveScenarioId,
  onSelectTab,
  setActiveMapId,
  onSwitchView
}) {
  return (
    <>
            {isInspectorOpen && (selectedEdge || selectedNode) && (
              <aside className="w-80 sm:w-96 bg-[#0a0f1d]/98 border-l border-slate-800 p-4 flex flex-col justify-between shrink-0 shadow-2xl z-30 overflow-y-auto">
                {selectedEdge ? (
                  /* 1. CONNECTION INSPECTOR */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Link2 size={14} />
                        <span>Connection Inspector</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsInspectorOpen(false)}
                        aria-label="Close Connection Inspector"
                        className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      {/* Source Badge */}
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 font-bold text-[11px]">Link Source:</span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-bold uppercase text-slate-300">
                          {selectedEdge.origin === 'manual'
                            ? 'Authored Graph Link'
                            : selectedEdge.origin === 'asset_hub'
                            ? 'AIME Asset Hub'
                            : selectedEdge.origin === 'prose'
                            ? 'Story Prose [[Mention]]'
                            : 'Element Schema Field'}
                        </span>
                      </div>

                      {/* Endpoints Card */}
                      <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-[11px]">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedNodeId(selectedEdge.source);
                              setSelectedEdgeId(null);
                            }}
                            className="text-left truncate font-bold text-cyan-300 hover:underline cursor-pointer"
                          >
                            {catalogById.get(selectedEdge.source)?.title || selectedEdge.source}
                          </button>
                          {selectedEdge.isManual && (
                            <button
                              type="button"
                              disabled={isStoryReadOnly}
                              onClick={handleReverseEdgeDirection}
                              className="p-1 rounded bg-slate-950 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 text-slate-300 cursor-pointer shrink-0"
                              title="Reverse relationship direction"
                            >
                              <ArrowUpDown size={11} />
                            </button>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">
                          ↓ {getRelationshipMeta(selectedEdge.type).label}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedNodeId(selectedEdge.target);
                            setSelectedEdgeId(null);
                          }}
                          className="text-left truncate font-bold text-emerald-300 hover:underline cursor-pointer block w-full"
                        >
                          {catalogById.get(selectedEdge.target)?.title || selectedEdge.target}
                        </button>
                      </div>

                      {/* Editable Relationship Type */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                          Relationship Classification
                        </label>
                        <select
                          value={editingEdgeType}
                          disabled={isStoryReadOnly}
                          onChange={(e) => setEditingEdgeType(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700/80 focus:border-amber-400 rounded-xl p-2 text-xs text-slate-100 outline-none cursor-pointer disabled:opacity-50"
                        >
                          {MANUAL_RELATIONSHIP_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Explanatory / Secret Note */}
                      <div className="space-y-1.5 pt-1">
                        <label className="text-[10px] font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                          <span>Attached Note / Explanation</span>
                          <span className="text-[9px] text-amber-400">Optional</span>
                        </label>
                        <textarea
                          value={editingEdgeNote}
                          readOnly={isStoryReadOnly}
                          onChange={(e) => setEditingEdgeNote(e.target.value)}
                          placeholder="e.g., Owes a blood debt; secret informant inside Sector 7 command..."
                          className="w-full h-24 bg-slate-950 border border-slate-700/80 rounded-xl p-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-sans"
                        />
                        <button
                          type="button"
                          disabled={isStoryReadOnly}
                          onClick={handleSaveEdgeDetails}
                          className="w-full py-2 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-md"
                        >
                          <Check size={13} />
                          <span>
                            {selectedEdge.isManual ? 'Save Link & Note' : 'Pin & Save Custom Note'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {selectedEdge.isManual && (
                      <div className="pt-4 border-t border-slate-800">
                        <button
                          type="button"
                          disabled={isStoryReadOnly}
                          onClick={() => handleDeleteLink(selectedEdge.id)}
                          className="w-full py-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 disabled:opacity-40 disabled:cursor-not-allowed border border-red-500/40 text-red-400 font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Trash2 size={12} />
                          <span>Sever Connection</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  /* 2. SELECTED ASSET NODE INSPECTOR */
                  <div className="space-y-4">
                    {(() => {
                      const nodeLinks = confirmedConnections.filter(
                        (l) => l.source === selectedNode.id || l.target === selectedNode.id
                      );
                      const directNeighborIds = getDirectNeighborIds(selectedNode.id);
                      const unselectedNeighbors = directNeighborIds.filter((id) => !visibleNodeIdSet.has(id));

                      return (
                        <>
                          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                              {selectedNode.isScenario ? 'Scenario Hub' : 'Asset Dossier'}
                            </span>
                            <button
                              type="button"
                              onClick={() => setIsInspectorOpen(false)}
                              aria-label="Close Asset Dossier"
                              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`text-[9px] px-2 py-0.5 rounded border uppercase font-bold ${getTypePillStyle(
                                  selectedNode.type
                                )}`}
                              >
                                {selectedNode.isScenario ? 'Scenario' : selectedNode.type}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {nodeLinks.length}{' '}
                                {nodeLinks.length === 1 ? 'Connection' : 'Connections'}
                              </span>
                            </div>

                            <h3 className="text-sm font-bold text-slate-100 leading-snug">
                              {selectedNode.title}
                            </h3>

                            <p className="text-xs text-slate-400 font-sans leading-relaxed">
                              {selectedNode.description ||
                                'No summary description recorded for this asset yet.'}
                            </p>
                          </div>

                          {/* Quick Node Actions */}
                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <button
                              type="button"
                              disabled={isStoryReadOnly}
                              onClick={() => openConnectModal(selectedNode.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[11px] font-bold uppercase flex items-center justify-center gap-1 cursor-pointer transition-colors"
                            >
                              <Plus size={12} />
                              <span>Connect</span>
                            </button>

                            <button
                              type="button"
                              disabled={unselectedNeighbors.length === 0}
                              onClick={() => addGraphElements(unselectedNeighbors)}
                              className="px-2.5 py-1.5 rounded-xl border bg-slate-900 hover:bg-slate-800 border-cyan-500/40 text-cyan-200 disabled:opacity-40 disabled:cursor-not-allowed text-[11px] font-bold uppercase flex items-center justify-center gap-1 cursor-pointer transition-colors"
                              title="Add all directly connected neighbors of this asset into the graph"
                            >
                              <Link2 size={12} />
                              <span>Add Direct Links (+{unselectedNeighbors.length})</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleGraphElement(selectedNode.id)}
                              className="col-span-2 px-2.5 py-1.5 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/40 text-rose-300 text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <X size={12} />
                              <span>Remove from Graph</span>
                            </button>

                            {selectedNode.isScenario ? (
                              <button
                                type="button"
                                onClick={() => {
                                  if (typeof setActiveScenarioId === 'function') {
                                    setActiveScenarioId(selectedNode.id);
                                  }
                                  if (typeof onSelectTab === 'function') {
                                    onSelectTab('write');
                                  }
                                }}
                                className="col-span-2 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <BookOpen size={12} />
                                <span>Open Scenario in Write</span>
                              </button>
                            ) : selectedNode.isMap ? (
                              <button
                                type="button"
                                onClick={() => {
                                  if (typeof setActiveMapId === 'function') {
                                    setActiveMapId(selectedNode.id);
                                  }
                                  if (typeof onSwitchView === 'function') {
                                    onSwitchView('maps');
                                  }
                                }}
                                className="col-span-2 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <Layers size={12} />
                                <span>Open in Map Maker</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  useAdeStore.getState().setEditingElement(selectedNode.raw)
                                }
                                className="col-span-2 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-purple-300 text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <Edit3 size={12} />
                                <span>Edit in Element Forge</span>
                              </button>
                            )}
                          </div>

                          {/* Connected Neighbors List */}
                          <div className="space-y-2 pt-3 border-t border-slate-800">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                              Active Relationships ({nodeLinks.length})
                            </span>

                            {nodeLinks.length === 0 ? (
                              <p className="text-xs text-slate-500 font-sans italic">
                                Not connected yet. Click &ldquo;Connect&rdquo; above to link this asset.
                              </p>
                            ) : (
                              <div className="space-y-1.5 max-h-64 overflow-y-auto pr-0.5">
                                {nodeLinks.map((l) => {
                                  const otherId =
                                    l.source === selectedNode.id ? l.target : l.source;
                                  const otherNode = catalogById.get(otherId);
                                  const meta = getRelationshipMeta(l.type);
                                  const isOtherVisible = visibleNodeIdSet.has(otherId);

                                  return (
                                    <div
                                      key={l.id}
                                      onClick={() => {
                                        if (!isOtherVisible) {
                                          addGraphElements([otherId]);
                                        }
                                        setSelectedEdgeId(l.id);
                                        setSelectedNodeId(null);
                                      }}
                                      className="p-2.5 rounded-xl bg-slate-900/75 border border-slate-800 hover:border-emerald-500/50 cursor-pointer flex flex-col gap-1 text-[11px] transition-colors"
                                    >
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="font-bold text-slate-200 truncate">
                                          {otherNode?.title || otherId}
                                        </span>
                                        <div className="flex items-center gap-1 shrink-0">
                                          {!isOtherVisible && (
                                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 font-bold">
                                              + Show
                                            </span>
                                          )}
                                          <span
                                            className="text-[9px] px-1.5 py-0.5 rounded uppercase font-bold"
                                            style={{
                                              backgroundColor: `${meta.color}22`,
                                              color: meta.color
                                            }}
                                          >
                                            {meta.shortLabel}
                                          </span>
                                        </div>
                                      </div>
                                      {l.note && (
                                        <span className="text-[10px] text-amber-300/90 italic font-sans line-clamp-2">
                                          &ldquo;{l.note}&rdquo;
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}
              </aside>
            )}
    </>
  );
}

export default WeaverGraphInspector;
