import { describe, it, expect, afterEach } from 'vitest';
import * as THREE from 'three';
import { Stage3DCompositor } from '../Stage3DCompositor';
import { GlbAssetCache3D, type GlbLoaderLike } from '../assets/GlbAssetCache3D';

function buildFakeGlbScene(): THREE.Group {
  const root = new THREE.Group();
  const geo = new THREE.BoxGeometry(1, 2, 1);
  const mat = new THREE.MeshStandardMaterial({ color: 0x06b6d4 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, 1, 0);
  root.add(mesh);
  return root;
}

describe('Stage 3D GLB Parity (Track C)', () => {
  let compositor: Stage3DCompositor | null = null;

  afterEach(() => {
    if (compositor) {
      compositor.dispose();
      compositor = null;
    }
  });

  it('falls back to portrait standee when no GLB matches or loader fails', async () => {
    let loadCalls = 0;
    const failingCache = new GlbAssetCache3D({
      loaderFactory: (): GlbLoaderLike => ({
        load(_url, _onLoad, _onProgress, onError) {
          loadCalls += 1;
          onError?.(new Error('404'));
        }
      })
    });

    compositor = new Stage3DCompositor();
    compositor.glbCache.dispose();
    (compositor as any).glbCache = failingCache;
    compositor.tokenStandees.setGlbCache(failingCache);

    const tokens: any[] = [
      { id: 't_none', name: 'Scout', x: 0, y: 0, is_persona: true },
      { id: 't_bad', name: 'Broken', x: 100, y: 0, model3dUrl: '/missing/broken.glb' }
    ];

    compositor.syncTokens(tokens, null, null);
    await Promise.resolve();
    await Promise.resolve();
    compositor.syncTokens(tokens, null, null);

    expect(loadCalls).toBe(1);
    const standees: THREE.Object3D[] = [];
    (compositor as any).tokensGroup.traverse((o: THREE.Object3D) => {
      if (o.name === 'PortraitStandee') standees.push(o);
    });
    expect(standees.length).toBe(2);
  });

  it('coalesces concurrent GLB loads for duplicate tokens, preserves shared buffers across syncs, and disposes on destroy', async () => {
    let loadCalls = 0;
    let resolveLoad!: (gltf: { scene: THREE.Group }) => void;
    let geoDisposes = 0;
    let matDisposes = 0;

    const fakeScene = buildFakeGlbScene();
    const fakeMesh = fakeScene.children[0] as THREE.Mesh;
    const origGeoDispose = fakeMesh.geometry.dispose.bind(fakeMesh.geometry);
    const origMatDispose = (fakeMesh.material as THREE.Material).dispose.bind(fakeMesh.material);
    fakeMesh.geometry.dispose = () => {
      geoDisposes += 1;
      origGeoDispose();
    };
    (fakeMesh.material as THREE.Material).dispose = () => {
      matDisposes += 1;
      origMatDispose();
    };

    const mockCache = new GlbAssetCache3D({
      loaderFactory: (): GlbLoaderLike => ({
        load(_url, onLoad) {
          loadCalls += 1;
          resolveLoad = onLoad;
        }
      })
    });

    compositor = new Stage3DCompositor();
    compositor.glbCache.dispose();
    (compositor as any).glbCache = mockCache;
    let readyCount = 0;
    compositor.setOnAssetReady(() => {
      readyCount += 1;
    });

    const manifest = {
      entries: [
        {
          canonicalId: 'omnicortex:species:sp_test',
          assetId: 'sp_test',
          webGlbUrl: '/models/sp_test.glb'
        }
      ]
    };
    compositor.setManifest(manifest);

    const dupTokens: any[] = [
      { id: 't1', name: 'A', x: 0, y: 0, category: 'species', model3dUrl: '/models/sp_test.glb' },
      { id: 't2', name: 'B', x: 70, y: 0, category: 'species', model3dUrl: '/models/sp_test.glb' }
    ];

    compositor.syncTokens(dupTokens, null, null);
    expect(loadCalls).toBe(1);

    resolveLoad({ scene: fakeScene });
    await Promise.resolve();
    expect(readyCount).toBe(1);

    compositor.syncTokens(dupTokens, null, null);
    const minis: THREE.Object3D[] = [];
    (compositor as any).tokensGroup.traverse((o: THREE.Object3D) => {
      if (o.name === 'GlbMiniature') minis.push(o);
    });
    expect(minis.length).toBe(2);

    // Re-syncing must NOT dispose shared prototype geometry/material
    compositor.syncTokens(dupTokens, 't1', null);
    expect(geoDisposes).toBe(0);
    expect(matDisposes).toBe(0);

    // Switching to standees hides GLB miniatures even while cached
    compositor.setRenderMode('standees');
    compositor.syncTokens(dupTokens, null, null);
    const standeesAfterToggle: THREE.Object3D[] = [];
    const minisAfterToggle: THREE.Object3D[] = [];
    (compositor as any).tokensGroup.traverse((o: THREE.Object3D) => {
      if (o.name === 'PortraitStandee') standeesAfterToggle.push(o);
      if (o.name === 'GlbMiniature') minisAfterToggle.push(o);
    });
    expect(minisAfterToggle.length).toBe(0);
    expect(standeesAfterToggle.length).toBe(2);

    // Full compositor dispose frees cached prototype GPU buffers exactly once
    compositor.dispose();
    expect(mockCache.getCacheSize()).toBe(0);
    expect(geoDisposes).toBe(1);
    expect(matDisposes).toBe(1);
    compositor = null;
  });

  it('prevents Operative role from loading or mounting hidden token and hidden prop GLBs', () => {
    const requestedUrls: string[] = [];
    const mockCache = new GlbAssetCache3D({
      loaderFactory: (): GlbLoaderLike => ({
        load(url, onLoad) {
          requestedUrls.push(url);
          onLoad({ scene: buildFakeGlbScene() });
        }
      })
    });

    compositor = new Stage3DCompositor();
    compositor.glbCache.dispose();
    (compositor as any).glbCache = mockCache;
    compositor.tokenStandees.setGlbCache(mockCache);

    const map = {
      id: 'm1',
      walls: [],
      terrains: [],
      lights: [],
      objects: [
        { id: 'obj_vis', x: 10, y: 10, model3dUrl: '/models/visible_crate.glb' },
        { id: 'obj_hid', x: 20, y: 20, isHidden: true, model3dUrl: '/models/secret_trap.glb' }
      ]
    };
    const tokens: any[] = [
      { id: 'tok_vis', name: 'Hero', x: 0, y: 0, is_persona: true, model3dUrl: '/models/visible_hero.glb' },
      { id: 'tok_hid', name: 'Ambush', x: 50, y: 50, is_hidden: true, model3dUrl: '/models/secret_boss.glb' }
    ];

    compositor.syncFromMap(map, tokens, null, null, undefined, false);

    expect(requestedUrls).toContain('/models/visible_crate.glb');
    expect(requestedUrls).toContain('/models/visible_hero.glb');
    expect(requestedUrls).not.toContain('/models/secret_trap.glb');
    expect(requestedUrls).not.toContain('/models/secret_boss.glb');
  });
});
