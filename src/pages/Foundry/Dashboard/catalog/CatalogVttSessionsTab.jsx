import React from 'react';
import { Play } from 'lucide-react';

export function CatalogVttSessionsTab({
  activeTab,
  navigate,
  handleLaunchVtt,
  processedVttSessions,
  viewMode
}) {
  return (
    <>
        {activeTab === 'vtt' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>Tactical Encounter Sessions</span>
              <button
                onClick={() => navigate('/foundry/stage?options=true')}
                className="text-amber-400 hover:text-amber-300 text-[10px] font-bold uppercase cursor-pointer"
              >
                Control Console →
              </button>
            </div>

            {/* Quick Master Launch Button */}
            <div 
              onClick={() => handleLaunchVtt(processedVttSessions[0]?.id || '')}
              className="p-3 rounded-xl bg-gradient-to-r from-amber-950/60 via-slate-900 to-cyan-950/60 border border-amber-500/50 hover:border-amber-400 cursor-pointer transition-all shadow-md group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                    <Play size={14} fill="currentColor" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-300 group-hover:text-amber-200">
                      Launch THE STAGE VTT
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono">
                      Real-time WebGPU combat & tactical encounter
                    </p>
                  </div>
                </div>
                <span className="text-amber-400 font-mono font-bold text-xs">→</span>
              </div>
            </div>

            {/* List of tactical map encounter setups */}
            {processedVttSessions.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No tactical map sessions configured yet.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedVttSessions.map((session) => (
                  <div
                    key={session.id}
                    className="px-3 py-2 flex items-center justify-between gap-2 hover:bg-slate-900/80 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                        {session.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-slate-500 font-mono">
                        <span className={`w-1.5 h-1.5 rounded-full ${session.isStageManifest ? 'bg-purple-400' : 'bg-emerald-400'}`} />
                        <span>
                          {session.isStageManifest
                            ? `Stage Manifest • ${session.anchorCount} anchors • ${session.triggerCount} triggers`
                            : `Grid: ${session.gridType} (${session.gridSize}px) • ${session.dimensions}`}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() =>
                          session.isStageManifest
                            ? navigate(`/foundry?view=stage&tab=setup&stageId=${encodeURIComponent(session.stageId)}`)
                            : navigate(`/foundry/stage?mapId=${encodeURIComponent(session.mapId || session.id)}&options=true`)
                        }
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono uppercase rounded-lg transition-colors cursor-pointer"
                        title={session.isStageManifest ? 'Open Stage Manifest setup' : 'Setup tokens and tactical stage settings'}
                      >
                        Config
                      </button>
                      <button
                        onClick={() =>
                          session.isStageManifest
                            ? navigate(`/foundry?view=stage&tab=run&stageId=${encodeURIComponent(session.stageId)}`)
                            : handleLaunchVtt(session.mapId || session.id)
                        }
                        className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <Play size={10} fill="currentColor" /> Play
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              processedVttSessions.map((session) => (
                <div
                  key={session.id}
                  className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-3 space-y-2 transition-all"
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-200 break-words leading-snug">
                      {session.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                      <span className={`w-2 h-2 rounded-full ${session.isStageManifest ? 'bg-purple-400' : 'bg-emerald-400'}`} />
                      <span>
                        {session.isStageManifest
                          ? `Stage Manifest • ${session.anchorCount} anchors • ${session.triggerCount} triggers`
                          : `Grid: ${session.gridType} (${session.gridSize}px) • ${session.dimensions}`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-1.5 pt-1.5 border-t border-slate-800/70">
                    <button
                      onClick={() =>
                        session.isStageManifest
                          ? navigate(`/foundry?view=stage&tab=setup&stageId=${encodeURIComponent(session.stageId)}`)
                          : navigate(`/foundry/stage?mapId=${encodeURIComponent(session.mapId || session.id)}&options=true`)
                      }
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-mono uppercase rounded-lg transition-colors cursor-pointer"
                      title={session.isStageManifest ? 'Open Stage Manifest setup' : 'Setup tokens and tactical stage settings'}
                    >
                      Config
                    </button>
                    <button
                      onClick={() =>
                        session.isStageManifest
                          ? navigate(`/foundry?view=stage&tab=run&stageId=${encodeURIComponent(session.stageId)}`)
                          : handleLaunchVtt(session.mapId || session.id)
                      }
                      className="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-[0_0_10px_rgba(245,158,11,0.3)] cursor-pointer"
                    >
                      <Play size={10} fill="currentColor" /> Play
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

export default CatalogVttSessionsTab;
