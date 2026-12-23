import React from 'react';
import { ChevronDown } from 'lucide-react';
import { BIOME_PALETTES } from '../../constants/landmassGenerator';

export const PlanetaryGeneratorPanel: React.FC<any> = ({
  activeMapType, plRenderMode, setPlRenderMode, plAlgorithm, setPlAlgorithm, plPaletteKey, setPlPaletteKey, plOceanLevel, setPlOceanLevel, plScale, setPlScale, plOctaves, setPlOctaves, plRoughness, setPlRoughness, plClimateBias, setPlClimateBias, plEnableFalloff, setPlEnableFalloff, plEnableRivers, setPlEnableRivers, plEnableDomainWarp, setPlEnableDomainWarp
}) => (
<>
            {/* 1. PLANETARY LANDMASS CONTROLS */}
            {activeMapType === 'planetary' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
                    Planetary Simplex &amp; Biome Parameters
                  </span>
                  <div className="flex bg-slate-950 border border-slate-800 rounded p-0.5">
                    <button
                      type="button"
                      onClick={() => setPlRenderMode('organic')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded ${plRenderMode === 'organic' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}
                    >
                      🌱 Organic Vector
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlRenderMode('hex')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded ${plRenderMode === 'hex' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}
                    >
                      ⬢ Hex Tiles
                    </button>
                  </div>
                </div>

                {/* Generation Algorithm Pulldown */}
                <div>
                  <label className="text-slate-300 block mb-1">Landmass Generation Algorithm:</label>
                  <div className="relative">
                    <select
                      value={plAlgorithm}
                      onChange={e => setPlAlgorithm(e.target.value as any)}
                      className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                    >
                      <option value="simplex">Simplex Noise (Realistic Continents &amp; Rivers)</option>
                      <option value="cellular">Cellular Automata (Fragmented Archipelago Islands)</option>
                      <option value="voronoi">Voronoi Plates (Tectonic Crust Plates &amp; Rifts)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>
                </div>

                {/* Granular Pulldowns */}
                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <label className="text-slate-300 block mb-1">Ocean Level / Land Ratio:</label>
                    <div className="relative">
                      <select
                        value={plOceanLevel}
                        onChange={e => setPlOceanLevel(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[15, 25, 35, 45, 55, 65, 75, 85].includes(plOceanLevel) ? null : (
                          <option value={plOceanLevel}>{plOceanLevel}% (Current Custom)</option>
                        )}
                        <option value={15}>15% - Arid / Super-Continent (Desert / Low Sea)</option>
                        <option value={25}>25% - Low Water / Expansive Landmass</option>
                        <option value={35}>35% - Broad Continents &amp; Large Inlets</option>
                        <option value={45}>45% - Balanced Earth-Like Oceans (Default)</option>
                        <option value={55}>55% - High Water / Archipelagos</option>
                        <option value={65}>65% - Oceanic World / Scattered Island Chains</option>
                        <option value={75}>75% - Deep Ocean Atolls</option>
                        <option value={85}>85% - Water World / Micro-Islets</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Continental Feature Scale:</label>
                    <div className="relative">
                      <select
                        value={plScale}
                        onChange={e => setPlScale(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[25, 50, 80, 120, 180, 250].includes(plScale) ? null : (
                          <option value={plScale}>{plScale} (Current Custom)</option>
                        )}
                        <option value={25}>25 - Micro Terrain / Rapid Biome Shifts</option>
                        <option value={50}>50 - Moderate Landmasses &amp; Fjords</option>
                        <option value={80}>80 - Standard Continents (Default)</option>
                        <option value={120}>120 - Expansive Continental Plates</option>
                        <option value={180}>180 - Massive Landmass Formations</option>
                        <option value={250}>250 - Super-Continental Formations</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Fractal Octaves (Detail Density):</label>
                    <div className="relative">
                      <select
                        value={plOctaves}
                        onChange={e => setPlOctaves(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[1, 2, 4, 6, 8, 10].includes(plOctaves) ? null : (
                          <option value={plOctaves}>{plOctaves} Octaves (Current Custom)</option>
                        )}
                        <option value={1}>1 Octave - Broad Smooth Contours</option>
                        <option value={2}>2 Octaves - Low Detail</option>
                        <option value={4}>4 Octaves - Standard Fractal Detail (Default)</option>
                        <option value={6}>6 Octaves - High Roughness &amp; Inlets</option>
                        <option value={8}>8 Octaves - Complex Rugged Coastlines</option>
                        <option value={10}>10 Octaves - Maximum Detail Density</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Coastline Roughness:</label>
                    <div className="relative">
                      <select
                        value={plRoughness}
                        onChange={e => setPlRoughness(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[0.20, 0.35, 0.50, 0.65, 0.80, 0.95].some(v => Math.abs(v - plRoughness) < 0.01) ? null : (
                          <option value={plRoughness}>{plRoughness.toFixed(2)} (Current Custom)</option>
                        )}
                        <option value={0.20}>0.20 - Smooth &amp; Gentle Shorelines</option>
                        <option value={0.35}>0.35 - Moderate Wave Erosion</option>
                        <option value={0.50}>0.50 - Standard Rugged Coast (Default)</option>
                        <option value={0.65}>0.65 - Jagged Fjords &amp; Inlets</option>
                        <option value={0.80}>0.80 - Heavily Fractured Crags</option>
                        <option value={0.95}>0.95 - Ultra-Chaotic Coastlines</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Thermal Climate Bias:</label>
                    <div className="relative">
                      <select
                        value={plClimateBias}
                        onChange={e => setPlClimateBias(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[-80, -40, 0, 40, 80].includes(plClimateBias) ? null : (
                          <option value={plClimateBias}>{plClimateBias > 0 ? `+${plClimateBias}` : plClimateBias} (Current Custom)</option>
                        )}
                        <option value={-80}>-80 - Glacial Ice Age / Frozen Wastes</option>
                        <option value={-40}>-40 - Sub-Polar Boreal Tundra</option>
                        <option value={0}>0 - Balanced Temperate World (Default)</option>
                        <option value={40}>+40 - Sub-Tropical &amp; Warm Plains</option>
                        <option value={80}>+80 - Scorched Arid / Desert World</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Toggles */}
                <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={plEnableFalloff} onChange={e => setPlEnableFalloff(e.target.checked)} className="accent-cyan-400" />
                    <span>Island Falloff</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={plEnableRivers} onChange={e => setPlEnableRivers(e.target.checked)} className="accent-cyan-400" />
                    <span>Carve Rivers</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={plEnableDomainWarp} onChange={e => setPlEnableDomainWarp(e.target.checked)} className="accent-cyan-400" />
                    <span>Domain Warping</span>
                  </label>
                </div>

                {/* Biome Environmental Palette Pulldown */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="pcg-biome-palette-select" className="text-xs font-mono font-bold text-slate-300">
                      Biome Environmental Palette:
                    </label>
                    <span className="text-[10px] font-mono text-cyan-400 capitalize px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60">
                      {plPaletteKey}
                    </span>
                  </div>
                  <div className="relative">
                    <select
                      id="pcg-biome-palette-select"
                      value={plPaletteKey}
                      onChange={e => setPlPaletteKey(e.target.value)}
                      className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                    >
                      <option value="terrestrial">Standard Earth (Temperate Continents &amp; Plains)</option>
                      <option value="badlands">Badlands (Terracotta Mesas &amp; Arid Canyons)</option>
                      <option value="desert">Desert (Hyper-Arid Dunes &amp; Oasis Springs)</option>
                      <option value="ravines">Ravines (Tectonic Basalt Chasms &amp; Rifts)</option>
                      <option value="seafloor">Seafloor (Benthic Abyss &amp; Bioluminescent Vents)</option>
                      <option value="arctic">Arctic (Sub-Zero Permafrost &amp; Ice Shelves)</option>
                      <option value="forest">Forest (Old-Growth Canopies &amp; Emerald Glades)</option>
                      <option value="mountains">Mountains (Alpine Granite Crags &amp; Scree Slopes)</option>
                      <option value="scifi">Sci-Fi Neon (Alien Xenomoss &amp; Purple Wastes)</option>
                      <option value="volcanic">Volcanic Ash (Scorched Basalt &amp; Magma Flows)</option>
                      <option value="glacial">Glacial (Pack Ice Shelves &amp; Frozen Fjords)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                  </div>

                  {/* Dynamic Elevation Palette Swatch Preview */}
                  {(() => {
                    const activePal = (BIOME_PALETTES as any)[plPaletteKey] || (BIOME_PALETTES as any).terrestrial;
                    const swatches = [
                      { label: 'Abyss', color: activePal.abyssal },
                      { label: 'Deep Ocean', color: activePal.deepOcean },
                      { label: 'Ocean', color: activePal.ocean },
                      { label: 'Coast', color: activePal.beach },
                      { label: 'Lowland', color: activePal.grass },
                      { label: 'Midland', color: activePal.forest },
                      { label: 'Highland', color: activePal.hills },
                      { label: 'Peak', color: activePal.mountain },
                      { label: 'Summit', color: activePal.snow }
                    ];
                    return (
                      <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-2 space-y-1.5">
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                          <span>Elevation Strata Preview</span>
                          <span className="text-cyan-400">Abyss &rarr; Summit</span>
                        </div>
                        <div className="flex h-3 w-full rounded overflow-hidden border border-slate-700/60 shadow-inner">
                          {swatches.map((swatch, idx) => (
                            <div
                              key={idx}
                              title={`${swatch.label}: ${swatch.color}`}
                              className="flex-1 h-full transition-all duration-300"
                              style={{ backgroundColor: swatch.color }}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

</>
);
