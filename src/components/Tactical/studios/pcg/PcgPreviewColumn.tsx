import React from 'react';
import { Eye, Grid, CheckCircle2, Columns, Paintbrush } from 'lucide-react';

export const PcgPreviewColumn: React.FC<any> = ({
  activeMapType, plResolution, widthCells, heightCells, zoomLevel, setZoomLevel, showGridOverlay, setShowGridOverlay, canvasRef, activeBrush, brushSize, brushUndoSavedRef, handleCanvasPaint, setIsMouseDown, isMouseDown, metrics, replaceExisting, setReplaceExisting, layerFlags, setLayerFlags, handleDeployToCanvas, useMarchingSquares, setUseMarchingSquares, splitSizes, handleSplitDragEnd
}) => (
<>
        {/* Right Column: Live 2D Canvas Preview & Deploy Action */}
        <div className="h-full flex flex-col gap-4 overflow-hidden pl-2 min-w-0">
          
          {/* Live Preview Header with Zoom Controls & Split Presets */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between shrink-0 shadow-lg text-xs font-mono">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-slate-200">REAL-TIME 2D PREVIEW</span>
              <span className="text-[10px] text-slate-500">
                ({activeMapType === 'planetary' ? `${plResolution}×${Math.floor((plResolution * 3) / 4)}` : `${widthCells}×${heightCells}`})
              </span>
              {activeMapType !== 'planetary' && useMarchingSquares && (
                <span className="px-1.5 py-0.5 text-[9px] rounded bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold tracking-wider">
                  MARCHING SQUARES
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Quick Split Ratio Presets */}
              <div className="hidden sm:flex items-center gap-1 bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5 text-[10px]">
                <Columns className="w-3 h-3 text-cyan-400" />
                <button
                  type="button"
                  onClick={() => handleSplitDragEnd([35, 65])}
                  className={`px-1.5 py-0.5 rounded transition-colors ${Math.round(splitSizes[0]) <= 38 ? 'text-cyan-300 font-bold bg-cyan-950/80 border border-cyan-600/50' : 'text-slate-400 hover:text-slate-200'}`}
                  title="Focus on Battlemap Canvas (35% Controls / 65% Canvas)"
                >
                  35/65
                </button>
                <span className="text-slate-700">|</span>
                <button
                  type="button"
                  onClick={() => handleSplitDragEnd([50, 50])}
                  className={`px-1.5 py-0.5 rounded transition-colors ${Math.round(splitSizes[0]) >= 45 && Math.round(splitSizes[0]) <= 55 ? 'text-cyan-300 font-bold bg-cyan-950/80 border border-cyan-600/50' : 'text-slate-400 hover:text-slate-200'}`}
                  title="Balanced Split (50% Controls / 50% Canvas)"
                >
                  50/50
                </button>
                <span className="text-slate-700">|</span>
                <button
                  type="button"
                  onClick={() => handleSplitDragEnd([65, 35])}
                  className={`px-1.5 py-0.5 rounded transition-colors ${Math.round(splitSizes[0]) >= 62 ? 'text-cyan-300 font-bold bg-cyan-950/80 border border-cyan-600/50' : 'text-slate-400 hover:text-slate-200'}`}
                  title="Focus on Generator Parameters (65% Controls / 35% Canvas)"
                >
                  65/35
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowGridOverlay((prev: any) => !prev)}
                className={`p-1.5 rounded border ${showGridOverlay ? 'bg-cyan-950 border-cyan-400 text-cyan-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}
                title="Toggle Grid Lines"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel((prev: any) => Math.max(0.5, prev - 0.2))}
                className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"
                title="Zoom Out"
              >
                -
              </button>
              <span className="text-cyan-400 font-bold">{Math.round(zoomLevel * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoomLevel((prev: any) => Math.min(2.5, prev + 0.2))}
                className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"
                title="Zoom In"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel(1.0)}
                className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
                title="Reset Zoom"
              >
                1:1
              </button>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div className="flex-1 bg-slate-950 border border-slate-800 rounded-xl overflow-auto flex items-center justify-center p-3 relative shadow-inner">
            <canvas
              ref={canvasRef}
              onMouseDown={(e) => {
                setIsMouseDown(true);
                brushUndoSavedRef.current = false;
                handleCanvasPaint(e, true);
              }}
              onMouseMove={(e) => {
                if (isMouseDown) handleCanvasPaint(e, false);
              }}
              onMouseUp={() => {
                setIsMouseDown(false);
                brushUndoSavedRef.current = false;
              }}
              onMouseLeave={() => {
                setIsMouseDown(false);
                brushUndoSavedRef.current = false;
              }}
              className={`max-w-full max-h-full object-contain rounded shadow-2xl ${activeBrush !== 'none' && activeMapType !== 'planetary' ? 'cursor-crosshair' : 'cursor-default'}`}
            />

            {activeBrush !== 'none' && activeMapType !== 'planetary' && (
              <div className="absolute top-4 left-4 bg-slate-950/90 border border-cyan-500/80 px-3 py-1.5 rounded-lg text-[11px] font-mono text-cyan-300 shadow-xl flex items-center gap-2">
                <Paintbrush className="w-3.5 h-3.5" />
                <span>Active Brush: {activeBrush.toUpperCase()} ({brushSize}×{brushSize})</span>
              </div>
            )}
          </div>

          {/* Live Sector Statistics Readout */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs font-mono shrink-0 shadow-lg">
            <div className="bg-slate-950 p-2 rounded border border-slate-800/80">
              <span className="text-[10px] text-slate-500 block">TOTAL CELLS</span>
              <span className="text-cyan-400 font-bold">{metrics.totalCells}</span>
            </div>
            <div className="bg-slate-950 p-2 rounded border border-slate-800/80">
              <span className="text-[10px] text-slate-500 block">WALKABLE</span>
              <span className="text-emerald-400 font-bold">{metrics.walkablePct}%</span>
            </div>
            <div className="bg-slate-950 p-2 rounded border border-slate-800/80">
              <span className="text-[10px] text-slate-500 block">PORTALS</span>
              <span className="text-yellow-400 font-bold">{metrics.doors}</span>
            </div>
            <div className="bg-slate-950 p-2 rounded border border-slate-800/80">
              <span className="text-[10px] text-slate-500 block">LUMINARIES</span>
              <span className="text-sky-400 font-bold">{metrics.lights}</span>
            </div>
            <div className="bg-slate-950 p-2 rounded border border-slate-800/80">
              <span className="text-[10px] text-slate-500 block">TACTICAL COVER</span>
              <span className="text-purple-400 font-bold">{metrics.scatters}</span>
            </div>
          </div>

          {/* Deployment Actions Bar */}
          <div className="bg-slate-900 border border-cyan-800/80 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shrink-0 shadow-xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-slate-400">Target Mode:</span>
              <div className="flex bg-slate-950 border border-slate-800 rounded p-0.5 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setReplaceExisting(true)}
                  className={`px-3 py-1 font-bold rounded transition-all ${
                    replaceExisting ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Replace Map
                </button>
                <button
                  type="button"
                  onClick={() => setReplaceExisting(false)}
                  className={`px-3 py-1 font-bold rounded transition-all ${
                    !replaceExisting ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Merge / Overlay
                </button>
              </div>

              {/* Marching Squares Mode Checkbox (Tactical maps) */}
              {activeMapType !== 'planetary' && (
                <label 
                  className="flex items-center gap-1.5 cursor-pointer text-cyan-300 font-mono text-[11px] bg-cyan-950/70 px-2.5 py-1.5 rounded-lg border border-cyan-800/80 hover:border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)] transition-all"
                  title="Enable Marching Squares auto-tiling and contouring to eliminate harsh right-angle tile edges"
                >
                  <input
                    type="checkbox"
                    checked={useMarchingSquares}
                    onChange={e => setUseMarchingSquares(e.target.checked)}
                    className="accent-cyan-400 rounded"
                  />
                  <span className="font-bold flex items-center gap-1.5">
                    <span>Marching Squares Mode</span>
                    <span className="text-[9px] px-1 py-0.2 rounded bg-cyan-900/60 text-cyan-300 uppercase">Smooth</span>
                  </span>
                </label>
              )}
            </div>

            {/* Target Layers Checkboxes */}
            <div className="flex flex-wrap gap-2.5 text-[11px] font-mono">
              {Object.entries(layerFlags).map(([key, enabled]) => (
                <label key={key} className="flex items-center gap-1 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={Boolean(enabled)}
                    onChange={e => setLayerFlags((prev: any) => ({ ...prev, [key]: e.target.checked }))}
                    className="accent-cyan-400"
                  />
                  <span className="capitalize">{key}</span>
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={handleDeployToCanvas}
              className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.02] active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Deploy Generated Sector to Canvas</span>
            </button>
          </div>
        </div>
</>
);
