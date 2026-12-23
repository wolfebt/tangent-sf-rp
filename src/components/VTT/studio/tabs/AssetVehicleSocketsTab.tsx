import React from 'react';
import type {
  AssetUnit,
  SurfaceMaterialType,
  CoverRating
} from '../../../../schemas/assetUnitSchema';
import {
  SURFACE_MATERIALS,
  COVER_RATINGS
} from '../../../../schemas/assetUnitSchema';
import { PassengerNodePlacer } from '../PassengerNodePlacer';
import { resolveAssetTexture } from '../../../../engine/assets/assetVisualFallbacks';

export interface AssetVehicleSocketsTabProps {
  activeTab: string;
  form: AssetUnit;
  setForm: React.Dispatch<React.SetStateAction<AssetUnit>>;
}

export const AssetVehicleSocketsTab: React.FC<AssetVehicleSocketsTabProps> = ({
  activeTab,
  form,
  setForm
}) => (
  <>
          {activeTab === 'mechanics' && (
            <div className="space-y-4 max-w-2xl">
              {form.category === 'terrain_brush' && (
                <div className="space-y-3 bg-slate-950 p-4 rounded border border-slate-800">
                  <h3 className="text-cyan-400 font-bold uppercase text-[11px]">Terrain Properties</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Surface Material</label>
                      <select
                        value={form.vtt_properties.terrain?.material || 'metal_deck'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            terrain: {
                              movementCost: form.vtt_properties.terrain?.movementCost ?? 1,
                              slipperyFriction: form.vtt_properties.terrain?.slipperyFriction ?? 1,
                              footstepSfxCategory: form.vtt_properties.terrain?.footstepSfxCategory ?? 'footstep_metal',
                              elevationOffsetFt: form.vtt_properties.terrain?.elevationOffsetFt,
                              material: e.target.value as SurfaceMaterialType
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200 capitalize"
                      >
                        {SURFACE_MATERIALS.map((mat) => (
                          <option key={mat} value={mat}>{mat.replace(/_/g, ' ')}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Movement Cost Multiplier</label>
                      <input
                        type="number"
                        step="0.25"
                        min={0}
                        value={form.vtt_properties.terrain?.movementCost ?? 1}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            terrain: {
                              material: form.vtt_properties.terrain?.material || 'metal_deck',
                              slipperyFriction: form.vtt_properties.terrain?.slipperyFriction ?? 1,
                              footstepSfxCategory: form.vtt_properties.terrain?.footstepSfxCategory ?? 'footstep_metal',
                              elevationOffsetFt: form.vtt_properties.terrain?.elevationOffsetFt,
                              movementCost: Math.max(0, Number(e.target.value) || 0)
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Traction / Friction (0-2)</label>
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        max={2}
                        value={form.vtt_properties.terrain?.slipperyFriction ?? 1}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            terrain: {
                              material: form.vtt_properties.terrain?.material || 'metal_deck',
                              movementCost: form.vtt_properties.terrain?.movementCost ?? 1,
                              footstepSfxCategory: form.vtt_properties.terrain?.footstepSfxCategory ?? 'footstep_metal',
                              elevationOffsetFt: form.vtt_properties.terrain?.elevationOffsetFt,
                              slipperyFriction: Math.max(0, Math.min(2, Number(e.target.value) || 0))
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Footstep Audio Tag</label>
                      <input
                        type="text"
                        value={form.vtt_properties.terrain?.footstepSfxCategory ?? 'footstep_metal'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            terrain: {
                              material: form.vtt_properties.terrain?.material || 'metal_deck',
                              movementCost: form.vtt_properties.terrain?.movementCost ?? 1,
                              slipperyFriction: form.vtt_properties.terrain?.slipperyFriction ?? 1,
                              elevationOffsetFt: form.vtt_properties.terrain?.elevationOffsetFt,
                              footstepSfxCategory: e.target.value
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Elevation Offset (ft)</label>
                      <input
                        type="number"
                        step="5"
                        value={form.vtt_properties.terrain?.elevationOffsetFt ?? 0}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            terrain: {
                              material: form.vtt_properties.terrain?.material || 'metal_deck',
                              movementCost: form.vtt_properties.terrain?.movementCost ?? 1,
                              slipperyFriction: form.vtt_properties.terrain?.slipperyFriction ?? 1,
                              footstepSfxCategory: form.vtt_properties.terrain?.footstepSfxCategory ?? 'footstep_metal',
                              elevationOffsetFt: Number(e.target.value) || 0
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                  </div>
                </div>
              )}

              {form.category === 'doodad' && (
                <div className="space-y-3 bg-slate-950 p-4 rounded border border-slate-800">
                  <h3 className="text-cyan-400 font-bold uppercase text-[11px]">Prop Cover, Durability & Container</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Cover Rating</label>
                      <select
                        value={form.vtt_properties.doodad?.cover || 'none'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            doodad: {
                              ...form.vtt_properties.doodad,
                              cover: e.target.value as CoverRating,
                              isDestructible: form.vtt_properties.doodad?.isDestructible ?? false,
                              isContainer: form.vtt_properties.doodad?.isContainer ?? false
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200 capitalize"
                      >
                        {COVER_RATINGS.map((cov) => (
                          <option key={cov} value={cov}>{cov.replace(/_/g, ' ')}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Break / Force DC</label>
                      <input
                        type="number"
                        min={0}
                        value={form.vtt_properties.doodad?.breakDc ?? 15}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            doodad: {
                              ...form.vtt_properties.doodad,
                              cover: form.vtt_properties.doodad?.cover || 'none',
                              isDestructible: form.vtt_properties.doodad?.isDestructible ?? false,
                              isContainer: form.vtt_properties.doodad?.isContainer ?? false,
                              breakDc: Number(e.target.value) || 0
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-1">
                    <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.vtt_properties.doodad?.isDestructible ?? false}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            doodad: {
                              ...form.vtt_properties.doodad,
                              cover: form.vtt_properties.doodad?.cover || 'none',
                              isDestructible: e.target.checked,
                              isContainer: form.vtt_properties.doodad?.isContainer ?? false,
                              structureHp: form.vtt_properties.doodad?.structureHp ?? 25
                            }
                          }
                        })}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                      />
                      <span>Destructible Prop</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.vtt_properties.doodad?.isContainer ?? false}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            doodad: {
                              ...form.vtt_properties.doodad,
                              cover: form.vtt_properties.doodad?.cover || 'none',
                              isDestructible: form.vtt_properties.doodad?.isDestructible ?? false,
                              isContainer: e.target.checked
                            }
                          }
                        })}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                      />
                      <span>Lootable Container</span>
                    </label>
                  </div>
                  {form.vtt_properties.doodad?.isDestructible && (
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Structure HP</label>
                        <input
                          type="number"
                          min={1}
                          value={form.vtt_properties.doodad?.structureHp ?? 25}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              doodad: {
                                ...form.vtt_properties.doodad,
                                cover: form.vtt_properties.doodad?.cover || 'none',
                                isDestructible: true,
                                isContainer: form.vtt_properties.doodad?.isContainer ?? false,
                                structureHp: Math.max(1, Number(e.target.value) || 1)
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Kinetic DR</label>
                        <input
                          type="number"
                          min={0}
                          value={form.vtt_properties.doodad?.armorDr?.kinetic ?? 0}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              doodad: {
                                ...form.vtt_properties.doodad,
                                cover: form.vtt_properties.doodad?.cover || 'none',
                                isDestructible: true,
                                isContainer: form.vtt_properties.doodad?.isContainer ?? false,
                                armorDr: {
                                  kinetic: Math.max(0, Number(e.target.value) || 0),
                                  energy: form.vtt_properties.doodad?.armorDr?.energy ?? 0
                                }
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Energy DR</label>
                        <input
                          type="number"
                          min={0}
                          value={form.vtt_properties.doodad?.armorDr?.energy ?? 0}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              doodad: {
                                ...form.vtt_properties.doodad,
                                cover: form.vtt_properties.doodad?.cover || 'none',
                                isDestructible: true,
                                isContainer: form.vtt_properties.doodad?.isContainer ?? false,
                                armorDr: {
                                  kinetic: form.vtt_properties.doodad?.armorDr?.kinetic ?? 0,
                                  energy: Math.max(0, Number(e.target.value) || 0)
                                }
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                    </div>
                  )}
                  {form.vtt_properties.doodad?.isContainer && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                      <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-300">
                        <input
                          type="checkbox"
                          checked={form.vtt_properties.doodad?.containerDetails?.isLocked ?? false}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              doodad: {
                                ...form.vtt_properties.doodad,
                                cover: form.vtt_properties.doodad?.cover || 'none',
                                isDestructible: form.vtt_properties.doodad?.isDestructible ?? false,
                                isContainer: true,
                                containerDetails: {
                                  ...form.vtt_properties.doodad?.containerDetails,
                                  isLocked: e.target.checked
                                }
                              }
                            }
                          })}
                          className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                        />
                        <span>Container Locked</span>
                      </label>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Lock Type</label>
                        <select
                          value={form.vtt_properties.doodad?.containerDetails?.lockType || 'electronic'}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              doodad: {
                                ...form.vtt_properties.doodad,
                                cover: form.vtt_properties.doodad?.cover || 'none',
                                isDestructible: form.vtt_properties.doodad?.isDestructible ?? false,
                                isContainer: true,
                                containerDetails: {
                                  isLocked: form.vtt_properties.doodad?.containerDetails?.isLocked ?? true,
                                  hackDc: form.vtt_properties.doodad?.containerDetails?.hackDc,
                                  lootTableId: form.vtt_properties.doodad?.containerDetails?.lootTableId,
                                  lockType: e.target.value as 'physical' | 'electronic' | 'biometric'
                                }
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 capitalize"
                        >
                          {(['physical', 'electronic', 'biometric'] as const).map((lt) => (
                            <option key={lt} value={lt}>{lt}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Hack / Pick DC</label>
                        <input
                          type="number"
                          value={form.vtt_properties.doodad?.containerDetails?.hackDc ?? 14}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              doodad: {
                                ...form.vtt_properties.doodad,
                                cover: form.vtt_properties.doodad?.cover || 'none',
                                isDestructible: form.vtt_properties.doodad?.isDestructible ?? false,
                                isContainer: true,
                                containerDetails: {
                                  isLocked: form.vtt_properties.doodad?.containerDetails?.isLocked ?? true,
                                  lockType: form.vtt_properties.doodad?.containerDetails?.lockType,
                                  lootTableId: form.vtt_properties.doodad?.containerDetails?.lootTableId,
                                  hackDc: Number(e.target.value) || 0
                                }
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Loot Table ID</label>
                        <input
                          type="text"
                          placeholder="e.g. syndicate_cache_t2"
                          value={form.vtt_properties.doodad?.containerDetails?.lootTableId || ''}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              doodad: {
                                ...form.vtt_properties.doodad,
                                cover: form.vtt_properties.doodad?.cover || 'none',
                                isDestructible: form.vtt_properties.doodad?.isDestructible ?? false,
                                isContainer: true,
                                containerDetails: {
                                  isLocked: form.vtt_properties.doodad?.containerDetails?.isLocked ?? false,
                                  lockType: form.vtt_properties.doodad?.containerDetails?.lockType,
                                  hackDc: form.vtt_properties.doodad?.containerDetails?.hackDc,
                                  lootTableId: e.target.value
                                }
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {form.category === 'wall_portal' && (
                <div className="space-y-3 bg-slate-950 p-4 rounded border border-slate-800">
                  <h3 className="text-cyan-400 font-bold uppercase text-[11px]">Wall & Portal Architecture</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Wall Composition</label>
                      <select
                        value={form.vtt_properties.wallPortal?.wallType || 'solid_titanium'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            wallPortal: {
                              isDoor: form.vtt_properties.wallPortal?.isDoor ?? false,
                              blocksLight: form.vtt_properties.wallPortal?.blocksLight ?? true,
                              blocksSensors: form.vtt_properties.wallPortal?.blocksSensors ?? true,
                              blocksMovement: form.vtt_properties.wallPortal?.blocksMovement ?? true,
                              soundMuffleFactor: form.vtt_properties.wallPortal?.soundMuffleFactor ?? 0.8,
                              doorType: form.vtt_properties.wallPortal?.doorType,
                              doorState: form.vtt_properties.wallPortal?.doorState,
                              wallType: e.target.value as 'solid_titanium' | 'blast_bulkhead' | 'reinforced_glass' | 'energy_shield' | 'mesh_grate'
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200 capitalize"
                      >
                        {(['solid_titanium', 'blast_bulkhead', 'reinforced_glass', 'energy_shield', 'mesh_grate'] as const).map((wt) => (
                          <option key={wt} value={wt}>{wt.replace(/_/g, ' ')}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Sound Muffle Factor (0-1)</label>
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        max={1}
                        value={form.vtt_properties.wallPortal?.soundMuffleFactor ?? 0.8}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            wallPortal: {
                              wallType: form.vtt_properties.wallPortal?.wallType || 'solid_titanium',
                              isDoor: form.vtt_properties.wallPortal?.isDoor ?? false,
                              blocksLight: form.vtt_properties.wallPortal?.blocksLight ?? true,
                              blocksSensors: form.vtt_properties.wallPortal?.blocksSensors ?? true,
                              blocksMovement: form.vtt_properties.wallPortal?.blocksMovement ?? true,
                              doorType: form.vtt_properties.wallPortal?.doorType,
                              doorState: form.vtt_properties.wallPortal?.doorState,
                              soundMuffleFactor: Math.max(0, Math.min(1, Number(e.target.value) || 0))
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-1">
                    <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.vtt_properties.wallPortal?.isDoor ?? false}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            wallPortal: {
                              wallType: form.vtt_properties.wallPortal?.wallType || 'solid_titanium',
                              blocksLight: form.vtt_properties.wallPortal?.blocksLight ?? true,
                              blocksSensors: form.vtt_properties.wallPortal?.blocksSensors ?? true,
                              blocksMovement: form.vtt_properties.wallPortal?.blocksMovement ?? true,
                              soundMuffleFactor: form.vtt_properties.wallPortal?.soundMuffleFactor ?? 0.8,
                              doorType: form.vtt_properties.wallPortal?.doorType || 'sliding',
                              doorState: form.vtt_properties.wallPortal?.doorState || 'closed',
                              isDoor: e.target.checked
                            }
                          }
                        })}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                      />
                      <span>Operable Portal / Door</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.vtt_properties.wallPortal?.blocksLight ?? true}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            wallPortal: {
                              wallType: form.vtt_properties.wallPortal?.wallType || 'solid_titanium',
                              isDoor: form.vtt_properties.wallPortal?.isDoor ?? false,
                              blocksSensors: form.vtt_properties.wallPortal?.blocksSensors ?? true,
                              blocksMovement: form.vtt_properties.wallPortal?.blocksMovement ?? true,
                              soundMuffleFactor: form.vtt_properties.wallPortal?.soundMuffleFactor ?? 0.8,
                              doorType: form.vtt_properties.wallPortal?.doorType,
                              doorState: form.vtt_properties.wallPortal?.doorState,
                              blocksLight: e.target.checked
                            }
                          }
                        })}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                      />
                      <span>Blocks Light</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-200">
                      <input
                        type="checkbox"
                        checked={form.vtt_properties.wallPortal?.blocksSensors ?? true}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            wallPortal: {
                              wallType: form.vtt_properties.wallPortal?.wallType || 'solid_titanium',
                              isDoor: form.vtt_properties.wallPortal?.isDoor ?? false,
                              blocksLight: form.vtt_properties.wallPortal?.blocksLight ?? true,
                              blocksMovement: form.vtt_properties.wallPortal?.blocksMovement ?? true,
                              soundMuffleFactor: form.vtt_properties.wallPortal?.soundMuffleFactor ?? 0.8,
                              doorType: form.vtt_properties.wallPortal?.doorType,
                              doorState: form.vtt_properties.wallPortal?.doorState,
                              blocksSensors: e.target.checked
                            }
                          }
                        })}
                        className="rounded border-slate-700 bg-slate-900 text-cyan-500"
                      />
                      <span>Blocks Sensors</span>
                    </label>
                  </div>
                  {form.vtt_properties.wallPortal?.isDoor && (
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Door Mechanism</label>
                        <select
                          value={form.vtt_properties.wallPortal?.doorType || 'sliding'}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              wallPortal: {
                                ...form.vtt_properties.wallPortal!,
                                doorType: e.target.value as 'sliding' | 'swinging' | 'iris' | 'portcullis'
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 capitalize"
                        >
                          {(['sliding', 'swinging', 'iris', 'portcullis'] as const).map((dt) => (
                            <option key={dt} value={dt}>{dt}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Initial State</label>
                        <select
                          value={form.vtt_properties.wallPortal?.doorState || 'closed'}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              wallPortal: {
                                ...form.vtt_properties.wallPortal!,
                                doorState: e.target.value as 'open' | 'closed' | 'locked' | 'jammed'
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 capitalize"
                        >
                          {(['open', 'closed', 'locked', 'jammed'] as const).map((ds) => (
                            <option key={ds} value={ds}>{ds}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {form.category === 'hazard' && (
                <div className="space-y-3 bg-slate-950 p-4 rounded border border-slate-800">
                  <h3 className="text-cyan-400 font-bold uppercase text-[11px]">Hazard Parameters</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Hazard Class</label>
                      <select
                        value={form.vtt_properties.hazard?.hazardType || 'plasma_leak'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            hazard: {
                              damageFormula: form.vtt_properties.hazard?.damageFormula || '2d10+4 plasma',
                              triggerTiming: form.vtt_properties.hazard?.triggerTiming || 'on_enter',
                              saveDc: form.vtt_properties.hazard?.saveDc,
                              particlePreset: form.vtt_properties.hazard?.particlePreset,
                              hazardType: e.target.value as 'thermal_fire' | 'acid_corrosive' | 'plasma_leak' | 'radiation_leak' | 'biohazard_spore' | 'vacuum'
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200 capitalize"
                      >
                        {(['thermal_fire', 'acid_corrosive', 'plasma_leak', 'radiation_leak', 'biohazard_spore', 'vacuum'] as const).map((ht) => (
                          <option key={ht} value={ht}>{ht.replace(/_/g, ' ')}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Trigger Timing</label>
                      <select
                        value={form.vtt_properties.hazard?.triggerTiming || 'on_enter'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            hazard: {
                              hazardType: form.vtt_properties.hazard?.hazardType || 'plasma_leak',
                              damageFormula: form.vtt_properties.hazard?.damageFormula || '2d10+4 plasma',
                              saveDc: form.vtt_properties.hazard?.saveDc,
                              particlePreset: form.vtt_properties.hazard?.particlePreset,
                              triggerTiming: e.target.value as 'on_enter' | 'on_turn_start' | 'on_turn_end' | 'continuous'
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200 capitalize"
                      >
                        {(['on_enter', 'on_turn_start', 'on_turn_end', 'continuous'] as const).map((tt) => (
                          <option key={tt} value={tt}>{tt.replace(/_/g, ' ')}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Damage Formula</label>
                      <input
                        type="text"
                        value={form.vtt_properties.hazard?.damageFormula || '2d10+4 plasma'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            hazard: {
                              hazardType: form.vtt_properties.hazard?.hazardType || 'plasma_leak',
                              damageFormula: e.target.value,
                              triggerTiming: form.vtt_properties.hazard?.triggerTiming || 'on_enter',
                              saveDc: form.vtt_properties.hazard?.saveDc,
                              particlePreset: form.vtt_properties.hazard?.particlePreset
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Particle Preset</label>
                      <input
                        type="text"
                        placeholder="e.g. sparks_cyan, toxic_mist"
                        value={form.vtt_properties.hazard?.particlePreset || ''}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            hazard: {
                              hazardType: form.vtt_properties.hazard?.hazardType || 'plasma_leak',
                              damageFormula: form.vtt_properties.hazard?.damageFormula || '2d10+4 plasma',
                              triggerTiming: form.vtt_properties.hazard?.triggerTiming || 'on_enter',
                              saveDc: form.vtt_properties.hazard?.saveDc,
                              particlePreset: e.target.value
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                  </div>
                </div>
              )}

              {form.category === 'vehicle' && (
                <div className="space-y-4">
                  <div className="space-y-3 bg-slate-950 p-4 rounded border border-slate-800">
                    <h3 className="text-cyan-400 font-bold uppercase text-[11px]">Vehicle Hull & Kinematics</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Structure Max HP</label>
                        <input
                          type="number"
                          min={1}
                          value={form.vtt_properties.vehicleHull?.structureMaxHp ?? 100}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              vehicleHull: {
                                hullDr: form.vtt_properties.vehicleHull?.hullDr || { kinetic: 10, energy: 8 },
                                speedMph: form.vtt_properties.vehicleHull?.speedMph ?? 60,
                                handlingModifier: form.vtt_properties.vehicleHull?.handlingModifier ?? 0,
                                passengerNodes: form.vtt_properties.vehicleHull?.passengerNodes || [],
                                hardpointSockets: form.vtt_properties.vehicleHull?.hardpointSockets || [],
                                structureMaxHp: Math.max(1, Number(e.target.value) || 1)
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Hull Kinetic DR</label>
                        <input
                          type="number"
                          min={0}
                          value={form.vtt_properties.vehicleHull?.hullDr?.kinetic ?? 10}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              vehicleHull: {
                                structureMaxHp: form.vtt_properties.vehicleHull?.structureMaxHp ?? 100,
                                speedMph: form.vtt_properties.vehicleHull?.speedMph ?? 60,
                                handlingModifier: form.vtt_properties.vehicleHull?.handlingModifier ?? 0,
                                passengerNodes: form.vtt_properties.vehicleHull?.passengerNodes || [],
                                hardpointSockets: form.vtt_properties.vehicleHull?.hardpointSockets || [],
                                hullDr: {
                                  kinetic: Math.max(0, Number(e.target.value) || 0),
                                  energy: form.vtt_properties.vehicleHull?.hullDr?.energy ?? 8
                                }
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Hull Energy DR</label>
                        <input
                          type="number"
                          min={0}
                          value={form.vtt_properties.vehicleHull?.hullDr?.energy ?? 8}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              vehicleHull: {
                                structureMaxHp: form.vtt_properties.vehicleHull?.structureMaxHp ?? 100,
                                speedMph: form.vtt_properties.vehicleHull?.speedMph ?? 60,
                                handlingModifier: form.vtt_properties.vehicleHull?.handlingModifier ?? 0,
                                passengerNodes: form.vtt_properties.vehicleHull?.passengerNodes || [],
                                hardpointSockets: form.vtt_properties.vehicleHull?.hardpointSockets || [],
                                hullDr: {
                                  kinetic: form.vtt_properties.vehicleHull?.hullDr?.kinetic ?? 10,
                                  energy: Math.max(0, Number(e.target.value) || 0)
                                }
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Top Speed (mph)</label>
                        <input
                          type="number"
                          min={0}
                          value={form.vtt_properties.vehicleHull?.speedMph ?? 60}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              vehicleHull: {
                                structureMaxHp: form.vtt_properties.vehicleHull?.structureMaxHp ?? 100,
                                hullDr: form.vtt_properties.vehicleHull?.hullDr || { kinetic: 10, energy: 8 },
                                handlingModifier: form.vtt_properties.vehicleHull?.handlingModifier ?? 0,
                                passengerNodes: form.vtt_properties.vehicleHull?.passengerNodes || [],
                                hardpointSockets: form.vtt_properties.vehicleHull?.hardpointSockets || [],
                                speedMph: Math.max(0, Number(e.target.value) || 0)
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">Handling Modifier</label>
                        <input
                          type="number"
                          value={form.vtt_properties.vehicleHull?.handlingModifier ?? 0}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              vehicleHull: {
                                structureMaxHp: form.vtt_properties.vehicleHull?.structureMaxHp ?? 100,
                                hullDr: form.vtt_properties.vehicleHull?.hullDr || { kinetic: 10, energy: 8 },
                                speedMph: form.vtt_properties.vehicleHull?.speedMph ?? 60,
                                passengerNodes: form.vtt_properties.vehicleHull?.passengerNodes || [],
                                hardpointSockets: form.vtt_properties.vehicleHull?.hardpointSockets || [],
                                handlingModifier: Number(e.target.value) || 0
                              }
                            }
                          })}
                          className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                    </div>
                  </div>
                  <PassengerNodePlacer
                    imageUrl={resolveAssetTexture(form)}
                    dimensions={form.dimensions}
                    passengerNodes={form.vtt_properties.vehicleHull?.passengerNodes || []}
                    hardpointSockets={form.vtt_properties.vehicleHull?.hardpointSockets || []}
                    onChangePassengers={(passengerNodes) => setForm({
                      ...form,
                      vtt_properties: {
                        ...form.vtt_properties,
                        vehicleHull: {
                          structureMaxHp: form.vtt_properties.vehicleHull?.structureMaxHp ?? 100,
                          hullDr: form.vtt_properties.vehicleHull?.hullDr || { kinetic: 10, energy: 8 },
                          speedMph: form.vtt_properties.vehicleHull?.speedMph ?? 60,
                          handlingModifier: form.vtt_properties.vehicleHull?.handlingModifier ?? 0,
                          hardpointSockets: form.vtt_properties.vehicleHull?.hardpointSockets || [],
                          passengerNodes
                        }
                      }
                    })}
                    onChangeHardpoints={(hardpointSockets) => setForm({
                      ...form,
                      vtt_properties: {
                        ...form.vtt_properties,
                        vehicleHull: {
                          structureMaxHp: form.vtt_properties.vehicleHull?.structureMaxHp ?? 100,
                          hullDr: form.vtt_properties.vehicleHull?.hullDr || { kinetic: 10, energy: 8 },
                          speedMph: form.vtt_properties.vehicleHull?.speedMph ?? 60,
                          handlingModifier: form.vtt_properties.vehicleHull?.handlingModifier ?? 0,
                          passengerNodes: form.vtt_properties.vehicleHull?.passengerNodes || [],
                          hardpointSockets
                        }
                      }
                    })}
                  />
                </div>
              )}

              {(form.category === 'token' || form.category === 'creature') && (
                <div className="space-y-3 bg-slate-950 p-4 rounded border border-slate-800">
                  <h3 className="text-cyan-400 font-bold uppercase text-[11px]">Entity Token & Vision Profile</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Size Category</label>
                      <select
                        value={form.vtt_properties.tokenEntity?.sizeCategory || 'Medium'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            tokenEntity: {
                              visionCone: form.vtt_properties.tokenEntity?.visionCone || { type: 'standard', rangeFt: 60, arcDegrees: 360 },
                              disposition: form.vtt_properties.tokenEntity?.disposition || 'neutral',
                              dbmId: form.vtt_properties.tokenEntity?.dbmId,
                              standeeElevationHeight3d: form.vtt_properties.tokenEntity?.standeeElevationHeight3d,
                              sizeCategory: e.target.value as 'Fine' | 'Small' | 'Medium' | 'Large' | 'Huge' | 'Gargantuan' | 'Colossal'
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      >
                        {(['Fine', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan', 'Colossal'] as const).map((sz) => (
                          <option key={sz} value={sz}>{sz}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Default Disposition</label>
                      <select
                        value={form.vtt_properties.tokenEntity?.disposition || 'neutral'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            tokenEntity: {
                              sizeCategory: form.vtt_properties.tokenEntity?.sizeCategory || 'Medium',
                              visionCone: form.vtt_properties.tokenEntity?.visionCone || { type: 'standard', rangeFt: 60, arcDegrees: 360 },
                              dbmId: form.vtt_properties.tokenEntity?.dbmId,
                              standeeElevationHeight3d: form.vtt_properties.tokenEntity?.standeeElevationHeight3d,
                              disposition: e.target.value as 'friendly' | 'neutral' | 'hostile' | 'secret'
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200 capitalize"
                      >
                        {(['friendly', 'neutral', 'hostile', 'secret'] as const).map((disp) => (
                          <option key={disp} value={disp}>{disp}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Vision Mode</label>
                      <select
                        value={form.vtt_properties.tokenEntity?.visionCone?.type || 'standard'}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            tokenEntity: {
                              sizeCategory: form.vtt_properties.tokenEntity?.sizeCategory || 'Medium',
                              disposition: form.vtt_properties.tokenEntity?.disposition || 'neutral',
                              dbmId: form.vtt_properties.tokenEntity?.dbmId,
                              standeeElevationHeight3d: form.vtt_properties.tokenEntity?.standeeElevationHeight3d,
                              visionCone: {
                                rangeFt: form.vtt_properties.tokenEntity?.visionCone?.rangeFt ?? 60,
                                arcDegrees: form.vtt_properties.tokenEntity?.visionCone?.arcDegrees ?? 360,
                                type: e.target.value as 'standard' | 'darkvision' | 'thermal' | 'omni'
                              }
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200 capitalize"
                      >
                        {(['standard', 'darkvision', 'thermal', 'omni'] as const).map((vm) => (
                          <option key={vm} value={vm}>{vm}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Vision Range (ft) / Arc (°)</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min={0}
                          value={form.vtt_properties.tokenEntity?.visionCone?.rangeFt ?? 60}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              tokenEntity: {
                                sizeCategory: form.vtt_properties.tokenEntity?.sizeCategory || 'Medium',
                                disposition: form.vtt_properties.tokenEntity?.disposition || 'neutral',
                                dbmId: form.vtt_properties.tokenEntity?.dbmId,
                                standeeElevationHeight3d: form.vtt_properties.tokenEntity?.standeeElevationHeight3d,
                                visionCone: {
                                  type: form.vtt_properties.tokenEntity?.visionCone?.type || 'standard',
                                  arcDegrees: form.vtt_properties.tokenEntity?.visionCone?.arcDegrees ?? 360,
                                  rangeFt: Math.max(0, Number(e.target.value) || 0)
                                }
                              }
                            }
                          })}
                          className="w-1/2 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                        <input
                          type="number"
                          min={15}
                          max={360}
                          value={form.vtt_properties.tokenEntity?.visionCone?.arcDegrees ?? 360}
                          onChange={(e) => setForm({
                            ...form,
                            vtt_properties: {
                              ...form.vtt_properties,
                              tokenEntity: {
                                sizeCategory: form.vtt_properties.tokenEntity?.sizeCategory || 'Medium',
                                disposition: form.vtt_properties.tokenEntity?.disposition || 'neutral',
                                dbmId: form.vtt_properties.tokenEntity?.dbmId,
                                standeeElevationHeight3d: form.vtt_properties.tokenEntity?.standeeElevationHeight3d,
                                visionCone: {
                                  type: form.vtt_properties.tokenEntity?.visionCone?.type || 'standard',
                                  rangeFt: form.vtt_properties.tokenEntity?.visionCone?.rangeFt ?? 60,
                                  arcDegrees: Math.max(15, Math.min(360, Number(e.target.value) || 360))
                                }
                              }
                            }
                          })}
                          className="w-1/2 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] text-slate-400 mb-1">Linked Compendium / DBM ID (optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. adversary_syndicate_enforcer"
                        value={form.vtt_properties.tokenEntity?.dbmId || ''}
                        onChange={(e) => setForm({
                          ...form,
                          vtt_properties: {
                            ...form.vtt_properties,
                            tokenEntity: {
                              sizeCategory: form.vtt_properties.tokenEntity?.sizeCategory || 'Medium',
                              disposition: form.vtt_properties.tokenEntity?.disposition || 'neutral',
                              visionCone: form.vtt_properties.tokenEntity?.visionCone || { type: 'standard', rangeFt: 60, arcDegrees: 360 },
                              standeeElevationHeight3d: form.vtt_properties.tokenEntity?.standeeElevationHeight3d,
                              dbmId: e.target.value
                            }
                          }
                        })}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-slate-200"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Collapsible PCG Scatter Rules */}
              <details className="bg-slate-950 p-3 rounded border border-slate-800">
                <summary className="cursor-pointer text-[11px] font-bold uppercase text-emerald-400 select-none">
                  Procedural Scatter & PCG Placement Rules
                </summary>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
                  <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-300">
                    <input
                      type="checkbox"
                      checked={form.scatter_rules?.allow_rotation ?? true}
                      onChange={(e) => setForm({
                        ...form,
                        scatter_rules: {
                          scale_variance: form.scatter_rules?.scale_variance || [0.9, 1.1],
                          avoid_center: form.scatter_rules?.avoid_center ?? false,
                          cluster_affinity: form.scatter_rules?.cluster_affinity ?? false,
                          clearance_radius_cells: form.scatter_rules?.clearance_radius_cells ?? 0,
                          allow_rotation: e.target.checked
                        }
                      })}
                      className="rounded border-slate-700 bg-slate-900 text-emerald-500"
                    />
                    <span>Allow Random Rotation</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-300">
                    <input
                      type="checkbox"
                      checked={form.scatter_rules?.avoid_center ?? false}
                      onChange={(e) => setForm({
                        ...form,
                        scatter_rules: {
                          allow_rotation: form.scatter_rules?.allow_rotation ?? true,
                          scale_variance: form.scatter_rules?.scale_variance || [0.9, 1.1],
                          cluster_affinity: form.scatter_rules?.cluster_affinity ?? false,
                          clearance_radius_cells: form.scatter_rules?.clearance_radius_cells ?? 0,
                          avoid_center: e.target.checked
                        }
                      })}
                      className="rounded border-slate-700 bg-slate-900 text-emerald-500"
                    />
                    <span>Avoid Room Centers</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer text-[11px] text-slate-300">
                    <input
                      type="checkbox"
                      checked={form.scatter_rules?.cluster_affinity ?? false}
                      onChange={(e) => setForm({
                        ...form,
                        scatter_rules: {
                          allow_rotation: form.scatter_rules?.allow_rotation ?? true,
                          scale_variance: form.scatter_rules?.scale_variance || [0.9, 1.1],
                          avoid_center: form.scatter_rules?.avoid_center ?? false,
                          clearance_radius_cells: form.scatter_rules?.clearance_radius_cells ?? 0,
                          cluster_affinity: e.target.checked
                        }
                      })}
                      className="rounded border-slate-700 bg-slate-900 text-emerald-500"
                    />
                    <span>Cluster Affinity</span>
                  </label>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Clearance Radius (cells)</label>
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      value={form.scatter_rules?.clearance_radius_cells ?? 0}
                      onChange={(e) => setForm({
                        ...form,
                        scatter_rules: {
                          allow_rotation: form.scatter_rules?.allow_rotation ?? true,
                          scale_variance: form.scatter_rules?.scale_variance || [0.9, 1.1],
                          avoid_center: form.scatter_rules?.avoid_center ?? false,
                          cluster_affinity: form.scatter_rules?.cluster_affinity ?? false,
                          clearance_radius_cells: Math.max(0, Number(e.target.value) || 0)
                        }
                      })}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
                    />
                  </div>
                </div>
              </details>
            </div>
          )}
  </>
);
