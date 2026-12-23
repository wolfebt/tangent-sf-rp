import React from 'react';
import { ChevronDown } from 'lucide-react';

export const StarshipBspPanel: React.FC<any> = ({
  activeMapType, ssDepth, setSsDepth, ssSymmetry, setSsSymmetry, ssCorridorWidth, setSsCorridorWidth, ssHullArmor, setSsHullArmor, ssAirlockCount, setSsAirlockCount, ssTheme, setSsTheme
}) => (
<>
            {/* 2. STARSHIP DECKPLAN CONTROLS */}
            {activeMapType === 'starship' && (
              <div className="space-y-4 font-mono text-xs">
                <span className="font-bold text-cyan-400 uppercase">
                  Starship Architectural Parameters
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-300 block mb-1">BSP Subdivision Depth:</label>
                    <div className="relative">
                      <select
                        value={ssDepth}
                        onChange={e => setSsDepth(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value={2}>2 Levels - Open Hangar / Cargo Bay</option>
                        <option value={3}>3 Levels - Compact Corvette</option>
                        <option value={4}>4 Levels - Standard Frigate (Default)</option>
                        <option value={5}>5 Levels - Cruiser / Dense Cabins</option>
                        <option value={6}>6 Levels - Battleship / Maximum Bulkheads</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Spinal Corridor Width:</label>
                    <div className="relative">
                      <select
                        value={ssCorridorWidth}
                        onChange={e => setSsCorridorWidth(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value={1}>1 Cell - Narrow Maintenance Crawlway</option>
                        <option value={2}>2 Cells - Standard Crew Thoroughfare (Default)</option>
                        <option value={3}>3 Cells - Wide Main Concourse / Cargo Transit</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Hull Armor Padding:</label>
                    <div className="relative">
                      <select
                        value={ssHullArmor}
                        onChange={e => setSsHullArmor(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value={1}>1 Cell - Light Scout Plating</option>
                        <option value={2}>2 Cells - Reinforced Hull (Default)</option>
                        <option value={3}>3 Cells - Heavy Armored Bulkheads</option>
                        <option value={4}>4 Cells - Dreadnought Fortress Citadel</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Airlock Seals:</label>
                    <div className="relative">
                      <select
                        value={ssAirlockCount}
                        onChange={e => setSsAirlockCount(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value={2}>2 Airlocks - Port &amp; Starboard Egress</option>
                        <option value={3}>3 Airlocks - Fore, Port, Starboard</option>
                        <option value={4}>4 Airlocks - 4-Quadrant Perimeter (Default)</option>
                        <option value={6}>6 Airlocks - Heavy Egress / Multi-Dock</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-300 block mb-1">Hull Symmetry:</label>
                    <div className="relative">
                      <select
                        value={ssSymmetry}
                        onChange={e => setSsSymmetry(e.target.value as any)}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value="bilateral">Bilateral Port/Stbd Symmetry (Default)</option>
                        <option value="none">Asymmetrical Hull Partitioning</option>
                        <option value="fore_aft">Radial Spire / Fore-Aft Layout</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Deck Bulkhead Theme:</label>
                    <div className="relative">
                      <select
                        value={ssTheme}
                        onChange={e => setSsTheme(e.target.value)}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value="metal_deck">Metal Deck (High-Tech Steel Plating)</option>
                        <option value="industrial">Industrial (Reinforced Grating &amp; Hazards)</option>
                        <option value="cyber_grid">Cyber Grid (Glow Lines &amp; Composites)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            )}

</>
);
