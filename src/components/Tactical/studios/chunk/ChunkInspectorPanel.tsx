import React from 'react';
import { Sliders, Trash2 } from 'lucide-react';
import {
  CHUNK_POWER_STATES,
  CHUNK_CONDITION_STATES,
  CHUNK_BIOME_THEMES,
  type CardinalEdge
} from '../../../../schemas/mapChunkSchema';

export const ChunkInspectorPanel: React.FC<any> = ({
  workingChunk,
  setWorkingChunk,
  selectedPoint,
  selectedAsset,
  selectedPointId,
  setSelectedPointId,
  setSelectedAssetId,
  updateSelectedPoint,
  updateSelectedAsset
}) => (
<>
        {/* RIGHT COLUMN (3 cols): Construction Point & Adjustable Properties Inspector */}
        <div className="col-span-3 border-l border-slate-800 bg-slate-900/60 flex flex-col overflow-y-auto p-3 space-y-4">
          {/* Section 1: Selected Construction Point OR Placed Asset Inspector */}
          <div className="p-3 rounded-lg bg-slate-950/90 border border-cyan-900/50 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                <span>Construction Point Inspector</span>
              </span>
              {(selectedPoint || selectedAsset) && (
                <button
                  type="button"
                  onClick={() => {
                    if (selectedPoint) {
                      setWorkingChunk((prev: any) => ({
                        ...prev,
                        constructionPoints: prev.constructionPoints.filter(
                          (cp: any) => cp.id !== selectedPoint.id
                        )
                      }));
                      setSelectedPointId(null);
                    } else if (selectedAsset) {
                      setWorkingChunk((prev: any) => ({
                        ...prev,
                        assets: prev.assets.filter((a: any) => a.id !== selectedAsset.id)
                      }));
                      setSelectedAssetId(null);
                    }
                  }}
                  className="text-xs font-mono text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Remove</span>
                </button>
              )}
            </div>

            {selectedPoint ? (
              <div className="space-y-2 text-xs font-mono">
                <div>
                  <label className="block text-[10px] text-slate-400">Point Label</label>
                  <input
                    type="text"
                    value={selectedPoint.label}
                    onChange={(e) => updateSelectedPoint({ label: e.target.value })}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-white"
                  />
                </div>

                {selectedPoint.kind === 'perimeter_socket' ? (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400">Edge</label>
                        <select
                          value={selectedPoint.edge || 'north'}
                          onChange={(e) =>
                            updateSelectedPoint({ edge: e.target.value as CardinalEdge })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-emerald-300"
                        >
                          <option value="north">North</option>
                          <option value="east">East</option>
                          <option value="south">South</option>
                          <option value="west">West</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400">Span Cells</label>
                        <input
                          type="number"
                          min={1}
                          max={6}
                          value={selectedPoint.spanCells}
                          onChange={(e) =>
                            updateSelectedPoint({ spanCells: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400">Door Lock DC</label>
                        <input
                          type="number"
                          value={selectedPoint.doorLockDc ?? 14}
                          onChange={(e) =>
                            updateSelectedPoint({ doorLockDc: Number(e.target.value) || 14 })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-amber-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400">Breach HP</label>
                        <input
                          type="number"
                          value={selectedPoint.breachHp ?? 60}
                          onChange={(e) =>
                            updateSelectedPoint({ breachHp: Number(e.target.value) || 60 })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-emerald-300"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-[10px] text-slate-400">Default Spawned Asset Label</label>
                      <input
                        type="text"
                        value={selectedPoint.defaultAssetLabel || ''}
                        onChange={(e) =>
                          updateSelectedPoint({ defaultAssetLabel: e.target.value })
                        }
                        className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400">Facing Angle (°)</label>
                        <input
                          type="number"
                          step={45}
                          value={selectedPoint.rotationDeg || 0}
                          onChange={(e) =>
                            updateSelectedPoint({
                              rotationDeg: ((Number(e.target.value) % 360) + 360) % 360,
                              arcFacingDeg: ((Number(e.target.value) % 360) + 360) % 360
                            })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-amber-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400">Cover Rating</label>
                        <select
                          value={selectedPoint.assignedProperties?.coverRating || 'half_cover'}
                          onChange={(e) =>
                            updateSelectedPoint({
                              assignedProperties: {
                                ...selectedPoint.assignedProperties,
                                coverRating: e.target.value as any
                              }
                            })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-200"
                        >
                          <option value="none">None</option>
                          <option value="quarter_cover">Quarter Cover</option>
                          <option value="half_cover">Half Cover (+2)</option>
                          <option value="three_quarters">3/4 Cover (+5)</option>
                          <option value="full_cover">Full Cover</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] text-slate-400">Hack / Disarm DC</label>
                        <input
                          type="number"
                          value={selectedPoint.assignedProperties?.hackDc ?? 14}
                          onChange={(e) =>
                            updateSelectedPoint({
                              assignedProperties: {
                                ...selectedPoint.assignedProperties,
                                hackDc: Number(e.target.value) || 14,
                                disarmDc: Number(e.target.value) || 14
                              }
                            })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400">Breach HP</label>
                        <input
                          type="number"
                          value={selectedPoint.assignedProperties?.breachHp ?? 50}
                          onChange={(e) =>
                            updateSelectedPoint({
                              assignedProperties: {
                                ...selectedPoint.assignedProperties,
                                breachHp: Number(e.target.value) || 50
                              }
                            })
                          }
                          className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-emerald-300"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : selectedAsset ? (
              <div className="space-y-2 text-xs font-mono">
                <div>
                  <label className="block text-[10px] text-slate-400">Fixed Asset Label</label>
                  <input
                    type="text"
                    value={selectedAsset.label}
                    onChange={(e) => updateSelectedAsset({ label: e.target.value })}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white"
                  />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div>
                    <label className="block text-[10px] text-slate-400">W Cells</label>
                    <input
                      type="number"
                      min={1}
                      max={8}
                      value={selectedAsset.widthCells}
                      onChange={(e) =>
                        updateSelectedAsset({ widthCells: Math.max(1, Number(e.target.value) || 1) })
                      }
                      className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400">H Cells</label>
                    <input
                      type="number"
                      min={1}
                      max={8}
                      value={selectedAsset.heightCells}
                      onChange={(e) =>
                        updateSelectedAsset({ heightCells: Math.max(1, Number(e.target.value) || 1) })
                      }
                      className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400">Rot (°)</label>
                    <input
                      type="number"
                      step={90}
                      value={selectedAsset.rotationDeg}
                      onChange={(e) =>
                        updateSelectedAsset({
                          rotationDeg: ((Number(e.target.value) % 360) + 360) % 360
                        })
                      }
                      className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-amber-300"
                    />
                  </div>
                </div>
                <label className="flex items-center space-x-2 text-[11px] text-slate-300 pt-1">
                  <input
                    type="checkbox"
                    checked={Boolean(selectedAsset.keepUpright)}
                    onChange={(e) => updateSelectedAsset({ keepUpright: e.target.checked })}
                  />
                  <span>Keep Upright When Chunk Rotates/Flips</span>
                </label>
              </div>
            ) : (
              <div className="text-[11px] font-mono text-slate-400 py-2">
                Click any green Perimeter Socket, cyan Hardpoint Diamond, or Placed Asset on the grid to inspect and configure its properties.
              </div>
            )}
          </div>

          {/* Section 2: All Construction Points List */}
          <div className="p-3 rounded-lg bg-slate-950/90 border border-slate-800 space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
              Blueprint Construction Points ({workingChunk.constructionPoints.length})
            </div>
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {workingChunk.constructionPoints.map((cp: any) => (
                <div
                  key={cp.id}
                  onClick={() => {
                    setSelectedPointId(cp.id);
                    setSelectedAssetId(null);
                  }}
                  className={`flex items-center justify-between px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${
                    selectedPointId === cp.id
                      ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/50'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">{cp.label}</span>
                  <span
                    className={`text-[9px] px-1 rounded ${
                      cp.kind === 'perimeter_socket'
                        ? 'bg-emerald-950 text-emerald-300'
                        : 'bg-cyan-950 text-cyan-300'
                    }`}
                  >
                    {cp.kind === 'perimeter_socket' ? cp.edge : cp.slotCategory}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Default Adjustable Chunk Settings */}
          <div className="p-3 rounded-lg bg-slate-950/90 border border-slate-800 space-y-2.5 text-xs font-mono">
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
              Default Adjustable Chunk Properties
            </div>
            <div>
              <label className="block text-[10px] text-slate-400">Default Power State</label>
              <select
                value={workingChunk.defaultSettings.powerState}
                onChange={(e) =>
                  setWorkingChunk((prev: any) => ({
                    ...prev,
                    defaultSettings: {
                      ...prev.defaultSettings,
                      powerState: e.target.value as any
                    }
                  }))
                }
                className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-200"
              >
                {CHUNK_POWER_STATES.map((ps) => (
                  <option key={ps} value={ps}>
                    {ps.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400">
                Default Security Tier (LV {workingChunk.defaultSettings.securityTier})
              </label>
              <input
                type="range"
                min={1}
                max={5}
                value={workingChunk.defaultSettings.securityTier}
                onChange={(e) =>
                  setWorkingChunk((prev: any) => ({
                    ...prev,
                    defaultSettings: {
                      ...prev.defaultSettings,
                      securityTier: Number(e.target.value)
                    }
                  }))
                }
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] text-slate-400">Condition</label>
                <select
                  value={workingChunk.defaultSettings.conditionState}
                  onChange={(e) =>
                    setWorkingChunk((prev: any) => ({
                      ...prev,
                      defaultSettings: {
                        ...prev.defaultSettings,
                        conditionState: e.target.value as any
                      }
                    }))
                  }
                  className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-200"
                >
                  {CHUNK_CONDITION_STATES.map((cs) => (
                    <option key={cs} value={cs}>
                      {cs}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Biome Theme</label>
                <select
                  value={workingChunk.defaultSettings.biomeThemeOverride}
                  onChange={(e) =>
                    setWorkingChunk((prev: any) => ({
                      ...prev,
                      defaultSettings: {
                        ...prev.defaultSettings,
                        biomeThemeOverride: e.target.value
                      }
                    }))
                  }
                  className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-200"
                >
                  {CHUNK_BIOME_THEMES.map((bt) => (
                    <option key={bt} value={bt}>
                      {bt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
</>
);
