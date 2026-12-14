/**
 * @file ADETopToolbar.jsx
 * @description Streamlined Glass-Cockpit Top Navigation Toolbar for ADE.
 * Orchestrates:
 *   - Left: Consolidated Studio Menu (Layers, Cronicle, Artist Hub, MD/PDF/Print Exports, Settings, Guide)
 *   - Center: ToolbarBreadcrumb (Interactive Studio Context, Hierarchy & Scenario/Element navigation)
 *   - Right: ToolbarQuickActions (Search, Sync Badge, Context-Scoped Modes, Split Stage, AIME, Cockpit Dock)
 */

import React, { useEffect, useState, useRef } from 'react';
import {
  Layers,
  ChevronDown,
  Menu,
  Printer,
  Palette,
  FileText,
  Settings,
  Compass,
  PenTool,
  Lightbulb,
  Network,
  Wrench,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useStory } from '../../../context/CampaignContext';
import { useAdeStore } from '../store/adeStore';
import { useShallow } from 'zustand/react/shallow';
import ToolbarBreadcrumb from './toolbar/ToolbarBreadcrumb';
import ToolbarQuickActions from './toolbar/ToolbarQuickActions';
import ToolbarProjectMenu from './toolbar/ToolbarProjectMenu';
import { useModuleHealth } from './toolbar/useModuleHealth';
import { AudioService } from '../../../services/audioService';

export default function ADETopToolbar({
  activeView,
  scenarioWorkspaceTab = 'weaver',
  stageWorkspaceTab = 'setup',
  activeElementType = null,
  onSwitchView,
  onSelectScenarioWorkspaceTab,
  onSelectScenario,
  isPrintModalOpen = false,
  onTogglePrintModal,
  isArtistHubOpen = false,
  onToggleArtistHub,
  isCronicleOpen = false,
  onToggleCronicle,
  isCompilerOpen = false,
  onToggleCompiler,
  // Right Cockpit Dock
  isRightDockOpen = true,
  onToggleRightDock,
  activeCockpitDeck = 'aime',
  onSelectCockpitDeck,
  // Node level context
  activeNode,
  activeElement,
  onToggleGuide,
  onToggleSettings,
  onExportMarkdown,
  onExportPDF
}) {
  const {
    universeState,
    layerStack,
    openStory,
    elementsCatalog,
    cronicle,
    isDirty,
    cloudSyncStatus
  } = useStory();
  const {
    studioMode,
    setStudioMode,
    perspectiveMode,
    togglePerspectiveMode,
    isSplitView,
    setIsSplitView,
    viewportSplit,
    setViewportSplit,
    isTreeExpanded,
    setIsTreeExpanded,
    setPreflightTelemetry,
    setModal
  } = useAdeStore(
    useShallow((s) => ({
      studioMode: s.studioMode,
      setStudioMode: s.setStudioMode,
      perspectiveMode: s.perspectiveMode,
      togglePerspectiveMode: s.togglePerspectiveMode,
      isSplitView: s.isSplitView,
      setIsSplitView: s.setIsSplitView,
      viewportSplit: s.viewportSplit,
      setViewportSplit: s.setViewportSplit,
      isTreeExpanded: s.isTreeExpanded,
      setIsTreeExpanded: s.setIsTreeExpanded,
      setPreflightTelemetry: s.setPreflightTelemetry,
      setModal: s.setModal
    }))
  );

  const [isStudioMenuOpen, setIsStudioMenuOpen] = useState(false);
  const studioMenuRef = useRef(null);

  useEffect(() => {
    if (!isStudioMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (studioMenuRef.current && !studioMenuRef.current.contains(e.target)) {
        setIsStudioMenuOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setIsStudioMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside, true);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('pointerdown', handleOutside, true);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isStudioMenuOpen]);

  const mountedLayerCount =
    (layerStack?.up?.length || 0) +
    (layerStack?.side?.filter((s) => s.active)?.length || 0) +
    (layerStack?.down?.length || 0);

  const pendingCronicleCount = cronicle?.pendingDeltas?.length || 0;
  const moduleHealth = useModuleHealth(universeState, elementsCatalog);

  useEffect(() => {
    if (moduleHealth && setPreflightTelemetry) {
      setPreflightTelemetry(moduleHealth);
    }
  }, [moduleHealth, setPreflightTelemetry]);

  const storyTitle = universeState?.projectName || universeState?.storyTitle || universeState?.name || universeState?.title || 'Story Module';

  const hasNarrativeItems = Boolean(setModal || onToggleCronicle || onToggleArtistHub);
  const hasExportItems = Boolean((activeNode && (onExportMarkdown || onExportPDF)) || onTogglePrintModal);
  const hasHelpItems = Boolean(onToggleSettings || onToggleGuide);
  const normalizedWeaverTab =
    scenarioWorkspaceTab === 'brainstorm' || scenarioWorkspaceTab === 'gems'
      ? 'brainstorm'
      : scenarioWorkspaceTab === 'play' || scenarioWorkspaceTab === 'interactive'
      ? 'play'
      : 'write';

  return (
    <header className="relative z-40 bg-slate-950/98 border-b border-cyan-500/30 px-2 sm:px-3 py-1.5 flex items-center justify-between gap-1.5 sm:gap-2.5 select-none shadow-xl backdrop-blur-2xl font-mono shrink-0 h-12 overflow-visible">
      {/* ── ZONE 1: PROJECT SWITCHER + STUDIO MENU ── */}
      <div className="relative flex items-center gap-1.5 shrink-0" ref={studioMenuRef}>
        <ToolbarProjectMenu
          activeView={activeView}
          onExportMarkdown={onExportMarkdown}
          onTogglePrintModal={onTogglePrintModal}
          onToggleCatalog={() => setModal?.('catalog', true)}
          onToggleGuide={onToggleGuide}
          onToggleSettings={onToggleSettings}
          onOpenCompiler={onToggleCompiler}
        />
        <button
          type="button"
          onClick={() => {
            AudioService.playTerminalBeep(1100, 0.02);
            setIsStudioMenuOpen((prev) => !prev);
          }}
          aria-haspopup="menu"
          aria-expanded={isStudioMenuOpen}
          aria-label="Studio Menu"
          title="Studio Tools, Layers, Exports & Settings"
          className={`relative px-2.5 py-1 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
            isStudioMenuOpen || mountedLayerCount > 0
              ? 'bg-cyan-950/70 hover:bg-cyan-900/80 border-cyan-500/50 text-cyan-200'
              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700/80 text-slate-200 hover:text-cyan-300'
          }`}
        >
          <Menu size={12} className="text-cyan-400 shrink-0" />
          <span className="hidden sm:inline uppercase tracking-wider">Studio</span>
          {mountedLayerCount > 0 && (
            <span className="px-1 py-0.2 rounded bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-[9px] font-bold">
              {mountedLayerCount}
            </span>
          )}
          {pendingCronicleCount > 0 && (
            <span
              className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0"
              aria-label="Pending Cronicle updates"
            />
          )}
          <ChevronDown
            size={11}
            className={`text-slate-400 transition-transform duration-150 ${isStudioMenuOpen ? 'rotate-180 text-cyan-300' : ''}`}
          />
        </button>

        {isStudioMenuOpen && (
          <div
            role="menu"
            aria-label="Studio Actions"
            className="absolute left-0 top-full mt-1.5 w-68 max-w-[calc(100vw-2rem)] max-h-[75vh] overflow-y-auto custom-scrollbar bg-[#0b101b]/98 backdrop-blur-2xl border border-cyan-500/40 rounded-2xl shadow-[0_18px_45px_rgba(0,0,0,0.95)] py-1.5 z-50 text-xs font-mono divide-y divide-slate-800/80"
          >
            {togglePerspectiveMode && (
              <div className="py-1">
                <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-cyan-400/80 tracking-wider">
                  Perspective Mode
                </div>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    AudioService.playTerminalBeep(perspectiveMode === 'architect' ? 1400 : 900, 0.03);
                    togglePerspectiveMode();
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-800/80 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="flex items-center gap-2 text-slate-200">
                    <span>{perspectiveMode === 'operator' ? '🎮' : '📐'}</span>
                    <span>Perspective Mode</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                      perspectiveMode === 'operator'
                        ? 'bg-amber-950/80 border-amber-400 text-amber-300'
                        : 'bg-indigo-950/80 border-indigo-400 text-indigo-300'
                    }`}
                  >
                    {perspectiveMode === 'operator' ? 'OPERATOR' : 'ARCHITECT'}
                  </span>
                </button>
              </div>
            )}

            <div className="py-1">
              <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-cyan-400/80 tracking-wider">
                Stage VTT &amp; Deployment
              </div>
              {onToggleCompiler && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    AudioService.playTerminalBeep(1100, 0.05);
                    setIsStudioMenuOpen(false);
                    onToggleCompiler(true);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 text-cyan-300 hover:text-white flex items-center gap-2 cursor-pointer"
                >
                  <Wrench size={12} className="text-cyan-400" />
                  <span>Stage Compiler</span>
                </button>
              )}
              {onSwitchView && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    AudioService.playTerminalBeep(1400, 0.05);
                    setIsStudioMenuOpen(false);
                    onSwitchView('stage', 'run');
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-purple-950/60 text-purple-300 hover:text-white flex items-center gap-2 cursor-pointer font-bold"
                >
                  <Sparkles size={12} className="text-purple-400" />
                  <span>The Stage VTT (In-Situ)</span>
                </button>
              )}
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  AudioService.playTerminalBeep(1400, 0.05);
                  setIsStudioMenuOpen(false);
                  const targetSc = activeNode?.id || universeState?.scenarios?.[0]?.id || '';
                  const targetMp = activeNode?.mapId || universeState?.maps?.[0]?.id || '';
                  window.open(`/stage?mapId=${encodeURIComponent(targetMp)}&scenarioId=${encodeURIComponent(targetSc)}`, '_blank');
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-cyan-300 flex items-center gap-2 cursor-pointer"
              >
                <ExternalLink size={12} className="text-cyan-400" />
                <span>Standalone VTT (New Tab)</span>
              </button>
            </div>

            {hasNarrativeItems && (
              <div className="py-1">
                <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-cyan-400/80 tracking-wider">
                  Narrative &amp; Studio
                </div>
                {setModal && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      setModal('layers', true);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-cyan-200 flex items-center justify-between gap-2 cursor-pointer"
                    title="Manage Up / Side / Down Narrative Layers & Parallel Realms"
                  >
                    <span className="flex items-center gap-2">
                      <Layers size={12} className="text-cyan-400" />
                      <span>Narrative Layers</span>
                    </span>
                    {mountedLayerCount > 0 && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                        {mountedLayerCount}
                      </span>
                    )}
                  </button>
                )}
                {onToggleCronicle && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      onToggleCronicle(true);
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-amber-950/50 flex items-center justify-between gap-2 cursor-pointer ${
                      isCronicleOpen ? 'text-amber-200 bg-amber-950/40' : 'text-slate-200 hover:text-amber-200'
                    }`}
                    title="Cronicle Living Memory, Architect Directives & Compiled Dossier"
                  >
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true">📜</span>
                      <span>Cronicle Living Memory</span>
                    </span>
                    {pendingCronicleCount > 0 && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    )}
                  </button>
                )}
                {onToggleArtistHub && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      onToggleArtistHub(true);
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-purple-950/50 flex items-center justify-between gap-2 cursor-pointer ${
                      isArtistHubOpen ? 'text-purple-200 bg-purple-950/40' : 'text-slate-200 hover:text-purple-200'
                    }`}
                    title="Artist Hub — HI-FI INK Modular Prompt Studio"
                  >
                    <span className="flex items-center gap-2">
                      <Palette size={12} className="text-purple-400" />
                      <span>Artist Hub</span>
                    </span>
                  </button>
                )}
              </div>
            )}

            {hasExportItems && (
              <div className="py-1">
                <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-cyan-400/80 tracking-wider">
                  Export &amp; Print
                </div>
                {activeNode && onExportMarkdown && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      onExportMarkdown();
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 flex items-center gap-2 cursor-pointer"
                    title="Export active node as Markdown (.md)"
                  >
                    <FileText size={12} className="text-slate-400" />
                    <span>Export Markdown (MD)</span>
                  </button>
                )}
                {activeNode && onExportPDF && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      onExportPDF();
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 flex items-center gap-2 cursor-pointer"
                    title="Export active node as PDF"
                  >
                    <FileText size={12} className="text-cyan-400" />
                    <span>Export PDF</span>
                  </button>
                )}
                {onTogglePrintModal && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      onTogglePrintModal(true);
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-cyan-950/50 flex items-center gap-2 cursor-pointer ${
                      isPrintModalOpen ? 'text-cyan-200 bg-cyan-950/40' : 'text-slate-200 hover:text-cyan-200'
                    }`}
                    title="Print & PDF Publishing Spread"
                  >
                    <Printer size={12} className="text-cyan-400" />
                    <span>Print &amp; PDF Spread</span>
                  </button>
                )}
              </div>
            )}

            {hasHelpItems && (
              <div className="py-1">
                <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-cyan-400/80 tracking-wider">
                  Workspace &amp; Help
                </div>
                {onToggleSettings && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      onToggleSettings(true);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-white flex items-center gap-2 cursor-pointer"
                    title="Open Studio Settings"
                  >
                    <Settings size={12} className="text-slate-400" />
                    <span>Studio Settings</span>
                  </button>
                )}
                {onToggleGuide && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsStudioMenuOpen(false);
                      onToggleGuide(true);
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-white flex items-center gap-2 cursor-pointer"
                    title="Open ADE Studio Guide"
                  >
                    <Compass size={12} className="text-cyan-400" />
                    <span>ADE Studio Guide</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── ZONE 2: INTERACTIVE BREADCRUMB & IN-BAR WEAVER MODE SWITCHER (Center) ── */}
      <div className="flex-1 flex items-center justify-start md:justify-center gap-2 min-w-0 px-0.5 sm:px-2">
        <ToolbarBreadcrumb
          activeView={activeView}
          scenarioWorkspaceTab={scenarioWorkspaceTab}
          stageWorkspaceTab={stageWorkspaceTab}
          activeElementType={activeElementType}
          activeNode={activeNode}
          activeElement={activeElement}
          storyTitle={storyTitle}
          scenarios={universeState?.scenarios}
          layerStack={layerStack}
          onOpenStory={openStory}
          onOpenLayersModal={() => setModal?.('layers', true)}
          onSwitchView={onSwitchView}
          onSelectScenarioWorkspaceTab={onSelectScenarioWorkspaceTab}
          onSelectScenario={onSelectScenario}
          isTreeExpanded={isTreeExpanded}
          onToggleTreeExpanded={() => setIsTreeExpanded(!isTreeExpanded)}
        />
        {activeView === 'scenarios' && onSelectScenarioWorkspaceTab && (
          <div
            role="tablist"
            aria-label="Weaver Mode Switcher"
            className="hidden lg:flex items-center gap-0.5 bg-slate-900/95 border border-slate-800 rounded-xl p-0.5 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={normalizedWeaverTab === 'write'}
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                onSelectScenarioWorkspaceTab('write');
              }}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors ${
                normalizedWeaverTab === 'write'
                  ? 'bg-cyan-950/90 text-cyan-200 border border-cyan-500/50'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <PenTool size={10} />
              <span>Write</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={normalizedWeaverTab === 'brainstorm'}
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                onSelectScenarioWorkspaceTab('brainstorm');
              }}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors ${
                normalizedWeaverTab === 'brainstorm'
                  ? 'bg-amber-950/90 text-amber-200 border border-amber-500/50'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Lightbulb size={10} />
              <span>Brainstorm</span>
            </button>
            {onSwitchView && (
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1120, 0.02);
                  onSwitchView('graph');
                }}
                className="px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors text-emerald-300/90 hover:text-emerald-200 hover:bg-emerald-950/50 border border-transparent"
                title="Open Full-Viewport Graph Studio"
              >
                <Network size={10} />
                <span>Graph</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── ZONE 3: QUICK ACTIONS & COCKPIT DOCK CONTROLS (Right) ── */}
      <ToolbarQuickActions
        activeView={activeView}
        scenarioWorkspaceTab={scenarioWorkspaceTab}
        moduleHealth={moduleHealth}
        onToggleCompiler={onToggleCompiler}
        isCompilerOpen={isCompilerOpen}
        studioMode={studioMode}
        setStudioMode={setStudioMode}
        perspectiveMode={perspectiveMode}
        togglePerspectiveMode={togglePerspectiveMode}
        isSplitView={isSplitView}
        setIsSplitView={setIsSplitView}
        viewportSplit={viewportSplit}
        setViewportSplit={setViewportSplit}
        isRightDockOpen={isRightDockOpen}
        onToggleRightDock={onToggleRightDock}
        activeCockpitDeck={activeCockpitDeck}
        onSelectCockpitDeck={onSelectCockpitDeck}
        isDirty={isDirty}
        cloudSyncStatus={cloudSyncStatus}
      />
    </header>
  );
}
