import React from 'react';
import { Paintbrush, Palette, Upload, Sparkles } from 'lucide-react';
import type { AssetUnit } from '../../../../schemas/assetUnitSchema';
import { ShaderTintCustomizer } from '../ShaderTintCustomizer';
import AssetDrawingStudio from '../../../Tactical/studios/AssetDrawingStudio';
import { resolveAssetTexture, TEXTURE_PRESET_LIBRARY } from '../../../../engine/assets/assetVisualFallbacks';
import { uploadAdeImageAsset } from '../../../../services/adeMediaStorageService';
import { auth } from '../../../../firebase';
import { showToast } from '../../../../context/ToastContext';

export interface AssetShaderStatesTabProps {
  activeTab: string;
  form: AssetUnit;
  setForm: React.Dispatch<React.SetStateAction<AssetUnit>>;
  visualsSubTab: 'canvas' | 'shader';
  setVisualsSubTab: React.Dispatch<React.SetStateAction<'canvas' | 'shader'>>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  onSaveAsset: (updated: AssetUnit) => void;
}

export const AssetShaderStatesTab: React.FC<AssetShaderStatesTabProps> = ({
  activeTab,
  form,
  setForm,
  visualsSubTab,
  setVisualsSubTab,
  fileInputRef,
  handleFileUpload,
  onSaveAsset
}) => (
  <>
          {activeTab === 'visuals' && (
            <div className="flex flex-col space-y-4">
              {/* Visual Sub-Mode & Quick Tool Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-slate-950 rounded-lg border border-cyan-900/60">
                <div className="flex items-center space-x-1.5">
                  <button
                    type="button"
                    onClick={() => setVisualsSubTab('canvas')}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-mono font-medium transition-all ${
                      visualsSubTab === 'canvas'
                        ? 'bg-cyan-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <Paintbrush className="w-3.5 h-3.5" />
                    <span>Canvas & Drawing Studio</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setVisualsSubTab('shader')}
                    className={`flex items-center space-x-1.5 px-3 py-1.5 rounded text-xs font-mono font-medium transition-all ${
                      visualsSubTab === 'shader'
                        ? 'bg-cyan-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>Shader & Tint Filters</span>
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-mono text-xs transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Preset Swatches Quick Selector */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span className="font-semibold text-slate-300">Quick Texture & Sprite Presets</span>
                  </span>
                  <span>Click swatch to apply texture</span>
                </div>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {TEXTURE_PRESET_LIBRARY.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setForm(prev => ({
                          ...prev,
                          visuals: {
                            ...prev.visuals,
                            baseTexture: preset.dataUrl,
                            thumbnail: preset.dataUrl
                          }
                        }));
                      }}
                      title={preset.name}
                      className="group relative h-11 rounded border border-slate-700 hover:border-cyan-400 bg-slate-900 p-0.5 overflow-hidden transition-all hover:scale-105"
                    >
                      <img src={preset.dataUrl} alt={preset.name} className="w-full h-full object-contain" />
                      <div className="absolute inset-0 bg-cyan-950/80 opacity-0 group-hover:opacity-100 flex items-center justify-center text-[9px] text-cyan-300 font-bold transition-opacity">
                        Apply
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Visual Studio Viewports */}
              {visualsSubTab === 'canvas' ? (
                <div className="overflow-x-auto pb-2">
                  <AssetDrawingStudio
                    key={form.unit_id}
                    initialImage={resolveAssetTexture(form)}
                    onChange={(dataUrl: string) => {
                      setForm(prev => ({
                        ...prev,
                        visuals: {
                          ...prev.visuals,
                          baseTexture: dataUrl,
                          thumbnail: dataUrl
                        }
                      }));
                    }}
                    onSaveToAsset={async (dataUrl: string) => {
                      let finalUrl = dataUrl;
                      try {
                        const res = await uploadAdeImageAsset(dataUrl, {
                          userId: auth?.currentUser?.uid,
                          assetCategory: form.category === 'token' || form.category === 'creature' ? 'tokens' : 'maps',
                          fileName: `${form.name || form.unit_id}_drawn`
                        });
                        if (res?.url) finalUrl = res.url;
                        if (res?.warning) {
                          showToast({ type: 'warn', title: 'Large Offline Texture', text: res.warning });
                        }
                      } catch (err: any) {
                        showToast({ type: 'warn', title: 'Saved Inline Texture', text: err?.message || 'Fallback to inline image data.' });
                      }
                      const updated = {
                        ...form,
                        visuals: {
                          ...form.visuals,
                          baseTexture: finalUrl,
                          thumbnail: finalUrl
                        }
                      };
                      setForm(updated);
                      onSaveAsset(updated);
                    }}
                    label={`Asset Image Canvas — ${form.name}`}
                    assetType={form.category === 'terrain_brush' ? 'terrain' : 'object'}
                  />
                </div>
              ) : (
                <div className="max-w-md mx-auto py-2">
                  <ShaderTintCustomizer
                    imageUrl={resolveAssetTexture(form)}
                    customization={form.visuals.customization}
                    onChange={(customization) => setForm({
                      ...form,
                      visuals: {
                        ...form.visuals,
                        customization
                      }
                    })}
                  />
                </div>
              )}
            </div>
          )}
  </>
);
