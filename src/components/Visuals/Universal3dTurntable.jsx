import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  Box,
  CheckCircle2,
  Circle,
  Cloud,
  Download,
  FileBox,
  Link2,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X
} from 'lucide-react';
import {
  PIPELINE_3D_STATUS_OPTIONS,
  RIG_PROFILE_OPTIONS,
  computeConceptReadiness,
  resolve3dAssetForAnyEntity
} from '../../services/assetVisualsSchema';
import { build3dForgeBrief, download3dForgeBrief } from '../../services/forge3dBriefService';
import { uploadAdeModel3dAsset, deleteAdeModel3dAsset } from '../../services/adeMediaStorageService';
import { showToast } from '../../context/ToastContext';

// Cached manifest promise so multiple panels share one fetch per session.
let cachedManifestPromise = null;
function fetchManifestOnce() {
  if (!cachedManifestPromise) {
    cachedManifestPromise = fetch('/tangent-3d-manifest.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
  }
  return cachedManifestPromise;
}

export function __resetManifestCacheForTests() {
  cachedManifestPromise = null;
}

const DEFAULT_MODEL_3D = {
  pipelineStatus: 'not_started',
  assetId: '',
  glbUrl: '',
  storagePath: '',
  byteSize: 0,
  sourceBlendPath: '',
  unityFbxPath: '',
  unityPrefabPath: '',
  rigProfile: 'Humanoid',
  scaleMeters: 0,
  lod0Triangles: 0,
  pipelineNotes: ''
};

/**
 * Sums total triangles across all mesh geometries in a loaded glTF scene graph.
 */
export function countGltfTriangles(root) {
  if (!root || typeof root.traverse !== 'function') return 0;
  let total = 0;
  root.traverse((obj) => {
    if (!obj?.isMesh || !obj.geometry) return;
    const geom = obj.geometry;
    if (geom.index && typeof geom.index.count === 'number') {
      total += Math.floor(geom.index.count / 3);
    } else if (geom.attributes?.position && typeof geom.attributes.position.count === 'number') {
      total += Math.floor(geom.attributes.position.count / 3);
    }
  });
  return total;
}

function formatByteSize(bytes) {
  const n = Number(bytes || 0);
  if (!Number.isFinite(n) || n <= 0) return '';
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(n / 1024))} KB`;
}

/**
 * Reusable interactive Three.js `.glb` turntable viewer, pipeline placeholder, and
 * structured 3D asset linker for any Tangent SFRP entity (OmniCortex asset,
 * Story Foundry ADE element, or Persona Folio character).
 */
export default function Universal3dTurntable({
  sourceSystem = 'OmniCortex',
  categoryKey = '',
  record = {},
  model3d = null,
  conceptReadiness = null,
  customGlbUrl = '',
  onChangeCustomGlbUrl = null,
  onChangeModel3d = null,
  readOnly = false,
  compact = false,
  hideExportButton = false
}) {
  const mountRef = useRef(null);
  const pivotRef = useRef(null);
  const autoSpinRef = useRef(true);
  const dragRef = useRef({ active: false, lastX: 0 });
  const localGlbInputRef = useRef(null);
  const cloudGlbInputRef = useRef(null);

  const [manifest, setManifest] = useState(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [showLinker, setShowLinker] = useState(false);
  const [localPreviewUrl, setLocalPreviewUrl] = useState('');
  const [localPreviewName, setLocalPreviewName] = useState('');
  const [localPreviewFile, setLocalPreviewFile] = useState(null);
  const [isDraggingGlb, setIsDraggingGlb] = useState(false);
  const [loadState, setLoadState] = useState('idle'); // idle | loading | ready | error
  const [errorText, setErrorText] = useState('');
  const [detectedTriangles, setDetectedTriangles] = useState(0);
  const [isUploadingCloud, setIsUploadingCloud] = useState(false);
  const [isRemovingCloud, setIsRemovingCloud] = useState(false);
  const [cloudError, setCloudError] = useState('');

  const incomingModel = useMemo(
    () => ({
      ...DEFAULT_MODEL_3D,
      ...(record?.visuals?.model3d || record?.media?.visuals?.model3d || {}),
      ...(model3d || {}),
      glbUrl: customGlbUrl || model3d?.glbUrl || record?.visuals?.model3d?.glbUrl || record?.media?.visuals?.model3d?.glbUrl || ''
    }),
    [model3d, record, customGlbUrl]
  );

  const [linkDraft, setLinkDraft] = useState(incomingModel);

  useEffect(() => {
    setLinkDraft(incomingModel);
  }, [
    incomingModel.pipelineStatus,
    incomingModel.assetId,
    incomingModel.glbUrl,
    incomingModel.storagePath,
    incomingModel.byteSize,
    incomingModel.sourceBlendPath,
    incomingModel.unityFbxPath,
    incomingModel.unityPrefabPath,
    incomingModel.rigProfile,
    incomingModel.scaleMeters,
    incomingModel.lod0Triangles,
    incomingModel.pipelineNotes
  ]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    let cancelled = false;
    fetchManifestOnce().then((data) => {
      if (!cancelled) setManifest(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Revoke any ephemeral local ObjectURL when replaced or unmounted.
  useEffect(() => {
    return () => {
      if (localPreviewUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
        try {
          URL.revokeObjectURL(localPreviewUrl);
        } catch {}
      }
    };
  }, [localPreviewUrl]);

  const effectiveRecord = useMemo(() => {
    const mergedModel = { ...incomingModel };
    if (!mergedModel.glbUrl && !mergedModel.assetId) return record;
    return {
      ...record,
      visuals: {
        ...(record?.visuals || record?.media?.visuals || {}),
        model3d: mergedModel
      }
    };
  }, [record, incomingModel]);

  const readiness = useMemo(
    () =>
      conceptReadiness ||
      computeConceptReadiness(record?.visuals || record?.media?.visuals || record?.fields?.visuals, categoryKey, record),
    [conceptReadiness, record, categoryKey]
  );

  const resolved = useMemo(
    () => resolve3dAssetForAnyEntity({ sourceSystem, categoryKey, record: effectiveRecord, manifest }),
    [sourceSystem, categoryKey, effectiveRecord, manifest]
  );

  const activeGlbUrl = localPreviewUrl || (resolved.matched ? resolved.glbUrl : '');
  const hasActivePreview = Boolean(activeGlbUrl);

  const handleLoadLocalGlb = (file) => {
    if (!file) return;
    if (typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') return;
    const objectUrl = URL.createObjectURL(file);
    setLocalPreviewUrl((prev) => {
      if (prev) {
        try {
          URL.revokeObjectURL(prev);
        } catch {}
      }
      return objectUrl;
    });
    setLocalPreviewName(file.name || 'local_preview.glb');
    setLocalPreviewFile(file);
    setCloudError('');
  };

  const handleClearLocalGlb = () => {
    setLocalPreviewUrl((prev) => {
      if (prev && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
        try {
          URL.revokeObjectURL(prev);
        } catch {}
      }
      return '';
    });
    setLocalPreviewName('');
    setLocalPreviewFile(null);
    setDetectedTriangles(0);
    setCloudError('');
  };

  const handleUploadCloudGlb = async (file) => {
    if (!file || !canEditLink || isUploadingCloud) return;
    setIsUploadingCloud(true);
    setCloudError('');
    try {
      const preferredStem =
        incomingModel.assetId ||
        record?.['char-name'] ||
        record?.name ||
        file.name ||
        'model_3d';
      const res = await uploadAdeModel3dAsset(file, { fileName: preferredStem });
      if (!res?.offloaded || !res?.url) {
        const message =
          res?.error || 'Sign in required to host .glb 3D models in Cloud Storage. You can still use Test Local .glb for offline preview.';
        setCloudError(message);
        showToast?.(message, 'warning');
        return;
      }

      const previousStoragePath = incomingModel.storagePath;
      const nextModel = {
        ...incomingModel,
        glbUrl: res.url,
        storagePath: res.storagePath,
        byteSize: res.byteLength,
        pipelineStatus: incomingModel.pipelineStatus === 'in_unity' ? 'in_unity' : 'glb_linked',
        lod0Triangles: Number(incomingModel.lod0Triangles || 0) || detectedTriangles || 0
      };

      if (onChangeModel3d) {
        onChangeModel3d(nextModel);
      } else if (onChangeCustomGlbUrl) {
        onChangeCustomGlbUrl(res.url);
      }

      handleClearLocalGlb();
      showToast?.('Uploaded 3D .glb to Cloud Storage', 'success');

      if (previousStoragePath && previousStoragePath !== res.storagePath) {
        deleteAdeModel3dAsset(previousStoragePath).catch(() => {});
      }
    } catch (err) {
      const message = err?.message || 'Could not upload .glb model to Cloud Storage.';
      setCloudError(message);
      showToast?.(message, 'error');
    } finally {
      setIsUploadingCloud(false);
    }
  };

  const handleRemoveCloudGlb = async () => {
    if (!canEditLink || !incomingModel.storagePath || isRemovingCloud) return;
    setIsRemovingCloud(true);
    setCloudError('');
    try {
      const result = await deleteAdeModel3dAsset(incomingModel.storagePath);
      if (!result?.ok) {
        const message = result?.reason || 'Could not remove cloud-hosted .glb model.';
        setCloudError(message);
        showToast?.(message, 'error');
        return;
      }

      const nextStatus = incomingModel.pipelineStatus === 'glb_linked' ? 'not_started' : incomingModel.pipelineStatus;
      const nextModel = {
        ...incomingModel,
        glbUrl: '',
        storagePath: '',
        byteSize: 0,
        pipelineStatus: nextStatus
      };
      if (onChangeModel3d) {
        onChangeModel3d(nextModel);
      } else if (onChangeCustomGlbUrl) {
        onChangeCustomGlbUrl('');
      }
      setDetectedTriangles(0);
      showToast?.('Removed cloud-hosted .glb model', 'success');
    } catch (err) {
      const message = err?.message || 'Could not remove cloud-hosted .glb model.';
      setCloudError(message);
      showToast?.(message, 'error');
    } finally {
      setIsRemovingCloud(false);
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !hasActivePreview || !activeGlbUrl) {
      setLoadState('idle');
      return undefined;
    }

    let disposed = false;
    let rafId = 0;
    let renderer = null;
    let pivot = null;
    setLoadState('loading');
    setErrorText('');
    setDetectedTriangles(0);

    const width = Math.max(240, container.clientWidth || 360);
    const height = Math.max(compact ? 220 : 280, container.clientHeight || (compact ? 240 : 300));

    try {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x060b14);

      const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 100);
      camera.position.set(0, 1.35, 3.6);
      camera.lookAt(0, 0.9, 0);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const hemi = new THREE.HemisphereLight(0xcbe8ff, 0x1e293b, 1.2);
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
      keyLight.position.set(3, 5, 4);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
      rimLight.position.set(-3, 3, -3);
      scene.add(hemi, keyLight, rimLight);

      const grid = new THREE.GridHelper(6, 12, 0x0e7490, 0x1e293b);
      scene.add(grid);

      pivot = new THREE.Group();
      pivot.rotation.y = 0.35;
      pivotRef.current = pivot;
      scene.add(pivot);

      const loader = new GLTFLoader();
      loader.load(
        activeGlbUrl,
        (gltf) => {
          if (disposed) return;
          const root = gltf.scene;
          const box = new THREE.Box3().setFromObject(root);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z, 0.001);
          const scale = 1.9 / maxDim;
          root.scale.setScalar(scale);
          root.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
          pivot.add(root);
          setDetectedTriangles(countGltfTriangles(root));
          setLoadState('ready');
        },
        undefined,
        (err) => {
          if (disposed) return;
          setLoadState('error');
          setErrorText(err?.message || 'Could not load 3D GLB preview.');
        }
      );

      const animate = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);
        if (autoSpinRef.current && pivotRef.current && !dragRef.current.active) {
          pivotRef.current.rotation.y += 0.008;
        }
        renderer.render(scene, camera);
      };
      animate();

      const handleResize = () => {
        if (!container || disposed || !renderer) return;
        const w = Math.max(240, container.clientWidth || width);
        const h = Math.max(compact ? 220 : 280, container.clientHeight || height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', handleResize);
        pivot?.traverse?.((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => m?.dispose?.());
          }
        });
        renderer?.dispose?.();
        if (renderer?.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch (err) {
      setLoadState('error');
      setErrorText(err?.message || 'WebGL preview unavailable in this browser context.');
      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
      };
    }
  }, [hasActivePreview, activeGlbUrl, compact]);

  const handleExportBrief = () => {
    const brief = build3dForgeBrief({
      sourceSystem,
      categoryKey,
      record: effectiveRecord
    });
    download3dForgeBrief(brief);
  };

  const handleSaveLink = () => {
    const nextGlbUrl = String(linkDraft.glbUrl || '').trim();
    const glbChanged = nextGlbUrl !== String(incomingModel.glbUrl || '').trim();
    const sanitized = {
      ...linkDraft,
      assetId: String(linkDraft.assetId || '').trim(),
      glbUrl: nextGlbUrl,
      storagePath: glbChanged ? '' : String(linkDraft.storagePath || '').trim(),
      byteSize: glbChanged ? 0 : (Number(linkDraft.byteSize || 0) || 0),
      sourceBlendPath: String(linkDraft.sourceBlendPath || '').trim(),
      unityFbxPath: String(linkDraft.unityFbxPath || '').trim(),
      unityPrefabPath: String(linkDraft.unityPrefabPath || '').trim(),
      scaleMeters: Number(linkDraft.scaleMeters || 0) || 0,
      lod0Triangles: Number(linkDraft.lod0Triangles || 0) || 0,
      pipelineNotes: String(linkDraft.pipelineNotes || '')
    };
    if (onChangeModel3d) {
      onChangeModel3d(sanitized);
    } else if (onChangeCustomGlbUrl) {
      onChangeCustomGlbUrl(sanitized.glbUrl);
    }
    setShowLinker(false);
  };

  const handleManifestPick = (selectedAssetId) => {
    const entries = Array.isArray(manifest?.entries) ? manifest.entries : [];
    const hit = entries.find((e) => String(e?.assetId || '') === selectedAssetId);
    if (!hit) return;
    setLinkDraft((prev) => ({
      ...prev,
      assetId: hit.assetId || prev.assetId,
      glbUrl: hit.webGlbUrl || prev.glbUrl,
      storagePath: hit.webGlbUrl ? '' : prev.storagePath,
      byteSize: hit.webGlbUrl ? 0 : prev.byteSize,
      unityFbxPath: hit.primaryFbxPath || hit.unityFbxPath || prev.unityFbxPath,
      lod0Triangles: Number(hit.lod0Triangles || 0) || prev.lod0Triangles,
      pipelineStatus: hit.webGlbUrl && prev.pipelineStatus === 'not_started' ? 'glb_linked' : prev.pipelineStatus
    }));
  };

  const canEditLink = !readOnly && (typeof onChangeModel3d === 'function' || typeof onChangeCustomGlbUrl === 'function');
  const statusObj = PIPELINE_3D_STATUS_OPTIONS.find((s) => s.id === incomingModel.pipelineStatus) || PIPELINE_3D_STATUS_OPTIONS[0];
  const manifestEntries = Array.isArray(manifest?.entries) ? manifest.entries : [];

  const matchedManifestEntry = useMemo(() => {
    if (resolved.entry) return resolved.entry;
    return manifestEntries.find((e) => (
      (incomingModel.assetId && String(e?.assetId || '') === String(incomingModel.assetId)) ||
      (incomingModel.glbUrl && String(e?.webGlbUrl || '') === String(incomingModel.glbUrl))
    )) || null;
  }, [resolved.entry, manifestEntries, incomingModel.assetId, incomingModel.glbUrl]);

  const isHeroSculpted = matchedManifestEntry?.assetQualityTier === 'hero_sculpted';
  const isHeroAuthored = matchedManifestEntry?.artPass === 'hero_authored';

  const manifestGroups = useMemo(() => {
    const grouped = new Map();
    for (const entry of manifestEntries) {
      const category = String(entry?.unityCategory || 'Other');
      if (!grouped.has(category)) grouped.set(category, []);
      grouped.get(category).push(entry);
    }
    const prioritizeCharacters = sourceSystem === 'PersonaFolio' || categoryKey === 'character_species';
    const categories = Array.from(grouped.keys()).sort((a, b) => {
      if (prioritizeCharacters) {
        if (a === 'Characters' && b !== 'Characters') return -1;
        if (b === 'Characters' && a !== 'Characters') return 1;
      }
      return a.localeCompare(b);
    });
    return categories.map((category) => ({
      category,
      entries: grouped.get(category).slice().sort((a, b) => {
        const labelA = String(a?.displayName || a?.assetId || '');
        const labelB = String(b?.displayName || b?.assetId || '');
        return labelA.localeCompare(labelB);
      })
    }));
  }, [manifestEntries, sourceSystem, categoryKey]);

  const hasCloudGlb = Boolean(incomingModel.storagePath) && !localPreviewUrl;
  const formattedCloudSize = hasCloudGlb ? formatByteSize(incomingModel.byteSize) : '';
  const displayedTriangles = resolved.entry?.lod0Triangles || incomingModel.lod0Triangles || detectedTriangles;
  const canPromoteLocalPreview = Boolean(
    canEditLink &&
    localPreviewUrl &&
    localPreviewFile &&
    /\.glb$/i.test(String(localPreviewFile.name || ''))
  );

  const matchLabel = localPreviewUrl
    ? `Local Preview (${localPreviewName})`
    : hasCloudGlb
    ? 'Cloud GLB'
    : resolved.matchType === 'explicit'
    ? 'Custom GLB'
    : resolved.matchType === 'exact'
    ? 'Linked 3D Mesh'
    : resolved.matchType === 'species'
    ? `Species Mesh (${resolved.entry?.displayName || 'Matched'})`
    : statusObj.label;

  const hasLinkedPipelinePaths = Boolean(
    incomingModel.assetId ||
    incomingModel.sourceBlendPath ||
    incomingModel.unityFbxPath ||
    incomingModel.unityPrefabPath
  );

  return (
    <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
        <div>
          <h4 className="text-xs sm:text-sm font-bold font-mono uppercase tracking-wider text-slate-100 flex items-center gap-2">
            <Box className="w-4 h-4 text-emerald-400" />
            <span>3D Model Preview &amp; Pipeline Hub</span>
          </h4>
          <p className="text-[11px] text-slate-400">
            Interactive `.glb` turntable, ephemeral local test viewer, and `.blend` / Unity asset link registry.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {isHeroSculpted && (
            <span
              data-testid="turntable-quality-badge"
              className="text-[10px] font-mono font-bold uppercase px-2 py-1 rounded-lg border bg-cyan-950/70 text-cyan-300 border-cyan-500/40"
            >
              Hero Sculpted
            </span>
          )}
          {isHeroAuthored && (
            <span
              data-testid="turntable-artpass-badge"
              className="text-[10px] font-mono font-bold uppercase px-2 py-1 rounded-lg border bg-amber-950/70 text-amber-300 border-amber-500/40"
            >
              Hero Authored
            </span>
          )}
          <span
            className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border ${
              hasActivePreview
                ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700/50'
                : 'bg-slate-950 text-amber-300 border-amber-700/40'
            }`}
          >
            {matchLabel}
            {formattedCloudSize ? ` • ${formattedCloudSize}` : ''}
            {displayedTriangles ? ` • ${displayedTriangles} tris` : ''}
          </span>
        </div>
      </div>

      <input
        ref={localGlbInputRef}
        type="file"
        accept=".glb,.gltf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleLoadLocalGlb(file);
          if (e.target) e.target.value = '';
        }}
      />

      <input
        ref={cloudGlbInputRef}
        data-testid="cloud-glb-file-input"
        type="file"
        accept=".glb,model/gltf-binary"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleUploadCloudGlb(file);
          if (e.target) e.target.value = '';
        }}
      />

      {cloudError && (
        <div
          role="alert"
          data-testid="cloud-glb-error"
          className="rounded-lg border border-amber-500/40 bg-amber-950/50 px-3 py-2 text-[11px] font-mono text-amber-200 flex items-start justify-between gap-2"
        >
          <span>{cloudError}</span>
          <button
            type="button"
            onClick={() => setCloudError('')}
            className="text-amber-300 hover:text-white cursor-pointer shrink-0"
            aria-label="Dismiss upload error"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {hasActivePreview ? (
        <>
          <div
            ref={mountRef}
            onPointerDown={(e) => {
              dragRef.current = { active: true, lastX: e.clientX };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active || !pivotRef.current) return;
              const dx = e.clientX - dragRef.current.lastX;
              dragRef.current.lastX = e.clientX;
              pivotRef.current.rotation.y += dx * 0.012;
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
            onPointerLeave={() => {
              dragRef.current.active = false;
            }}
            className={`w-full ${compact ? 'h-[240px]' : 'h-[300px]'} rounded-xl overflow-hidden border border-slate-700 bg-slate-950 cursor-grab active:cursor-grabbing`}
          />
          {loadState === 'loading' && (
            <p className="text-[11px] font-mono text-cyan-300">Loading 3D preview...</p>
          )}
          {loadState === 'error' && (
            <p className="text-[11px] font-mono text-amber-300">Preview error: {errorText}</p>
          )}
        </>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingGlb(true);
          }}
          onDragLeave={() => setIsDraggingGlb(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingGlb(false);
            const file = e.dataTransfer?.files?.[0];
            if (file) handleLoadLocalGlb(file);
          }}
          className={`w-full rounded-xl border-2 border-dashed p-5 text-center transition-colors space-y-3 ${
            isDraggingGlb
              ? 'border-cyan-400 bg-cyan-950/30'
              : 'border-slate-800 bg-slate-950/70'
          }`}
        >
          <div className="flex flex-col items-center">
            <FileBox className="w-8 h-8 text-slate-600 mb-2" />
            <p className="text-xs font-mono font-bold text-slate-200">
              3D Preview Placeholder — Pipeline Stage: <span className="text-amber-300">{statusObj.label}</span>
            </p>
            <p className="text-[11px] text-slate-400 mt-1 max-w-lg">
              Drop a local `.glb` / `.gltf` file here for an instant offline turntable test (nothing is uploaded), or link your `.blend`, Unity `.fbx`, and Web `.glb` paths below.
            </p>
          </div>

          {/* Concept Turnaround Readiness Checklist */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {readiness.slotsStatus.map((slot) => (
              <span
                key={slot.id}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                  slot.filled
                    ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/50'
                    : 'bg-slate-900 text-slate-500 border-slate-800'
                }`}
              >
                {slot.filled ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
                <span>{slot.shortLabel}</span>
              </span>
            ))}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border bg-slate-900 text-cyan-300 border-cyan-800/60">
              Close-Ups: {readiness.closeupCount}
            </span>
          </div>

          {hasLinkedPipelinePaths && (
            <div className="max-w-xl mx-auto text-left bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-[10px] font-mono space-y-1 text-slate-300">
              {incomingModel.assetId && (
                <div><span className="text-slate-500">Asset ID:</span> {incomingModel.assetId}</div>
              )}
              {incomingModel.sourceBlendPath && (
                <div className="truncate"><span className="text-slate-500">Blender:</span> {incomingModel.sourceBlendPath}</div>
              )}
              {incomingModel.unityFbxPath && (
                <div className="truncate"><span className="text-slate-500">Unity FBX:</span> {incomingModel.unityFbxPath}</div>
              )}
              {incomingModel.unityPrefabPath && (
                <div className="truncate"><span className="text-slate-500">Prefab:</span> {incomingModel.unityPrefabPath}</div>
              )}
              <div>
                <span className="text-slate-500">Rig:</span> {incomingModel.rigProfile || 'Humanoid'}
                {incomingModel.scaleMeters ? ` • ${incomingModel.scaleMeters}m` : ''}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => localGlbInputRef.current?.click()}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Test Local .glb</span>
            </button>
            {canEditLink && (
              <button
                type="button"
                disabled={isUploadingCloud}
                onClick={() => cloudGlbInputRef.current?.click()}
                className="px-3 py-1.5 bg-cyan-950/80 hover:bg-cyan-900 disabled:opacity-60 text-cyan-200 border border-cyan-500/50 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {isUploadingCloud ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Cloud className="w-3.5 h-3.5" />
                )}
                <span>{isUploadingCloud ? 'Uploading...' : 'Upload .glb'}</span>
              </button>
            )}
            {canEditLink && (
              <button
                type="button"
                onClick={() => setShowLinker(true)}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Link 3D Assets</span>
              </button>
            )}
            {!hideExportButton && (
              <button
                type="button"
                onClick={handleExportBrief}
                className="px-3 py-1.5 bg-emerald-950/75 hover:bg-emerald-900 text-emerald-300 border border-emerald-600/50 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export 3D Forge Brief</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Expandable 3D Asset Linker Panel */}
      {showLinker && canEditLink && (
        <div className="bg-slate-950/90 border border-cyan-500/35 rounded-xl p-3.5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h5 className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-300">
              3D Pipeline Asset Linker
            </h5>
            <button
              type="button"
              onClick={() => setShowLinker(false)}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Close 3D Asset Linker"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-[11px] font-mono">
            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">Pipeline Status</span>
              <select
                value={linkDraft.pipelineStatus}
                onChange={(e) => setLinkDraft((p) => ({ ...p, pipelineStatus: e.target.value }))}
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              >
                {PIPELINE_3D_STATUS_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">Rig Profile</span>
              <select
                value={linkDraft.rigProfile}
                onChange={(e) => setLinkDraft((p) => ({ ...p, rigProfile: e.target.value }))}
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              >
                {RIG_PROFILE_OPTIONS.map((rig) => (
                  <option key={rig} value={rig}>
                    {rig}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">3D Asset ID</span>
              <input
                type="text"
                value={linkDraft.assetId}
                onChange={(e) => setLinkDraft((p) => ({ ...p, assetId: e.target.value }))}
                placeholder="op_character_name"
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </label>
          </div>

          {manifestEntries.length > 0 && (
            <label className="block space-y-1 text-[11px] font-mono">
              <span className="text-[10px] uppercase text-slate-400">Pick From Manifest (/tangent-3d-manifest.json)</span>
              <select
                value=""
                onChange={(e) => handleManifestPick(e.target.value)}
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-400"
              >
                <option value="">Select a manifest entry to autofill...</option>
                {manifestGroups.map((group) => (
                  <optgroup key={group.category} label={group.category}>
                    {group.entries.map((entry) => (
                      <option key={entry.assetId || entry.canonicalId} value={entry.assetId}>
                        {entry.displayName || entry.assetId} ({entry.assetId})
                        {entry.assetQualityTier === 'hero_sculpted' ? ' [hero_sculpted]' : ''}
                        {entry.artPass === 'hero_authored' ? ' [hero_authored]' : ''}
                        {entry.lod0Triangles ? ` · ${entry.lod0Triangles} tris` : ''}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] font-mono">
            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">Web Preview GLB URL</span>
              <input
                type="text"
                value={linkDraft.glbUrl}
                onChange={(e) => setLinkDraft((p) => ({ ...p, glbUrl: e.target.value }))}
                placeholder="https://... or /models-3d/asset.glb"
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">Source Blender (.blend) Path</span>
              <input
                type="text"
                value={linkDraft.sourceBlendPath}
                onChange={(e) => setLinkDraft((p) => ({ ...p, sourceBlendPath: e.target.value }))}
                placeholder="assets/3d/characters/op_name.blend"
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">Unity FBX Path</span>
              <input
                type="text"
                value={linkDraft.unityFbxPath}
                onChange={(e) => setLinkDraft((p) => ({ ...p, unityFbxPath: e.target.value }))}
                placeholder="Assets/_Tangent/Art/Characters/op_name.fbx"
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">Unity Prefab Path</span>
              <input
                type="text"
                value={linkDraft.unityPrefabPath}
                onChange={(e) => setLinkDraft((p) => ({ ...p, unityPrefabPath: e.target.value }))}
                placeholder="Assets/_Tangent/Prefabs/Characters/op_name.prefab"
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">Scale (Meters)</span>
              <input
                type="number"
                step="0.01"
                value={linkDraft.scaleMeters}
                onChange={(e) => setLinkDraft((p) => ({ ...p, scaleMeters: e.target.value }))}
                placeholder="1.80"
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] uppercase text-slate-400">LOD0 Triangles</span>
              <input
                type="number"
                step="100"
                value={linkDraft.lod0Triangles}
                onChange={(e) => setLinkDraft((p) => ({ ...p, lod0Triangles: e.target.value }))}
                placeholder="18500"
                className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </label>
          </div>

          <label className="block space-y-1 text-[11px] font-mono">
            <span className="text-[10px] uppercase text-slate-400">Pipeline Notes</span>
            <textarea
              rows={2}
              value={linkDraft.pipelineNotes}
              onChange={(e) => setLinkDraft((p) => ({ ...p, pipelineNotes: e.target.value }))}
              placeholder="Rig bone overrides, texture atlas notes, blendshape list, WIP blockers..."
              className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-cyan-400"
            />
          </label>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowLinker(false)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[11px] font-mono font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveLink}
              className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 rounded-lg text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save 3D Link</span>
            </button>
          </div>
        </div>
      )}

      {(hasActivePreview || localPreviewUrl) && (
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center gap-2">
          {hasActivePreview && (
            <>
              <button
                type="button"
                onClick={() => setAutoSpin((s) => !s)}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{autoSpin ? 'Pause Spin' : 'Auto-Spin'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (pivotRef.current) pivotRef.current.rotation.y = 0.35;
                }}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </>
          )}
          {localPreviewUrl && (
            <button
              type="button"
              onClick={handleClearLocalGlb}
              className="px-2.5 py-1.5 bg-amber-950/70 hover:bg-amber-900 text-amber-200 border border-amber-700/50 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Local Preview</span>
            </button>
          )}
          {canPromoteLocalPreview && (
            <button
              type="button"
              disabled={isUploadingCloud}
              onClick={() => handleUploadCloudGlb(localPreviewFile)}
              className="px-2.5 py-1.5 bg-cyan-950/85 hover:bg-cyan-900 disabled:opacity-60 text-cyan-200 border border-cyan-500/50 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {isUploadingCloud ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Cloud className="w-3.5 h-3.5" />
              )}
              <span>{isUploadingCloud ? 'Uploading...' : 'Upload Preview to Cloud'}</span>
            </button>
          )}
          {canEditLink && (
            <button
              type="button"
              disabled={isUploadingCloud}
              onClick={() => cloudGlbInputRef.current?.click()}
              className="px-2.5 py-1.5 bg-cyan-950/75 hover:bg-cyan-900 disabled:opacity-60 text-cyan-200 border border-cyan-500/40 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {isUploadingCloud ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Cloud className="w-3.5 h-3.5" />
              )}
              <span>{isUploadingCloud ? 'Uploading...' : 'Upload .glb'}</span>
            </button>
          )}
          {canEditLink && hasCloudGlb && (
            <button
              type="button"
              disabled={isRemovingCloud}
              onClick={handleRemoveCloudGlb}
              className="px-2.5 py-1.5 bg-red-950/70 hover:bg-red-900 disabled:opacity-60 text-red-200 border border-red-700/50 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {isRemovingCloud ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
              <span>{isRemovingCloud ? 'Removing...' : 'Remove Cloud .glb'}</span>
            </button>
          )}
          {canEditLink && (
            <button
              type="button"
              onClick={() => setShowLinker((v) => !v)}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Link 3D Assets</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => localGlbInputRef.current?.click()}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Load Local .glb</span>
          </button>
          {!hideExportButton && (
            <button
              type="button"
              onClick={handleExportBrief}
              className="px-2.5 py-1.5 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-600/50 rounded-xl text-[11px] font-mono font-bold flex items-center gap-1.5 cursor-pointer ml-auto"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export 3D Forge Brief</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
