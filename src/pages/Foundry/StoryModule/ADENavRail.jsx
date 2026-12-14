/**
 * @file ADENavRail.jsx
 * @description Dedicated vertical navigation rail for ADE Studio (Adventure Development Environment).
 * Replaces the overcrowded horizontal top slider with a sleek, persistent vertical rail.
 * Houses:
 * - Primary Studio Workspaces: Story Weaver, Element Forge, Dynamic Story, Map Architect, Stage VTT
 * - Fast-Access Utilities: Guidance Gems, Cronicle Living Memory, Scratchbook, Print / PDF
 * - Viewport Drawer Controls: Scenario Outliner Tree Toggle ([)
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { 
  BookOpen, 
  Play, 
  Target, 
  Box, 
  Printer, 
  PanelLeftClose, 
  PanelLeft,
  Compass,
  Sparkles,
  GitBranch,
  Cpu,
  Map as MapIcon,
  Tv2,
  Pin,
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
  inferPropertySubcategory,
  inferMetaphysicsSubcategory,
  getTypePillStyle
} from '../ElementForge/elementSchemas';
import { useAdeStore } from '../store/adeStore';
import { useStory } from '../../../context/CampaignContext';
import { useDBM } from '../../../context/DBMContext';
import { useFolio } from '../../../context/FolioContext';
import { buildUnifiedAdeCatalog } from '../../../utils/cortexAdeAssetBridge';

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
  elementsCount = 0,
  mapsCount = 0,
  modifiersCount = 0,
  pendingCronicleCount = 0,
  onOpenCronicle,
  onOpenArtistHub,
  onOpenPrintModal,
  onOpenGuide,
  isTreeExpanded = true,
  onToggleTreeExpanded,
  isMobileOpen: propIsMobileOpen,
  onCloseMobile
}) => {
  const navigate = useNavigate();
  const { elementsCatalog: contextElementsCatalog } = useStory() || EMPTY_OBJ;
  const { dbData = EMPTY_OBJ } = useDBM() || EMPTY_OBJ;
  const { roster: folioRoster = EMPTY_ARRAY, personaRoster = EMPTY_ARRAY } = useFolio() || EMPTY_OBJ;
  const storeActiveElementType = useAdeStore((state) => state.activeElementType);
  const setStoreActiveElementType = useAdeStore((state) => state.setActiveElementType);
  const activePropertySubcategory = useAdeStore((state) => state.activePropertySubcategory || 'all');
  const setActivePropertySubcategory = useAdeStore((state) => state.setActivePropertySubcategory);
  const activePersonaSource = useAdeStore((state) => state.activePersonaSource || 'all');
  const setActivePersonaSource = useAdeStore((state) => state.setActivePersonaSource);
  const activeMetaphysicsSubcategory = useAdeStore((state) => state.activeMetaphysicsSubcategory || 'all');
  const setActiveMetaphysicsSubcategory = useAdeStore((state) => state.setActiveMetaphysicsSubcategory);

  const elementsCatalog = propElementsCatalog || contextElementsCatalog || EMPTY_ARRAY;
  const activeElementType = normalizeElementType(propActiveElementType || storeActiveElementType || ELEMENT_TYPES[0]);
  const liveFolioList = Array.isArray(folioRoster) && folioRoster.length > 0 ? folioRoster : (Array.isArray(personaRoster) ? personaRoster : EMPTY_ARRAY);

  const [hoveredItem, setHoveredItem] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const isMobileOpen = propIsMobileOpen !== undefined ? propIsMobileOpen : internalMobileOpen;

  const closeMobileRail = () => {
    setInternalMobileOpen(false);
    if (onCloseMobile) onCloseMobile();
  };

  useEffect(() => {
    const handleToggleMobileRail = () => setInternalMobileOpen(prev => !prev);
    window.addEventListener('toggle-ade-mobile-rail', handleToggleMobileRail);
    return () => window.removeEventListener('toggle-ade-mobile-rail', handleToggleMobileRail);
  }, []);
  const [isPinned, setIsPinned] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('tangent_ade_nav_pinned') === 'true';
    } catch {
      return false;
    }
  });
  const [isWeaverBranchesOpen, setIsWeaverBranchesOpen] = useState(false);
  const [isElementsBranchesOpen, setIsElementsBranchesOpen] = useState(false);

  const isExpanded = isPinned || isHovered || isMobileOpen;
  const shouldComputeUnifiedCatalog = isExpanded || activeView === 'elements';

  const unifiedCatalog = useMemo(
    () =>
      shouldComputeUnifiedCatalog
        ? buildUnifiedAdeCatalog({
            elementsCatalog: elementsCatalog || EMPTY_ARRAY,
            dbData: dbData || EMPTY_OBJ,
            folioRoster: liveFolioList
          })
        : EMPTY_ARRAY,
    [shouldComputeUnifiedCatalog, elementsCatalog, dbData, liveFolioList]
  );

  const { categoryCountsMap, propertySubCounts, metaphysicsSubCounts, personaSubCounts, unifiedTotalCount } = useMemo(() => {
    const counts = {};
    const pSub = {};
    const mSub = {};
    const perSub = {};
    for (const el of unifiedCatalog) {
      if (!el) continue;
      const t = normalizeElementType(el.type);
      counts[t] = (counts[t] || 0) + 1;
      if (t === 'Property') {
        const sub = el.propertySubcategory || inferPropertySubcategory(el);
        pSub[sub] = (pSub[sub] || 0) + 1;
      } else if (t === 'Metaphysics') {
        const sub = el.metaphysicsSubcategory || inferMetaphysicsSubcategory(el);
        mSub[sub] = (mSub[sub] || 0) + 1;
      } else if (t === 'Persona') {
        const track = el.personaSubcategory || (el.isFolioPersona ? 'folio' : el.dbmCategory === 'modular_characters' ? 'mcm' : 'story');
        perSub[track] = (perSub[track] || 0) + 1;
      }
    }
    return {
      categoryCountsMap: counts,
      propertySubCounts: pSub,
      metaphysicsSubCounts: mSub,
      personaSubCounts: perSub,
      unifiedTotalCount: unifiedCatalog.length
    };
  }, [unifiedCatalog]);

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
      id: 'brainstorm',
      label: 'Brainstorm',
      description: 'Dual-scope ideation & Guidance Gems directives for story scenarios and world elements',
      icon: Lightbulb,
      color: 'text-amber-400',
      activeCls: 'bg-amber-950/70 text-amber-200 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.15)]'
    },
    {
      id: 'write',
      label: 'Write & Author',
      description: 'Manuscript canvas with inline AI assistant & element drag-and-drop',
      icon: PenTool,
      color: 'text-cyan-400',
      activeCls: 'bg-cyan-950/80 text-cyan-200 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.15)]'
    },
    {
      id: 'elements',
      label: 'Elements',
      description: 'World elements palette with drag-and-drop tokens to story prose',
      icon: Layers,
      color: 'text-blue-400',
      activeCls: 'bg-blue-950/70 text-blue-200 border-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.15)]'
    },
    {
      id: 'graph',
      label: 'Asset Graph',
      description: 'Asset interconnection graph showing relationships between elements',
      icon: Network,
      color: 'text-emerald-400',
      activeCls: 'bg-emerald-950/70 text-emerald-200 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
    }
  ];

  const togglePin = (e) => {
    e?.stopPropagation?.();
    const next = !isPinned;
    AudioService.playTerminalBeep(next ? 1250 : 950, 0.02);
    setIsPinned(next);
    try {
      localStorage.setItem('tangent_ade_nav_pinned', String(next));
    } catch {}
  };

  const totalGalleryCount = elementsCount + mapsCount + modifiersCount;

  const hubItem = {
    id: 'mission_control',
    aliasIds: ['dashboard', 'mission-control', 'hub'],
    label: 'HUB',
    sublabel: 'Mission Control',
    description: 'Module Dashboard, Readiness Score, Package Import/Export & Telemetry',
    icon: Compass,
    colorTheme: 'cyan',
    onClick: () => {
      if (onSwitchView) onSwitchView('mission_control');
    }
  };

  const workspaceItems = [
    {
      id: 'scenarios',
      aliasIds: ['weaver', 'narrative', 'story'],
      label: 'WEAVER',
      sublabel: 'Story Weaver',
      description: 'Manuscript Drafting, Inline AI Assistant, Elements & Narrative Genesis',
      icon: BookOpen,
      colorTheme: 'cyan',
      onClick: () => {
        if (onSwitchView) onSwitchView('scenarios', 'write');
        else if (onSelectScenarioWorkspaceTab) onSelectScenarioWorkspaceTab('write');
      }
    },
    {
      id: 'elements',
      aliasIds: ['gallery', 'elements'],
      label: 'ELEMENT FORGE',
      sublabel: 'Story Elements',
      description: 'Story Asset & Elements Repository (Personas, Places, Property, Species, Lore & Metaphysics)',
      icon: Box,
      colorTheme: 'emerald',
      onClick: () => {
        if (onSwitchView) onSwitchView('elements');
      }
    },
    {
      id: 'dynamicStory',
      aliasIds: ['dynamic-story', 'dynamic_story', 'interactive', 'play'],
      label: 'DYNAMIC STORY',
      sublabel: 'Dynamic Story',
      description: 'Bicameral BASTION/AIME narrative engine with Sticky Elements, Scene Meters & Turn Branching',
      icon: Play,
      colorTheme: 'purple',
      onClick: () => {
        if (onSwitchView) onSwitchView('dynamicStory');
      }
    },
    {
      id: 'map',
      aliasIds: ['map-maker', 'mapmaker'],
      label: 'MAP',
      sublabel: 'Map Architect',
      description: 'Design Tactical Vector Grids, Line-of-Sight Walls & Smart Props',
      icon: MapIcon,
      colorTheme: 'cyan',
      onClick: () => {
        if (onSwitchView) onSwitchView('map');
      }
    },
    {
      id: 'stage',
      aliasIds: ['live-studio', 'ade-stage', 'vtt', 'live_director', 'stage_runtime', 'vtt_runtime'],
      label: 'STAGE',
      sublabel: 'The Stage VTT',
      description: 'Consolidate Story, Maps, Modifiers, Anchors, Triggers & Scripts into a VTT Package & Live Director',
      icon: Sparkles,
      colorTheme: 'purple',
      onClick: () => {
        if (onSwitchView) onSwitchView('stage', 'setup');
        else if (onSelectScenarioWorkspaceTab) onSelectScenarioWorkspaceTab('stage');
      }
    }
  ];

  const utilityItems = [
    {
      id: 'artist_hub',
      label: 'ARTIST HUB',
      sublabel: 'HI-FI INK Studio',
      description: 'Modular Image Prompt Studio (Canonical HI-FI INK Framework)',
      icon: Palette,
      colorTheme: 'purple',
      onClick: onOpenArtistHub
    },
    {
      id: 'cronicle',
      label: 'CRONICLE',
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
      sublabel: 'Publishing Spread',
      description: 'Print & Export Formatted PDF Story Spread',
      icon: Printer,
      colorTheme: 'cyan',
      onClick: onOpenPrintModal
    }
  ];

  const handleSelectWorkspace = (item) => {
    AudioService.playTerminalBeep(1150, 0.02);
    if (!isPinned) {
      setIsHovered(false);
      setHoveredItem(null);
    }
    closeMobileRail();
    if (item.onClick) {
      item.onClick();
      return;
    }
    if (onSwitchView) onSwitchView(item.id);
  };

  const handleSelectUtility = (item) => {
    AudioService.playTerminalBeep(1200, 0.03);
    if (!isPinned) {
      setIsHovered(false);
      setHoveredItem(null);
    }
    closeMobileRail();
    if (item.onClick) item.onClick();
  };

  return (
    <>
      {/* Mobile Off-Canvas Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-xs z-30 md:hidden transition-opacity"
          onClick={closeMobileRail}
        />
      )}

      {/* In-Flow Sizing Anchor (prevents center workspace layout shifts while hovering, reserves space when pinned or collapsed) */}
      <div
        className={`hidden md:block shrink-0 h-full pointer-events-none transition-all duration-200 ease-out ${
          isPinned ? 'w-56 sm:w-60' : 'w-14 sm:w-16'
        }`}
        aria-hidden="true"
      />

      <nav
        aria-label="ADE Studio Navigation Rail"
        onMouseEnter={() => {
          if (typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches) {
            setIsHovered(true);
          }
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          setHoveredItem(null);
        }}
        className={`absolute top-0 bottom-0 left-0 h-full bg-[#080c14]/98 backdrop-blur-xl border-r border-slate-800/90 flex flex-col justify-between py-2 px-1 select-none font-sans transition-all duration-200 ease-out ${
          isExpanded 
            ? 'w-56 sm:w-60 shadow-[12px_0_35px_rgba(0,0,0,0.85)] border-slate-700/80 z-40' 
            : 'w-14 sm:w-16 shadow-xl z-30'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Top Section: Workspaces */}
        <div className="flex flex-col items-stretch gap-0.5 sm:gap-1 w-full flex-1 min-h-0 overflow-y-auto no-scrollbar py-0.5">
          {/* Rail Brand Mini-Header with Pin Option */}
          <div
            className={`w-full flex items-center justify-between px-2.5 py-1 mb-1 border-b border-purple-500/20 shrink-0 transition-all duration-200 overflow-hidden ${
              isExpanded ? 'opacity-100 h-7' : 'opacity-0 h-0 p-0 mb-0 border-b-0 pointer-events-none'
            }`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-mono text-[10px] font-extrabold text-purple-400 uppercase tracking-widest truncate">
                ADE STUDIO
              </span>
              <span className="text-[8px] font-mono px-1.5 py-0.2 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300 font-bold">
                FOUNDRY
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wider hidden sm:inline">
                WORKSPACES
              </span>
              <button
                type="button"
                onClick={togglePin}
                className={`p-1 rounded-md transition-all cursor-pointer ${
                  isPinned
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 border border-transparent'
                }`}
                title={isPinned ? "Unpin Rail (Auto-collapse on exit)" : "Pin Rail (Lock open)"}
                aria-label={isPinned ? "Unpin Rail" : "Pin Rail"}
              >
                <Pin size={11} className={`transition-transform duration-200 ${isPinned ? 'rotate-45 text-purple-300' : 'text-slate-400 hover:text-slate-200'}`} />
              </button>
            </div>
          </div>

          {/* Mission Control (Hub) */}
          {(() => {
            const isActive = activeView === hubItem.id || (hubItem.aliasIds && hubItem.aliasIds.includes(activeView));
            const theme = THEMES[hubItem.colorTheme] || THEMES.cyan;
            const Icon = hubItem.icon;
            return (
              <button
                key={hubItem.id}
                type="button"
                onClick={() => handleSelectWorkspace(hubItem)}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setHoveredItem({ item: hubItem, theme, rect });
                }}
                onMouseLeave={() => setHoveredItem(null)}
                className={`group relative w-full h-8.5 sm:h-9 rounded-xl flex items-center transition-all cursor-pointer border shrink-0 ${
                  isExpanded ? 'px-2 justify-start' : 'px-1 justify-center'
                } ${
                  isActive
                    ? theme.activeBtn
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border-transparent hover:border-slate-800/80'
                }`}
                title={isExpanded ? undefined : `${hubItem.label} • ${hubItem.sublabel}`}
              >
                {isActive && (
                  <span className={`absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full ${theme.bar}`} />
                )}
                <div
                  className={`relative w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                    isActive ? theme.activeBox : theme.iconBox
                  }`}
                >
                  <Icon size={16} />
                </div>
                <div
                  className={`flex flex-col min-w-0 flex-1 text-left transition-all duration-200 overflow-hidden ${
                    isExpanded ? 'opacity-100 ml-2.5 max-w-[170px]' : 'opacity-0 max-w-0 pointer-events-none'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-wider truncate leading-tight ${
                      isActive ? theme.activeLabel : 'text-slate-200 group-hover:text-white'
                    }`}
                  >
                    {hubItem.label}
                  </span>
                  <span className="text-[9px] text-slate-400/80 truncate font-mono leading-tight mt-0.5">
                    {hubItem.sublabel}
                  </span>
                </div>
              </button>
            );
          })()}

          {/* Subtle Divider */}
          <div className="w-full h-px bg-slate-800/60 my-0.5 shrink-0" />

          {/* Primary Studio Workspaces aligned with Hub order (WEAVER, MAP, STAGE, ELEMENTS) */}
          {workspaceItems.map((item) => {
            const isDesktopOnly = item.id === 'map' || item.id === 'stage';
            const isActive = (() => {
              if (item.id === 'stage') {
                return activeView === 'stage' || activeView === 'vtt' || (activeView === 'scenarios' && activeScenarioWorkspaceTab === 'stage') || (item.aliasIds && item.aliasIds.includes(activeView));
              }
              if (item.id === 'scenarios') {
                return activeView === 'scenarios' && activeScenarioWorkspaceTab !== 'stage';
              }
              return activeView === item.id || (item.aliasIds && item.aliasIds.includes(activeView));
            })();
            const theme = THEMES[item.colorTheme] || THEMES.cyan;
            const Icon = item.icon;
            const isWeaverItem = item.id === 'scenarios';
            const isElementsItem = item.id === 'elements';

            return (
              <React.Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (isWeaverItem) {
                      setIsWeaverBranchesOpen(true);
                    }
                    if (isElementsItem) {
                      setIsElementsBranchesOpen(true);
                    }
                    handleSelectWorkspace(item);
                  }}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoveredItem({ item, theme, rect });
                  }}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`group relative w-full h-8.5 sm:h-9 rounded-xl flex items-center transition-all cursor-pointer border shrink-0 ${
                    isDesktopOnly ? 'hidden md:flex' : ''
                  } ${
                    isExpanded ? 'px-2 justify-start' : 'px-1 justify-center'
                  } ${
                    isActive
                      ? theme.activeBtn
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border-transparent hover:border-slate-800/80'
                  }`}
                  title={isExpanded ? undefined : `${item.label} • ${item.sublabel}`}
                >
                  {/* Active Left Indicator Bar */}
                  {isActive && (
                    <span className={`absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full ${theme.bar}`} />
                  )}

                  {/* Icon Container */}
                  <div
                    className={`relative w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                      isActive ? theme.activeBox : theme.iconBox
                    }`}
                  >
                    {typeof Icon === 'string' ? (
                      <span className="text-sm">{Icon}</span>
                    ) : (
                      <Icon size={16} />
                    )}
                  </div>

                  {/* Label to the Right */}
                  <div
                    className={`flex flex-col min-w-0 flex-1 text-left transition-all duration-200 overflow-hidden ${
                      isExpanded ? 'opacity-100 ml-2.5 max-w-[170px]' : 'opacity-0 max-w-0 pointer-events-none'
                    }`}
                  >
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
                            setIsWeaverBranchesOpen(prev => !prev);
                          }}
                          className="p-0.5 rounded hover:bg-slate-800/80 text-slate-400 hover:text-cyan-300 transition-colors"
                          title={isWeaverBranchesOpen ? "Collapse Weaver Modes" : "Expand Weaver Modes"}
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
                            setIsElementsBranchesOpen(prev => !prev);
                          }}
                          className="p-0.5 rounded hover:bg-slate-800/80 text-slate-400 hover:text-emerald-300 transition-colors"
                          title={isElementsBranchesOpen ? "Collapse Element Categories" : "Expand Element Categories"}
                        >
                          <ChevronDown size={11} className={`transition-transform duration-150 ${isElementsBranchesOpen ? '' : '-rotate-90'}`} />
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] text-slate-400/80 truncate font-mono leading-tight mt-0.5">
                      {item.sublabel}
                    </span>
                  </div>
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
                            if (!isPinned) {
                              setIsHovered(false);
                              setHoveredItem(null);
                            }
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
                          {/* Horizontal Tree Branch Connector Tick */}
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

                {/* Consolidated Element Type Branches under ELEMENT FORGE */}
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
                              if (!isPinned) {
                                setIsHovered(false);
                                setHoveredItem(null);
                              }
                              closeMobileRail();
                              if (isPropertyBranch && setActivePropertySubcategory) {
                                setActivePropertySubcategory('all');
                              }
                              if (isPersonaBranch && setActivePersonaSource) {
                                setActivePersonaSource('all');
                              }
                              if (isMetaphysicsBranch && setActiveMetaphysicsSubcategory) {
                                setActiveMetaphysicsSubcategory('all');
                              }
                              if (setStoreActiveElementType) {
                                setStoreActiveElementType(elType);
                              }
                              if (onSelectElementType) {
                                onSelectElementType(elType);
                              } else if (onSwitchView) {
                                onSwitchView('elements');
                              }
                            }}
                            onMouseEnter={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              setHoveredItem({
                                item: {
                                  label: elType,
                                  sublabel: `Element Forge • ${elType}`,
                                  description: isPropertyBranch
                                    ? 'Weaponry, Armoring, Augmentations, Gear, Mecha, Architecture & Technology consolidated from OmniCortex'
                                    : isPersonaBranch
                                    ? 'Persona Folio Roster, Modular Character Matrix (MCM) & Story Personas'
                                    : isMetaphysicsBranch
                                    ? 'Invocations, Metaphysical Disciplines, Special Abilities & Synthesis consolidated from OmniCortex'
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
                            {/* Horizontal Tree Branch Connector Tick */}
                            <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-2 h-px bg-emerald-500/30 pointer-events-none" />

                            <span className={`font-mono text-[10px] uppercase tracking-wider truncate ${isBranchActive ? 'font-bold' : 'font-medium'}`}>
                              {elType}
                            </span>
                            <div className="flex items-center gap-1 shrink-0">
                              {catCount > 0 && (
                                <span className={`text-[8px] font-mono px-1 py-0.2 rounded ${
                                  isBranchActive
                                    ? 'bg-black/40 text-emerald-300 border border-emerald-500/40'
                                    : 'bg-slate-900/80 text-slate-500 group-hover/branch:text-slate-300'
                                }`}>
                                  {catCount}
                                </span>
                              )}
                              {isBranchActive && <Check size={11} className="text-emerald-400 shrink-0" />}
                            </div>
                          </button>

                          {/* Expandable Property Subcategories when Property is active */}
                          {isPropertyBranch && isBranchActive && (
                            <div className="ml-3.5 pl-2 border-l border-amber-500/30 flex flex-col gap-0.5 my-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  AudioService.playTerminalBeep(1120, 0.02);
                                  if (setActivePropertySubcategory) setActivePropertySubcategory('all');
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
                                      if (setActivePropertySubcategory) setActivePropertySubcategory(sub.id);
                                      if (onSwitchView && !isActive) onSwitchView('elements');
                                    }}
                                    className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                                      isSubActive
                                        ? 'bg-amber-950/70 text-amber-300 font-bold border border-amber-500/40'
                                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                                    }`}
                                  >
                                    <span className="truncate">{sub.icon} {sub.shortLabel}</span>
                                    {subCount > 0 && (
                                      <span className="text-[8px] text-slate-500 ml-1">{subCount}</span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Expandable Metaphysics Subcategories when Metaphysics is active */}
                          {isMetaphysicsBranch && isBranchActive && (
                            <div className="ml-3.5 pl-2 border-l border-violet-500/30 flex flex-col gap-0.5 my-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  AudioService.playTerminalBeep(1120, 0.02);
                                  if (setActiveMetaphysicsSubcategory) setActiveMetaphysicsSubcategory('all');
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
                                      if (setActiveMetaphysicsSubcategory) setActiveMetaphysicsSubcategory(sub.id);
                                      if (onSwitchView && !isActive) onSwitchView('elements');
                                    }}
                                    className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                                      isSubActive
                                        ? 'bg-violet-950/70 text-violet-300 font-bold border border-violet-500/40'
                                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                                    }`}
                                  >
                                    <span className="truncate">{sub.icon} {sub.shortLabel}</span>
                                    {subCount > 0 && (
                                      <span className="text-[8px] text-slate-500 ml-1">{subCount}</span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Expandable Persona Sources when Persona is active */}
                          {isPersonaBranch && isBranchActive && (
                            <div className="ml-3.5 pl-2 border-l border-purple-500/30 flex flex-col gap-0.5 my-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  AudioService.playTerminalBeep(1120, 0.02);
                                  if (setActivePersonaSource) setActivePersonaSource('all');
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
                                      if (setActivePersonaSource) setActivePersonaSource(sub.id);
                                      if (onSwitchView && !isActive) onSwitchView('elements');
                                    }}
                                    className={`w-full py-0.5 px-1.5 rounded text-left font-mono text-[9px] uppercase tracking-wider flex items-center justify-between cursor-pointer transition-colors ${
                                      isSubActive
                                        ? 'bg-purple-950/70 text-purple-300 font-bold border border-purple-500/40'
                                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                                    }`}
                                  >
                                    <span className="truncate">{sub.icon} {sub.shortLabel}</span>
                                    {subCount > 0 && (
                                      <span className="text-[8px] text-slate-500 ml-1">{subCount}</span>
                                    )}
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
          })}

          {/* Section Divider */}
          <div className="w-full h-px bg-slate-800/60 my-0.5 shrink-0" />

          {/* Fast-Access Quick Modals Cluster */}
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
                className={`group relative w-full h-8 sm:h-8.5 rounded-xl flex items-center transition-all cursor-pointer border border-transparent hover:border-slate-800/80 hover:bg-slate-900/60 text-slate-400 hover:text-slate-100 shrink-0 ${
                  isExpanded ? 'px-2 justify-start' : 'px-1 justify-center'
                }`}
                title={isExpanded ? undefined : `${item.label} • ${item.sublabel}`}
              >
                <div
                  className={`relative w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-all ${theme.iconBox}`}
                >
                  {typeof Icon === 'string' ? (
                    <span className="text-xs">{Icon}</span>
                  ) : (
                    <Icon size={13} />
                  )}

                  {item.badgePulse && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 animate-soft-badge-glow shadow-[0_0_6px_#f59e0b]" />
                  )}
                </div>

                <div
                  className={`flex flex-col min-w-0 flex-1 text-left transition-all duration-200 overflow-hidden ${
                    isExpanded ? 'opacity-100 ml-2.5 max-w-[170px]' : 'opacity-0 max-w-0 pointer-events-none'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate leading-tight text-slate-300 group-hover:text-white">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[8.5px] text-slate-500 group-hover:text-slate-400 truncate font-mono leading-tight mt-0.5">
                    {item.sublabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Section: Outliner Toggle & Guide */}
        <div className="w-full flex flex-col items-center gap-1 pt-1.5 border-t border-slate-800/80 shrink-0">
          {/* Outliner Tree Toggle */}
          {activeView === 'scenarios' && onToggleTreeExpanded && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                if (!isPinned) {
                  setIsHovered(false);
                  setHoveredItem(null);
                }
                onToggleTreeExpanded();
              }}
              className={`w-full h-8 sm:h-8.5 rounded-xl flex items-center transition-all cursor-pointer border shrink-0 ${
                isExpanded ? 'px-2 justify-start' : 'px-1 justify-center'
              } ${
                isTreeExpanded
                  ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-300'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border-transparent'
              }`}
              title={isExpanded ? undefined : (isTreeExpanded ? 'Collapse Scenario Outliner ([)' : 'Expand Scenario Outliner ([)')}
            >
              <div className="w-7 h-7 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-center shrink-0">
                {isTreeExpanded ? (
                  <PanelLeftClose size={14} className="text-cyan-400" />
                ) : (
                  <PanelLeft size={14} className="text-slate-400" />
                )}
              </div>
              <div
                className={`flex flex-col min-w-0 flex-1 text-left transition-all duration-200 overflow-hidden ${
                  isExpanded ? 'opacity-100 ml-2.5 max-w-[170px]' : 'opacity-0 max-w-0 pointer-events-none'
                }`}
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate leading-tight text-cyan-300">
                  {isTreeExpanded ? 'TREE EXPANDED' : 'TREE COLLAPSED'}
                </span>
                <span className="text-[8.5px] text-slate-500 truncate font-mono leading-tight mt-0.5">
                  Outliner Panel ([)
                </span>
              </div>
            </button>
          )}

          {/* ADE Guide Manual */}
          {onOpenGuide && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1100, 0.02);
                if (!isPinned) {
                  setIsHovered(false);
                  setHoveredItem(null);
                }
                onOpenGuide();
              }}
              className={`w-full h-8 sm:h-8.5 rounded-xl flex items-center transition-all cursor-pointer border border-transparent hover:border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 shrink-0 ${
                isExpanded ? 'px-2 justify-start' : 'px-1 justify-center'
              }`}
              title={isExpanded ? undefined : "ADE User Guide & Manual"}
            >
              <div className="w-7 h-7 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-center shrink-0">
                <Compass size={14} className="text-slate-400" />
              </div>
              <div
                className={`flex flex-col min-w-0 flex-1 text-left transition-all duration-200 overflow-hidden ${
                  isExpanded ? 'opacity-100 ml-2.5 max-w-[170px]' : 'opacity-0 max-w-0 pointer-events-none'
                }`}
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate leading-tight text-slate-300">
                  ADE GUIDE
                </span>
                <span className="text-[8.5px] text-slate-500 truncate font-mono leading-tight mt-0.5">
                  Documentation & Manual
                </span>
              </div>
            </button>
          )}
        </div>

        {/* Floating Tooltip Portal */}
        {hoveredItem && (!isPinned && !isHovered || hoveredItem.item.description) && typeof document !== 'undefined' && createPortal(
          <div
            role="tooltip"
            className="fixed pointer-events-none px-2.5 py-1.5 rounded-lg bg-[#0c1017] border border-slate-700 text-slate-100 font-mono text-[11px] font-bold whitespace-nowrap shadow-2xl animate-in fade-in duration-100 hidden md:block select-none"
            style={{
              left: `${(isPinned || isHovered) ? Math.max(252, hoveredItem.rect.right + 12) : hoveredItem.rect.right + 10}px`,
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
