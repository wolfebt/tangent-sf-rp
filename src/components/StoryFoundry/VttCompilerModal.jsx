import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStory } from '../../context/CampaignContext';
import { useDBMCatalog } from '../../context/DBMContext';
import { AudioService } from '../../services/audioService';
import { VttModuleCompiler } from '../../services/vttModuleCompilerService';
import { compileStage } from '../../pages/Foundry/Stage/vttModuleCompilerService';
import { useStageStore } from '../../pages/Foundry/Stage/stageStore';
import { deployCompiledPackage } from '../../utils/deployVttPackage';
import { useUILayoutStore } from '../VTT/store/uiLayoutStore';
import { AimeGuidanceButton } from './AimeGuidanceButton';
import { AimeGuidanceFlyout } from './AimeGuidanceFlyout';
import { 
  Cpu, Play, Download, CheckCircle, AlertTriangle, XCircle,
  X, RefreshCw, Shield, Swords, Flame, MapPin, Eye, Sparkles, Sliders 
} from 'lucide-react';

export const VttCompilerModal = ({
  isOpen,
  onClose,
  activeScenario = null
}) => {
  const navigate = useNavigate();
  const { universeState, elementsCatalog, mapsCatalog, galleryModifiers = [], updateMap, isStoryReadOnly = false } = useStory();
  const { dbData } = useDBMCatalog() || { dbData: {} };

  const [compiledResult, setCompiledResult] = useState(null);
  const [isCompiling, setIsCompiling] = useState(false);
  const [isAimeAuditOpen, setIsAimeAuditOpen] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [deployStatus, setDeployStatus] = useState('');

  // Identify active map linked to scenario or default to first map
  const activeMap = useMemo(() => {
    const projectMaps = universeState?.maps || [];
    const catalogOnly = (mapsCatalog || []).filter(cm => !projectMaps.some(pm => pm.id === cm.id));
    const allMaps = [...projectMaps, ...catalogOnly];
    if (activeScenario?.mapId) {
      return allMaps.find(m => m.id === activeScenario.mapId) || allMaps[0] || null;
    }
    return allMaps[0] || null;
  }, [activeScenario, mapsCatalog, universeState?.maps]);

  // Detect matching StageManifest for manifest-only unified Stage compilation
  const matchedStageManifest = useMemo(() => {
    const storyStages = Array.isArray(universeState?.stages) ? universeState.stages : [];
    const storeState = useStageStore.getState?.() || {};
    const storyId = universeState?.id || 'default';
    const bucket = Array.isArray(storeState.manifestsByStory?.[storyId]) ? storeState.manifestsByStory[storyId] : [];
    const candidates = [
      ...storyStages,
      ...bucket,
      ...(storeState.stageManifest?.mapId ? [storeState.stageManifest] : [])
    ].filter((s) => s && s.id && s.mapId);

    return (
      candidates.find(
        (s) =>
          (activeScenario?.id &&
            (s.storyId === activeScenario.id ||
              (Array.isArray(s.scenarioIds) && s.scenarioIds.includes(activeScenario.id)))) ||
          (activeMap?.id && s.mapId === activeMap.id)
      ) || null
    );
  }, [universeState?.stages, universeState?.id, activeScenario?.id, activeMap?.id]);

  // Execute compilation (preferring manifest-only Stage compiler when a StageManifest exists)
  const runCompilation = () => {
    setIsCompiling(true);
    AudioService.playTerminalBeep(1050, 0.06);

    try {
      if (matchedStageManifest) {
        const compiledStage = compileStage({
          manifest: matchedStageManifest,
          mapAsset: activeMap,
          storyAsset: activeScenario,
          elementsCatalog: elementsCatalog || [],
          universeState
        });
        const tokens = compiledStage?.map?.tokens || [];
        const objects = compiledStage?.map?.objects || [];
        const walls = compiledStage?.map?.walls || activeMap?.walls || [];
        const scriptedNpcs = tokens.filter((t) => Boolean(t?.script || t?.behaviorProfile));
        const reactiveTraps = objects.filter((o) => Boolean(o?.isTrap || o?.isTriggerZone));
        const activeModIds = compiledStage?.environment?.activeModifiers || [];
        const resolvedModifiers = (galleryModifiers || []).map((m) => ({
          ...m,
          isActive: activeModIds.includes(m.id) ? true : m.isActive
        }));

        setCompiledResult({
          isStageManifestMode: true,
          stageManifest: matchedStageManifest,
          compiledStage,
          package: {
            manifest: {
              id: matchedStageManifest.id,
              title: compiledStage.title || matchedStageManifest.title || activeScenario?.title || 'Stage Manifest',
              stats: {
                totalTokens: tokens.length,
                scriptedNpcs: scriptedNpcs.length,
                reactiveTraps: reactiveTraps.length,
                wallVectors: walls.length,
                totalModifiers: resolvedModifiers.length
              }
            },
            automations: { scriptedNpcs },
            gallery: { modifiers: resolvedModifiers },
            compiledStage
          },
          diagnostics: {
            isValid: compiledStage?.validation?.valid ?? true,
            errors: compiledStage?.validation?.errors || [],
            warnings: compiledStage?.validation?.warnings || []
          }
        });
      } else {
        const result = VttModuleCompiler.compileScenarioForVtt({
          scenario: activeScenario,
          activeMap,
          mapsCatalog,
          elementsCatalog,
          galleryModifiers,
          universeState,
          dbData
        });
        setCompiledResult(result);
      }
    } catch (err) {
      console.error('VTT Compilation Error:', err);
      setCompiledResult({
        package: null,
        diagnostics: {
          isValid: false,
          errors: [err?.message || 'Compilation failed unexpectedly.'],
          warnings: []
        }
      });
    } finally {
      setIsCompiling(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      runCompilation();
    }
  }, [isOpen, activeScenario, activeMap, matchedStageManifest]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onEsc = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      if (isAimeAuditOpen) {
        setIsAimeAuditOpen(false);
      } else {
        onClose?.();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, isAimeAuditOpen, onClose]);

  if (!isOpen) return null;

  const pkg = compiledResult?.package;
  const diagnostics = compiledResult?.diagnostics || { isValid: true, errors: [], warnings: [] };

  // 1-Click Launch & Deploy on Tactical Stage
  const handleLaunchToVtt = () => {
    if (isStoryReadOnly) {
      setDeployStatus('Read-only story: unlock or clone this project before deploying to Stage.');
      return;
    }
    if (!pkg || !activeMap) return;
    if (!diagnostics?.isValid) return;

    AudioService.playCriticalChime(true);

    if (compiledResult?.isStageManifestMode && compiledResult?.stageManifest?.id) {
      const stId = compiledResult.stageManifest.id;
      useStageStore.getState()?.selectStage?.(stId);
      useUILayoutStore.getState().setLastCompiledPackage(null);
      setDeployStatus(`✅ Manifest "${compiledResult.stageManifest.title || stId}" ready on Tactical Stage`);
      setTimeout(() => {
        onClose();
        navigate(`/stage?stageId=${encodeURIComponent(stId)}&mapId=${encodeURIComponent(activeMap.id)}&scenarioId=${encodeURIComponent(activeScenario?.id || '')}`);
      }, 600);
      return;
    }

    // Deploy compiled tokens and objects directly into engine state and map once
    const { tokensDeployed, objectsDeployed } = deployCompiledPackage(
      pkg,
      updateMap,
      activeMap.id
    );

    // Clear store cache so navigating to /stage does not re-deploy the same package on mount
    useUILayoutStore.getState().setLastCompiledPackage(null);

    setDeployStatus(`✅ Deployed ${tokensDeployed} tokens & ${objectsDeployed} objects to Stage`);

    setTimeout(() => {
      onClose();
      navigate(`/stage?mapId=${activeMap.id}&scenarioId=${activeScenario?.id || ''}`);
    }, 1000);
  };

  // Export JSON Bundle
  const handleExportJson = () => {
    if (!pkg) return;
    AudioService.playTerminalBeep(980, 0.08);

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(pkg, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${pkg.manifest.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_vtt_bundle.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-[220] bg-black/80 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-6 pt-10 sm:pt-16 pb-8 overflow-y-auto select-none font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="bg-[#0b0f19] border-2 border-cyan-400/80 rounded-2xl shadow-[0_0_45px_rgba(6,182,212,0.35)] w-full max-w-3xl my-auto max-h-[calc(100vh-4rem)] sm:max-h-[90vh] flex flex-col text-slate-200 animate-in fade-in zoom-in-95 duration-150 overflow-hidden">
        
        {/* Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-cyan-950/90 via-slate-900 to-slate-900 border-b border-cyan-500/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-base shadow-[0_0_12px_rgba(6,182,212,0.3)]">
              ⚙️
            </div>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-wider text-cyan-300 font-mono flex items-center gap-2">
                <span>VTT Module Compiler & Runtime Prep</span>
                <span className="text-[10px] px-2 py-0.2 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/50">
                  Zero Mock Data
                </span>
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">
                Synthesizing Story automations, Map vectors, and Element scripts into an executable VTT bundle
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AimeGuidanceButton
              onClick={() => setIsAimeAuditOpen(true)}
              label="AIME Audit"
              size="sm"
            />
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 text-sm transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Diagnostic Telemetry Strip */}
        <div className="p-4 bg-slate-900/80 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-mono uppercase">
              <Swords size={12} className="text-purple-400" />
              <span>Staged Tokens</span>
            </div>
            <p className="text-base font-extrabold text-purple-300 font-mono">
              {pkg?.manifest.stats.totalTokens || 0}
            </p>
          </div>

          <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-mono uppercase">
              <Eye size={12} className="text-cyan-400" />
              <span>Scripted NPCs</span>
            </div>
            <p className="text-base font-extrabold text-cyan-300 font-mono">
              {pkg?.manifest.stats.scriptedNpcs || 0}
            </p>
          </div>

          <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-mono uppercase">
              <Flame size={12} className="text-rose-400" />
              <span>Reactive Traps</span>
            </div>
            <p className="text-base font-extrabold text-rose-300 font-mono">
              {pkg?.manifest.stats.reactiveTraps || 0}
            </p>
          </div>

          <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-mono uppercase">
              <Shield size={12} className="text-amber-400" />
              <span>Wall LOS Vectors</span>
            </div>
            <p className="text-base font-extrabold text-amber-300 font-mono">
              {pkg?.manifest.stats.wallVectors || 0}
            </p>
          </div>

          <div className="p-2.5 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-mono uppercase">
              <Sliders size={12} className="text-purple-400" />
              <span>Gallery Modifiers</span>
            </div>
            <p className="text-base font-extrabold text-purple-300 font-mono">
              {pkg?.manifest.stats.totalModifiers || pkg?.gallery?.modifiers?.length || 0}
            </p>
          </div>
        </div>

        {/* Content Body: Compiler Review */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#080c14]/80 font-mono text-xs scrollbar-thin">
          {/* Active Context Details */}
          <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-cyan-300 font-bold uppercase text-[11px]">
              <span>Scenario: {activeScenario?.title || 'Standalone Tactical Sector'}</span>
              <span className="text-slate-400 text-[10px]">Map: {activeMap?.title || 'None Linked'}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              {activeScenario?.summary || activeScenario?.fields?.summary || 'Tactical mission prepped directly from authored scenarios, modular characters, and live Omnicortex compendium records.'}
            </p>
          </div>

          {/* Blocking Errors */}
          {Array.isArray(diagnostics?.errors) && diagnostics.errors.length > 0 && (
            <div className="p-3 bg-rose-950/60 border border-rose-500/60 rounded-xl space-y-1.5 text-rose-200 text-[11px]">
              <div className="flex items-center gap-1.5 font-bold uppercase text-rose-300">
                <XCircle size={13} className="text-rose-400" />
                <span>Compiler Blocking Errors ({diagnostics.errors.length})</span>
              </div>
              <ul className="list-disc pl-5 space-y-0.5 text-rose-100 text-[10px]">
                {diagnostics.errors.map((errMsg, idx) => (
                  <li key={idx}>{errMsg}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Warnings & Diagnostics */}
          {diagnostics.warnings.length > 0 && (
            <div className="p-3 bg-amber-950/40 border border-amber-500/40 rounded-xl space-y-1.5 text-amber-200 text-[11px]">
              <div className="flex items-center gap-1.5 font-bold uppercase">
                <AlertTriangle size={13} className="text-amber-400" />
                <span>Compiler Diagnostics & Recommendations</span>
              </div>
              <ul className="list-disc pl-5 space-y-0.5 text-slate-300 text-[10px]">
                {diagnostics.warnings.map((w, idx) => (
                  <li key={idx}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Scripted Units Inspection List */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold uppercase text-slate-400">
              Compiled Scripted Combatants ({pkg?.automations.scriptedNpcs.length || 0})
            </h4>

            {pkg?.automations.scriptedNpcs.length === 0 ? (
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center text-slate-500 text-[11px]">
                No scripted NPCs detected. Open Element Forge to assign autonomous patrol or sentry routines.
              </div>
            ) : (
              pkg?.automations.scriptedNpcs.map((tok, idx) => (
                <div key={idx} className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{tok.script.type === 'patrol' ? '🚶' : (tok.script.type === 'sentry' ? '👁️' : '🤖')}</span>
                    <div>
                      <span className="font-bold text-slate-200 block">{tok.label}</span>
                      <span className="text-[10px] text-slate-400">
                        Routine: {tok.script.type?.toUpperCase()} • Profile: {tok.behaviorProfile?.toUpperCase()} • Stance: {tok.relations?.stance || 'Hostile'}
                      </span>
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-cyan-400">
                    <span>HP {tok.health?.max} / DC {tok.defense}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Gallery Situational Modifiers List */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold uppercase text-slate-400">
              Compiled Gallery Modifiers ({pkg?.gallery?.modifiers?.length || 0})
            </h4>

            {(pkg?.gallery?.modifiers?.length || 0) === 0 ? (
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-center text-slate-500 text-[11px]">
                No situational modifiers defined. Open The Gallery to configure Metaphysic, Tech, or Environmental field effects.
              </div>
            ) : (
              pkg?.gallery?.modifiers.map((mod, idx) => (
                <div key={idx} className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{mod.category === 'metaphysic' ? '🔮' : (mod.category === 'tech' ? '⚡' : '🌪️')}</span>
                    <div>
                      <span className="font-bold text-slate-200 block">{mod.name}</span>
                      <span className="text-[10px] text-slate-400">
                        Category: {mod.category?.toUpperCase()} • Source: {mod.sourceName || mod.sourceType} • Scope: {mod.targetScope}
                      </span>
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-purple-300">
                    <span>{mod.isActive ? 'ACTIVE' : 'MUTED'} {mod.isTemporary ? `(${mod.durationRounds}r)` : ''}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-col gap-2">
          {deployStatus && (
            <div className="w-full text-center text-xs font-mono text-emerald-400 py-1.5 px-3 bg-emerald-950/50 rounded-lg border border-emerald-500/40 animate-pulse">
              {deployStatus}
            </div>
          )}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <button
              type="button"
              onClick={runCompilation}
              disabled={isCompiling}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={12} className={isCompiling ? 'animate-spin' : ''} />
              <span>Re-Compile</span>
            </button>

            <div className="flex items-center gap-2">
              {compiledResult?.isStageManifestMode && (
                <button
                  type="button"
                  onClick={() => {
                    const stId = compiledResult.stageManifest?.id;
                    if (stId) useStageStore.getState()?.selectStage?.(stId);
                    onClose?.();
                    navigate(`/foundry?view=stage&tab=run`);
                  }}
                  className="px-3 py-1.5 bg-purple-950/80 hover:bg-purple-900 border border-purple-500/50 text-purple-200 font-mono text-xs font-bold uppercase rounded-xl transition-all cursor-pointer"
                >
                  Open in Stage Director
                </button>
              )}
              <button
                type="button"
                onClick={handleExportJson}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-mono text-xs font-bold uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Download size={13} className={downloadSuccess ? 'text-emerald-400' : 'text-slate-400'} />
                <span>{downloadSuccess ? 'Exported!' : 'Export JSON'}</span>
              </button>

              <button
                type="button"
                onClick={handleLaunchToVtt}
                disabled={isStoryReadOnly || !diagnostics?.isValid || isCompiling || !pkg}
                className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold font-mono text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
                title={isStoryReadOnly ? 'Read-only story: deploy disabled' : !diagnostics?.isValid ? 'Fix compiler errors before deploying to Stage' : 'Deploy compiled module to tactical Stage'}
              >
                <Play size={13} className="fill-slate-950" />
                <span>Deploy to Tactical Stage</span>
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Pre-Flight AIME Scenario Audit Modal */}
      {isAimeAuditOpen && (
        <AimeGuidanceFlyout
          isOpen={isAimeAuditOpen}
          onClose={() => setIsAimeAuditOpen(false)}
          targetType="Compiler"
          contextData={{
            title: pkg?.manifest.title || 'Compiled VTT Scenario',
            fields: pkg?.manifest
          }}
        />
      )}
    </div>
  );
};

export default VttCompilerModal;
