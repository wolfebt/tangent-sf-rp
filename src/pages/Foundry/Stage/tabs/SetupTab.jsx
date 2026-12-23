/**
 * @file SetupTab.jsx
 * @description Setup & Asset Binding Tab for the STAGE compiler.
 * Allows binding a foundational Map asset and Story Scenario asset to the Stage manifest.
 * Enforces manifest-only architecture: maps remain pristine and reusable across multiple stages.
 */

import React from 'react';
import { 
  Map as MapIcon, 
  BookOpen, 
  ExternalLink, 
  Cpu,
  Plus
} from 'lucide-react';
import { useMapAssets, useStoryAssets, useElementAssets } from '../../assetContracts';
import { useStageStore } from '../stageStore';
import { useCampaignElements, useCampaignLayers } from '../../../../context/CampaignContext';
import { AudioService } from '../../../../services/audioService';

export default function SetupTab({
  onOpenCompiler,
  onDeployToStage,
  onSwitchView,
  moduleHealth
}) {
  const { stageManifest, updateStageManifest } = useStageStore();
  const { galleryModifiers = [] } = useCampaignElements() || {};
  const { layerStack = null } = useCampaignLayers() || {};
  const { list: mapsList, openInEditor: openMapInEditor } = useMapAssets();
  const { list: scenariosList, openInEditor: openStoryInWeaver } = useStoryAssets();
  const { list: elementsList = [] } = useElementAssets() || {};

  const boundMap = mapsList.find(m => m.id === stageManifest.mapId) || null;
  const boundScenario = scenariosList.find(s => s.id === stageManifest.storyId) || null;
  const activeModifiersCount = (galleryModifiers || []).filter((m) => m?.isActive).length;
  const mountedUpLayers = layerStack?.up || [];
  const mountedSideLayers = (layerStack?.side || []).filter((s) => s?.active);
  const mountedDownLayers = layerStack?.down || [];
  const hasMountedLayers = mountedUpLayers.length + mountedSideLayers.length + mountedDownLayers.length > 0;
  const encountersCount = Array.isArray(stageManifest?.encounters) ? stageManifest.encounters.length : 0;
  const scriptsCount = Array.isArray(stageManifest?.macros) ? stageManifest.macros.length : 0;
  const boundMapTrapsCount = (boundMap?.objects || []).filter((o) => o?.isTrap || o?.type === 'hazard').length;

  const handleSelectMap = (mapId) => {
    updateStageManifest({ mapId });
    AudioService.playTerminalBeep(1000, 0.02);
  };

  const handleSelectStory = (storyId) => {
    updateStageManifest({ 
      storyId, 
      scenarioIds: storyId ? [storyId] : [] 
    });
    AudioService.playTerminalBeep(1000, 0.02);
  };

  return (
    <div className="flex-1 h-full w-full bg-[#080d16] overflow-y-auto p-4 md:p-6 space-y-6 font-mono text-slate-100">
      {/* Overview Banner & Consolidated VTT Package Summary Strip */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-slate-900/90 to-cyan-950/40 border border-purple-500/30 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-purple-400 font-bold text-xs uppercase tracking-wider">
                Compiler Setup &amp; VTT Package
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-bold">
                Manifest-Only Isolation
              </span>
            </div>
            <h2 className="text-base font-bold text-white tracking-wide">
              {stageManifest.title || 'Untitled Stage Manifest'}
            </h2>
            <p className="text-xs text-slate-400 max-w-xl font-sans leading-relaxed">
              Consolidates your Story scenarios, Map assets, Elements, Situational Modifiers, Encounters, and Scripts into a deployable VTT Package while keeping source assets pristine.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={stageManifest.title}
              onChange={(e) => updateStageManifest({ title: e.target.value })}
              placeholder="Stage Manifest Title..."
              className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 w-52 sm:w-60"
            />
            {onOpenCompiler && (
              <button
                type="button"
                onClick={onOpenCompiler}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/50 text-cyan-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Cpu size={13} />
                <span>Compile VTT Package</span>
              </button>
            )}
            {onDeployToStage && (
              <button
                type="button"
                onClick={onDeployToStage}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border border-cyan-400 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md transition-all"
              >
                <span aria-hidden="true">⚔️</span>
                <span>Deploy to Stage</span>
              </button>
            )}
          </div>
        </div>

        {/* VTT Package Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-3 border-t border-slate-800/80 text-[10px]">
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 uppercase">Maps</span>
            <span className="font-bold text-cyan-300">{mapsList.length}</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 uppercase">Scenarios</span>
            <span className="font-bold text-cyan-300">{scenariosList.length}</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 uppercase">Elements</span>
            <span className="font-bold text-emerald-300">{elementsList.length}</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 uppercase">Modifiers</span>
            <span className="font-bold text-purple-300">{activeModifiersCount}</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 uppercase">Encounters</span>
            <span className="font-bold text-rose-300">{encountersCount}</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 uppercase">Scripts</span>
            <span className="font-bold text-amber-300">{scriptsCount}</span>
          </div>
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400 uppercase">Health</span>
            <span className={`font-bold ${moduleHealth?.score >= 80 ? 'text-emerald-300' : moduleHealth?.score >= 50 ? 'text-amber-300' : 'text-red-300'}`}>
              {moduleHealth ? `${moduleHealth.score}%` : '—'}
            </span>
          </div>
        </div>

        {hasMountedLayers && (
          <div
            data-testid="setup-mounted-layers"
            className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/80 text-[10px]"
          >
            <span className="text-slate-400 uppercase font-bold mr-1">Mounted Narrative Layers:</span>
            {mountedUpLayers.map((layer) => (
              <span
                key={`up-${layer.storyId}`}
                title={`${layer.title} [${layer.scaleTier || 'world'}]`}
                className="px-2 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 font-bold"
              >
                UP: {layer.title}
              </span>
            ))}
            {mountedSideLayers.map((layer) => (
              <span
                key={`side-${layer.storyId}`}
                title={`${layer.title} (${layer.realmType || 'alternate'})`}
                className="px-2 py-0.5 rounded-full bg-fuchsia-950/80 border border-fuchsia-500/40 text-fuchsia-300 font-bold"
              >
                SIDE: {layer.title}
              </span>
            ))}
            {mountedDownLayers.map((layer) => (
              <span
                key={`down-${layer.storyId}`}
                title={`${layer.title} [${layer.scaleTier || 'world'}]`}
                className="px-2 py-0.5 rounded-full bg-sky-950/80 border border-sky-500/40 text-sky-300 font-bold"
              >
                DOWN: {layer.title}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ── CARD 1: BOUND MAP ASSET ── */}
        <div className="p-4 md:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 shadow-lg flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                <MapIcon size={14} />
                <span>1. Foundational Map Asset</span>
              </span>
              {boundMap && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/40 font-bold">
                  Bound
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400 font-sans">
              Select the battlemap or sector map asset that serves as the visual and spatial foundation.
            </p>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Select Map Asset</label>
              <select
                value={stageManifest.mapId || ''}
                onChange={(e) => handleSelectMap(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-slate-100 focus:border-purple-500 outline-none"
              >
                <option value="">-- Choose a Map Asset --</option>
                {mapsList.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title || 'Untitled Map'} ({m.gridType || 'hex'}, {m.tokens?.length || 0} tokens)
                  </option>
                ))}
              </select>
            </div>

            {boundMap ? (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-200">{boundMap.title}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">{boundMap.gridType || 'hex'} grid</span>
                </div>
                <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-3">
                  <span>Tokens: {boundMap.tokens?.length || 0}</span>
                  <span>Walls: {boundMap.walls?.length || 0}</span>
                  <span>Traps: {boundMapTrapsCount}</span>
                  <span>Lines: {boundMap.lines?.length || 0}</span>
                  <span>Objects: {boundMap.objects?.length || 0}</span>
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-950/40 border border-dashed border-slate-800 text-xs text-slate-500 text-center">
                No map bound yet. Choose a map above to activate the stage viewport.
              </div>
            )}
          </div>

          {/* Deep link buttons to Map Maker */}
          <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
            <button
              type="button"
              onClick={() => openMapInEditor(stageManifest.mapId)}
              className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <ExternalLink size={12} />
              <span>Open in Map Maker</span>
            </button>
            <button
              type="button"
              onClick={() => (onSwitchView ? onSwitchView('map') : openMapInEditor?.(''))}
              className="px-3 py-2 rounded-xl bg-cyan-950/70 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-200 text-xs font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors shrink-0"
              title="Create a new tactical map in Map Architect"
            >
              <Plus size={12} />
              <span>New Map</span>
            </button>
          </div>
        </div>

        {/* ── CARD 2: BOUND STORY SCENARIO ── */}
        <div className="p-4 md:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 shadow-lg flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen size={14} />
                <span>2. Foundational Story Scenario</span>
              </span>
              {boundScenario && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 font-bold">
                  Bound
                </span>
              )}
            </div>

            <p className="text-xs text-slate-400 font-sans">
              Select the primary story scenario or narrative chapter that feeds sensory read-aloud and scene beats.
            </p>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Select Story Scenario</label>
              <select
                value={stageManifest.storyId || ''}
                onChange={(e) => handleSelectStory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-xs text-slate-100 focus:border-cyan-500 outline-none"
              >
                <option value="">-- Choose a Story Scenario --</option>
                {scenariosList.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title || 'Untitled Scenario'}
                  </option>
                ))}
              </select>
            </div>

            {boundScenario ? (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-200">{boundScenario.title}</span>
                  <span className="text-[10px] text-cyan-400 font-bold">Active Story</span>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 font-sans">
                  {boundScenario.content?.replace(/<[^>]+>/g, ' ') || 'No prose content.'}
                </p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-950/40 border border-dashed border-slate-800 text-xs text-slate-500 text-center">
                No scenario bound yet. Choose a story scenario to link narrative beats.
              </div>
            )}
          </div>

          {/* Deep link button to Weaver */}
          <div className="pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => openStoryInWeaver(stageManifest.storyId)}
              className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <ExternalLink size={12} />
              <span>Open in Story Weaver</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
