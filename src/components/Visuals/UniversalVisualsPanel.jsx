import React, { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Copy,
  Download,
  Image as ImageIcon,
  Link2,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
  ZoomIn
} from 'lucide-react';
import {
  DEFAULT_CLOSEUP_PRESETS,
  buildAssetVisualPrompt,
  buildCloseupConceptPrompt,
  buildSlotConceptPrompt,
  computeConceptReadiness,
  getVisualSlotsForAsset,
  isBaselineHumanSpecies,
  normalizeAssetVisuals
} from '../../services/assetVisualsSchema';
import { build3dForgeBrief, download3dForgeBrief } from '../../services/forge3dBriefService';
import { uploadAdeImageAsset } from '../../services/adeMediaStorageService';
import { showToast } from '../../context/ToastContext';
import Universal3dTurntable from './Universal3dTurntable';

const MAX_OFFLINE_INLINE_BYTES = 250 * 1024;

/**
 * Uploads an image via `uploadAdeImageAsset` into `users/{uid}/ade/elements/`
 * (allowed up to 5 MB in `storage.rules` without modifying Tier-1 rules).
 * Prevents unoptimized multi-MB raw data URLs from entering Firestore.
 */
async function uploadSafeConceptImage(file, fileName) {
  const uploaded = await uploadAdeImageAsset(file, {
    assetCategory: 'elements',
    fileName,
    maxDimension: 1440,
    quality: 0.85,
    maxBytes: 4 * 1024 * 1024
  });

  if (!uploaded || typeof uploaded !== 'object') {
    if (typeof uploaded === 'string' && uploaded) {
      return { url: uploaded, byteSize: 0, storagePath: '', warning: null };
    }
    throw new Error('Image upload returned no URL.');
  }

  const url = uploaded.url || uploaded.downloadURL || '';
  if (!url) {
    throw new Error('Image upload returned no URL.');
  }

  const byteSize = Number(uploaded.byteLength || 0) || 0;
  if (!uploaded.offloaded && byteSize > MAX_OFFLINE_INLINE_BYTES) {
    throw new Error(
      'Offline image is larger than 250 KB. Sign in to offload concept sheets to Cloud Storage, or use a smaller image / external URL.'
    );
  }

  return {
    url,
    byteSize,
    storagePath: String(uploaded.storagePath || '').trim(),
    warning: uploaded.warning || null
  };
}

/**
 * Universal Asset Visuals Studio Panel reused across:
 *   - OmniCortex DBM / AssetStudio (`formData.visuals`)
 *   - Story Foundry ADE Element Forge (`fields.visuals`)
 *   - Persona Folio MediaTab (`media.visuals`)
 *
 * Includes:
 *   1. Descriptive Asset Prompt (editable, HI-FI INK / HI-FI SKETCH / HI-FI CHROMA presets, auto-synthesize, copy, Artist Hub hook)
 *   2. Orthographic Concept Turnaround Grid (5 views for characters/species, 4 views for props/vehicles/areas)
 *   3. Expandable Close-Up & Macro Detail Gallery (`closeups[]`)
 *   4. Interactive Three.js 3D Turntable Preview & 3D Asset Linker (`Universal3dTurntable`)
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
  const closeupFileInputsRef = useRef({});
  const [urlInputSlot, setUrlInputSlot] = useState(null);
  const [urlDraft, setUrlDraft] = useState('');
  const [urlInputCloseupId, setUrlInputCloseupId] = useState(null);
  const [closeupUrlDraft, setCloseupUrlDraft] = useState('');
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [uploadingCloseupId, setUploadingCloseupId] = useState(null);
  const [lightboxUrl, setLightboxUrl] = useState(null);

  const profileDef = useMemo(
    () => getVisualSlotsForAsset(categoryKey, record),
    [categoryKey, record]
  );

  const normalized = useMemo(
    () => normalizeAssetVisuals(visuals || record?.visuals || record?.fields?.visuals, categoryKey, record),
    [visuals, record, categoryKey]
  );

  const readiness = useMemo(
    () => computeConceptReadiness(normalized, categoryKey, record),
    [normalized, categoryKey, record]
  );

  const closeupPresets = DEFAULT_CLOSEUP_PRESETS[profileDef.id] || DEFAULT_CLOSEUP_PRESETS.equipment_gear;

  const emitChange = (patch) => {
    if (readOnly || !onChangeVisuals) return;
    const next = {
      ...normalized,
      ...patch,
      conceptImages: {
        ...normalized.conceptImages,
        ...(patch.conceptImages || {})
      },
      closeups: patch.closeups !== undefined ? patch.closeups : normalized.closeups,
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
      styleId: normalized.stylePreset || 'hifi_ink'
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
        text: `Saved ${res.filename} with descriptive prompt, turnaround views & close-up links.`
      });
    }
  };

  const handleSlotFileUpload = async (slotId, file) => {
    if (!file || readOnly) return;
    setUploadingSlot(slotId);
    try {
      const saved = await uploadSafeConceptImage(file, `${profileDef.id}_${slotId}_${file.name}`);
      const existing = normalized.conceptImages[slotId] || {};
      emitChange({
        conceptImages: {
          [slotId]: {
            ...existing,
            url: saved.url,
            byteSize: saved.byteSize,
            storagePath: saved.storagePath
          }
        }
      });
      if (saved.warning) {
        showToast?.({ type: 'warn', title: 'Stored Locally (Compact)', text: saved.warning });
      } else {
        showToast?.({ type: 'success', title: 'Concept Image Attached', text: `Saved ${slotId.toUpperCase()} concept reference.` });
      }
    } catch (err) {
      showToast?.({ type: 'error', title: 'Upload Failed', text: err?.message || 'Could not attach image.' });
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleAddCloseup = (labelText = '') => {
    if (readOnly) return;
    const nextIdx = (normalized.closeups?.length || 0) + 1;
    const id = `closeup_${Date.now().toString(36)}_${nextIdx}`;
    const label = String(labelText || '').trim() || `Close-Up #${nextIdx}`;
    emitChange({
      closeups: [
        ...(normalized.closeups || []),
        { id, label, url: '', prompt: '', byteSize: 0, storagePath: '' }
      ]
    });
  };

  const handleUpdateCloseup = (closeupId, patch) => {
    if (readOnly) return;
    const nextCloseups = (normalized.closeups || []).map((item) =>
      item.id === closeupId ? { ...item, ...patch } : item
    );
    emitChange({ closeups: nextCloseups });
  };

  const handleRemoveCloseup = (closeupId) => {
    if (readOnly) return;
    emitChange({
      closeups: (normalized.closeups || []).filter((item) => item.id !== closeupId)
    });
  };

  const handleCloseupFileUpload = async (closeupId, file) => {
    if (!file || readOnly) return;
    setUploadingCloseupId(closeupId);
    try {
      const saved = await uploadSafeConceptImage(file, `${profileDef.id}_${closeupId}_${file.name}`);
      handleUpdateCloseup(closeupId, {
        url: saved.url,
        byteSize: saved.byteSize,
        storagePath: saved.storagePath
      });
      if (saved.warning) {
        showToast?.({ type: 'warn', title: 'Stored Locally (Compact)', text: saved.warning });
      } else {
        showToast?.({ type: 'success', title: 'Close-Up Attached', text: 'Saved macro detail reference.' });
      }
    } catch (err) {
      showToast?.({ type: 'error', title: 'Upload Failed', text: err?.message || 'Could not attach close-up image.' });
    } finally {
      setUploadingCloseupId(null);
    }
  };

  const effectivePrompt =
    normalized.descriptivePrompt ||
    buildAssetVisualPrompt({
      sourceSystem,
      categoryKey,
      record,
      styleId: normalized.stylePreset || 'hifi_ink'
    });

  const turnaroundGridCols =
    profileDef.slots.length === 5
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3'
      : 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3';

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
              { id: 'hifi_ink', label: 'HI-FI INK' },
              { id: 'hifi_sketch', label: 'HI-FI SKETCH' },
              { id: 'hifi_chroma', label: 'HI-FI CHROMA' }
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

        {profileDef.id === 'character_species' && (() => {
          const rawSpecies = String(record?.['char-species'] || record?.species || record?.fields?.species || '').trim();
          const hasSpecies = Boolean(rawSpecies && !/^not\s*selected$|^none$/i.test(rawSpecies));
          const isHuman = isBaselineHumanSpecies(rawSpecies);
          const hasAttire = Boolean(String(record?.clothing || record?.['char-style'] || '').trim());
          const equippedArmor = [
            ...(Array.isArray(record?.armors) ? record.armors : []),
            ...(Array.isArray(record?.armoring) ? record.armoring : []),
            ...(Array.isArray(record?.['property-armoring']) ? record['property-armoring'] : [])
          ].filter((a) => a && (typeof a !== 'object' || !a.stowed));
          const augCount = Array.isArray(record?.augmentations) ? record.augmentations.filter(Boolean).length : 0;
          const hasAppearance = Boolean(String(record?.appearance || '').trim());

          return (
            <div
              data-testid="subject-grounding-strip"
              className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono bg-slate-950/60 border border-slate-800 rounded-xl px-2.5 py-2"
            >
              <span className={`px-2 py-0.5 rounded-full border ${
                hasSpecies
                  ? 'bg-emerald-950/60 border-emerald-700/50 text-emerald-300'
                  : 'bg-amber-950/60 border-amber-700/50 text-amber-300'
              }`}>
                Species: {hasSpecies ? rawSpecies : 'Unset (Defaulting to Baseline Human)'}
                {isHuman ? ' · Human Anatomy Guard' : ''}
              </span>
              <span className="px-2 py-0.5 rounded-full border bg-slate-900 border-slate-700 text-slate-300">
                Attire/Armor: {hasAttire ? 'Custom' : equippedArmor.length > 0 ? `${equippedArmor.length} Armor` : 'Baseline Field Clothing'}
              </span>
              <span className="px-2 py-0.5 rounded-full border bg-slate-900 border-slate-700 text-slate-300">
                Augs: {augCount > 0 ? `${augCount} Installed` : 'Organic / Unaugmented'}
              </span>
              <span className={`px-2 py-0.5 rounded-full border ${
                hasAppearance
                  ? 'bg-cyan-950/60 border-cyan-700/50 text-cyan-300'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}>
                Appearance: {hasAppearance ? 'Custom' : 'Add in Identity/Narrative for sharper art'}
              </span>
            </div>
          );
        })()}

        <textarea
          rows={4}
          readOnly={readOnly}
          value={normalized.descriptivePrompt}
          onChange={(e) => emitChange({ descriptivePrompt: e.target.value })}
          placeholder="Click 'Auto-Synthesize' to build a grounded prompt from this asset's species, attire, and gear — or write your custom art direction here..."
          className="w-full p-3 bg-slate-950/85 border border-slate-700/80 rounded-xl text-xs font-mono text-slate-100 leading-relaxed focus:outline-none focus:border-cyan-400"
        />

        {!normalized.descriptivePrompt && effectivePrompt && (
          <div className="p-2.5 bg-slate-950/60 border border-slate-800/90 rounded-xl space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">
              Live Synthesized Prompt Preview (used by Copy Prompt until customized above):
            </span>
            <p className="text-[11px] font-mono text-slate-300 leading-relaxed">
              {effectivePrompt}
            </p>
          </div>
        )}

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

      {/* SECTION B: Orthographic Turnaround Grid & Close-Up Gallery */}
      <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-xs sm:text-sm font-bold font-mono uppercase tracking-wider text-slate-100 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-amber-400" />
              <span>Concept Turnaround &amp; Reference Images</span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Attach orthographic front/back/left/right profiles and primary close-up details. Embedded directly into Blender reference planes on `Stage .blend`.
            </p>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 bg-slate-950 text-amber-300 border border-amber-700/40 rounded-lg">
            {readiness.filledTurnaroundCount}/{profileDef.slots.length} Views • {profileDef.id}
          </span>
        </div>

        <div className={turnaroundGridCols}>
          {profileDef.slots.map((slot) => {
            const slotData = normalized.conceptImages[slot.id] || { url: '', label: slot.label, prompt: '', byteSize: 0, storagePath: '' };
            const viewPrompt = buildSlotConceptPrompt({
              basePrompt: effectivePrompt,
              slotId: slot.id,
              categoryKey,
              record,
              styleId: normalized.stylePreset || 'hifi_ink'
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
                        emitChange({
                          conceptImages: {
                            [slot.id]: { ...slotData, url: urlDraft.trim(), byteSize: 0, storagePath: '' }
                          }
                        });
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
                      onClick={() =>
                        emitChange({
                          conceptImages: {
                            [slot.id]: { ...slotData, url: '', byteSize: 0, storagePath: '' }
                          }
                        })
                      }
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

        {/* Sub-section: Close-Up & Macro Detail Shots */}
        <div className="pt-4 border-t border-slate-800/80 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-[11px] sm:text-xs font-bold font-mono uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-cyan-400" />
                <span>Close-Up &amp; Macro Detail Shots</span>
              </h4>
              <p className="text-[11px] text-slate-400">
                Add dedicated close-up references for face, optics, cybernetics, insignia, armor seams, or signature props for 3D sculpting &amp; texturing.
              </p>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
              {normalized.closeups.length} Close-Up{normalized.closeups.length === 1 ? '' : 's'}
            </span>
          </div>

          {!readOnly && (
            <div className="flex flex-wrap items-center gap-1.5">
              {closeupPresets.map((presetLabel) => (
                <button
                  key={presetLabel}
                  type="button"
                  onClick={() => handleAddCloseup(presetLabel)}
                  className="px-2 py-1 bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-700/80 rounded-lg text-[10px] font-mono flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-3 h-3 text-cyan-400" />
                  <span>{presetLabel}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleAddCloseup('')}
                className="px-2.5 py-1 bg-cyan-950/75 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/40 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>Add Close-Up</span>
              </button>
            </div>
          )}

          {normalized.closeups.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/50 p-4 text-center text-[11px] font-mono text-slate-500">
              No close-up detail shots added yet. Use the preset buttons above to queue macro references for your 3D pipeline.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {normalized.closeups.map((item) => {
                const closeupPrompt = buildCloseupConceptPrompt({
                  basePrompt: effectivePrompt,
                  closeupLabel: item.label,
                  categoryKey,
                  record,
                  styleId: normalized.stylePreset || 'hifi_ink'
                });
                return (
                  <div
                    key={item.id}
                    className="bg-slate-950/75 border border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          readOnly={readOnly}
                          value={item.label}
                          onChange={(e) => handleUpdateCloseup(item.id, { label: e.target.value })}
                          aria-label={`Close-up label for ${item.id}`}
                          className="flex-1 min-w-0 px-2 py-1 bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded text-[11px] font-mono font-bold text-slate-200 focus:outline-none"
                        />
                        {!readOnly && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCloseup(item.id)}
                            className="p-1 bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800/40 rounded cursor-pointer shrink-0"
                            title="Remove Close-Up Card"
                            aria-label={`Remove ${item.label}`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center group">
                        {item.url ? (
                          <>
                            <img
                              src={item.url}
                              alt={item.label}
                              className="w-full h-full object-contain"
                            />
                            <button
                              type="button"
                              onClick={() => setLightboxUrl(item.url)}
                              className="absolute top-1.5 right-1.5 p-1 bg-black/75 text-slate-200 rounded opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                              title="Inspect Close-Up"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <div className="p-2 text-center text-slate-500">
                            <Camera className="w-5 h-5 mx-auto opacity-35 mb-1" />
                            <p className="text-[10px] leading-tight">1:1 macro detail reference</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {urlInputCloseupId === item.id && !readOnly && (
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          value={closeupUrlDraft}
                          onChange={(e) => setCloseupUrlDraft(e.target.value)}
                          placeholder="https://... or local path"
                          className="flex-1 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-[10px] font-mono text-slate-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            handleUpdateCloseup(item.id, {
                              url: closeupUrlDraft.trim(),
                              byteSize: 0,
                              storagePath: ''
                            });
                            setUrlInputCloseupId(null);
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
                        closeupFileInputsRef.current[item.id] = el;
                      }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleCloseupFileUpload(item.id, file);
                        if (e.target) e.target.value = '';
                      }}
                    />

                    <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-slate-800/80">
                      {!readOnly && (
                        <>
                          <button
                            type="button"
                            disabled={uploadingCloseupId === item.id}
                            onClick={() => closeupFileInputsRef.current[item.id]?.click()}
                            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Upload className="w-3 h-3" />
                            <span>{uploadingCloseupId === item.id ? '...' : 'Upload'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setCloseupUrlDraft(item.url || '');
                              setUrlInputCloseupId((prev) => (prev === item.id ? null : item.id));
                            }}
                            className="p-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded cursor-pointer"
                            title="Paste Close-Up URL"
                          >
                            <Link2 className="w-3 h-3" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopyText(closeupPrompt, `${item.label} Prompt`)}
                        className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-700 rounded text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer ml-auto"
                        title={`Copy ${item.label} prompt`}
                      >
                        <Copy className="w-3 h-3" />
                        <span>Prompt</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* SECTION C: Interactive 3D Preview & Pipeline Linker */}
      {!hide3dPreview && (
        <Universal3dTurntable
          sourceSystem={sourceSystem}
          categoryKey={categoryKey}
          record={{ ...record, visuals: normalized }}
          model3d={normalized.model3d}
          conceptReadiness={readiness}
          customGlbUrl={normalized.model3d?.glbUrl || ''}
          readOnly={readOnly}
          hideExportButton
          onChangeCustomGlbUrl={
            readOnly
              ? null
              : (glbUrl) => emitChange({ model3d: { ...normalized.model3d, glbUrl } })
          }
          onChangeModel3d={
            readOnly
              ? null
              : (nextModel3d) => emitChange({ model3d: nextModel3d })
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
