import React from 'react';
import { Network, GitBranch, Layers, X, Plus, Sparkles, LayoutGrid, SlidersHorizontal } from 'lucide-react';

export function WeaverGraphToolbar({
  graphMode,
  setGraphMode,
  setGraphScopeMode,
  graphScopeMode,
  activeSelectedIds,
  visibleNodes,
  setSelectedGraphIds,
  setIsPickerOpen,
  isPickerOpen,
  catalogAssets,
  clearGraphSelection,
  isStoryReadOnly,
  openConnectModal,
  setIsSuggestionsOpen,
  isSuggestionsOpen,
  handleAutoOrganize,
  setIsInspectorOpen,
  selectedEdge,
  selectedNode,
  isInspectorOpen,
  scenariosFlat
}) {
  return (
    <>
      {/* ── SINGLE-ROW UNIFIED GRAPH STUDIO TOOLBAR ── */}
      <div className="h-11 px-3 bg-[#0a0f1d] border-b border-slate-800 flex items-center justify-between gap-2 shrink-0 z-20 text-xs overflow-x-auto no-scrollbar">
        {/* Left: Compact Studio Title + Mode Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`p-1 rounded-lg border shrink-0 ${
              graphMode === 'assets'
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-400'
                : 'bg-cyan-950/80 border-cyan-500/40 text-cyan-400'
            }`}
          >
            {graphMode === 'assets' ? <Network size={14} /> : <GitBranch size={14} />}
          </div>

          <h2
            className={`text-[11px] font-bold uppercase tracking-wider whitespace-nowrap ${
              graphMode === 'assets' ? 'text-emerald-300' : 'text-cyan-300'
            }`}
          >
            {graphMode === 'assets' ? 'Asset Interconnection Graph' : 'Scenario Branching Flowchart'}
          </h2>

          <div className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[10px] font-bold shrink-0">
            <button
              type="button"
              onClick={() => setGraphMode('assets')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                graphMode === 'assets'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
              title="Asset Interconnection Network (Personas, Factions, Locations, Lore)"
            >
              <Network size={11} />
              <span>Asset Network</span>
            </button>
            <button
              type="button"
              onClick={() => setGraphMode('flowchart')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                graphMode === 'flowchart'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
              title="Scenario Branching Flowchart, Play Simulator & AIME Continuity Audit"
            >
              <GitBranch size={11} />
              <span>Scenario Flowchart</span>
            </button>
          </div>
        </div>

        {/* Center & Right Controls (Asset Network mode) */}
        {graphMode === 'assets' ? (
          <>
            {/* Scope Filter Pills & Slide-Over Element Picker Toggle */}
            <div className="flex items-center gap-1.5 shrink-0">
              <div
                role="group"
                aria-label="Graph Scope"
                className="flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[10px] font-bold"
              >
                <button
                  type="button"
                  onClick={() => setGraphScopeMode('active_scene')}
                  className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    graphScopeMode === 'active_scene'
                      ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                  title="Auto-focus around Active Scenario + 1-hop neighbors"
                >
                  Active Scene
                </button>
                <button
                  type="button"
                  onClick={() => setGraphScopeMode('connected')}
                  className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    graphScopeMode === 'connected'
                      ? 'bg-emerald-950 text-emerald-200 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                  title="Show all interconnected assets across the story"
                >
                  All Connected
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (graphScopeMode !== 'selected' && activeSelectedIds.length === 0) {
                      if (visibleNodes.length > 0) {
                        setSelectedGraphIds(visibleNodes.map((n) => n.id));
                      } else {
                        setIsPickerOpen(true);
                      }
                    }
                    setGraphScopeMode('selected');
                  }}
                  className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    graphScopeMode === 'selected'
                      ? 'bg-purple-950 text-purple-200 border border-purple-500/40'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                  title="Hand-pick exact elements to display"
                >
                  Custom ({activeSelectedIds.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsPickerOpen((prev) => !prev)}
                className={`h-7 px-2 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
                  isPickerOpen
                    ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-200'
                    : 'bg-slate-950/90 hover:bg-slate-900 border-slate-700/80 text-slate-300'
                }`}
                title="Toggle slide-over Element Picker"
              >
                <Layers size={12} className="text-emerald-400" />
                <span>Elements ({visibleNodes.length}/{catalogAssets.length})</span>
              </button>

              {graphScopeMode === 'selected' && activeSelectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={clearGraphSelection}
                  className="h-7 px-2 rounded-lg bg-slate-950/90 hover:bg-rose-950/50 border border-slate-700/80 hover:border-rose-500/40 text-slate-300 hover:text-rose-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap"
                  title="Clear all selected elements from the graph"
                >
                  <X size={11} />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {/* Right Actions: Connect, Lazy Suggestions, Organize, Inspector */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={isStoryReadOnly}
                onClick={() => openConnectModal()}
                className="h-7 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 cursor-pointer shadow-xs transition-colors shrink-0 whitespace-nowrap"
              >
                <Plus size={12} />
                <span>Connect Assets</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSuggestionsOpen((prev) => !prev)}
                className={`h-7 px-2 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
                  isSuggestionsOpen
                    ? 'bg-amber-950 border-amber-400 text-amber-200'
                    : 'bg-amber-950/40 hover:bg-amber-950/80 border-amber-500/40 text-amber-300'
                }`}
                title="Scan catalog for unlinked cross-asset lore references"
              >
                <Sparkles size={11} />
                <span>Suggest Links</span>
              </button>

              <button
                type="button"
                onClick={handleAutoOrganize}
                disabled={visibleNodes.length === 0 || isStoryReadOnly}
                className="h-7 px-2 rounded-lg bg-slate-950/90 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700/80 text-slate-300 hover:text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap"
                title="Auto-organize connected clusters into a non-overlapping layout"
              >
                <LayoutGrid size={11} className="text-emerald-400" />
                <span className="hidden xl:inline">Organize</span>
              </button>

              <button
                type="button"
                onClick={() => setIsInspectorOpen((prev) => !prev)}
                disabled={!selectedEdge && !selectedNode}
                className={`h-7 px-2 rounded-lg border text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed ${
                  isInspectorOpen && (selectedEdge || selectedNode)
                    ? 'bg-cyan-950/90 border-cyan-500/60 text-cyan-200'
                    : 'bg-slate-950/90 hover:bg-slate-900 border-slate-700/80 text-slate-300'
                }`}
                title="Toggle Asset / Connection Inspector Drawer"
              >
                <SlidersHorizontal size={11} />
                <span className="hidden xl:inline">Inspector</span>
              </button>
            </div>
          </>
        ) : (
          <span className="text-[10px] font-bold text-cyan-300/80 uppercase tracking-wider shrink-0 whitespace-nowrap">
            {scenariosFlat.length} {scenariosFlat.length === 1 ? 'Scene' : 'Scenes'}
          </span>
        )}
      </div>
    </>
  );
}

export default WeaverGraphToolbar;
