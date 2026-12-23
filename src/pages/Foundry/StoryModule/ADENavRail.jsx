/**
 * @file ADENavRail.jsx
 * @description Grouped Build / Run vertical navigation rail for ADE Studio.
 * Uses an explicit collapse/expand toggle (in-flow sizing, no hover-overlay ambush)
 * and lightweight O(N) category count hooks with zero eager catalog projection.
 */

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  Play,
  Box,
  Printer,
  PanelLeftClose,
  PanelLeft,
  Compass,
  Sparkles,
  Map as MapIcon,
  PenTool,
  Lightbulb,
  Layers,
  Network,
  ChevronDown,
  Check,
  Palette
} from 'lucide-react';
import { AudioService } from '../../../services/audioService';
import { ADE_THEMES as THEMES } from '../../../constants/adeThemes';
import {
  ELEMENT_TYPES,
  PROPERTY_SUBCATEGORIES,
  PERSONA_SUBCATEGORIES,
  METAPHYSICS_SUBCATEGORIES,
  normalizeElementType,
  getTypePillStyle
} from '../ElementForge/elementSchemas';
import { useAdeStore } from '../store/adeStore';
import { useCampaignElements, useCampaignLayers } from '../../../context/CampaignContext';
import { useDBMCatalog } from '../../../context/DBMContext';
import { useFolioIdentity, useFolioInventory } from '../../../context/FolioContext';
import { useAdeCategoryCounts } from '../hooks/useUnifiedAdeCatalog';

const EMPTY_ARRAY = [];
const EMPTY_OBJ = {};

export const ADENavRail = ({
  activeView = 'scenarios',
  onSwitchView,
  activeScenarioWorkspaceTab = 'weaver',
  onSelectScenarioWorkspaceTab,
  activeElementType: propActiveElementType,
  onSelectElementType,
  elementsCatalog: propElementsCatalog,
  pendingCronicleCount = 0,
  mountedLayerCount: propMountedLayerCount,
  onOpenLayers,
  onOpenCronicle,
  onOpenArtistHub,
  onOpenPrintModal,
  onOpenGuide,
  isTreeExpanded = true,
  onToggleTreeExpanded,
  isMobileOpen: propIsMobileOpen,
  onCloseMobile
}) => {
  const { elementsCatalog: contextElementsCatalog } = useCampaignElements() || EMPTY_OBJ;
  const { layerStack } = useCampaignLayers() || EMPTY_OBJ;
  const { dbData = EMPTY_OBJ } = useDBMCatalog() || EMPTY_OBJ;
  const {
    roster: folioRoster = EMPTY_ARRAY,
    personaRoster = EMPTY_ARRAY
  } = useFolioIdentity() || EMPTY_OBJ;
  const {
    publicPersonas = EMPTY_ARRAY,
    publicCatalog = EMPTY_ARRAY
  } = useFolioInventory() || EMPTY_OBJ;

  const storeActiveElementType = useAdeStore((state) => state.activeElementType);
  const setStoreActiveElementType = useAdeStore((state) => state.setActiveElementType);
  const activePropertySubcategory = useAdeStore((state) => state.activePropertySubcategory || 'all');
  const setActivePropertySubcategory = useAdeStore((state) => state.setActivePropertySubcategory);
  const activePersonaSource = useAdeStore((state) => state.activePersonaSource || 'all');
  const setActivePersonaSource = useAdeStore((state) => state.setActivePersonaSource);
  const activeMetaphysicsSubcategory = useAdeStore((state) => state.activeMetaphysicsSubcategory || 'all');
  const setActiveMetaphysicsSubcategory = useAdeStore((state) => state.setActiveMetaphysicsSubcategory);
  const isNavRailExpanded = useAdeStore((state) => Boolean(state.isNavRailExpanded));
  const toggleNavRailExpanded = useAdeStore((state) => state.toggleNavRailExpanded);
  const setModal = useAdeStore((state) => state.setModal);

  const elementsCatalog = propElementsCatalog || contextElementsCatalog || EMPTY_ARRAY;
  const activeElementType = normalizeElementType(propActiveElementType || storeActiveElementType || ELEMENT_TYPES[0]);

  const mountedLayerCount =
    propMountedLayerCount !== undefined
      ? propMountedLayerCount
      : (layerStack?.up?.length || 0) +
        (layerStack?.side?.filter((s) => s.active)?.length || 0) +
        (layerStack?.down?.length || 0);

  const [hoveredItem, setHoveredItem] = useState(null);
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const isMobileOpen = propIsMobileOpen !== undefined ? propIsMobileOpen : internalMobileOpen;

  const closeMobileRail = () => {
    setInternalMobileOpen(false);
    if (onCloseMobile) onCloseMobile();
  };

  useEffect(() => {
    const handleToggleMobileRail = () => setInternalMobileOpen((prev) => !prev);
    window.addEventListener('toggle-ade-mobile-rail', handleToggleMobileRail);
    return () => window.removeEventListener('toggle-ade-mobile-rail', handleToggleMobileRail);
  }, []);

  const [isWeaverBranchesOpen, setIsWeaverBranchesOpen] = useState(false);
  const [isElementsBranchesOpen, setIsElementsBranchesOpen] = useState(false);

  const isExpanded = isNavRailExpanded || isMobileOpen;

  // Lightweight O(N) category counts — never projects full OmniCortex records on render
  const {
    categoryCountsMap,
    propertySubCounts,
    metaphysicsSubCounts,
    personaSubCounts
  } = useAdeCategoryCounts({
    elementsCatalog,
    dbData,
    folioRoster,
    personaRoster,
    publicPersonas,
    publicCatalog,
    enabled: isExpanded || activeView === 'elements'
  });

  const getCategoryAssetCount = (elType) => categoryCountsMap[elType] || 0;

  const normalizedWeaverTab = (() => {
    const t = activeScenarioWorkspaceTab || 'write';
    if (t === 'manuscript' || t === 'weaver' || t === 'outline' || t === 'genesis' || t === 'canvas') return 'write';
    if (t === 'gems') return 'brainstorm';
    if (t === 'interactive') return 'play';
    return t;
  })();

  const weaverModeBranches = [
    {
      id: 'write',
      label: 'Write & Author',
      description: 'Manuscript canvas with inline AI assistant & element drag-and-drop',
      icon: PenTool,
      color: 'text-cyan-400',
      activeCls: 'bg-cyan-950/80 text-cyan-200 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.15)]'
    },
    {
      id: 'brainstorm',
      label: 'Brainstorm',
      description: 'Dual-scope ideation & Guidance Gems directives for story scenarios and world elements',
      icon: Lightbulb,
      color: 'text-amber-400',
      activeCls: 'bg-amber-950/70 text-amber-200 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.15)]'
    }
  ];

  const handleToggleRail = (e) => {
    e?.stopPropagation?.();
    const next = !isNavRailExpanded;
    AudioService.playTerminalBeep(next ? 1250 : 950, 0.02);
    toggleNavRailExpanded?.();
  };

  const buildItems = [
    {
      id: 'mission_control',
      aliasIds: ['dashboard', 'mission-control', 'hub'],
      label: 'HUB',
      shortLabel: 'HUB',
      sublabel: 'Mission Control',
      description: 'Module Dashboard, Readiness Score, Package Import/Export & Telemetry',
      icon: Compass,
      colorTheme: 'cyan',
      onClick: () => onSwitchView?.('mission_control')
    },
    {
      id: 'scenarios',
      aliasIds: ['weaver', 'narrative', 'story'],
      label: 'WEAVER',
      shortLabel: 'WEAVER',
      sublabel: 'Story Weaver',
      description: 'Manuscript Drafting, Inline AI Assistant & Guidance Gems',
      icon: BookOpen,
      colorTheme: 'cyan',
      onClick: () => {
        if (onSwitchView) onSwitchView('scenarios', 'write');
        else if (onSelectScenarioWorkspaceTab) onSelectScenarioWorkspaceTab('write');
      }
    },
    {
      id: 'elements',
      aliasIds: ['gallery', 'elements', 'assets'],
      label: 'ELEMENTS',
      shortLabel: 'FORGE',
      sublabel: 'Element Forge',
      description: 'Unified Story & OmniCortex Asset Catalog (Personas, Places, Property, Species, Lore & Metaphysics)',
      icon: Box,
      colorTheme: 'emerald',
      onClick: () => onSwitchView?.('elements')
    },
    {
      id: 'graph',
      aliasIds: ['story-graph'],
      label: 'GRAPH',
      shortLabel: 'GRAPH',
      sublabel: 'Story & Asset Graph',
      description: 'Full-Viewport Asset Interconnection Web & Scenario Flowchart Studio',
      icon: Network,
      colorTheme: 'emerald',
      onClick: () => onSwitchView?.('graph')
    },
    {
      id: 'map',
      aliasIds: ['map-maker', 'mapmaker'],
      label: 'MAP',
      shortLabel: 'MAP',
      sublabel: 'Map Architect',
      description: 'Design Tactical Vector Grids, Line-of-Sight Walls & Smart Props',
      icon: MapIcon,
      colorTheme: 'cyan',
      desktopOnly: true,
      onClick: () => onSwitchView?.('map')
    }
  ];

  const runItems = [
    {
      id: 'stage',
      aliasIds: ['live-studio', 'ade-stage', 'vtt', 'live_director', 'stage_runtime', 'vtt_runtime'],
      label: 'STAGE',
      shortLabel: 'STAGE',
      sublabel: 'The Stage VTT',
      description: 'Consolidate Story, Maps, Modifiers, Anchors, Triggers & Scripts into a VTT Package & Live Director',
      icon: Sparkles,
      colorTheme: 'purple',
      desktopOnly: true,
      onClick: () => {
        if (onSwitchView) onSwitchView('stage', 'setup');
        else if (onSelectScenarioWorkspaceTab) onSelectScenarioWorkspaceTab('stage');
      }
    },
    {
      id: 'dynamicStory',
      aliasIds: ['dynamic-story', 'dynamic_story', 'interactive', 'play'],
      label: 'DYNAMIC',
      shortLabel: 'PLAY',
      sublabel: 'Dynamic Story',
      description: 'Bicameral BASTION/AIME narrative engine with Sticky Elements, Scene Meters & Turn Branching',
      icon: Play,
      colorTheme: 'purple',
      onClick: () => onSwitchView?.('dynamicStory')
    }
  ];

  const utilityItems = [
    {
      id: 'layers',
      label: 'LAYERS',
      shortLabel: 'LAYERS',
      sublabel: 'Narrative Layers',
      description: 'Manage Up / Side / Down Narrative Layers & Parallel Realms',
      icon: Layers,
      badgeCount: mountedLayerCount > 0 ? mountedLayerCount : 0,
      colorTheme: 'cyan',
      onClick: () => {
        if (onOpenLayers) onOpenLayers();
        else setModal?.('layers', true);
      }
    },
    {
      id: 'artist_hub',
      label: 'ARTIST HUB',
      shortLabel: 'ART',
      sublabel: 'HI-FI INK Studio',
      description: 'Modular Image Prompt Studio (Canonical HI-FI INK Framework)',
      icon: Palette,
      colorTheme: 'purple',
      onClick: onOpenArtistHub
    },
    {
      id: 'cronicle',
      label: 'CRONICLE',
      shortLabel: 'LORE',
      sublabel: 'Living Memory & Notes',
      description: 'Living Memory Deck, Working Copies, Architect Directives & Compiled Dossier',
      icon: '📜',
      badgePulse: pendingCronicleCount > 0,
      colorTheme: 'amber',
      onClick: onOpenCronicle
    },
    {
      id: 'print',
      label: 'PRINT',
      shortLabel: 'PRINT',
      sublabel: 'Publishing Spread',
      description: 'Print & Export Formatted PDF Story Spread',
      icon: Printer,
      colorTheme: 'cyan',
      onClick: onOpenPrintModal
    }
  ];

  const handleSelectWorkspace = (item) => {
    AudioService.playTerminalBeep(1150, 0.02);
    setHoveredItem(null);
    closeMobileRail();
    if (item.onClick) {
      item.onClick();
      return;
    }
    if (onSwitchView) onSwitchView(item.id);
  };

  const handleSelectUtility = (item) => {
    AudioService.playTerminalBeep(1200, 0.03);
    setHoveredItem(null);
    closeMobileRail();
    if (item.onClick) item.onClick();
  };

  const isItemActive = (item) => {
    if (item.id === 'stage') {
      return (
        activeView === 'stage' ||
        activeView === 'vtt' ||
        (activeView === 'scenarios' && activeScenarioWorkspaceTab === 'stage') ||
        (item.aliasIds && item.aliasIds.includes(activeView))
      );
    }
    if (item.id === 'graph') {
      return (
        activeView === 'graph' ||
        (activeView === 'scenarios' && activeScenarioWorkspaceTab === 'graph') ||
        (item.aliasIds && item.aliasIds.includes(activeView))
      );
    }
    if (item.id === 'scenarios') {
      return activeView === 'scenarios' && activeScenarioWorkspaceTab !== 'stage' && activeScenarioWorkspaceTab !== 'graph';
    }
    return activeView === item.id || (item.aliasIds && item.aliasIds.includes(activeView));
  };

  const renderWorkspaceItem = (item) => {
    const isActive = isItemActive(item);
    const theme = THEMES[item.colorTheme] || THEMES.cyan;
    const Icon = item.icon;
    const isWeaverItem = item.id === 'scenarios';
    const isElementsItem = item.id === 'elements';

    return (
      <React.Fragment key={item.id}>
        <button
          type="button"
          onClick={() => {
            if (isWeaverItem && isExpanded) {
              setIsWeaverBranchesOpen(true);
            }
            if (isElementsItem && isExpanded) {
              setIsElementsBranchesOpen(true);
            }
            handleSelectWorkspace(item);
          }}
          onMouseEnter={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setHoveredItem({ item, theme, rect });
          }}
          onMouseLeave={() => setHoveredItem(null)}
          className={`group relative w-full rounded-xl flex transition-all cursor-pointer border shrink-0 ${
            item.desktopOnly ? 'hidden md:flex' : 'flex'
          } ${
            isExpanded
              ? 'h-9 px-2 flex-row items-center justify-start'
              : 'py-1.5 px-1 flex-col items-center justify-center gap-0.5'
          } ${
            isActive
              ? theme.activeBtn
              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border-transparent hover:border-slate-800/80'
          }`}
          title={isExpanded ? undefined : `${item.label} • ${item.sublabel}`}
          aria-current={isActive ? 'page' : undefined}
        >
          {isActive && (
            <span className={`absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full ${theme.bar}`} />
          )}

          <div
            className={`relative rounded-lg flex items-center justify-center shrink-0 border transition-all ${
              isExpanded ? 'w-7.5 h-7.5' : 'w-7 h-7'
            } ${isActive ? theme.activeBox : theme.iconBox}`}
          >
            {typeof Icon === 'string' ? (
              <span className="text-sm">{Icon}</span>
            ) : (
              <Icon size={isExpanded ? 15 : 14} />
            )}
          </div>

          {!isExpanded && (
            <span
              className={`font-mono text-[8.5px] font-bold uppercase tracking-tight leading-none truncate max-w-full ${
                isActive ? theme.activeLabel : 'text-slate-400 group-hover:text-slate-200'
              }`}
            >
              {item.shortLabel || item.label}
            </span>
          )}

          {isExpanded && (
            <div className="flex flex-col min-w-0 flex-1 text-left ml-2.5">
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`font-mono text-[11px] font-bold uppercase tracking-wider truncate leading-tight ${
                    isActive ? theme.activeLabel : 'text-slate-200 group-hover:text-white'
                  }`}
                >
                  {item.label}
                </span>
                {isWeaverItem && (
                  <span
                    role="button"
                    tabIndex={-1}
                    aria-expanded={isWeaverBranchesOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      AudioService.playTerminalBeep(1000, 0.02);
                      setIsWeaverBranchesOpen((prev) => !prev);
                    }}
                    className="p-0.5 rounded hover:bg-slate-800/80 text-slate-400 hover:text-cyan-300 transition-colors"
                    title={isWeaverBranchesOpen ? 'Collapse Weaver Modes' : 'Expand Weaver Modes'}
                  >
                    <ChevronDown size={11} className={`transition-transform duration-150 ${isWeaverBranchesOpen ? '' : '-rotate-90'}`} />
                  </span>
                )}
                {isElementsItem && (
                  <span
                    role="button"
                    tabIndex={-1}
                    aria-expanded={isElementsBranchesOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      AudioService.playTerminalBeep(1000, 0.02);
                      setIsElementsBranchesOpen((prev) => !prev);
                    }}
                    className="p-0.5 rounded hover:bg-slate-800/80 text-slate-400 hover:text-emerald-300 transition-colors"
                    title={isElementsBranchesOpen ? 'Collapse Element Categories' : 'Expand Element Categories'}
                  >
                    <ChevronDown size={11} className={`transition-transform duration-150 ${isElementsBranchesOpen ? '' : '-rotate-90'}`} />
                  </span>
                )}
              </div>
              <span className="text-[9px] text-slate-400/80 truncate font-mono leading-tight mt-0.5">
                {item.sublabel}
              </span>
            </div>
          )}
        </button>

        {/* Weaver Mode Branches under WEAVER */}
        {isWeaverItem && isExpanded && isWeaverBranchesOpen && (
          <div className="ml-5 pl-2.5 border-l border-cyan-500/30 flex flex-col gap-0.5 my-0.5 shrink-0">
            {weaverModeBranches.map((branch) => {
              const BranchIcon = branch.icon;
              const isBranchActive = isActive && normalizedWeaverTab === branch.id;

              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => {
                    AudioService.playTerminalBeep(1100, 0.02);
                    setHoveredItem(null);
                    closeMobileRail();
                    if (onSelectScenarioWorkspaceTab) {
                      onSelectScenarioWorkspaceTab(branch.id);
                    } else if (onSwitchView) {
                      onSwitchView('scenarios', branch.id);
                    }
                  }}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoveredItem({
                      item: { label: branch.label, sublabel: `Weaver • ${branch.label}`, description: branch.description },
                      theme,
                      rect
                    });
                  }}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`group/branch relative w-full py-1 px-2 rounded-lg flex items-center justify-between gap-1.5 text-left transition-all cursor-pointer border ${
                    isBranchActive
                      ? branch.activeCls
                      : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-900/70'
                  }`}
                >
                  <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-2 h-px bg-cyan-500/30 pointer-events-none" />
                  <div className="flex items-center gap-2 min-w-0">
                    <BranchIcon size={12} className={`shrink-0 ${isBranchActive ? branch.color : 'text-slate-500 group-hover/branch:text-slate-300'}`} />
                    <span className={`font-mono text-[10px] uppercase tracking-wider truncate ${isBranchActive ? 'font-bold' : 'font-medium'}`}>
                      {branch.label}
                    </span>
                  </div>
                  {isBranchActive && <Check size={11} className="text-cyan-400 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Consolidated Element Type Branches under ELEMENTS */}
        {isElementsItem && isExpanded && isElementsBranchesOpen && (
          <div className="ml-5 pl-2.5 border-l border-emerald-500/30 flex flex-col gap-0.5 my-0.5 shrink-0">
            {ELEMENT_TYPES.map((elType) => {
              const isBranchActive = isActive && activeElementType === elType;
              const catCount = getCategoryAssetCount(elType);
              const isPropertyBranch = elType === 'Property';
              const isPersonaBranch = elType === 'Persona';
              const isMetaphysicsBranch = elType === 'Metaphysics';

              return (
                <React.Fragment key={elType}>
                  <button
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(1100, 0.02);
                      setHoveredItem(null);
                      closeMobileRail();
                      if (isPropertyBranch && setActivePropertySubcategory) setActivePropertySubcategory('all');
                      if (isPersonaBranch && setActivePersonaSource) setActivePersonaSource('all');
                      if (isMetaphysicsBranch && setActiveMetaphysicsSubcategory) setActiveMetaphysicsSubcategory('all');
                      if (setStoreActiveElementType) setStoreActiveElementType(elType);
                      if (onSelectElementType) onSelectElementType(elType);
                      else if (onSwitchView) onSwitchView('elements');
                    }}
                    onMouseEnter={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setHoveredItem({
                        item: {
                          label: elType,
                          sublabel: `Element Forge • ${elType}`,
                          description: isPropertyBranch
                            ? 'Weaponry, Armoring, Augmentations, Gear, Mecha, Architecture & Technology'
                            : isPersonaBranch
                            ? 'Persona Folio Roster, Modular Character Matrix (MCM) & Story Personas'
                            : isMetaphysicsBranch
                            ? 'Invocations, Metaphysical Disciplines & Special Abilities'
                            : `Browse and forge ${elType} story & Cortex elements`
                        },
                        theme,
                        rect
                      });
                    }}
                    onMouseLeave={() => setHoveredItem(null)}
                    className={`group/branch relative w-full py-1 px-2 rounded-lg flex items-center justify-between gap-1.5 text-left transition-all cursor-pointer border ${
                      isBranchActive
                        ? `${getTypePillStyle(elType)} shadow-[0_0_10px_rgba(16,185,129,0.15)]`
                        : 'border-transparent text-slate-400 hover:text-slate-100 hover:bg-slate-900/70'
                    }`}
                  >
                    <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-2 h-px bg-emerald-500/30 pointer-events-none" />
                    <span className={`font-mono text-[10px] uppercase tracking-wider truncate ${isBranchActive ? 'font-bold' : 'font-medium'}`}>
                      {elType}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {catCount > 0 && (
                        <span
                          className={`text-[8px] font-mono px-1 py-0.2 rounded ${
                            isBranchActive
                              ? 'bg-black/40 text-emerald-300 border border-emerald-500/40'
                              : 'bg-slate-900/80 text-slate-500 group-hover/branch:text-slate-300'
                          }`}
                        >
                          {catCount}
                        </span>
                      )}
                      {isBranchActive && <Check size={11} className="text-emerald-400 shrink-0" />}
                    </div>
                  </button>

                  {isPropertyBranch && isBranchActive && (
                    <div className="ml-3.5 pl-2 border-l border-amber-500/30 flex flex-col gap-0.5 my-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          AudioService.playTerminalBeep(1120, 0.02);
                          setActivePropertySubcategory?.('all');
                        }}
                        className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                          activePropertySubcategory === 'all'
                            ? 'bg-amber-950/70 text-amber-300 font-bold border border-amber-500/40'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                        }`}
                      >
                        <span>All Property</span>
                      </button>
                      {PROPERTY_SUBCATEGORIES.map((sub) => {
                        const subCount = propertySubCounts[sub.id] || 0;
                        const isSubActive = activePropertySubcategory === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              AudioService.playTerminalBeep(1120, 0.02);
                              setActivePropertySubcategory?.(sub.id);
                              if (onSwitchView && !isActive) onSwitchView('elements');
                            }}
                            className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                              isSubActive
                                ? 'bg-amber-950/70 text-amber-300 font-bold border border-amber-500/40'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                            }`}
                          >
                            <span className="truncate">{sub.icon} {sub.shortLabel}</span>
                            {subCount > 0 && <span className="text-[8px] text-slate-500 ml-1">{subCount}</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {isMetaphysicsBranch && isBranchActive && (
                    <div className="ml-3.5 pl-2 border-l border-violet-500/30 flex flex-col gap-0.5 my-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          AudioService.playTerminalBeep(1120, 0.02);
                          setActiveMetaphysicsSubcategory?.('all');
                        }}
                        className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                          activeMetaphysicsSubcategory === 'all'
                            ? 'bg-violet-950/70 text-violet-300 font-bold border border-violet-500/40'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                        }`}
                      >
                        <span>All Metaphysics</span>
                      </button>
                      {METAPHYSICS_SUBCATEGORIES.map((sub) => {
                        const subCount = metaphysicsSubCounts[sub.id] || 0;
                        const isSubActive = activeMetaphysicsSubcategory === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              AudioService.playTerminalBeep(1120, 0.02);
                              setActiveMetaphysicsSubcategory?.(sub.id);
                              if (onSwitchView && !isActive) onSwitchView('elements');
                            }}
                            className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                              isSubActive
                                ? 'bg-violet-950/70 text-violet-300 font-bold border border-violet-500/40'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                            }`}
                          >
                            <span className="truncate">{sub.icon} {sub.shortLabel}</span>
                            {subCount > 0 && <span className="text-[8px] text-slate-500 ml-1">{subCount}</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {isPersonaBranch && isBranchActive && (
                    <div className="ml-3.5 pl-2 border-l border-purple-500/30 flex flex-col gap-0.5 my-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          AudioService.playTerminalBeep(1120, 0.02);
                          setActivePersonaSource?.('all');
                        }}
                        className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                          activePersonaSource === 'all'
                            ? 'bg-purple-950/70 text-purple-300 font-bold border border-purple-500/40'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                        }`}
                      >
                        <span>All Personas</span>
                      </button>
                      {PERSONA_SUBCATEGORIES.map((sub) => {
                        const subCount = personaSubCounts[sub.id] || 0;
                        const isSubActive = activePersonaSource === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              AudioService.playTerminalBeep(1120, 0.02);
                              setActivePersonaSource?.(sub.id);
                              if (onSwitchView && !isActive) onSwitchView('elements');
                            }}
                            className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                              isSubActive
                                ? 'bg-purple-950/70 text-purple-300 font-bold border border-purple-500/40'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                            }`}
                          >
                            <span className="truncate">{sub.icon} {sub.shortLabel}</span>
                            {subCount > 0 && <span className="text-[8px] text-slate-500 ml-1">{subCount}</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </React.Fragment>
    );
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-xs z-30 md:hidden transition-opacity"
          onClick={closeMobileRail}
        />
      )}

      <nav
        aria-label="ADE Studio Navigation Rail"
        className={`max-md:fixed max-md:inset-y-0 max-md:left-0 md:relative shrink-0 h-full bg-[#080c14]/98 backdrop-blur-xl border-r border-slate-800/90 flex flex-col justify-between py-2 px-1.5 select-none font-sans transition-all duration-200 ease-out z-40 md:z-20 ${
          isExpanded ? 'w-56 shadow-xl border-slate-700/80' : 'w-16 shadow-lg'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Top Section: Explicit Toggle + Grouped Build & Run Workspaces */}
        <div className="flex flex-col items-stretch gap-1 w-full flex-1 min-h-0 overflow-y-auto no-scrollbar py-0.5">
          {/* Header with Explicit Collapse / Expand Toggle */}
          <div
            className={`w-full flex items-center pb-1.5 mb-0.5 border-b border-slate-800/80 shrink-0 ${
              isExpanded ? 'justify-between px-1.5' : 'justify-center'
            }`}
          >
            {isExpanded && (
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-mono text-[10px] font-extrabold text-purple-400 uppercase tracking-widest truncate">
                  ADE STUDIO
                </span>
                <span className="text-[8px] font-mono px-1.5 py-0.2 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300 font-bold">
                  FOUNDRY
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={handleToggleRail}
              aria-expanded={isNavRailExpanded}
              aria-label={isNavRailExpanded ? 'Collapse Navigation Rail' : 'Expand Navigation Rail'}
              title={isNavRailExpanded ? 'Collapse Navigation Rail' : 'Expand Navigation Rail'}
              className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-900 border border-slate-800/80 hover:border-cyan-500/40 transition-colors cursor-pointer shrink-0"
            >
              {isNavRailExpanded ? <PanelLeftClose size={13} /> : <PanelLeft size={13} />}
            </button>
          </div>

          {/* GROUP 1: BUILD */}
          <div className={`px-1 pt-0.5 text-[8.5px] font-mono font-bold uppercase tracking-widest text-slate-500 ${isExpanded ? 'text-left px-2' : 'text-center'}`}>
            BUILD
          </div>
          {buildItems.map((item) => renderWorkspaceItem(item))}

          {/* Divider */}
          <div className="w-full h-px bg-slate-800/60 my-1 shrink-0" />

          {/* GROUP 2: RUN */}
          <div className={`px-1 text-[8.5px] font-mono font-bold uppercase tracking-widest text-slate-500 ${isExpanded ? 'text-left px-2' : 'text-center'}`}>
            RUN
          </div>
          {runItems.map((item) => renderWorkspaceItem(item))}

          {/* Divider */}
          <div className="w-full h-px bg-slate-800/60 my-1 shrink-0" />

          {/* GROUP 3: UTILITIES */}
          {utilityItems.map((item) => {
            const theme = THEMES[item.colorTheme] || THEMES.cyan;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectUtility(item)}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setHoveredItem({ item, theme, rect });
                }}
                onMouseLeave={() => setHoveredItem(null)}
                className={`group relative w-full rounded-xl flex items-center transition-all cursor-pointer border border-transparent hover:border-slate-800/80 hover:bg-slate-900/60 text-slate-400 hover:text-slate-100 shrink-0 ${
                  isExpanded ? 'h-8 px-2 justify-start' : 'py-1 px-1 flex-col justify-center gap-0.5'
                }`}
                title={isExpanded ? undefined : `${item.label} • ${item.sublabel}`}
              >
                <div className={`relative w-6.5 h-6.5 rounded-lg flex items-center justify-center shrink-0 border transition-all ${theme.iconBox}`}>
                  {typeof Icon === 'string' ? <span className="text-xs">{Icon}</span> : <Icon size={12} />}
                  {item.badgePulse && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 animate-soft-badge-glow shadow-[0_0_6px_#f59e0b]" />
                  )}
                  {!isExpanded && item.badgeCount > 0 && (
                    <span className="absolute -top-1 -right-1 px-1 rounded-full bg-cyan-500 text-slate-950 text-[8px] font-bold leading-tight">
                      {item.badgeCount}
                    </span>
                  )}
                </div>

                {!isExpanded && (
                  <span className="font-mono text-[8px] font-bold uppercase tracking-tight leading-none text-slate-500 group-hover:text-slate-300 truncate max-w-full">
                    {item.shortLabel || item.label}
                  </span>
                )}

                {isExpanded && (
                  <div className="flex flex-col min-w-0 flex-1 text-left ml-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate leading-tight text-slate-300 group-hover:text-white">
                        {item.label}
                      </span>
                      {item.badgeCount > 0 && (
                        <span className="px-1.5 py-0.2 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-[8.5px] font-bold">
                          {item.badgeCount}
                        </span>
                      )}
                    </div>
                    <span className="text-[8.5px] text-slate-500 group-hover:text-slate-400 truncate font-mono leading-tight mt-0.5">
                      {item.sublabel}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Section: Outliner Toggle (Scenarios only) & Guide */}
        <div className="w-full flex flex-col items-center gap-1 pt-1.5 border-t border-slate-800/80 shrink-0">
          {activeView === 'scenarios' && onToggleTreeExpanded && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                setHoveredItem(null);
                onToggleTreeExpanded();
              }}
              className={`w-full rounded-xl flex items-center transition-all cursor-pointer border shrink-0 ${
                isExpanded ? 'h-8 px-2 justify-start' : 'py-1 px-1 flex-col justify-center gap-0.5'
              } ${
                isTreeExpanded
                  ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-300'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border-transparent'
              }`}
              title={isExpanded ? undefined : (isTreeExpanded ? 'Collapse Scenario Outliner ([)' : 'Expand Scenario Outliner ([)')}
            >
              <div className="w-6.5 h-6.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-center shrink-0">
                {isTreeExpanded ? <PanelLeftClose size={13} className="text-cyan-400" /> : <PanelLeft size={13} className="text-slate-400" />}
              </div>
              {!isExpanded ? (
                <span className="font-mono text-[8px] font-bold uppercase leading-none text-slate-400">
                  OUTLINE
                </span>
              ) : (
                <div className="flex flex-col min-w-0 flex-1 text-left ml-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate leading-tight text-cyan-300">
                    {isTreeExpanded ? 'TREE EXPANDED' : 'TREE COLLAPSED'}
                  </span>
                  <span className="text-[8.5px] text-slate-500 truncate font-mono leading-tight mt-0.5">
                    Outliner Panel ([)
                  </span>
                </div>
              )}
            </button>
          )}

          {onOpenGuide && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                setHoveredItem(null);
                onOpenGuide();
              }}
              className={`w-full rounded-xl flex items-center transition-all cursor-pointer border border-transparent hover:border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 shrink-0 ${
                isExpanded ? 'h-8 px-2 justify-start' : 'py-1 px-1 flex-col justify-center gap-0.5'
              }`}
              title={isExpanded ? undefined : 'ADE User Guide & Manual'}
            >
              <div className="w-6.5 h-6.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-center shrink-0">
                <Compass size={13} className="text-slate-400" />
              </div>
              {!isExpanded ? (
                <span className="font-mono text-[8px] font-bold uppercase leading-none text-slate-500">
                  GUIDE
                </span>
              ) : (
                <div className="flex flex-col min-w-0 flex-1 text-left ml-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate leading-tight text-slate-300">
                    ADE GUIDE
                  </span>
                  <span className="text-[8.5px] text-slate-500 truncate font-mono leading-tight mt-0.5">
                    Documentation &amp; Manual
                  </span>
                </div>
              )}
            </button>
          )}
        </div>

        {/* Floating Tooltip Portal */}
        {hoveredItem && (!isExpanded || hoveredItem.item.description) && typeof document !== 'undefined' && createPortal(
          <div
            role="tooltip"
            className="fixed pointer-events-none px-2.5 py-1.5 rounded-lg bg-[#0c1017] border border-slate-700 text-slate-100 font-mono text-[11px] font-bold whitespace-nowrap shadow-2xl animate-in fade-in duration-100 hidden md:block select-none"
            style={{
              left: `${hoveredItem.rect.right + 10}px`,
              top: `${hoveredItem.rect.top + hoveredItem.rect.height / 2}px`,
              transform: 'translateY(-50%)',
              zIndex: 999999
            }}
          >
            <div className="font-bold flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full inline-block ${
                  hoveredItem.theme?.bar ? hoveredItem.theme.bar.split(' ')[0] : 'bg-cyan-400'
                }`}
              />
              <span>{hoveredItem.item.sublabel || hoveredItem.item.label}</span>
            </div>
            {hoveredItem.item.description && (
              <div className="text-[9.5px] text-slate-400 font-normal mt-0.5 max-w-[220px] whitespace-normal font-sans">
                {hoveredItem.item.description}
              </div>
            )}
          </div>,
          document.body
        )}
      </nav>
    </>
  );
};

export default ADENavRail;
