/**
 * @file ModuleMissionControl.jsx
 * @description Master Mission Control & Configuration Dashboard for the Adventure Development Environment (ADE).
 * Primary default landing page (The Hub) for the ADE suite.
 * Features:
 * - Module Selection & Creation Notification with direct actions
 * - Consolidated Master Studio Control Bar (shifted from top toolbar)
 * - Module Telemetry & 4-Pillar Readiness Scorecard with Preflight Health Check
 * - Direct Launchers: Live Studio, Deploy to Stage, Story Weaver, Map Architect, Scripts, Asset Forge
 * - Universal Package Exporter (Architect Master vs. Sanitized Operator Editions)
 * - Standalone File & Module Drag-and-Drop Ingestion Zone
 * - 4 Pillar Quick-Navigation Cards (Weaver, Map, Stage VTT, Elements)
 */

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Compass, 
  BookOpen, 
  Map, 
  Cpu, 
  Database, 
  Tv2, 
  Sparkles, 
  Upload, 
  Download, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Printer, 
  Play, 
  Layers, 
  Eye, 
  EyeOff, 
  Sliders, 
  Plus, 
  FolderDown,
  Activity,
  Bot,
  FolderOpen,
  ChevronDown,
  FilePlus,
  Trash2,
  Save,
  Globe,
  Cloud,
  ExternalLink,
  Swords,
  Wrench,
  AlertCircle,
  X,
  Check,
  Edit3,
  Feather,
  Box,
  Network,
  Menu,
  Palette,
  Settings,
  Search
} from 'lucide-react';
import { useCampaign, useStory } from '../../../context/CampaignContext';
import { useAuth } from '../../../context/AuthContext';
import { useADEStore } from '../store/adeStore';
import { useToast } from '../../../context/ToastContext';
import { AudioService } from '../../../services/audioService';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { 
  exportArchitectModuleToFile, 
  exportOperatorModuleToFile, 
  parseAndValidateModuleFile, 
  hydrateModuleIntoCampaign 
} from '../../../services/modulePackageService';
import { batchIngestElementFiles, parseElementMarkdown } from '../../../services/elementIngestionService.js';
import { batchIngestAimeFiles, extractBundleElements } from '../../../services/aimeAssetFileService.js';
import { useModuleHealth } from '../StoryModule/toolbar/useModuleHealth';

export default function ModuleMissionControl({ 
  onSelectPillar,
  onSwitchView,
  activeNode,
  onOpenCronicle,
  onOpenArtistHub,
  onOpenScratchbook,
  onOpenPrintModal,
  onOpenCatalog,
  onOpenGuide,
  onOpenSettings,
  onOpenCompiler,
  onExportMarkdown,
  onExportPDF
}) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currentUser, userHandle } = useAuth();
  
  // Context state
  const { 
    universeState, 
    layerStack = null,
    storyCatalog = [], 
    openStory, 
    createNewStory, 
    deleteStoryProject, 
    updateProjectName, 
    handleSaveStory, 
    handleLoadStory, 
    pushUniverseToCloud, 
    pullUniverseFromCloud, 
    cloudSyncStatus, 
    lastCloudSavedAt, 
    handleClearUniverse, 
    activeMapId,
    elementsCatalog = [],
    mapsCatalog = [],
    addMap, 
    updateMap, 
    addStory, 
    updateStory, 
    updateSavedElement,
    batchUpdateSavedElements,
    setActiveMapId,
    setActiveScenarioId,
    setGalleryModifiers,
    saveDynamicStorySession,
    updateCreativeState,
    updateCronicle,
    confirmIfDirty,
    isStoryReadOnly = false
  } = useCampaign();

  // ADE Store
  const { 
    perspectiveMode, 
    setPerspectiveMode, 
    togglePerspectiveMode, 
    activePillar, 
    setActivePillar,
    preflightTelemetry,
    setPreflightTelemetry,
    setModal,
    openGuidedElementCreator
  } = useADEStore();

  // Local state for Shifted Studio Bar functions
  const [isFileMenuOpen, setIsFileMenuOpen] = useState(false);
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(universeState?.projectName || 'Untitled Story');
  const [isNewStoryModalOpen, setIsNewStoryModalOpen] = useState(false);
  const [newStoryTitle, setNewStoryTitle] = useState('');
  const [isNotificationDismissed, setIsNotificationDismissed] = useState(false);

  const [isDragging, setIsDragging] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  const fileMenuRef = useRef(null);
  const toolsMenuRef = useRef(null);
  const storyFileInputRef = useRef(null);
  const ingestionFileInputRef = useRef(null);

  useEffect(() => {
    setTitleInput(universeState?.projectName || 'Untitled Story');
  }, [universeState?.projectName]);

  // Click outside listener for project & tools menus
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (fileMenuRef.current && !fileMenuRef.current.contains(e.target)) {
        setIsFileMenuOpen(false);
      }
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(e.target)) {
        setIsToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Welcome notification toast on initial Hub mount if in default state
  useEffect(() => {
    const isDefault = !universeState?.projectName || universeState?.projectName === 'New Story Module';
    if (isDefault) {
      toast?.showInfo?.('Welcome to ADE Hub: Please select an existing module or create a new module.');
    }
  }, []);

  // Derived telemetry metrics
  const scenarios = universeState?.scenarios || [];
  const maps = universeState?.maps || [];
  const galleryModifiers = universeState?.galleryModifiers || [];
  
  // Telemetry computation
  const scenariosWithMaps = scenarios.filter(s => s.mapId || (s.fields && s.fields.mapId)).length;
  const scenariosWithBeats = scenarios.filter(
    s =>
      (Array.isArray(s.beats) && s.beats.length > 0) ||
      Boolean(s.fields?.sceneBeats?.trim?.()) ||
      Boolean(s.fields?.beats)
  ).length;
  const elementsCount = elementsCatalog?.length || 0;
  const scriptedNpcsCount = (elementsCatalog || []).filter(
    e => e.fields?.vttScript || e.fields?.vttScriptActive === 'true'
  ).length;
  
  // Calculate readiness score
  let score = 0;
  if (scenarios.length > 0) score += 25;
  if (scenariosWithMaps > 0) score += 25;
  if (elementsCount > 0) score += 25;
  if (maps.some(m => m.walls && m.walls.length > 0)) score += 15;
  if (scriptedNpcsCount > 0) score += 10;
  const readinessScore = Math.min(score, 100);

  // Target IDs for Live Studio & Stage deployment
  const targetScenarioId = activeNode?.id || scenarios[0]?.id || '';
  const targetMapId = activeNode?.mapId || activeMapId || maps[0]?.id || '';

  // Module Health Preflight Computation (unified with ADETopToolbar via adeEngineBridge)
  const moduleHealth = useModuleHealth(universeState, elementsCatalog);

  useEffect(() => {
    if (moduleHealth && typeof setPreflightTelemetry === 'function') {
      setPreflightTelemetry(moduleHealth);
    }
  }, [moduleHealth, setPreflightTelemetry]);

  const effectiveHealth =
    preflightTelemetry && typeof preflightTelemetry.score === 'number'
      ? {
          ...moduleHealth,
          score: preflightTelemetry.score,
          issues: preflightTelemetry.issues || moduleHealth.issues,
          warnings: preflightTelemetry.warnings || moduleHealth.warnings
        }
      : moduleHealth;

  // Title rename submission
  const handleTitleSubmit = () => {
    setIsEditingTitle(false);
    if (isStoryReadOnly) {
      setTitleInput(universeState?.projectName || 'Untitled Story');
      toast?.showWarning?.('Read-only story: unlock or clone project to rename.');
      return;
    }
    if (titleInput.trim() && titleInput.trim() !== universeState?.projectName) {
      updateProjectName(titleInput.trim());
      AudioService.playTerminalBeep(1200, 0.03);
      toast?.showSuccess?.(`Module renamed to "${titleInput.trim()}"`);
    }
  };

  // Create new story module
  const handleCreateNewStory = async () => {
    setIsFileMenuOpen(false);
    if (typeof confirmIfDirty === 'function' && !(await confirmIfDirty())) return;
    AudioService.playTerminalBeep(1200, 0.03);
    setNewStoryTitle('New Story Module');
    setIsNewStoryModalOpen(true);
  };

  // Delete active story module
  const handleDeleteActiveStory = async () => {
    setIsFileMenuOpen(false);
    if (isStoryReadOnly) {
      toast?.showWarning?.('Read-only story: unlock or clone project to delete.');
      return;
    }
    AudioService.playTerminalBeep(800, 0.04);
    const currentTitle = universeState?.projectName || 'Untitled Story';
    if (await confirmTypedDeletion(currentTitle, 'story module project')) {
      if (universeState?.id) {
        await deleteStoryProject(universeState.id);
      }
      toast?.showInfo?.(`Deleted story module "${currentTitle}"`);
    }
  };

  // Delete specific story module from catalog switcher
  const handleDeleteStoryItem = async (e, story) => {
    e.stopPropagation();
    setIsFileMenuOpen(false);
    AudioService.playTerminalBeep(800, 0.04);
    const targetTitle = story?.projectName || story?.title || 'Untitled Story';
    if (await confirmTypedDeletion(targetTitle, 'story module project')) {
      if (story?.id) {
        await deleteStoryProject(story.id);
      }
      toast?.showInfo?.(`Deleted story module "${targetTitle}"`);
    }
  };

  useEffect(() => {
    if (!isNewStoryModalOpen) return undefined;
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsNewStoryModalOpen(false);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isNewStoryModalOpen]);

  // Clear universe
  const handleClearStoryElements = async () => {
    setIsFileMenuOpen(false);
    if (isStoryReadOnly) {
      toast?.showWarning?.('Read-only story: unlock or clone project to clear elements.');
      return;
    }
    AudioService.playTerminalBeep(800, 0.04);
    const currentTitle = universeState?.projectName || 'Untitled Story';
    if (await confirmTypedDeletion(currentTitle, 'story element content')) {
      if (handleClearUniverse) {
        handleClearUniverse();
        toast?.showInfo?.("Universe elements cleared");
      }
    }
  };

  // Load story JSON file
  const handleLoadStoryFile = (e) => {
    const file = e.target.files?.[0];
    if (file && handleLoadStory) {
      handleLoadStory(file);
      AudioService.playCriticalChime(true);
      toast?.showSuccess?.(`Loaded story module: ${file.name}`);
    }
    e.target.value = '';
  };

  // Pillar Quick Launch Actions
  const handleLaunchPillar = (pillarId, path) => {
    AudioService.playTerminalBeep(1150, 0.02);
    if (setActivePillar) setActivePillar(pillarId);
    if (onSelectPillar) {
      onSelectPillar(pillarId);
    } else if (path) {
      navigate(path);
    }
  };

  // Module Export Handlers
  const handleExportArchitectPackage = () => {
    AudioService.playTerminalBeep(1200, 0.04);
    const res = exportArchitectModuleToFile(universeState, elementsCatalog);
    if (res.success) {
      toast?.showSuccess?.(`Exported Architect Master Package: ${res.filename}`);
    } else {
      toast?.showError?.(`Export failed: ${res.error}`);
    }
  };

  const handleExportOperatorPackage = () => {
    AudioService.playTerminalBeep(980, 0.04);
    const res = exportOperatorModuleToFile(universeState, elementsCatalog);
    if (res.success) {
      toast?.showSuccess?.(`Exported Sanitized Operator Package: ${res.filename}`);
    } else {
      toast?.showError?.(`Export failed: ${res.error}`);
    }
  };

  // Module & Elements Import Process
  const handleProcessImportFiles = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    if (isStoryReadOnly) {
      toast?.showWarning?.('Read-only story: unlock or clone project before importing assets or module packages.');
      if (ingestionFileInputRef.current) ingestionFileInputRef.current.value = '';
      return;
    }
    setIsImporting(true);
    AudioService.playTerminalBeep(1100, 0.04);

    try {
      const files = Array.from(fileList);
      const AIME_PORTABLE_EXTS = [
        '.aime', '.zip', '.persona', '.world', '.setting', '.species', '.property',
        '.tech', '.philosophy', '.metaphysics', '.scene', '.faction', '.storyarc',
        '.adventure', '.encounter', '.clue', '.handout', '.map', '.item', '.universe', '.custom'
      ];
      const mdFiles = files.filter(f => {
        const lower = f.name.toLowerCase();
        return lower.endsWith('.md') || lower.endsWith('.markdown');
      });
      const aimeOrZipFiles = files.filter(f => {
        const lower = f.name.toLowerCase();
        return AIME_PORTABLE_EXTS.some(ext => lower.endsWith(ext));
      });
      const jsonFiles = files.filter(f => f.name.toLowerCase().endsWith('.json'));

      const persistBatchElements = async (elementsList) => {
        if (elementsList.length === 0) return 0;
        if (elementsList.length > 1 && typeof batchUpdateSavedElements === 'function') {
          const savedList = await batchUpdateSavedElements(elementsList);
          return Array.isArray(savedList) ? savedList.length : elementsList.length;
        }
        let savedCount = 0;
        for (const el of elementsList) {
          const saved = await updateSavedElement(el.id, el);
          if (saved !== false && saved !== null) savedCount++;
        }
        return savedCount;
      };

      // 1. Process Markdown Elements (adhering strictly to ELEMENTS.md)
      if (mdFiles.length > 0) {
        const batchResults = await batchIngestElementFiles(mdFiles);
        const preparedMd = [];
        const types = new Set();

        for (const res of batchResults) {
          if (res.success && res.element) {
            const el = res.element;
            const elemId = el.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
            preparedMd.push({
              ...el,
              id: elemId,
              title: el.name || el.title,
              content: el.content || el.description || ''
            });
            types.add(el.type);
          }
        }

        const ingestedCount = await persistBatchElements(preparedMd);
        if (ingestedCount > 0) {
          toast?.showSuccess?.(`Ingested ${ingestedCount} Element(s) [${Array.from(types).join(', ')}] adhering to ELEMENTS.md!`);
          AudioService.playCriticalChime(true);
        }
      }

      // 2. Process .aime, .zip, and typed portable AIME files
      if (aimeOrZipFiles.length > 0) {
        const aimeResults = await batchIngestAimeFiles(aimeOrZipFiles);
        const preparedAime = aimeResults
          .filter(r => r.success && r.element)
          .map(r => ({
            ...r.element,
            id: r.element.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
          }));

        const ingestedCount = await persistBatchElements(preparedAime);
        if (ingestedCount > 0) {
          toast?.showSuccess?.(`Ingested ${ingestedCount} AIME portable asset(s)!`);
          AudioService.playCriticalChime(true);
        }
      }

      // 3. Process JSON files (Story Module packages first, with AIME bundle/asset fallback)
      for (const file of jsonFiles) {
        const text = await file.text();
        const validation = parseAndValidateModuleFile(text);

        if (validation.isValid) {
          const results = hydrateModuleIntoCampaign(validation.data, {
            addMap,
            updateMap,
            addStory,
            updateStory,
            addSavedElement: (el) => {
              const elemId = el?.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
              return updateSavedElement(elemId, { ...el, id: elemId });
            },
            setActiveMapId: setActiveMapId || (() => {}),
            setActiveScenarioId: setActiveScenarioId || (() => {}),
            setGalleryModifiers: setGalleryModifiers || (() => {}),
            saveDynamicStorySession,
            updateCreativeState,
            updateCronicle,
            existingMaps: universeState?.maps || [],
            existingScenarios: universeState?.scenarios || [],
            existingElements: elementsCatalog || []
          });

          toast?.showSuccess?.(`Module Hydrated: ${results.scenariosImported} scenarios, ${results.mapsImported} maps, ${results.elementsImported} assets.`);
          AudioService.playCriticalChime(true);
          continue;
        }

        let parsedJson = null;
        try {
          parsedJson = JSON.parse(text);
        } catch (_) {
          parsedJson = null;
        }

        const isAimeJsonPayload = Boolean(
          parsedJson &&
          (extractBundleElements(parsedJson).isBundle ||
            parsedJson.aimeVersion ||
            parsedJson.$schema?.includes('aime-asset') ||
            parsedJson.assetType)
        );

        if (isAimeJsonPayload) {
          const aimeResults = await batchIngestAimeFiles([file]);
          const preparedJsonAssets = aimeResults
            .filter(r => r.success && r.element)
            .map(r => ({
              ...r.element,
              id: r.element.id || `elem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
            }));
          const ingestedCount = await persistBatchElements(preparedJsonAssets);
          if (ingestedCount > 0) {
            toast?.showSuccess?.(`Ingested ${ingestedCount} AIME portable asset(s)!`);
            AudioService.playCriticalChime(true);
            continue;
          }
        }

        throw new Error(validation.error || 'Invalid module file.');
      }
    } catch (err) {
      console.error('[MissionControl] Import failed:', err);
      toast?.showError?.(`Import Error: ${err.message}`);
    } finally {
      setIsImporting(false);
      if (ingestionFileInputRef.current) ingestionFileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleProcessImportFiles(e.dataTransfer.files);
    }
  };

  const isDefaultModuleName = !universeState?.projectName || universeState?.projectName === 'New Story Module';

  return (
    <div className="flex-1 flex flex-col h-full w-full overflow-y-auto tangent-grid-bg text-slate-100 p-3 sm:p-5 select-none font-sans">
      {/* Hidden File Input for Story JSON */}
      <input
        type="file"
        accept=".json"
        ref={storyFileInputRef}
        className="hidden"
        onChange={handleLoadStoryFile}
      />

      {/* ── COMPACT 2-ROW CAMPAIGN LAUNCHPAD (Row 1: Title & Labels | Row 2: Buttons & Pulldowns) ── */}
      <div className="relative z-30 mb-4 py-2.5 px-3.5 sm:px-4 rounded-2xl bg-[#0c121e]/95 border border-cyan-500/35 shadow-xl backdrop-blur-xl flex flex-col gap-2 font-mono shrink-0">
        {/* ROW 1: Active Module Name (No visible badge) + Inline Telemetry Labels */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
              isDefaultModuleName
                ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                : 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
            }`}>
              {isDefaultModuleName ? <Sparkles size={15} className="text-cyan-400" /> : <CheckCircle2 size={15} className="text-emerald-400" />}
            </div>

            {isEditingTitle ? (
              <input
                type="text"
                value={titleInput}
                autoFocus
                onChange={(e) => setTitleInput(e.target.value)}
                onBlur={handleTitleSubmit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleTitleSubmit();
                  if (e.key === 'Escape') {
                    setTitleInput(universeState?.projectName || 'Untitled Story');
                    setIsEditingTitle(false);
                  }
                }}
                className="bg-slate-950 text-xl sm:text-2xl font-mono font-extrabold text-cyan-200 border border-cyan-500/50 rounded px-2.5 py-0.5 outline-none max-w-[320px]"
              />
            ) : (
              <button
                type="button"
                disabled={isStoryReadOnly}
                onClick={() => {
                  if (isStoryReadOnly) {
                    toast?.showWarning?.('Read-only story: unlock or clone project to rename.');
                    return;
                  }
                  setIsEditingTitle(true);
                }}
                className="text-2xl sm:text-3xl font-extrabold text-white hover:text-cyan-300 leading-none tracking-tight truncate text-left cursor-pointer flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed min-w-0"
                title={isStoryReadOnly ? 'Read-only story: unlock or clone project to rename' : 'Click to rename active module'}
              >
                <span className="truncate">
                  <span className="sr-only">{`Active Module: ${universeState?.projectName || 'Untitled Story'}`}</span>
                  {universeState?.projectName || 'Untitled Story'}
                </span>
                <Edit3 size={14} className="text-slate-500 hover:text-cyan-400 opacity-70 shrink-0" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap text-[11px] font-mono">
            <div
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-950/90 border border-cyan-500/30 shadow-inner"
              title={`Module Readiness: ${readinessScore}% Pre-Flight`}
            >
              <Activity size={11} className="text-cyan-400 shrink-0" />
              <span className="text-[10px] uppercase text-cyan-400/80 font-bold hidden sm:inline">Readiness</span>
              <span className="font-black text-white">{readinessScore}%</span>
              <div className="w-8 bg-slate-800 h-1.5 rounded-full overflow-hidden shrink-0">
                <div
                  className={`h-full transition-all duration-500 ${
                    readinessScore >= 80 ? 'bg-cyan-400' : readinessScore >= 50 ? 'bg-amber-400' : 'bg-rose-400'
                  }`}
                  style={{ width: `${readinessScore}%` }}
                />
              </div>
            </div>

            <div
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-950/90 border border-slate-800"
              title={`Scenarios & Beats: ${scenarios.length} Nodes (${scenariosWithBeats} with tactical beats, ${scenariosWithMaps} mapped)`}
            >
              <BookOpen size={11} className="text-purple-400 shrink-0" />
              <span className="font-bold text-white">{scenarios.length}</span>
              <span className="text-[10px] text-slate-400">Nodes</span>
            </div>

            <div
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-950/90 border border-slate-800"
              title={`Tactical Sectors: ${maps.length} Maps`}
            >
              <Map size={11} className="text-sky-400 shrink-0" />
              <span className="font-bold text-white">{maps.length}</span>
              <span className="text-[10px] text-slate-400">Maps</span>
            </div>

            <div
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-950/90 border border-slate-800"
              title={`Assets & Scripts: ${elementsCount} Elements (${scriptedNpcsCount} automated NPC routines configured)`}
            >
              <Cpu size={11} className="text-amber-400 shrink-0" />
              <span className="font-bold text-white">{elementsCount}</span>
              <span className="text-[10px] text-slate-400">Elements</span>
            </div>

            <button
              type="button"
              onClick={() => setModal?.('layers', true)}
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-slate-950/90 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-500/40 transition-colors cursor-pointer"
              title="Manage Up / Side / Down Narrative Layers & Parallel Realms"
            >
              <Layers size={11} className="text-cyan-400 shrink-0" />
              <span className="text-[10px] text-cyan-200 font-bold uppercase">
                {layerStack?.self?.scaleTier || 'world'}
              </span>
            </button>
          </div>
        </div>

        {/* ROW 2: Action Buttons & Consolidated Menus (Left: File/Create/Import | Right: Search & STUDIO) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={handleCreateNewStory}
              title="Create a New Adventure Story Module"
              className="px-2.5 py-1 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border border-cyan-400/70 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer shadow-xs"
            >
              <Plus size={12} />
              <span>Create New</span>
            </button>
            <button
              type="button"
              onClick={() => storyFileInputRef.current?.click()}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
            >
              <Download size={11} className="text-cyan-400" />
              <span>Import JSON</span>
            </button>
            <div className="relative" ref={fileMenuRef}>
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isFileMenuOpen}
                onClick={() => {
                  setIsToolsMenuOpen(false);
                  setIsFileMenuOpen((prev) => !prev);
                }}
                className={`px-2.5 py-1 border rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                  isFileMenuOpen
                    ? 'bg-cyan-950/90 border-cyan-400 text-cyan-200'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-700 hover:border-cyan-400 text-slate-200'
                }`}
                title="Active Story Actions, Module Switcher, Roster & Danger Zone"
              >
                <FolderOpen size={11} className="text-cyan-400" />
                <span>FILE</span>
                <ChevronDown size={10} className={`text-slate-400 transition-transform ${isFileMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isFileMenuOpen && (
                <div
                  role="menu"
                  aria-label="File Actions"
                  className="absolute left-0 mt-1.5 w-68 max-w-[calc(100vw-2rem)] bg-[#0b101b] border border-cyan-500/40 rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.95)] py-1.5 z-50 text-xs font-mono divide-y divide-slate-800/80"
                  >
                    {storyCatalog && storyCatalog.length > 0 && (
                      <div className="py-1">
                        <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-cyan-400/80 tracking-wider flex items-center justify-between">
                          <span>Switch Module</span>
                          <span className="text-slate-500">{storyCatalog.length}</span>
                        </div>
                        <div className="max-h-32 overflow-y-auto custom-scrollbar">
                          {storyCatalog.map((s) => {
                            const isActive = s.id === universeState?.id;
                            return (
                              <div
                                key={s.id}
                                className={`px-3 py-1 flex items-center justify-between gap-1.5 ${
                                  isActive ? 'bg-cyan-950/70 text-cyan-200 font-bold' : 'hover:bg-slate-900 text-slate-300'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsFileMenuOpen(false);
                                    if (s.id) openStory?.(s.id);
                                  }}
                                  className="flex items-center gap-2 truncate flex-1 text-left cursor-pointer"
                                >
                                  <BookOpen size={11} className={isActive ? 'text-cyan-400 shrink-0' : 'text-slate-500 shrink-0'} />
                                  <span className="truncate">{s.projectName || s.title || 'Untitled Story'}</span>
                                </button>
                                <div className="flex items-center gap-1 shrink-0">
                                  {isActive && <Check size={11} className="text-cyan-400" />}
                                  <button
                                    type="button"
                                    disabled={isStoryReadOnly}
                                    onClick={(e) => handleDeleteStoryItem(e, s)}
                                    className="p-0.5 text-slate-500 hover:text-red-400 disabled:opacity-40 cursor-pointer"
                                    title={`Delete "${s.projectName || s.title || 'Untitled Story'}"`}
                                  >
                                    <Trash2 size={10} />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="py-1">
                      <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-cyan-400/80 tracking-wider">
                        Module &amp; Roster
                      </div>
                      <button
                        type="button"
                        onClick={handleCreateNewStory}
                        className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/60 text-cyan-200 flex items-center gap-2 cursor-pointer"
                      >
                        <FilePlus size={12} className="text-cyan-400" />
                        <span>New Story Module...</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsFileMenuOpen(false);
                          onOpenCatalog?.();
                        }}
                        className="w-full text-left px-3 py-1.5 hover:bg-amber-950/50 text-amber-300 hover:text-amber-200 flex items-center gap-2 cursor-pointer"
                        title="Open Story Module Catalog & Folder Roster"
                      >
                        <FolderOpen size={12} className="text-amber-400" />
                        <span>Roster</span>
                      </button>
                      {handleSaveStory && (
                        <button
                          type="button"
                          onClick={() => {
                            AudioService.playTerminalBeep(1200, 0.03);
                            setIsFileMenuOpen(false);
                            handleSaveStory();
                          }}
                          className="w-full text-left px-3 py-1.5 hover:bg-slate-900 text-slate-200 flex items-center gap-2 cursor-pointer"
                        >
                          <Save size={12} className="text-cyan-400" />
                          <span>Save Story File (.json)</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setIsFileMenuOpen(false);
                          storyFileInputRef.current?.click();
                        }}
                        className="w-full text-left px-3 py-1.5 hover:bg-slate-900 text-slate-200 flex items-center gap-2 cursor-pointer"
                      >
                        <Download size={12} className="text-cyan-400" />
                        <span>Load Module (.json)</span>
                      </button>
                    </div>

                    {currentUser && (pushUniverseToCloud || pullUniverseFromCloud) && (
                      <div className="py-1">
                        <div className="px-3 py-1 text-[9.5px] uppercase font-bold text-emerald-400/80 tracking-wider flex items-center justify-between">
                          <span>Cloud Sync</span>
                          <span className="text-[9px] text-slate-400 capitalize">{cloudSyncStatus || 'local'}</span>
                        </div>
                        {pushUniverseToCloud && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsFileMenuOpen(false);
                              pushUniverseToCloud();
                            }}
                            className="w-full text-left px-3 py-1.5 hover:bg-emerald-950/50 text-emerald-300 flex items-center gap-2 cursor-pointer"
                          >
                            <Cloud size={12} className="text-emerald-400" />
                            <span>Push Module to Cloud</span>
                          </button>
                        )}
                        {pullUniverseFromCloud && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsFileMenuOpen(false);
                              pullUniverseFromCloud();
                            }}
                            className="w-full text-left px-3 py-1.5 hover:bg-cyan-950/50 text-cyan-300 flex items-center gap-2 cursor-pointer"
                          >
                            <Globe size={12} className="text-cyan-400" />
                            <span>Pull Module from Cloud</span>
                          </button>
                        )}
                      </div>
                    )}

                    <div className="py-1">
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={handleClearStoryElements}
                        className="w-full text-left px-3 py-1.5 hover:bg-amber-950/50 disabled:opacity-40 disabled:cursor-not-allowed text-amber-300 flex items-center gap-2 cursor-pointer"
                      >
                        <AlertTriangle size={12} />
                        <span>Clear All Elements...</span>
                      </button>
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={handleDeleteActiveStory}
                        className="w-full text-left px-3 py-1.5 hover:bg-red-950/60 disabled:opacity-40 disabled:cursor-not-allowed text-red-400 flex items-center gap-2 cursor-pointer"
                      >
                        <Trash2 size={12} />
                        <span>Delete Story Module...</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
          </div>

          {/* Right: Search & Consolidated STUDIO Pulldown */}
          <div className="flex items-center gap-1.5 flex-wrap shrink-0">
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1200, 0.02);
              setModal?.('commandPalette', true);
            }}
            className="px-2.5 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-400/60 text-[10px] font-mono font-bold text-slate-200 hover:text-cyan-200 flex items-center gap-1.5 cursor-pointer transition-colors"
            title="Quick Jump Command Palette (Ctrl+K / Cmd+K)"
            aria-label="Search Command Palette"
          >
            <Search size={12} className="text-cyan-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="px-1 py-0.2 rounded bg-slate-950 border border-slate-700 text-[9px] text-slate-400">
              ⌘K
            </kbd>
          </button>

          <div className="relative" ref={toolsMenuRef}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={isToolsMenuOpen}
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                setIsFileMenuOpen(false);
                setIsToolsMenuOpen(prev => !prev);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer border ${
                isToolsMenuOpen
                  ? 'bg-cyan-950 text-cyan-200 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.35)]'
                  : 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-700 hover:border-cyan-400 shadow-sm'
              }`}
              title="Studio Tools, Stage VTT, Layers, Exports, Perspective Mode & Settings"
            >
              <span
                className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-950/90 border border-slate-800"
                title={`Preflight Rule Health: ${effectiveHealth.score}% (${(effectiveHealth.issues || []).length} issues, ${(effectiveHealth.warnings || []).length} warnings)`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    effectiveHealth.score >= 80
                      ? 'bg-emerald-400'
                      : effectiveHealth.score >= 50
                      ? 'bg-amber-400'
                      : 'bg-red-400'
                  }`}
                />
                <span
                  className={`text-[10px] ${
                    effectiveHealth.score >= 80
                      ? 'text-emerald-400'
                      : effectiveHealth.score >= 50
                      ? 'text-amber-400'
                      : 'text-red-400'
                  }`}
                >
                  {effectiveHealth.score}%
                </span>
              </span>

              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-md border ${
                  perspectiveMode === 'operator'
                    ? 'bg-amber-950/80 border-amber-500/40 text-amber-300'
                    : 'bg-indigo-950/80 border-indigo-500/40 text-indigo-300'
                }`}
              >
                {perspectiveMode === 'operator' ? '🎮 OPERATOR' : '📐 ARCHITECT'}
              </span>

              <span className="flex items-center gap-1 text-cyan-300">
                <Menu size={13} className="text-cyan-400" />
                <span>STUDIO</span>
              </span>

              <ChevronDown
                size={11}
                className={`text-slate-400 transition-transform duration-200 ${
                  isToolsMenuOpen ? 'rotate-180 text-cyan-400' : ''
                }`}
              />
            </button>

            {isToolsMenuOpen && (
              <div
                role="menu"
                aria-label="Studio Menu Actions"
                className="absolute top-full right-0 mt-1.5 w-72 max-w-[calc(100vw-2rem)] max-h-[75vh] overflow-y-auto custom-scrollbar bg-[#0b101b] border border-cyan-500/40 rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.95)] z-50 text-xs font-mono divide-y divide-slate-800/80"
              >
                <div className="py-1.5">
                  <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/70 tracking-wider">
                    Perspective Mode
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(perspectiveMode === 'architect' ? 1400 : 900, 0.03);
                      togglePerspectiveMode();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-slate-800/80 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-slate-200">
                      <span>{perspectiveMode === 'operator' ? '🎮' : '📐'}</span>
                      <span>Perspective Mode</span>
                    </div>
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

                <div className="py-1.5">
                  <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/70 tracking-wider">
                    Stage VTT &amp; Deployment
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(1100, 0.05);
                      setIsToolsMenuOpen(false);
                      onOpenCompiler?.();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-cyan-300 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Wrench size={13} className="text-cyan-400 shrink-0" />
                    <span>Stage Compiler</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(1400, 0.05);
                      setIsToolsMenuOpen(false);
                      if (onSwitchView) {
                        onSwitchView('stage', 'run');
                      } else {
                        navigate(`/foundry/live?scenarioId=${targetScenarioId}&mapId=${targetMapId}`);
                      }
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-purple-950/60 text-purple-300 hover:text-white flex items-center gap-2 transition-colors cursor-pointer font-bold"
                  >
                    <Sparkles size={13} className="text-purple-400 shrink-0" />
                    <span>The Stage VTT (In-Situ)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(1400, 0.05);
                      setIsToolsMenuOpen(false);
                      window.open(`/stage?mapId=${encodeURIComponent(targetMapId)}&scenarioId=${encodeURIComponent(targetScenarioId)}`, '_blank');
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-cyan-300 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <ExternalLink size={13} className="text-cyan-400 shrink-0" />
                    <span>Standalone VTT (New Tab)</span>
                  </button>
                </div>

                <div className="py-1.5">
                  <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/70 tracking-wider">
                    Narrative &amp; Studio
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsToolsMenuOpen(false);
                      setModal?.('layers', true);
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/60 text-slate-200 hover:text-cyan-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Layers size={13} className="text-cyan-400 shrink-0" />
                    <span>Narrative Layers</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsToolsMenuOpen(false);
                      onOpenCronicle?.();
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-purple-950/50 text-purple-300 hover:text-purple-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="w-3.5 text-center shrink-0">📜</span>
                    <span>Cronicle Living Memory &amp; Notes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsToolsMenuOpen(false);
                      if (onOpenArtistHub) onOpenArtistHub();
                      else setModal?.('artistHub', true);
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-purple-950/50 text-slate-200 hover:text-purple-200 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Palette size={13} className="text-purple-400 shrink-0" />
                    <span>Artist Hub</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsToolsMenuOpen(false);
                      if (onSwitchView) onSwitchView('catalog');
                      else navigate('/foundry?view=catalog');
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FolderOpen size={13} className="text-amber-400 shrink-0" />
                    <span>Browse Catalog &amp; Folders</span>
                  </button>
                </div>

                <div className="py-1.5">
                  <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/70 tracking-wider">
                    Export &amp; Print
                  </div>
                  {onExportMarkdown && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsToolsMenuOpen(false);
                        onExportMarkdown();
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <FileText size={13} className="text-slate-400 shrink-0" />
                      <span>Export Markdown (MD)</span>
                    </button>
                  )}
                  {onExportPDF && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsToolsMenuOpen(false);
                        onExportPDF();
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <FileText size={13} className="text-cyan-400 shrink-0" />
                      <span>Export PDF</span>
                    </button>
                  )}
                  {onOpenPrintModal && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsToolsMenuOpen(false);
                        onOpenPrintModal();
                      }}
                      className="w-full text-left px-3.5 py-1.5 hover:bg-cyan-950/50 text-slate-200 hover:text-cyan-200 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Printer size={13} className="text-cyan-400 shrink-0" />
                      <span>Print &amp; PDF Spread</span>
                    </button>
                  )}
                </div>

                <div className="py-1.5">
                  <div className="px-3.5 py-1 text-[10px] uppercase font-bold text-cyan-400/70 tracking-wider">
                    Workspace &amp; Help
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsToolsMenuOpen(false);
                      if (onOpenSettings) onOpenSettings();
                      else setModal?.('settings', true);
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Settings size={13} className="text-slate-400 shrink-0" />
                    <span>Studio Settings</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsToolsMenuOpen(false);
                      if (onOpenGuide) onOpenGuide();
                      else setModal?.('guide', true);
                    }}
                    className="w-full text-left px-3.5 py-1.5 hover:bg-slate-800 text-slate-200 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Compass size={13} className="text-cyan-400 shrink-0" />
                    <span>ADE Studio Guide</span>
                  </button>
                </div>
              </div>
            )}
          </div>
          </div>
        </div>
      </div>

      {/* ── SECTION: BUILD YOUR ADVENTURE (Ordered Authoring Workflow) ── */}
      <div className="mb-6 shrink-0 space-y-5">
        <div>
          <h2 className="text-xs font-mono font-bold tracking-widest uppercase text-slate-400 mb-3 flex items-center gap-2">
            <Layers size={14} className="text-cyan-400" />
            <span>Build Your Adventure</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Element Forge */}
            <div
              onClick={() => {
                if (onSwitchView) onSwitchView('elements');
                else handleLaunchPillar('assets', '/foundry/elements');
              }}
              className="p-4 rounded-2xl bg-[#0c121e]/90 hover:bg-[#131b2c] border border-emerald-500/30 hover:border-emerald-400 transition-all cursor-pointer group flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Database size={20} />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">1. Element Forge</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Forge personas, species, gear, factions, metaphysics &amp; sync with OmniCortex.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-500/20 flex items-center justify-between gap-2 text-[11px] font-mono text-emerald-400 font-bold">
                <span>Enter Forge ↗</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    AudioService.playTerminalBeep(1220, 0.03);
                    openGuidedElementCreator?.({ mode: 'guided', seedTab: 'spark' });
                  }}
                  className="px-2 py-0.5 rounded-lg bg-emerald-950/90 hover:bg-emerald-900 border border-emerald-400/50 text-emerald-200 text-[10px] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  title="Launch 5-Stage Guided Element Forge directly"
                >
                  <Compass size={11} />
                  <span>+ Guided</span>
                </button>
              </div>
            </div>

            {/* 2. Story Weaver */}
            <div
              onClick={() => {
                if (onSwitchView) onSwitchView('scenarios');
                else handleLaunchPillar('narrative', '/foundry/story');
              }}
              className="p-4 rounded-2xl bg-[#0c121e]/90 hover:bg-[#131b2c] border border-cyan-500/30 hover:border-cyan-400 transition-all cursor-pointer group flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <BookOpen size={20} />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">2. Story Weaver</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Draft manuscripts, brainstorm ideas, manage Guidance Gems &amp; tactical 2-page spreads.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-cyan-500/20 flex items-center justify-between text-[11px] font-mono text-cyan-400 font-bold">
                <span>Enter Weaver ↗</span>
              </div>
            </div>

            {/* 3. Story & Asset Graph */}
            <div
              onClick={() => {
                if (onSwitchView) onSwitchView('graph');
                else handleLaunchPillar('narrative', '/foundry/graph');
              }}
              className="p-4 rounded-2xl bg-[#0c121e]/90 hover:bg-[#131b2c] border border-emerald-500/30 hover:border-emerald-400 transition-all cursor-pointer group flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Network size={20} />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">3. Story &amp; Asset Graph</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Visualize faction webs, drag-connect asset links &amp; map branching scene flowcharts.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-emerald-500/20 flex items-center justify-between text-[11px] font-mono text-emerald-400 font-bold">
                <span>Open Graph Studio ↗</span>
              </div>
            </div>

            {/* 4. Map Architect */}
            <div
              onClick={() => {
                if (onSwitchView) onSwitchView('map');
                else handleLaunchPillar('maps', '/foundry/map');
              }}
              className="p-4 rounded-2xl bg-[#0c121e]/90 hover:bg-[#131b2c] border border-sky-500/30 hover:border-sky-400 transition-all cursor-pointer group flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-sky-950/60 border border-sky-500/40 text-sky-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Map size={20} />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">4. Map Architect</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Design tactical sector grids, line-of-sight walls, dynamic lighting &amp; waypoints.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-sky-500/20 flex items-center justify-between text-[11px] font-mono text-sky-400 font-bold">
                <span>Enter Designer ↗</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION: RUN & PLAY ── */}
        <div>
          <h2 className="text-xs font-mono font-bold tracking-widest uppercase text-slate-400 mb-3 flex items-center gap-2">
            <Play size={14} className="text-purple-400" />
            <span>Run &amp; Play</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* The Stage VTT */}
            <div
              onClick={() => {
                if (onSwitchView) onSwitchView('stage');
                else handleLaunchPillar('stage', '/foundry/stage');
              }}
              className="p-4 rounded-2xl bg-[#0c121e]/90 hover:bg-[#131b2c] border border-purple-500/30 hover:border-purple-400 transition-all cursor-pointer group flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Sparkles size={20} />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">The Stage VTT</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Compile stage manifests, bind map anchors, wire trigger flow, and direct live tactical VTT sessions.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-purple-500/20 flex items-center justify-between text-[11px] font-mono text-purple-400 font-bold">
                <span>Enter Stage VTT ↗</span>
              </div>
            </div>

            {/* Dynamic Story */}
            <div
              onClick={() => {
                if (onSwitchView) onSwitchView('dynamicStory');
                else handleLaunchPillar('dynamic_story', '/foundry/dynamic-story');
              }}
              className="p-4 rounded-2xl bg-[#0c121e]/90 hover:bg-[#131b2c] border border-purple-500/30 hover:border-purple-400 transition-all cursor-pointer group flex flex-col justify-between shadow-md"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Play size={20} />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Dynamic Story</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Bicameral BASTION/AIME narrative engine with Sticky Elements, Scene Meters &amp; Turn Branching.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-purple-500/20 flex items-center justify-between text-[11px] font-mono text-purple-400 font-bold">
                <span>Enter Dynamic Story ↗</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── SECTION 5: PACKAGE EXPORTS & INGESTION DROPZONE ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 shrink-0">
        {/* Module Packaging Console */}
        <div className="p-5 rounded-2xl bg-[#0c121e] border border-slate-800 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Download size={18} className="text-cyan-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">Module Configuration Packaging</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Export the entire module configuration into a standalone bundle. Generates an Architect Master package with all dev assets and secrets, or a sanitized Operator edition safe for players.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleExportArchitectPackage}
              className="flex-1 py-2.5 px-4 rounded-xl bg-amber-950/60 hover:bg-amber-900 border border-amber-500/40 text-amber-200 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              title="Export complete configuration with dev secrets, DC checks, and raw monster stat blocks"
            >
              <Eye size={15} />
              <span>Export Architect Package (.json)</span>
            </button>

            <button
              type="button"
              onClick={handleExportOperatorPackage}
              className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-200 text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              title="Export player-safe module with hidden complications, unrevealed coordinates, and secrets stripped"
            >
              <EyeOff size={15} />
              <span>Export Operator Package (.json)</span>
            </button>
          </div>
        </div>

        {/* Universal Ingestion & Import Dropzone */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`p-5 rounded-2xl border-2 border-dashed transition-all flex flex-col items-center justify-center text-center shadow-lg relative cursor-pointer ${
            isDragging 
              ? 'border-cyan-400 bg-cyan-950/30 shadow-[0_0_20px_rgba(34,211,238,0.2)]' 
              : 'border-slate-800 bg-[#0c121e] hover:border-slate-700'
          }`}
          onClick={() => ingestionFileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={ingestionFileInputRef}
            multiple
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                handleProcessImportFiles(e.target.files);
              }
            }}
            accept=".json,.md,.markdown,.aime,.zip"
            className="hidden"
          />

          <div className="w-12 h-12 rounded-2xl bg-cyan-950/50 border border-cyan-500/40 text-cyan-400 flex items-center justify-center mb-3">
            <Upload size={24} />
          </div>

          <h3 className="text-sm font-bold text-white mb-1">
            {isImporting ? 'Ingesting Package...' : 'Import Module Package or Standalone Elements'}
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mb-3">
            Drag and drop `.tangent-module.json`, `.aime` / `.zip` packs, or standalone `ELEMENTS.md` files to ingest into this campaign.
          </p>

          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold px-3 py-1 rounded-lg bg-cyan-950/60 border border-cyan-500/30">
            Browse File System ↗
          </span>
        </div>
      </div>

      {/* ── CREATE NEW STORY MODULE MODAL ── */}
      {isNewStoryModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsNewStoryModalOpen(false);
          }}
        >
          <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl max-w-md w-full p-5 shadow-2xl font-mono text-slate-100 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FilePlus className="text-cyan-400" size={18} />
                <h3 className="font-bold text-sm text-cyan-300 uppercase tracking-wider">Create New Story Module</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsNewStoryModalOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Story Module Title
              </label>
              <input
                type="text"
                autoFocus
                value={newStoryTitle}
                onChange={(e) => setNewStoryTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newStoryTitle.trim()) {
                    createNewStory(newStoryTitle.trim());
                    setIsNewStoryModalOpen(false);
                    AudioService.playCriticalChime(true);
                    toast?.showSuccess?.(`Initialized module: "${newStoryTitle.trim()}"`);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 text-slate-100 px-3 py-2 rounded-xl text-xs outline-none"
                placeholder="e.g. Operation Voidfall"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsNewStoryModalOpen(false)}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl uppercase tracking-wider cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!newStoryTitle.trim()}
                onClick={() => {
                  if (newStoryTitle.trim()) {
                    createNewStory(newStoryTitle.trim());
                    setIsNewStoryModalOpen(false);
                    AudioService.playCriticalChime(true);
                    toast?.showSuccess?.(`Initialized module: "${newStoryTitle.trim()}"`);
                  }
                }}
                className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl uppercase tracking-wider cursor-pointer shadow-md disabled:opacity-50"
              >
                Create Module
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
