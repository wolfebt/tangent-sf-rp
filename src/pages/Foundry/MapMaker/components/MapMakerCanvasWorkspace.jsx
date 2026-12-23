import React from 'react';
import OmnicortexAssetDrawer from '../../../../components/Tactical/drawers/OmnicortexAssetDrawer';
import StoryElementsDrawer from '../map/StoryElementsDrawer';
import StoryElementModal from '../map/StoryElementModal';
import { VttEventBus } from '../../../../utils/vttEventBus';
import { showToast } from '../../../../context/ToastContext';
import MapMetadataPanel from '../map/MapMetadataPanel';
import MapKeyPanel from '../map/MapKeyPanel';
import { AudioService } from '../../../../services/audioService';
import MapMakerPixiCanvas from '../pixi/MapMakerPixiCanvas';
import { snapPointToGrid } from '../map/gridGeometry';
import { produce } from 'immer';
import ArchitectConsoleRail from '../../../../components/Tactical/rails/ArchitectConsoleRail';

export function MapMakerCanvasWorkspace({
  activeStudioTab,
  showOmnicortexDrawer,
  setShowOmnicortexDrawer,
  handleSummonOmnicortexAsset,
  showStoryDrawer,
  setShowStoryDrawer,
  handleSummonStoryElement,
  setInspectingStoryElement,
  inspectingStoryElement,
  isStoryReadOnly,
  objects,
  recordHistory,
  updateMap,
  activeMapId,
  scale,
  position,
  showMetadataPanel,
  setShowMetadataPanel,
  currentMap,
  universeState,
  setActiveMapId,
  containerRef,
  handleStageDrop,
  activeTool,
  showKeyPanel,
  setShowKeyPanel,
  setSelectedId,
  selectedId,
  setPosition,
  stageSize,
  zoomBy,
  setScale,
  gridSize,
  setGridSize,
  setIsUnderlayModalOpen,
  setSoftTerrainEdge,
  softTerrainEdge,
  setPaintRoofLayer,
  paintRoofLayer,
  setIsVttDrawerOpen,
  isVttDrawerOpen,
  vttRole,
  stageRef,
  gridMode,
  terrains,
  lines,
  walls,
  lights,
  texts,
  tokens,
  regions,
  fog,
  fogEnabled,
  visibilityPolygon,
  activePings,
  rulerWaypoints,
  rulerPointer,
  activeStrokePreview,
  chunkGhostPreviewData,
  chunkCaptureMarquee,
  wallStartPoint,
  wallPreviewEnd,
  computeWallPreviewPoints,
  selectedWallType,
  measurementUnit,
  rulerSelectedPace,
  isLayerVisible,
  isLayerLocked,
  handleWheel,
  handleMouseDown,
  handleMouseMove,
  handleMouseUp,
  handleSelectToken,
  eraseElement,
  handleToggleDoor,
  gridSnap,
  handleObjectDoubleClick,
  setRulerWaypoints,
  setRulerPointer,
  clearRuler,
  setActiveTool,
  isRightRailCollapsed,
  setIsRightRailCollapsed,
  isRightRailPinned,
  setIsRightRailPinned,
  selectedTerrain,
  setSelectedTerrain,
  terrainWidth,
  setTerrainWidth,
  selectedObjectType,
  setSelectedObjectType,
  setSelectedWallType,
  doorLockDc,
  setDoorLockDc,
  selectedRegionType,
  setSelectedRegionType,
  setRulerSelectedPace,
  setMeasurementUnit,
  activeSensorMode,
  setActiveSensorMode,
  pencilColor,
  setPencilColor,
  pencilWidth,
  setPencilWidth,
  tokenType,
  setTokenType,
  tokenLabelInput,
  setTokenLabelInput,
  tokenOmnicortexData,
  setIsTokenSelectorOpen,
  textLabelInput,
  setTextLabelInput,
  textColor,
  setTextColor,
  textSize,
  setTextSize,
  handleSetFogEnabled,
  fogBrushMode,
  setFogBrushMode,
  selectedLightColor,
  setSelectedLightColor,
  selectedLightRadius,
  setSelectedLightRadius,
  selectedLightAnimation,
  setSelectedLightAnimation,
  mapLayers,
  toggleLayerVisibility,
  toggleLayerLock,
  deleteCustomLayer,
  newLayerNameInput,
  setNewLayerNameInput,
  addCustomLayer,
  handleApplyEnvironmentPreset,
  handleBatchTokenAction,
  setActiveStudioTab,
  setIsUvttModalOpen,
  selectedChunk,
  setSelectedChunk,
  chunkRotationDeg,
  setChunkRotationDeg,
  chunkFlipX,
  setChunkFlipX,
  chunkFlipY,
  setChunkFlipY,
  chunkSettings,
  setChunkSettings,
  chunkSlotOverrides,
  setChunkSlotOverrides,
  magneticSnapEnabled,
  setMagneticSnapEnabled
}) {
  return (
    <>
      {activeStudioTab === 'canvas' && (
        <div className="flex-1 flex overflow-hidden relative">

        <OmnicortexAssetDrawer
          showDrawer={showOmnicortexDrawer}
          setShowDrawer={setShowOmnicortexDrawer}
          onSummonAsset={(item, cat) => handleSummonOmnicortexAsset(item, cat)}
        />

        <StoryElementsDrawer
          showDrawer={showStoryDrawer}
          setShowDrawer={setShowStoryDrawer}
          onSummonElement={(element) => handleSummonStoryElement(element)}
          onInspectElement={(element) => setInspectingStoryElement(element)}
        />

        {inspectingStoryElement && (
          <StoryElementModal
            isOpen={!!inspectingStoryElement}
            onClose={() => setInspectingStoryElement(null)}
            element={inspectingStoryElement}
            isStoryReadOnly={isStoryReadOnly}
            mapObjectNode={objects.find(o => o.id === inspectingStoryElement.id || o.storyElementId === inspectingStoryElement.id)}
            onUpdateMapObject={(objId, updates) => {
              if (isStoryReadOnly) return;
              recordHistory();
              const nextObjs = objects.map(o => o.id === objId ? { ...o, ...updates } : o);
              updateMap(activeMapId, { objects: nextObjs });
            }}
            onBroadcastHandout={(el) => {
              if (!el) return;
              const rawText = el.atmosphere || el.sensoryDialogue || el.summary || el.description || el.content || '';
              const handout = {
                id: el.id || `handout_${Date.now()}`,
                title: el.name || el.title || 'Tactical Handout',
                text: String(rawText).replace(/<[^>]*>?/gm, '').trim(),
                imageUrl: el.imageUrl || el.portrait || el.fields?.imageUrl || '',
                timestamp: Date.now()
              };
              VttEventBus.emit('stage-remote-handout', handout);
              showToast({ type: 'success', text: `Broadcasted "${handout.title}" to Spectator View` });
            }}
            onTriggerFloatingText={(x, y, msg) => showToast({ type: 'info', text: String(msg) })}
            scale={scale}
            position={position}
          />
        )}

        <MapMetadataPanel
          showPanel={showMetadataPanel}
          setShowPanel={setShowMetadataPanel}
          currentMap={currentMap}
          updateMap={updateMap}
          recordHistory={recordHistory}
          universeState={universeState}
          setActiveMapId={setActiveMapId}
          isStoryReadOnly={isStoryReadOnly}
        />

        {/* Canvas Area */}
        <div
          ref={containerRef}
          onDragOver={(e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
          }}
          onDrop={handleStageDrop}
          onContextMenu={(e) => {
            e.preventDefault();
          }}
          className={`flex-1 h-full min-w-0 relative ${activeTool === 'select' || activeTool === 'pan' ? 'cursor-grab active:cursor-grabbing' : (activeTool === 'eraser' ? 'cursor-pointer' : 'cursor-crosshair')}`}
        >

          {/* Map Key Panel (Docked safely inside Canvas area to avoid overlapping rails) */}
          <MapKeyPanel
            showKeyPanel={showKeyPanel}
            setShowKeyPanel={setShowKeyPanel}
            currentMap={currentMap}
            setSelectedId={setSelectedId}
            selectedId={selectedId}
            setPosition={setPosition}
            scale={scale}
            stageSize={stageSize}
          />

          {/* Floating Canvas Quick Launchers & Tactical HUD (Adjustment Sliders) */}
          <div className="absolute top-3 right-3 z-30 flex items-center gap-2">
            {/* Tactical Adjustment Sliders HUD */}
            <div className="flex items-center gap-2 bg-slate-950/90 border border-cyan-500/50 rounded-xl px-2.5 py-1.5 shadow-[0_0_20px_rgba(0,0,0,0.8)] backdrop-blur-xl font-mono text-xs">
              {/* Zoom Slider */}
              <div className="flex items-center gap-1.5 border-r border-slate-800 pr-2">
                <span className="text-[10px] text-cyan-400 font-bold uppercase">ZOOM</span>
                <button
                  type="button"
                  onClick={() => zoomBy(0.85)}
                  className="w-5 h-5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-cyan-400 flex items-center justify-center font-bold cursor-pointer transition-colors"
                  title="Zoom Out"
                >
                  -
                </button>
                <input
                  type="range"
                  min={0.15}
                  max={3.0}
                  step={0.05}
                  value={scale}
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="w-16 h-1 accent-cyan-400 bg-slate-800 rounded cursor-pointer"
                  title={`Zoom: ${Math.round(scale * 100)}%`}
                />
                <button
                  type="button"
                  onClick={() => zoomBy(1.15)}
                  className="w-5 h-5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-cyan-400 flex items-center justify-center font-bold cursor-pointer transition-colors"
                  title="Zoom In"
                >
                  +
                </button>
                <span className="text-[10px] font-bold text-cyan-300 w-9 text-right">{Math.round(scale * 100)}%</span>
              </div>

              {/* Grid Size Slider */}
              <div className="flex items-center gap-1.5 border-r border-slate-800 pr-2">
                <span className="text-[10px] text-amber-400 font-bold uppercase">GRID</span>
                <input
                  type="range"
                  min={25}
                  max={120}
                  step={5}
                  value={gridSize}
                  onChange={(e) => {
                    const nextSize = Number(e.target.value);
                    setGridSize(nextSize);
                    if (activeMapId) updateMap?.(activeMapId, { gridSize: nextSize });
                  }}
                  className="w-14 h-1 accent-amber-400 bg-slate-800 rounded cursor-pointer"
                  title={`Grid Size: ${gridSize}px`}
                />
                <span className="text-[10px] font-bold text-amber-300 w-7 text-right">{gridSize}px</span>
              </div>

              {/* Recenter Map Button */}
              <button
                type="button"
                onClick={() => {
                  setScale(1);
                  const mapW = currentMap?.width || 2800;
                  const mapH = currentMap?.height || 2100;
                  const centerX = (stageSize.width - mapW) / 2;
                  const centerY = (stageSize.height - mapH) / 2;
                  setPosition({ x: centerX, y: centerY });
                  AudioService.playTerminalBeep(1100, 0.05);
                }}
                className="px-2 py-0.5 rounded-lg bg-cyan-950/80 border border-cyan-500/60 hover:bg-cyan-500 hover:text-black text-cyan-300 text-[10px] font-bold uppercase flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                title="Center Map View"
              >
                <span>🎯</span>
                <span className="hidden md:inline">Center</span>
              </button>
            </div>

            {/* Pro Cartography & Animated Underlay Controls */}
            <button
              type="button"
              onClick={() => setIsUnderlayModalOpen(true)}
              className={`px-2.5 py-1.5 rounded-xl font-mono text-[11px] font-bold transition-all shadow-lg backdrop-blur-md flex items-center gap-1 cursor-pointer border ${
                currentMap?.videoBackgroundUrl || currentMap?.underlay?.url
                  ? 'bg-amber-950/85 border-amber-400 text-amber-200'
                  : 'bg-black/80 hover:bg-slate-900 border-slate-700 text-slate-300'
              }`}
              title="Calibrate Blueprint Underlay or Animated .webm/.mp4 Video Battlemap"
            >
              <span>🎬</span>
              <span>Underlay</span>
            </button>
            <button
              type="button"
              onClick={() => updateMap(activeMapId, { enableWallShadows: currentMap?.enableWallShadows === false })}
              className={`px-2 py-1.5 rounded-xl font-mono text-[10px] font-bold transition-all backdrop-blur-md cursor-pointer border ${
                currentMap?.enableWallShadows !== false
                  ? 'bg-cyan-950/80 border-cyan-500/60 text-cyan-200'
                  : 'bg-black/80 border-slate-700 text-slate-400'
              }`}
              title="Toggle Wall Drop-Shadow Pass"
            >
              Shadows
            </button>
            <button
              type="button"
              onClick={() => setSoftTerrainEdge(prev => !prev)}
              className={`px-2 py-1.5 rounded-xl font-mono text-[10px] font-bold transition-all backdrop-blur-md cursor-pointer border ${
                softTerrainEdge
                  ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-200'
                  : 'bg-black/80 border-slate-700 text-slate-400'
              }`}
              title="Toggle Soft Terrain Brush Feathering"
            >
              Soft Brush
            </button>
            <button
              type="button"
              onClick={() => setPaintRoofLayer(prev => !prev)}
              className={`px-2 py-1.5 rounded-xl font-mono text-[10px] font-bold transition-all backdrop-blur-md cursor-pointer border ${
                paintRoofLayer
                  ? 'bg-purple-950/80 border-purple-500/60 text-purple-200'
                  : 'bg-black/80 border-slate-700 text-slate-400'
              }`}
              title="Toggle Painting Onto Roof Canopy Layer"
            >
              Roof
            </button>

            {/* VTT Console Launcher */}
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(950, 0.05);
                setIsVttDrawerOpen(prev => !prev);
              }}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all shadow-lg backdrop-blur-md flex items-center gap-1.5 cursor-pointer border ${
                isVttDrawerOpen
                  ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                  : 'bg-black/80 hover:bg-slate-900 border-cyan-500/60 text-cyan-300'
              }`}
            >
              <span>🎮</span>
              <span>VTT Console ({vttRole.toUpperCase()})</span>
            </button>
          </div>

          {!currentMap ? (
            <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-bold text-xl italic">
              Please create or select a map.
            </div>
          ) : (
            <>
              {currentMap?.videoBackgroundUrl && (
                <video
                  src={currentMap.videoBackgroundUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                  className="absolute top-0 left-0 object-cover pointer-events-none"
                  style={{
                    width: `${currentMap?.width || 2800}px`,
                    height: `${currentMap?.height || 2100}px`,
                    opacity: currentMap?.underlay?.visible === false ? 0 : (currentMap?.underlay?.opacity ?? 0.85),
                    transformOrigin: '0 0',
                    transform: `translate(${position.x + (currentMap?.underlay?.offsetX || 0) * scale}px, ${position.y + (currentMap?.underlay?.offsetY || 0) * scale}px) scale(${scale * (currentMap?.underlay?.scale || 1)})`
                  }}
                />
              )}
              <MapMakerPixiCanvas
                ref={stageRef}
                width={stageSize.width}
                height={stageSize.height}
                scale={scale}
                position={position}
                currentMap={currentMap}
                gridMode={gridMode}
                gridSize={gridSize}
                terrains={terrains}
                lines={lines}
                objects={objects}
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
                activeTool={activeTool}
                selectedId={selectedId}
                wallStartPoint={wallStartPoint}
                wallPreviewEnd={wallPreviewEnd}
                computeWallPreviewPoints={computeWallPreviewPoints}
                selectedWallType={selectedWallType}
                paintRoofLayer={paintRoofLayer}
                measurementUnit={measurementUnit}
                rulerSelectedPace={rulerSelectedPace}
                isStoryReadOnly={isStoryReadOnly}
                isLayerVisible={isLayerVisible}
                isLayerLocked={isLayerLocked}
                onWheel={handleWheel}
                onPointerDownEmptyOrTool={handleMouseDown}
                onPointerMove={handleMouseMove}
                onPointerUp={handleMouseUp}
                onStagePan={setPosition}
                onSelect={(id) => {
                  if (id === null) setSelectedId(null);
                  else if (activeTool === 'select') setSelectedId(id);
                }}
                onSelectToken={(tokenId) => {
                  if (activeTool === 'select' && !isLayerLocked('layer_tokens')) handleSelectToken(tokenId);
                }}
                onErase={eraseElement}
                onToggleDoor={handleToggleDoor}
                onUpdateWall={(wallId, patch) => {
                  if (isStoryReadOnly) {
                    showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
                    return;
                  }
                  recordHistory('Edit Wall Geometry');
                  const gSz = currentMap?.gridSize || gridSize || 50;
                  const gMode = currentMap?.gridMode || gridMode || 'hex';
                  const snappedPatch = {
                    ...patch,
                    ...(patch.p1 ? { p1: snapPointToGrid(patch.p1, gSz, gMode, gridSnap) } : {}),
                    ...(patch.p2 ? { p2: snapPointToGrid(patch.p2, gSz, gMode, gridSnap) } : {})
                  };
                  const nextWalls = walls.map((item) => (item.id === wallId ? { ...item, ...snappedPatch } : item));
                  updateMap(activeMapId, { walls: nextWalls });
                }}
                onUpdateObject={(newAttrs) => {
                  if (isStoryReadOnly) {
                    showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
                    return;
                  }
                  recordHistory('Move Object');
                  const gSz = currentMap?.gridSize || gridSize || 50;
                  const gMode = currentMap?.gridMode || gridMode || 'hex';
                  const snappedPt = snapPointToGrid({ x: newAttrs.x, y: newAttrs.y }, gSz, gMode, gridSnap);
                  const nextObj = { ...newAttrs, x: snappedPt.x, y: snappedPt.y };
                  const nextObjects = produce(objects, (draft) => {
                    const index = draft.findIndex((o) => o.id === nextObj.id);
                    if (index !== -1) draft[index] = nextObj;
                  });
                  updateMap(activeMapId, { objects: nextObjects });
                }}
                onUpdateToken={(newAttrs) => {
                  if (isStoryReadOnly) {
                    showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
                    return;
                  }
                  recordHistory('Move Token');
                  const gSz = currentMap?.gridSize || gridSize || 50;
                  const gMode = currentMap?.gridMode || gridMode || 'hex';
                  const snappedPt = snapPointToGrid({ x: newAttrs.x, y: newAttrs.y }, gSz, gMode, gridSnap);
                  const nextTk = { ...newAttrs, x: snappedPt.x, y: snappedPt.y };
                  const nextTokens = produce(tokens, (draft) => {
                    const index = draft.findIndex((t) => t.id === nextTk.id);
                    if (index !== -1) draft[index] = nextTk;
                  });
                  updateMap(activeMapId, { tokens: nextTokens });
                }}
                onUpdateLight={(lightId, lx, ly) => {
                  if (isStoryReadOnly) {
                    showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
                    return;
                  }
                  recordHistory('Move Light');
                  const gSz = currentMap?.gridSize || gridSize || 50;
                  const gMode = currentMap?.gridMode || gridMode || 'hex';
                  const snappedPt = snapPointToGrid({ x: lx, y: ly }, gSz, gMode, gridSnap);
                  const nextLights = produce(lights, (draft) => {
                    const idx = draft.findIndex((item) => item.id === lightId);
                    if (idx !== -1) {
                      draft[idx].x = snappedPt.x;
                      draft[idx].y = snappedPt.y;
                    }
                  });
                  updateMap(activeMapId, { lights: nextLights });
                }}
                onUpdateText={(newAttrs) => {
                  if (isStoryReadOnly) {
                    showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
                    return;
                  }
                  recordHistory('Move Text');
                  const gSz = currentMap?.gridSize || gridSize || 50;
                  const gMode = currentMap?.gridMode || gridMode || 'hex';
                  const snappedPt = snapPointToGrid({ x: newAttrs.x, y: newAttrs.y }, gSz, gMode, gridSnap);
                  const nextTxt = { ...newAttrs, x: snappedPt.x, y: snappedPt.y };
                  const nextTexts = produce(texts, (draft) => {
                    const index = draft.findIndex((t) => t.id === nextTxt.id);
                    if (index !== -1) draft[index] = nextTxt;
                  });
                  updateMap(activeMapId, { texts: nextTexts });
                }}
                onUpdateRegion={(regionId, bounds) => {
                  if (isStoryReadOnly) {
                    showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
                    return;
                  }
                  recordHistory('Move Region');
                  const gSz = currentMap?.gridSize || gridSize || 50;
                  const gMode = currentMap?.gridMode || gridMode || 'hex';
                  const snappedPt = snapPointToGrid({ x: bounds.x, y: bounds.y }, gSz, gMode, gridSnap);
                  const nextBounds = { ...bounds, x: snappedPt.x, y: snappedPt.y };
                  const nextRegions = regions.map((r) => (r.id === regionId ? { ...r, bounds: nextBounds } : r));
                  updateMap(activeMapId, { regions: nextRegions });
                }}
                onObjectDoubleClick={handleObjectDoubleClick}
                onTokenDoubleClick={(token) => {
                  if (token.type === 'link' && token.targetMapId) {
                    setActiveMapId(token.targetMapId);
                    setSelectedId(null);
                  }
                }}
                onTokenDragMove={(worldPos, token, nativeEvt) => {
                  if (nativeEvt?.shiftKey || activeTool === 'ruler') {
                    setRulerWaypoints([{ x: token.x, y: token.y }]);
                    setRulerPointer({ x: worldPos.x, y: worldPos.y });
                  }
                }}
                onTokenDragEnd={() => {
                  if (rulerWaypoints?.length > 0 && activeTool !== 'ruler') {
                    clearRuler();
                  }
                }}
              />
            </>
          )}
        </div>

        {/* Secondary Right Nav Rail: Architect Console (World-building & Director, hidden in operative role) */}
        {vttRole !== 'operative' && (
          <ArchitectConsoleRail
            activeTool={activeTool}
            setActiveTool={setActiveTool}
            isCollapsed={isRightRailCollapsed}
            onToggleCollapse={() => setIsRightRailCollapsed(prev => !prev)}
            isPinned={isRightRailPinned}
            onTogglePin={() => setIsRightRailPinned(prev => !prev)}
            selectedTerrain={selectedTerrain}
            setSelectedTerrain={setSelectedTerrain}
            terrainWidth={terrainWidth}
            setTerrainWidth={setTerrainWidth}
            selectedObjectType={selectedObjectType}
            setSelectedObjectType={setSelectedObjectType}
            selectedWallType={selectedWallType}
            setSelectedWallType={setSelectedWallType}
            doorLockDc={doorLockDc}
            setDoorLockDc={setDoorLockDc}
            selectedRegionType={selectedRegionType}
            setSelectedRegionType={setSelectedRegionType}
            enableWallShadows={currentMap?.enableWallShadows !== false}
            onToggleWallShadows={() => updateMap(activeMapId, { enableWallShadows: currentMap?.enableWallShadows === false })}
            paintRoofLayer={paintRoofLayer}
            onTogglePaintRoofLayer={() => setPaintRoofLayer((prev) => !prev)}
            rulerSelectedPace={rulerSelectedPace}
            setRulerSelectedPace={setRulerSelectedPace}
            measurementUnit={measurementUnit}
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
            onOpenOmnicortexLink={() => setIsTokenSelectorOpen(true)}
            textLabelInput={textLabelInput}
            setTextLabelInput={setTextLabelInput}
            textColor={textColor}
            setTextColor={setTextColor}
            textSize={textSize}
            setTextSize={setTextSize}
            fogEnabled={fogEnabled}
            setFogEnabled={handleSetFogEnabled}
            fogBrushMode={fogBrushMode}
            setFogBrushMode={setFogBrushMode}
            currentMapScale={currentMap?.type || 'Planetary'}
            customAssets={universeState.customAssets || { terrains: [], objects: [] }}
            selectedLightColor={selectedLightColor}
            setSelectedLightColor={setSelectedLightColor}
            selectedLightRadius={selectedLightRadius}
            setSelectedLightRadius={setSelectedLightRadius}
            selectedLightAnimation={selectedLightAnimation}
            setSelectedLightAnimation={setSelectedLightAnimation}
            mapLayers={mapLayers}
            onToggleLayerVisibility={toggleLayerVisibility}
            onToggleLayerLock={toggleLayerLock}
            onDeleteCustomLayer={deleteCustomLayer}
            newLayerNameInput={newLayerNameInput}
            setNewLayerNameInput={setNewLayerNameInput}
            onAddCustomLayer={addCustomLayer}
            onApplyEnvironmentPreset={handleApplyEnvironmentPreset}
            onBatchTokenAction={handleBatchTokenAction}
            onBroadcastMessage={(msg) => {
              showToast({ type: 'info', text: msg });
            }}
            onOpenAssetManager={() => setActiveStudioTab('assets')}
            onOpenStoryDrawer={() => setShowStoryDrawer(true)}
            onOpenOmnicortexDrawer={() => setShowOmnicortexDrawer(true)}
            onOpenLandmassGenerator={() => setActiveStudioTab('pcg')}
            onOpenPcgStudio={() => setActiveStudioTab('pcg')}
            onOpenAssetStudio={() => setActiveStudioTab('assets')}
            onOpenAssetIngestion={() => setActiveStudioTab('assets')}
            onOpenUvttImport={() => setIsUvttModalOpen(true)}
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
            onOpenChunkStudio={() => setActiveStudioTab('chunks')}
          />
        )}
      </div>
      )}
    </>
  );
}

export default MapMakerCanvasWorkspace;
