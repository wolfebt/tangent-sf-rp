import React from 'react';
import { showToast } from '../../../../context/ToastContext';
import { AudioService } from '../../../../services/audioService';
import { normalizeElementType } from '../../ElementForge/elementSchemas';
import { normalizeMapObject } from '../../../../utils/storyAssetAdapter';
import { snapPointToGrid } from '../map/gridGeometry';
import { compileAssetUnitStamp } from '../../../../engine/assets/assetStampCompiler';

export function useMapMakerSummonHandlers({
  currentMap,
  isStoryReadOnly,
  position,
  stageSize,
  scale,
  recordHistory,
  updateMap,
  activeMapId,
  tokens,
  objects,
  containerRef,
  gridSize,
  gridMode,
  gridSnap,
  handleSummonHeroToken,
  setSelectedId
}) {
  const handleSummonOmnicortexAsset = (item, category, targetPos = null) => {
    if (!currentMap) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }

    const posX = targetPos?.x !== undefined ? targetPos.x : Math.round((-position.x + stageSize.width / 2) / scale);
    const posY = targetPos?.y !== undefined ? targetPos.y : Math.round((-position.y + stageSize.height / 2) / scale);

    const cat = (category || item.category || item._categoryKey || '').toLowerCase();
    const isUnit = ['bestiary', 'adversaries', 'creatures', 'npc', 'enemies'].some(k => cat.includes(k)) || item.type === 'adversary' || item.type === 'npc';
    const isVehicle = ['vehicles', 'starships', 'mechs'].some(k => cat.includes(k));
    const isHazard = ['hazards', 'traps', 'environment'].some(k => cat.includes(k));

    recordHistory();

    if (isUnit || isVehicle) {
      const newUnitToken = {
        id: `token_omnicortex_${item.id || Date.now()}_${Math.floor(Math.random()*1000)}`,
        type: isVehicle ? 'vehicle' : 'hostile',
        omnicortexId: item.id,
        omnicortexCategory: category || item.category || item._categoryKey,
        linkedOmnicortexItem: item,
        label: item.name || item.title || (isVehicle ? 'Vehicle' : 'Adversary'),
        avatarUrl: item.avatarUrl || item.imageUrl || null,
        x: posX,
        y: posY,
        radius: isVehicle ? 45 : 35,
        fill: isVehicle ? '#eab308' : '#ef4444',
        layerId: 'layer_tokens'
      };

      updateMap(activeMapId, { tokens: [...tokens, newUnitToken] });
      AudioService.playTerminalBeep(1100, 0.03);
      showToast({ type: 'success', text: `Added ${newUnitToken.label} to map` });
    } else {
      // Weapon / Armor / Gear / Loot or Hazard Placeable Object
      const newObject = {
        id: `obj_omnicortex_${item.id || Date.now()}_${Math.floor(Math.random()*1000)}`,
        type: isHazard ? 'hazard' : 'loot_cache',
        shape: isHazard ? 'circle' : 'rect',
        x: posX - 25,
        y: posY - 25,
        width: 50,
        height: 50,
        radius: 25,
        label: item.name || item.title || (isHazard ? 'Hazard' : 'Loot Cache'),
        color: isHazard ? '#f97316' : '#22d3ee',
        layerId: 'layer_objects',
        omnicortexId: item.id,
        omnicortexCategory: category || item.category || item._categoryKey,
        linkedOmnicortexItem: item,
        isInteractive: true,
        hazard: isHazard
      };

      updateMap(activeMapId, { objects: [...objects, newObject] });
      AudioService.playTerminalBeep(950, 0.05);
      showToast({ type: 'success', text: `Added ${newObject.label} to map` });
    }
  };

  const handleSummonStoryElement = (element, targetPos = null) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Read-only story: unlock or clone project before placing elements onto the map.' });
      return;
    }
    if (!currentMap || !element) return;

    const posX = targetPos?.x !== undefined ? targetPos.x : Math.round((-position.x + stageSize.width / 2) / scale);
    const posY = targetPos?.y !== undefined ? targetPos.y : Math.round((-position.y + stageSize.height / 2) / scale);

    const rawType = element.type || 'Scene';
    const type = element.fields?.isTrap || rawType === 'Hazard' ? 'Hazard' : normalizeElementType(rawType);
    recordHistory();

    if (type === 'Persona') {
      const pFields = element.fields || element;

      // Ingest authored autonomous script if present
      let parsedScript = null;
      const rawScript = pFields.vttScript || element.script;
      if (rawScript) {
        if (typeof rawScript === 'object') {
          parsedScript = rawScript;
        } else if (typeof rawScript === 'string') {
          try {
            parsedScript = JSON.parse(rawScript);
          } catch (e) {
            parsedScript = null;
          }
        }
      }

      if (!parsedScript) {
        parsedScript = {
          type: 'dialogue_bark',
          behaviorProfile: pFields.mcmRole?.toLowerCase() || 'tactical',
          moraleThreshold: 0.25,
          alertBark: pFields.voice || pFields.mannerisms || 'Greetings, operator.'
        };
      }

      // Initialize patrol waypoints if not yet populated
      if (parsedScript.type === 'patrol' && (!Array.isArray(parsedScript.waypoints) || parsedScript.waypoints.length === 0)) {
        parsedScript.waypoints = [
          { x: posX, y: posY },
          { x: posX + 160, y: posY },
          { x: posX + 160, y: posY + 140 },
          { x: posX, y: posY + 140 }
        ];
      }

      const designation = pFields.mcmDesignation || element.designation || 'Adversary';
      const tokenFill = designation === 'Ally' ? '#10b981' : (designation === 'Adversary' ? '#ef4444' : '#a855f7');

      const newNpcToken = {
        id: `token_persona_${element.id || Date.now()}_${Math.floor(Math.random()*1000)}`,
        type: 'npc',
        storyElementId: element.id,
        storyElementType: 'Persona',
        linkedStoryElement: element,
        label: pFields['char-name'] || element.name || element.title || 'NPC Persona',
        name: pFields['char-name'] || element.name || element.title || 'NPC Persona',
        avatarUrl: element.avatarUrl || element.imageUrl || null,
        x: posX,
        y: posY,
        radius: 35,
        fill: tokenFill,
        layerId: 'layer_tokens',
        designation,
        role: pFields.mcmRole || 'Tactical',
        behaviorProfile: parsedScript.behaviorProfile || pFields.mcmRole?.toLowerCase() || 'tactical',
        weapon: pFields.weapon || 'Plasma Carbine',
        armor: pFields.armor || 'Standard Armor',
        script: parsedScript,
        relations: {
          stance: pFields.relationsStance || 'Hostile',
          vipTarget: pFields.vipTarget || null,
          rivalTarget: pFields.rivalTarget || null
        }
      };
      updateMap(activeMapId, { tokens: [...tokens, newNpcToken] });
      AudioService.playTerminalBeep(1100, 0.1);
      showToast({ type: 'success', text: `Placed NPC: ${newNpcToken.label}` });
    } else if (type === 'Hazard' || type === 'Trap' || type === 'hazard') {
      const newTrap = normalizeMapObject({
        id: `obj_trap_${element.id || Date.now()}_${Math.floor(Math.random()*1000)}`,
        type: 'hazard',
        isTrap: true,
        trapType: element.trapType || 'proximity_plasma_mine',
        trapState: 'armed',
        storyElementId: element.id,
        storyElementType: 'Hazard',
        linkedStoryElement: element,
        label: element.name || element.title || 'Reactive Trap',
        color: '#ef4444',
        shape: 'circle',
        x: posX - 25,
        y: posY - 25,
        radius: 30,
        width: 60,
        height: 60,
        saveDc: element.dc || 14,
        damageDice: element.damage || '2d10',
        baseDamage: 14,
        hazard: 'plasma',
        layerId: 'layer_objects'
      });
      updateMap(activeMapId, { objects: [...objects, newTrap] });
      AudioService.playTerminalBeep(880, 0.08);
      showToast({ type: 'info', text: `Placed Trap: ${newTrap.label}` });
    } else {
      const glyphColors = {
        Scene: '#f43f5e',
        Clue: '#f59e0b',
        Handout: '#38bdf8',
        Item: '#10b981',
        Encounter: '#ef4444',
        Faction: '#6366f1',
        Technology: '#d946ef',
        World: '#0ea5e9'
      };
      const nodeColor = glyphColors[type] || '#22d3ee';
      const newStoryObject = normalizeMapObject({
        id: `obj_ade_${element.id || Date.now()}_${Math.floor(Math.random()*1000)}`,
        type: 'story_element',
        isStoryElement: true,
        storyElementType: type,
        storyElementId: element.id,
        linkedStoryElement: element,
        label: element.name || element.title || `${type} Node`,
        color: nodeColor,
        shape: type === 'Clue' || type === 'Item' ? 'star' : (type === 'Scene' ? 'circle' : 'rect'),
        x: posX - 25,
        y: posY - 25,
        width: 50,
        height: 50,
        radius: 25,
        imageUrl: element.imageUrl || element.avatarUrl || '',
        layerId: 'layer_objects',
        isInteractive: true
      });
      updateMap(activeMapId, { objects: [...objects, newStoryObject] });
      AudioService.playTerminalBeep(920, 0.08);
      showToast({ type: 'success', text: `Placed Story Node: ${newStoryObject.label}` });
    }
  };

  const handleStageDrop = (e) => {
    e.preventDefault();
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    const raw = e.dataTransfer.getData('application/json');
    if (!raw || !currentMap) return;

    try {
      const data = JSON.parse(raw);
      const rect = containerRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const gSize = Math.max(15, currentMap?.gridSize || gridSize || 50);
      const activeGridMode = currentMap?.gridMode || gridMode || 'hex';
      const worldPt = snapPointToGrid(
        { x: (mouseX - position.x) / scale, y: (mouseY - position.y) / scale },
        gSize,
        activeGridMode,
        gridSnap
      );

      if (data.type === 'story_element') {
        handleSummonStoryElement(data.element, worldPt);
      } else if (data.type === 'folio_hero_token') {
        handleSummonHeroToken(data, worldPt);
      } else if (data.type === 'omnicortex_asset') {
        handleSummonOmnicortexAsset(data.item, data.category, worldPt);
      } else if (data.assetUnit || data.defaultProps?.assetUnit) {
        const droppedUnit = data.assetUnit || data.defaultProps.assetUnit;
        recordHistory('Drop Studio Asset');
        const compiled = compileAssetUnitStamp(droppedUnit, {
          x: worldPt.x,
          y: worldPt.y,
          gridSize: gSize,
          mapScale: currentMap.type
        });
        const updates = {};
        if (compiled.object) updates.objects = [...(currentMap.objects || []), compiled.object];
        if (compiled.token) updates.tokens = [...(currentMap.tokens || []), compiled.token];
        if (compiled.terrain) updates.terrains = [...(currentMap.terrains || []), compiled.terrain];
        if (compiled.walls.length > 0) updates.walls = [...(currentMap.walls || []), ...compiled.walls];
        if (compiled.lights.length > 0) updates.lights = [...(currentMap.lights || []), ...compiled.lights];
        updateMap(activeMapId, updates);
        const primary = compiled.object || compiled.token || compiled.terrain || compiled.walls[0];
        if (primary?.id) setSelectedId(primary.id);
        showToast({ type: 'success', text: `Stamped "${droppedUnit.name || 'Asset'}" at canvas drop.` });
      }
    } catch (err) {
      console.warn('Failed to parse dropped token/asset:', err);
    }
  };

  return {
    handleSummonOmnicortexAsset,
    handleSummonStoryElement,
    handleStageDrop
  };
}
