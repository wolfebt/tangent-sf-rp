import React from 'react';
import { Plus, Play, Trash2 } from 'lucide-react';

export function CatalogMapsTab({
  activeTab,
  processedMaps,
  navigate,
  viewMode,
  handleOpenMap,
  handleLaunchVtt,
  handleDeleteMap
}) {
  return (
    <>
        {activeTab === 'maps' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>{processedMaps.length} Tactical Maps</span>
              <button
                onClick={() => navigate('/foundry/map-maker')}
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-bold cursor-pointer"
              >
                <Plus size={12} /> + Create Map
              </button>
            </div>

            {processedMaps.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No maps found.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedMaps.map((map) => (
                  <div
                    key={map.id}
                    onClick={() => handleOpenMap(map.id)}
                    className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-900/80 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                        {map.name || map.title || 'Untitled Map'}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-slate-400 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                        <span>Grid: {map.gridSize || 40}px • {map.width || 2000}x{map.height || 1500}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleOpenMap(map.id)}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                        title="Open in 2D Map Maker"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleLaunchVtt(map.id)}
                        className="px-2 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
                        title="Launch in WebGPU Stage VTT"
                      >
                        <Play size={10} fill="currentColor" /> VTT
                      </button>
                      <button
                        onClick={(e) => handleDeleteMap(e, map)}
                        className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                        title="Delete Tactical Map"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              processedMaps.map((map) => (
                <div
                  key={map.id}
                  className="group bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/50 rounded-xl p-3 transition-all relative space-y-2"
                >
                  <div 
                    onClick={() => handleOpenMap(map.id)}
                    className="cursor-pointer space-y-1.5"
                  >
                    <h4 className="text-xs font-bold text-slate-200 group-hover:text-sky-300 transition-colors break-words leading-snug">
                      {map.name || map.title || 'Untitled Map'}
                    </h4>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                      <span>Grid: {map.gridSize || 40}px • {map.width || 2000}x{map.height || 1500}</span>
                      <span>•</span>
                      <span className="text-slate-500">{map.updatedAt ? new Date(map.updatedAt).toLocaleDateString() : 'Ready'}</span>
                    </div>
                  </div>

                  {/* Actions Footer */}
                  <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-800/70">
                    <button
                      onClick={() => handleOpenMap(map.id)}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                      title="Open in 2D Map Maker"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleLaunchVtt(map.id)}
                      className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-[0_0_10px_rgba(34,211,238,0.3)] cursor-pointer"
                      title="Launch in WebGPU Stage VTT"
                    >
                      <Play size={10} fill="currentColor" /> VTT
                    </button>
                    <button
                      onClick={(e) => handleDeleteMap(e, map)}
                      className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                      title="Delete Tactical Map"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
    </>
  );
}

export default CatalogMapsTab;
