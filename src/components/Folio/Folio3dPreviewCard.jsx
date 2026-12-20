import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Box, Download, Pause, Play, RotateCcw } from 'lucide-react';
import {
  build3dForgeBrief,
  download3dForgeBrief,
  resolve3dAssetForPersona
} from '../../services/forge3dBriefService';

/**
 * Interactive 3D GLB Turntable Preview Card rendered inside Persona Folio's Visuals tab (MediaTab.jsx).
 * Resolves exact forged character GLBs first, then matching species GLBs from `/tangent-3d-manifest.json`,
 * with a clean fallback CTA to export a `.3d-brief.json` for Blender 5.3 / Unity.
 */
export default function Folio3dPreviewCard({ characterData }) {
  const mountRef = useRef(null);
  const pivotRef = useRef(null);
  const autoSpinRef = useRef(true);
  const dragRef = useRef({ active: false, lastX: 0 });

  const [manifest, setManifest] = useState(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [loadState, setLoadState] = useState('idle'); // idle | loading | ready | error
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    let cancelled = false;
    fetch('/tangent-3d-manifest.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) setManifest(data);
      })
      .catch(() => {
        if (!cancelled) setManifest(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const resolved = useMemo(
    () => resolve3dAssetForPersona(characterData, manifest),
    [characterData, manifest]
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !resolved.matched || !resolved.glbUrl) {
      setLoadState('idle');
      return undefined;
    }

    let disposed = false;
    let rafId = 0;
    setLoadState('loading');
    setErrorText('');

    const width = Math.max(240, container.clientWidth || 360);
    const height = Math.max(240, container.clientHeight || 300);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b14);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 100);
    camera.position.set(0, 1.35, 3.6);
    camera.lookAt(0, 0.9, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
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

    const pivot = new THREE.Group();
    pivot.rotation.y = 0.35;
    pivotRef.current = pivot;
    scene.add(pivot);

    const loader = new GLTFLoader();
    loader.load(
      resolved.glbUrl,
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
      if (!container || disposed) return;
      const w = Math.max(240, container.clientWidth || width);
      const h = Math.max(240, container.clientHeight || height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      pivot.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m?.dispose?.());
        }
      });
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [resolved.matched, resolved.glbUrl]);

  const handleExportBrief = () => {
    const brief = build3dForgeBrief({
      sourceSystem: 'PersonaFolio',
      categoryKey: 'Persona',
      record: characterData
    });
    download3dForgeBrief(brief);
  };

  const matchLabel =
    resolved.matchType === 'explicit'
      ? 'Custom GLB'
      : resolved.matchType === 'exact'
      ? 'Exact Folio Mesh'
      : resolved.matchType === 'species'
      ? `Species Mesh (${resolved.entry?.displayName || 'Matched'})`
      : 'Not Yet Forged';

  return (
    <div className="bg-slate-900/85 border border-slate-800 rounded-2xl p-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-100 flex items-center gap-2">
            <Box className="w-4 h-4 text-emerald-400" />
            3D Model Preview (Turntable)
          </h3>
          <p className="text-xs text-slate-400">
            Interactive `.glb` preview synced from the Blender 5.3 / Unity 3D Forge manifest.
          </p>
        </div>
        <span
          className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border self-start sm:self-auto ${
            resolved.matched
              ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700/50'
              : 'bg-slate-950 text-slate-400 border-slate-800'
          }`}
        >
          {matchLabel}
          {resolved.entry?.lod0Triangles ? ` • ${resolved.entry.lod0Triangles} tris` : ''}
        </span>
      </div>

      {resolved.matched ? (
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
            className="w-full h-[300px] rounded-xl overflow-hidden border border-slate-700 bg-slate-950 cursor-grab active:cursor-grabbing relative"
          />
          {loadState === 'loading' && (
            <p className="text-[11px] font-mono text-cyan-300 mt-2">Loading 3D preview...</p>
          )}
          {loadState === 'error' && (
            <p className="text-[11px] font-mono text-amber-300 mt-2">Preview error: {errorText}</p>
          )}
        </>
      ) : (
        <div className="w-full h-[200px] rounded-xl border-2 border-dashed border-slate-800 bg-slate-950/70 flex flex-col items-center justify-center p-4 text-center">
          <Box className="w-8 h-8 text-slate-600 mb-2" />
          <p className="text-xs font-mono font-bold text-slate-300">No 3D Mesh Linked Yet</p>
          <p className="text-[11px] text-slate-500 mt-1 max-w-md">
            Export a 3D Forge Brief for this persona and run Blender 5.3 (`tangent_forge_brief_runner.py`)
            to populate both Unity FBX assets and this live web preview.
          </p>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2">
        {resolved.matched && (
          <>
            <button
              type="button"
              onClick={() => setAutoSpin((s) => !s)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {autoSpin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoSpin ? 'Pause Spin' : 'Auto-Spin'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (pivotRef.current) pivotRef.current.rotation.y = 0.35;
              }}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset View</span>
            </button>
          </>
        )}
        <button
          type="button"
          onClick={handleExportBrief}
          className="px-3 py-1.5 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-600/50 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer ml-auto"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export 3D Forge Brief</span>
        </button>
      </div>
    </div>
  );
}
