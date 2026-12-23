import React from 'react';
import { showToast } from '../../../../context/ToastContext';
import { compileAssetUnitStamp } from '../../../../engine/assets/assetStampCompiler';
import { createWallSegment, WALL_TYPES, DOOR_STATES } from '../../../../schemas/vttWallSchema';
import { useEffect } from 'react';
import { getStarterMapsCollection, createDerelictStarshipMap, createResearchOutpostMap } from '../../../../components/VTT/stage/defaultMaps';
import { AudioService } from '../../../../services/audioService';
import { VttEventBus } from '../../../../utils/vttEventBus';

export function useMapMakerPcgHandlers({
  currentMap,
  isStoryReadOnly,
  recordHistory,
  stageSize,
  gridSize,
  updateMap,
  activeMapId,
  setSelectedId,
  setActiveStudioTab,
  setSelectedTerrain,
  setActiveTool,
  defaultRole,
  vttRole,
  setVttRole,
  setIsRightRailCollapsed,
  availableMaps,
  addMap,
  setActiveMapId,
  setIsModalOpen
}) {
  const handleStampAssetOnMap = (unit) => {
    if (!currentMap || !unit) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warn', text: 'Story preview is read-only. Fork or open in Architect Mode to stamp assets.' });
      return;
    }
    recordHistory();
    const mapZoomScale =
      typeof currentMap.scale === 'number' && Number.isFinite(currentMap.scale) && currentMap.scale > 0
        ? currentMap.scale
        : 1;
    const rawX = Math.round((stageSize.width || 800) / (2 * mapZoomScale) / gridSize) * gridSize;
    const rawY = Math.round((stageSize.height || 600) / (2 * mapZoomScale) / gridSize) * gridSize;
    const compiled = compileAssetUnitStamp(unit, {
      x: rawX,
      y: rawY,
      gridSize,
      mapScale: currentMap.type
    });

    const updates = {};
    if (compiled.object) {
      updates.objects = [...(currentMap.objects || []), compiled.object];
    }
    if (compiled.token) {
      updates.tokens = [...(currentMap.tokens || []), compiled.token];
    }
    if (compiled.terrain) {
      updates.terrains = [...(currentMap.terrains || []), compiled.terrain];
    }
    if (compiled.walls.length > 0) {
      updates.walls = [...(currentMap.walls || []), ...compiled.walls];
    }
    if (compiled.lights.length > 0) {
      updates.lights = [...(currentMap.lights || []), ...compiled.lights];
    }

    updateMap(activeMapId, updates);
    const primaryItem = compiled.object || compiled.token || compiled.terrain || compiled.walls[0];
    if (primaryItem?.id) {
      setSelectedId(primaryItem.id);
    }

    const extras = [];
    if (compiled.lights.length > 0) extras.push(`${compiled.lights.length} light`);
    if (compiled.walls.length > 0) extras.push(`${compiled.walls.length} wall${compiled.walls.length > 1 ? 's' : ''}`);
    const suffix = extras.length > 0 ? ` (+ ${extras.join(', ')})` : '';
    showToast({ type: 'success', text: `Stamped "${unit.name}" as ${compiled.target}${suffix}!` });
    setActiveStudioTab('canvas');
  };

  const handleEquipTerrainBrush = (unit) => {
    if (!unit) return;
    const terrainProps = unit.vtt_properties?.terrain;
    setSelectedTerrain({
      id: unit.unit_id || unit.id,
      name: unit.name,
      label: unit.name,
      color: unit.color || '#334155',
      textureUrl: unit.visuals?.baseTexture || unit.visuals?.thumbnail || '',
      material: terrainProps?.material || 'metal_deck',
      movementCost: terrainProps?.movementCost ?? 1,
      assetUnit: unit
    });
    setActiveTool('terrain');
    setActiveStudioTab('canvas');
    showToast({ type: 'success', text: `Equipped terrain brush "${unit.name}". Paint directly on canvas!` });
  };

  const handleApplyPcgTerrain = (grid, biomeKey, replaceExisting = false) => {
    if (!currentMap || !grid) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    recordHistory();
    const gSize = Math.max(15, currentMap?.gridSize || gridSize || 50);
    const newTerrains = [];
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c]) {
          newTerrains.push({
            id: `pcg-ter-${Date.now()}-${r}-${c}`,
            renderType: 'rect',
            label: biomeKey || 'Procedural Terrain',
            x: c * gSize,
            y: r * gSize,
            width: gSize,
            height: gSize,
            biomeType: biomeKey || 'rock_cavern',
            color: '#334155'
          });
        }
      }
    }
    updateMap(activeMapId, {
      terrains: replaceExisting ? newTerrains : [...(currentMap.terrains || []), ...newTerrains]
    });
    showToast({ type: 'success', text: `Generated ${newTerrains.length} procedural terrain tiles!` });
    setActiveStudioTab('canvas');
  };

  const handleApplyDecorations = (entities = [], atmosphere = null, lights = [], doors = []) => {
    if (!currentMap) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    recordHistory();

    const newObjects = (entities || []).map(e => ({
      id: e.id || `entity-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: e.unit_name,
      label: e.unit_name,
      unit_id: e.unit_id,
      x: e.col * gridSize,
      y: e.row * gridSize,
      width: (e.width || 1) * gridSize,
      height: (e.height || 1) * gridSize,
      category: e.category,
      type: e.category === 'token' ? 'npc' : 'doodad',
      isHazard: e.isHazard,
      hazardDamage: e.hazardDamage,
      isCover: e.isCover,
      coverRating: e.coverRating,
      isDecal: e.isDecal,
      decalType: e.decalType
    }));

    // Interactive Doors (both portal objects and wall barrier segments)
    const newDoorObjects = [];
    const newWalls = [];

    (doors || []).forEach(d => {
      const isBarricaded = Boolean(d.isBarricaded);
      const doorName = isBarricaded 
        ? 'Barricaded Blast Door' 
        : (d.doorType === 'airlock' ? 'Airlock Blast Door' : 'Security Bulkhead');

      newDoorObjects.push({
        id: `portal-${Date.now()}-${d.col}-${d.row}`,
        name: doorName,
        label: isBarricaded ? 'Barricaded Door' : (d.doorType === 'airlock' ? 'Airlock' : 'Door'),
        x: d.col * gridSize + gridSize / 2,
        y: d.row * gridSize + gridSize / 2,
        width: gridSize,
        height: gridSize,
        category: 'door',
        type: 'portal',
        color: isBarricaded ? '#ef4444' : (d.doorType === 'airlock' ? '#38bdf8' : '#f59e0b'),
        isOpen: false,
        isLocked: isBarricaded || Boolean(d.isLocked),
        isBarricaded
      });

      newWalls.push(createWallSegment(
        { x: d.col * gridSize, y: d.row * gridSize + gridSize / 2 },
        { x: (d.col + 1) * gridSize, y: d.row * gridSize + gridSize / 2 },
        WALL_TYPES.DOOR,
        {
          id: `wall-door-${Date.now()}-${d.col}-${d.row}`,
          label: doorName,
          doorState: isBarricaded ? DOOR_STATES.LOCKED : DOOR_STATES.CLOSED,
          breachHp: isBarricaded ? 80 : 40,
          athleticsDc: isBarricaded ? 22 : 16,
          hackDc: isBarricaded ? 18 : 14,
          color: isBarricaded ? '#ef4444' : (d.doorType === 'airlock' ? '#38bdf8' : '#f59e0b')
        }
      ));
    });

    // Dynamic Lights
    const newLights = (lights || []).map(lt => {
      const anim = lt.animation || 'steady';
      return {
        id: lt.id || `light-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        name: anim === 'flicker' ? 'Flickering Luminary' : anim === 'pulse' ? 'Warning Beacon' : 'Tactical Luminary',
        x: lt.col * gridSize + gridSize / 2,
        y: lt.row * gridSize + gridSize / 2,
        radius: (lt.radius || 3.5) * gridSize,
        color: lt.color || '#f59e0b',
        intensity: lt.intensity ?? 0.85,
        animation: anim
      };
    });

    const updatePayload = {
      objects: [...(currentMap.objects || []), ...newObjects, ...newDoorObjects],
      walls: [...(currentMap.walls || []), ...newWalls],
      lights: [...(currentMap.lights || []), ...newLights]
    };

    if (atmosphere?.ambient_color) {
      updatePayload.ambientLight = atmosphere.ambient_color;
      updatePayload.ambientLightColor = atmosphere.ambient_color;
    }
    if (atmosphere?.weather) {
      updatePayload.weatherFx = atmosphere.weather;
      updatePayload.atmosphericWeather = atmosphere.weather;
      updatePayload.atmosphericPresetId = atmosphere.weather;
    }
    if (atmosphere?.ambient_color || atmosphere?.weather) {
      updatePayload.lighting = {
        ...(currentMap.lighting || {}),
        ...(atmosphere?.ambient_color ? { tint: atmosphere.ambient_color, ambientColor: atmosphere.ambient_color } : {}),
        ...(atmosphere?.weather ? { presetId: atmosphere.weather } : {})
      };
    }

    updateMap(activeMapId, updatePayload);
    showToast({
      type: 'success',
      text: `Spatial Decorator injected ${newObjects.length} entities, ${newLights.length} lights, and ${newDoorObjects.length} doors!`
    });
    setActiveStudioTab('canvas');
  };

  // Sync defaultRole prop
  useEffect(() => {
    if (defaultRole && defaultRole !== vttRole) {
      setVttRole(defaultRole);
    }
  }, [defaultRole]);

  // Synchronize rails with VTT role
  useEffect(() => {
    if (vttRole === 'operative') {
      setIsRightRailCollapsed(true);
    }
  }, [vttRole]);

  // Auto-bootstrap starter maps if universe has no maps
  useEffect(() => {
    if (availableMaps.length === 0 && addMap) {
      const starters = getStarterMapsCollection();
      starters.forEach(m => addMap(m));
      if (starters[0] && setActiveMapId) {
        setActiveMapId(starters[0].id);
      }
    }
  }, [availableMaps.length, addMap, setActiveMapId]);

  // Listen for scene & map control events from rail
  useEffect(() => {
    const handleOpenNewMap = () => setIsModalOpen(true);
    const handleLoadStarship = () => {
      if (addMap) {
        const starship = createDerelictStarshipMap();
        addMap(starship);
        if (setActiveMapId) setActiveMapId(starship.id);
        AudioService.playCriticalChime(true);
      }
    };
    const handleLoadOutpost = () => {
      if (addMap) {
        const outpost = createResearchOutpostMap();
        addMap(outpost);
        if (setActiveMapId) setActiveMapId(outpost.id);
        AudioService.playCriticalChime(true);
      }
    };

    const offNewMap = VttEventBus.on('open-new-map-modal', handleOpenNewMap);
    const offStarship = VttEventBus.on('load-preset-starship', handleLoadStarship);
    const offOutpost = VttEventBus.on('load-preset-outpost', handleLoadOutpost);

    return () => {
      offNewMap();
      offStarship();
      offOutpost();
    };
  }, [addMap, setActiveMapId]);

  return {
    handleStampAssetOnMap,
    handleEquipTerrainBrush,
    handleApplyPcgTerrain,
    handleApplyDecorations
  };
}
