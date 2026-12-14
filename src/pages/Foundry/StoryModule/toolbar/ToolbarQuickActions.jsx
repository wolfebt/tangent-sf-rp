import React, { useState, useEffect, useRef } from 'react';
import {
  Sliders,
  PanelRightClose,
  PanelRight,
  Sparkles,
  Columns,
  Search,
  MoreHorizontal
} from 'lucide-react';
import { AudioService } from '../../../../services/audioService';
import { useAdeStore } from '../../store/adeStore';

export default function ToolbarQuickActions({
  activeView,
  scenarioWorkspaceTab = 'write',
  studioMode,
  setStudioMode,
  perspectiveMode,
  togglePerspectiveMode,
  isSplitView,
  setIsSplitView,
  viewportSplit,
  setViewportSplit,
  isRightDockOpen,
  onToggleRightDock,
  activeCockpitDeck,
  onSelectCockpitDeck,
  isDirty = false,
  cloudSyncStatus = 'offline'
}) {
  const isInteractivePlay =
    activeView === 'dynamicStory' ||
    (activeView === 'scenarios' && (scenarioWorkspaceTab === 'play' || scenarioWorkspaceTab === 'interactive'));
  const showStudioModeToggle = activeView === 'scenarios' || activeView === 'stage';
  const showPerspectiveToggle =
    activeView === 'scenarios' || activeView === 'stage' || activeView === 'dynamicStory';
  const hasModeToggles = showStudioModeToggle || showPerspectiveToggle;

  const isFloatingAimeOpen = useAdeStore((s) => Boolean(s.modals?.floatingAime));
  const [isMobileOverflowOpen, setIsMobileOverflowOpen] = useState(false);
  const mobileOverflowRef = useRef(null);

  useEffect(() => {
    if (!isMobileOverflowOpen) return undefined;
    const handleOutside = (e) => {
      if (mobileOverflowRef.current && !mobileOverflowRef.current.contains(e.target)) {
        setIsMobileOverflowOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside, true);
    return () => window.removeEventListener('pointerdown', handleOutside, true);
  }, [isMobileOverflowOpen]);

  const handleToggleStudioMode = () => {
    const nextMode = studioMode === 'live_session' ? 'development' : 'live_session';
    AudioService.playTerminalBeep(nextMode === 'live_session' ? 1400 : 1000, 0.04);
    if (setStudioMode) setStudioMode(nextMode);
  };

  return (
    <div className="flex items-center gap-1.5 shrink-0 font-mono">
      {/* Global Command Palette Search Trigger */}
      <button
        type="button"
        onClick={() => {
          AudioService.playTerminalBeep(1200, 0.02);
          useAdeStore.getState().setModal('commandPalette', true);
        }}
        className="px-2 py-1 rounded-xl text-[11px] font-bold bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-cyan-300 flex items-center gap-1.5 cursor-pointer"
        title="Open Command Palette (Ctrl+K / Cmd+K)"
      >
        <Search size={11} />
        <span className="hidden xl:inline">Search</span>
        <kbd className="text-[9px] px-1 rounded bg-slate-950 border border-slate-800 text-slate-400">⌘K</kbd>
      </button>

      {/* Cloud Sync / Pending Changes Badge */}
      <span
        className={`hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[9.5px] font-bold border ${
          cloudSyncStatus === 'conflict' || cloudSyncStatus === 'error'
            ? 'bg-rose-950/70 border-rose-500/50 text-rose-200'
            : cloudSyncStatus === 'syncing'
            ? 'bg-cyan-950/70 border-cyan-500/50 text-cyan-200'
            : isDirty
            ? 'bg-amber-950/70 border-amber-500/50 text-amber-200'
            : cloudSyncStatus === 'synced'
            ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
            : 'bg-slate-900 border-slate-700 text-slate-400'
        }`}
        title={isDirty ? 'Pending unsaved local revisions' : `Cloud Sync Status: ${cloudSyncStatus}`}
      >
        {cloudSyncStatus === 'conflict'
          ? 'SYNC CONFLICT'
          : cloudSyncStatus === 'syncing'
          ? 'SYNCING...'
          : isDirty
          ? 'PENDING SAVE'
          : cloudSyncStatus === 'synced'
          ? 'SYNCED'
          : 'LOCAL'}
      </span>

      {/* Split Stage Toggle & Ratio Selector (When in Scenarios view, outside Interactive Play) */}
      {activeView === 'scenarios' && !isInteractivePlay && setIsSplitView && (
        <div className="hidden md:flex items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-xl p-0.5">
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1200, 0.03);
              setIsSplitView(!isSplitView);
            }}
            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase flex items-center gap-1 cursor-pointer transition-colors ${
              isSplitView
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Dual-Pane Split: Side-by-Side Story Weaver + Tactical Stage"
          >
            <Columns size={11} />
            <span className="hidden lg:inline">Split</span>
          </button>
          {isSplitView && setViewportSplit && (
            <div className="flex items-center gap-0.5 px-1 text-[9px] font-bold">
              <button
                type="button"
                onClick={() => setViewportSplit('story_full')}
                className={`px-1 py-0.5 rounded cursor-pointer ${viewportSplit === 'story_full' ? 'bg-emerald-500/30 text-emerald-300' : 'text-slate-400 hover:text-white'}`}
                title="100% Story / 0% Stage"
              >
                100/0
              </button>
              <button
                type="button"
                onClick={() => setViewportSplit('story_only')}
                className={`px-1 py-0.5 rounded cursor-pointer ${viewportSplit === 'story_only' ? 'bg-emerald-500/30 text-emerald-300' : 'text-slate-400 hover:text-white'}`}
                title="75% Story / 25% Stage"
              >
                75/25
              </button>
              <button
                type="button"
                onClick={() => setViewportSplit('side_by_side')}
                className={`px-1 py-0.5 rounded cursor-pointer ${viewportSplit === 'side_by_side' ? 'bg-emerald-500/30 text-emerald-300' : 'text-slate-400 hover:text-white'}`}
                title="50% Story / 50% Stage"
              >
                50/50
              </button>
              <button
                type="button"
                onClick={() => setViewportSplit('canvas_only')}
                className={`px-1 py-0.5 rounded cursor-pointer ${viewportSplit === 'canvas_only' ? 'bg-emerald-500/30 text-emerald-300' : 'text-slate-400 hover:text-white'}`}
                title="25% Story / 75% Stage"
              >
                25/75
              </button>
              <button
                type="button"
                onClick={() => setViewportSplit('canvas_full')}
                className={`px-1 py-0.5 rounded cursor-pointer ${viewportSplit === 'canvas_full' ? 'bg-emerald-500/30 text-emerald-300' : 'text-slate-400 hover:text-white'}`}
                title="0% Story / 100% Stage"
              >
                0/100
              </button>
            </div>
          )}
        </div>
      )}

      {/* Studio Mode Toggle (Development vs Live Session — Scenarios & Stage only) */}
      {showStudioModeToggle && (
        <button
          type="button"
          onClick={handleToggleStudioMode}
          className={`hidden md:flex px-2.5 py-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all items-center gap-1.5 cursor-pointer border ${
            studioMode === 'live_session'
              ? 'bg-rose-950/90 border-rose-400 text-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.4)] animate-pulse'
              : 'bg-slate-900 border-slate-700/80 text-slate-300 hover:text-white hover:border-slate-500'
          }`}
          title={studioMode === 'live_session' ? 'Live Session Mode Active: Area maximized, stage active. Click to return to Development Mode.' : 'Development Mode: Creative authoring. Click to switch to Live Session.'}
        >
          <span>{studioMode === 'live_session' ? '🔴' : '🛠️'}</span>
          <span className="hidden lg:inline">{studioMode === 'live_session' ? 'LIVE SESSION' : 'DEV MODE'}</span>
        </button>
      )}

      {/* Dual Perspective Mode Toggle: ARCHITECT vs OPERATOR (Scenarios, Stage & Dynamic Story) */}
      {showPerspectiveToggle && (
        <button
          type="button"
          onClick={() => {
            AudioService.playTerminalBeep(perspectiveMode === 'architect' ? 1400 : 900, 0.03);
            togglePerspectiveMode?.();
          }}
          className={`hidden lg:flex px-2.5 py-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all items-center gap-1.5 cursor-pointer border ${
            perspectiveMode === 'operator'
              ? 'bg-amber-950/80 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
              : 'bg-indigo-950/80 border-indigo-400 text-indigo-300 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
          }`}
          title={perspectiveMode === 'operator' ? 'Operator Perspective: Focused on live session execution & OSR running. Click to switch to Architect.' : 'Architect Perspective: Deep authoring, scenario structuring & world-building. Click to switch to Operator.'}
        >
          <span>{perspectiveMode === 'operator' ? '🎮' : '📐'}</span>
          <span className="hidden lg:inline">{perspectiveMode === 'operator' ? 'OPERATOR' : 'ARCHITECT'}</span>
        </button>
      )}

      {/* AIME Co-Pilot Access Button */}
      <button
        type="button"
        onClick={() => {
          AudioService.playTerminalBeep(1400, 0.03);
          if (activeView === 'scenarios' && !isInteractivePlay) {
            if (onSelectCockpitDeck) onSelectCockpitDeck('aime');
            if (onToggleRightDock) onToggleRightDock(true);
          } else {
            const nextOpen = !isFloatingAimeOpen;
            useAdeStore.getState().setModal('floatingAime', nextOpen);
            if (nextOpen && typeof window !== 'undefined') {
              window.dispatchEvent(new CustomEvent('close-bastion-drawer'));
            }
          }
        }}
        className={`px-2.5 sm:px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 sm:gap-1.5 cursor-pointer border ${
          (activeView === 'scenarios' && !isInteractivePlay ? isRightDockOpen && activeCockpitDeck === 'aime' : isFloatingAimeOpen)
            ? 'bg-amber-950 text-amber-200 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.5)]'
            : 'bg-slate-900/90 text-amber-400 hover:text-amber-200 border-amber-500/50 hover:border-amber-400'
        }`}
        title="Launch AIME Narrative Co-Pilot"
      >
        <Sparkles size={13} className="text-amber-400 animate-pulse shrink-0" />
        <span className="hidden sm:inline">AIME</span>
      </button>

      {/* Mobile Overflow Menu for Hidden Mode Toggles */}
      {hasModeToggles && (
        <div className="relative md:hidden" ref={mobileOverflowRef}>
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1100, 0.02);
              setIsMobileOverflowOpen((prev) => !prev);
            }}
            className="px-2 py-1 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
            title="More Mode Actions"
            aria-label="More Mode Actions"
            aria-expanded={isMobileOverflowOpen}
          >
            <MoreHorizontal size={14} />
          </button>

          {isMobileOverflowOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-52 bg-[#0b101b] border border-cyan-500/40 rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.95)] py-1 z-50 text-xs font-mono">
              {showStudioModeToggle && (
                <button
                  type="button"
                  onClick={() => {
                    handleToggleStudioMode();
                    setIsMobileOverflowOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-200 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>{studioMode === 'live_session' ? '🔴 LIVE SESSION' : '🛠️ DEV MODE'}</span>
                </button>
              )}
              {showPerspectiveToggle && (
                <button
                  type="button"
                  onClick={() => {
                    AudioService.playTerminalBeep(perspectiveMode === 'architect' ? 1400 : 900, 0.03);
                    togglePerspectiveMode?.();
                    setIsMobileOverflowOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-slate-800 text-slate-200 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span>{perspectiveMode === 'operator' ? '🎮 OPERATOR' : '📐 ARCHITECT'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Master Right Cockpit Dock Toggle (Scenario views outside Interactive Play) */}
      {activeView === 'scenarios' && !isInteractivePlay && onToggleRightDock && (
        <button
          type="button"
          onClick={onToggleRightDock}
          className={`px-2.5 py-1 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border ${
            isRightDockOpen
              ? 'bg-cyan-950/80 border-cyan-400/80 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
              : 'bg-slate-900 border-slate-700/80 text-slate-400 hover:text-slate-200 hover:border-slate-500'
          }`}
          title={isRightDockOpen ? 'Collapse Right Cockpit Dock (])' : 'Expand Right Cockpit Dock (])'}
        >
          <Sliders size={12} className={isRightDockOpen ? 'text-cyan-400' : 'text-slate-400'} />
          <span className="hidden md:inline">COCKPIT</span>
          {isRightDockOpen ? <PanelRightClose size={13} /> : <PanelRight size={13} />}
        </button>
      )}
    </div>
  );
}
