import React from 'react';
import { Paintbrush, Undo2, Box, ShieldAlert, DoorOpen, Lightbulb, Zap, Lock, Eraser, RefreshCw } from 'lucide-react';

export const PcgBrushToolbar: React.FC<any> = ({
  activeMapType, undoStack, handleUndo, activeBrush, setActiveBrush, brushSize, setBrushSize, handlePassSmoothing, handlePassBreach, handlePassAutoDoors, handlePassAutoLights, handlePassTacticalScatter
}) => (
<>
          {/* User Design & Tactile Editing Tools (Only for tactical map types) */}
          {activeMapType !== 'planetary' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3 shadow-lg">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-cyan-400">
                <span className="flex items-center gap-1.5">
                  <Paintbrush className="w-3.5 h-3.5" />
                  <span>TACTILE IN-STUDIO BRUSH &amp; EDITING</span>
                </span>
                {undoStack.length > 0 && (
                  <button
                    type="button"
                    onClick={handleUndo}
                    className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <Undo2 className="w-3 h-3" />
                    <span>Undo</span>
                  </button>
                )}
              </div>

              {/* Tool Selection */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 text-xs font-mono">
                {[
                  { id: 'carve', label: 'Floor', icon: Paintbrush },
                  { id: 'wall', label: 'Wall', icon: Box },
                  { id: 'liquid', label: 'Liquid', icon: ShieldAlert },
                  { id: 'door', label: 'Door', icon: DoorOpen },
                  { id: 'light', label: 'Light', icon: Lightbulb },
                  { id: 'crater', label: 'Breach', icon: Zap },
                  { id: 'freeze', label: 'Freeze', icon: Lock },
                  { id: 'eraser', label: 'Erase', icon: Eraser }
                ].map(tool => {
                  const Icon = tool.icon;
                  const isSelected = activeBrush === tool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => setActiveBrush(isSelected ? 'none' : (tool.id as any))}
                      className={`flex flex-col items-center justify-center p-2 rounded-lg border text-[11px] font-bold transition-all ${
                        isSelected 
                          ? 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.3)]' 
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 mb-1" />
                      <span>{tool.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Brush Size */}
              <div className="flex items-center justify-between text-xs font-mono pt-1 text-slate-300">
                <span>Brush Radius:</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 5].map(sz => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setBrushSize(sz)}
                      className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                        brushSize === sz ? 'bg-cyan-950 border-cyan-400 text-cyan-300' : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}
                    >
                      {sz}×{sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* One-Click Post-Processing Passes (Tactical maps only) */}
          {activeMapType !== 'planetary' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2.5 shadow-lg">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block">
                Post-Processing Pipeline Passes
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
                <button
                  type="button"
                  onClick={handlePassSmoothing}
                  className="p-2 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Smooth Walls</span>
                </button>
                <button
                  type="button"
                  onClick={handlePassBreach}
                  className="p-2 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Hull Breach</span>
                </button>
                <button
                  type="button"
                  onClick={handlePassAutoDoors}
                  className="p-2 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <DoorOpen className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Auto-Doors</span>
                </button>
                <button
                  type="button"
                  onClick={handlePassAutoLights}
                  className="p-2 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Auto-Lights</span>
                </button>
                <button
                  type="button"
                  onClick={handlePassTacticalScatter}
                  className="p-2 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <Box className="w-3.5 h-3.5 text-purple-400" />
                  <span>Cover Scatter</span>
                </button>
              </div>
            </div>
          )}
</>
);
