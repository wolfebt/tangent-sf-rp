/**
 * @file ChunkStudioModal.tsx
 * @description Interactive Chunk Forge Studio Workbench for authoring, editing, and testing
 * reusable MapChunkBlueprints with Tiles, Bulkhead Walls/Doors, Multi-Cell Assets,
 * Perimeter Snap Sockets, Internal Construction Point Slots, Adjustable Assigned Properties,
 * and Live Dihedral (D4) 90° CW North-Side Rotation & Horizontal/Vertical Flip verification.
 */

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Blocks,
  Plus,
  Copy,
  Save,
  X,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import {
  type MapChunkBlueprint,
  type ChunkCategory,
  type ChunkTileCell,
  SOCKET_TYPES,
  INTERNAL_SLOT_CATEGORIES,
  type CardinalEdge,
  type ChunkConstructionPoint,
  type ChunkPlacedAsset,
  createDefaultMapChunk
} from '../../../schemas/mapChunkSchema';
import {
  transformChunkBlueprint,
  renderChunkThumbnailDataUrl
} from '../../../services/mapChunkCompilerService';
import { SCIENCE_FANTASY_SEED_CHUNKS } from '../../../data/seed_chunks/science_fantasy_chunks';
import {
  HIFI_CHROMA_TILE_PRESETS,
  compileRecipeToAssetUnit,
  synthesizeTileDataUrl,
  type TileSynthesisRecipe
} from '../../../engine/assets/MicroTileSynthesizer';
import { useAssetUnitStore } from '../../../engine/assets/assetUnitStore';
import { resolveAssetTexture } from '../../../engine/assets/assetVisualFallbacks';
import { synthesizeTileRecipeFromPrompt } from '../../../services/tileAiRecipeService';
import { showToast } from '../../../context/ToastContext';
import { ChunkPaletteRail } from './chunk/ChunkPaletteRail';
import { ChunkGridCanvas } from './chunk/ChunkGridCanvas';
import { ChunkInspectorPanel } from './chunk/ChunkInspectorPanel';

export interface ChunkStudioModalProps {
  isOpen?: boolean;
  isEmbeddedTab?: boolean;
  initialChunk?: MapChunkBlueprint | null;
  customChunks?: MapChunkBlueprint[];
  onSaveChunk: (chunk: MapChunkBlueprint) => void;
  onDeleteChunk?: (chunkId: string) => void;
  onSelectChunkToStamp?: (
    chunk: MapChunkBlueprint,
    initialTransform?: { rotationDeg: 0 | 90 | 180 | 270; flipX: boolean; flipY: boolean }
  ) => void;
  onClose?: () => void;
}

type WorkbenchTool = 'tile' | 'wall' | 'asset' | 'socket' | 'slot' | 'light';

const TILE_PALETTE = [
  { id: 'steelGrating', label: 'Steel Grating', material: 'metal_deck', color: '#334155', isLiquid: false },
  { id: 'ceramicTile', label: 'Sterile Med-Tile', material: 'ceramic_tile', color: '#164e63', isLiquid: false },
  { id: 'stealthDeck', label: 'Stealth Acoustic Deck', material: 'acoustic_stealth', color: '#1e1b4b', isLiquid: false },
  { id: 'concretePad', label: 'Ferrocrete Pad', material: 'metal_deck', color: '#3f3f46', isLiquid: false },
  { id: 'hazardPad', label: 'Hazard Landing Pad', material: 'metal_deck', color: '#ca8a04', isLiquid: false },
  { id: 'alienBiomass', label: 'Chitin Bio-Resin', material: 'chitin_hive', color: '#365314', isLiquid: false },
  { id: 'iceSheet', label: 'Cryo-Frost Deck', material: 'arctic_ice', color: '#083344', isLiquid: false },
  { id: 'coolantTrench', label: 'Coolant Trench', material: 'metal_deck', color: '#0284c7', isLiquid: true, liquidType: 'water' as const },
  { id: 'acidPool', label: 'Corrosive Bile Pool', material: 'chitin_hive', color: '#84cc16', isLiquid: true, liquidType: 'acid' as const },
  { id: 'magmaVent', label: 'Molten Slag Channel', material: 'volcanic_basalt', color: '#dc2626', isLiquid: true, liquidType: 'magma' as const }
];

const ASSET_PRESETS = [
  { type: 'terminal', label: 'Tactical Console', shape: 'rect' as const, color: '#22d3ee', w: 1, h: 1, keepUpright: false },
  { type: 'holotable', label: 'Command Holotable', shape: 'circle' as const, color: '#38bdf8', w: 2, h: 2, keepUpright: true },
  { type: 'stasisPod', label: 'Cryo / Auto-Doc Pod', shape: 'rect' as const, color: '#22d3ee', w: 1, h: 2, keepUpright: false },
  { type: 'generator', label: 'Fusion Core Torus', shape: 'circle' as const, color: '#0ea5e9', w: 2, h: 2, keepUpright: true },
  { type: 'crate', label: 'Armored ISO Container', shape: 'rect' as const, color: '#0284c7', w: 2, h: 3, keepUpright: false },
  { type: 'supplyCrate', label: 'Supply Locker (1x1)', shape: 'rect' as const, color: '#f59e0b', w: 1, h: 1, keepUpright: false },
  { type: 'turret', label: 'Fixed Defense Emplacement', shape: 'hexagon' as const, color: '#ef4444', w: 1, h: 1, keepUpright: false }
];

export const ChunkStudioModal: React.FC<ChunkStudioModalProps> = ({
  isOpen = true,
  isEmbeddedTab = false,
  initialChunk = null,
  customChunks = [],
  onSaveChunk,
  onDeleteChunk,
  onSelectChunkToStamp,
  onClose
}) => {
  const allCatalogChunks = useMemo(() => {
    const customIds = new Set((customChunks || []).map((c) => c.chunkId));
    const seeds = SCIENCE_FANTASY_SEED_CHUNKS.filter((s) => !customIds.has(s.chunkId));
    return [...(customChunks || []), ...seeds];
  }, [customChunks]);

  const [workingChunk, setWorkingChunk] = useState<MapChunkBlueprint>(() => {
    if (initialChunk) return structuredClone ? structuredClone(initialChunk) : JSON.parse(JSON.stringify(initialChunk));
    return structuredClone
      ? structuredClone(SCIENCE_FANTASY_SEED_CHUNKS[0])
      : JSON.parse(JSON.stringify(SCIENCE_FANTASY_SEED_CHUNKS[0]));
  });

  // Re-sync workingChunk whenever a different initialChunk is opened (e.g. marquee capture or external edit)
  useEffect(() => {
    if (!initialChunk) return;
    const clone = structuredClone ? structuredClone(initialChunk) : JSON.parse(JSON.stringify(initialChunk));
    setWorkingChunk(clone);
    setSelectedPointId(clone.constructionPoints?.[0]?.id || null);
    setSelectedAssetId(null);
    setPreviewRotationDeg(0);
    setPreviewFlipX(false);
    setPreviewFlipY(false);
  }, [initialChunk?.chunkId, initialChunk?.updatedAt]);

  const [categoryFilter, setCategoryFilter] = useState<ChunkCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTool, setActiveTool] = useState<WorkbenchTool>('tile');
  const [customTileBrushes, setCustomTileBrushes] = useState<
    Array<{
      id: string;
      label: string;
      material: string;
      color: string;
      textureUrl?: string;
      isLiquid: boolean;
      liquidType?: 'water' | 'acid' | 'magma' | 'cryo';
      movementCost?: number;
    }>
  >([]);
  const storeUnits = useAssetUnitStore((s) => s.assets);
  const storeTerrainBrushes = useMemo(() => {
    return storeUnits
      .filter((u) => u.category === 'terrain_brush')
      .map((u) => {
        const texUrl = resolveAssetTexture(u);
        const mat = u.vtt_properties?.terrain?.material || 'metal_deck';
        const liqType =
          mat === 'acid_corrosive'
            ? ('acid' as const)
            : mat.startsWith('water')
              ? ('water' as const)
              : undefined;
        return {
          id: u.unit_id,
          label: u.name,
          material: mat,
          color: '#334155',
          ...(texUrl ? { textureUrl: texUrl } : {}),
          isLiquid: Boolean(
            mat.startsWith('water') ||
            mat === 'acid_corrosive' ||
            mat === 'plasma_fluid'
          ),
          ...(liqType ? { liquidType: liqType } : {}),
          movementCost: u.vtt_properties?.terrain?.movementCost ?? 1
        };
      });
  }, [storeUnits]);

  const allTileBrushes = useMemo(() => {
    const merged = [...TILE_PALETTE, ...customTileBrushes];
    const seen = new Set(merged.map((b) => b.id));
    for (const sb of storeTerrainBrushes) {
      if (!seen.has(sb.id)) {
        seen.add(sb.id);
        merged.push(sb);
      }
    }
    return merged;
  }, [customTileBrushes, storeTerrainBrushes]);

  const allAssetPresets = useMemo<
    Array<{
      type: string;
      label: string;
      shape: 'rect' | 'circle' | 'hexagon';
      color: string;
      w: number;
      h: number;
      keepUpright: boolean;
      imageUrl?: string;
      unitId?: string;
    }>
  >(() => {
    const base = ASSET_PRESETS.map((p) => ({ ...p }));
    const catalogExtras = storeUnits
      .filter((u) => u.category === 'doodad' || u.category === 'hazard' || u.category === 'vehicle')
      .map((u) => ({
        type: u.unit_id,
        label: `📦 ${u.name}`,
        shape: 'rect' as const,
        color: u.category === 'hazard' ? '#ef4444' : u.category === 'vehicle' ? '#f59e0b' : '#22d3ee',
        w: Math.max(1, Number(u.dimensions?.[0]) || 1),
        h: Math.max(1, Number(u.dimensions?.[1]) || 1),
        keepUpright: false,
        imageUrl: resolveAssetTexture(u),
        unitId: u.unit_id
      }));
    return [...base, ...catalogExtras];
  }, [storeUnits]);

  const [selectedTileBrush, setSelectedTileBrush] = useState<(typeof TILE_PALETTE)[number] & { textureUrl?: string; movementCost?: number }>(TILE_PALETTE[0]!);
  const [eraseTileMode, setEraseTileMode] = useState(false);
  const [isChunkTileSynthOpen, setIsChunkTileSynthOpen] = useState(false);
  const [chunkSynthPrompt, setChunkSynthPrompt] = useState('');
  const [isChunkSynthLoading, setIsChunkSynthLoading] = useState(false);
  const [selectedWallType, setSelectedWallType] = useState<'solid' | 'door' | 'window' | 'one_way'>('solid');
  const [wallEdgeMode, setWallEdgeMode] = useState<'auto' | 'north' | 'south' | 'east' | 'west'>('auto');
  const [selectedAssetPreset, setSelectedAssetPreset] = useState<{
    type: string;
    label: string;
    shape: 'rect' | 'circle' | 'hexagon';
    color: string;
    w: number;
    h: number;
    keepUpright: boolean;
    imageUrl?: string;
    unitId?: string;
  }>(ASSET_PRESETS[0]!);
  const [selectedSocketType, setSelectedSocketType] = useState<(typeof SOCKET_TYPES)[number]>('bulkhead_door');
  const [selectedSocketSpan, setSelectedSocketSpan] = useState<number>(2);
  const [selectedSlotCategory, setSelectedSlotCategory] = useState<(typeof INTERNAL_SLOT_CATEGORIES)[number]>('turret_hardpoint');

  // Selected item for Right Inspector
  const [selectedPointId, setSelectedPointId] = useState<string | null>(
    workingChunk.constructionPoints[0]?.id || null
  );
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);

  // Live D4 Transformation Test Sandbox State
  const [previewRotationDeg, setPreviewRotationDeg] = useState<0 | 90 | 180 | 270>(0);
  const [previewFlipX, setPreviewFlipX] = useState<boolean>(false);
  const [previewFlipY, setPreviewFlipY] = useState<boolean>(false);

  // Tile Undo & Drag-Painting State
  const [chunkUndoStack, setChunkUndoStack] = useState<MapChunkBlueprint[]>([]);
  const isCellDraggingRef = useRef<boolean>(false);

  const pushChunkUndo = useCallback((snapshotSource?: MapChunkBlueprint) => {
    const src = snapshotSource || workingChunk;
    const copy = structuredClone ? structuredClone(src) : JSON.parse(JSON.stringify(src));
    setChunkUndoStack((prev) => [...prev.slice(-29), copy]);
  }, [workingChunk]);

  const handleChunkUndo = useCallback(() => {
    setChunkUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const previous = prev[prev.length - 1]!;
      setWorkingChunk(previous);
      return prev.slice(0, -1);
    });
  }, []);

  useEffect(() => {
    const endCellDrag = () => {
      isCellDraggingRef.current = false;
    };
    const handleChunkKeyDown = (e: KeyboardEvent) => {
      if (!isOpen && !isEmbeddedTab) return;
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase() || '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target as HTMLElement)?.isContentEditable) return;
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleChunkUndo();
      }
    };
    window.addEventListener('mouseup', endCellDrag);
    window.addEventListener('keydown', handleChunkKeyDown);
    return () => {
      window.removeEventListener('mouseup', endCellDrag);
      window.removeEventListener('keydown', handleChunkKeyDown);
    };
  }, [isOpen, isEmbeddedTab, handleChunkUndo]);

  const filteredCatalog = useMemo(() => {
    return allCatalogChunks.filter((c) => {
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (
        searchQuery.trim() &&
        !c.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !(c.tags || []).some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ) {
        return false;
      }
      return true;
    });
  }, [allCatalogChunks, categoryFilter, searchQuery]);

  // Transformed blueprint for live preview & verification
  const transformedPreview = useMemo(() => {
    return transformChunkBlueprint(
      workingChunk,
      previewRotationDeg,
      previewFlipX,
      previewFlipY
    );
  }, [workingChunk, previewRotationDeg, previewFlipX, previewFlipY]);

  const isPreviewTransformed =
    previewRotationDeg !== 0 || previewFlipX || previewFlipY;

  if (!isOpen && !isEmbeddedTab) return null;

  const handleSelectCatalogChunk = (chunk: MapChunkBlueprint) => {
    const clone = structuredClone ? structuredClone(chunk) : JSON.parse(JSON.stringify(chunk));
    setWorkingChunk(clone);
    setChunkUndoStack([]);
    setSelectedPointId(clone.constructionPoints[0]?.id || null);
    setSelectedAssetId(null);
    setPreviewRotationDeg(0);
    setPreviewFlipX(false);
    setPreviewFlipY(false);
  };

  const handleCreateNewBlankChunk = () => {
    const W = 6;
    const H = 6;
    const defaultTiles = [];
    for (let r = 0; r < H; r++) {
      for (let c = 0; c < W; c++) {
        defaultTiles.push({
          col: c,
          row: r,
          terrainTypeId: 'steelGrating',
          label: 'Steel Grating',
          material: 'metal_deck',
          color: '#334155',
          isLiquid: false,
          movementCost: 1,
          elevationOffsetFt: 0
        });
      }
    }
    const fresh = createDefaultMapChunk({
      chunkId: `chunk_custom_${Date.now()}`,
      name: 'New Tactical Module (6x6)',
      description: 'Custom modular map chunk with configurable tiles and construction points.',
      category: 'custom',
      scale: 'Interior',
      widthCells: W,
      heightCells: H,
      tiles: defaultTiles,
      walls: [
        { id: 'w_n', p1: { x: 0, y: 0 }, p2: { x: W, y: 0 }, type: 'solid', label: 'North Wall', breachHp: 120, maxBreachHp: 120, athleticsDc: 20, isSecret: false, cardinalEdge: 'north' },
        { id: 'w_e', p1: { x: W, y: 0 }, p2: { x: W, y: H }, type: 'solid', label: 'East Wall', breachHp: 120, maxBreachHp: 120, athleticsDc: 20, isSecret: false, cardinalEdge: 'east' },
        { id: 'w_s', p1: { x: 0, y: H }, p2: { x: W, y: H }, type: 'solid', label: 'South Wall', breachHp: 120, maxBreachHp: 120, athleticsDc: 20, isSecret: false, cardinalEdge: 'south' },
        { id: 'w_w', p1: { x: 0, y: 0 }, p2: { x: 0, y: H }, type: 'solid', label: 'West Wall', breachHp: 120, maxBreachHp: 120, athleticsDc: 20, isSecret: false, cardinalEdge: 'west' }
      ],
      isCustom: true
    });
    setWorkingChunk(fresh);
    setChunkUndoStack([]);
    setSelectedPointId(null);
    setSelectedAssetId(null);
    setPreviewRotationDeg(0);
    setPreviewFlipX(false);
    setPreviewFlipY(false);
    showToast({ type: 'info', text: 'Initialized new 6x6 blank chunk blueprint.' });
  };

  const handleDuplicateChunk = () => {
    const copy: MapChunkBlueprint = {
      ...(structuredClone ? structuredClone(workingChunk) : JSON.parse(JSON.stringify(workingChunk))),
      chunkId: `chunk_custom_${Date.now()}`,
      name: `${workingChunk.name} (Variant)`,
      isCustom: true,
      updatedAt: new Date().toISOString()
    };
    copy.thumbnailUrl = renderChunkThumbnailDataUrl(copy);
    setWorkingChunk(copy);
    onSaveChunk(copy);
    showToast({ type: 'success', text: `Created custom variant "${copy.name}".` });
  };

  const handleBakeTransformIntoBlueprint = () => {
    if (!isPreviewTransformed) return;
    const baked: MapChunkBlueprint = {
      ...transformedPreview,
      isCustom: true,
      updatedAt: new Date().toISOString()
    };
    baked.thumbnailUrl = renderChunkThumbnailDataUrl(baked);
    setWorkingChunk(baked);
    setPreviewRotationDeg(0);
    setPreviewFlipX(false);
    setPreviewFlipY(false);
    showToast({
      type: 'success',
      text: `Baked ${previewRotationDeg}° CW / Flip state into blueprint (North Side is now ${baked.northSide}).`
    });
  };

  const handleSynthesizeChunkTileBrush = (recipe: TileSynthesisRecipe, andFillAll = false) => {
    const texUrl = synthesizeTileDataUrl({ ...recipe, resolution: 128 });
    const brushLiquidType =
      recipe.vtt.hazardType === 'acid_corrosive'
        ? ('acid' as const)
        : recipe.vtt.hazardType === 'thermal_fire'
          ? ('magma' as const)
          : undefined;
    const newBrush = {
      id: `synth_${recipe.id}_${Date.now().toString(36)}`,
      label: `✨ ${recipe.name}`,
      material: recipe.vtt.material,
      color: recipe.palette.secondary || recipe.palette.primary,
      textureUrl: texUrl,
      isLiquid: Boolean(recipe.vtt.isLiquid),
      ...(brushLiquidType ? { liquidType: brushLiquidType } : {}),
      movementCost: recipe.vtt.movementCost || 1
    };
    setCustomTileBrushes((prev) => [...prev, newBrush]);
    const compiledUnit = compileRecipeToAssetUnit(recipe, {
      includeAutoTiles: recipe.outputMode === 'marching_squares_4bit',
      includeStateTextures: true
    });
    useAssetUnitStore.getState().upsertAssetUnit(compiledUnit);
    setSelectedTileBrush(newBrush as any);
    setEraseTileMode(false);
    setIsChunkTileSynthOpen(false);

    if (andFillAll) {
      const W = workingChunk.widthCells;
      const H = workingChunk.heightCells;
      const nextTiles: ChunkTileCell[] = [];
      for (let r = 0; r < H; r++) {
        for (let c = 0; c < W; c++) {
          nextTiles.push({
            col: c,
            row: r,
            terrainTypeId: newBrush.id,
            label: newBrush.label,
            material: newBrush.material,
            color: newBrush.color,
            textureUrl: newBrush.textureUrl,
            isLiquid: newBrush.isLiquid,
            ...(brushLiquidType ? { liquidType: brushLiquidType } : {}),
            movementCost: newBrush.movementCost,
            elevationOffsetFt: 0
          });
        }
      }
      setWorkingChunk((prev) => ({ ...prev, tiles: nextTiles }));
      showToast({ type: 'success', text: `Synthesized & filled chunk with "${recipe.name}"!` });
    } else {
      showToast({ type: 'success', text: `Added synthesized tile brush "${recipe.name}"!` });
    }
  };

  const handleChunkPromptSynth = async (andFillAll = false) => {
    if (!chunkSynthPrompt.trim()) return;
    setIsChunkSynthLoading(true);
    try {
      const { recipe } = await synthesizeTileRecipeFromPrompt(chunkSynthPrompt);
      handleSynthesizeChunkTileBrush(recipe, andFillAll);
      setChunkSynthPrompt('');
    } finally {
      setIsChunkSynthLoading(false);
    }
  };

  const handleFillFloorTiles = () => {
    const W = workingChunk.widthCells;
    const H = workingChunk.heightCells;
    const nextTiles: ChunkTileCell[] = [];
    for (let r = 0; r < H; r++) {
      for (let c = 0; c < W; c++) {
        nextTiles.push({
          col: c,
          row: r,
          terrainTypeId: selectedTileBrush.id,
          label: selectedTileBrush.label,
          material: selectedTileBrush.material,
          color: selectedTileBrush.color,
          textureUrl: (selectedTileBrush as any).textureUrl,
          isLiquid: selectedTileBrush.isLiquid,
          liquidType: (selectedTileBrush as any).liquidType,
          movementCost: (selectedTileBrush as any).movementCost ?? (selectedTileBrush.isLiquid ? 2 : 1),
          elevationOffsetFt: 0
        });
      }
    }
    setWorkingChunk((prev) => ({ ...prev, tiles: nextTiles }));
  };

  // Cell click handler on the Workbench Grid (operates on base workingChunk when transform is reset, or auto-resets preview)
  const handleCellClick = (col: number, row: number, event?: React.MouseEvent) => {
    if (isPreviewTransformed) {
      showToast({
        type: 'info',
        text: 'Resetting preview transform to edit canonical blueprint coordinates (or click "Bake Transform" first).'
      });
      setPreviewRotationDeg(0);
      setPreviewFlipX(false);
      setPreviewFlipY(false);
      return;
    }

    if (activeTool === 'tile') {
      setWorkingChunk((prev) => {
        const filtered = prev.tiles.filter((t) => !(t.col === col && t.row === row));
        if (eraseTileMode) {
          return { ...prev, tiles: filtered };
        }
        return {
          ...prev,
          tiles: [
            ...filtered,
            {
              col,
              row,
              terrainTypeId: selectedTileBrush.id,
              label: selectedTileBrush.label,
              material: selectedTileBrush.material,
              color: selectedTileBrush.color,
              textureUrl: (selectedTileBrush as any).textureUrl,
              isLiquid: selectedTileBrush.isLiquid,
              liquidType: (selectedTileBrush as any).liquidType,
              movementCost: (selectedTileBrush as any).movementCost ?? (selectedTileBrush.isLiquid ? 2 : 1),
              elevationOffsetFt: 0
            }
          ]
        };
      });
      return;
    }

    if (activeTool === 'asset') {
      const existing = workingChunk.assets.find(
        (a) =>
          col >= a.col &&
          col < a.col + (a.widthCells || 1) &&
          row >= a.row &&
          row < a.row + (a.heightCells || 1)
      );
      if (existing) {
        setSelectedAssetId(existing.id);
        setSelectedPointId(null);
        return;
      }

      const wCells = Math.min(selectedAssetPreset.w, workingChunk.widthCells - col);
      const hCells = Math.min(selectedAssetPreset.h, workingChunk.heightCells - row);
      const newAsset: ChunkPlacedAsset = {
        id: `asset_${Date.now().toString(36)}`,
        col,
        row,
        widthCells: Math.max(1, wCells),
        heightCells: Math.max(1, hCells),
        offsetX: 0,
        offsetY: 0,
        rotationDeg: 0,
        flipX: false,
        flipY: false,
        keepUpright: selectedAssetPreset.keepUpright,
        type: selectedAssetPreset.type,
        label: selectedAssetPreset.label,
        category: 'Objects',
        shape: selectedAssetPreset.shape,
        color: selectedAssetPreset.color,
        imageUrl: selectedAssetPreset.imageUrl,
        customProps: selectedAssetPreset.unitId ? { unit_id: selectedAssetPreset.unitId } : undefined,
        isInteractive: true,
        isTrap: false,
        coverRating: 'half_cover'
      };
      setWorkingChunk((prev) => ({
        ...prev,
        assets: [...prev.assets, newAsset]
      }));
      setSelectedAssetId(newAsset.id);
      setSelectedPointId(null);
      return;
    }

    if (activeTool === 'slot') {
      const existingSlot = workingChunk.constructionPoints.find(
        (cp) => cp.kind === 'internal_slot' && cp.col === col && cp.row === row
      );
      if (existingSlot) {
        setSelectedPointId(existingSlot.id);
        setSelectedAssetId(null);
        return;
      }

      const newSlot: ChunkConstructionPoint = {
        id: `slot_${Date.now().toString(36)}`,
        label: `${selectedSlotCategory.replace('_', ' ').toUpperCase()} (${col},${row})`,
        kind: 'internal_slot',
        col,
        row,
        slotCategory: selectedSlotCategory,
        footprintCells: [1, 1],
        defaultAssetId: selectedSlotCategory === 'turret_hardpoint' ? 'turret' : 'terminal',
        defaultAssetLabel:
          selectedSlotCategory === 'turret_hardpoint'
            ? 'Automated Defense Turret'
            : selectedSlotCategory === 'loot_cache'
            ? 'Supply Cache Locker'
            : selectedSlotCategory === 'hazard_emitter'
            ? 'Plasma Purge Emitter'
            : 'System Terminal Node',
        defaultShape: selectedSlotCategory === 'turret_hardpoint' ? 'hexagon' : 'rect',
        defaultColor:
          selectedSlotCategory === 'turret_hardpoint' || selectedSlotCategory === 'hazard_emitter'
            ? '#ef4444'
            : selectedSlotCategory === 'loot_cache'
            ? '#10b981'
            : '#22d3ee',
        rotationDeg: 0,
        arcFacingDeg: selectedSlotCategory === 'turret_hardpoint' ? 0 : undefined,
        allowOverride: true,
        assignedProperties: {
          isLocked: selectedSlotCategory === 'loot_cache',
          hackDc: 14,
          breachHp: 50,
          coverRating: 'half_cover',
          isArmed:
            selectedSlotCategory === 'turret_hardpoint' ||
            selectedSlotCategory === 'hazard_emitter',
          factionDesignation: 'Neutral'
        }
      };

      setWorkingChunk((prev) => ({
        ...prev,
        constructionPoints: [...prev.constructionPoints, newSlot]
      }));
      setSelectedPointId(newSlot.id);
      setSelectedAssetId(null);
      return;
    }

    if (activeTool === 'socket') {
      // Determine closest outer perimeter edge to (col, row)
      const W = workingChunk.widthCells;
      const H = workingChunk.heightCells;
      const distN = row;
      const distS = H - 1 - row;
      const distW = col;
      const distE = W - 1 - col;
      const minDist = Math.min(distN, distS, distW, distE);

      let edge: CardinalEdge = 'north';
      let cellOffset = col;
      if (minDist === distN) {
        edge = 'north';
        cellOffset = Math.min(W - selectedSocketSpan, col);
      } else if (minDist === distS) {
        edge = 'south';
        cellOffset = Math.min(W - selectedSocketSpan, col);
      } else if (minDist === distE) {
        edge = 'east';
        cellOffset = Math.min(H - selectedSocketSpan, row);
      } else {
        edge = 'west';
        cellOffset = Math.min(H - selectedSocketSpan, row);
      }
      cellOffset = Math.max(0, cellOffset);

      const existingSocket = workingChunk.constructionPoints.find(
        (cp) =>
          cp.kind === 'perimeter_socket' &&
          cp.edge === edge &&
          cp.cellOffset === cellOffset
      );
      if (existingSocket) {
        setSelectedPointId(existingSocket.id);
        setSelectedAssetId(null);
        return;
      }

      const newSocket: ChunkConstructionPoint = {
        id: `sock_${edge}_${Date.now().toString(36)}`,
        label: `${edge.toUpperCase()} ${selectedSocketType} Socket`,
        kind: 'perimeter_socket',
        col,
        row,
        edge,
        cellOffset,
        spanCells: selectedSocketSpan,
        socketType: selectedSocketType,
        autoSpawnDoor: true,
        defaultDoorType: selectedSocketType === 'airlock' ? 'airlock' : 'bulkhead',
        doorLockDc: 14,
        breachHp: 65,
        footprintCells: [1, 1],
        defaultAssetId: null,
        defaultShape: 'rect',
        defaultColor: '#10b981',
        rotationDeg: 0,
        allowOverride: true,
        assignedProperties: { hackDc: 14, breachHp: 65 }
      };

      setWorkingChunk((prev) => ({
        ...prev,
        constructionPoints: [...prev.constructionPoints, newSocket]
      }));
      setSelectedPointId(newSocket.id);
      setSelectedAssetId(null);
      return;
    }

    if (activeTool === 'light') {
      const existingLight = workingChunk.lights.find(
        (l) => l.col === col && l.row === row
      );
      if (existingLight) {
        setWorkingChunk((prev) => ({
          ...prev,
          lights: prev.lights.filter((l) => l.id !== existingLight.id)
        }));
        return;
      }
      setWorkingChunk((prev) => ({
        ...prev,
        lights: [
          ...prev.lights,
          {
            id: `light_${Date.now().toString(36)}`,
            col,
            row,
            offsetX: 0.5,
            offsetY: 0.5,
            radiusCells: 3.5,
            color: '#38bdf8',
            intensity: 0.85,
            animation: 'steady',
            label: `Luminaire (${col},${row})`
          }
        ]
      }));
      return;
    }

    if (activeTool === 'wall') {
      let edge: 'north' | 'south' | 'east' | 'west' = wallEdgeMode === 'auto' ? 'north' : wallEdgeMode;
      if (wallEdgeMode === 'auto' && event?.currentTarget) {
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const relX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
          const relY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
          const dists: Array<{ dir: 'north' | 'south' | 'west' | 'east'; d: number }> = [
            { dir: 'north', d: relY },
            { dir: 'south', d: 1 - relY },
            { dir: 'west', d: relX },
            { dir: 'east', d: 1 - relX }
          ];
          dists.sort((a, b) => a.d - b.d);
          edge = dists[0]!.dir;
        }
      }

      const p1 =
        edge === 'north'
          ? { x: col, y: row }
          : edge === 'south'
          ? { x: col, y: row + 1 }
          : edge === 'west'
          ? { x: col, y: row }
          : { x: col + 1, y: row };
      const p2 =
        edge === 'north'
          ? { x: col + 1, y: row }
          : edge === 'south'
          ? { x: col + 1, y: row + 1 }
          : edge === 'west'
          ? { x: col, y: row + 1 }
          : { x: col + 1, y: row + 1 };

      setWorkingChunk((prev) => {
        const W = prev.widthCells;
        const H = prev.heightCells;
        const boundaryCardinal: CardinalEdge | undefined =
          (row === 0 && edge === 'north')
            ? 'north'
            : (row === H - 1 && edge === 'south')
            ? 'south'
            : (col === 0 && edge === 'west')
            ? 'west'
            : (col === W - 1 && edge === 'east')
            ? 'east'
            : undefined;
        const makeWallPayload = (segP1: { x: number; y: number }, segP2: { x: number; y: number }, wType = selectedWallType) => ({
          id: `w_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          p1: segP1,
          p2: segP2,
          type: wType,
          doorState: wType === 'door' ? ('closed' as const) : null,
          label: wType === 'door' ? 'Bulkhead Door' : (wType === 'window' ? 'Viewport Glass' : 'Bulkhead Wall'),
          breachHp: wType === 'door' ? 60 : 120,
          maxBreachHp: wType === 'door' ? 60 : 120,
          hackDc: wType === 'door' ? 14 : null,
          athleticsDc: 20,
          isSecret: false,
          ...(boundaryCardinal ? { cardinalEdge: boundaryCardinal } : {})
        });

        const existingIdx = prev.walls.findIndex(
          (w) =>
            (w.p1.x === p1.x && w.p1.y === p1.y && w.p2.x === p2.x && w.p2.y === p2.y) ||
            (w.p1.x === p2.x && w.p1.y === p2.y && w.p2.x === p1.x && w.p2.y === p1.y)
        );
        if (existingIdx >= 0) {
          const existingWall = prev.walls[existingIdx];
          if (!existingWall) return prev;
          const nextWalls = [...prev.walls];
          if (existingWall.type === selectedWallType) {
            nextWalls.splice(existingIdx, 1);
          } else {
            nextWalls[existingIdx] = {
              ...existingWall,
              type: selectedWallType,
              doorState: selectedWallType === 'door' ? 'closed' : null,
              label: selectedWallType === 'door' ? 'Bulkhead Door' : 'Bulkhead Wall',
              breachHp: selectedWallType === 'door' ? 60 : 120,
              maxBreachHp: selectedWallType === 'door' ? 60 : 120,
              hackDc: selectedWallType === 'door' ? 14 : null
            };
          }
          return { ...prev, walls: nextWalls };
        }

        // Split any longer collinear wall covering [p1, p2] so placing a door/window does not duplicate wall geometry
        const isHoriz = p1.y === p2.y;
        const sa = isHoriz ? Math.min(p1.x, p2.x) : Math.min(p1.y, p2.y);
        const sb = isHoriz ? Math.max(p1.x, p2.x) : Math.max(p1.y, p2.y);
        const containingIdx = prev.walls.findIndex((w) => {
          if (isHoriz && w.p1.y === p1.y && w.p2.y === p1.y) {
            const wa = Math.min(w.p1.x, w.p2.x);
            const wb = Math.max(w.p1.x, w.p2.x);
            return wa <= sa && wb >= sb;
          }
          if (!isHoriz && w.p1.x === p1.x && w.p2.x === p1.x) {
            const wa = Math.min(w.p1.y, w.p2.y);
            const wb = Math.max(w.p1.y, w.p2.y);
            return wa <= sa && wb >= sb;
          }
          return false;
        });

        if (containingIdx >= 0) {
          const parentWall = prev.walls[containingIdx];
          if (!parentWall) return prev;
          const nextWalls = [...prev.walls];
          nextWalls.splice(containingIdx, 1);
          const wa = isHoriz ? Math.min(parentWall.p1.x, parentWall.p2.x) : Math.min(parentWall.p1.y, parentWall.p2.y);
          const wb = isHoriz ? Math.max(parentWall.p1.x, parentWall.p2.x) : Math.max(parentWall.p1.y, parentWall.p2.y);
          if (wa < sa) {
            nextWalls.push({
              ...parentWall,
              id: `${parentWall.id}_a_${Math.random().toString(36).slice(2, 5)}`,
              p1: isHoriz ? { x: wa, y: p1.y } : { x: p1.x, y: wa },
              p2: isHoriz ? { x: sa, y: p1.y } : { x: p1.x, y: sa }
            });
          }
          if (sb < wb) {
            nextWalls.push({
              ...parentWall,
              id: `${parentWall.id}_b_${Math.random().toString(36).slice(2, 5)}`,
              p1: isHoriz ? { x: sb, y: p1.y } : { x: p1.x, y: sb },
              p2: isHoriz ? { x: wb, y: p1.y } : { x: p1.x, y: wb }
            });
          }
          nextWalls.push(makeWallPayload(p1, p2));
          return { ...prev, walls: nextWalls };
        }

        return {
          ...prev,
          walls: [
            ...prev.walls,
            makeWallPayload(p1, p2)
          ]
        };
      });
    }
  };

  const selectedPoint = workingChunk.constructionPoints.find((cp) => cp.id === selectedPointId) || null;
  const selectedAsset = workingChunk.assets.find((a) => a.id === selectedAssetId) || null;

  const updateSelectedPoint = (updates: Partial<ChunkConstructionPoint>) => {
    if (!selectedPointId) return;
    setWorkingChunk((prev) => ({
      ...prev,
      constructionPoints: prev.constructionPoints.map((cp) =>
        cp.id === selectedPointId ? { ...cp, ...updates } : cp
      )
    }));
  };

  const updateSelectedAsset = (updates: Partial<ChunkPlacedAsset>) => {
    if (!selectedAssetId) return;
    setWorkingChunk((prev) => ({
      ...prev,
      assets: prev.assets.map((a) => (a.id === selectedAssetId ? { ...a, ...updates } : a))
    }));
  };

  const handleSaveCurrentBlueprint = () => {
    const updated: MapChunkBlueprint = {
      ...workingChunk,
      isCustom: true,
      updatedAt: new Date().toISOString()
    };
    updated.thumbnailUrl = renderChunkThumbnailDataUrl(updated);
    setWorkingChunk(updated);
    onSaveChunk(updated);
    showToast({
      type: 'success',
      text: `Saved Map Chunk Blueprint "${updated.name}" (${updated.widthCells}x${updated.heightCells}).`
    });
  };

  const cellPx = Math.min(
    48,
    Math.max(
      26,
      Math.floor(420 / Math.max(transformedPreview.widthCells, transformedPreview.heightCells))
    )
  );
  const gridWidthPx = transformedPreview.widthCells * cellPx;
  const gridHeightPx = transformedPreview.heightCells * cellPx;

  const content = (
    <div className="flex-1 flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden font-sans select-none">
      {/* Top Studio Header Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-cyan-900/60 shadow-md gap-2">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-400">
            <Blocks className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-mono font-bold tracking-wider uppercase text-cyan-300">
                Chunk Forge Studio & Construction Point Workbench
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-700/50">
                Hybrid Chunk / Tile System
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              Build reusable multi-tile prefabs with perimeter snap sockets, internal asset hardpoints, and D4 (90° CW + H/V Flip) transforms.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleCreateNewBlankChunk}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-cyan-400" />
            <span>New Blank Chunk</span>
          </button>

          <button
            type="button"
            onClick={handleDuplicateChunk}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-purple-400" />
            <span>Clone Variant</span>
          </button>

          <button
            type="button"
            onClick={handleSaveCurrentBlueprint}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold shadow-md shadow-emerald-950/60 transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Blueprint</span>
          </button>

          {onSelectChunkToStamp && (
            <button
              type="button"
              onClick={() =>
                onSelectChunkToStamp(workingChunk, {
                  rotationDeg: previewRotationDeg,
                  flipX: previewFlipX,
                  flipY: previewFlipY
                })
              }
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-mono font-bold shadow-md shadow-cyan-950/60 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Stamp on Map Canvas</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {!isEmbeddedTab && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 border border-slate-700 cursor-pointer"
              title="Close Chunk Studio"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main 3-Column Studio Body */}
      <div className="flex-1 grid grid-cols-12 min-h-0 overflow-hidden">
        <ChunkPaletteRail
          filteredCatalog={filteredCatalog}
          workingChunk={workingChunk}
          setWorkingChunk={setWorkingChunk}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSelectCatalogChunk={handleSelectCatalogChunk}
          handleCreateNewBlankChunk={handleCreateNewBlankChunk}
          onDeleteChunk={onDeleteChunk}
          pushChunkUndo={pushChunkUndo}
        />
        <ChunkGridCanvas
          activeTool={activeTool}
          setActiveTool={setActiveTool}
          allTileBrushes={allTileBrushes}
          selectedTileBrush={selectedTileBrush}
          setSelectedTileBrush={setSelectedTileBrush}
          eraseTileMode={eraseTileMode}
          setEraseTileMode={setEraseTileMode}
          handleFillFloorTiles={handleFillFloorTiles}
          isChunkTileSynthOpen={isChunkTileSynthOpen}
          setIsChunkTileSynthOpen={setIsChunkTileSynthOpen}
          chunkSynthPrompt={chunkSynthPrompt}
          setChunkSynthPrompt={setChunkSynthPrompt}
          isChunkSynthLoading={isChunkSynthLoading}
          handleChunkPromptSynth={handleChunkPromptSynth}
          handleSynthesizeChunkTileBrush={handleSynthesizeChunkTileBrush}
          HIFI_CHROMA_TILE_PRESETS={HIFI_CHROMA_TILE_PRESETS}
          selectedWallType={selectedWallType}
          setSelectedWallType={setSelectedWallType}
          wallEdgeMode={wallEdgeMode}
          setWallEdgeMode={setWallEdgeMode}
          allAssetPresets={allAssetPresets}
          selectedAssetPreset={selectedAssetPreset}
          setSelectedAssetPreset={setSelectedAssetPreset}
          selectedSocketType={selectedSocketType}
          setSelectedSocketType={setSelectedSocketType}
          selectedSocketSpan={selectedSocketSpan}
          setSelectedSocketSpan={setSelectedSocketSpan}
          selectedSlotCategory={selectedSlotCategory}
          setSelectedSlotCategory={setSelectedSlotCategory}
          previewRotationDeg={previewRotationDeg}
          setPreviewRotationDeg={setPreviewRotationDeg}
          previewFlipX={previewFlipX}
          setPreviewFlipX={setPreviewFlipX}
          previewFlipY={previewFlipY}
          setPreviewFlipY={setPreviewFlipY}
          isPreviewTransformed={isPreviewTransformed}
          handleBakeTransformIntoBlueprint={handleBakeTransformIntoBlueprint}
          transformedPreview={transformedPreview}
          cellPx={cellPx}
          gridWidthPx={gridWidthPx}
          gridHeightPx={gridHeightPx}
          isCellDraggingRef={isCellDraggingRef}
          handleCellClick={handleCellClick}
          selectedPointId={selectedPointId}
          setSelectedPointId={setSelectedPointId}
          selectedAssetId={selectedAssetId}
          setSelectedAssetId={setSelectedAssetId}
          chunkUndoStack={chunkUndoStack}
          handleChunkUndo={handleChunkUndo}
          pushChunkUndo={pushChunkUndo}
        />
        <ChunkInspectorPanel
          workingChunk={workingChunk}
          setWorkingChunk={setWorkingChunk}
          selectedPoint={selectedPoint}
          selectedAsset={selectedAsset}
          selectedPointId={selectedPointId}
          setSelectedPointId={setSelectedPointId}
          selectedAssetId={selectedAssetId}
          setSelectedAssetId={setSelectedAssetId}
          updateSelectedPoint={updateSelectedPoint}
          updateSelectedAsset={updateSelectedAsset}
          pushChunkUndo={pushChunkUndo}
        />
      </div>
    </div>
  );

  if (isEmbeddedTab) {
    return content;
  }

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-7xl h-[90vh] rounded-xl border border-cyan-500/40 overflow-hidden shadow-2xl flex flex-col">
        {content}
      </div>
    </div>
  );
};
export default ChunkStudioModal;
