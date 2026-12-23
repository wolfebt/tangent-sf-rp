import React from 'react';
import { Play, Eye } from 'lucide-react';
import { DECORATOR_PRESETS } from './pcgPresets';

export const SpatialDecoratorPanel: React.FC<any> = ({
  activeMapType, aiPrompt, setAiPrompt, isAiRunning, aiLogs, decoratorCompleted, onDeployToCanvas, handleRunSpatialDecorator
}) => (
<>
            {/* 7. RULE-BASED SPATIAL DECORATOR CONTROLS */}
            {activeMapType === 'decorator' && (
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-cyan-400 uppercase">
                    Rule-Based Spatial Decorator Prompt
                  </span>
                  <span className="text-[10px] text-slate-500">Keyword &amp; Semantic Mask PCG</span>
                </div>

                {/* Quick Presets */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Quick Directive Presets:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {DECORATOR_PRESETS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAiPrompt(preset.prompt)}
                        className={`text-[10px] px-2.5 py-1 rounded border transition-all ${
                          aiPrompt === preset.prompt
                            ? 'bg-cyan-950 border-cyan-400 text-cyan-300 font-bold shadow-[0_0_8px_rgba(6,182,212,0.3)]'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={aiPrompt}
                  onChange={e => setAiPrompt(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-cyan-900/80 rounded-lg p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
                  placeholder="e.g. barricaded blast doors, flickering amber warning lights, carbon scoring on bulkheads"
                />

                <button
                  type="button"
                  disabled={isAiRunning}
                  onClick={handleRunSpatialDecorator}
                  className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/80 transition-all"
                >
                  <Play className="w-4 h-4" />
                  <span>{isAiRunning ? 'Executing Script...' : 'Run Spatial Decorator'}</span>
                </button>

                {aiLogs.length > 0 && (
                  <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-[11px] text-cyan-400/90 max-h-28 overflow-y-auto space-y-1 shadow-inner">
                    {aiLogs.map((log: any, i: any) => (
                      <div key={i} className="flex items-start space-x-1.5">
                        <span className="text-slate-600 select-none">&gt;</span>
                        <span>{log}</span>
                      </div>
                    ))}
                  </div>
                )}

                {decoratorCompleted && onDeployToCanvas && (
                  <button
                    type="button"
                    onClick={onDeployToCanvas}
                    className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View on Canvas</span>
                  </button>
                )}
              </div>
            )}
</>
);
