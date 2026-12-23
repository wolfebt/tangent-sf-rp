import React from 'react';
import { Cpu, Sliders, Globe2, Rocket, Mountain, Pickaxe, Layers, Network, Sparkles, ChevronDown, X } from 'lucide-react';
import type { PcgMapType } from '../PcgAiStudioTab';

export const PcgHeaderBar: React.FC<any> = ({
  isModal, onCloseModal, activeMapType, setActiveMapType
}) => (
<>
      {/* Studio Header & Inline Generation Mode */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-cyan-900/60 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)] shrink-0">
            <Cpu className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-mono font-bold uppercase text-slate-100 flex items-center gap-2">
              <span>Procedural Content Generation (PCG) &amp; AI Co-Pilot</span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                100% Deterministic + Scripted
              </span>
            </h1>
            <p className="text-xs font-mono text-slate-400">
              Multi-algorithmic cartography engine with granular controls, tactile brush editing, and tactical battlemap deployment.
            </p>
          </div>
        </div>

        {/* Generation Mode Selector (Moved up a row after the text) */}
        <div className="flex items-center gap-3">
          <label htmlFor="pcg-generator-mode-select" className="text-slate-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>Generation Mode:</span>
          </label>
          <div className="relative inline-flex items-center">
            <div className="absolute left-3 pointer-events-none text-cyan-400">
              {activeMapType === 'planetary' && <Globe2 className="w-4 h-4" />}
              {activeMapType === 'starship' && <Rocket className="w-4 h-4" />}
              {activeMapType === 'caverns' && <Mountain className="w-4 h-4" />}
              {activeMapType === 'mining' && <Pickaxe className="w-4 h-4" />}
              {activeMapType === 'outpost' && <Layers className="w-4 h-4" />}
              {activeMapType === 'nodegraph' && <Network className="w-4 h-4" />}
              {activeMapType === 'decorator' && <Sparkles className="w-4 h-4" />}
            </div>
            <select
              id="pcg-generator-mode-select"
              value={activeMapType}
              onChange={(e) => setActiveMapType(e.target.value as PcgMapType)}
              className="appearance-none bg-slate-950 hover:bg-slate-900 border border-cyan-500/50 hover:border-cyan-400 text-cyan-200 font-mono text-xs font-bold rounded-lg pl-9 pr-9 py-2 shadow-[0_0_15px_rgba(6,182,212,0.15)] focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all cursor-pointer min-w-[260px] sm:min-w-[320px]"
            >
              <option value="planetary">Planetary Landmass (Simplex / Voronoi)</option>
              <option value="starship">Starship &amp; Deckplan (BSP / Hull Armor)</option>
              <option value="caverns">Subterranean Cavern &amp; Hive (Cellular Automata)</option>
              <option value="mining">Mining Complex &amp; Shafts (Drunkard's Walk)</option>
              <option value="outpost">Modular Outpost Grid Generator</option>
              <option value="nodegraph">Story Flowchart Outpost (Node-Graph Layout)</option>
              <option value="decorator">Rule-Based Spatial Decorator (Keyword Dressing)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-3 pointer-events-none" />
          </div>

          {/* Modal Close Button */}
          {isModal && onCloseModal && (
            <button
              type="button"
              onClick={onCloseModal}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-red-950 hover:text-red-400 border border-slate-700 text-slate-400 text-lg flex items-center justify-center transition-all ml-1 shrink-0"
              title="Close PCG Modal"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

</>
);
