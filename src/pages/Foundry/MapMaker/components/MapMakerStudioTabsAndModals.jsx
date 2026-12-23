import React from 'react';
import { AssetStudioTab } from './AssetStudioTab';
import { Suspense } from 'react';
import { showToast } from '../../../../context/ToastContext';
import { PcgAiStudioTab } from '../../../../components/Tactical/studios/PcgAiStudioTab';
import { VttExportTab } from './VttExportTab';
import UvttImportModal from '../../../../components/Tactical/modals/UvttImportModal';
import VttCommandDrawer from '../map/VttCommandDrawer';
import { UnifiedRelationalSelectorModal } from '../../../../components/DBM/UnifiedRelationalSelectorModal';
import MapUnderlayCalibrationModal from '../../../../components/Tactical/modals/MapUnderlayCalibrationModal';
import { auth } from '../../../../firebase';
import { DBMItemModal } from '../../../../components/DBM/DBMItemModal';
import { lazyWithRetry } from '../../../../utils/lazyWithRetry';
const ChunkStudioModal = lazyWithRetry(() => import('../../../../components/Tactical/studios/ChunkStudioModal'));

export function MapMakerStudioTabsAndModals({
  activeStudioTab,
  handleStampAssetOnMap,
  handleEquipTerrainBrush,
  setActiveStudioTab,
  chunkStudioInitialBlueprint,
  selectedChunk,
  universeState,
  updateCustomChunk,
  addCustomChunk,
  setSelectedChunk,
  deleteCustomChunk,
  setChunkRotationDeg,
  setChunkFlipX,
  setChunkFlipY,
  setActiveTool,
  currentMap,
  gridSize,
  terrainRenderMode,
  handleCommitPcgSector,
  handleApplyPcgTerrain,
  handleApplyDecorations,
  handleExportPNG,
  isUvttModalOpen,
  setIsUvttModalOpen,
  isStoryReadOnly,
  addMap,
  setActiveMapId,
  isVttDrawerOpen,
  setIsVttDrawerOpen,
  vttRole,
  setVttRole,
  activeMapId,
  tokens,
  teamRoster,
  setTeamRoster,
  gridSnap,
  setGridSnap,
  setGridSize,
  updateMap,
  gridMode,
  setGridMode,
  measurementUnit,
  setMeasurementUnit,
  fogEnabled,
  handleSetFogEnabled,
  handleDropTacticalPing,
  handleApplyEnvironmentPreset,
  handleBatchTokenAction,
  publishSpectatorMap,
  isTokenSelectorOpen,
  setIsTokenSelectorOpen,
  setTokenLabelInput,
  setTokenOmnicortexData,
  isUnderlayModalOpen,
  setIsUnderlayModalOpen,
  recordHistory,
  inspectingOmnicortexItem,
  setInspectingOmnicortexItem
}) {
  return (
    <>
      {/* Tab: Asset Studio & Property Forge */}
      {activeStudioTab === 'assets' && (
        <AssetStudioTab
          onStampAssetOnMap={handleStampAssetOnMap}
          onEquipTerrainBrush={handleEquipTerrainBrush}
          onOpenChunkStudio={() => setActiveStudioTab('chunks')}
        />
      )}

      {/* Tab: Chunk Forge Studio & Construction Point Workbench */}
      {activeStudioTab === 'chunks' && (
        <Suspense fallback={null}>
          <ChunkStudioModal
            isEmbeddedTab={true}
            initialChunk={chunkStudioInitialBlueprint || selectedChunk}
            customChunks={universeState?.customAssets?.chunks || []}
            onSaveChunk={(savedChunk) => {
              const exists = (universeState?.customAssets?.chunks || []).some(
                c => c.chunkId === savedChunk.chunkId
              );
              if (exists && updateCustomChunk) {
                updateCustomChunk(savedChunk.chunkId, savedChunk);
              } else if (addCustomChunk) {
                addCustomChunk(savedChunk);
              }
              setSelectedChunk(savedChunk);
            }}
            onDeleteChunk={(chunkId) => {
              if (deleteCustomChunk) deleteCustomChunk(chunkId);
            }}
            onSelectChunkToStamp={(chunk, initialTransform) => {
              setSelectedChunk(chunk);
              if (initialTransform) {
                setChunkRotationDeg(initialTransform.rotationDeg || 0);
                setChunkFlipX(Boolean(initialTransform.flipX));
                setChunkFlipY(Boolean(initialTransform.flipY));
              }
              setActiveTool('chunk');
              setActiveStudioTab('canvas');
              showToast({
                type: 'info',
                text: `Ready to stamp "${chunk.name}" on canvas! Hover & click to place (R: rotate 90° CW, X/Y: flip).`
              });
            }}
          />
        </Suspense>
      )}

      {/* Tab: PCG & AI Co-Pilot */}
      {activeStudioTab === 'pcg' && (
        <PcgAiStudioTab
          currentMap={currentMap}
          mapWidthCells={currentMap?.gridWidth || 40}
          mapHeightCells={currentMap?.gridHeight || 30}
          gridSize={gridSize || 50}
          stageWidth={currentMap?.gridWidth ? currentMap.gridWidth * gridSize : 4000}
          stageHeight={currentMap?.gridHeight ? currentMap.gridHeight * gridSize : 3000}
          terrainRenderMode={terrainRenderMode}
          onCommitPcgSector={handleCommitPcgSector}
          onApplyPcgTerrain={handleApplyPcgTerrain}
          onApplyDecorations={handleApplyDecorations}
          onDeployToCanvas={() => setActiveStudioTab('canvas')}
        />
      )}

      {/* Tab: Universal VTT (.dd2vtt) & Foundry Compendium Export */}
      {activeStudioTab === 'export' && (
        <VttExportTab
          currentMap={currentMap}
          onExportPNG={handleExportPNG}
        />
      )}

      {/* Universal VTT (.dd2vtt) Importer Modal */}
      <UvttImportModal
        isOpen={isUvttModalOpen}
        onClose={() => setIsUvttModalOpen(false)}
        onImportComplete={(importedMap) => {
          if (isStoryReadOnly) {
            showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
            return;
          }
          addMap(importedMap);
          setActiveMapId(importedMap.id);
          showToast({ type: 'success', text: `Universal VTT Imported: ${importedMap.title}` });
        }}
      />

      {/* Unified Tactical VTT Command Drawer */}
      <VttCommandDrawer
        isOpen={isVttDrawerOpen}
        onClose={() => setIsVttDrawerOpen(false)}
        vttRole={vttRole}
        onChangeVttRole={setVttRole}
        activeMapId={activeMapId}
        allMaps={universeState.maps}
        tokens={tokens}
        teamRoster={teamRoster}
        onUpdateTeamRoster={setTeamRoster}
        gridSnap={gridSnap}
        onToggleGridSnap={() => setGridSnap(prev => !prev)}
        gridSize={gridSize}
        onChangeGridSize={(nextSize) => {
          setGridSize(nextSize);
          if (activeMapId) updateMap?.(activeMapId, { gridSize: nextSize });
        }}
        gridMode={gridMode}
        onChangeGridMode={(nextMode) => {
          setGridMode(nextMode);
          if (activeMapId) updateMap?.(activeMapId, { gridMode: nextMode });
        }}
        measurementUnit={measurementUnit}
        onChangeMeasurementUnit={setMeasurementUnit}
        fogEnabled={fogEnabled}
        onToggleFog={() => handleSetFogEnabled(prev => !prev)}
        onDropPing={(pingType) => handleDropTacticalPing(pingType)}
        onApplyEnvironmentPreset={handleApplyEnvironmentPreset}
        onBatchTokenAction={handleBatchTokenAction}
        onBroadcastMessage={(msg) => showToast({ type: 'info', text: msg })}
        onPublishSpectator={() => {
          if (publishSpectatorMap && activeMapId) {
            publishSpectatorMap(activeMapId);
          }
        }}
      />

      <UnifiedRelationalSelectorModal
        isOpen={isTokenSelectorOpen}
        onClose={() => setIsTokenSelectorOpen(false)}
        sourceCollection="Bestiary"
        isMulti={false}
        selectedValues={[]}
        onChange={(selection) => {
          if (selection && selection.length > 0) {
            const item = selection[0];
            setTokenLabelInput(item.name || item.title || 'Unit');
            const health = parseInt(item.health) || parseInt(item.vitality) || parseInt(item.hp) || 30;
            setTokenOmnicortexData({ hp: health, entityId: item.id });
          }
          setIsTokenSelectorOpen(false);
        }}
        fieldLabel="Import Stats"
      />

      {/* Blueprint & Video Underlay Calibration Modal */}
      <MapUnderlayCalibrationModal
        isOpen={isUnderlayModalOpen}
        onClose={() => setIsUnderlayModalOpen(false)}
        currentUnderlay={currentMap?.underlay}
        currentVideoUrl={currentMap?.videoBackgroundUrl || ''}
        userId={auth?.currentUser?.uid || null}
        mapId={activeMapId || 'map'}
        onApplyUnderlay={(cfg) => {
          if (isStoryReadOnly) {
            showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
            return;
          }
          recordHistory('Apply Map Underlay');
          updateMap(activeMapId, {
            underlay: cfg,
            videoBackgroundUrl: cfg.videoBackgroundUrl || ''
          });
          showToast({
            type: 'success',
            text: cfg.videoBackgroundUrl ? 'Animated video map underlay applied!' : 'Blueprint underlay calibrated.'
          });
        }}
        onClearUnderlay={() => {
          if (isStoryReadOnly) {
            showToast({ type: 'warning', text: 'Story is read-only. Map edits are disabled.' });
            return;
          }
          recordHistory('Clear Map Underlay');
          updateMap(activeMapId, { underlay: null, videoBackgroundUrl: '' });
          showToast({ type: 'info', text: 'Map underlay cleared.' });
        }}
      />

      {/* Omnicortex Compendium Item Sheet Modal */}
      {inspectingOmnicortexItem && (
        <DBMItemModal
          isOpen={!!inspectingOmnicortexItem}
          onClose={() => setInspectingOmnicortexItem(null)}
          categoryKey={inspectingOmnicortexItem._categoryKey || inspectingOmnicortexItem.category || 'compendium'}
          initialItem={inspectingOmnicortexItem}
        />
      )}
    </>
  );
}

export default MapMakerStudioTabsAndModals;
