import React, { useRef, useState, useEffect, useCallback, useMemo, Suspense } from 'react';
import { lazyWithRetry } from '../../../utils/lazyWithRetry';
import { useSearchParams, useNavigate } from 'react-router-dom';
import MapMakerPixiCanvas from './pixi/MapMakerPixiCanvas';
import { useCampaign, formatExportFilename } from '../../../context/CampaignContext';
import { v4 as uuidv4 } from 'uuid';
import { produce } from 'immer';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { showToast } from '../../../context/ToastContext';
import VttCommandDrawer from './map/VttCommandDrawer';
import { createTacticalPing, filterExpiredPings } from '../../../services/mapPingService';
import { createDefaultTeamRoster, canUserControlToken, isUserArchitect, VTT_ROLES } from '../../../services/vttTeamService';

import { MAP_TYPES, DEFAULT_LAYERS, MASTER_TERRAINS, MASTER_OBJECTS, PENCIL_COLORS, PENCIL_WIDTHS, TEXT_COLORS } from '../../../components/Tactical/constants/MapConstants';
import UvttImportModal from '../../../components/Tactical/modals/UvttImportModal';
import { computeVisibilityPolygon } from '../../../services/raycastVisionService';
import { toggleDoorState, createWallSegment, WALL_TYPES, DOOR_STATES } from '../../../schemas/vttWallSchema';
import { useMapBezierAndExport } from './hooks/useMapBezierAndExport';
import MapUnderlayCalibrationModal from '../../../components/Tactical/modals/MapUnderlayCalibrationModal';
import SpatialAudio from '../../../services/spatialAudioService';
import MapToolbar from './map/MapToolbar';
import ArchitectConsoleRail from '../../../components/Tactical/rails/ArchitectConsoleRail';
import MapMetadataPanel from './map/MapMetadataPanel';
import MapKeyPanel from './map/MapKeyPanel';
import OmnicortexAssetDrawer from '../../../components/Tactical/drawers/OmnicortexAssetDrawer';
import StoryElementsDrawer from './map/StoryElementsDrawer';
import StoryElementModal from './map/StoryElementModal';
import { normalizeElementType } from '../ElementForge/elementSchemas';
import { DBMItemModal } from '../../../components/DBM/DBMItemModal';
import { StoryFoundryGuideModal } from '../../../components/StoryFoundry/StoryFoundryGuideModal';
import { AudioService } from '../../../services/audioService';
const MapMaker3DPreviewModal = lazyWithRetry(() => import('./components/MapMaker3DPreviewModal'));

import { useMapHistory } from '../../../components/Tactical/hooks/useMapHistory';
import { useMapCanvasEvents } from './hooks/useMapCanvasEvents';
import { UnifiedRelationalSelectorModal } from '../../../components/DBM/UnifiedRelationalSelectorModal';
import { 
  getStarterMapsCollection, 
  createDerelictStarshipMap, 
  createResearchOutpostMap 
} from '../../../components/VTT/stage/defaultMaps';

import { VttEventBus } from '../../../utils/vttEventBus';
import { MapMakerTabBar } from './components/MapMakerTabBar';
import { AssetStudioTab } from './components/AssetStudioTab';
import { PcgAiStudioTab } from '../../../components/Tactical/studios/PcgAiStudioTab';
import { VttExportTab } from './components/VttExportTab';
import { compileAssetUnitStamp } from '../../../engine/assets/assetStampCompiler';
import { useAssetUnitStore } from '../../../engine/assets/assetUnitStore';
import { auth } from '../../../firebase';
import { snapPointToGrid } from './map/gridGeometry';
import { normalizeMapObject } from '../../../utils/storyAssetAdapter';
import { SelectedElementInspectorBar } from '../../../components/Tactical/inspectors/SelectedElementInspectorBar';
import { MobileTacticalBlocker } from '../../../components/StoryFoundry/MobileTacticalBlocker';
import { useIsMobile } from '../../../hooks/useIsMobile';
const ChunkStudioModal = lazyWithRetry(() => import('../../../components/Tactical/studios/ChunkStudioModal'));
import { PlacedChunkInspectorBar } from '../../../components/Tactical/inspectors/PlacedChunkInspectorBar';
import { SCIENCE_FANTASY_SEED_CHUNKS } from '../../../data/seed_chunks/science_fantasy_chunks';
import {
  compileChunkToMapElements,
  transformChunkBlueprint,
  computeWorldPerimeterSockets,
  findBestSocketSnap,
  weldChunkWallsAndDoors,
  retransformPlacedChunkInstance,
  explodeChunkInstance,
  deletePlacedChunkInstance,
  extractChunkFromMapSelection
} from '../../../services/mapChunkCompilerService';
import { useMapMakerPcgHandlers } from './hooks/useMapMakerPcgHandlers';
import { useMapMakerChunkHandlers } from './hooks/useMapMakerChunkHandlers';
import { MapMakerShortcutsModal } from './components/MapMakerShortcutsModal';
import { MapMakerTopInspectors } from './components/MapMakerTopInspectors';
import { MapMakerCanvasWorkspace } from './components/MapMakerCanvasWorkspace';
import { MapMakerStudioTabsAndModals } from './components/MapMakerStudioTabsAndModals';
import { useMapMakerSummonHandlers } from './hooks/useMapMakerSummonHandlers';

const MapPane = ({ mapExportPngRef, defaultRole = 'architect', onBackToStory, onSwitchView }) => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });

  // Floating Toolboxes Toggle State
  const [showOmnicortexDrawer, setShowOmnicortexDrawer] = useState(false);
  const [showStoryDrawer, setShowStoryDrawer] = useState(false);
  const [inspectingStoryElement, setInspectingStoryElement] = useState(null);
  const [inspectingOmnicortexItem, setInspectingOmnicortexItem] = useState(null);
  const [showMetadataPanel, setShowMetadataPanel] = useState(false);
  const [showKeyPanel, setShowKeyPanel] = useState(true);

  // Tools & UI State
  const [activeTool, setActiveTool] = useState('select');
  const [gridMode, setGridMode] = useState('hex');
  const [terrainRenderMode, setTerrainRenderMode] = useState('organic'); // 'organic' (default smooth vector) or 'hex' (discrete hex tile grid)


  // Tool Sub-Options State
  const [selectedTerrain, setSelectedTerrain] = useState(MASTER_TERRAINS['Planetary'][0]);
  const [terrainWidth, setTerrainWidth] = useState(30);
  const [softTerrainEdge, setSoftTerrainEdge] = useState(true);
  const [paintRoofLayer, setPaintRoofLayer] = useState(false);
  const [isUnderlayModalOpen, setIsUnderlayModalOpen] = useState(false);
  const [selectedObjectType, setSelectedObjectType] = useState(MASTER_OBJECTS['Planetary'][0]);
  const [selectedWallType, setSelectedWallType] = useState('solid');
  const [doorLockDc, setDoorLockDc] = useState(14);
  const [selectedRegionType, setSelectedRegionType] = useState('roof_zone');
  const [rulerSelectedPace, setRulerSelectedPace] = useState('walk');
  const [activeSensorMode, setActiveSensorMode] = useState('standard_optical');
  const [pencilColor, setPencilColor] = useState(PENCIL_COLORS[0]);
  const [pencilWidth, setPencilWidth] = useState(PENCIL_WIDTHS[1]);
  const [tokenType, setTokenType] = useState('standard');
  const [tokenLabelInput, setTokenLabelInput] = useState('Unit');
  const [tokenOmnicortexData, setTokenOmnicortexData] = useState(null);
  const [isTokenSelectorOpen, setIsTokenSelectorOpen] = useState(false);
  const [textLabelInput, setTextLabelInput] = useState('Sector Alpha');
  const [textColor, setTextColor] = useState(TEXT_COLORS[0]);
  const [textSize, setTextSize] = useState(24);
  const [fogEnabled, setFogEnabled] = useState(false);
  const [fogBrushMode, setFogBrushMode] = useState('paint'); // 'paint' | 'reveal'
  // Dynamic Light Tool State
  const [selectedLightColor, setSelectedLightColor] = useState('#f59e0b');
  const [selectedLightRadius, setSelectedLightRadius] = useState(180);
  const [selectedLightAnimation, setSelectedLightAnimation] = useState('flicker');
  const [isUvttModalOpen, setIsUvttModalOpen] = useState(false);
  const [is3DPreviewOpen, setIs3DPreviewOpen] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const {
    universeState,
    allMaps: contextAllMaps,
    activeMapId,
    setActiveMapId,
    addMap,
    updateMap,
    deleteMap,
    addCustomTerrain,
    updateCustomTerrain,
    deleteCustomTerrain,
    addCustomObject,
    updateCustomObject,
    deleteCustomObject,
    addCustomChunk,
    updateCustomChunk,
    deleteCustomChunk,
    publishSpectatorMap,
    isStoryReadOnly = false
  } = useCampaign();

  const availableMaps = useMemo(
    () => (Array.isArray(contextAllMaps) && contextAllMaps.length > 0 ? contextAllMaps : (universeState?.maps || [])),
    [contextAllMaps, universeState?.maps]
  );

  // Bi-directional synchronization with ?mapId= URL parameter
  useEffect(() => {
    const urlMapId = searchParams.get('mapId');
    if (urlMapId && urlMapId !== activeMapId) {
      const exists = availableMaps.some(m => m.id === urlMapId);
      if (exists) {
        setActiveMapId(urlMapId);
      }
    }
  }, [searchParams, availableMaps]);

  useEffect(() => {
    if (activeMapId && searchParams.get('mapId') !== activeMapId) {
      setSearchParams(prev => {
        const next = new URLSearchParams(prev);
        next.set('mapId', activeMapId);
        return next;
      }, { replace: true });
    }
  }, [activeMapId]);

  const [selectedId, setSelectedId] = useState(null);

  // VTT Tactical Role, Teams, System Options & Ping State
  const [vttRole, setVttRole] = useState(defaultRole); // 'architect' | 'co_architect' | 'operative' | 'spectator'
  const [isVttDrawerOpen, setIsVttDrawerOpen] = useState(false);
  const [teamRoster, setTeamRoster] = useState(() => createDefaultTeamRoster());
  const [activePings, setActivePings] = useState([]);
  const [gridSnap, setGridSnap] = useState(true);
  const [gridSize, setGridSize] = useState(50);
  const [measurementUnit, setMeasurementUnit] = useState('meters');

  // Studio Tabbed Mode & Right Architect Console Rail
  const [activeStudioTab, setActiveStudioTab] = useState('canvas'); // 'canvas' | 'assets' | 'pcg' | 'export'
  const [isRightRailCollapsed, setIsRightRailCollapsed] = useState(false);
  const [isRightRailPinned, setIsRightRailPinned] = useState(false);

  // Hybrid Chunk / Tile System State
  const [selectedChunk, setSelectedChunk] = useState(() => SCIENCE_FANTASY_SEED_CHUNKS[0] || null);
  const [chunkRotationDeg, setChunkRotationDeg] = useState(0);
  const [chunkFlipX, setChunkFlipX] = useState(false);
  const [chunkFlipY, setChunkFlipY] = useState(false);
  const [magneticSnapEnabled, setMagneticSnapEnabled] = useState(true);
  const [chunkSettings, setChunkSettings] = useState(() => ({
    powerState: 'nominal',
    securityTier: 2,
    conditionState: 'pristine',
    biomeThemeOverride: 'chunk_default',
    customParameters: {}
  }));
  const [chunkSlotOverrides, setChunkSlotOverrides] = useState({});
  const [chunkStudioInitialBlueprint, setChunkStudioInitialBlueprint] = useState(null);

  const handleOpenInStage = () => {
    AudioService.playTerminalBeep(1200, 0.03);
    const targetMapId = activeMapId || currentMap?.id;
    if (onSwitchView) {
      onSwitchView('stage', 'setup');
    } else {
      navigate(targetMapId ? `/foundry/story?view=stage&tab=setup&mapId=${targetMapId}` : '/foundry/story?view=stage&tab=setup');
    }
  };

  useEffect(() => {
    if (universeState?.customAssets) {
      useAssetUnitStore.getState().migrateLegacyCustomAssets(universeState.customAssets);
    }
  }, [universeState?.customAssets]);


  const handleSelectToken = (tokenId) => {
    setSelectedId(tokenId);
  };

  // Ping Auto-Decay Timer
  useEffect(() => {
    if (activePings.length === 0) return;
    const interval = setInterval(() => {
      setActivePings(prev => filterExpiredPings(prev));
    }, 1000);
    return () => clearInterval(interval);
  }, [activePings.length]);

  // Handler to drop tactical radar pings
  const handleDropTacticalPing = (pingType, targetX = null, targetY = null) => {
    const safeScale = scale || 1;
    const px = targetX !== null ? targetX : Math.round((-position.x + stageSize.width / 2) / safeScale);
    const py = targetY !== null ? targetY : Math.round((-position.y + stageSize.height / 2) / safeScale);
    const newPing = createTacticalPing(px, py, pingType, null, vttRole === 'operative' ? 'Operator' : 'Architect', '#06b6d4');
    setActivePings(prev => [...prev, newPing]);
    AudioService.playTerminalBeep(newPing.soundFreq, 0.1);
  };

  // Map Creation Modal & Shortcuts Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShortcutsModalOpen, setIsShortcutsModalOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [newMapType, setNewMapType] = useState('Planetary');
  const [newMapTitle, setNewMapTitle] = useState('');
  const [newLayerNameInput, setNewLayerNameInput] = useState('');

  const mapFileInputRef = useRef(null);

  const handleSaveMapToFile = () => {
    if (!currentMap) return;
    const exportPayload = {
      type: "TangentMap",
      version: "1.0",
      map: currentMap
    };
    const jsonStr = JSON.stringify(exportPayload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = formatExportFilename(currentMap.title || 'map', 'map', 'json');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleMapFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.name.endsWith('.json')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          let mapToLoad = data.type === "TangentMap" && data.map ? data.map : (data.id && data.title ? data : null);
          if (mapToLoad) {
            const mapId = uuidv4();
            const newMap = { ...mapToLoad, id: mapId };
            addMap(newMap);
            setActiveMapId(mapId);
          } else {
            showToast({ type: 'error', text: 'Invalid map JSON file format.' });
          }
        } catch (err) {
          console.error(err);
          showToast({ type: 'error', text: 'Failed to parse map JSON file.' });
        }
      };
      reader.readAsText(file);
    }
    e.target.value = '';
  };

  const handleDeleteActiveMap = async () => {
    if (!currentMap) return;
    const targetTitle = currentMap.title || 'Untitled Map';
    if (availableMaps.length <= 1) {
      if (await confirmTypedDeletion(targetTitle, 'tactical sector map and reset to blank')) {
        const newBlankId = uuidv4();
        addMap({
          id: newBlankId,
          title: 'New Sector Map',
          type: 'Sector',
          gridMode: 'hex',
          lines: [],
          tokens: [],
          terrains: [],
          objects: [],
          texts: [],
          fog: [],
          layers: DEFAULT_LAYERS
        });
        deleteMap(currentMap.id);
        setActiveMapId(newBlankId);
      }
      return;
    }
    if (await confirmTypedDeletion(targetTitle, 'tactical sector map')) {
      const nextMap = availableMaps.find(m => m.id !== currentMap.id);
      deleteMap(currentMap.id);
      if (nextMap) {
        setActiveMapId(nextMap.id);
      }
    }
  };

  const currentMap = availableMaps.find(m => m.id === activeMapId);
  const lines = currentMap?.lines || [];
  const tokens = currentMap?.tokens || [];
  const terrains = currentMap?.terrains || [];
  const objects = currentMap?.objects || [];
  const texts = currentMap?.texts || [];
  const walls = currentMap?.walls || [];
  const lights = currentMap?.lights || [];
  const fog = currentMap?.fog || [];
  const regions = currentMap?.regions || [];
  const mapLayers = React.useMemo(() => {
    const raw = currentMap?.layers || DEFAULT_LAYERS;
    if (raw.some((l) => l.id === 'layer_roof')) return raw;
    const roofEntry = { id: 'layer_roof', name: 'Roof & Upper Canopy', visible: true, locked: false };
    const idx = raw.findIndex((l) => l.id === 'layer_annotations');
    if (idx === -1) return [...raw, roofEntry];
    return [...raw.slice(0, idx), roofEntry, ...raw.slice(idx)];
  }, [currentMap?.layers]);
  const chunkInstances = currentMap?.chunkInstances || [];

  useEffect(() => {
    if (currentMap?.gridSize) setGridSize(currentMap.gridSize);
    if (currentMap?.gridMode) setGridMode(currentMap.gridMode);
  }, [currentMap?.id]);
  const allAvailableChunks = React.useMemo(() => {
    const customList = universeState?.customAssets?.chunks || [];
    return [...customList, ...SCIENCE_FANTASY_SEED_CHUNKS];
  }, [universeState?.customAssets?.chunks]);

  const { undoStack, redoStack, recordHistory, handleUndo, handleRedo } = useMapHistory({
    currentMap, lines, tokens, terrains, objects, texts, walls, lights, regions, fog, mapLayers, updateMap, activeMapId,
    enabled: activeStudioTab === 'canvas'
  });

  const { handleStampChunkAtPos, handleRetransformChunkInstance, handleExplodeChunkInstance, handleDeleteChunkInstance, handleSaveInstanceAsBlueprint } = useMapMakerChunkHandlers({ currentMap, selectedChunk, isStoryReadOnly, gridSize, magneticSnapEnabled, chunkInstances, chunkRotationDeg, chunkFlipX, chunkFlipY, allAvailableChunks, chunkSettings, chunkSlotOverrides, walls, updateMap, activeMapId, terrains, objects, lights, setSelectedId, addCustomChunk, setSelectedChunk, recordHistory });
  const { handleStampAssetOnMap, handleEquipTerrainBrush, handleApplyPcgTerrain, handleApplyDecorations } = useMapMakerPcgHandlers({ currentMap, isStoryReadOnly, recordHistory, stageSize, gridSize, updateMap, activeMapId, setSelectedId, setActiveStudioTab, setSelectedTerrain, setActiveTool, defaultRole, vttRole, setVttRole, setIsRightRailCollapsed, availableMaps, addMap, setActiveMapId, setIsModalOpen });

  const isLayerVisible = useCallback((layerId) => {
    const l = mapLayers.find(item => item.id === layerId);
    return l ? l.visible : true;
  }, [mapLayers]);

  const isLayerLocked = useCallback((layerId) => {
    const l = mapLayers.find(item => item.id === layerId);
    return l ? l.locked : false;
  }, [mapLayers]);

  const handleBlockedCanvasAction = useCallback((reason, layerId) => {
    if (reason === 'readonly') {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    if (reason === 'locked') {
      const layerName = mapLayers.find(l => l.id === layerId)?.name || layerId || 'target layer';
      showToast({ type: 'warning', text: `Layer locked: unlock "${layerName}" to edit.` });
    }
  }, [mapLayers]);

  const {
    scale, setScale, position, setPosition,
    isDrawing,
    activeStrokePreview,
    handleWheel, handleMouseDown, handleMouseMove, handleMouseUp,
    wallStartPoint, wallPreviewEnd, rulerWaypoints, setRulerWaypoints, rulerPointer, setRulerPointer, clearRuler,
    zoomBy, panBy, chunkPointerPos, chunkCaptureMarquee, setChunkCaptureMarquee
  } = useMapCanvasEvents({
    currentMap, activeMapId, updateMap, recordHistory,
    activeTool, lines, terrains, walls, fog, fogBrushMode, objects, tokens, texts, lights,
    pencilColor, pencilWidth, selectedTerrain, terrainWidth, softTerrainEdge, paintRoofLayer, selectedObjectType,
    selectedWallType, doorLockDc,
    selectedLightColor, selectedLightRadius, selectedLightAnimation,
    tokenType, tokenLabelInput, tokenOmnicortexData, textLabelInput, textColor, textSize,
    regions, selectedRegionType,
    onStampChunk: handleStampChunkAtPos,
    isStoryReadOnly,
    isLayerLocked,
    gridSnap,
    gridSize: currentMap?.gridSize || gridSize,
    gridMode: currentMap?.gridMode || gridMode,
    terrainRenderMode,
    onBlockedAction: handleBlockedCanvasAction
  });

  // Compute live Ghost Preview & Magnetic Socket Snap for activeTool === 'chunk'
  const chunkGhostPreviewData = React.useMemo(() => {
    if (activeTool !== 'chunk' || !selectedChunk || !chunkPointerPos) return null;
    const gSize = Math.max(15, gridSize || 50);
    let targetCol = Math.floor(chunkPointerPos.x / gSize);
    let targetRow = Math.floor(chunkPointerPos.y / gSize);

    let snapCandidate = null;
    if (magneticSnapEnabled && chunkInstances.length > 0) {
      snapCandidate = findBestSocketSnap(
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
      if (snapCandidate) {
        targetCol = snapCandidate.snappedCol;
        targetRow = snapCandidate.snappedRow;
      }
    }

    const transformedBlueprint = transformChunkBlueprint(
      selectedChunk,
      chunkRotationDeg,
      chunkFlipX,
      chunkFlipY
    );
    const originX = targetCol * gSize;
    const originY = targetRow * gSize;
    const worldSockets = computeWorldPerimeterSockets(
      transformedBlueprint,
      originX,
      originY,
      gSize,
      'ghost'
    );

    return {
      originX,
      originY,
      targetCol,
      targetRow,
      transformedBlueprint,
      worldSockets,
      snapCandidate
    };
  }, [
    activeTool,
    selectedChunk,
    chunkPointerPos,
    gridSize,
    magneticSnapEnabled,
    chunkInstances,
    chunkRotationDeg,
    chunkFlipX,
    chunkFlipY,
    allAvailableChunks
  ]);

  // Identify if the currently selected element belongs to a PlacedChunkInstance
  const selectedChunkInstance = React.useMemo(() => {
    if (!selectedId || !chunkInstances.length) return null;
    const directInst = chunkInstances.find(inst => inst.instanceId === selectedId);
    if (directInst) return directInst;

    const matchEl =
      objects.find(o => o.id === selectedId) ||
      walls.find(w => w.id === selectedId) ||
      terrains.find(t => t.id === selectedId) ||
      lights.find(l => l.id === selectedId);
    if (matchEl?.chunkInstanceId) {
      return chunkInstances.find(inst => inst.instanceId === matchEl.chunkInstanceId) || null;
    }
    return null;
  }, [selectedId, chunkInstances, objects, walls, terrains, lights]);

  const handleCaptureMarqueeAsChunk = () => {
    if (!currentMap || !chunkCaptureMarquee) return;
    const minX = Math.min(chunkCaptureMarquee.startX, chunkCaptureMarquee.endX);
    const minY = Math.min(chunkCaptureMarquee.startY, chunkCaptureMarquee.endY);
    const width = Math.max(50, Math.abs(chunkCaptureMarquee.endX - chunkCaptureMarquee.startX));
    const height = Math.max(50, Math.abs(chunkCaptureMarquee.endY - chunkCaptureMarquee.startY));

    const capturedBp = extractChunkFromMapSelection(
      currentMap,
      { x: minX, y: minY, width, height },
      Math.max(15, gridSize || 50),
      {
        name: `${currentMap.title || 'Sector'} Module (${Math.round(width / (gridSize || 50))}x${Math.round(height / (gridSize || 50))})`,
        category: 'custom',
        scale: currentMap.type || 'Interior'
      }
    );
    if (addCustomChunk) addCustomChunk(capturedBp);
    setSelectedChunk(capturedBp);
    setChunkStudioInitialBlueprint(capturedBp);
    setChunkCaptureMarquee(null);
    setActiveStudioTab('chunks');
    showToast({
      type: 'success',
      text: `Captured ${capturedBp.widthCells}×${capturedBp.heightCells} region as Map Chunk! Opened in Chunk Forge Studio.`
    });
  };

  // Calculate dynamic Line-of-Sight visibility polygon for the active / selected token
  const activeVisionToken = tokens.find(t => t.id === selectedId) || tokens[0];
  const visibilityPolygon = React.useMemo(() => {
    if (!activeVisionToken || !currentMap || walls.length === 0) return null;
    return computeVisibilityPolygon(
      { x: activeVisionToken.x, y: activeVisionToken.y },
      walls,
      {
        maxRadius: 1000,
        bounds: { width: currentMap.width || 3000, height: currentMap.height || 2000 },
        sensorMode: activeSensorMode
      }
    );
  }, [activeVisionToken?.x, activeVisionToken?.y, walls, currentMap?.width, currentMap?.height, activeSensorMode]);

  // Update Spatial Audio listener coordinate whenever active token moves
  useEffect(() => {
    if (isMobile) return;
    if (activeVisionToken) {
      SpatialAudio.setListenerPosition(activeVisionToken.x, activeVisionToken.y, gridSize);
    }
  }, [isMobile, activeVisionToken?.x, activeVisionToken?.y, gridSize]);

  // Door toggle and breach helpers
  const handleToggleDoor = (wallId) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    const targetWall = walls.find(w => w.id === wallId);
    if (!targetWall) return;
    recordHistory();
    const updatedWall = toggleDoorState(targetWall);
    const nextWalls = walls.map(w => w.id === wallId ? updatedWall : w);
    updateMap(activeMapId, { walls: nextWalls });
  };

  const handleUpdateToken = (tokenId, updates = {}) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    const token = tokens.find(t => t.id === tokenId);
    if (!token) return;
    recordHistory();
    const nextTokens = produce(tokens, draft => {
      const target = draft.find(t => t.id === tokenId);
      if (target) Object.assign(target, updates);
    });
    updateMap(activeMapId, { tokens: nextTokens });
  };

  const handleSummonHeroToken = (data, targetPos = null) => {
    if (!currentMap) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }

    const posX = targetPos ? targetPos.x : Math.round((-position.x + stageSize.width / 2) / scale);
    const posY = targetPos ? targetPos.y : Math.round((-position.y + stageSize.height / 2) / scale);

    const newHeroToken = {
      id: `token_hero_${data.heroId || Date.now()}_${Math.floor(Math.random() * 1000)}`,
      type: 'hero',
      linkedHeroId: data.heroId,
      label: data.name || 'Hero',
      name: data.name || 'Hero',
      avatarUrl: data.avatarUrl || null,
      x: posX,
      y: posY,
      radius: 35,
      fill: '#0284c7',
      layerId: 'layer_tokens'
    };

    recordHistory();
    updateMap(activeMapId, { tokens: [...tokens, newHeroToken] });
    AudioService.playTerminalBeep(880, 0.08);
    showToast({ type: 'success', text: `Placed Hero: ${newHeroToken.label}` });
  };

  const { handleSummonOmnicortexAsset, handleSummonStoryElement, handleStageDrop } = useMapMakerSummonHandlers({ currentMap, isStoryReadOnly, position, stageSize, scale, recordHistory, updateMap, activeMapId, tokens, objects, containerRef, gridSize, gridMode, gridSnap, handleSummonHeroToken, setSelectedId });

  // Keyboard Shortcuts Hotkeys Manager Listener Element
  useEffect(() => {
    if (isMobile || activeStudioTab !== 'canvas') return;
    const handleKeyDown = (e) => {
      const tag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) {
        return;
      }

      if (e.key === 'Escape') {
        if (isModalOpen) {
          setIsModalOpen(false);
          return;
        }
        if (isShortcutsModalOpen) {
          setIsShortcutsModalOpen(false);
          return;
        }
        if (isVttDrawerOpen) {
          setIsVttDrawerOpen(false);
          return;
        }
        if (isUvttModalOpen) {
          setIsUvttModalOpen(false);
          return;
        }
        if (rulerWaypoints && rulerWaypoints.length > 0) {
          clearRuler();
          return;
        }
        if (selectedId) {
          setSelectedId(null);
          return;
        }
        if (activeTool !== 'select') {
          setActiveTool('select');
          return;
        }
      }

      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'd' && selectedId) {
        e.preventDefault();
        if (isStoryReadOnly) {
          showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
          return;
        }
        const collections = [
          { key: 'objects', items: objects },
          { key: 'tokens', items: tokens },
          { key: 'lights', items: lights },
          { key: 'texts', items: texts },
          { key: 'regions', items: regions }
        ];
        for (const col of collections) {
          const found = col.items.find((item) => item.id === selectedId);
          if (found) {
            const newId = col.key === 'tokens' ? `token_${Date.now()}_${Math.floor(Math.random() * 1000)}` : uuidv4();
            const copy = col.key === 'regions' && found.bounds
              ? { ...found, id: newId, bounds: { ...found.bounds, x: (found.bounds.x || 0) + 25, y: (found.bounds.y || 0) + 25 } }
              : { ...found, id: newId, x: (found.x || 0) + 25, y: (found.y || 0) + 25 };
            recordHistory('Duplicate Asset');
            updateMap(activeMapId, { [col.key]: [...col.items, copy] });
            setSelectedId(newId);
            break;
          }
        }
        return;
      }

      // Do not trigger single-key canvas shortcuts when Ctrl, Alt, or Meta modifiers are held
      if (e.ctrlKey || e.altKey || e.metaKey) {
        return;
      }

      if (selectedId && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        if (isStoryReadOnly) {
          showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
          return;
        }
        const step = e.shiftKey ? 50 : 10;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;

        if (objects.some(o => o.id === selectedId)) {
          recordHistory('Nudge Object', { coalesceKey: `nudge_${selectedId}` });
          updateMap(activeMapId, { objects: objects.map(o => o.id === selectedId ? { ...o, x: (o.x || 0) + dx, y: (o.y || 0) + dy } : o) });
        } else if (tokens.some(t => t.id === selectedId)) {
          recordHistory('Nudge Token', { coalesceKey: `nudge_${selectedId}` });
          updateMap(activeMapId, { tokens: tokens.map(t => t.id === selectedId ? { ...t, x: (t.x || 0) + dx, y: (t.y || 0) + dy } : t) });
        } else if (lights.some(l => l.id === selectedId)) {
          recordHistory('Nudge Light', { coalesceKey: `nudge_${selectedId}` });
          updateMap(activeMapId, { lights: lights.map(l => l.id === selectedId ? { ...l, x: (l.x || 0) + dx, y: (l.y || 0) + dy } : l) });
        } else if (texts.some(tx => tx.id === selectedId)) {
          recordHistory('Nudge Label', { coalesceKey: `nudge_${selectedId}` });
          updateMap(activeMapId, { texts: texts.map(tx => tx.id === selectedId ? { ...tx, x: (tx.x || 0) + dx, y: (tx.y || 0) + dy } : tx) });
        } else if (regions.some(r => r.id === selectedId)) {
          recordHistory('Nudge Region', { coalesceKey: `nudge_${selectedId}` });
          updateMap(activeMapId, { regions: regions.map(r => r.id === selectedId && r.bounds ? { ...r, bounds: { ...r.bounds, x: (r.bounds.x || 0) + dx, y: (r.bounds.y || 0) + dy } } : r) });
        } else if (walls.some(w => w.id === selectedId)) {
          recordHistory('Nudge Wall', { coalesceKey: `nudge_${selectedId}` });
          updateMap(activeMapId, {
            walls: walls.map(w => w.id === selectedId ? {
              ...w,
              ...(w.p1 ? { p1: { x: w.p1.x + dx, y: w.p1.y + dy } } : {}),
              ...(w.p2 ? { p2: { x: w.p2.x + dx, y: w.p2.y + dy } } : {}),
              ...(w.bezierControl ? { bezierControl: { x: w.bezierControl.x + dx, y: w.bezierControl.y + dy } } : {})
            } : w)
          });
        }
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        if (activeTool === 'chunk') {
          setChunkRotationDeg(prev => ((prev + 90) % 360));
          return;
        } else if (selectedChunkInstance) {
          handleRetransformChunkInstance(selectedChunkInstance.instanceId, {
            rotationDeg: ((selectedChunkInstance.rotationDeg + 90) % 360)
          });
          return;
        }
      } else if (e.key === 'x' || e.key === 'X') {
        if (activeTool === 'chunk') {
          setChunkFlipX(prev => !prev);
          return;
        } else if (selectedChunkInstance) {
          handleRetransformChunkInstance(selectedChunkInstance.instanceId, {
            flipX: !selectedChunkInstance.flipX
          });
          return;
        }
      } else if (e.key === 'y' || e.key === 'Y') {
        if (activeTool === 'chunk') {
          setChunkFlipY(prev => !prev);
          return;
        } else if (selectedChunkInstance) {
          handleRetransformChunkInstance(selectedChunkInstance.instanceId, {
            flipY: !selectedChunkInstance.flipY
          });
          return;
        }
      } else if (e.key === 'b' || e.key === 'B') {
        setActiveTool(prev => (prev === 'chunk' ? 'select' : 'chunk'));
        return;
      }

      if (e.key === 'g' || e.key === 'G') {
        const nextGrid = (!gridMode || gridMode === 'none' || gridMode === 'off')
          ? 'hex'
          : (gridMode === 'hex' ? 'square' : 'none');
        setGridMode(nextGrid);
        if (activeMapId) updateMap(activeMapId, { gridMode: nextGrid });
      } else if (e.key === 'm' || e.key === 'M') {
        if (activeTool === 'ruler') {
          clearRuler();
          setActiveTool('select');
        } else {
          setActiveTool('ruler');
        }
      } else if (e.key === 'f' || e.key === 'F') {
        setActiveTool(prev => prev === 'fog' ? 'select' : 'fog');
      } else if (e.key === 'v' || e.key === 'V') {
        setActiveTool('select');
      } else if (e.key === 'h' || e.key === 'H') {
        setActiveTool('pan');
      } else if (e.key === 'w' || e.key === 'W') {
        panBy(0, 50);
      } else if (e.key === 's' || e.key === 'S') {
        panBy(0, -50);
      } else if (e.key === 'a' || e.key === 'A') {
        panBy(50, 0);
      } else if (e.key === 'd' || e.key === 'D') {
        panBy(-50, 0);
      } else if (e.key === '+' || e.key === '=') {
        zoomBy(1.1);
      } else if (e.key === '-' || e.key === '_') {
        zoomBy(1/1.1);
      } else if (e.key === ' ' && !e.repeat && activeTool !== 'pan') {
        e.preventDefault();
        window.__prevMapTool = activeTool;
        setActiveTool('pan');
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        setIsShortcutsModalOpen(prev => !prev);
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        if (isStoryReadOnly) {
          showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
          return;
        }
        recordHistory();
        updateMap(activeMapId, {
          objects: objects.filter(o => o.id !== selectedId),
          terrains: terrains.filter(t => t.id !== selectedId),
          walls: walls.filter(w => w.id !== selectedId),
          lights: lights.filter(l => l.id !== selectedId),
          lines: lines.filter(l => l.id !== selectedId),
          tokens: tokens.filter(tk => tk.id !== selectedId),
          texts: texts.filter(txt => txt.id !== selectedId),
          fog: fog.filter(f => f.id !== selectedId),
          regions: regions.filter(r => r.id !== selectedId),
          chunkInstances: chunkInstances.filter(ci => ci.instanceId !== selectedId)
        });
        setSelectedId(null);
      }
    };

    const handleKeyUp = (e) => {
      const tag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) return;
      if (e.key === ' ' && window.__prevMapTool) {
        e.preventDefault();
        setActiveTool(window.__prevMapTool);
        window.__prevMapTool = null;
      }
    };

    const handleWindowBlur = () => {
      if (window.__prevMapTool) {
        setActiveTool(window.__prevMapTool);
        window.__prevMapTool = null;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleWindowBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [isMobile, activeStudioTab, activeMapId, gridMode, currentMap?.gridMode, selectedId, objects, terrains, walls, lights, lines, tokens, texts, fog, regions, chunkInstances, activeTool, zoomBy, panBy, recordHistory, updateMap, isShortcutsModalOpen, isModalOpen, isVttDrawerOpen, isUvttModalOpen, rulerWaypoints, clearRuler, selectedChunkInstance, isStoryReadOnly]);

  const handleCommitPcgSector = ({
    terrains: generatedTerrains = [],
    objects: generatedObjects = [],
    lines: generatedLines = [],
    lights: generatedLights = [],
    walls: generatedWalls = [],
    replaceExisting = true
  }) => {
    let targetId = activeMapId;
    if (!targetId || universeState.maps.length === 0) {
      if (isStoryReadOnly) {
        showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
        return;
      }
      targetId = uuidv4();
      addMap({
        id: targetId,
        type: 'Standard',
        title: 'Generated Sector',
        lines: generatedLines,
        tokens: [],
        terrains: generatedTerrains,
        objects: generatedObjects,
        texts: [],
        fog: [],
        fogEnabled: false,
        gridSize: gridSize || 50,
        lights: generatedLights,
        walls: generatedWalls,
        layers: DEFAULT_LAYERS
      });
      setActiveMapId(targetId);
      showToast({ type: 'success', text: 'Created new Sector from PCG Studio!' });
      setActiveStudioTab('canvas');
      return;
    }
    recordHistory();
    const nextTerrains = replaceExisting ? generatedTerrains : [...terrains, ...generatedTerrains];
    const nextObjects = replaceExisting ? generatedObjects : [...objects, ...generatedObjects];
    const nextLines = replaceExisting ? generatedLines : [...lines, ...generatedLines];
    const nextLights = replaceExisting ? generatedLights : [...(currentMap?.lights || []), ...generatedLights];
    const nextWalls = replaceExisting ? generatedWalls : [...(currentMap?.walls || []), ...generatedWalls];

    updateMap(targetId, {
      terrains: nextTerrains,
      objects: nextObjects,
      lines: nextLines,
      lights: nextLights,
      walls: nextWalls
    });
    showToast({
      type: 'success',
      text: `Deployed PCG Sector: ${generatedTerrains.length} terrains, ${generatedObjects.length} objects, ${generatedLines.length} walls!`
    });
    setActiveStudioTab('canvas');
  };

  const handleCommitLandmass = ({ terrains: generatedTerrains, objects: generatedObjects, replaceExisting }) => {
    handleCommitPcgSector({ terrains: generatedTerrains, objects: generatedObjects, replaceExisting });
  };


  // Layer Helpers
  const toggleLayerVisibility = (layerId) => {
    recordHistory();
    const nextLayers = produce(mapLayers, draft => {
      const layer = draft.find(l => l.id === layerId);
      if (layer) layer.visible = !layer.visible;
    });
    updateMap(activeMapId, { layers: nextLayers });
  };

  const toggleLayerLock = (layerId) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    recordHistory();
    const nextLayers = produce(mapLayers, draft => {
      const layer = draft.find(l => l.id === layerId);
      if (layer) layer.locked = !layer.locked;
    });
    updateMap(activeMapId, { layers: nextLayers });
  };

  const addCustomLayer = (e) => {
    e.preventDefault();
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    if (!newLayerNameInput.trim()) return;
    recordHistory();
    const newLayer = {
      id: 'layer_' + Date.now(),
      name: newLayerNameInput.trim(),
      visible: true,
      locked: false
    };
    updateMap(activeMapId, { layers: [...mapLayers, newLayer] });
    setNewLayerNameInput('');
  };

  const deleteCustomLayer = async (layerId) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    if (mapLayers.length <= 1) {
      showToast({ type: 'warning', text: 'Must have at least one layer!' });
      return;
    }
    const targetLayer = mapLayers.find(l => l.id === layerId);
    const layerName = targetLayer?.name || 'this layer';
    if (!await confirmTypedDeletion(layerName, 'map layer')) return;
    recordHistory();
    updateMap(activeMapId, { layers: mapLayers.filter(l => l.id !== layerId) });
  };

  useEffect(() => {
    if (isMobile || !containerRef.current) return;
    const handleResize = () => {
      if (containerRef.current) {
        setStageSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };
    handleResize();

    const ro = new ResizeObserver(() => handleResize());
    ro.observe(containerRef.current);
    window.addEventListener('resize', handleResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobile, activeStudioTab]);

  useEffect(() => {
    if (universeState.maps.length > 0 && !activeMapId) {
      setActiveMapId(universeState.maps[0].id);
    }
  }, [universeState.maps, activeMapId, setActiveMapId]);

  const eraseElement = (id) => {
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    recordHistory();
    updateMap(activeMapId, {
      lines: lines.filter(l => l.id !== id),
      tokens: tokens.filter(t => t.id !== id),
      terrains: terrains.filter(t => t.id !== id),
      walls: walls.filter(w => w.id !== id),
      objects: objects.filter(item => item.id !== id),
      lights: lights.filter(item => item.id !== id),
      texts: texts.filter(item => item.id !== id),
      fog: fog.filter(item => item.id !== id),
      regions: regions.filter(item => item.id !== id),
      chunkInstances: chunkInstances.filter(ci => ci.instanceId !== id)
    });
    if (selectedId === id) setSelectedId(null);
  };

  useEffect(() => {
    setFogEnabled(Boolean(currentMap?.fogEnabled));
  }, [currentMap?.id, currentMap?.fogEnabled]);

  const handleSetFogEnabled = useCallback((nextOrUpdater) => {
    setFogEnabled(prev => {
      const resolved = typeof nextOrUpdater === 'function' ? nextOrUpdater(prev) : Boolean(nextOrUpdater);
      if (activeMapId) {
        updateMap(activeMapId, { fogEnabled: resolved });
      }
      return resolved;
    });
  }, [activeMapId, updateMap]);

  const handleApplyEnvironmentPreset = useCallback((rawPreset) => {
    const presetId = typeof rawPreset === 'string' ? rawPreset : rawPreset?.id;
    if (!presetId) return;
    if (activeMapId) {
      recordHistory('Apply Environment Preset');
      updateMap(activeMapId, { environment: presetId });
    }
    VttEventBus.emit('apply-atmospheric-preset', presetId);
    showToast({ type: 'info', text: `ENVIRONMENT: ${presetId.toUpperCase()}` });
  }, [activeMapId, recordHistory, updateMap]);

  const handleBatchTokenAction = useCallback((action) => {
    if (!activeMapId || !currentMap) return;
    const list = currentMap.tokens || [];
    if (list.length === 0) {
      showToast({ type: 'info', text: `No tokens on map for ${action}.` });
      return;
    }
    recordHistory(`Batch Token Action: ${action}`);
    let nextTokens = list;
    if (action === 'reveal_all') {
      nextTokens = list.map(t => ({ ...t, hidden: false, isHidden: false }));
    } else if (action === 'stealth_all') {
      nextTokens = list.map(t =>
        t.type === 'hero' || t.isPlayer
          ? t
          : { ...t, hidden: true, isHidden: true }
      );
    } else if (action === 'heal_party') {
      nextTokens = list.map(t => {
        const maxVit = t.base_vitality ?? t.maxVitality ?? t.vitality?.max ?? t.base_health ?? t.maxHp ?? 30;
        const maxStruct = t.base_structure ?? t.maxStructure ?? (t.is_synthetic ? 60 : 10);
        const maxHp =
          t.base_health ??
          t.baseHp ??
          (typeof t.health === 'object' && t.health !== null ? t.health.max : undefined) ??
          (typeof t.hp === 'object' && t.hp !== null ? t.hp.max : undefined) ??
          t.maxHp ??
          maxVit;
        return {
          ...t,
          hp: typeof t.hp === 'object' && t.hp !== null ? { ...t.hp, current: maxHp, max: maxHp } : maxHp,
          health: typeof t.health === 'object' && t.health !== null ? { ...t.health, current: maxHp, max: maxHp } : t.health,
          current_health: maxHp,
          current_hp: maxHp,
          current_vitality: maxVit,
          current_structure: maxStruct,
          conditions: [],
          active_conditions: []
        };
      });
    }
    updateMap(activeMapId, { tokens: nextTokens });
    showToast({ type: 'success', text: `BATCH ACTION: ${action.toUpperCase()}` });
  }, [activeMapId, currentMap, recordHistory, updateMap]);

  const handleClearMap = async () => {
    if (!currentMap || !activeMapId) return;
    if (isStoryReadOnly) {
      showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
      return;
    }
    const confirmed = await confirmTypedDeletion(currentMap?.title || 'Active Map', 'map canvas contents');
    if (!confirmed) return;
    recordHistory('Clear Map Canvas');
    updateMap(activeMapId, {
      lines: [],
      terrains: [],
      walls: [],
      objects: [],
      lights: [],
      texts: [],
      fog: [],
      regions: [],
      chunkInstances: [],
      underlay: null,
      underlays: [],
      videoBackgroundUrl: ''
    });
    setSelectedId(null);
  };

  const { handleExportPNG, computeWallPreviewPoints } = useMapBezierAndExport({
    currentMap,
    stageRef,
    setSelectedId,
    showToast,
    mapExportPngRef
  });

  /**
   * Traverse to Child Scale Map on Node Double Click
   */
  const handleObjectDoubleClick = (obj) => {
    if (obj.isStoryElement || obj.linkedStoryElement || obj.storyElementType || obj.isTrap) {
      setInspectingStoryElement(obj.linkedStoryElement || obj);
      return;
    }

    if (!obj.scaleTarget) return;

    // Check if a linked child map already exists for this object
    if (obj.linkedMapId) {
      const existingMap = universeState.maps.find(m => m.id === obj.linkedMapId);
      if (existingMap) {
        setActiveMapId(existingMap.id);
        setSelectedId(null);
        return;
      }
    }

    // Find if a map of the target scale already exists
    const matchingChildMap = universeState.maps.find(m => m.type === obj.scaleTarget && m.parentMapId === activeMapId);
    if (matchingChildMap) {
      setActiveMapId(matchingChildMap.id);
      setSelectedId(null);
      return;
    }

    // Create a new child scale map
    const newChildId = uuidv4();
    const childTitle = `${obj.label || 'Child Node'} [${obj.scaleTarget}]`;

    addMap({
      id: newChildId,
      type: obj.scaleTarget,
      title: childTitle,
      parentMapId: activeMapId,
      parentVector: { x: obj.x, y: obj.y },
      lines: [], tokens: [], terrains: [], objects: [], texts: [], fog: [], layers: DEFAULT_LAYERS
    });

    // Update current object with linkedMapId reference anchor
    const nextObjects = produce(objects, draft => {
      const item = draft.find(o => o.id === obj.id);
      if (item) item.linkedMapId = newChildId;
    });
    updateMap(activeMapId, { objects: nextObjects });

    setActiveMapId(newChildId);
    setSelectedId(null);
  };

  const createNewMap = (e) => {
    e.preventDefault();
    addMap({
      id: uuidv4(),
      type: newMapType,
      title: newMapTitle,
      lines: [], tokens: [], terrains: [], objects: [], texts: [], fog: [], layers: DEFAULT_LAYERS
    });
    setNewMapTitle('');
    setIsModalOpen(false);
  };

  if (isMobile) {
    return <MobileTacticalBlocker operation="map" onBack={onBackToStory} />;
  }

  return (
    <div className="h-full w-full bg-gray-950 flex flex-col">

      {/* Canvas Keyboard Shortcuts Manager Legend Modal Element */}
      <MapMakerShortcutsModal
        isShortcutsModalOpen={isShortcutsModalOpen}
        setIsShortcutsModalOpen={setIsShortcutsModalOpen}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        createNewMap={createNewMap}
        newMapType={newMapType}
        setNewMapType={setNewMapType}
        newMapTitle={newMapTitle}
        setNewMapTitle={setNewMapTitle}
      />

      {/* Hidden Map JSON File Input */}
      <input
        type="file"
        accept=".json"
        ref={mapFileInputRef}
        style={{ display: 'none' }}
        onChange={handleMapFileImport}
      />

      <MapToolbar
        setIsModalOpen={setIsModalOpen}
        undoStack={undoStack}
        redoStack={redoStack}
        handleUndo={handleUndo}
        handleRedo={handleRedo}
        gridMode={gridMode}
        setGridMode={setGridMode}
        terrainRenderMode={terrainRenderMode}
        setTerrainRenderMode={setTerrainRenderMode}
        showOmnicortexDrawer={showOmnicortexDrawer}
        setShowOmnicortexDrawer={setShowOmnicortexDrawer}
        showStoryDrawer={showStoryDrawer}
        setShowStoryDrawer={setShowStoryDrawer}
        onOpenInStage={handleOpenInStage}
        showMetadataPanel={showMetadataPanel}
        setShowMetadataPanel={setShowMetadataPanel}
        showKeyPanel={showKeyPanel}
        setShowKeyPanel={setShowKeyPanel}
        selectedId={selectedId}
        eraseElement={eraseElement}
        onClearMap={handleClearMap}
        onResetView={() => { setScale(1); setPosition({x:0, y:0}); }}
        onExportPNG={handleExportPNG}
        onOpenLandmassGenerator={() => setActiveStudioTab('pcg')}
        onOpenAssetManager={() => setActiveStudioTab('assets')}
        onOpenUvttImport={() => setIsUvttModalOpen(true)}
        onSaveMapToFile={handleSaveMapToFile}
        onLoadMapFromFile={() => mapFileInputRef.current?.click()}
        onDeleteActiveMap={handleDeleteActiveMap}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenShortcuts={() => setIsShortcutsModalOpen(true)}
        onAddNewMapTab={() => {
          const newId = uuidv4();
          const mapCount = (universeState.maps || []).length + 1;
          const newMapObj = {
            id: newId,
            title: `Map Sector ${mapCount}`,
            type: 'Standard',
            lines: [], tokens: [], terrains: [], objects: [], texts: [], fog: [], layers: DEFAULT_LAYERS
          };
          addMap(newMapObj);
        }}
        onDeleteMapTab={async (mapId, title) => {
          if (await confirmTypedDeletion(title || 'Untitled Map', 'map element')) {
            deleteMap(mapId);
          }
        }}
        isVttDrawerOpen={isVttDrawerOpen}
        onToggleVttDrawer={() => setIsVttDrawerOpen(prev => !prev)}
        is3DPreviewOpen={is3DPreviewOpen}
        onToggle3DPreview={() => setIs3DPreviewOpen(prev => !prev)}
      />

      <MapMakerTopInspectors
        is3DPreviewOpen={is3DPreviewOpen}
        setIs3DPreviewOpen={setIs3DPreviewOpen}
        currentMap={currentMap}
        tokens={tokens}
        isGuideOpen={isGuideOpen}
        setIsGuideOpen={setIsGuideOpen}
        selectedChunkInstance={selectedChunkInstance}
        handleRetransformChunkInstance={handleRetransformChunkInstance}
        handleExplodeChunkInstance={handleExplodeChunkInstance}
        handleSaveInstanceAsBlueprint={handleSaveInstanceAsBlueprint}
        handleDeleteChunkInstance={handleDeleteChunkInstance}
        chunkCaptureMarquee={chunkCaptureMarquee}
        gridSize={gridSize}
        handleCaptureMarqueeAsChunk={handleCaptureMarqueeAsChunk}
        setChunkCaptureMarquee={setChunkCaptureMarquee}
        selectedId={selectedId}
        isStoryReadOnly={isStoryReadOnly}
        universeState={universeState}
        activeMapId={activeMapId}
        recordHistory={recordHistory}
        eraseElement={eraseElement}
        setSelectedId={setSelectedId}
        setInspectingOmnicortexItem={setInspectingOmnicortexItem}
        setInspectingStoryElement={setInspectingStoryElement}
        updateMap={updateMap}
        objects={objects}
        walls={walls}
        lights={lights}
        texts={texts}
        regions={regions}
      />

      {/* Primary Workspace Tab Bar: Tabs in place of split windows */}
      <MapMakerTabBar activeTab={activeStudioTab} onSelectTab={setActiveStudioTab} onOpenInStage={handleOpenInStage} />

      {/* Studio Work Area: Tabbed Mode */}
      <MapMakerCanvasWorkspace
        activeStudioTab={activeStudioTab}
        showOmnicortexDrawer={showOmnicortexDrawer}
        setShowOmnicortexDrawer={setShowOmnicortexDrawer}
        handleSummonOmnicortexAsset={handleSummonOmnicortexAsset}
        showStoryDrawer={showStoryDrawer}
        setShowStoryDrawer={setShowStoryDrawer}
        handleSummonStoryElement={handleSummonStoryElement}
        setInspectingStoryElement={setInspectingStoryElement}
        inspectingStoryElement={inspectingStoryElement}
        isStoryReadOnly={isStoryReadOnly}
        objects={objects}
        recordHistory={recordHistory}
        updateMap={updateMap}
        activeMapId={activeMapId}
        scale={scale}
        position={position}
        showMetadataPanel={showMetadataPanel}
        setShowMetadataPanel={setShowMetadataPanel}
        currentMap={currentMap}
        universeState={universeState}
        setActiveMapId={setActiveMapId}
        containerRef={containerRef}
        handleStageDrop={handleStageDrop}
        activeTool={activeTool}
        showKeyPanel={showKeyPanel}
        setShowKeyPanel={setShowKeyPanel}
        setSelectedId={setSelectedId}
        selectedId={selectedId}
        setPosition={setPosition}
        stageSize={stageSize}
        zoomBy={zoomBy}
        setScale={setScale}
        gridSize={gridSize}
        setGridSize={setGridSize}
        setIsUnderlayModalOpen={setIsUnderlayModalOpen}
        setSoftTerrainEdge={setSoftTerrainEdge}
        softTerrainEdge={softTerrainEdge}
        setPaintRoofLayer={setPaintRoofLayer}
        paintRoofLayer={paintRoofLayer}
        setIsVttDrawerOpen={setIsVttDrawerOpen}
        isVttDrawerOpen={isVttDrawerOpen}
        vttRole={vttRole}
        stageRef={stageRef}
        gridMode={gridMode}
        terrains={terrains}
        lines={lines}
        walls={walls}
        lights={lights}
        texts={texts}
        tokens={tokens}
        regions={regions}
        fog={fog}
        fogEnabled={fogEnabled}
        visibilityPolygon={visibilityPolygon}
        activePings={activePings}
        rulerWaypoints={rulerWaypoints}
        rulerPointer={rulerPointer}
        activeStrokePreview={activeStrokePreview}
        chunkGhostPreviewData={chunkGhostPreviewData}
        chunkCaptureMarquee={chunkCaptureMarquee}
        wallStartPoint={wallStartPoint}
        wallPreviewEnd={wallPreviewEnd}
        computeWallPreviewPoints={computeWallPreviewPoints}
        selectedWallType={selectedWallType}
        measurementUnit={measurementUnit}
        rulerSelectedPace={rulerSelectedPace}
        isLayerVisible={isLayerVisible}
        isLayerLocked={isLayerLocked}
        handleWheel={handleWheel}
        handleMouseDown={handleMouseDown}
        handleMouseMove={handleMouseMove}
        handleMouseUp={handleMouseUp}
        handleSelectToken={handleSelectToken}
        eraseElement={eraseElement}
        handleToggleDoor={handleToggleDoor}
        gridSnap={gridSnap}
        handleObjectDoubleClick={handleObjectDoubleClick}
        setRulerWaypoints={setRulerWaypoints}
        setRulerPointer={setRulerPointer}
        clearRuler={clearRuler}
        setActiveTool={setActiveTool}
        isRightRailCollapsed={isRightRailCollapsed}
        setIsRightRailCollapsed={setIsRightRailCollapsed}
        isRightRailPinned={isRightRailPinned}
        setIsRightRailPinned={setIsRightRailPinned}
        selectedTerrain={selectedTerrain}
        setSelectedTerrain={setSelectedTerrain}
        terrainWidth={terrainWidth}
        setTerrainWidth={setTerrainWidth}
        selectedObjectType={selectedObjectType}
        setSelectedObjectType={setSelectedObjectType}
        setSelectedWallType={setSelectedWallType}
        doorLockDc={doorLockDc}
        setDoorLockDc={setDoorLockDc}
        selectedRegionType={selectedRegionType}
        setSelectedRegionType={setSelectedRegionType}
        setRulerSelectedPace={setRulerSelectedPace}
        setMeasurementUnit={setMeasurementUnit}
        activeSensorMode={activeSensorMode}
        setActiveSensorMode={setActiveSensorMode}
        pencilColor={pencilColor}
        setPencilColor={setPencilColor}
        pencilWidth={pencilWidth}
        setPencilWidth={setPencilWidth}
        tokenType={tokenType}
        setTokenType={setTokenType}
        tokenLabelInput={tokenLabelInput}
        setTokenLabelInput={setTokenLabelInput}
        tokenOmnicortexData={tokenOmnicortexData}
        setIsTokenSelectorOpen={setIsTokenSelectorOpen}
        textLabelInput={textLabelInput}
        setTextLabelInput={setTextLabelInput}
        textColor={textColor}
        setTextColor={setTextColor}
        textSize={textSize}
        setTextSize={setTextSize}
        handleSetFogEnabled={handleSetFogEnabled}
        fogBrushMode={fogBrushMode}
        setFogBrushMode={setFogBrushMode}
        selectedLightColor={selectedLightColor}
        setSelectedLightColor={setSelectedLightColor}
        selectedLightRadius={selectedLightRadius}
        setSelectedLightRadius={setSelectedLightRadius}
        selectedLightAnimation={selectedLightAnimation}
        setSelectedLightAnimation={setSelectedLightAnimation}
        mapLayers={mapLayers}
        toggleLayerVisibility={toggleLayerVisibility}
        toggleLayerLock={toggleLayerLock}
        deleteCustomLayer={deleteCustomLayer}
        newLayerNameInput={newLayerNameInput}
        setNewLayerNameInput={setNewLayerNameInput}
        addCustomLayer={addCustomLayer}
        handleApplyEnvironmentPreset={handleApplyEnvironmentPreset}
        handleBatchTokenAction={handleBatchTokenAction}
        setActiveStudioTab={setActiveStudioTab}
        setIsUvttModalOpen={setIsUvttModalOpen}
        selectedChunk={selectedChunk}
        setSelectedChunk={setSelectedChunk}
        chunkRotationDeg={chunkRotationDeg}
        setChunkRotationDeg={setChunkRotationDeg}
        chunkFlipX={chunkFlipX}
        setChunkFlipX={setChunkFlipX}
        chunkFlipY={chunkFlipY}
        setChunkFlipY={setChunkFlipY}
        chunkSettings={chunkSettings}
        setChunkSettings={setChunkSettings}
        chunkSlotOverrides={chunkSlotOverrides}
        setChunkSlotOverrides={setChunkSlotOverrides}
        magneticSnapEnabled={magneticSnapEnabled}
        setMagneticSnapEnabled={setMagneticSnapEnabled}
      />

      <MapMakerStudioTabsAndModals
        activeStudioTab={activeStudioTab}
        handleStampAssetOnMap={handleStampAssetOnMap}
        handleEquipTerrainBrush={handleEquipTerrainBrush}
        setActiveStudioTab={setActiveStudioTab}
        chunkStudioInitialBlueprint={chunkStudioInitialBlueprint}
        selectedChunk={selectedChunk}
        universeState={universeState}
        updateCustomChunk={updateCustomChunk}
        addCustomChunk={addCustomChunk}
        setSelectedChunk={setSelectedChunk}
        deleteCustomChunk={deleteCustomChunk}
        setChunkRotationDeg={setChunkRotationDeg}
        setChunkFlipX={setChunkFlipX}
        setChunkFlipY={setChunkFlipY}
        setActiveTool={setActiveTool}
        currentMap={currentMap}
        gridSize={gridSize}
        terrainRenderMode={terrainRenderMode}
        handleCommitPcgSector={handleCommitPcgSector}
        handleApplyPcgTerrain={handleApplyPcgTerrain}
        handleApplyDecorations={handleApplyDecorations}
        handleExportPNG={handleExportPNG}
        isUvttModalOpen={isUvttModalOpen}
        setIsUvttModalOpen={setIsUvttModalOpen}
        isStoryReadOnly={isStoryReadOnly}
        addMap={addMap}
        setActiveMapId={setActiveMapId}
        isVttDrawerOpen={isVttDrawerOpen}
        setIsVttDrawerOpen={setIsVttDrawerOpen}
        vttRole={vttRole}
        setVttRole={setVttRole}
        activeMapId={activeMapId}
        tokens={tokens}
        teamRoster={teamRoster}
        setTeamRoster={setTeamRoster}
        gridSnap={gridSnap}
        setGridSnap={setGridSnap}
        setGridSize={setGridSize}
        updateMap={updateMap}
        gridMode={gridMode}
        setGridMode={setGridMode}
        measurementUnit={measurementUnit}
        setMeasurementUnit={setMeasurementUnit}
        fogEnabled={fogEnabled}
        handleSetFogEnabled={handleSetFogEnabled}
        handleDropTacticalPing={handleDropTacticalPing}
        handleApplyEnvironmentPreset={handleApplyEnvironmentPreset}
        handleBatchTokenAction={handleBatchTokenAction}
        publishSpectatorMap={publishSpectatorMap}
        isTokenSelectorOpen={isTokenSelectorOpen}
        setIsTokenSelectorOpen={setIsTokenSelectorOpen}
        setTokenLabelInput={setTokenLabelInput}
        setTokenOmnicortexData={setTokenOmnicortexData}
        isUnderlayModalOpen={isUnderlayModalOpen}
        setIsUnderlayModalOpen={setIsUnderlayModalOpen}
        recordHistory={recordHistory}
        inspectingOmnicortexItem={inspectingOmnicortexItem}
        setInspectingOmnicortexItem={setInspectingOmnicortexItem}
      />
    </div>
  );
};

export default MapPane;
