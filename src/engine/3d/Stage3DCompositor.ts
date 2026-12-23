/**
 * @file Stage3DCompositor.ts
 * @description Stage 3D: Master Scene Graph Orchestrator for the Tangent Tactical 3D Stage.
 * Glues together Terrain, Extruded Walls, 3D Tokens & Standees, Dynamic Lighting,
 * 3D Grid, Waypoint Ruler, and Multi-Deck Slicing into a unified Three.js scene.
 */

import * as THREE from 'three';
import { TerrainMeshBuilder } from './geometry/TerrainMeshBuilder';
import { Grid3DOverlay } from './geometry/Grid3DOverlay';
import { WallExtruder3D } from './geometry/WallExtruder3D';
import { TokenStandee3D, type TokenRenderMode3D } from './tokens/TokenStandee3D';
import {
  GlbAssetCache3D,
  resolveEntityGlbUrl,
  type GlbManifestLike
} from './assets/GlbAssetCache3D.ts';
import { Lighting3DManager } from './lighting/Lighting3DManager';
import { WaypointRuler3D } from './volumetrics/WaypointRuler3D';
import { LoSRaycast3D, type LoSResult3D } from './vision/LoSRaycast3D';
import { MultiDeckManager } from './cartography/MultiDeckManager';
import type { FusedToken } from '../state/VolatileSharder';

export class Stage3DCompositor {
  public scene: THREE.Scene;

  // Subsystems
  public terrainBuilder: TerrainMeshBuilder;
  public gridOverlay: Grid3DOverlay;
  public wallExtruder: WallExtruder3D;
  public tokenStandees: TokenStandee3D;
  public glbCache: GlbAssetCache3D;
  public lightingManager: Lighting3DManager;
  public waypointRuler: WaypointRuler3D;
  public losRaycaster: LoSRaycast3D;
  public deckManager: MultiDeckManager;

  // GLB rendering state
  private renderMode: TokenRenderMode3D = 'miniatures';
  private manifest: GlbManifestLike | null = null;
  private onAssetReady?: (() => void) | undefined;

  // Scene root containers
  private groundMesh: THREE.Mesh | null = null;
  private plateausGroup: THREE.Group = new THREE.Group();
  private wallsGroup: THREE.Group = new THREE.Group();
  private tokensGroup: THREE.Group = new THREE.Group();
  private propsGroup: THREE.Group = new THREE.Group();

  // Internal raycaster & multi-deck dirty flag
  private raycaster: THREE.Raycaster = new THREE.Raycaster();
  private sliceDirty: boolean = true;

  constructor() {
    this.scene = new THREE.Scene();
    this.scene.name = 'Tactical3DScene';
    this.scene.background = new THREE.Color(0x060913); // Deep space / dark tactical void

    // Instantiate Subsystems
    this.terrainBuilder = new TerrainMeshBuilder();
    this.gridOverlay = new Grid3DOverlay();
    this.wallExtruder = new WallExtruder3D();
    this.glbCache = new GlbAssetCache3D();
    this.tokenStandees = new TokenStandee3D({
      renderMode: this.renderMode,
      glbCache: this.glbCache,
      manifest: this.manifest,
      onAssetReady: () => this.onAssetReady?.()
    });
    this.lightingManager = new Lighting3DManager({ enableShadows: true });
    this.waypointRuler = new WaypointRuler3D();
    this.losRaycaster = new LoSRaycast3D();
    this.deckManager = new MultiDeckManager();

    // Assemble Scene Hierarchy
    this.scene.add(this.lightingManager.getGroup());
    this.scene.add(this.gridOverlay.getGroup());
    this.scene.add(this.plateausGroup);
    this.scene.add(this.wallsGroup);
    this.scene.add(this.tokensGroup);
    this.scene.add(this.propsGroup);
    this.scene.add(this.waypointRuler.getGroup());

    // Initialize baseline ground
    this.groundMesh = this.terrainBuilder.buildGroundPlane();
    this.scene.add(this.groundMesh);
  }

  public setRenderMode(mode: TokenRenderMode3D) {
    this.renderMode = mode;
    this.tokenStandees.setRenderMode(mode);
  }

  public getRenderMode(): TokenRenderMode3D {
    return this.renderMode;
  }

  public setManifest(manifest: GlbManifestLike | null) {
    this.manifest = manifest;
    this.tokenStandees.setManifest(manifest);
  }

  public setOnAssetReady(cb?: (() => void) | undefined) {
    this.onAssetReady = cb;
    this.tokenStandees.setGlbCache(this.glbCache, () => this.onAssetReady?.());
  }

  /**
   * Disposes geometries, materials, and textures on a group's descendants before clearing.
   */
  private disposeGroupChildren(group: THREE.Group, preserveSharedMaterials: boolean = false) {
    group.traverse((obj: any) => {
      if (obj === group) return;
      if (obj.geometry && typeof obj.geometry.dispose === 'function' && !obj.geometry.userData?.shared) {
        obj.geometry.dispose();
      }
      if (!preserveSharedMaterials && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) {
          if (!mat || mat.userData?.shared) continue;
          if (mat.map && typeof mat.map.dispose === 'function' && !mat.map.userData?.shared) {
            mat.map.dispose();
          }
          if (typeof mat.dispose === 'function') {
            mat.dispose();
          }
        }
      }
    });
    group.clear();
  }

  /**
   * Complete synchronization of the 3D scene from current map data and tokens.
   */
  public syncFromMap(
    map: any,
    tokens: FusedToken[],
    selectedTokenId: string | null = null,
    targetTokenId: string | null = null,
    camera?: THREE.Camera,
    isArchitectRole: boolean = true
  ) {
    if (!map) return;

    // 1. Sync Ground & Background
    if (this.groundMesh) {
      this.scene.remove(this.groundMesh);
      if (this.groundMesh.geometry) this.groundMesh.geometry.dispose();
      const gMat = this.groundMesh.material as any;
      if (gMat && !gMat.userData?.shared) {
        if (gMat.map && typeof gMat.map.dispose === 'function' && !gMat.map.userData?.shared) {
          gMat.map.dispose();
        }
        if (typeof gMat.dispose === 'function') {
          gMat.dispose();
        }
      }
      this.groundMesh = null;
    }
    const bgUrl = map.background_url || map.imageUrl || null;
    this.groundMesh = this.terrainBuilder.buildGroundPlane(4200, 4200, bgUrl);
    this.scene.add(this.groundMesh);

    // 2. Sync Terrain Elevation Plateaus
    this.disposeGroupChildren(this.plateausGroup);
    const plateaus = this.terrainBuilder.buildTerrainPlateaus(map.terrains || []);
    this.plateausGroup.add(plateaus);

    // 3. Sync Extruded Walls & Doors
    this.disposeGroupChildren(this.wallsGroup, false);
    const walls = this.wallExtruder.buildWallsGroup(map.walls || [], isArchitectRole);
    this.wallsGroup.add(walls);

    // 4. Sync Dynamic Lighting & Atmospheric Mode
    this.lightingManager.syncLights(Array.isArray(map.lights) ? map.lights : []);
    const atmoKey =
      map.atmosphericPresetId ||
      map.weather?.presetId ||
      map.environmental?.weatherPreset ||
      map.atmosphericWeather ||
      map.lightingMode ||
      'clear';
    this.lightingManager.setAtmosphere(atmoKey);

    // 5. Sync Interactive Map Objects & Props
    this.disposeGroupChildren(this.propsGroup);
    if (Array.isArray(map.objects)) {
      for (const obj of map.objects) {
        if (obj.x === undefined || obj.y === undefined) continue;
        if (!isArchitectRole && (obj.isHidden || obj.is_hidden || obj.isGmOnly || obj.isPlayerVisible === false)) {
          continue;
        }
        const propHeight = obj.height || 24;
        const propRadius = (obj.size || 28) / 2;
        if (this.renderMode === 'miniatures') {
          const propGlbUrl = resolveEntityGlbUrl(obj, this.manifest, 'OmniCortex');
          if (propGlbUrl) {
            const cachedProp = this.glbCache.getCachedClone(propGlbUrl, propHeight);
            if (cachedProp) {
              cachedProp.name = `PropGlb_${obj.id || 'obj'}`;
              cachedProp.position.set(obj.x, 0, obj.y);
              this.propsGroup.add(cachedProp);
              continue;
            }
            void this.glbCache.preload(propGlbUrl, () => this.onAssetReady?.());
          }
        }
        const propGeo = new THREE.CylinderGeometry(propRadius * 0.85, propRadius, propHeight, 8);
        propGeo.translate(0, propHeight / 2, 0);
        const propColor = obj.color || (obj.type === 'explosive_canister' ? '#ef4444' : obj.type === 'terminal' ? '#06b6d4' : '#f59e0b');
        const propMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(propColor),
          roughness: 0.4,
          metalness: 0.6
        });
        const propMesh = new THREE.Mesh(propGeo, propMat);
        propMesh.name = `Prop_${obj.id || 'obj'}`;
        propMesh.position.set(obj.x, 0, obj.y);
        propMesh.castShadow = true;
        propMesh.receiveShadow = true;
        this.propsGroup.add(propMesh);
      }
    }

    // 6. Sync Tokens & Standees
    this.syncTokens(tokens, selectedTokenId, targetTokenId, camera, isArchitectRole);
    this.sliceDirty = true;
  }

  public markSliceDirty() {
    this.sliceDirty = true;
  }

  /**
   * Updates only token transforms and standees (for high-speed movement updates).
   */
  public syncTokens(
    tokens: FusedToken[],
    selectedTokenId: string | null,
    targetTokenId: string | null,
    camera?: THREE.Camera,
    isArchitectRole: boolean = true
  ) {
    this.disposeGroupChildren(this.tokensGroup, false);

    for (const token of tokens) {
      if (
        !isArchitectRole &&
        (token.is_hidden || (token as any).isHidden || (token as any).isGmOnly || (token as any).isPlayerVisible === false)
      ) {
        continue;
      }
      const isSelected = token.id === selectedTokenId;
      const isTarget = token.id === targetTokenId;
      const tokenMesh = this.tokenStandees.createTokenGroup(token, isSelected, isTarget, camera);
      this.tokensGroup.add(tokenMesh);
    }
    this.sliceDirty = true;
  }

  /**
   * Per-frame animation tick (for lights, standee billboard orientation, particle hazards).
   */
  public update(_delta: number, elapsed: number, camera?: THREE.Camera) {
    // 1. Animate point lights
    this.lightingManager.update(elapsed);

    // 2. Orient portrait standees towards the camera (billboard effect)
    if (camera) {
      this.tokensGroup.traverse(child => {
        if (child.name === 'PortraitStandee' || child.name === 'FloatingHUD') {
          child.quaternion.copy(camera.quaternion);
        }
      });
    }

    // 3. Apply Multi-Deck Slice only when deck settings or scene contents change
    if (this.sliceDirty) {
      this.deckManager.applySliceToScene(this.scene);
      this.sliceDirty = false;
    }
  }

  /**
   * Raycasts a screen pointer into the 3D world to find the ground position (Y = 0 or active deck).
   */
  public raycastGround(
    normalizedX: number,
    normalizedY: number,
    camera: THREE.Camera
  ): THREE.Vector3 | null {
    this.raycaster.setFromCamera(new THREE.Vector2(normalizedX, normalizedY), camera);

    if (this.groundMesh) {
      const intersects = this.raycaster.intersectObject(this.groundMesh, false);
      if (intersects.length > 0 && intersects[0]) {
        return intersects[0].point;
      }
    }

    // Fallback plane intersection with Y = 0
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const target = new THREE.Vector3();
    const hit = this.raycaster.ray.intersectPlane(plane, target);
    return hit || null;
  }

  /**
   * Raycasts a screen pointer into tokens.
   */
  public raycastToken(
    normalizedX: number,
    normalizedY: number,
    camera: THREE.Camera
  ): FusedToken | null {
    this.raycaster.setFromCamera(new THREE.Vector2(normalizedX, normalizedY), camera);
    const intersects = this.raycaster.intersectObjects(this.tokensGroup.children, true);

    if (intersects.length > 0 && intersects[0]) {
      // Traverse up to find userData.token
      let curr: THREE.Object3D | null = intersects[0].object;
      while (curr) {
        if ((curr as any).userData?.token) {
          return (curr as any).userData.token;
        }
        curr = curr.parent;
      }
    }
    return null;
  }

  /**
   * Raycasts a screen pointer into walls or doors.
   */
  public raycastWall(
    normalizedX: number,
    normalizedY: number,
    camera: THREE.Camera
  ): any | null {
    this.raycaster.setFromCamera(new THREE.Vector2(normalizedX, normalizedY), camera);
    const intersects = this.raycaster.intersectObjects(this.wallsGroup.children, true);

    if (intersects.length > 0 && intersects[0]) {
      let curr: THREE.Object3D | null = intersects[0].object;
      while (curr) {
        if ((curr as any).userData?.isWall) {
          return (curr as any).userData;
        }
        curr = curr.parent;
      }
    }
    return null;
  }

  /**
   * Evaluates 3D Line-of-Sight between two tokens.
   */
  public evaluateLoS(attackerToken: FusedToken, targetToken: FusedToken): LoSResult3D {
    const occluders = [this.wallsGroup, this.plateausGroup];
    return this.losRaycaster.evaluateLoS(attackerToken, targetToken, occluders);
  }

  public dispose() {
    this.disposeGroupChildren(this.plateausGroup, false);
    this.disposeGroupChildren(this.wallsGroup, false);
    this.disposeGroupChildren(this.tokensGroup, false);
    this.disposeGroupChildren(this.propsGroup, false);

    if (this.groundMesh) {
      if (this.groundMesh.geometry) this.groundMesh.geometry.dispose();
      const gMat = this.groundMesh.material as any;
      if (gMat && !gMat.userData?.shared) {
        if (gMat.map && typeof gMat.map.dispose === 'function' && !gMat.map.userData?.shared) {
          gMat.map.dispose();
        }
        if (typeof gMat.dispose === 'function') {
          gMat.dispose();
        }
      }
      this.groundMesh = null;
    }

    this.terrainBuilder.dispose();
    this.gridOverlay.dispose();
    this.wallExtruder.dispose();
    this.tokenStandees.dispose();
    this.glbCache.dispose();
    this.lightingManager.dispose();
    this.waypointRuler.dispose();

    this.scene.clear();
  }
}
