import React from 'react';
import type { AssetUnit, AssetCategory, StageZLayerName } from '../../../../schemas/assetUnitSchema';
import { ASSET_CATEGORIES, STAGE_Z_LAYERS } from '../../../../schemas/assetUnitSchema';
import { CollisionHullEditor } from '../CollisionHullEditor';
import { resolveAssetTexture } from '../../../../engine/assets/assetVisualFallbacks';

export interface AssetGeometryTabProps {
  activeTab: 'general' | 'collision';
  form: AssetUnit;
  setForm: React.Dispatch<React.SetStateAction<AssetUnit>>;
}

export const AssetGeometryTab: React.FC<AssetGeometryTabProps> = ({ activeTab, form, setForm }) => (
  <>
          {activeTab === 'general' && (
            <div className="space-y-4 max-w-xl">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Asset Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as AssetCategory })}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 capitalize"
                  >
                    {ASSET_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat.replace('_', ' ')}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Tree Path (Folder Hierarchy)</label>
                <input
                  type="text"
                  value={form.tree_path.join(' / ')}
                  onChange={(e) => setForm({
                    ...form,
                    tree_path: e.target.value.split(/[\/\>]/).map(s => s.trim()).filter(Boolean)
                  })}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={form.tags.join(', ')}
                  onChange={(e) => setForm({
                    ...form,
                    tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                  })}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Width (Cells)</label>
                  <input
                    type="number"
                    min="1"
                    value={form.dimensions[0]}
                    onChange={(e) => setForm({
                      ...form,
                      dimensions: [Math.max(1, parseInt(e.target.value, 10) || 1), form.dimensions[1]]
                    })}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">Height (Cells)</label>
                  <input
                    type="number"
                    min="1"
                    value={form.dimensions[1]}
                    onChange={(e) => setForm({
                      ...form,
                      dimensions: [form.dimensions[0], Math.max(1, parseInt(e.target.value, 10) || 1)]
                    })}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Z-Index Layer</label>
                <select
                  value={form.vtt_properties.z_index_layer}
                  onChange={(e) => setForm({
                    ...form,
                    vtt_properties: {
                      ...form.vtt_properties,
                      z_index_layer: e.target.value as StageZLayerName
                    }
                  })}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1.5 text-slate-200 capitalize"
                >
                  {STAGE_Z_LAYERS.map((z) => (
                    <option key={z} value={z}>{z.replace('_', ' ')}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
          {activeTab === 'collision' && (
            <div className="space-y-4">
              <div className="flex items-center space-x-6">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.vtt_properties.blocks_movement}
                    onChange={(e) => setForm({
                      ...form,
                      vtt_properties: { ...form.vtt_properties, blocks_movement: e.target.checked }
                    })}
                    className="rounded border-slate-700 bg-slate-950 text-cyan-500"
                  />
                  <span>Blocks Movement (Physical Impassable)</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.vtt_properties.blocks_vision}
                    onChange={(e) => setForm({
                      ...form,
                      vtt_properties: { ...form.vtt_properties, blocks_vision: e.target.checked }
                    })}
                    className="rounded border-slate-700 bg-slate-950 text-cyan-500"
                  />
                  <span>Blocks Vision (Generates LoS Wall)</span>
                </label>
              </div>

              <CollisionHullEditor
                imageUrl={resolveAssetTexture(form)}
                points={form.vtt_properties.customCollisionPolygon || [[0, 0], [1, 0], [1, 1], [0, 1]]}
                onChange={(points) => setForm({
                  ...form,
                  vtt_properties: { ...form.vtt_properties, customCollisionPolygon: points }
                })}
              />
            </div>
          )}
  </>
);
