import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useCampaignMaps, useStoryActions } from '../../../../context/CampaignContext';
import { useAuth } from '../../../../context/AuthContext';
import { extractCreatorInfo } from '../../../../utils/creatorUtils';
import { ArtistHubModal } from '../../../../components/StoryFoundry/ArtistHubModal';
import { showToast } from '../../../../context/ToastContext';
import { 
  Tv, Palette, Copy, Check, ExternalLink, X, Compass, Shield,
  Globe, FolderOpen, Save, Download, Camera, Sparkles, Upload,
  Layers, ChevronDown, FilePlus, Trash2, Grid, Sun, Radio, Play, Box
} from 'lucide-react';
import { AudioService } from '../../../../services/audioService';

const MapToolbar = ({
  setIsModalOpen,
  undoStack = [],
  redoStack = [],
  handleUndo,
  handleRedo,
  gridMode,
  setGridMode,
  terrainRenderMode = 'organic',
  setTerrainRenderMode,
  showOmnicortexDrawer,
  setShowOmnicortexDrawer,
  showStoryDrawer,
  setShowStoryDrawer,
  onOpenInStage,
  showMetadataPanel,
  setShowMetadataPanel,
  showKeyPanel,
  setShowKeyPanel,
  selectedId,
  eraseElement,
  onClearMap,
  onResetView,
  onExportPNG,
  onOpenLandmassGenerator,
  onOpenAssetManager,
  onOpenUvttImport,
  onSaveMapToFile,
  onLoadMapFromFile,
  onDeleteActiveMap,
  onOpenGuide,
  onOpenShortcuts,
  onAddNewMapTab,
  onDeleteMapTab,
  isVttDrawerOpen,
  onToggleVttDrawer,
  onOpenHazmatModal,
  onOpenUnderlayModal,
  is3DPreviewOpen,
  onToggle3DPreview
}) => {
  const { maps: projectMaps = [], activeMapId } = useCampaignMaps();
  const { setActiveMapId, updateMap, publishSpectatorMap, addCustomObject } = useStoryActions();

  // Dropdown states & refs
  const [isFileMenuOpen, setIsFileMenuOpen] = useState(false);
  const [isGridMenuOpen, setIsGridMenuOpen] = useState(false);
  const [isViewMenuOpen, setIsViewMenuOpen] = useState(false);
  const [isCastModalOpen, setIsCastModalOpen] = useState(false);
  const [isArtistHubOpen, setIsArtistHubOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const fileMenuRef = useRef(null);
  const gridMenuRef = useRef(null);
  const viewMenuRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (fileMenuRef.current && !fileMenuRef.current.contains(e.target)) {
        setIsFileMenuOpen(false);
      }
      if (gridMenuRef.current && !gridMenuRef.current.contains(e.target)) {
        setIsGridMenuOpen(false);
      }
      if (viewMenuRef.current && !viewMenuRef.current.contains(e.target)) {
        setIsViewMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleClickOutside, true);
    return () => window.removeEventListener('pointerdown', handleClickOutside, true);
  }, []);

  useEffect(() => {
    if (!isCastModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsCastModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCastModalOpen]);

  const currentMap = projectMaps.find(m => m.id === activeMapId);

  return (
    <div className="relative z-[100] bg-slate-950/95 border-b border-cyan-500/30 px-3 py-1.5 flex items-center justify-start gap-2 select-none shadow-xl backdrop-blur-xl flex-nowrap overflow-x-auto no-scrollbar font-mono">
      
      {/* ── ZONE A: MAP, TACTICAL HUB & UTILITIES ── */}
      <div className="flex items-center gap-2 flex-nowrap shrink-0">
        {/* Brand Indicator */}
        <div className="flex items-center gap-1.5 mr-1 font-mono shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
          <span className="text-cyan-400 font-bold text-xs tracking-widest uppercase hidden lg:inline">
            MAP MAKER
          </span>
        </div>

        {/* Consolidated Sector Map & Project Pulldown */}
        <div className="relative" ref={fileMenuRef}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              AudioService.playTerminalBeep(1000, 0.02);
              setIsFileMenuOpen(prev => !prev);
              setIsGridMenuOpen(false);
              setIsViewMenuOpen(false);
            }}
            className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-cyan-500/50 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            title="Map Selector, File I/O, and Project Settings"
          >
            <Globe size={13} className="text-cyan-400 shrink-0" />
            <span className="max-w-[130px] md:max-w-[190px] truncate text-cyan-300 font-bold">
              {currentMap?.title || 'Untitled Map'}
            </span>
            {currentMap?.type && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 uppercase tracking-wider hidden sm:inline">
                [{currentMap.type}]
              </span>
            )}
            <ChevronDown size={11} className={`text-slate-400 transition-transform duration-200 ${isFileMenuOpen ? 'rotate-180 text-cyan-400' : ''}`} />
          </button>

          {isFileMenuOpen && (
            <div className="absolute left-0 mt-1.5 w-72 bg-slate-900/98 border border-cyan-500/40 rounded-2xl shadow-2xl py-2 z-[120] backdrop-blur-2xl text-xs font-mono divide-y divide-slate-800 animate-in fade-in slide-in-from-top-2 duration-150">
              {/* Group 1: Map Selector & Switcher */}
              <div className="py-1">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-cyan-400/80 tracking-wider flex items-center justify-between">
                  <span>Sector / Map Selector</span>
                  <span className="text-slate-500">{projectMaps.length} maps</span>
                </div>

                <div className="max-h-40 overflow-y-auto custom-scrollbar my-1">
                  {projectMaps.map(m => {
                    const isActive = m.id === activeMapId;
                    return (
                      <button
                        key={m.id}
                        onClick={() => {
                          AudioService.playTerminalBeep(1100, 0.02);
                          setActiveMapId(m.id);
                          setIsFileMenuOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-1.5 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                          isActive 
                            ? 'bg-cyan-950/80 text-cyan-300 font-bold border-l-2 border-cyan-400' 
                            : 'hover:bg-slate-800/70 text-slate-300 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Globe size={12} className={isActive ? 'text-cyan-400' : 'text-slate-500'} />
                          <span className="truncate">{m.title || 'Untitled Map'}</span>
                          {m.type && (
                            <span className="text-[9px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 uppercase tracking-wider shrink-0">
                              {m.type}
                            </span>
                          )}
                        </div>
                        {isActive && <Check size={12} className="text-cyan-400 shrink-0 ml-1.5" />}
                      </button>
                    );
                  })}
                </div>

                {/* Quick Map Actions: New Map & Delete */}
                <div className="px-2 pt-1 flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      AudioService.playTerminalBeep(1200, 0.03);
                      setIsFileMenuOpen(false);
                      setIsModalOpen(true);
                    }}
                    className="flex-1 px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    title="Create New Tactical Map"
                  >
                    <FilePlus size={12} />
                    <span>New Map</span>
                  </button>

                  {onDeleteActiveMap && projectMaps.length > 1 && (
                    <button
                      onClick={() => {
                        AudioService.playTerminalBeep(800, 0.03);
                        setIsFileMenuOpen(false);
                        onDeleteActiveMap();
                      }}
                      className="px-2 py-1 rounded-lg bg-red-950/40 hover:bg-red-950/80 text-red-400 border border-red-500/30 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      title="Delete Active Map"
                    >
                      <Trash2 size={12} />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Group 2: Deploy to The Stage (VTT) */}
              <div className="py-1">
                <a
                  href={`/foundry/story?view=stage&tab=setup&mapId=${activeMapId || currentMap?.id || ''}`}
                  onClick={(e) => {
                    AudioService.playTerminalBeep(1400, 0.05);
                    setIsFileMenuOpen(false);
                    if (onOpenInStage) {
                      e.preventDefault();
                      onOpenInStage();
                    }
                  }}
                  className="w-full text-left px-3.5 py-1.5 bg-gradient-to-r from-purple-950/60 via-cyan-950/60 to-slate-900 hover:from-purple-900/80 hover:to-cyan-900/80 text-cyan-200 hover:text-white flex items-center justify-between transition-colors cursor-pointer border-y border-cyan-500/30"
                  title="Launch this Map into The Stage (Next-Gen WebGPU VTT Simulation Engine)"
                >
                  <div className="flex items-center gap-2">
                    <Play size={12} fill="currentColor" className="text-amber-400" />
                    <span className="font-bold">Deploy to The Stage</span>
                  </div>
                  <ExternalLink size={11} className="text-cyan-300 shrink-0" />
                </a>
              </div>

              {/* Group 3: File Storage & Export */}
              <div className="py-1">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-cyan-400/70 tracking-wider">
                  File I/O & Export
                </div>
                {onSaveMapToFile && (
                  <button
                    onClick={() => {
                      AudioService.playTerminalBeep(1200, 0.03);
                      setIsFileMenuOpen(false);
                      onSaveMapToFile();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Save size={13} className="text-cyan-400" />
                    <span>Save Map File (.json)</span>
                  </button>
                )}
                {onLoadMapFromFile && (
                  <button
                    onClick={() => {
                      AudioService.playTerminalBeep(1200, 0.03);
                      setIsFileMenuOpen(false);
                      onLoadMapFromFile();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download size={13} className="text-cyan-400" />
                    <span>Load Map File (.json)</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    AudioService.playTerminalBeep(1200, 0.03);
                    setIsFileMenuOpen(false);
                    onExportPNG();
                  }}
                  className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Camera size={13} className="text-amber-400" />
                  <span>Export Image (PNG)</span>
                </button>
              </div>

              {/* Group 2: Generators & Importers */}
              <div className="py-1">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-emerald-400/70 tracking-wider">
                  Generators & Importers
                </div>
                {onOpenLandmassGenerator && (
                  <button
                    onClick={() => {
                      AudioService.playTerminalBeep(1200, 0.03);
                      setIsFileMenuOpen(false);
                      onOpenLandmassGenerator();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-emerald-950/60 text-emerald-300 hover:text-emerald-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Sparkles size={13} className="text-emerald-400" />
                    <span>Procedural Landmass Gen</span>
                  </button>
                )}
                {onOpenUvttImport && (
                  <button
                    onClick={() => {
                      AudioService.playTerminalBeep(1200, 0.03);
                      setIsFileMenuOpen(false);
                      onOpenUvttImport();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-cyan-300 hover:text-cyan-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Upload size={13} className="text-cyan-400" />
                    <span>Import Universal VTT (.uvtt)</span>
                  </button>
                )}
              </div>

              {/* Group 3: Catalogs & Reset */}
              <div className="py-1">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-amber-400/70 tracking-wider">
                  Catalogs & Manual
                </div>
                {onOpenAssetManager && (
                  <button
                    onClick={() => {
                      AudioService.playTerminalBeep(1200, 0.03);
                      setIsFileMenuOpen(false);
                      onOpenAssetManager();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-amber-950/60 text-amber-300 hover:text-amber-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FolderOpen size={13} className="text-amber-400" />
                    <span>Asset & Texture Catalog</span>
                  </button>
                )}
                {onOpenGuide && (
                  <button
                    onClick={() => {
                      AudioService.playTerminalBeep(1200, 0.03);
                      setIsFileMenuOpen(false);
                      onOpenGuide();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Compass size={13} className="text-cyan-400" />
                    <span>Map Maker User Guide</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    AudioService.playTerminalBeep(800, 0.04);
                    setIsFileMenuOpen(false);
                    onClearMap();
                  }}
                  className="w-full text-left px-3.5 py-1.5 hover:bg-red-950/60 text-red-400 hover:text-red-200 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Trash2 size={13} />
                  <span>Clear Map Canvas</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Grid Geometry Dropdown (Beside Map / Project Button) */}
        <div className="relative" ref={gridMenuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsGridMenuOpen(prev => !prev);
              setIsFileMenuOpen(false);
              setIsViewMenuOpen(false);
            }}
            className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 rounded-xl text-xs font-mono font-bold tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Grid size={13} className="text-cyan-400" />
            <span className="hidden sm:inline">GRID</span>
            <span className="text-[10px] text-cyan-400/80 uppercase">({gridMode})</span>
            <ChevronDown size={11} className={`text-slate-400 transition-transform ${isGridMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          {isGridMenuOpen && (
            <div className="absolute left-0 mt-1.5 w-48 bg-slate-900/98 border border-cyan-500/40 rounded-xl shadow-2xl py-1 z-[120] backdrop-blur-xl text-xs">
              {[
                { id: 'hex', label: 'Hexagonal' },
                { id: 'square', label: 'Square Grid' },
                { id: 'none', label: 'No Grid (Free)' }
              ].map((mode) => (
                <button
                  key={mode.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setGridMode(mode.id);
                    if (activeMapId) updateMap?.(activeMapId, { gridMode: mode.id });
                    setIsGridMenuOpen(false);
                  }}
                  className={`w-full px-3 py-1.5 text-xs text-left font-bold flex items-center justify-between transition-colors uppercase tracking-wider ${
                    gridMode === mode.id
                      ? 'bg-cyan-950 text-[#22d3ee]'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{mode.label}</span>
                  {gridMode === mode.id && <span className="text-cyan-400 font-bold">✓</span>}
                </button>
              ))}
              {setTerrainRenderMode && (
                <div className="mt-1 pt-1 border-t border-slate-800 px-2 pb-1">
                  <div className="px-1 py-1 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Terrain Paint Mode
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {[
                      { id: 'organic', label: 'Organic' },
                      { id: 'hex', label: 'Hex Tile' }
                    ].map((tMode) => (
                      <button
                        key={tMode.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setTerrainRenderMode(tMode.id);
                        }}
                        className={`px-2 py-1 rounded text-[10px] font-bold uppercase transition-colors ${
                          terrainRenderMode === tMode.id
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60'
                            : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                        }`}
                      >
                        {tMode.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* View / Panels Dropdown */}
        <div className="relative" ref={viewMenuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsViewMenuOpen(prev => !prev);
              setIsFileMenuOpen(false);
              setIsGridMenuOpen(false);
            }}
            className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 rounded-xl text-xs font-mono font-bold tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Layers size={13} className="text-cyan-400" />
            <span className="hidden sm:inline">PANELS</span>
            <ChevronDown size={11} className={`text-slate-400 transition-transform ${isViewMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          {isViewMenuOpen && (
            <div className="absolute left-0 mt-1.5 w-56 bg-slate-900/98 border border-cyan-500/40 rounded-xl shadow-2xl py-1 z-[120] backdrop-blur-xl text-xs">
              <div className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800 tracking-wider">
                Toggle Workspace Overlays
              </div>
              {[
                { id: 'key', label: 'Map Key & Index', active: showKeyPanel, toggle: () => setShowKeyPanel?.(prev => !prev), icon: '🗺️' },
                { id: 'metadata', label: 'Scale Properties', active: showMetadataPanel, toggle: () => setShowMetadataPanel?.(prev => !prev), icon: '🌐' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    item.toggle();
                  }}
                  className={`w-full px-3 py-1.5 text-xs text-left font-bold flex items-center justify-between transition-colors uppercase tracking-wider ${
                    item.active
                      ? 'bg-cyan-950/80 text-[#22d3ee]'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2 pointer-events-none">
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  <span className={`text-xs pointer-events-none ${item.active ? 'text-cyan-400 font-bold' : 'text-slate-600'}`}>
                    {item.active ? '✓' : '✗'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3D Holographic Live Preview Toggle */}
        {onToggle3DPreview && (
          <button
            type="button"
            onClick={onToggle3DPreview}
            className={`px-2.5 py-1 rounded-xl text-xs font-mono uppercase font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shrink-0 shadow-sm border ${
              is3DPreviewOpen
                ? 'bg-cyan-950 text-cyan-200 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.4)]'
                : 'bg-slate-900 hover:bg-slate-800 text-cyan-400 hover:text-cyan-200 border-slate-700/80'
            }`}
            title="Toggle Live 3D Holographic Architect Preview"
          >
            <Box size={14} className={is3DPreviewOpen ? 'text-cyan-300 animate-pulse' : 'text-cyan-400'} />
            <span className="hidden sm:inline">3D Holo</span>
          </button>
        )}

        {/* Tactical Actions, Spectator, Shortcuts & Undo / Redo (Directly after 3D Holo) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Live Spectator / Cast Button */}
          <button
            type="button"
            onClick={() => setIsCastModalOpen(true)}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-emerald-400 rounded-xl transition-all cursor-pointer shrink-0"
            title="Live Operator Spectator Screen (TV / Dual Monitor Casting)"
          >
            <Tv size={14} />
          </button>

          {/* Artist Hub Button */}
          <button
            type="button"
            onClick={() => setIsArtistHubOpen(true)}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-purple-400 rounded-xl transition-all cursor-pointer shrink-0"
            title="Artist Hub Visual Prompt Synthesis"
          >
            <Palette size={14} />
          </button>

          {/* Reset Camera */}
          <button
            type="button"
            onClick={onResetView}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-cyan-300 rounded-xl text-xs transition-colors cursor-pointer shrink-0"
            title="Reset Camera View to Origin"
          >
            <Compass size={14} />
          </button>

          {/* Shortcuts / Hotkeys */}
          {onOpenShortcuts && (
            <button
              type="button"
              onClick={onOpenShortcuts}
              className="px-2 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-400 hover:text-cyan-300 rounded-xl text-xs transition-colors cursor-pointer shrink-0"
              title="Keyboard Shortcuts Legend"
            >
              ⌨️
            </button>
          )}

          {/* Undo / Redo (Relocated beside Keyboard Shortcuts) */}
          <div className="flex items-center gap-1 border-l border-slate-800 pl-1.5 shrink-0">
            <button
              onClick={handleUndo}
              disabled={!undoStack || undoStack.length === 0}
              className={`px-2 py-1 rounded-lg border text-xs transition-colors cursor-pointer ${
                undoStack && undoStack.length > 0
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 hover:text-cyan-300 shadow-sm'
                  : 'bg-slate-950 border-slate-900 text-slate-600 cursor-not-allowed'
              }`}
              title="Undo (Ctrl+Z)"
            >
              ↩ Undo
            </button>
            <button
              onClick={handleRedo}
              disabled={!redoStack || redoStack.length === 0}
              className={`px-2 py-1 rounded-lg border text-xs transition-colors cursor-pointer ${
                redoStack && redoStack.length > 0
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800 hover:text-cyan-300 shadow-sm'
                  : 'bg-slate-950 border-slate-900 text-slate-600 cursor-not-allowed'
              }`}
              title="Redo (Ctrl+Y)"
            >
              ↪ Redo
            </button>
          </div>

          {selectedId && (
            <button 
              className="px-2.5 py-1 bg-red-900 hover:bg-red-800 border border-red-600 text-white text-xs font-bold uppercase rounded-xl tracking-wider transition-colors cursor-pointer ml-1 shrink-0" 
              onClick={() => eraseElement(selectedId)}
              title="Delete Selected Asset"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Cast / Spectator Modal */}
      {isCastModalOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCastModalOpen(false);
          }}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 pt-10 sm:pt-14 pb-12 overflow-y-auto select-none font-sans"
        >
          <div className="w-full max-w-lg bg-[#0d1117] border border-emerald-500/50 rounded-2xl p-6 shadow-[0_0_35px_rgba(16,185,129,0.25)] flex flex-col gap-4 max-h-[85vh] sm:max-h-[88vh] overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-500/50 flex items-center justify-center text-emerald-300">
                  <Tv size={18} />
                </div>
                <div>
                  <h2 className="font-bold text-sm font-mono uppercase tracking-wider text-emerald-300">
                    Live Operator Spectator Stream
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Dual-screen tabletop view for TV screens, projectors, and remote players.
                  </p>
                </div>
              </div>
              <button onClick={() => setIsCastModalOpen(false)} className="text-slate-400 hover:text-white" aria-label="Close Spectator Modal">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
                <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                  Operator View URL:
                </span>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-700 rounded-lg p-2 font-mono text-xs text-emerald-300">
                  <span className="truncate flex-1">
                    {window.location.origin}/spectator/{activeMapId}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (publishSpectatorMap && activeMapId) { publishSpectatorMap(activeMapId); }
                      navigator.clipboard?.writeText?.(`${window.location.origin}/spectator/${activeMapId}`);
                      setCopiedLink(true);
                      setTimeout(() => setCopiedLink(false), 2500);
                    }}
                    className="px-2.5 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-200 text-xs font-bold rounded flex items-center gap-1 transition-all"
                  >
                    {copiedLink ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{copiedLink ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="text-xs text-slate-300 space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <div className="font-bold text-slate-200 flex items-center gap-1.5 text-emerald-400 mb-1">
                  <Shield size={14} /> Built-in Architect Confidentiality:
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  • Hidden ambush tokens and Architect notes are stripped from this screen.<br/>
                  • Unrevealed fog of war remains pitch black for players.<br/>
                  • Moves made in Architect mode sync to this display in real time.
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCastModalOpen(false)}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold uppercase rounded-xl transition-all"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  if (publishSpectatorMap && activeMapId) { publishSpectatorMap(activeMapId); }
                  window.open(`/spectator/${activeMapId}`, '_blank', 'width=1280,height=800');
                  setIsCastModalOpen(false);
                }}
                className="flex-2 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
              >
                <ExternalLink size={15} />
                <span>Open Operator Screen in New Window</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Artist Hub Modal */}
      {isArtistHubOpen && (
        <ArtistHubModal
          isOpen={isArtistHubOpen}
          onClose={() => setIsArtistHubOpen(false)}
          onApplyAsset={(asset) => {
            const img = asset?.url || asset?.imageUrl || '';
            const promptText = String(asset?.prompt || '').trim();
            if (img) {
              const conceptTitle = currentMap?.title
                ? `${currentMap.title} Concept`
                : 'Artist Hub Concept';
              addCustomObject?.({
                id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                label: conceptTitle,
                name: conceptTitle,
                scale: currentMap?.scale || currentMap?.type || 'Encounter',
                category: 'Concept Art',
                imageUrl: img,
                width: (currentMap?.gridSize || 50) * 2,
                height: (currentMap?.gridSize || 50) * 2
              });
            }
            if (currentMap?.id) {
              updateMap?.(currentMap.id, {
                ...(img ? { conceptArtUrl: img } : {}),
                artistConcept: {
                  prompt: promptText,
                  style: asset?.style || asset?.styleId || '',
                  template: asset?.template || asset?.templateId || '',
                  updatedAt: new Date().toISOString()
                }
              });
            }
            if (promptText) {
              navigator?.clipboard?.writeText?.(promptText)?.catch?.(() => {});
            }
            showToast({
              type: 'success',
              text: img
                ? (currentMap ? `Applied concept art to "${currentMap.title}" & Custom Objects.` : 'Added concept art to Custom Objects.')
                : (currentMap ? `Saved visual brief to "${currentMap.title}" & copied prompt.` : 'Artist Hub concept prompt copied to clipboard.')
            });
          }}
          initialPrompt={currentMap?.title ? `Tactical sector concept for ${currentMap.title}` : ''}
          initialTemplate="interior"
        />
      )}
    </div>
  );
};

export default MapToolbar;

