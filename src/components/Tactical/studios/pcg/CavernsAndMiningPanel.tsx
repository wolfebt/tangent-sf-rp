import React from 'react';
import { ChevronDown } from 'lucide-react';

export const CavernsAndMiningPanel: React.FC<any> = ({
  activeMapType, caFillProb, setCaFillProb, caSmoothIters, setCaSmoothIters, caConnectPockets, setCaConnectPockets, caLiquidRatio, setCaLiquidRatio, caLiquidType, setCaLiquidType, dwFloorRatio, setDwFloorRatio, dwStraightBias, setDwStraightBias, dwChambers, setDwChambers
}) => (
<>
            {/* 3. SUBTERRANEAN CAVERNS CONTROLS */}
            {activeMapType === 'caverns' && (
              <div className="space-y-4 font-mono text-xs">
                <span className="font-bold text-cyan-400 uppercase">
                  Cavern &amp; Alien Hive Parameters
                </span>

                <div className="space-y-3">
                  <div>
                    <label className="text-slate-300 block mb-1">Initial Wall Fill Density:</label>
                    <div className="relative">
                      <select
                        value={caFillProb}
                        onChange={e => setCaFillProb(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[0.38, 0.42, 0.45, 0.48, 0.52].some(v => Math.abs(v - caFillProb) < 0.005) ? null : (
                          <option value={caFillProb}>{Math.round(caFillProb * 100)}% (Current Custom)</option>
                        )}
                        <option value={0.38}>38% - Sprawling Wide-Chamber Caverns</option>
                        <option value={0.42}>42% - Moderate Natural Grottoes</option>
                        <option value={0.45}>45% - Balanced Subterranean Caverns (Default)</option>
                        <option value={0.48}>48% - Tight Organic Tunnels &amp; Passages</option>
                        <option value={0.52}>52% - Dense Alien Hive Labyrinth</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Smoothing Passes (Cellular Iterations):</label>
                    <div className="relative">
                      <select
                        value={caSmoothIters}
                        onChange={e => setCaSmoothIters(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[1, 2, 4, 6, 8].includes(caSmoothIters) ? null : (
                          <option value={caSmoothIters}>{caSmoothIters} Iterations (Current Custom)</option>
                        )}
                        <option value={1}>1 Iteration - Jagged &amp; Raw Formations</option>
                        <option value={2}>2 Iterations - Rough Stone Edges</option>
                        <option value={4}>4 Iterations - Balanced Smooth Caverns (Default)</option>
                        <option value={6}>6 Iterations - Polished Underground Galleries</option>
                        <option value={8}>8 Iterations - Highly Rounded Cavern Voids</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Liquid Basin Flooding:</label>
                    <div className="relative">
                      <select
                        value={caLiquidRatio}
                        onChange={e => setCaLiquidRatio(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[0, 0.10, 0.20, 0.30, 0.45].some(v => Math.abs(v - caLiquidRatio) < 0.02) ? null : (
                          <option value={caLiquidRatio}>{Math.round(caLiquidRatio * 100)}% (Current Custom)</option>
                        )}
                        <option value={0}>0% - Bone Dry Caverns (No Pools)</option>
                        <option value={0.10}>10% - Sparse Dripping Puddles</option>
                        <option value={0.20}>20% - Standard Subterranean Pools (Default)</option>
                        <option value={0.30}>30% - Subterranean Lakes &amp; Rivers</option>
                        <option value={0.45}>45% - Heavily Flooded Waterlogged Abyss</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Liquid Basin Substance:</label>
                    <div className="relative">
                      <select
                        value={caLiquidType}
                        onChange={e => setCaLiquidType(e.target.value as any)}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value="water">Sub-Water (Standard Hydrological Caves)</option>
                        <option value="magma">Magma / Lava (Volcanic Vent Network)</option>
                        <option value="acid">Caustic Acid (Chemical Seepage Hazard)</option>
                        <option value="slime">Bio-Slime (Xenobiotic Infestation Sludge)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div className="pt-1">
                    <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                      <input
                        type="checkbox"
                        checked={caConnectPockets}
                        onChange={e => setCaConnectPockets(e.target.checked)}
                        className="accent-cyan-400"
                      />
                      <span>Connect Isolated Cavern Pockets</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 4. MINING COMPLEX CONTROLS */}
            {activeMapType === 'mining' && (
              <div className="space-y-4 font-mono text-xs">
                <span className="font-bold text-cyan-400 uppercase">
                  Drunkard's Walk Tunnel &amp; Mining Parameters
                </span>

                <div className="space-y-3">
                  <div>
                    <label className="text-slate-300 block mb-1">Excavation Ratio:</label>
                    <div className="relative">
                      <select
                        value={dwFloorRatio}
                        onChange={e => setDwFloorRatio(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[0.18, 0.25, 0.32, 0.40, 0.48].some(v => Math.abs(v - dwFloorRatio) < 0.02) ? null : (
                          <option value={dwFloorRatio}>{Math.round(dwFloorRatio * 100)}% (Current Custom)</option>
                        )}
                        <option value={0.18}>18% - Deep Exploratory Prospecting Shafts</option>
                        <option value={0.25}>25% - Standard Mine Tunnel Network (Default)</option>
                        <option value={0.32}>32% - Active Mining Complex</option>
                        <option value={0.40}>40% - Extensive Vein Extraction System</option>
                        <option value={0.48}>48% - Hollowed Core Mega-Mine</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Drift Straightness Bias:</label>
                    <div className="relative">
                      <select
                        value={dwStraightBias}
                        onChange={e => setDwStraightBias(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[0.20, 0.35, 0.50, 0.70, 0.85].some(v => Math.abs(v - dwStraightBias) < 0.03) ? null : (
                          <option value={dwStraightBias}>{dwStraightBias.toFixed(2)} (Current Custom)</option>
                        )}
                        <option value={0.20}>0.20 - Organic Meandering Drifts</option>
                        <option value={0.35}>0.35 - Winding Exploration Trails</option>
                        <option value={0.50}>0.50 - Balanced Blasted Shafts (Default)</option>
                        <option value={0.70}>0.70 - Engineered Linear Mine Shafts</option>
                        <option value={0.85}>0.85 - Laser-Bored Transport Adits</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Excavation Chamber Quarries:</label>
                    <div className="relative">
                      <select
                        value={dwChambers}
                        onChange={e => setDwChambers(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[0, 1, 2, 4, 6, 8].includes(dwChambers) ? null : (
                          <option value={dwChambers}>{dwChambers} Quarries (Current Custom)</option>
                        )}
                        <option value={0}>0 Quarries - Pure Transit Shafts Only</option>
                        <option value={1}>1 Quarry - Central Extraction Pit</option>
                        <option value={2}>2 Quarries - Dual Workings (Default)</option>
                        <option value={4}>4 Quarries - Multi-Vein Mining Depot</option>
                        <option value={6}>6 Quarries - Heavy Industrial Extraction Hub</option>
                        <option value={8}>8 Quarries - Massive Strip-Mine Network</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            )}

</>
);
