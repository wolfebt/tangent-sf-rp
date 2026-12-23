import React from 'react';
import { Suspense } from 'react';
import { StoryFoundryGuideModal } from '../../../../components/StoryFoundry/StoryFoundryGuideModal';
import { PlacedChunkInspectorBar } from '../../../../components/Tactical/inspectors/PlacedChunkInspectorBar';
import { SelectedElementInspectorBar } from '../../../../components/Tactical/inspectors/SelectedElementInspectorBar';
import { produce } from 'immer';
import { lazyWithRetry } from '../../../../utils/lazyWithRetry';
const MapMaker3DPreviewModal = lazyWithRetry(() => import('./MapMaker3DPreviewModal'));

export function MapMakerTopInspectors({
  is3DPreviewOpen,
  setIs3DPreviewOpen,
  currentMap,
  tokens,
  isGuideOpen,
  setIsGuideOpen,
  selectedChunkInstance,
  handleRetransformChunkInstance,
  handleExplodeChunkInstance,
  handleSaveInstanceAsBlueprint,
  handleDeleteChunkInstance,
  chunkCaptureMarquee,
  gridSize,
  handleCaptureMarqueeAsChunk,
  setChunkCaptureMarquee,
  selectedId,
  isStoryReadOnly,
  universeState,
  activeMapId,
  recordHistory,
  eraseElement,
  setSelectedId,
  setInspectingOmnicortexItem,
  setInspectingStoryElement,
  updateMap,
  objects,
  walls,
  lights,
  texts,
  regions
}) {
  return (
    <>
      {is3DPreviewOpen && (
        <Suspense fallback={null}>
          <MapMaker3DPreviewModal
            isOpen={is3DPreviewOpen}
            onClose={() => setIs3DPreviewOpen(false)}
            currentMap={currentMap}
            tokens={tokens}
          />
        </Suspense>
      )}

      <StoryFoundryGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        initialTab="map-maker"
      />


      {/* Post-Placement Chunk Instance Inspector Bar */}
      {selectedChunkInstance && (
        <PlacedChunkInspectorBar
          chunkInstance={selectedChunkInstance}
          onRetransformInstance={handleRetransformChunkInstance}
          onExplodeInstance={handleExplodeChunkInstance}
          onSaveInstanceAsBlueprint={handleSaveInstanceAsBlueprint}
          onDeleteInstance={handleDeleteChunkInstance}
        />
      )}

      {/* In-Situ Marquee Region Capture Banner */}
      {chunkCaptureMarquee && !chunkCaptureMarquee.active && (
        <div className="relative z-[82] bg-emerald-950/95 px-3 py-1.5 border-b border-emerald-400/60 flex items-center justify-between text-xs font-mono text-emerald-100">
          <span>
            📐 Selected Map Region ({Math.max(1, Math.round(Math.abs(chunkCaptureMarquee.endX - chunkCaptureMarquee.startX) / (gridSize || 50)))}×
            {Math.max(1, Math.round(Math.abs(chunkCaptureMarquee.endY - chunkCaptureMarquee.startY) / (gridSize || 50)))} cells) ready to package as a reusable Map Chunk!
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCaptureMarqueeAsChunk}
              className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black font-bold cursor-pointer shadow-sm"
            >
              Save Selection as Map Chunk
            </button>
            <button
              type="button"
              onClick={() => setChunkCaptureMarquee(null)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Unified Selected Element Inspector Bar (Tokens, Objects, Walls/Doors, Lights, Texts, Regions) */}
      <SelectedElementInspectorBar
        currentMap={currentMap}
        selectedId={selectedId}
        isStoryReadOnly={isStoryReadOnly}
        availableMaps={universeState.maps || []}
        activeMapId={activeMapId}
        onRecordHistory={recordHistory}
        onDeleteSelected={eraseElement}
        onClose={() => setSelectedId(null)}
        onInspectOmnicortexItem={(item) => setInspectingOmnicortexItem(item)}
        onInspectStoryElement={(element) => setInspectingStoryElement(element)}
        onUpdateToken={(updatedToken) => {
          if (isStoryReadOnly || !updatedToken) return;
          const nextTokens = produce(tokens, (draft) => {
            const target = draft.find((t) => t.id === updatedToken.id);
            if (target) Object.assign(target, updatedToken);
          });
          updateMap(activeMapId, { tokens: nextTokens });
        }}
        onUpdateObject={(updatedObj) => {
          if (isStoryReadOnly || !updatedObj) return;
          const nextObjects = produce(objects, (draft) => {
            const target = draft.find((o) => o.id === updatedObj.id);
            if (target) Object.assign(target, updatedObj);
          });
          updateMap(activeMapId, { objects: nextObjects });
        }}
        onUpdateWall={(wallId, patch) => {
          if (isStoryReadOnly) return;
          const nextWalls = walls.map((w) => (w.id === wallId ? { ...w, ...patch } : w));
          updateMap(activeMapId, { walls: nextWalls });
        }}
        onUpdateLight={(lightId, patch) => {
          if (isStoryReadOnly) return;
          const nextLights = lights.map((lt) => (lt.id === lightId ? { ...lt, ...patch } : lt));
          updateMap(activeMapId, { lights: nextLights });
        }}
        onUpdateText={(updatedText) => {
          if (isStoryReadOnly || !updatedText) return;
          const nextTexts = texts.map((txt) => (txt.id === updatedText.id ? updatedText : txt));
          updateMap(activeMapId, { texts: nextTexts });
        }}
        onUpdateRegion={(regionId, patch) => {
          if (isStoryReadOnly) return;
          const nextRegions = regions.map((rg) => (rg.id === regionId ? { ...rg, ...patch } : rg));
          updateMap(activeMapId, { regions: nextRegions });
        }}
      />
    </>
  );
}

export default MapMakerTopInspectors;
