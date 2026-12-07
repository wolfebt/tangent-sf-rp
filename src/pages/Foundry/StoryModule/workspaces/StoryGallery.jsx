/**
 * @file StoryGallery.jsx
 * @description Master Story Gallery for ADE & VTT.
 * The central location where all story assets reside:
 * - Story Elements (Personas, Items, Factions, Lore, Handouts)
 * - Tactical Maps (Sectors, Arenas, Battlemaps)
 * - Temporary & Situational Modifiers (Metaphysic, Tech, Environmental, Tactical)
 *   sourced from persons, items, or locations within the gallery.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Box, 
  Map as MapIcon, 
  Sliders, 
  Plus, 
  Sparkles, 
  Trash2, 
  Play, 
  Cpu, 
  Shield, 
  Swords, 
  Flame, 
  Clock, 
  Eye, 
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Filter,
  CheckCircle2,
  LayoutGrid,
  List
} from 'lucide-react';
import ElementForge from '../../ElementForge/ElementForge';
import { normalizeElementType } from '../../ElementForge/elementSchemas';
import { useStory } from '../../../../context/CampaignContext';
import { useDBM } from '../../../../context/DBMContext';
import { useFolio } from '../../../../context/FolioContext';
import { buildUnifiedAdeCatalog } from '../../../../utils/cortexAdeAssetBridge';
import { useConfirm } from '../../../../context/ConfirmContext';
import { AudioService } from '../../../../services/audioService';
import { ModifierService, MODIFIER_PRESETS } from '../../../../services/modifierService';
import { useNavigate } from 'react-router-dom';

const EMPTY_ARRAY = [];
const EMPTY_OBJ = {};

export const StoryGallery = ({ onBackToStory, onOpenCompiler, activeElementType, onSelectElementType }) => {
  const navigate = useNavigate();
  const confirm = useConfirm();
  const { 
    universeState, 
    elementsCatalog, 
    mapsCatalog, 
    galleryModifiers = [],
    addGalleryModifier,
    updateGalleryModifier,
    deleteGalleryModifier,
    toggleGalleryModifier,
    setActiveMapId,
    deleteMap,
    deleteSavedMap,
    isStoryReadOnly = false
  } = useStory();

  const [activeTab, setActiveTab] = useState('elements'); // 'elements' | 'maps' | 'modifiers'

  useEffect(() => {
    if (activeElementType) {
      setActiveTab('elements');
    }
  }, [activeElementType]);
  const [modifierFilterCategory, setModifierFilterCategory] = useState('all');
  const [isNewModifierModalOpen, setIsNewModifierModalOpen] = useState(false);
  const [mapsViewMode, setMapsViewMode] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_gallery_maps_view_mode') || 'card';
    } catch {
      return 'card';
    }
  });
  const handleSetMapsViewMode = (mode) => {
    setMapsViewMode(mode);
    try {
      localStorage.setItem('tangent_ade_gallery_maps_view_mode', mode);
    } catch {}
  };
  const [modifiersViewMode, setModifiersViewMode] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_gallery_modifiers_view_mode') || 'card';
    } catch {
      return 'card';
    }
  });
  const handleSetModifiersViewMode = (mode) => {
    setModifiersViewMode(mode);
    try {
      localStorage.setItem('tangent_ade_gallery_modifiers_view_mode', mode);
    } catch {}
  };
  const [isModFilterOpen, setIsModFilterOpen] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_gallery_mod_filter_open') !== 'false';
    } catch {
      return true;
    }
  });
  const toggleModFilterOpen = () => {
    setIsModFilterOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('tangent_ade_gallery_mod_filter_open', String(next));
      } catch {}
      return next;
    });
  };

  useEffect(() => {
    if (!isNewModifierModalOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsNewModifierModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isNewModifierModalOpen]);

  // New Modifier Form State
  const [modName, setModName] = useState('');
  const [modCategory, setModCategory] = useState('metaphysic');
  const [modSourceType, setModSourceType] = useState('story');
  const [modSourceId, setModSourceId] = useState('');
  const [modSourceName, setModSourceName] = useState('');
  const [modDescription, setModDescription] = useState('');
  const [modIsTemporary, setModIsTemporary] = useState(false);
  const [modDurationRounds, setModDurationRounds] = useState(3);
  const [modTargetScope, setModTargetScope] = useState('all');
  const [modAttackMod, setModAttackMod] = useState(0);
  const [modDefenseMod, setModDefenseMod] = useState(0);
  const [modDamageMod, setModDamageMod] = useState(0);
  const [modMetaphysicMod, setModMetaphysicMod] = useState(0);
  const [modTechMod, setModTechMod] = useState(0);
  const [modSpeedMod, setModSpeedMod] = useState(0);
  const [modCustomRule, setModCustomRule] = useState('');

  // Combined Maps from universe and catalog
  const allMaps = useMemo(() => {
    const list = [...(universeState?.maps || []), ...(mapsCatalog || [])];
    const unique = new Map();
    list.forEach(m => {
      if (m && m.id && !unique.has(m.id)) unique.set(m.id, m);
    });
    return Array.from(unique.values());
  }, [universeState?.maps, mapsCatalog]);

  // Unified Cortex + Folio + MCM + Module Personas & Property for modifier derivation (only evaluated when Modifiers tab or modal is active)
  const { dbData = EMPTY_OBJ } = useDBM() || EMPTY_OBJ;
  const { roster: folioRoster = EMPTY_ARRAY, personaRoster = EMPTY_ARRAY, publicPersonas = EMPTY_ARRAY } = useFolio() || EMPTY_OBJ;
  const needsModifierSources = activeTab === 'modifiers' || isNewModifierModalOpen;
  const unifiedElements = useMemo(
    () =>
      needsModifierSources
        ? buildUnifiedAdeCatalog({
            elementsCatalog: elementsCatalog || EMPTY_ARRAY,
            dbData,
            folioRoster: Array.isArray(folioRoster) && folioRoster.length > 0 ? folioRoster : personaRoster,
            publicPersonas
          })
        : EMPTY_ARRAY,
    [needsModifierSources, elementsCatalog, dbData, folioRoster, personaRoster, publicPersonas]
  );

  const galleryPersonas = useMemo(() => {
    return unifiedElements.filter(e => normalizeElementType(e.type) === 'Persona');
  }, [unifiedElements]);

  const galleryItems = useMemo(() => {
    return unifiedElements.filter(e => normalizeElementType(e.type) === 'Property');
  }, [unifiedElements]);

  // Filtered Modifiers
  const filteredModifiers = useMemo(() => {
    if (modifierFilterCategory === 'all') return galleryModifiers;
    return galleryModifiers.filter(m => m.category === modifierFilterCategory);
  }, [galleryModifiers, modifierFilterCategory]);

  const handleDeleteMap = async (e, map) => {
    e.stopPropagation();
    if (isStoryReadOnly) return;
    const ok = await confirm({
      title: 'Delete Tactical Map',
      message: `Are you sure you want to delete "${map.title || map.name || 'Untitled Sector'}"?`,
      danger: true,
      confirmLabel: 'Delete Map'
    });
    if (ok) {
      AudioService.playTerminalBeep(500, 0.08);
      if (deleteMap) deleteMap(map.id);
      if (deleteSavedMap) deleteSavedMap(map.id);
    }
  };

  const handleApplyPreset = (preset) => {
    AudioService.playTerminalBeep(1200, 0.03);
    setModName(preset.name);
    setModCategory(preset.category);
    setModSourceType(preset.sourceType);
    setModDescription(preset.description);
    setModIsTemporary(preset.isTemporary);
    setModDurationRounds(preset.durationRounds || 3);
    setModTargetScope(preset.targetScope);
    setModAttackMod(preset.effects?.attackMod || 0);
    setModDefenseMod(preset.effects?.defenseMod || 0);
    setModDamageMod(preset.effects?.damageMod || 0);
    setModMetaphysicMod(preset.effects?.metaphysicMod || 0);
    setModTechMod(preset.effects?.techMod || 0);
    setModSpeedMod(preset.effects?.speedMod || 0);
    setModCustomRule(preset.effects?.customRuleText || '');
  };

  const handleSourceSelect = (type, id) => {
    setModSourceType(type);
    setModSourceId(id);
    if (type === 'person') {
      const p = galleryPersonas.find(e => e.id === id);
      if (p) {
        setModSourceName(p.fields?.['char-name'] || p.title || 'Operator');
        const derived = ModifierService.createModifierFromPerson(p);
        setModName(derived.name);
        setModCategory(derived.category);
        setModDescription(derived.description);
        setModAttackMod(derived.effects?.attackMod || 0);
        setModMetaphysicMod(derived.effects?.metaphysicMod || 0);
        setModTechMod(derived.effects?.techMod || 0);
      }
    } else if (type === 'item') {
      const itm = galleryItems.find(e => e.id === id);
      if (itm) {
        setModSourceName(itm.title || 'Device');
        const derived = ModifierService.createModifierFromItem(itm);
        setModName(derived.name);
        setModCategory(derived.category);
        setModDescription(derived.description);
        setModMetaphysicMod(derived.effects?.metaphysicMod || 0);
        setModDefenseMod(derived.effects?.defenseMod || 0);
      }
    } else if (type === 'location') {
      const loc = allMaps.find(m => m.id === id);
      if (loc) {
        setModSourceName(loc.title || 'Tactical Sector');
        const derived = ModifierService.createModifierFromLocation(loc);
        setModName(derived.name);
        setModCategory(derived.category);
        setModDescription(derived.description);
        setModAttackMod(derived.effects?.attackMod || 0);
      }
    }
  };

  const handleSaveModifier = (e) => {
    e.preventDefault();
    if (isStoryReadOnly || !modName.trim()) return;
    AudioService.playTerminalBeep(1400, 0.04);

    const newMod = ModifierService.createModifier({
      name: modName.trim(),
      category: modCategory,
      sourceType: modSourceType,
      sourceId: modSourceId || undefined,
      sourceName: modSourceName || undefined,
      description: modDescription.trim(),
      isTemporary: modIsTemporary,
      durationRounds: modIsTemporary ? parseInt(modDurationRounds, 10) || 3 : null,
      remainingRounds: modIsTemporary ? parseInt(modDurationRounds, 10) || 3 : null,
      targetScope: modTargetScope,
      isActive: true,
      effects: {
        attackMod: parseInt(modAttackMod, 10) || 0,
        defenseMod: parseInt(modDefenseMod, 10) || 0,
        damageMod: parseInt(modDamageMod, 10) || 0,
        metaphysicMod: parseInt(modMetaphysicMod, 10) || 0,
        techMod: parseInt(modTechMod, 10) || 0,
        speedMod: parseInt(modSpeedMod, 10) || 0,
        customRuleText: modCustomRule.trim()
      }
    });

    addGalleryModifier(newMod);
    setIsNewModifierModalOpen(false);

    // Reset form
    setModName('');
    setModDescription('');
    setModAttackMod(0);
    setModDefenseMod(0);
    setModMetaphysicMod(0);
    setModTechMod(0);
    setModCustomRule('');
  };

  const getCategoryBadge = (cat) => {
    switch (cat) {
      case 'metaphysic':
        return 'bg-purple-950/80 text-purple-300 border-purple-500/50';
      case 'tech':
        return 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50';
      case 'environmental':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50';
      case 'tactical':
        return 'bg-amber-950/80 text-amber-300 border-amber-500/50';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="flex-1 min-w-0 h-full flex flex-col tangent-grid-bg text-slate-200 select-none font-sans overflow-hidden">
      {/* Top Gallery Header Bar */}
      <header className="h-12 shrink-0 bg-[#0a0f18]/95 border-b border-slate-800 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <Box size={16} />
          </div>
          <div>
            <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-emerald-300 flex items-center gap-2">
              <span>ELEMENT FORGE</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                Story Asset Repository
              </span>
            </h2>
          </div>
        </div>

        {/* Pillar Switcher Tabs: Elements | Maps | Modifiers */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1100, 0.02);
              setActiveTab('elements');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'elements'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Box size={12} />
            <span>Element Forge</span>
          </button>

          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1100, 0.02);
              setActiveTab('maps');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'maps'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MapIcon size={12} />
            <span>Tactical Maps</span>
          </button>

          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1100, 0.02);
              setActiveTab('modifiers');
            }}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'modifiers'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders size={12} />
            <span>Situational Modifiers</span>
          </button>
        </div>

        {/* Compiler Action Trigger */}
        <div className="flex items-center gap-2">
          {onOpenCompiler && (
            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1200, 0.03);
                onOpenCompiler();
              }}
              className="px-3 py-1 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-slate-950 font-mono text-xs font-bold uppercase rounded-lg shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              title="Compile completed Gallery into a VTT Module package"
            >
              <Cpu size={13} />
              <span>Compile VTT Module</span>
            </button>
          )}

          {onBackToStory && (
            <button
              type="button"
              onClick={onBackToStory}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-mono text-xs rounded-lg transition-colors cursor-pointer"
            >
              Story ❯
            </button>
          )}
        </div>
      </header>

      {/* Main View Area */}
      <div className="flex-1 min-h-0 w-full overflow-hidden">
        {/* TAB 1: STORY ELEMENTS (ElementForge full view) */}
        {activeTab === 'elements' && (
          <ElementForge
            onBackToStory={onBackToStory}
            activeType={activeElementType}
            onSelectType={onSelectElementType}
            hideSidebar
          />
        )}

        {/* TAB 2: TACTICAL MAPS */}
        {activeTab === 'maps' && (
          <div className="w-full h-full p-4 md:p-6 overflow-y-auto font-mono text-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                  Gallery Maps & Encounter Sectors
                </h3>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                  Tactical sectors, battlemaps, and encounter zones compiled into the story module.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSetMapsViewMode('card')}
                    aria-pressed={mapsViewMode === 'card'}
                    aria-label="Card View"
                    title="Card Grid View"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      mapsViewMode === 'card'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <LayoutGrid size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetMapsViewMode('list')}
                    aria-pressed={mapsViewMode === 'list'}
                    aria-label="List View"
                    title="List View"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      mapsViewMode === 'list'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <List size={14} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/foundry/map')}
                  className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={13} />
                  <span>New Map Maker Canvas</span>
                </button>
              </div>
            </div>

            {allMaps.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-400 space-y-2">
                <p className="text-sm">No tactical maps created yet in this story gallery.</p>
                <button
                  type="button"
                  onClick={() => navigate('/foundry/map')}
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl"
                >
                  Launch Map Maker
                </button>
              </div>
            ) : mapsViewMode === 'list' ? (
              <div className="bg-[#121722]/90 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs text-slate-300">
                    <thead className="bg-slate-950/80 border-b border-slate-800 text-[10px] uppercase text-slate-400 tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Map Name</th>
                        <th className="py-3 px-4">Grid</th>
                        <th className="py-3 px-4">Description</th>
                        <th className="py-3 px-4">Metrics</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {allMaps.map((map) => (
                        <tr key={map.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-4 font-bold text-cyan-200 min-w-[160px]">
                            <span className="break-words whitespace-normal leading-snug">
                              {map.title || map.name || 'Untitled Sector'}
                            </span>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                              {map.gridType || 'Hex'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-400 font-sans max-w-sm">
                            <div className="line-clamp-1">{map.description || 'Tactical combat sector ready for VTT deployment.'}</div>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap text-[10px] text-slate-400">
                            {(map.tokens || []).length} tokens • {(map.walls || []).length} walls • {(map.objects || []).filter(o => o.isTrap || o.type === 'hazard').length} traps
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  AudioService.playTerminalBeep(1200, 0.02);
                                  setActiveMapId(map.id);
                                  navigate(`/foundry/map-maker?mapId=${map.id}`);
                                }}
                                className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer text-[11px]"
                              >
                                <ExternalLink size={11} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                disabled={isStoryReadOnly}
                                onClick={(e) => handleDeleteMap(e, map)}
                                className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                title="Delete Tactical Map"
                              >
                                <Trash2 size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  AudioService.playTerminalBeep(1300, 0.03);
                                  setActiveMapId(map.id);
                                  navigate(`/stage?mapId=${map.id}`);
                                }}
                                className="px-2.5 py-1 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/40 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer text-[11px]"
                              >
                                <Play size={11} />
                                <span>Stage VTT</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {allMaps.map((map) => (
                  <div
                    key={map.id}
                    className="p-4 bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 rounded-2xl transition-all space-y-3 flex flex-col justify-between group"
                  >
                    <div>
                      <h4 className="font-bold text-sm text-cyan-200 group-hover:text-cyan-300 break-words leading-snug">
                        {map.title || map.name || 'Untitled Sector'}
                      </h4>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                          {map.gridType || 'Hex'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-sans mt-2 line-clamp-2">
                        {map.description || 'Tactical combat sector ready for VTT deployment.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800/80 text-[10px] text-slate-400 text-center">
                      <div>
                        <span className="block text-slate-500">Tokens</span>
                        <span className="font-bold text-slate-200">{(map.tokens || []).length}</span>
                      </div>
                      <div>
                        <span className="block text-slate-500">Walls</span>
                        <span className="font-bold text-slate-200">{(map.walls || []).length}</span>
                      </div>
                      <div>
                        <span className="block text-slate-500">Traps</span>
                        <span className="font-bold text-slate-200">{(map.objects || []).filter(o => o.isTrap || o.type === 'hazard').length}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            AudioService.playTerminalBeep(1200, 0.02);
                            setActiveMapId(map.id);
                            navigate(`/foundry/map-maker?mapId=${map.id}`);
                          }}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white rounded-lg transition-colors flex items-center gap-1 cursor-pointer text-[11px]"
                        >
                          <ExternalLink size={11} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={isStoryReadOnly}
                          onClick={(e) => handleDeleteMap(e, map)}
                          className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          title="Delete Tactical Map"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          AudioService.playTerminalBeep(1300, 0.03);
                          setActiveMapId(map.id);
                          navigate(`/stage?mapId=${map.id}`);
                        }}
                        className="px-3 py-1 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-300 border border-cyan-500/40 rounded-lg transition-colors flex items-center gap-1 cursor-pointer text-[11px]"
                      >
                        <Play size={11} />
                        <span>Stage VTT</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SITUATIONAL & TEMPORARY MODIFIERS */}
        {activeTab === 'modifiers' && (
          <div
            className="w-full h-full p-4 md:p-6 overflow-y-auto font-mono text-xs space-y-4"
            data-testid="gallery-modifiers-scroll"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 flex items-center gap-2">
                  <span>Story Gallery Situational Modifiers</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/40">
                    Live Rules Engine
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                  Temporary and situational modifiers (metaphysic, tech, environmental, tactical) derived from persons, items, or locations.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSetModifiersViewMode('card')}
                    aria-pressed={modifiersViewMode === 'card'}
                    aria-label="Card View"
                    title="Card Grid View"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      modifiersViewMode === 'card'
                        ? 'bg-purple-950 text-purple-300 border border-purple-500/40'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <LayoutGrid size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetModifiersViewMode('list')}
                    aria-pressed={modifiersViewMode === 'list'}
                    aria-label="List View"
                    title="List View"
                    className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                      modifiersViewMode === 'list'
                        ? 'bg-purple-950 text-purple-300 border border-purple-500/40'
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <List size={14} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isStoryReadOnly}
                  onClick={() => {
                    if (isStoryReadOnly) return;
                    AudioService.playTerminalBeep(1200, 0.03);
                    setIsNewModifierModalOpen(true);
                  }}
                  className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus size={13} />
                  <span>Add Modifier</span>
                </button>
              </div>
            </div>

            {/* Collapsible Modifier Category Filter Block inside scroll container */}
            <search aria-label="Modifier category filters" className="rounded-xl bg-slate-900/60 border border-slate-800/80 font-mono text-[11px]">
              <button
                type="button"
                onClick={toggleModFilterOpen}
                aria-expanded={isModFilterOpen}
                aria-controls="gallery-mod-filter-panel"
                className="w-full flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-left cursor-pointer hover:bg-slate-800/30 rounded-xl transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <ChevronDown
                    size={13}
                    aria-hidden="true"
                    className={`text-purple-300 transition-transform duration-150 shrink-0 ${isModFilterOpen ? '' : '-rotate-90'}`}
                  />
                  <span className="text-slate-400 uppercase font-bold text-[10px]">Category Filter:</span>
                  {!isModFilterOpen && (
                    <span className="px-2 py-0.5 rounded-md bg-purple-950/80 border border-purple-500/50 text-purple-200 uppercase font-bold text-[10px]">
                      {modifierFilterCategory}
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-slate-400">
                  {filteredModifiers.length} modifier{filteredModifiers.length === 1 ? '' : 's'}
                </span>
              </button>

              {isModFilterOpen && (
                <div id="gallery-mod-filter-panel" className="flex flex-wrap items-center gap-1.5 px-3.5 pb-2.5 pt-0.5">
                  {['all', 'metaphysic', 'tech', 'environmental', 'tactical'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setModifierFilterCategory(cat)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold transition-all cursor-pointer border ${
                        modifierFilterCategory === cat
                          ? 'bg-purple-600/30 text-purple-200 border-purple-500/50'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </search>

            {/* Modifiers List */}
            {filteredModifiers.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/40 border border-slate-800 rounded-2xl text-slate-400 space-y-3">
                <Sliders size={28} className="mx-auto text-purple-400/50" />
                <p className="text-sm">No situational modifiers active in this category.</p>
                <p className="text-[11px] text-slate-500 font-sans max-w-md mx-auto">
                  Add modifiers to define metaphysic surges, EMP fallout, zero-G recoil, or auras generated by key personas and items in the gallery.
                </p>
                <button
                  type="button"
                  disabled={isStoryReadOnly}
                  onClick={() => !isStoryReadOnly && setIsNewModifierModalOpen(true)}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Create First Modifier
                </button>
              </div>
            ) : modifiersViewMode === 'list' ? (
              <div className="bg-[#121722]/90 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs text-slate-300">
                    <thead className="bg-slate-950/80 border-b border-slate-800 text-[10px] uppercase text-slate-400 tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Modifier Name</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Effects</th>
                        <th className="py-3 px-4">Scope</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredModifiers.map((mod) => (
                        <tr key={mod.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-100 min-w-[160px]">
                            <span className="break-words whitespace-normal leading-snug">{mod.name}</span>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold border ${getCategoryBadge(mod.category)}`}>
                              {mod.category}
                            </span>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <button
                              type="button"
                              disabled={isStoryReadOnly}
                              onClick={() => {
                                if (isStoryReadOnly) return;
                                AudioService.playTerminalBeep(1100, 0.02);
                                toggleGalleryModifier(mod.id);
                              }}
                              className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold cursor-pointer transition-colors ${
                                mod.isActive
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                                  : 'bg-slate-800 text-slate-500 border border-slate-700'
                              }`}
                            >
                              {mod.isActive ? 'Active' : 'Muted'}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-[11px] text-slate-400 font-sans max-w-sm">
                            <div className="line-clamp-1">{mod.description || mod.effects?.customRuleText || '—'}</div>
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap text-[10px] text-slate-400 uppercase">
                            {mod.targetScope?.toUpperCase?.() || 'ALL'}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              disabled={isStoryReadOnly}
                              onClick={() => {
                                if (isStoryReadOnly) return;
                                AudioService.playTerminalBeep(900, 0.03);
                                deleteGalleryModifier(mod.id);
                              }}
                              className="p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer disabled:opacity-40"
                              title="Delete Modifier"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredModifiers.map((mod) => (
                  <div
                    key={mod.id}
                    className={`p-4 rounded-2xl border transition-all space-y-3 flex flex-col justify-between ${
                      mod.isActive
                        ? 'bg-slate-900/90 border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                        : 'bg-slate-950/60 border-slate-800/80 opacity-60'
                    }`}
                  >
                    <div className="space-y-2">
                      <h4 className="font-bold text-sm text-slate-100 break-words leading-snug">
                        {mod.name}
                      </h4>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold border ${getCategoryBadge(mod.category)}`}>
                          {mod.category}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {mod.isTemporary && (
                            <span className="text-[10px] text-amber-400 flex items-center gap-1">
                              <Clock size={10} />
                              <span>{mod.remainingRounds} rds</span>
                            </span>
                          )}

                          <button
                            type="button"
                            disabled={isStoryReadOnly}
                            onClick={() => {
                              if (isStoryReadOnly) return;
                              AudioService.playTerminalBeep(1100, 0.02);
                              toggleGalleryModifier(mod.id);
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold cursor-pointer transition-colors ${
                              mod.isActive
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                                : 'bg-slate-800 text-slate-500 border border-slate-700'
                            }`}
                          >
                            {mod.isActive ? 'Active' : 'Muted'}
                          </button>
                        </div>
                      </div>

                      {mod.sourceName && (
                        <div className="text-[10px] text-slate-400">
                          Source: <span className="text-purple-300 font-bold">{mod.sourceName}</span> ({mod.sourceType})
                        </div>
                      )}

                      <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
                        {mod.description}
                      </p>
                    </div>

                    {/* Numerical Effects Summary Strip */}
                    <div className="p-2 bg-slate-950/80 border border-slate-800 rounded-xl space-y-1 text-[10px]">
                      <div className="flex flex-wrap gap-2 text-slate-300">
                        {mod.effects?.attackMod !== 0 && (
                          <span className={mod.effects.attackMod > 0 ? 'text-emerald-400' : 'text-rose-400'}>
                            {mod.effects.attackMod > 0 ? `+${mod.effects.attackMod}` : mod.effects.attackMod} ATK
                          </span>
                        )}
                        {mod.effects?.defenseMod !== 0 && (
                          <span className={mod.effects.defenseMod > 0 ? 'text-cyan-400' : 'text-amber-400'}>
                            {mod.effects.defenseMod > 0 ? `+${mod.effects.defenseMod}` : mod.effects.defenseMod} DEF
                          </span>
                        )}
                        {mod.effects?.metaphysicMod !== 0 && (
                          <span className={mod.effects.metaphysicMod > 0 ? 'text-purple-400' : 'text-rose-400'}>
                            {mod.effects.metaphysicMod > 0 ? `+${mod.effects.metaphysicMod}` : mod.effects.metaphysicMod} Metaphysic
                          </span>
                        )}
                        {mod.effects?.techMod !== 0 && (
                          <span className={mod.effects.techMod > 0 ? 'text-cyan-400' : 'text-rose-400'}>
                            {mod.effects.techMod > 0 ? `+${mod.effects.techMod}` : mod.effects.techMod} Tech
                          </span>
                        )}
                        {mod.effects?.damageMod !== 0 && (
                          <span className="text-amber-300">
                            +{mod.effects.damageMod} DMG
                          </span>
                        )}
                      </div>

                      {mod.effects?.customRuleText && (
                        <p className="text-[9px] text-slate-400 font-sans italic border-t border-slate-800/60 pt-1">
                          {mod.effects.customRuleText}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-1 text-[10px]">
                      <span className="text-slate-500">Scope: {mod.targetScope.toUpperCase()}</span>

                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={() => {
                          if (isStoryReadOnly) return;
                          AudioService.playTerminalBeep(900, 0.03);
                          deleteGalleryModifier(mod.id);
                        }}
                        className="p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                        title="Delete Modifier"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* CREATE MODIFIER MODAL */}
      {isNewModifierModalOpen && (
        <div
          onClick={() => setIsNewModifierModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Add Story Gallery Situational Modifier"
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b0f19] border border-purple-500/50 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col text-slate-200 overflow-hidden font-mono text-xs"
          >
            <div className="px-5 py-3.5 bg-gradient-to-r from-purple-950/80 via-slate-900 to-slate-900 border-b border-purple-500/40 flex items-center justify-between">
              <h3 className="font-bold text-xs uppercase tracking-wider text-purple-300 flex items-center gap-2">
                <Sliders size={14} />
                <span>Add Story Gallery Situational Modifier</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsNewModifierModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveModifier} className="p-5 overflow-y-auto space-y-4 flex-1">
              {/* Presets Quick Pick */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">
                  Quick Presets
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {MODIFIER_PRESETS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleApplyPreset(p)}
                      className="px-2.5 py-1 bg-slate-900 hover:bg-purple-950/60 border border-slate-700/80 hover:border-purple-500/50 rounded-lg text-[10px] text-slate-300 hover:text-purple-200 transition-colors cursor-pointer"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Derive from Gallery Source */}
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
                <label className="text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1.5">
                  <Sparkles size={11} />
                  <span>Derive From Story's Gallery</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Person / Operator</label>
                    <select
                      onChange={(e) => handleSourceSelect('person', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-xs text-slate-200"
                    >
                      <option value="">Select Persona...</option>
                      {galleryPersonas.map((p) => (
                        <option key={p.id} value={p.id}>{p.fields?.['char-name'] || p.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Property / Gear / Tech</label>
                    <select
                      onChange={(e) => handleSourceSelect('item', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-xs text-slate-200"
                    >
                      <option value="">Select Property...</option>
                      {galleryItems.map((itm) => (
                        <option key={itm.id} value={itm.id}>{itm.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Location / Map Sector</label>
                    <select
                      onChange={(e) => handleSourceSelect('location', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-xs text-slate-200"
                    >
                      <option value="">Select Map...</option>
                      {allMaps.map((m) => (
                        <option key={m.id} value={m.id}>{m.title || m.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Basic Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Modifier Name
                  </label>
                  <input
                    type="text"
                    value={modName}
                    onChange={(e) => setModName(e.target.value)}
                    required
                    placeholder="e.g. Null-Field Matrix"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                    Category
                  </label>
                  <select
                    value={modCategory}
                    onChange={(e) => setModCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs text-slate-100"
                  >
                    <option value="metaphysic">Metaphysic</option>
                    <option value="tech">Tech</option>
                    <option value="environmental">Environmental</option>
                    <option value="tactical">Tactical</option>
                    <option value="status">Status / Condition</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                  Description
                </label>
                <textarea
                  value={modDescription}
                  onChange={(e) => setModDescription(e.target.value)}
                  rows={2}
                  placeholder="Explain why this modifier applies and what sensory/mechanical effects occur..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs text-slate-100"
                />
              </div>

              {/* Temporary / Round Settings */}
              <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isTemporary"
                    checked={modIsTemporary}
                    onChange={(e) => setModIsTemporary(e.target.checked)}
                    className="accent-purple-500 rounded cursor-pointer"
                  />
                  <label htmlFor="isTemporary" className="text-xs text-slate-200 cursor-pointer">
                    Temporary Modifier (Round-based)
                  </label>
                </div>

                {modIsTemporary && (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-400">Duration (Rounds):</span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={modDurationRounds}
                      onChange={(e) => setModDurationRounds(e.target.value)}
                      className="w-16 bg-slate-950 border border-slate-700 rounded p-1 text-center text-xs text-purple-300"
                    />
                  </div>
                )}
              </div>

              {/* Numerical Modifiers Grid */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400">
                  Rules Adjustments
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Attack Mod</label>
                    <input
                      type="number"
                      value={modAttackMod}
                      onChange={(e) => setModAttackMod(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-center text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Defense Mod</label>
                    <input
                      type="number"
                      value={modDefenseMod}
                      onChange={(e) => setModDefenseMod(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-center text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Metaphysic</label>
                    <input
                      type="number"
                      value={modMetaphysicMod}
                      onChange={(e) => setModMetaphysicMod(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-center text-xs text-purple-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Tech Mod</label>
                    <input
                      type="number"
                      value={modTechMod}
                      onChange={(e) => setModTechMod(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-center text-xs text-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-slate-500 mb-0.5">Damage Mod</label>
                    <input
                      type="number"
                      value={modDamageMod}
                      onChange={(e) => setModDamageMod(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded p-1.5 text-center text-xs text-amber-400"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">
                  Custom Rules Text
                </label>
                <input
                  type="text"
                  value={modCustomRule}
                  onChange={(e) => setModCustomRule(e.target.value)}
                  placeholder="e.g. Invocations suffer -4 penalty within 30ft."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs text-slate-100"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewModifierModalOpen(false)}
                  className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl shadow-lg"
                >
                  Save to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoryGallery;
