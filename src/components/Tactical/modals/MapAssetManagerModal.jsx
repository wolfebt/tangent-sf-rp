import React, { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { LayoutGrid, List } from 'lucide-react';
import { MAP_TYPES, PENCIL_COLORS } from '../constants/MapConstants';
import { getTerrainsForScale, getObjectsForScale, getCategoriesForScale } from '../constants/MapAssetCatalog';
import { TERRAIN_TEXTURE_PATTERNS, PRESET_OBJECT_SPRITES } from '../constants/MapTextures';
import AssetDrawingStudio from '../studios/AssetDrawingStudio';
import {
  HIFI_CHROMA_TILE_PRESETS,
  TILE_FAMILY_METADATA,
  synthesizeTileDataUrl
} from '../../../engine/assets/MicroTileSynthesizer';
import { synthesizeTileRecipeFromPrompt } from '../../../services/tileAiRecipeService';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { showToast } from '../../../context/ToastContext';
import { uploadAdeImageAsset } from '../../../services/adeMediaStorageService';
import { auth } from '../../../firebase';

const OBJECT_SHAPES = [
  { id: 'circle', label: 'Circle' },
  { id: 'rect', label: 'Rectangle' },
  { id: 'hexagon', label: 'Hexagon' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'star', label: 'Star' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'line', label: 'Line / Beam' }
];

export default function MapAssetManagerModal({
  isOpen,
  onClose,
  customAssets = { terrains: [], objects: [] },
  onAddCustomTerrain,
  onUpdateCustomTerrain,
  onDeleteCustomTerrain,
  onAddCustomObject,
  onUpdateCustomObject,
  onDeleteCustomObject,
  currentScale = 'Planetary'
}) {
  const [activeTab, setActiveTab] = useState('terrains'); // 'terrains' | 'objects'
  const [editorSubTab, setEditorSubTab] = useState('attributes'); // 'attributes' | 'studio'
  const [filterSource, setFilterSource] = useState('All'); // 'All' | 'Preset' | 'Custom'
  const [filterScale, setFilterScale] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_map_asset_modal_view_mode') || 'card';
    } catch {
      return 'card';
    }
  });
  const handleSetViewMode = (mode) => {
    setViewMode(mode);
    try {
      localStorage.setItem('tangent_ade_map_asset_modal_view_mode', mode);
    } catch {}
  };

  const bulkFileInputRef = useRef(null);
  const singleFileInputRef = useRef(null);

  // Selected asset for editing/viewing (null = creation mode)
  const [editingAsset, setEditingAsset] = useState(null);
  const [isEditingCustom, setIsEditingCustom] = useState(false);
  const [quickSynthPrompt, setQuickSynthPrompt] = useState('');
  const [isQuickSynthLoading, setIsQuickSynthLoading] = useState(false);

  // Form State - Terrain
  const [terrainForm, setTerrainForm] = useState({
    id: '',
    label: '',
    scale: 'Planetary',
    color: '#06b6d4',
    strokeWidth: 40,
    desc: '',
    engineProps: '',
    textureUrl: ''
  });

  // Form State - Object
  const [objectForm, setObjectForm] = useState({
    id: '',
    label: '',
    scale: 'Planetary',
    category: 'Custom',
    shape: 'circle',
    color: '#38bdf8',
    radius: 30,
    width: 40,
    height: 40,
    desc: '',
    hazard: '',
    engineProps: '',
    scaleTarget: '',
    imageUrl: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFilterScale(currentScale || 'Planetary');
      resetToNewForm('terrains', currentScale || 'Planetary');
      setEditorSubTab('attributes');
    }
  }, [isOpen, currentScale]);

  const resetToNewForm = (type = activeTab, scale = filterScale) => {
    setEditingAsset(null);
    setIsEditingCustom(false);

    const targetScale = scale === 'All' ? 'Planetary' : scale;

    if (type === 'terrains') {
      setTerrainForm({
        id: `custom_terrain_${uuidv4().substring(0, 8)}`,
        label: '',
        scale: targetScale,
        color: '#06b6d4',
        strokeWidth: 40,
        desc: '',
        engineProps: '',
        textureUrl: ''
      });
    } else {
      setObjectForm({
        id: `custom_object_${uuidv4().substring(0, 8)}`,
        label: '',
        scale: targetScale,
        category: 'Custom',
        shape: 'circle',
        color: '#38bdf8',
        radius: 30,
        width: 40,
        height: 40,
        desc: '',
        hazard: '',
        engineProps: '',
        scaleTarget: '',
        imageUrl: ''
      });
    }
  };

  if (!isOpen) return null;

  const allTerrains = getTerrainsForScale(filterScale, customAssets.terrains || []);
  const allCategories = getCategoriesForScale(filterScale, customAssets.objects || []);
  const allObjects = getObjectsForScale(filterScale, filterCategory, customAssets.objects || []);

  const filteredTerrains = allTerrains.filter(t => {
    if (filterSource === 'Preset' && t.isCustom) return false;
    if (filterSource === 'Custom' && !t.isCustom) return false;
    if (searchQuery && !t.label?.toLowerCase().includes(searchQuery.toLowerCase()) && !t.desc?.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const filteredObjects = allObjects.filter(o => {
    if (filterSource === 'Preset' && o.isCustom) return false;
    if (filterSource === 'Custom' && !o.isCustom) return false;
    if (searchQuery && !o.label?.toLowerCase().includes(searchQuery.toLowerCase()) && !o.desc?.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleSelectAssetForEdit = (asset, kind) => {
    setEditingAsset(asset);
    setIsEditingCustom(!!asset.isCustom);

    if (kind === 'terrains') {
      setTerrainForm({
        id: asset.isCustom ? asset.id : `custom_${asset.id}_${uuidv4().substring(0, 4)}`,
        label: asset.isCustom ? asset.label : `${asset.label} (Custom)`,
        scale: asset.scale || (filterScale === 'All' ? 'Planetary' : filterScale),
        color: asset.color || '#06b6d4',
        strokeWidth: asset.strokeWidth || 40,
        desc: asset.desc || '',
        engineProps: asset.engineProps || '',
        textureUrl: asset.textureUrl || ''
      });
    } else {
      setObjectForm({
        id: asset.isCustom ? asset.id : `custom_${asset.id}_${uuidv4().substring(0, 4)}`,
        label: asset.isCustom ? asset.label : `${asset.label} (Custom)`,
        scale: asset.scale || (filterScale === 'All' ? 'Planetary' : filterScale),
        category: asset.category || 'Custom',
        shape: asset.shape || 'circle',
        color: asset.color || '#38bdf8',
        radius: asset.radius || 30,
        width: asset.width || 40,
        height: asset.height || 40,
        desc: asset.desc || '',
        hazard: asset.hazard || '',
        engineProps: asset.engineProps || '',
        scaleTarget: asset.scaleTarget || '',
        imageUrl: asset.imageUrl || ''
      });
    }
  };

  // Single File Upload (offloads to Firebase Storage when online, compact WebP/PNG data URL offline)
  const handleSingleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const uploaded = await uploadAdeImageAsset(file, {
        userId: auth?.currentUser?.uid,
        assetCategory: activeTab === 'terrains' ? 'maps' : 'tokens',
        fileName: file.name
      });
      if (uploaded.warning) {
        showToast({ type: 'info', text: uploaded.warning });
      }
      if (activeTab === 'terrains') {
        setTerrainForm(prev => ({ ...prev, textureUrl: uploaded.url }));
      } else {
        setObjectForm(prev => ({ ...prev, imageUrl: uploaded.url }));
      }
    } catch (err) {
      showToast({ type: 'error', text: err?.message || 'Failed to import asset image.' });
    }
  };

  // Bulk Multi-File Upload
  const handleBulkFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    let importedCount = 0;
    const uid = auth?.currentUser?.uid;
    const targetCat = activeTab === 'terrains' ? 'maps' : 'tokens';

    await Promise.all(
      files.map(async (file) => {
        try {
          const uploaded = await uploadAdeImageAsset(file, {
            userId: uid,
            assetCategory: targetCat,
            fileName: file.name
          });
          const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
          const targetScale = filterScale === 'All' ? 'Planetary' : filterScale;

          if (activeTab === 'terrains') {
            onAddCustomTerrain?.({
              id: `custom_terrain_${uuidv4().substring(0, 8)}`,
              label: cleanName,
              scale: targetScale,
              color: '#06b6d4',
              strokeWidth: 40,
              desc: `Imported texture asset from ${file.name}`,
              engineProps: '',
              textureUrl: uploaded.url,
              storagePath: uploaded.storagePath || null,
              isCustom: true
            });
          } else {
            onAddCustomObject?.({
              id: `custom_object_${uuidv4().substring(0, 8)}`,
              label: cleanName,
              scale: targetScale,
              category: filterCategory === 'All' ? 'Imported' : filterCategory,
              shape: 'circle',
              color: '#38bdf8',
              radius: 30,
              width: 40,
              height: 40,
              desc: `Imported image sprite from ${file.name}`,
              hazard: '',
              engineProps: '',
              scaleTarget: '',
              imageUrl: uploaded.url,
              storagePath: uploaded.storagePath || null,
              isCustom: true
            });
          }
          importedCount += 1;
        } catch (err) {
          showToast({ type: 'error', text: `Skipped "${file.name}": ${err?.message || 'Invalid image'}` });
        }
      })
    );

    if (importedCount > 0) {
      showToast({ type: 'success', text: `Successfully imported ${importedCount} of ${files.length} file(s).` });
    }
  };

  // Apply a HI-FI INK TileSynthesisRecipe to the active Terrain or Object form
  const handleApplySynthesizedRecipe = (recipe, dataUrl) => {
    const texUrl = dataUrl || synthesizeTileDataUrl(recipe);
    const famLabel = TILE_FAMILY_METADATA[recipe.family]?.label || 'Synthesized';
    const engineSummary = `Material: ${recipe.vtt.material} | Move: ${recipe.vtt.movementCost}x | Friction: ${recipe.vtt.slipperyFriction}${
      recipe.vtt.isHazard
        ? ` | Hazard: ${recipe.vtt.damageFormula} (DC ${recipe.vtt.saveDc || 14} ${recipe.vtt.saveAttribute || 'Reflex (AGI)'})`
        : ''
    }`;

    if (activeTab === 'terrains') {
      setTerrainForm((prev) => ({
        ...prev,
        label: prev.label.trim() ? prev.label : recipe.name,
        color: recipe.palette.secondary || prev.color,
        desc: prev.desc.trim()
          ? prev.desc
          : `${famLabel}${recipe.catalogCode ? ` [${recipe.catalogCode}]` : ''} — HI-FI INK Ligne Claire seamless tile.`,
        engineProps: engineSummary,
        textureUrl: texUrl
      }));
    } else {
      setObjectForm((prev) => ({
        ...prev,
        label: prev.label.trim() ? prev.label : recipe.name,
        color: recipe.palette.accent || prev.color,
        category: recipe.vtt.isHazard ? 'Hazards' : prev.category || 'Synthesized',
        hazard: recipe.vtt.isHazard
          ? `${recipe.vtt.damageFormula} (DC ${recipe.vtt.saveDc || 14})`
          : prev.hazard,
        desc: prev.desc.trim()
          ? prev.desc
          : `${famLabel} — Cover: ${recipe.vtt.cover} | ${engineSummary}`,
        engineProps: engineSummary,
        imageUrl: texUrl
      }));
    }
    showToast({
      type: 'success',
      text: `Synthesized "${recipe.name}" with 2d10 VTT mechanics!`
    });
  };

  const handleQuickPromptSynthesize = async () => {
    if (!quickSynthPrompt.trim()) return;
    setIsQuickSynthLoading(true);
    try {
      const { recipe } = await synthesizeTileRecipeFromPrompt(quickSynthPrompt);
      handleApplySynthesizedRecipe(recipe);
    } finally {
      setIsQuickSynthLoading(false);
    }
  };

  const handleSaveTerrainSubmit = (e) => {
    if (e) e.preventDefault();
    if (!terrainForm.label.trim()) {
      showToast({ type: 'warning', text: 'Please enter a terrain name.' });
      return;
    }

    if (isEditingCustom && editingAsset) {
      onUpdateCustomTerrain?.(editingAsset.id, terrainForm);
    } else {
      onAddCustomTerrain?.(terrainForm);
    }
    resetToNewForm('terrains');
    setEditorSubTab('attributes');
  };

  const handleSaveObjectSubmit = (e) => {
    if (e) e.preventDefault();
    if (!objectForm.label.trim()) {
      showToast({ type: 'warning', text: 'Please enter an object name.' });
      return;
    }

    if (isEditingCustom && editingAsset) {
      onUpdateCustomObject?.(editingAsset.id, objectForm);
    } else {
      onAddCustomObject?.(objectForm);
    }
    resetToNewForm('objects');
    setEditorSubTab('attributes');
  };

  const handleDeleteSelected = async () => {
    if (!editingAsset || !editingAsset.isCustom) return;
    const targetLabel = editingAsset.label || editingAsset.name || 'Custom Asset';

    const confirmed = await confirmTypedDeletion(targetLabel, 'custom map asset');
    if (confirmed) {
      if (activeTab === 'terrains') {
        onDeleteCustomTerrain?.(editingAsset.id);
      } else {
        onDeleteCustomObject?.(editingAsset.id);
      }
      resetToNewForm(activeTab);
      setEditorSubTab('attributes');
    }
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 md:p-6 overflow-y-auto select-none font-sans">
      <div className="bg-[#161b22] border-2 border-cyan-400/80 rounded-xl w-full max-w-7xl max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(6,182,212,0.3)] overflow-hidden text-slate-100 font-sans">
        
        {/* Header */}
        <div className="px-6 py-3 bg-[#0d1117] border-b border-[#0D5C63]/60 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📦</span>
            <div>
              <h2 className="text-lg font-bold text-white tracking-wider uppercase flex items-center gap-2">
                <span>Mapmaker Asset & Texture Catalog Manager</span>
              </h2>
              <p className="text-xs text-cyan-400 font-mono">
                Create & customize terrain textures & placeable sprites using brushes, pencils, shapes, procedural synthesizers, and adjustment filters
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => bulkFileInputRef.current?.click()}
              className="px-3 py-1.5 bg-amber-950 hover:bg-amber-900 border border-amber-600 text-amber-300 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-colors"
            >
              <span>📁</span> Bulk Import Files...
            </button>
            <input
              type="file"
              ref={bulkFileInputRef}
              multiple
              accept="image/*"
              onChange={handleBulkFileUpload}
              className="hidden"
            />

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center font-bold text-sm transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Tab & Filter Bar */}
        <div className="px-6 py-2 bg-[#161b22] border-b border-[#0D5C63]/40 flex flex-wrap items-center justify-between gap-3">
          
          {/* Main Category Tabs */}
          <div className="flex items-center gap-1.5 bg-[#0d1117] p-1.5 rounded-full border border-[#0D5C63]/40 shrink-0">
            <button
              onClick={() => {
                setActiveTab('terrains');
                resetToNewForm('terrains');
                setEditorSubTab('attributes');
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 border ${
                activeTab === 'terrains'
                  ? 'bg-cyan-950/90 text-[#22d3ee] border-[#22d3ee]/80 shadow-[0_0_12px_rgba(34,211,238,0.3)] ring-1 ring-cyan-500/40'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800/80 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <span>🎨</span> Terrains ({customAssets.terrains?.length || 0})
            </button>
            <button
              onClick={() => {
                setActiveTab('objects');
                resetToNewForm('objects');
                setEditorSubTab('attributes');
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 border ${
                activeTab === 'objects'
                  ? 'bg-cyan-950/90 text-[#22d3ee] border-[#22d3ee]/80 shadow-[0_0_12px_rgba(34,211,238,0.3)] ring-1 ring-cyan-500/40'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800/80 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              <span>📦</span> Objects ({customAssets.objects?.length || 0})
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="flex items-center gap-1.5">
              <label className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Source:</label>
              <select
                value={filterSource}
                onChange={e => setFilterSource(e.target.value)}
                className="bg-[#0d1117] border border-[#0D5C63]/60 text-xs text-white px-2 py-1 rounded outline-none focus:border-[#22d3ee]"
              >
                <option value="Preset">Presets Only</option>
                <option value="Custom">Custom Only</option>
                <option value="All">All Sources</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Scale:</label>
              <select
                value={filterScale}
                onChange={e => {
                  setFilterScale(e.target.value);
                  setFilterCategory('All');
                }}
                className="bg-[#0d1117] border border-[#0D5C63]/60 text-xs text-white px-2 py-1 rounded outline-none focus:border-[#22d3ee]"
              >
                {MAP_TYPES.map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
                <option value="All">All Scales</option>
              </select>
            </div>

            {activeTab === 'objects' && (
              <div className="flex items-center gap-1.5">
                <label className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Category:</label>
                <select
                  value={filterCategory}
                  onChange={e => setFilterCategory(e.target.value)}
                  className="bg-[#0d1117] border border-[#0D5C63]/60 text-xs text-white px-2 py-1 rounded outline-none focus:border-[#22d3ee]"
                >
                  {allCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            )}

            <input
              type="text"
              placeholder="Search catalog..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-[#0d1117] border border-[#0D5C63]/50 text-xs text-white px-2.5 py-1 rounded w-36 outline-none focus:border-[#22d3ee]"
            />
          </div>
        </div>

        {/* Content Layout: Left List + Right Workspace */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Panel: Catalog List */}
          <div className="w-[36%] border-r border-[#0D5C63]/40 flex flex-col bg-[#0d1117]/60 p-3.5 gap-3 overflow-hidden">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase font-bold text-[#22d3ee] tracking-wider">
                {activeTab === 'terrains' ? `Terrains (${filteredTerrains.length})` : `Objects (${filteredObjects.length})`}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="flex items-center gap-0.5 bg-[#161b22] p-0.5 rounded-lg border border-[#0D5C63]/40">
                  <button
                    type="button"
                    onClick={() => handleSetViewMode('card')}
                    aria-pressed={viewMode === 'card'}
                    aria-label="Card View"
                    title="Card View"
                    className={`p-1 rounded transition-colors cursor-pointer ${
                      viewMode === 'card'
                        ? 'bg-cyan-950 text-[#22d3ee] border border-cyan-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <LayoutGrid size={12} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetViewMode('list')}
                    aria-pressed={viewMode === 'list'}
                    aria-label="List View"
                    title="List View"
                    className={`p-1 rounded transition-colors cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-cyan-950 text-[#22d3ee] border border-cyan-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <List size={12} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    resetToNewForm(activeTab);
                    setEditorSubTab('attributes');
                  }}
                  className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md transition-all cursor-pointer"
                >
                  <span>➕</span> New Asset
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2">
              {activeTab === 'terrains' ? (
                filteredTerrains.length === 0 ? (
                  <div className="text-center text-slate-500 text-xs py-8 italic">No terrain textures match criteria</div>
                ) : viewMode === 'list' ? (
                  <div className="divide-y divide-[#0D5C63]/30 rounded-lg border border-[#0D5C63]/40 bg-[#0d1117] overflow-hidden">
                    {filteredTerrains.map(t => (
                      <div
                        key={t.id}
                        onClick={() => handleSelectAssetForEdit(t, 'terrains')}
                        className={`px-2.5 py-2 cursor-pointer transition-colors flex items-center justify-between gap-2 ${
                          editingAsset?.id === t.id
                            ? 'bg-cyan-950/80 text-white'
                            : 'hover:bg-[#161b22]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          {t.textureUrl ? (
                            <div className="w-6 h-6 rounded border border-cyan-500/60 overflow-hidden shrink-0 bg-[#0d1117]">
                              <img src={t.textureUrl} alt={t.label} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <span
                              className="w-4 h-4 rounded-full border border-white/40 shadow shrink-0"
                              style={{ backgroundColor: t.color || '#333' }}
                            />
                          )}
                          <span className="text-xs font-bold text-white break-words leading-snug">{t.label}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {t.isCustom && (
                            <span className="text-[9px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-1 py-0.2 rounded font-mono uppercase">
                              Custom
                            </span>
                          )}
                          <span className="text-[10px] text-slate-500 font-mono">
                            {t.scale || 'Planetary'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  filteredTerrains.map(t => (
                    <div
                      key={t.id}
                      onClick={() => handleSelectAssetForEdit(t, 'terrains')}
                      className={`p-2.5 rounded-lg border cursor-pointer transition-all space-y-1.5 ${
                        editingAsset?.id === t.id
                          ? 'border-[#22d3ee] bg-cyan-950/80 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                          : t.isCustom
                          ? 'border-cyan-500/40 bg-[#161b22] hover:border-cyan-400'
                          : 'border-[#0D5C63]/30 bg-[#0d1117] hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        {t.textureUrl ? (
                          <div className="w-9 h-9 rounded border border-cyan-500/60 overflow-hidden shrink-0 bg-[#0d1117] mt-0.5">
                            <img src={t.textureUrl} alt={t.label} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <span
                            className="w-6 h-6 rounded-full border border-white/40 shadow shrink-0 mt-0.5"
                            style={{ backgroundColor: t.color || '#333' }}
                          />
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-xs font-bold text-white break-words leading-snug">
                            {t.label}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[9px] text-slate-400 font-mono bg-slate-900/80 border border-slate-800 px-1.5 py-0.2 rounded">
                              {t.scale || 'Planetary'}
                            </span>
                            {t.isCustom && (
                              <span className="text-[9px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-1 py-0.2 rounded font-mono uppercase">
                                Custom
                              </span>
                            )}
                          </div>
                          {t.desc && (
                            <p className="text-[10px] text-slate-400 line-clamp-2">{t.desc}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )
              ) : (
                filteredObjects.length === 0 ? (
                  <div className="text-center text-slate-500 text-xs py-8 italic">No objects match criteria</div>
                ) : viewMode === 'list' ? (
                  <div className="divide-y divide-[#0D5C63]/30 rounded-lg border border-[#0D5C63]/40 bg-[#0d1117] overflow-hidden">
                    {filteredObjects.map(o => (
                      <div
                        key={o.id}
                        onClick={() => handleSelectAssetForEdit(o, 'objects')}
                        className={`px-2.5 py-2 cursor-pointer transition-colors flex items-center justify-between gap-2 ${
                          editingAsset?.id === o.id
                            ? 'bg-cyan-950/80 text-white'
                            : 'hover:bg-[#161b22]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          {o.imageUrl ? (
                            <div className="w-6 h-6 rounded border border-cyan-500/60 overflow-hidden shrink-0 bg-[#0d1117] p-0.5">
                              <img src={o.imageUrl} alt={o.label} className="w-full h-full object-contain" />
                            </div>
                          ) : (
                            <span
                              className="w-4 h-4 rounded border border-white/40 shadow shrink-0"
                              style={{ backgroundColor: o.color || '#38bdf8' }}
                            />
                          )}
                          <span className="text-xs font-bold text-white break-words leading-snug">{o.label}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {o.category && (
                            <span className="text-[9px] text-amber-300 font-mono">[{o.category}]</span>
                          )}
                          {o.isCustom && (
                            <span className="text-[9px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-1 py-0.2 rounded font-mono uppercase">
                              Custom
                            </span>
                          )}
                          <span className="text-[10px] text-slate-500 font-mono">
                            {o.scale || 'Planetary'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  filteredObjects.map(o => (
                    <div
                      key={o.id}
                      onClick={() => handleSelectAssetForEdit(o, 'objects')}
                      className={`p-2.5 rounded-lg border cursor-pointer transition-all space-y-1.5 ${
                        editingAsset?.id === o.id
                          ? 'border-[#22d3ee] bg-cyan-950/80 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                          : o.isCustom
                          ? 'border-cyan-500/40 bg-[#161b22] hover:border-cyan-400'
                          : 'border-[#0D5C63]/30 bg-[#0d1117] hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        {o.imageUrl ? (
                          <div className="w-9 h-9 rounded border border-cyan-500/60 overflow-hidden shrink-0 bg-[#0d1117] p-0.5 mt-0.5">
                            <img src={o.imageUrl} alt={o.label} className="w-full h-full object-contain" />
                          </div>
                        ) : (
                          <span
                            className="w-6 h-6 rounded border border-white/40 shadow shrink-0 mt-0.5"
                            style={{ backgroundColor: o.color || '#38bdf8' }}
                          />
                        )}
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-xs font-bold text-white break-words leading-snug">
                            {o.label}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[9px] text-slate-400 font-mono bg-slate-900/80 border border-slate-800 px-1.5 py-0.2 rounded">
                              {o.scale || 'Planetary'}
                            </span>
                            {o.isCustom && (
                              <span className="text-[9px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-1 py-0.2 rounded font-mono uppercase">
                                Custom
                              </span>
                            )}
                            {o.category && (
                              <span className="text-[9px] text-amber-300 font-mono">[{o.category}]</span>
                            )}
                            {o.hazard && (
                              <span className="text-[9px] text-red-400 font-mono">⚠️ {o.hazard}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )
              )}
            </div>
          </div>

          {/* Right Panel: Interactive Editor Workspace */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col bg-[#161b22]">
            
            {/* Top Workspace Bar: Status & Editor Sub-Tabs */}
            <div className="flex items-center justify-between mb-3 border-b border-[#0D5C63]/40 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase text-[#22d3ee] tracking-wider">
                  {isEditingCustom
                    ? `✏️ Edit Custom Asset: "${editingAsset?.label}"`
                    : editingAsset
                    ? `📋 Base Asset Remix: "${editingAsset?.label}"`
                    : '✨ Create New Asset'}
                </span>
              </div>

              {/* Sub-Tab Switcher: Attributes vs Canvas & Drawing Studio */}
              <div className="flex items-center gap-1.5 bg-[#0d1117] p-1 rounded-lg border border-[#0D5C63]/40">
                <button
                  type="button"
                  onClick={() => setEditorSubTab('attributes')}
                  className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    editorSubTab === 'attributes'
                      ? 'bg-cyan-950 text-[#22d3ee] border border-cyan-500/80 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>📋</span> Attributes
                </button>
                <button
                  type="button"
                  onClick={() => setEditorSubTab('studio')}
                  className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    editorSubTab === 'studio'
                      ? 'bg-cyan-950 text-[#22d3ee] border border-cyan-500/80 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>🎨</span> Canvas & Drawing Studio
                </button>

                {isEditingCustom && (
                  <button
                    type="button"
                    onClick={handleDeleteSelected}
                    className="px-2 py-1 bg-red-950 hover:bg-red-900 text-red-300 border border-red-800 rounded text-[10px] font-bold uppercase transition-colors ml-2"
                  >
                    🗑️ Delete
                  </button>
                )}
              </div>
            </div>

            {/* ========================================================================= */}
            {/* TAB 1: ATTRIBUTES & PROPERTIES */}
            {/* ========================================================================= */}
            {editorSubTab === 'attributes' && (
              <div className="flex flex-col gap-4">
                
                {/* Visual Thumbnail & Direct Canvas Studio Action Header */}
                <div className="bg-[#0d1117] border border-[#0D5C63]/60 rounded-xl p-3 flex items-center justify-between gap-4 shadow-md">
                  <div className="flex items-center gap-3">
                    {activeTab === 'terrains' ? (
                      terrainForm.textureUrl ? (
                        <div className="w-14 h-14 rounded-lg border-2 border-cyan-500/60 overflow-hidden bg-[#090d13] shrink-0">
                          <img src={terrainForm.textureUrl} alt="Preview" className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div
                          className="w-14 h-14 rounded-lg border-2 border-white/40 shadow-inner shrink-0"
                          style={{ backgroundColor: terrainForm.color }}
                        />
                      )
                    ) : (
                      objectForm.imageUrl ? (
                        <div className="w-14 h-14 rounded-lg border-2 border-cyan-500/60 p-1 overflow-hidden bg-[#090d13] shrink-0 flex items-center justify-center">
                          <img src={objectForm.imageUrl} alt="Preview" className="max-h-full max-w-full object-contain" />
                        </div>
                      ) : (
                        <div
                          className="w-14 h-14 rounded-lg border-2 border-white/40 shadow-inner shrink-0 flex items-center justify-center text-xs font-bold text-white uppercase"
                          style={{ backgroundColor: objectForm.color }}
                        >
                          {objectForm.shape}
                        </div>
                      )
                    )}
                    <div>
                      <div className="text-xs font-bold text-white">
                        {activeTab === 'terrains' ? (terrainForm.label || 'Unnamed Terrain') : (objectForm.label || 'Unnamed Object')}
                      </div>
                      <p className="text-[10px] text-cyan-300 font-mono mt-0.5">
                        {activeTab === 'terrains'
                          ? (terrainForm.textureUrl ? '✓ Custom / Preset Texture Loaded' : 'Solid Color / Procedural')
                          : (objectForm.imageUrl ? '✓ Custom / Preset Sprite Loaded' : `Fallback Shape: ${objectForm.shape}`)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditorSubTab('studio')}
                      className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all"
                    >
                      <span>🎨</span> Open in Drawing Studio
                    </button>
                    <button
                      type="button"
                      onClick={() => singleFileInputRef.current?.click()}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-bold uppercase transition-all"
                    >
                      <span>📁</span> Upload Image
                    </button>
                    <input
                      type="file"
                      ref={singleFileInputRef}
                      accept="image/*"
                      onChange={handleSingleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* HI-FI INK Quick Tile Synthesizer Bar */}
                <div className="bg-[#0d1117] border border-purple-800/60 rounded-xl p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                      <span>✨</span> HI-FI INK Instant Tile & Mechanics Synthesizer
                    </span>
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        const preset = HIFI_CHROMA_TILE_PRESETS.find((p) => p.id === e.target.value);
                        if (preset) {
                          handleApplySynthesizedRecipe(preset);
                          e.target.value = '';
                        }
                      }}
                      className="bg-[#161b22] border border-purple-700/60 rounded px-2 py-0.5 text-[10px] text-cyan-300"
                    >
                      <option value="" disabled>
                        ⚡ Load HI-FI INK Preset ({HIFI_CHROMA_TILE_PRESETS.length})...
                      </option>
                      {HIFI_CHROMA_TILE_PRESETS.map((preset) => (
                        <option key={preset.id} value={preset.id}>
                          {preset.catalogCode ? `[${preset.catalogCode}] ` : ''}{preset.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={quickSynthPrompt}
                      onChange={(e) => setQuickSynthPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleQuickPromptSynthesize();
                        }
                      }}
                      placeholder="Prompt-to-Tile (e.g. 'rusted starship grate over glowing green acid pool', 'cracked cryo glacier ice')..."
                      className="flex-1 bg-[#161b22] border border-slate-700 rounded px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
                    />
                    <button
                      type="button"
                      onClick={handleQuickPromptSynthesize}
                      disabled={isQuickSynthLoading || !quickSynthPrompt.trim()}
                      className="px-3 py-1.5 bg-purple-700 hover:bg-purple-600 disabled:opacity-40 text-white rounded text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all"
                    >
                      {isQuickSynthLoading ? 'Synthesizing...' : '✨ Synthesize Tile'}
                    </button>
                  </div>
                </div>

                {/* TERRAIN ATTRIBUTES FORM */}
                {activeTab === 'terrains' && (
                  <form onSubmit={handleSaveTerrainSubmit} className="flex flex-col gap-3.5">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-slate-300">Terrain Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Crystalline Void Crust"
                        value={terrainForm.label}
                        onChange={e => setTerrainForm({ ...terrainForm, label: e.target.value })}
                        className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-300">Scale Scope</label>
                        <select
                          value={terrainForm.scale}
                          onChange={e => setTerrainForm({ ...terrainForm, scale: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                        >
                          {MAP_TYPES.map(st => (
                            <option key={st} value={st}>{st} Scale</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-300">Default Brush Width (px)</label>
                        <input
                          type="number"
                          min="5"
                          max="300"
                          value={terrainForm.strokeWidth}
                          onChange={e => setTerrainForm({ ...terrainForm, strokeWidth: Number(e.target.value) })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                        />
                      </div>
                    </div>

                    {/* Preset Texture Pattern Selector */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-300">Preset Seamless Textures</label>
                        <span className="text-[10px] text-cyan-400">Click to select or paint over in Studio</span>
                      </div>
                      <div className="grid grid-cols-5 gap-2 bg-[#0d1117] p-2 rounded border border-[#0D5C63]/60">
                        {Object.entries(TERRAIN_TEXTURE_PATTERNS).map(([key, dataUrl]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setTerrainForm({ ...terrainForm, textureUrl: dataUrl })}
                            className={`h-12 rounded border overflow-hidden transition-all ${
                              terrainForm.textureUrl === dataUrl
                                ? 'border-[#22d3ee] ring-2 ring-[#22d3ee]/60 scale-105'
                                : 'border-[#0D5C63]/40 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img src={dataUrl} alt={key} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Color Tint Selector */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-300">Base Tint Color Palette / Hex</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={terrainForm.color}
                          onChange={e => setTerrainForm({ ...terrainForm, color: e.target.value })}
                          className="w-9 h-9 rounded cursor-pointer border border-[#0D5C63]/60 bg-[#0d1117] p-0.5"
                        />
                        <input
                          type="text"
                          value={terrainForm.color}
                          onChange={e => setTerrainForm({ ...terrainForm, color: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-1.5 rounded text-xs font-mono w-28 outline-none focus:border-[#22d3ee]"
                        />
                        <div className="flex items-center gap-1 overflow-x-auto">
                          {PENCIL_COLORS.map(c => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setTerrainForm({ ...terrainForm, color: c })}
                              className="w-5 h-5 rounded-full border border-white/40 shrink-0 hover:scale-110 transition-transform"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-slate-300">Visual & Narrative Description</label>
                      <textarea
                        rows="2"
                        placeholder="Visual description of the terrain surface..."
                        value={terrainForm.desc}
                        onChange={e => setTerrainForm({ ...terrainForm, desc: e.target.value })}
                        className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-slate-300">Engine / Game Mechanics Notes</label>
                      <input
                        type="text"
                        placeholder="e.g., Transit Speed: 1.5x | Sensor Interference: High"
                        value={terrainForm.engineProps}
                        onChange={e => setTerrainForm({ ...terrainForm, engineProps: e.target.value })}
                        className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs font-mono outline-none focus:border-[#22d3ee]"
                      />
                    </div>

                    <div className="pt-3 border-t border-[#0D5C63]/40 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => resetToNewForm('terrains')}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-bold uppercase tracking-wider"
                      >
                        Reset Form
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold uppercase tracking-wider shadow-lg transition-all"
                      >
                        {isEditingCustom ? 'Save Terrain Changes' : 'Create Custom Terrain'}
                      </button>
                    </div>
                  </form>
                )}

                {/* OBJECT ATTRIBUTES FORM */}
                {activeTab === 'objects' && (
                  <form onSubmit={handleSaveObjectSubmit} className="flex flex-col gap-3.5">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-slate-300">Object Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Orbital Defense Bastion"
                        value={objectForm.label}
                        onChange={e => setObjectForm({ ...objectForm, label: e.target.value })}
                        className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-300">Scale Scope</label>
                        <select
                          value={objectForm.scale}
                          onChange={e => setObjectForm({ ...objectForm, scale: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                        >
                          {MAP_TYPES.map(st => (
                            <option key={st} value={st}>{st} Scale</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-300">Category Tag</label>
                        <input
                          type="text"
                          placeholder="e.g., Megastructures, Outposts, Custom"
                          value={objectForm.category}
                          onChange={e => setObjectForm({ ...objectForm, category: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                        />
                      </div>
                    </div>

                    {/* Preset Object Sprite Selector */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-300">Preset SVG Object Sprites</label>
                        <span className="text-[10px] text-cyan-400">Click to select or edit sprite in Studio</span>
                      </div>
                      <div className="grid grid-cols-7 gap-2 bg-[#0d1117] p-2 rounded border border-[#0D5C63]/60">
                        {Object.entries(PRESET_OBJECT_SPRITES).map(([key, dataUrl]) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setObjectForm({ ...objectForm, imageUrl: dataUrl })}
                            className={`h-10 rounded border p-1 overflow-hidden transition-all bg-[#161b22] ${
                              objectForm.imageUrl === dataUrl
                                ? 'border-[#22d3ee] ring-2 ring-[#22d3ee]/60 scale-105'
                                : 'border-[#0D5C63]/40 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img src={dataUrl} alt={key} className="w-full h-full object-contain" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-300">Fallback Vector Shape</label>
                        <select
                          value={objectForm.shape}
                          onChange={e => setObjectForm({ ...objectForm, shape: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                        >
                          {OBJECT_SHAPES.map(s => (
                            <option key={s.id} value={s.id}>{s.label}</option>
                          ))}
                        </select>
                      </div>

                      {['rect', 'line'].includes(objectForm.shape) ? (
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex flex-col gap-1">
                            <label className="text-xs font-bold text-slate-300">Width</label>
                            <input
                              type="number"
                              min="5"
                              max="500"
                              value={objectForm.width}
                              onChange={e => setObjectForm({ ...objectForm, width: Number(e.target.value) })}
                              className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-xs font-bold text-slate-300">Height</label>
                            <input
                              type="number"
                              min="5"
                              max="500"
                              value={objectForm.height}
                              onChange={e => setObjectForm({ ...objectForm, height: Number(e.target.value) })}
                              className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-bold text-slate-300">Radius (px)</label>
                          <input
                            type="number"
                            min="5"
                            max="300"
                            value={objectForm.radius}
                            onChange={e => setObjectForm({ ...objectForm, radius: Number(e.target.value) })}
                            className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                          />
                        </div>
                      )}
                    </div>

                    {/* Color Selector */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-300">Fill / Tint Color</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={objectForm.color}
                          onChange={e => setObjectForm({ ...objectForm, color: e.target.value })}
                          className="w-9 h-9 rounded cursor-pointer border border-[#0D5C63]/60 bg-[#0d1117] p-0.5"
                        />
                        <input
                          type="text"
                          value={objectForm.color}
                          onChange={e => setObjectForm({ ...objectForm, color: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-1.5 rounded text-xs font-mono w-28 outline-none focus:border-[#22d3ee]"
                        />
                        <div className="flex items-center gap-1 overflow-x-auto">
                          {PENCIL_COLORS.map(c => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setObjectForm({ ...objectForm, color: c })}
                              className="w-5 h-5 rounded-full border border-white/40 shrink-0 hover:scale-110 transition-transform"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-300">Hazard Indicator (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g., Radiation Sweep"
                          value={objectForm.hazard}
                          onChange={e => setObjectForm({ ...objectForm, hazard: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-red-300 p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-300">Scale Target Drilldown (Optional)</label>
                        <select
                          value={objectForm.scaleTarget}
                          onChange={e => setObjectForm({ ...objectForm, scaleTarget: e.target.value })}
                          className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                        >
                          <option value="">None</option>
                          {MAP_TYPES.map(st => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-slate-300">Description</label>
                      <textarea
                        rows="2"
                        placeholder="Description of the placeable structure..."
                        value={objectForm.desc}
                        onChange={e => setObjectForm({ ...objectForm, desc: e.target.value })}
                        className="bg-[#0d1117] border border-[#0D5C63]/60 text-white p-2 rounded text-xs outline-none focus:border-[#22d3ee]"
                      />
                    </div>

                    <div className="pt-3 border-t border-[#0D5C63]/40 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => resetToNewForm('objects')}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-bold uppercase tracking-wider"
                      >
                        Reset Form
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-xs font-bold uppercase tracking-wider shadow-lg transition-all"
                      >
                        {isEditingCustom ? 'Save Object Changes' : 'Create Custom Object'}
                      </button>
                    </div>
                  </form>
                )}

              </div>
            )}

            {/* ========================================================================= */}
            {/* TAB 2: CANVAS & DRAWING STUDIO */}
            {/* ========================================================================= */}
            {editorSubTab === 'studio' && (
              <div className="flex flex-col gap-3">
                <AssetDrawingStudio
                  key={editingAsset?.id || (activeTab === 'terrains' ? terrainForm.id : objectForm.id)}
                  initialImage={activeTab === 'terrains' ? terrainForm.textureUrl : objectForm.imageUrl}
                  onChange={(dataUrl) => {
                    if (activeTab === 'terrains') {
                      setTerrainForm(prev => ({ ...prev, textureUrl: dataUrl }));
                    } else {
                      setObjectForm(prev => ({ ...prev, imageUrl: dataUrl }));
                    }
                  }}
                  label={
                    activeTab === 'terrains'
                      ? `Terrain Texture Studio (${terrainForm.label || 'New Terrain'})`
                      : `Object Sprite Studio (${objectForm.label || 'New Object'})`
                  }
                  assetType={activeTab === 'terrains' ? 'terrain' : 'object'}
                  onSynthesizeRecipe={handleApplySynthesizedRecipe}
                />

                <div className="flex items-center justify-between pt-2 border-t border-[#0D5C63]/40">
                  <button
                    type="button"
                    onClick={() => setEditorSubTab('attributes')}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <span>⬅️</span> Back to Attributes
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (activeTab === 'terrains') handleSaveTerrainSubmit();
                      else handleSaveObjectSubmit();
                    }}
                    className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold uppercase tracking-wider shadow-lg transition-all flex items-center gap-1.5"
                  >
                    <span>💾</span> Save Changes to Catalog
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
