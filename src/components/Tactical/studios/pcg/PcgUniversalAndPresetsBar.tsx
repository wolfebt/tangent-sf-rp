import React from 'react';
import { Sliders, ChevronDown } from 'lucide-react';
import {
  PLANETARY_PRESETS, STARSHIP_PRESETS, CAVERN_PRESETS, MINING_PRESETS, OUTPOST_PRESETS, DECORATOR_PRESETS
} from './pcgPresets';

export const PcgUniversalAndPresetsBar: React.FC<any> = ({
  activeMapType, seed, setSeed, handleRandomizeSeed, widthCells, heightCells, updateGridDims, cellSizePx, setCellSizePx,
  setPlAlgorithm, setPlOceanLevel, setPlScale, setPlOctaves, setPlRoughness, setPlClimateBias, setPlScatterDensity, setPlResolution, setPlErosionPasses, setPlEnableFalloff, setPlEnableRivers, setPlPaletteKey,
  setSsDepth, setSsSymmetry, setSsCorridorWidth, setSsHullArmor, setSsAirlockCount, setSsTheme,
  setCaFillProb, setCaSmoothIters, setCaLiquidRatio, setCaLiquidType, setCaScatterDensity,
  setDwFloorRatio, setDwStraightBias, setDwBranches, setDwChambers, setDwRailTracks,
  setOpModuleSize, setOpOpenRatio, setOpPerimeterWall, setOpBlastDoors,
  setAiPrompt
}) => (
<>
          {/* Universal Parameters & Seed */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 shadow-lg">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-cyan-400">
              <span className="flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                <span>UNIVERSAL PARAMETERS</span>
              </span>
              <span className="text-[10px] text-slate-500">Seed &amp; Spatial Matrix</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {/* Seed */}
              <div className="sm:col-span-7 flex gap-2">
                <input
                  type="text"
                  value={seed}
                  onChange={e => setSeed(e.target.value)}
                  placeholder="World Seed..."
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-cyan-300 outline-none focus:border-cyan-400"
                />
                <button
                  type="button"
                  onClick={handleRandomizeSeed}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-cyan-900 border border-slate-700 text-cyan-300 text-xs font-mono font-bold rounded-lg transition-all"
                  title="Randomize Seed"
                >
                  🎲 Seed
                </button>
              </div>

              {/* Grid Dimensions & Cell Size */}
              <div className="sm:col-span-5 flex items-center gap-1.5 text-xs font-mono">
                <div className="flex-1 flex items-center bg-slate-950 border border-slate-700 rounded-lg px-2 py-1">
                  <span className="text-slate-500 mr-1">W:</span>
                  <input
                    type="number"
                    min={10}
                    max={80}
                    value={widthCells}
                    onChange={e => updateGridDims(parseInt(e.target.value, 10) || 10, heightCells, 'w')}
                    className="w-full bg-transparent text-cyan-300 outline-none"
                  />
                </div>
                <span className="text-slate-600">×</span>
                <div className="flex-1 flex items-center bg-slate-950 border border-slate-700 rounded-lg px-2 py-1">
                  <span className="text-slate-500 mr-1">H:</span>
                  <input
                    type="number"
                    min={10}
                    max={80}
                    value={heightCells}
                    onChange={e => updateGridDims(widthCells, parseInt(e.target.value, 10) || 10, 'h')}
                    className="w-full bg-transparent text-cyan-300 outline-none"
                  />
                </div>
                <div className="flex items-center bg-slate-950 border border-slate-700 rounded-lg px-2 py-1" title="Grid Cell Size (px)">
                  <input
                    type="number"
                    min={20}
                    max={120}
                    value={cellSizePx}
                    onChange={e => setCellSizePx(Math.max(20, parseInt(e.target.value, 10) || 50))}
                    className="w-10 bg-transparent text-cyan-300 outline-none"
                  />
                  <span className="text-slate-500 text-[10px]">px</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Presets Pulldown for Active Map Type */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 space-y-1.5">
            <label htmlFor="pcg-architectural-preset-select" className="text-[11px] font-mono uppercase font-bold text-slate-400 tracking-wider block">
              Architectural Preset:
            </label>
            <div className="relative">
              <select
                id="pcg-architectural-preset-select"
                onChange={(e) => {
                  const val = e.target.value;
                  if (!val) return;
                  if (activeMapType === 'planetary') {
                    const p = PLANETARY_PRESETS[Number(val)];
                    if (p) {
                      setPlAlgorithm(p.algorithm as any);
                      setPlOceanLevel(p.oceanLevel);
                      setPlScale(p.scale);
                      setPlOctaves(p.octaves);
                      setPlRoughness(p.roughness);
                      setPlClimateBias(p.climateBias);
                      setPlScatterDensity(p.scatterDensity);
                      setPlResolution(p.resolution);
                      setPlErosionPasses(p.erosionPasses);
                      setPlEnableFalloff(p.falloff);
                      setPlEnableRivers(p.rivers);
                      setPlPaletteKey(p.palette);
                    }
                  } else if (activeMapType === 'starship') {
                    const p = STARSHIP_PRESETS[Number(val)];
                    if (p) {
                      setSsDepth(p.depth);
                      setSsSymmetry(p.symmetry as any);
                      setSsCorridorWidth(p.corridorWidth);
                      setSsHullArmor(p.hullArmor);
                      setSsAirlockCount(p.airlockCount);
                      setSsTheme(p.theme);
                    }
                  } else if (activeMapType === 'caverns') {
                    const p = CAVERN_PRESETS[Number(val)];
                    if (p) {
                      setCaFillProb(p.fillProb);
                      setCaSmoothIters(p.smoothIters);
                      setCaLiquidRatio(p.liquidRatio);
                      setCaLiquidType(p.liquidType as any);
                      setCaScatterDensity(p.scatterDensity);
                    }
                  } else if (activeMapType === 'mining') {
                    const p = MINING_PRESETS[Number(val)];
                    if (p) {
                      setDwFloorRatio(p.floorRatio);
                      setDwStraightBias(p.straightBias);
                      setDwBranches(p.branches);
                      setDwChambers(p.chambers);
                      setDwRailTracks(p.railTracks);
                    }
                  } else if (activeMapType === 'outpost') {
                    const p = OUTPOST_PRESETS[Number(val)];
                    if (p) {
                      setOpModuleSize(p.moduleSize);
                      setOpOpenRatio(p.openRatio);
                      setOpPerimeterWall(p.perimeterWall);
                      setOpBlastDoors(p.blastDoors);
                    }
                  } else if (activeMapType === 'decorator') {
                    const p = DECORATOR_PRESETS[Number(val)];
                    if (p) {
                      setAiPrompt(p.prompt);
                    }
                  }
                  e.target.value = '';
                }}
                defaultValue=""
                className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
              >
                <option value="" disabled>-- Load Architectural Preset --</option>
                {activeMapType === 'planetary' && PLANETARY_PRESETS.map((p, idx) => (
                  <option key={idx} value={idx}>{p.name}</option>
                ))}
                {activeMapType === 'starship' && STARSHIP_PRESETS.map((p, idx) => (
                  <option key={idx} value={idx}>{p.name}</option>
                ))}
                {activeMapType === 'caverns' && CAVERN_PRESETS.map((p, idx) => (
                  <option key={idx} value={idx}>{p.name}</option>
                ))}
                {activeMapType === 'mining' && MINING_PRESETS.map((p, idx) => (
                  <option key={idx} value={idx}>{p.name}</option>
                ))}
                {activeMapType === 'outpost' && OUTPOST_PRESETS.map((p, idx) => (
                  <option key={idx} value={idx}>{p.name}</option>
                ))}
                {activeMapType === 'decorator' && DECORATOR_PRESETS.map((p, idx) => (
                  <option key={idx} value={idx}>{p.label}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>
          </div>

</>
);
