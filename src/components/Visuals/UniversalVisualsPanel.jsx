import React, { useMemo, useRef, useState } from 'react';
import {
  Copy,
  Download,
  Image as ImageIcon,
  Link2,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
  ZoomIn
} from 'lucide-react';
import {
  buildAssetVisualPrompt,
  buildSlotConceptPrompt,
  getVisualSlotsForAsset,
  normalizeAssetVisuals
} from '../../services/assetVisualsSchema';
import { build3dForgeBrief, download3dForgeBrief } from '../../services/forge3dBriefService';
import { uploadAdeImageAsset } from '../../services/adeMediaStorageService';
import { showToast } from '../../context/ToastContext';
import Universal3dTurntable from './Universal3dTurntable';

/**
 * Universal Asset Visuals Studio Panel reused across:
 *   - OmniCortex DBM / AssetStudio (`formData.visuals`)
 *   - Story Foundry ADE Element Forge (`fields.visuals`)
 *   - Persona Folio MediaTab (`media.visuals`)
 *
 * Includes:
 *   1. Descriptive Asset Prompt (editable, HIFI CHROMA / HI-FI SKETCH preset, auto-synthesize, copy, Artist Hub hook)
 *   2. 4-Slot Concept Turnaround Grid (`front`, `back`, `side`, `detail`) tailored to the asset class
 *   3. Interactive Three.js 3D Turntable Preview (`Universal3dTurntable`)
 */
export default function UniversalVisualsPanel({
  sourceSystem = 'OmniCortex',
  categoryKey = '',
  record = {},
  visuals = null,
  onChangeVisuals = null,
  readOnly = false,
  onOpenArtistHub = null,
  hide3dPreview = false
}) {
  const fileInputsRef = useRef({});
  const [urlInputSlot, setUrlInputSlot] = useState(null);
  const [urlDraft, setUrlDraft] = useState('');
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [lightboxUrl, setLightboxUrl] = useState(null);

  const profileDef = useMemo(
    () => getVisualSlotsForAsset(categoryKey, record),
    [categoryKey, record]
  );

  const normalized = useMemo(
    () => normalizeAssetVisuals(visuals || record?.visuals || record?.fields?.visuals, categoryKey, record),
    [visuals, record, categoryKey]
  );

  const emitChange = (patch) => {
    if (readOnly || !onChangeVisuals) return;
    const next = {
      ...normalized,
      ...patch,
      conceptImages: {
        ...normalized.conceptImages,
        ...(patch.conceptImages || {})
      },
      model3d: {
        ...normalized.model3d,
        ...(patch.model3d || {})
      }
    };
    onChangeVisuals(next);
  };

  const handleAutoSynthesize = () => {
    const prompt = buildAssetVisualPrompt({
      sourceSystem,
      categoryKey,
      record,
      styleId: normalized.stylePreset || 'hifi_chroma'
    });
    emitChange({ descriptivePrompt: prompt });
    showToast?.({ type: 'success', title: 'Visual Prompt Synthesized', text: 'Updated descriptive prompt from asset data & CRISP descriptors.' });
  };

  const handleCopyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast?.({ type: 'success', title: `Copied ${label}`, text: 'Ready to paste into your concept image generator or Blender brief.' });
    } catch {
      showToast?.({ type: 'warn', title: 'Copy Failed', text: 'Clipboard unavailable in this browser context.' });
    }
  };

  const handleExportBrief = () => {
    const brief = build3dForgeBrief({
      sourceSystem,
      categoryKey,
      record: {
        ...record,
        visuals: normalized
      }
    });
    const res = download3dForgeBrief(brief);
    if (res.ok) {
      showToast?.({
        type: 'success',
        title: '3D Forge Brief Exported',
        text: `Saved ${res.filename} with descriptive prompt & concept slot links.`
      });
    }
  };

  const handleSlotFileUpload = async (slotId, file) => {
    if (!file || readOnly) return;
    setUploadingSlot(slotId);
    try {
      let url = '';
      try {
        const uploaded = await uploadAdeImageAsset(file, {
          assetCategory: sourceSystem === 'PersonaFolio' ? 'tokens' : 'elements',
          fileName: `${profileDef.id}_${slotId}_${file.name}`
        });
        url = typeof uploaded === 'string' ? uploaded : (uploaded?.url || uploaded?.downloadURL || '');
      } catch {
        url = '';
      }
      if (!url) {
        url = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(new Error('Failed to read image file.'));
          reader.readAsDataURL(file);
        });
      }
      const existing = normalized.conceptImages[slotId] || {};
      emitChange({
        conceptImages: {
          [slotId]: { ...existing, url }
        }
      });
      showToast?.({ type: 'success', title: 'Concept Image Attached', text: `Saved ${slotId.toUpperCase()} concept reference.` });
    } catch (err) {
      showToast?.({ type: 'error', title: 'Upload Failed', text: err?.message || 'Could not attach image.' });
    } finally {
      setUploadingSlot(null);
    }
  };

  const effectivePrompt =
    normalized.descriptivePrompt ||
    buildAssetVisualPrompt({
      sourceSystem,
      categoryKey,
      record,
      styleId: normalized.stylePreset || 'hifi_chroma'
    });

  return (
    <div className="space-y-5">
      {/* SECTION A: Descriptive Asset Prompt */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-xs sm:text-sm font-bold font-mono uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Descriptive Asset Prompt &amp; Concept Profile</span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Profile: <span className="text-slate-200 font-semibold">{profileDef.label}</span> — used for turnaround generation, Artist Hub, and Blender 5.3 / Unity briefs.
            </p>
          </div>
          <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-lg p-0.5 text-[10px] font-mono">
            {[
              { id: 'hifi_chroma', label: 'HIFI CHROMA' },
              { id: 'hifi_sketch', label: 'HI-FI SKETCH' }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                disabled={readOnly}
                onClick={() => emitChange({ stylePreset: st.id })}
                className={`px-2.5 py-1 rounded-md font-bold uppercase cursor-pointer transition-colors ${
                  normalized.stylePreset === st.id
                    ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={4}
          readOnly={readOnly}
          value={normalized.descriptivePrompt}
          onChange={(e) => emitChange({ descriptivePrompt: e.target.value })}
          placeholder="Click 'Auto-Synthesize' to build a canonical prompt from this asset's specs & CRISP descriptors, or write your custom art direction here..."
          className="w-full p-3 bg-slate-950/85 border border-slate-700/80 rounded-xl text-xs font-mono text-slate-100 leading-relaxed focus:outline-none focus:border-cyan-400"
        />

        <div className="flex flex-wrap items-center gap-2">
          {!readOnly && (
            <button
              type="button"
              onClick={handleAutoSynthesize}
              className="px-3 py-1.5 bg-cyan-950/80 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/50 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Auto-Synthesize Prompt</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handleCopyText(effectivePrompt, 'Asset Prompt')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Prompt</span>
          </button>
          {onOpenArtistHub && (
            <button
              type="button"
              onClick={onOpenArtistHub}
              className="px-3 py-1.5 bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/40 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Open Artist Hub</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleExportBrief}
            className="px-3 py-1.5 bg-emerald-950/75 hover:bg-emerald-900 text-emerald-300 border border-emerald-600/50 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer ml-auto"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Send to 3D Forge (.3d-brief.json)</span>
          </button>
        </div>
      </div>

      {/* SECTION B: 4-Slot Concept Turnaround Grid */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-xs sm:text-sm font-bold font-mono uppercase tracking-wider text-slate-100 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-amber-400" />
              <span>Concept Turnaround &amp; Reference Images</span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Attach orthographic front/back/side views and close-up details. Embedded directly into Blender reference planes on `Stage .blend`.
            </p>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 bg-slate-950 text-amber-300 border border-amber-700/40 rounded-lg">
            4 Slots • {profileDef.id}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {profileDef.slots.map((slot) => {
            const slotData = normalized.conceptImages[slot.id] || { url: '', label: slot.label, prompt: '' };
            const viewPrompt = buildSlotConceptPrompt({
              basePrompt: effectivePrompt,
              slotId: slot.id,
              categoryKey,
              record,
              styleId: normalized.stylePreset || 'hifi_chroma'
            });
            return (
              <div
                key={slot.id}
                className="bg-slate-950/75 border border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                    <span className="font-bold text-slate-200 truncate">{slot.label}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300 shrink-0">
                      {slot.aspectHint}
                    </span>
                  </div>

                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center group">
                    {slotData.url ? (
                      <>
                        <img
                          src={slotData.url}
                          alt={slot.label}
                          className="w-full h-full object-contain"
                        />
                        <button
                          type="button"
                          onClick={() => setLightboxUrl(slotData.url)}
                          className="absolute top-1.5 right-1.5 p-1 bg-black/75 text-slate-200 rounded opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          title="Inspect Concept Image"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <div className="p-2 text-center text-slate-500">
                        <ImageIcon className="w-6 h-6 mx-auto opacity-35 mb-1" />
                        <p className="text-[10px] leading-tight">{slot.guidance}</p>
                      </div>
                    )}
                  </div>
                </div>

                {urlInputSlot === slot.id && !readOnly && (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={urlDraft}
                      onChange={(e) => setUrlDraft(e.target.value)}
                      placeholder="https://... or local path"
                      className="flex-1 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-mono text-slate-200"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        emitChange({ conceptImages: { [slot.id]: { ...slotData, url: urlDraft.trim() } } });
                        setUrlInputSlot(null);
                      }}
                      className="px-2 py-1 bg-cyan-600 text-slate-950 rounded text-[10px] font-mono font-bold cursor-pointer"
                    >
                      Set
                    </button>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={(el) => {
                    fileInputsRef.current[slot.id] = el;
                  }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleSlotFileUpload(slot.id, file);
                    if (e.target) e.target.value = '';
                  }}
                />

                <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-slate-800/80">
                  {!readOnly && (
                    <>
                      <button
                        type="button"
                        disabled={uploadingSlot === slot.id}
                        onClick={() => fileInputsRef.current[slot.id]?.click()}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Upload className="w-3 h-3" />
                        <span>{uploadingSlot === slot.id ? '...' : 'Upload'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUrlDraft(slotData.url || '');
                          setUrlInputSlot((prev) => (prev === slot.id ? null : slot.id));
                        }}
                        className="p-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded cursor-pointer"
                        title="Paste Image URL or Local Path"
                      >
                        <Link2 className="w-3 h-3" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCopyText(viewPrompt, `${slot.shortLabel} Prompt`)}
                    className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 rounded text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer ml-auto"
                    title={`Copy ${slot.label} generation prompt`}
                  >
                    <Copy className="w-3 h-3" />
                    <span>Prompt</span>
                  </button>
                  {slotData.url && !readOnly && (
                    <button
                      type="button"
                      onClick={() => emitChange({ conceptImages: { [slot.id]: { ...slotData, url: '' } } })}
                      className="p-1 bg-red-950/70 hover:bg-red-900 text-red-300 border border-red-800/50 rounded cursor-pointer"
                      title="Remove Image"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION C: Interactive 3D Preview */}
      {!hide3dPreview && (
        <Universal3dTurntable
          sourceSystem={sourceSystem}
          categoryKey={categoryKey}
          record={{ ...record, visuals: normalized }}
          customGlbUrl={normalized.model3d?.glbUrl || ''}
          readOnly={readOnly}
          hideExportButton
          onChangeCustomGlbUrl={
            readOnly
              ? null
              : (glbUrl) => emitChange({ model3d: { ...normalized.model3d, glbUrl } })
          }
        />
      )}

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-[260] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <img
            src={lightboxUrl}
            alt="Concept Preview"
            className="max-w-full max-h-[85vh] object-contain rounded-xl border border-cyan-500/40 shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
