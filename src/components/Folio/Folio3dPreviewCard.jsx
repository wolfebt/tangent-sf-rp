import React, { useMemo, useState } from 'react';
import { Box, ChevronDown, ChevronUp, ExternalLink, Image as ImageIcon } from 'lucide-react';
import {
  PIPELINE_3D_STATUS_OPTIONS,
  computeConceptReadiness,
  normalizeAssetVisuals
} from '../../services/assetVisualsSchema';
import Universal3dTurntable from '../Visuals/Universal3dTurntable';

/**
 * Compact Persona Folio Visuals & 3D Pipeline status bar with lazy-mounted
 * interactive turntable preview (zero WebGL cost until expanded).
 */
export default function Folio3dPreviewCard({ characterData, onOpenMediaStudio = null }) {
  const [showPreview, setShowPreview] = useState(false);

  const normalized = useMemo(
    () => normalizeAssetVisuals(characterData?.media?.visuals, 'Persona', characterData),
    [characterData]
  );

  const readiness = useMemo(
    () => computeConceptReadiness(normalized, 'Persona', characterData),
    [normalized, characterData]
  );

  const statusObj =
    PIPELINE_3D_STATUS_OPTIONS.find((s) => s.id === normalized.model3d?.pipelineStatus) ||
    PIPELINE_3D_STATUS_OPTIONS[0];

  const linkedLabel =
    normalized.model3d?.assetId ||
    (normalized.model3d?.glbUrl ? 'GLB Linked' : '') ||
    (normalized.model3d?.sourceBlendPath ? '.blend Linked' : '');

  return (
    <div className="bg-slate-900/75 border border-slate-800 rounded-xl p-3 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-200">
            <Box className="w-3.5 h-3.5 text-emerald-400" />
            <span>Visuals &amp; 3D Pipeline</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-amber-300">
            <ImageIcon className="w-3 h-3" />
            <span>{readiness.filledTurnaroundCount}/{readiness.totalTurnaroundCount} Turnaround</span>
            <span>• {readiness.closeupCount} Close-Ups</span>
          </span>
          <span
            className={`px-2 py-0.5 rounded border ${
              readiness.hasGlb
                ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700/50'
                : 'bg-slate-950 text-slate-400 border-slate-800'
            }`}
          >
            {statusObj.label}
          </span>
          {linkedLabel && (
            <span className="px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/50 max-w-[180px] truncate">
              {linkedLabel}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer"
          >
            <Box className="w-3 h-3 text-emerald-400" />
            <span>3D Preview</span>
            {showPreview ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
          {typeof onOpenMediaStudio === 'function' && (
            <button
              type="button"
              onClick={onOpenMediaStudio}
              className="px-2.5 py-1 bg-cyan-950/80 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/40 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Concept &amp; 3D Studio</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {showPreview && (
        <Universal3dTurntable
          sourceSystem="PersonaFolio"
          categoryKey="Persona"
          record={characterData}
          model3d={normalized.model3d}
          conceptReadiness={readiness}
          compact
          readOnly
        />
      )}
    </div>
  );
}
