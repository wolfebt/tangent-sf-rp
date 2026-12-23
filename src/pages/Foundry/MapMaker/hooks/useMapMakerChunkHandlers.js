import React from 'react';
import { showToast } from '../../../../context/ToastContext';
import { findBestSocketSnap, compileChunkToMapElements, transformChunkBlueprint, computeWorldPerimeterSockets, weldChunkWallsAndDoors, retransformPlacedChunkInstance, explodeChunkInstance, deletePlacedChunkInstance } from '../../../../services/mapChunkCompilerService';
import { AudioService } from '../../../../services/audioService';

export function useMapMakerChunkHandlers({
  currentMap,
  selectedChunk,
  isStoryReadOnly,
  gridSize,
  magneticSnapEnabled,
  chunkInstances,
  chunkRotationDeg,
  chunkFlipX,
  chunkFlipY,
  allAvailableChunks,
  chunkSettings,
  chunkSlotOverrides,
  walls,
  updateMap,
  activeMapId,
  terrains,
  objects,
  lights,
  setSelectedId,
  addCustomChunk,
  setSelectedChunk,
  recordHistory
}) {
  const handleStampChunkAtPos = (pos) => {
    if (!currentMap || !selectedChunk) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    const gSize = Math.max(15, gridSize || 50);
    let targetCol = Math.floor(pos.x / gSize);
    let targetRow = Math.floor(pos.y / gSize);

    let snapMatch = null;
    if (magneticSnapEnabled && chunkInstances.length > 0) {
      snapMatch = findBestSocketSnap(
        selectedChunk,
        targetCol,
        targetRow,
        gSize,
        chunkRotationDeg,
        chunkFlipX,
        chunkFlipY,
        chunkInstances,
        allAvailableChunks
      );
      if (snapMatch) {
        targetCol = snapMatch.snappedCol;
        targetRow = snapMatch.snappedRow;
      }
    }

    const compiled = compileChunkToMapElements(selectedChunk, {
      targetCol,
      targetRow,
      gridSize: gSize,
      rotationDeg: chunkRotationDeg,
      flipX: chunkFlipX,
      flipY: chunkFlipY,
      settings: chunkSettings,
      slotOverrides: chunkSlotOverrides
    });

    // Gather existing world sockets for automatic door welding
    const existingSockets = [];
    for (const inst of chunkInstances) {
      const bp = inst.blueprintSnapshot || allAvailableChunks.find(b => b.chunkId === inst.chunkId);
      if (!bp) continue;
      const transExisting = transformChunkBlueprint(bp, inst.rotationDeg, inst.flipX, inst.flipY);
      existingSockets.push(
        ...computeWorldPerimeterSockets(
          transExisting,
          inst.col * gSize,
          inst.row * gSize,
          gSize,
          inst.instanceId
        )
      );
    }

    const weldedWalls = weldChunkWallsAndDoors(
      walls,
      compiled.walls,
      compiled.worldSockets,
      existingSockets
    );

    updateMap(activeMapId, {
      terrains: [...terrains, ...compiled.terrains],
      walls: weldedWalls,
      objects: [...objects, ...compiled.objects],
      lights: [...lights, ...compiled.lights],
      chunkInstances: [...chunkInstances, compiled.instanceRecord]
    });

    if (compiled.objects[0]) {
      setSelectedId(compiled.objects[0].id);
    } else if (compiled.terrains[0]) {
      setSelectedId(compiled.terrains[0].id);
    }

    AudioService.playTerminalBeep(1040, 0.06);
    showToast({
      type: 'success',
      text: `Stamped "${selectedChunk.name}" (North: ${compiled.instanceRecord.northSide}${snapMatch ? ' • Socket Welded!' : ''})`
    });
  };

  const handleRetransformChunkInstance = (instanceId, updates) => {
    if (!currentMap) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    recordHistory('Transform Placed Chunk');
    const updatedMap = retransformPlacedChunkInstance(
      currentMap,
      instanceId,
      updates,
      allAvailableChunks
    );
    updateMap(activeMapId, {
      terrains: updatedMap.terrains,
      walls: updatedMap.walls,
      objects: updatedMap.objects,
      lights: updatedMap.lights,
      chunkInstances: updatedMap.chunkInstances
    });
    AudioService.playTerminalBeep(960, 0.04);
  };

  const handleExplodeChunkInstance = (instanceId) => {
    if (!currentMap) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    recordHistory('Unpack Chunk to Standalone Tiles');
    const updatedMap = explodeChunkInstance(currentMap, instanceId);
    updateMap(activeMapId, {
      terrains: updatedMap.terrains,
      walls: updatedMap.walls,
      objects: updatedMap.objects,
      lights: updatedMap.lights,
      chunkInstances: updatedMap.chunkInstances
    });
    showToast({ type: 'info', text: 'Unpacked chunk instance into standalone tiles, walls, and props.' });
  };

  const handleDeleteChunkInstance = (instanceId) => {
    if (!currentMap) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    recordHistory('Delete Placed Chunk');
    const updatedMap = deletePlacedChunkInstance(currentMap, instanceId);
    updateMap(activeMapId, {
      terrains: updatedMap.terrains,
      walls: updatedMap.walls,
      objects: updatedMap.objects,
      lights: updatedMap.lights,
      chunkInstances: updatedMap.chunkInstances
    });
    setSelectedId(null);
    showToast({ type: 'info', text: 'Deleted placed chunk instance.' });
  };

  const handleSaveInstanceAsBlueprint = (chunkInstance) => {
    const baseBp =
      chunkInstance.blueprintSnapshot ||
      allAvailableChunks.find(b => b.chunkId === chunkInstance.chunkId);
    if (!baseBp) return;
    const baked = transformChunkBlueprint(
      baseBp,
      chunkInstance.rotationDeg,
      chunkInstance.flipX,
      chunkInstance.flipY
    );
    const customVariant = {
      ...baked,
      chunkId: `chunk_custom_${Date.now()}`,
      name: `${baseBp.name} (${chunkInstance.northSide} Variant)`,
      defaultSettings: { ...chunkInstance.settings },
      isCustom: true,
      updatedAt: new Date().toISOString()
    };
    if (addCustomChunk) addCustomChunk(customVariant);
    setSelectedChunk(customVariant);
    showToast({
      type: 'success',
      text: `Saved "${customVariant.name}" to your Custom Chunk Library!`
    });
  };

  return {
    handleStampChunkAtPos,
    handleRetransformChunkInstance,
    handleExplodeChunkInstance,
    handleDeleteChunkInstance,
    handleSaveInstanceAsBlueprint
  };
}
