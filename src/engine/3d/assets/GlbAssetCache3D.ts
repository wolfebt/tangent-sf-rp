/**
 * @file GlbAssetCache3D.ts
 * @description Stage 3D: Shared GLB Asset Loader, LRU Cache, and Entity Manifest Resolver.
 * Bridges the Forge 3D / Universal Visuals `.glb` pipeline (`tangent-3d-manifest.json`
 * and `assetVisualsSchema.resolve3dAssetForAnyEntity`) into `Stage3DCompositor` and
 * `TokenStandee3D` with promise coalescing, canonical `14 units/ft` scale normalization,
 * `userData.shared = true` GPU buffer protection, and clean LRU disposal.
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { resolve3dAssetForAnyEntity } from '../../../services/assetVisualsSchema.js';
import { feetToWorldUnits } from '../scaleConstants.ts';

export interface GlbManifestLike {
  entries?: Array<Record<string, unknown>>;
  [key: string]: unknown;
}

export interface GlbLoaderLike {
  load(
    url: string,
    onLoad: (gltf: { scene?: THREE.Group | THREE.Object3D | null }) => void,
    onProgress?: (event: ProgressEvent<EventTarget>) => void,
    onError?: (error: unknown) => void
  ): void;
}

export interface GlbAssetCacheOptions {
  maxEntries?: number;
  loaderFactory?: () => GlbLoaderLike;
}

const DEFAULT_MAX_ENTRIES = 64;
const DEFAULT_NORMALIZED_HEIGHT_WORLD = feetToWorldUnits(6); // ~84 world units (~6 ft humanoid)

let cachedManifestPromise: Promise<GlbManifestLike | null> | null = null;

/**
 * Fetches `/tangent-3d-manifest.json` once per browser session (safe in headless/Node tests).
 */
export function fetchStage3dManifestOnce(): Promise<GlbManifestLike | null> {
  if (typeof fetch !== 'function') {
    return Promise.resolve(null);
  }
  if (!cachedManifestPromise) {
    cachedManifestPromise = fetch('/tangent-3d-manifest.json', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return null;
        const json = (await res.json()) as unknown;
        if (json && typeof json === 'object') {
          return json as GlbManifestLike;
        }
        return null;
      })
      .catch(() => null);
  }
  return cachedManifestPromise;
}

/**
 * Test helper to reset the memoized manifest fetch promise.
 */
export function __resetStage3dManifestCacheForTests(): void {
  cachedManifestPromise = null;
}

/**
 * Resolves the canonical GLB URL for a token, prop, or entity record.
 * Prioritizes explicit `visuals.model3d.glbUrl` / `media.model3dUrl` / `model3dUrl`,
 * then falls back to manifest lookup via `resolve3dAssetForAnyEntity`.
 */
export function resolveEntityGlbUrl(
  entity: Record<string, unknown> | null | undefined,
  manifest: GlbManifestLike | null | undefined,
  fallbackSourceSystem: string = 'OmniCortex'
): string {
  if (!entity || typeof entity !== 'object') return '';
  const sourceSystem = entity['is_persona']
    ? 'PersonaFolio'
    : fallbackSourceSystem || 'OmniCortex';
  const categoryKey = String(
    entity['category'] ?? entity['type'] ?? entity['species'] ?? ''
  );

  const resolveFn = resolve3dAssetForAnyEntity as (args: {
    sourceSystem?: string;
    categoryKey?: string;
    record?: Record<string, unknown>;
    manifest?: GlbManifestLike | null;
  }) => { matched?: boolean; glbUrl?: string } | null | undefined;

  const result = resolveFn({
    sourceSystem,
    categoryKey,
    record: entity,
    manifest: manifest ?? null
  });

  return result?.matched && result?.glbUrl ? String(result.glbUrl).trim() : '';
}

function tagSubtreeShared(root: THREE.Object3D): void {
  root.traverse((obj: THREE.Object3D) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry && mesh.geometry.userData) {
      mesh.geometry.userData['shared'] = true;
    }
    const rawMat = mesh.material;
    if (!rawMat) return;
    const mats = Array.isArray(rawMat) ? rawMat : [rawMat];
    for (const mat of mats) {
      if (!mat) continue;
      mat.userData['shared'] = true;
      const matRecord = mat as unknown as Record<string, unknown>;
      const texKeys = [
        'map',
        'normalMap',
        'roughnessMap',
        'metalnessMap',
        'emissiveMap',
        'aoMap',
        'alphaMap',
        'bumpMap'
      ];
      for (const key of texKeys) {
        const tex = matRecord[key] as THREE.Texture | null | undefined;
        if (tex && typeof tex === 'object' && tex.userData) {
          tex.userData['shared'] = true;
        }
      }
    }
  });
}

function disposeSubtreeResources(root: THREE.Object3D): void {
  const disposedGeos = new Set<THREE.BufferGeometry>();
  const disposedMats = new Set<THREE.Material>();
  const disposedTexs = new Set<THREE.Texture>();

  root.traverse((obj: THREE.Object3D) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry && !disposedGeos.has(mesh.geometry)) {
      disposedGeos.add(mesh.geometry);
      if (typeof mesh.geometry.dispose === 'function') {
        mesh.geometry.dispose();
      }
    }
    const rawMat = mesh.material;
    if (!rawMat) return;
    const mats = Array.isArray(rawMat) ? rawMat : [rawMat];
    for (const mat of mats) {
      if (!mat || disposedMats.has(mat)) continue;
      disposedMats.add(mat);
      const matRecord = mat as unknown as Record<string, unknown>;
      const texKeys = [
        'map',
        'normalMap',
        'roughnessMap',
        'metalnessMap',
        'emissiveMap',
        'aoMap',
        'alphaMap',
        'bumpMap'
      ];
      for (const key of texKeys) {
        const tex = matRecord[key] as THREE.Texture | null | undefined;
        if (tex && !disposedTexs.has(tex) && typeof tex.dispose === 'function') {
          disposedTexs.add(tex);
          tex.dispose();
        }
      }
      if (typeof mat.dispose === 'function') {
        mat.dispose();
      }
    }
  });
}

/**
 * Normalizes a loaded GLTF scene root: centers XZ to (0, 0), grounds min.y at 0,
 * and marks all prototype GPU resources `userData.shared = true`.
 */
function normalizePrototypeScene(rawRoot: THREE.Object3D): THREE.Group {
  const wrapper = new THREE.Group();
  wrapper.name = 'GlbPrototypeWrapper';

  const model = rawRoot.clone(true);
  model.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(model);
  if (!box.isEmpty()) {
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxHeight = Math.max(size.y, 0.001);
    const unitScale = DEFAULT_NORMALIZED_HEIGHT_WORLD / maxHeight;
    model.scale.multiplyScalar(unitScale);
    model.position.set(
      -center.x * unitScale,
      -box.min.y * unitScale,
      -center.z * unitScale
    );
  }

  model.traverse((obj: THREE.Object3D) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });

  wrapper.add(model);
  tagSubtreeShared(wrapper);
  return wrapper;
}

/**
 * Promise-coalescing LRU cache for Three.js `.glb` prototypes.
 * Prototypes keep `userData.shared = true` so `Stage3DCompositor.disposeGroupChildren`
 * never corrupts cached GPU buffers across token/prop rebuilds.
 */
export class GlbAssetCache3D {
  private readonly maxEntries: number;
  private readonly loaderFactory: () => GlbLoaderLike;
  private loaderInstance: GlbLoaderLike | null = null;
  private readonly cache: Map<string, THREE.Group> = new Map();
  private readonly failedUrls: Set<string> = new Set();
  private readonly pendingLoads: Map<string, Promise<THREE.Group | null>> = new Map();
  private readonly pendingCallbacks: Map<string, Set<() => void>> = new Map();

  constructor(options: GlbAssetCacheOptions = {}) {
    this.maxEntries = Math.max(4, options.maxEntries ?? DEFAULT_MAX_ENTRIES);
    this.loaderFactory = options.loaderFactory ?? (() => new GLTFLoader());
  }

  private getLoader(): GlbLoaderLike {
    if (!this.loaderInstance) {
      this.loaderInstance = this.loaderFactory();
    }
    return this.loaderInstance;
  }

  private touchEntry(url: string, group: THREE.Group): void {
    this.cache.delete(url);
    this.cache.set(url, group);
  }

  private evictIfNeeded(): void {
    while (this.cache.size > this.maxEntries) {
      const oldestKey = this.cache.keys().next().value;
      if (!oldestKey) break;
      const oldestGroup = this.cache.get(oldestKey);
      this.cache.delete(oldestKey);
      if (oldestGroup) {
        disposeSubtreeResources(oldestGroup);
      }
    }
  }

  /**
   * Synchronously clones a cached normalized GLB prototype scaled to `targetHeightWorld`.
   * Returns `null` if the URL has not finished loading yet or failed.
   */
  public getCachedClone(url: string, targetHeightWorld: number = 48): THREE.Group | null {
    const key = String(url || '').trim();
    if (!key) return null;
    const proto = this.cache.get(key);
    if (!proto) return null;

    this.touchEntry(key, proto);
    const clone = proto.clone(true);
    const ratio = targetHeightWorld > 0
      ? targetHeightWorld / DEFAULT_NORMALIZED_HEIGHT_WORLD
      : 1;
    clone.scale.setScalar(ratio);
    tagSubtreeShared(clone);
    return clone;
  }

  /**
   * Starts or joins a coalesced async GLB load and fires `onReady` once settled.
   */
  public preload(url: string, onReady?: (() => void) | undefined): Promise<THREE.Group | null> {
    const key = String(url || '').trim();
    if (!key || this.failedUrls.has(key)) {
      return Promise.resolve(null);
    }

    const existing = this.cache.get(key);
    if (existing) {
      this.touchEntry(key, existing);
      return Promise.resolve(existing);
    }

    if (onReady) {
      let cbs = this.pendingCallbacks.get(key);
      if (!cbs) {
        cbs = new Set();
        this.pendingCallbacks.set(key, cbs);
      }
      cbs.add(onReady);
    }

    const inflight = this.pendingLoads.get(key);
    if (inflight) {
      return inflight;
    }

    const loadPromise = new Promise<THREE.Group | null>((resolve) => {
      try {
        const loader = this.getLoader();
        loader.load(
          key,
          (gltf) => {
            const rawScene = gltf?.scene;
            if (!rawScene) {
              this.failedUrls.add(key);
              this.finishLoad(key, null, resolve);
              return;
            }
            const normalized = normalizePrototypeScene(rawScene);
            this.cache.set(key, normalized);
            this.evictIfNeeded();
            this.finishLoad(key, normalized, resolve);
          },
          undefined,
          () => {
            this.failedUrls.add(key);
            this.finishLoad(key, null, resolve);
          }
        );
      } catch {
        this.failedUrls.add(key);
        this.finishLoad(key, null, resolve);
      }
    });

    this.pendingLoads.set(key, loadPromise);
    return loadPromise;
  }

  private finishLoad(
    key: string,
    result: THREE.Group | null,
    resolve: (group: THREE.Group | null) => void
  ): void {
    this.pendingLoads.delete(key);
    const callbacks = this.pendingCallbacks.get(key);
    this.pendingCallbacks.delete(key);
    resolve(result);
    if (result && callbacks) {
      for (const cb of callbacks) {
        try {
          cb();
        } catch {
          // Swallow callback errors to protect cache settlement
        }
      }
    }
  }

  public hasCached(url: string): boolean {
    return this.cache.has(String(url || '').trim());
  }

  public getCacheSize(): number {
    return this.cache.size;
  }

  public dispose(): void {
    this.cache.forEach((group) => {
      disposeSubtreeResources(group);
    });
    this.cache.clear();
    this.pendingLoads.clear();
    this.pendingCallbacks.clear();
    this.failedUrls.clear();
    this.loaderInstance = null;
  }
}
