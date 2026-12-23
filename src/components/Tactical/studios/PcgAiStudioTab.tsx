/**
 * @file PcgAiStudioTab.tsx
 * @description Master Procedural Content Generation (PCG) & AI Co-Pilot Studio Tab.
 * Absorbs 100% of procedural landmass capabilities (Simplex, Cellular, Voronoi, Biomes, Rivers, Erosion)
 * and delivers full granular user control across all Tangent SF RP map types:
 * - Planetary & Continental Landmass
 * - Starship & Orbital Deckplans (BSP partitioning with symmetry & hull armor)
 * - Subterranean Caverns & Alien Hives (Cellular Automata with liquid pools & organic tendrils)
 * - Mining Complexes & Drill Shafts (Drunkard's Walk with excavation chambers & rail tracks)
 * - Modular Outposts & Station Modules (Wave Function Collapse & socket assemblies)
 * - Story Flowchart Outposts (Node-Graph Layout Solver with interactive editable room chains)
 * - Gemini Spatial Decorator & Encounter Scripter (Natural language interior dressing)
 *
 * Includes Interactive 2D HTML5 Preview, Direct Tactile Painting/Editing Brush,
 * One-Click Post-Processing Passes (Smoothing, Breach Damage, Auto-Doors, Auto-Lighting, Tactical Scatter),
 * and direct deployment to the Tactical Battlemap Canvas.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  RefreshCw 
} from 'lucide-react';
import Split from 'react-split';

import { CellularAutomataCaverns } from '../../../engine/pcg/CellularAutomataCaverns';
import { DrunkardsWalkTunnel } from '../../../engine/pcg/DrunkardsWalkTunnel';
import { NodeGraphLayoutSolver, type StoryFlowNode, type StoryFlowEdge } from '../../../engine/pcg/NodeGraphLayoutSolver';
import { SemanticZoneMask, SemanticFlag } from '../../../engine/executor/SemanticZoneMask';
import { PCGExecutor } from '../../../engine/executor/PCGExecutor';
import type { AssetUnit } from '../../../schemas/assetUnitSchema';
import coreSeedUnits from '../../../data/seed_units/science_fantasy_core.json';
import { useAssetUnitStore } from '../../../engine/assets/assetUnitStore';
import { generateLandmassGrid, createPRNG } from '../constants/landmassGenerator';
import {
  applyStarshipSymmetryAndTheme,
  applyMiningBranchesAndRails,
  applyOutpostPerimeterWall
} from './pcgGridHelpers';

export type PcgMapType = 
  | 'planetary' 
  | 'starship' 
  | 'caverns' 
  | 'mining' 
  | 'outpost' 
  | 'nodegraph' 
  | 'decorator';

export interface PcgCommitPayload {
  terrains?: any[];
  objects?: any[];
  lines?: any[];
  lights?: any[];
  walls?: any[];
  fog?: any[];
  atmosphere?: any;
  replaceExisting?: boolean;
}

export interface PcgAiStudioTabProps {
  currentMap?: any;
  mapWidthCells?: number;
  mapHeightCells?: number;
  gridSize?: number;
  stageWidth?: number;
  stageHeight?: number;
  terrainRenderMode?: 'organic' | 'hex' | 'grid';
  onCommitPcgSector?: (payload: PcgCommitPayload) => void;
  onApplyPcgTerrain?: (terrainGrid: boolean[][], biomeKey: string, replaceExisting?: boolean) => void;
  onApplyDecorations?: (entities: any[], atmosphere?: any, lights?: any[], doors?: any[]) => void;
  onDeployToCanvas?: () => void;
  isModal?: boolean;
  onCloseModal?: () => void;
}

// --------------------------------------------------------------------------
// PRESETS
// --------------------------------------------------------------------------

import { PlanetaryGeneratorPanel } from './pcg/PlanetaryGeneratorPanel';
import { StarshipBspPanel } from './pcg/StarshipBspPanel';
import { CavernsAndMiningPanel } from './pcg/CavernsAndMiningPanel';
import { OutpostAndStoryGraphPanel } from './pcg/OutpostAndStoryGraphPanel';
import { SpatialDecoratorPanel } from './pcg/SpatialDecoratorPanel';
import { PcgBrushToolbar } from './pcg/PcgBrushToolbar';
import { PcgPreviewColumn } from './pcg/PcgPreviewColumn';
import { usePcgCanvasPreview } from './pcg/usePcgCanvasPreview';
import { deployPcgSector } from './pcg/pcgDeployCompiler';
import { PcgHeaderBar } from './pcg/PcgHeaderBar';
import { PcgUniversalAndPresetsBar } from './pcg/PcgUniversalAndPresetsBar';
// Tactical cell metadata for tactical maps
interface TacticalCell {
  isFloor: boolean;
  isLiquid?: boolean;
  liquidType?: 'magma' | 'acid' | 'water' | 'slime';
  isDoor?: boolean;
  doorType?: 'airlock' | 'bulkhead';
  isBarricaded?: boolean;
  isLight?: boolean;
  lightColor?: string;
  lightAnimation?: 'steady' | 'flicker' | 'pulse';
  isProp?: boolean;
  propName?: string;
  propCategory?: string;
  isBreach?: boolean;
  isCarbonScoring?: boolean;
  isFrozen?: boolean;
  deckTheme?: string;
}

export const PcgAiStudioTab: React.FC<PcgAiStudioTabProps> = ({
  currentMap: _currentMap,
  mapWidthCells = 40,
  mapHeightCells = 30,
  gridSize = 50,
  stageWidth = 4000,
  stageHeight = 3000,
  terrainRenderMode = 'organic',
  onCommitPcgSector,
  onApplyPcgTerrain,
  onApplyDecorations,
  onDeployToCanvas,
  isModal = false,
  onCloseModal
}) => {
  // Active Top PCG Map Mode
  const [activeMapType, setActiveMapType] = useState<PcgMapType>('planetary');

  // Universal Parameters (clamped [10, 80] per axis & <= 3600 total cells)
  const [seed, setSeed] = useState<string>('Terra_Nova_Sector_42');
  const clampGridAxis = (val: number) => Math.min(80, Math.max(10, Math.round(val) || 10));
  const initialW = clampGridAxis(mapWidthCells || 40);
  const initialH = Math.min(clampGridAxis(mapHeightCells || 30), Math.max(10, Math.floor(3600 / initialW)));
  const [widthCells, setWidthCells] = useState<number>(initialW);
  const [heightCells, setHeightCells] = useState<number>(initialH);
  const [cellSizePx, setCellSizePx] = useState<number>(gridSize || 50);

  const updateGridDims = (nextW: number, nextH: number, primary: 'w' | 'h') => {
    let w = clampGridAxis(nextW);
    let h = clampGridAxis(nextH);
    if (w * h > 3600) {
      if (primary === 'w') {
        h = Math.max(10, Math.floor(3600 / w));
      } else {
        w = Math.max(10, Math.floor(3600 / h));
      }
    }
    setWidthCells(w);
    setHeightCells(h);
  };
  const [replaceExisting, setReplaceExisting] = useState<boolean>(true);
  const [layerFlags, setLayerFlags] = useState({
    terrains: true,
    walls: true,
    doors: true,
    lights: true,
    scatters: true
  });

  // Canvas View Controls
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);
  const [showGridOverlay, setShowGridOverlay] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // In-Studio Interactive Painting Tool State
  const [activeBrush, setActiveBrush] = useState<'none' | 'carve' | 'wall' | 'liquid' | 'door' | 'light' | 'crater' | 'freeze' | 'eraser'>('none');
  const [brushSize, setBrushSize] = useState<number>(1);
  const [isMouseDown, setIsMouseDown] = useState<boolean>(false);
  const brushUndoSavedRef = useRef<boolean>(false);
  const passCounterRef = useRef<number>(0);

  // History stack for in-studio edits (Undo)
  const [undoStack, setUndoStack] = useState<TacticalCell[][][]>([]);

  // Split pane ratio state (stored in localStorage for persistent user preference)
  const [splitSizes, setSplitSizes] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('pcg_studio_split_sizes');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 2 && typeof parsed[0] === 'number') {
          return parsed;
        }
      }
    } catch {}
    return [48, 52];
  });

  const handleSplitDragEnd = (newSizes: number[]) => {
    setSplitSizes(newSizes);
    try {
      localStorage.setItem('pcg_studio_split_sizes', JSON.stringify(newSizes));
    } catch {}
  };

  // --------------------------------------------------------------------------
  // GENERATOR SPECIFIC STATES
  // --------------------------------------------------------------------------

  // 1. Planetary Landmass State
  const [plAlgorithm, setPlAlgorithm] = useState<'simplex' | 'cellular' | 'voronoi'>('simplex');
  const [plOceanLevel, setPlOceanLevel] = useState<number>(45);
  const [plScale, setPlScale] = useState<number>(60);
  const [plOctaves, setPlOctaves] = useState<number>(6);
  const [plRoughness, setPlRoughness] = useState<number>(0.50);
  const [plClimateBias, setPlClimateBias] = useState<number>(0);
  const [plScatterDensity, setPlScatterDensity] = useState<number>(40);
  const [plResolution, setPlResolution] = useState<number>(200);
  const [plErosionPasses, setPlErosionPasses] = useState<number>(2);
  const [plEnableFalloff, setPlEnableFalloff] = useState<boolean>(true);
  const [plEnableRivers, setPlEnableRivers] = useState<boolean>(true);
  const [plEnableDomainWarp, setPlEnableDomainWarp] = useState<boolean>(true);
  const [plPaletteKey, setPlPaletteKey] = useState<string>('terrestrial');
  const [plRenderMode, setPlRenderMode] = useState<'organic' | 'hex'>(terrainRenderMode === 'hex' ? 'hex' : 'organic');
  const [plGridResult, setPlGridResult] = useState<any>(null);

  // 2. Starship Deckplan State
  const [ssDepth, setSsDepth] = useState<number>(4);
  const [ssSymmetry, setSsSymmetry] = useState<'none' | 'bilateral' | 'fore_aft'>('bilateral');
  const [ssCorridorWidth, setSsCorridorWidth] = useState<number>(2);
  const [ssHullArmor, setSsHullArmor] = useState<number>(2);
  const [ssAirlockCount, setSsAirlockCount] = useState<number>(4);
  const [ssTheme, setSsTheme] = useState<string>('metal_deck');

  // 3. Subterranean Caverns State
  const [caFillProb, setCaFillProb] = useState<number>(0.45);
  const [caSmoothIters, setCaSmoothIters] = useState<number>(5);
  const [caConnectPockets, setCaConnectPockets] = useState<boolean>(true);
  const [caLiquidRatio, setCaLiquidRatio] = useState<number>(0.20);
  const [caLiquidType, setCaLiquidType] = useState<'magma' | 'acid' | 'water' | 'slime'>('water');
  const [caScatterDensity, setCaScatterDensity] = useState<number>(30);

  // 4. Mining Complexes State
  const [dwFloorRatio, setDwFloorRatio] = useState<number>(0.32);
  const [dwStraightBias, setDwStraightBias] = useState<number>(0.45);
  const [dwBranches, setDwBranches] = useState<number>(4);
  const [dwChambers, setDwChambers] = useState<number>(4);
  const [dwRailTracks, setDwRailTracks] = useState<boolean>(true);

  // 5. Modular Outposts State
  const [opModuleSize, setOpModuleSize] = useState<number>(6);
  const [opOpenRatio, setOpOpenRatio] = useState<number>(0.45);
  const [opPerimeterWall, setOpPerimeterWall] = useState<boolean>(true);
  const [opBlastDoors, setOpBlastDoors] = useState<boolean>(true);

  // 6. Story Flowchart State
  const [storyNodes, setStoryNodes] = useState<StoryFlowNode[]>([
    { id: 'airlock', name: 'Primary Airlock', widthCells: 5, heightCells: 4 },
    { id: 'decon', name: 'Decontamination Chamber', widthCells: 4, heightCells: 4 },
    { id: 'security', name: 'Armory & Security', widthCells: 5, heightCells: 5 },
    { id: 'research', name: 'Xeno-Biology Lab', widthCells: 7, heightCells: 6 },
    { id: 'reactor', name: 'Plasma Reactor Core', widthCells: 6, heightCells: 6 }
  ]);
  const [storyEdges, setStoryEdges] = useState<StoryFlowEdge[]>([
    { fromNodeId: 'airlock', toNodeId: 'decon' },
    { fromNodeId: 'decon', toNodeId: 'security' },
    { fromNodeId: 'security', toNodeId: 'research' },
    { fromNodeId: 'research', toNodeId: 'reactor' }
  ]);
  const [newNodeName, setNewNodeName] = useState('');

  // 7. Rule-Based Spatial Decorator State
  const [aiPrompt, setAiPrompt] = useState<string>('Derelict corporate research lab with heavy tactical cover, plasma hazards, and barricaded blast doors.');
  const [isAiRunning, setIsAiRunning] = useState<boolean>(false);
  const [decoratorCompleted, setDecoratorCompleted] = useState<boolean>(false);
  const [aiLogs, setAiLogs] = useState<string[]>([]);

  // Master Active Tactical Grid (for non-planetary map types)
  const [tacticalGrid, setTacticalGrid] = useState<TacticalCell[][]>([]);
  const tacticalGridRef = useRef<TacticalCell[][]>([]);
  tacticalGridRef.current = tacticalGrid;

  // Marching Squares Mode toggle for organic beveled contours vs blocky tiles
  const [useMarchingSquares, setUseMarchingSquares] = useState<boolean>(true);

  // Randomize Seed
  const handleRandomizeSeed = () => {
    const randomHex = Math.floor(Math.random() * 0xFFFFFF).toString(16).toUpperCase();
    setSeed(`Sector_${randomHex}`);
  };

  // --------------------------------------------------------------------------
  // TACTICAL GENERATOR IMPLEMENTATIONS
  // --------------------------------------------------------------------------

  // A. Generate Starship Deckplan
  const runGenerateStarship = useCallback(() => {
    const rng = createPRNG(seed + '_ss');
    const cols = widthCells;
    const rows = heightCells;
    const grid: TacticalCell[][] = Array.from({ length: rows }, () => 
      Array.from({ length: cols }, () => ({ isFloor: false }))
    );

    // 1. Carve Starship Hull Contour (Tapered bow, main hull, engine nacelles at stern)
    const midY = Math.floor(rows / 2);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const normX = c / cols;
        const distFromCenterY = Math.abs(r - midY) / midY;

        let maxHalfWidth = 0.85;
        if (normX < 0.25) {
          // Bow taper
          maxHalfWidth = 0.2 + (normX / 0.25) * 0.65;
        } else if (normX > 0.80) {
          // Stern flare / engines
          maxHalfWidth = 0.95;
        }

        // Inside hull boundary check
        if (distFromCenterY < maxHalfWidth && c >= ssHullArmor && c < cols - ssHullArmor && r >= ssHullArmor && r < rows - ssHullArmor) {
          const cell = grid[r]?.[c];
          if (cell) cell.isFloor = true;
        }
      }
    }

    // 2. Partition internal rooms using recursive subdivision
    const roomMargin = 1;
    const compartments: { x1: number, y1: number, x2: number, y2: number }[] = [];

    const partition = (x1: number, y1: number, x2: number, y2: number, currentDepth: number) => {
      if (currentDepth <= 0 || (x2 - x1) < 8 || (y2 - y1) < 6) {
        compartments.push({ x1, y1, x2, y2 });
        return;
      }

      const splitVert = (x2 - x1) > (y2 - y1);
      if (splitVert) {
        const splitX = Math.floor(x1 + (x2 - x1) * (0.4 + rng() * 0.2));
        partition(x1, y1, splitX, y2, currentDepth - 1);
        partition(splitX + 1, y1, x2, y2, currentDepth - 1);
      } else {
        const splitY = Math.floor(y1 + (y2 - y1) * (0.4 + rng() * 0.2));
        partition(x1, y1, x2, splitY, currentDepth - 1);
        partition(x1, splitY + 1, x2, y2, currentDepth - 1);
      }
    };

    partition(ssHullArmor + 1, ssHullArmor + 1, cols - ssHullArmor - 2, rows - ssHullArmor - 2, ssDepth);

    // Carve main centerline spinal corridor
    for (let c = ssHullArmor + 1; c < cols - ssHullArmor - 2; c++) {
      for (let w = 0; w < ssCorridorWidth; w++) {
        const r = midY - Math.floor(ssCorridorWidth / 2) + w;
        const cell = r >= 0 && r < rows ? grid[r]?.[c] : undefined;
        if (cell) cell.isFloor = true;
      }
    }

    // Carve room boundaries & doorways
    for (const comp of compartments) {
      // Hollow room interior
      for (let r = comp.y1 + roomMargin; r <= comp.y2 - roomMargin; r++) {
        for (let c = comp.x1 + roomMargin; c <= comp.x2 - roomMargin; c++) {
          const cell = r >= 0 && r < rows && c >= 0 && c < cols ? grid[r]?.[c] : undefined;
          if (cell) cell.isFloor = true;
        }
      }

      // Add room doorway to spinal corridor or adjacent hallway
      const doorCol = Math.floor((comp.x1 + comp.x2) / 2);
      const doorRow = comp.y1;
      const doorCell = doorRow >= 0 && doorRow < rows && doorCol >= 0 && doorCol < cols ? grid[doorRow]?.[doorCol] : undefined;
      if (doorCell) {
        doorCell.isFloor = true;
        doorCell.isDoor = true;
        doorCell.doorType = 'bulkhead';
      }

      // Place central light in room
      const centerCol = Math.floor((comp.x1 + comp.x2) / 2);
      const centerRow = Math.floor((comp.y1 + comp.y2) / 2);
      const centerCell = centerRow >= 0 && centerRow < rows && centerCol >= 0 && centerCol < cols ? grid[centerRow]?.[centerCol] : undefined;
      if (centerCell) {
        centerCell.isLight = true;
        centerCell.lightColor = '#38bdf8';
      }
    }

    // Apply bilateral or fore_aft symmetry & deck theme styling
    applyStarshipSymmetryAndTheme(grid, ssSymmetry, ssTheme);

    // Place Airlocks on outer perimeter
    let airlocksPlaced = 0;
    const airlockPositions = [
      { c: Math.floor(cols * 0.3), r: ssHullArmor },
      { c: Math.floor(cols * 0.3), r: rows - 1 - ssHullArmor },
      { c: Math.floor(cols * 0.7), r: ssHullArmor },
      { c: Math.floor(cols * 0.7), r: rows - 1 - ssHullArmor },
      { c: cols - ssHullArmor - 1, r: midY }
    ];

    for (const pos of airlockPositions) {
      if (airlocksPlaced >= ssAirlockCount) break;
      const airlockCell = pos.r >= 0 && pos.r < rows && pos.c >= 0 && pos.c < cols ? grid[pos.r]?.[pos.c] : undefined;
      if (airlockCell) {
        airlockCell.isFloor = true;
        airlockCell.isDoor = true;
        airlockCell.doorType = 'airlock';
        airlocksPlaced++;
      }
    }

    setTacticalGrid(grid);
  }, [seed, widthCells, heightCells, ssDepth, ssSymmetry, ssCorridorWidth, ssHullArmor, ssAirlockCount, ssTheme]);

  // B. Generate Caverns & Hives
  const runGenerateCaverns = useCallback(() => {
    const rng = createPRNG(seed + '_cav');
    const cols = widthCells;
    const rows = heightCells;

    const boolGrid = CellularAutomataCaverns.generateCavern({
      width: cols,
      height: rows,
      fillProbability: caFillProb,
      smoothIterations: caSmoothIters,
      connectPockets: caConnectPockets
    }, rng);

    const grid: TacticalCell[][] = Array.from({ length: rows }, () => 
      Array.from({ length: cols }, () => ({ isFloor: false }))
    );

    let floorCount = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const isF = boolGrid[r]?.[c] ?? false;
        const cell = grid[r]?.[c];
        if (cell) cell.isFloor = isF;
        if (isF) floorCount++;
      }
    }

    // Flood lowest / central basins with liquid pools
    const midX = Math.floor(cols / 2);
    const midY = Math.floor(rows / 2);
    const maxRadius = Math.min(cols, rows) * 0.35;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = grid[r]?.[c];
        if (!cell?.isFloor) continue;
        const dist = Math.hypot(c - midX, r - midY);
        if (dist < maxRadius && rng() < caLiquidRatio) {
          cell.isLiquid = true;
          cell.liquidType = caLiquidType;
        }
      }
    }

    // Scatter stalagmites / bio-hazards
    for (let r = 1; r < rows - 1; r++) {
      for (let c = 1; c < cols - 1; c++) {
        const cell = grid[r]?.[c];
        if (cell && cell.isFloor && !cell.isLiquid && rng() < (caScatterDensity / 100) * 0.15) {
          cell.isProp = true;
          cell.propName = caLiquidType === 'slime' ? 'Bio-Chitin Spire' : 'Crystalline Stalagmite';
          cell.propCategory = 'prop';
        }
      }
    }

    // Add glowing bioluminescent lights near liquids
    for (let r = 2; r < rows - 2; r += 4) {
      for (let c = 2; c < cols - 2; c += 4) {
        const cell = grid[r]?.[c];
        if (cell?.isLiquid && rng() < 0.4) {
          cell.isLight = true;
          cell.lightColor = caLiquidType === 'magma' ? '#f97316' : caLiquidType === 'acid' ? '#84cc16' : '#06b6d4';
        }
      }
    }

    setTacticalGrid(grid);
  }, [seed, widthCells, heightCells, caFillProb, caSmoothIters, caConnectPockets, caLiquidRatio, caLiquidType, caScatterDensity]);

  // C. Generate Mining Complex
  const runGenerateMining = useCallback(() => {
    const rng = createPRNG(seed + '_mine');
    const cols = widthCells;
    const rows = heightCells;

    const boolGrid = DrunkardsWalkTunnel.generateTunnel({
      width: cols,
      height: rows,
      targetFloorRatio: dwFloorRatio,
      straightBias: dwStraightBias,
      startCol: Math.floor(cols / 2),
      startRow: Math.floor(rows / 2)
    }, rng);

    const grid: TacticalCell[][] = Array.from({ length: rows }, () => 
      Array.from({ length: cols }, () => ({ isFloor: false }))
    );

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = grid[r]?.[c];
        if (cell) cell.isFloor = boolGrid[r]?.[c] ?? false;
      }
    }

    // Stamp excavation chambers at tunnel points
    let chambersLeft = dwChambers;
    for (let r = 3; r < rows - 3; r += 4) {
      for (let c = 3; c < cols - 3; c += 4) {
        const cell = grid[r]?.[c];
        if (chambersLeft > 0 && cell?.isFloor && rng() < 0.25) {
          const roomW = Math.floor(3 + rng() * 3);
          const roomH = Math.floor(3 + rng() * 3);
          for (let dy = -roomH; dy <= roomH; dy++) {
            for (let dx = -roomW; dx <= roomW; dx++) {
              const cr = r + dy;
              const cc = c + dx;
              const target = cr >= 1 && cr < rows - 1 && cc >= 1 && cc < cols - 1 ? grid[cr]?.[cc] : undefined;
              if (target) target.isFloor = true;
            }
          }

          // Light in center of chamber
          cell.isLight = true;
          cell.lightColor = '#f59e0b';
          chambersLeft--;
        }
      }
    }

    // Carve side drift branches & optional mining rail tracks
    applyMiningBranchesAndRails(grid, dwBranches, dwRailTracks, rng);

    setTacticalGrid(grid);
  }, [seed, widthCells, heightCells, dwFloorRatio, dwStraightBias, dwBranches, dwChambers, dwRailTracks]);

  // D. Generate Modular Outpost
  const runGenerateOutpost = useCallback(() => {
    const rng = createPRNG(seed + '_op');
    const cols = widthCells;
    const rows = heightCells;
    const grid: TacticalCell[][] = Array.from({ length: rows }, () => 
      Array.from({ length: cols }, () => ({ isFloor: false }))
    );

    const mSize = opModuleSize;
    const modulesX = Math.floor((cols - 4) / mSize);
    const modulesY = Math.floor((rows - 4) / mSize);

    // Carve modular blocks
    for (let my = 0; my < modulesY; my++) {
      for (let mx = 0; mx < modulesX; mx++) {
        if (rng() < opOpenRatio) {
          const startX = 2 + mx * mSize;
          const startY = 2 + my * mSize;

          // Carve room
          for (let r = startY + 1; r < startY + mSize - 1; r++) {
            for (let c = startX + 1; c < startX + mSize - 1; c++) {
              const cell = r < rows - 1 && c < cols - 1 ? grid[r]?.[c] : undefined;
              if (cell) cell.isFloor = true;
            }
          }

          // Module lighting
          const cX = Math.floor(startX + mSize / 2);
          const cY = Math.floor(startY + mSize / 2);
          const centerCell = cY < rows && cX < cols ? grid[cY]?.[cX] : undefined;
          if (centerCell) {
            centerCell.isLight = true;
            centerCell.lightColor = '#38bdf8';
          }

          // Blast door at module exit
          const doorCell = opBlastDoors && startY + mSize - 1 < rows ? grid[startY + mSize - 1]?.[cX] : undefined;
          if (doorCell) {
            doorCell.isFloor = true;
            doorCell.isDoor = true;
            doorCell.doorType = 'bulkhead';
          }
        }
      }
    }

    // Connect modules with corridors
    for (let my = 0; my < modulesY; my++) {
      const cy = Math.floor(2 + my * mSize + mSize / 2);
      if (cy < rows - 1) {
        for (let c = 2; c < cols - 2; c++) {
          const cell = grid[cy]?.[c];
          if (cell) cell.isFloor = true;
        }
      }
    }

    // Apply optional perimeter security wall ring & gate airlocks
    applyOutpostPerimeterWall(grid, opPerimeterWall, modulesY, mSize);

    setTacticalGrid(grid);
  }, [seed, widthCells, heightCells, opModuleSize, opOpenRatio, opPerimeterWall, opBlastDoors]);

  // E. Generate Story Flowchart
  const runGenerateNodeGraph = useCallback(() => {
    const solution = NodeGraphLayoutSolver.solveLayout(widthCells, heightCells, storyNodes, storyEdges);
    const grid: TacticalCell[][] = Array.from({ length: heightCells }, () => 
      Array.from({ length: widthCells }, () => ({ isFloor: false }))
    );

    for (let r = 0; r < heightCells; r++) {
      for (let c = 0; c < widthCells; c++) {
        const cell = grid[r]?.[c];
        if (cell) cell.isFloor = solution.grid[r]?.[c] ?? false;
      }
    }

    // Mark room labels, doors, and lights
    for (const room of solution.rooms) {
      const cX = Math.floor(room.bounds.col + room.bounds.width / 2);
      const cY = Math.floor(room.bounds.row + room.bounds.height / 2);
      const centerCell = cY < heightCells && cX < widthCells ? grid[cY]?.[cX] : undefined;
      if (centerCell) {
        centerCell.isLight = true;
        centerCell.lightColor = '#38bdf8';
        centerCell.isProp = true;
        centerCell.propName = room.name;
        centerCell.propCategory = 'terminal';
      }

      // Add door on boundary
      const doorCol = room.bounds.col;
      const doorRow = Math.floor(room.bounds.row + room.bounds.height / 2);
      const doorCell = doorRow < heightCells && doorCol < widthCells ? grid[doorRow]?.[doorCol] : undefined;
      if (doorCell) {
        doorCell.isDoor = true;
        doorCell.doorType = 'bulkhead';
      }
    }

    setTacticalGrid(grid);
  }, [widthCells, heightCells, storyNodes, storyEdges]);

  // F. Generate Planetary Landmass Grid (off-thread Web Worker with synchronous fallback)
  const runGeneratePlanetary = useCallback(async () => {
    const resW = plResolution;
    const resH = Math.floor((plResolution * 3) / 4);
    const params = {
      algorithm: plAlgorithm,
      seed,
      width: resW,
      height: resH,
      oceanLevel: plOceanLevel,
      scale: plScale,
      octaves: plOctaves,
      roughness: plRoughness,
      climateBias: plClimateBias,
      erosionPasses: plErosionPasses,
      enableFalloff: plEnableFalloff,
      enableRivers: plEnableRivers,
      enableDomainWarp: plEnableDomainWarp,
      paletteKey: plPaletteKey
    };

    if (typeof Worker !== 'undefined') {
      try {
        const result = await new Promise<any>((resolve, reject) => {
          const worker = new Worker(new URL('../../../workers/landmassWorker.ts', import.meta.url), {
            type: 'module'
          });
          const reqId = `lm_${Date.now().toString(36)}`;
          const timer = setTimeout(() => {
            try { worker.terminate(); } catch {}
            reject(new Error('Landmass worker timed out.'));
          }, 15000);
          worker.onmessage = (ev: MessageEvent<any>) => {
            if (ev.data?.id !== reqId) return;
            clearTimeout(timer);
            try { worker.terminate(); } catch {}
            if (ev.data?.ok) resolve(ev.data.result);
            else reject(new Error(ev.data?.error || 'Landmass worker error'));
          };
          worker.onerror = (err: ErrorEvent) => {
            clearTimeout(timer);
            try { worker.terminate(); } catch {}
            reject(new Error(err?.message || 'Landmass worker crashed'));
          };
          worker.postMessage({ id: reqId, params });
        });
        setPlGridResult(result);
        return;
      } catch {
        // Fallback to synchronous generator cleanly in headless/CSP runtimes
      }
    }

    const result = generateLandmassGrid(params);
    setPlGridResult(result);
  }, [
    seed, 
    plAlgorithm, 
    plResolution, 
    plOceanLevel, 
    plScale, 
    plOctaves, 
    plRoughness, 
    plClimateBias, 
    plErosionPasses, 
    plEnableFalloff, 
    plEnableRivers, 
    plEnableDomainWarp, 
    plPaletteKey
  ]);

  // Master Generator Trigger
  const handleGenerateSector = useCallback(() => {
    switch (activeMapType) {
      case 'planetary':
        runGeneratePlanetary();
        break;
      case 'starship':
        runGenerateStarship();
        break;
      case 'caverns':
        runGenerateCaverns();
        break;
      case 'mining':
        runGenerateMining();
        break;
      case 'outpost':
        runGenerateOutpost();
        break;
      case 'nodegraph':
        runGenerateNodeGraph();
        break;
      case 'decorator':
        if (tacticalGridRef.current.length === 0) {
          runGenerateStarship(); // fallback background only when grid is empty
        }
        break;
    }
  }, [
    activeMapType, 
    runGeneratePlanetary, 
    runGenerateStarship, 
    runGenerateCaverns, 
    runGenerateMining, 
    runGenerateOutpost, 
    runGenerateNodeGraph
  ]);

  // Trigger initial generation on mount or map type switch
  useEffect(() => {
    handleGenerateSector();
  }, [activeMapType, handleGenerateSector]);

  // --------------------------------------------------------------------------
  // LIVE 2D PREVIEW CANVAS RENDERING
  // --------------------------------------------------------------------------

  usePcgCanvasPreview({
    canvasRef, activeMapType, plGridResult, tacticalGrid, widthCells, heightCells,
    showGridOverlay, storyNodes, storyEdges, activeBrush, plRenderMode, useMarchingSquares, zoomLevel
  });

  // --------------------------------------------------------------------------
  // USER EDITING & DIRECT TACTILE BRUSH PAINTING
  // --------------------------------------------------------------------------

  const handleCanvasPaint = (e: React.MouseEvent<HTMLCanvasElement>, recordUndoSnapshot = false) => {
    if (activeBrush === 'none' || activeMapType === 'planetary') return;
    if (!canvasRef.current || tacticalGrid.length === 0) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const rows = tacticalGrid.length;
    const cols = tacticalGrid[0]?.length ?? 0;
    if (cols === 0) return;
    const cellW = canvas.width / cols;
    const cellH = canvas.height / rows;

    const centerCol = Math.floor(clickX / cellW);
    const centerRow = Math.floor(clickY / cellH);

    if (centerCol < 0 || centerCol >= cols || centerRow < 0 || centerRow >= rows) return;

    // Record undo snapshot once per continuous stroke (on pointerdown)
    if (recordUndoSnapshot && !brushUndoSavedRef.current) {
      brushUndoSavedRef.current = true;
      setUndoStack(prev => [...prev.slice(-10), tacticalGrid.map(row => row.map(cell => ({ ...cell })))]);
    }

    // Apply Brush
    setTacticalGrid(prev => {
      const next = prev.map(row => row.map(cell => ({ ...cell })));
      const radius = Math.floor(brushSize / 2);

      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const r = centerRow + dy;
          const c = centerCol + dx;
          if (r >= 0 && r < rows && c >= 0 && c < cols) {
            const row = next[r];
            const cell = row?.[c];
            if (!row || !cell) continue;
            switch (activeBrush) {
              case 'carve':
                if (!cell.isFrozen) cell.isFloor = true;
                break;
              case 'wall':
                if (!cell.isFrozen) {
                  cell.isFloor = false;
                  cell.isLiquid = false;
                  cell.isDoor = false;
                  cell.isLight = false;
                }
                break;
              case 'liquid':
                if (!cell.isFrozen) {
                  cell.isFloor = true;
                  cell.isLiquid = true;
                  cell.liquidType = caLiquidType || 'water';
                }
                break;
              case 'door':
                if (!cell.isFrozen && cell.isFloor) {
                  cell.isDoor = !cell.isDoor;
                  cell.doorType = 'bulkhead';
                }
                break;
              case 'light':
                if (!cell.isFrozen && cell.isFloor) {
                  cell.isLight = !cell.isLight;
                  cell.lightColor = '#38bdf8';
                }
                break;
              case 'crater':
                if (!cell.isFrozen) {
                  cell.isFloor = true;
                  cell.isBreach = true;
                }
                break;
              case 'freeze':
                cell.isFrozen = !cell.isFrozen;
                break;
              case 'eraser':
                if (!cell.isFrozen) {
                  row[c] = { isFloor: false };
                }
                break;
            }
          }
        }
      }
      return next;
    });
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    if (!previous) return;
    setUndoStack(prev => prev.slice(0, -1));
    setTacticalGrid(previous);
  };

  // --------------------------------------------------------------------------
  // ONE-CLICK POST-PROCESSING PIPELINE PASSES
  // --------------------------------------------------------------------------

  // 1. Smoothing Pass (Cellular Automata 4-5 Rule)
  const handlePassSmoothing = () => {
    if (tacticalGrid.length === 0) return;
    const rows = tacticalGrid.length;
    const cols = tacticalGrid[0]?.length ?? 0;
    if (cols === 0) return;

    setUndoStack(prev => [...prev.slice(-10), tacticalGrid.map(row => row.map(cell => ({ ...cell })))]);

    setTacticalGrid(prev => {
      const next = prev.map(row => row.map(cell => ({ ...cell })));
      for (let r = 1; r < rows - 1; r++) {
        for (let c = 1; c < cols - 1; c++) {
          if (prev[r]?.[c]?.isFrozen) continue;
          let wallNeighbors = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dy === 0 && dx === 0) continue;
              if (!prev[r + dy]?.[c + dx]?.isFloor) wallNeighbors++;
            }
          }
          const target = next[r]?.[c];
          if (!target) continue;
          if (wallNeighbors >= 5) {
            target.isFloor = false;
          } else if (wallNeighbors <= 2) {
            target.isFloor = true;
          }
        }
      }
      return next;
    });
  };

  // 2. Hull Breach / Cave Collapse Pass
  const handlePassBreach = () => {
    if (tacticalGrid.length === 0) return;
    const rows = tacticalGrid.length;
    const cols = tacticalGrid[0]?.length ?? 0;
    if (cols === 0) return;

    setUndoStack(prev => [...prev.slice(-10), tacticalGrid.map(row => row.map(cell => ({ ...cell })))]);

    // Blast breach at deterministic PRNG perimeter boundary
    passCounterRef.current += 1;
    const breachRng = createPRNG(`${seed}_breach_${passCounterRef.current}`);
    const breachCol = Math.floor(cols * (0.2 + breachRng() * 0.6));
    const breachRow = breachRng() > 0.5 ? 2 : rows - 3;
    const radius = 3;

    setTacticalGrid(prev => {
      const next = prev.map(row => row.map(cell => ({ ...cell })));
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const r = breachRow + dy;
          const c = breachCol + dx;
          if (r >= 0 && r < rows && c >= 0 && c < cols) {
            const cell = next[r]?.[c];
            if (cell && Math.hypot(dx, dy) <= radius) {
              cell.isFloor = true;
              cell.isBreach = true;
            }
          }
        }
      }
      return next;
    });
  };

  // 3. Auto-Detect Chokepoints & Place Doors
  const handlePassAutoDoors = () => {
    if (tacticalGrid.length === 0) return;
    const rows = tacticalGrid.length;
    const cols = tacticalGrid[0]?.length ?? 0;
    if (cols === 0) return;

    setUndoStack(prev => [...prev.slice(-10), tacticalGrid.map(row => row.map(cell => ({ ...cell })))]);

    setTacticalGrid(prev => {
      const next = prev.map(row => row.map(cell => ({ ...cell })));
      for (let r = 2; r < rows - 2; r++) {
        for (let c = 2; c < cols - 2; c++) {
          if (!prev[r]?.[c]?.isFloor) continue;

          // Horizontal chokepoint (walls above and below, floor left and right)
          const isHorizChoke = !prev[r - 1]?.[c]?.isFloor && !prev[r + 1]?.[c]?.isFloor && Boolean(prev[r]?.[c - 1]?.isFloor) && Boolean(prev[r]?.[c + 1]?.isFloor);
          // Vertical chokepoint (walls left and right, floor above and below)
          const isVertChoke = !prev[r]?.[c - 1]?.isFloor && !prev[r]?.[c + 1]?.isFloor && Boolean(prev[r - 1]?.[c]?.isFloor) && Boolean(prev[r + 1]?.[c]?.isFloor);

          const target = next[r]?.[c];
          if (target && (isHorizChoke || isVertChoke)) {
            target.isDoor = true;
            target.doorType = 'bulkhead';
          }
        }
      }
      return next;
    });
  };

  // 4. Auto-Place Tactical Lighting
  const handlePassAutoLights = () => {
    if (tacticalGrid.length === 0) return;
    const rows = tacticalGrid.length;
    const cols = tacticalGrid[0]?.length ?? 0;
    if (cols === 0) return;

    setUndoStack(prev => [...prev.slice(-10), tacticalGrid.map(row => row.map(cell => ({ ...cell })))]);

    setTacticalGrid(prev => {
      const next = prev.map(row => row.map(cell => ({ ...cell })));
      for (let r = 2; r < rows - 2; r += 5) {
        for (let c = 2; c < cols - 2; c += 5) {
          const cell = next[r]?.[c];
          if (cell && cell.isFloor && !cell.isLiquid) {
            cell.isLight = true;
            cell.lightColor = '#38bdf8';
          }
        }
      }
      return next;
    });
  };

  // 5. Tactical Scatter Pass
  const handlePassTacticalScatter = () => {
    if (tacticalGrid.length === 0) return;
    const rows = tacticalGrid.length;
    const cols = tacticalGrid[0]?.length ?? 0;
    if (cols === 0) return;

    setUndoStack(prev => [...prev.slice(-10), tacticalGrid.map(row => row.map(cell => ({ ...cell })))]);

    passCounterRef.current += 1;
    const scatterRng = createPRNG(`${seed}_scatter_${passCounterRef.current}`);

    setTacticalGrid(prev => {
      const next = prev.map(row => row.map(cell => ({ ...cell })));
      for (let r = 2; r < rows - 2; r++) {
        for (let c = 2; c < cols - 2; c++) {
          const cell = next[r]?.[c];
          if (cell && cell.isFloor && !cell.isFrozen && !cell.isDoor && !cell.isLight && !cell.isLiquid) {
            if (scatterRng() < 0.04) {
              cell.isProp = true;
              cell.propName = 'Tactical Barricade';
              cell.propCategory = 'cover';
            }
          }
        }
      }
      return next;
    });
  };

  // --------------------------------------------------------------------------
  // RUN RULE-BASED SPATIAL DECORATOR SCRIPT
  // --------------------------------------------------------------------------

  const handleRunSpatialDecorator = () => {
    setIsAiRunning(true);
    setDecoratorCompleted(false);
    setAiLogs([
      'Analyzing directive keywords for lighting, blast doors, cover & scorch marks...',
      'Compiling tactical spatial layout into Semantic Zone Mask...'
    ]);

    setTimeout(() => {
      // 1. Record undo state before applying decorator
      if (tacticalGrid.length > 0) {
        setUndoStack(prev => [...prev.slice(-10), tacticalGrid.map(row => row.map(cell => ({ ...cell })))]);
      }

      // 2. Build semantic zone mask from current tactical grid
      const mask = new SemanticZoneMask(widthCells, heightCells);
      for (let r = 0; r < heightCells; r++) {
        for (let c = 0; c < widthCells; c++) {
          const cell = tacticalGrid[r]?.[c];
          if (cell?.isFrozen) {
            mask.setFlag(c, r, SemanticFlag.FROZEN);
          } else if (cell?.isFloor) {
            mask.setFlag(c, r, SemanticFlag.FLOOR);
            if (cell.isDoor) {
              mask.setFlag(c, r, SemanticFlag.DOORWAY);
            }
          } else {
            mask.setFlag(c, r, SemanticFlag.WALL);
          }
        }
      }

      const storeAssets = useAssetUnitStore.getState().assets;
      const catalog = (storeAssets && storeAssets.length > 0)
        ? (storeAssets as unknown as AssetUnit[])
        : (coreSeedUnits as unknown as AssetUnit[]);
      const executor = new PCGExecutor(Date.now());

      // 3. Compile high-specificity prompt into structured directives and execute
      const report = executor.compileAndExecute({
        prompt: aiPrompt,
        catalog,
        mask,
        zone: [0, 0, widthCells - 1, heightCells - 1]
      });

      // 4. Update the live tactical grid so user sees changes in preview immediately
      setTacticalGrid(prev => PCGExecutor.applyToTacticalGrid(prev, report));

      // 5. Update logs and notify (remain on PCG tab so user can inspect preview before clicking "View on Canvas")
      setAiLogs(prev => [
        ...prev,
        ...report.logs,
        `✓ Spatial Decorator Complete: Placed ${report.totalPlaced} entities (${report.doors.length} doors, ${report.lights.length} lights, ${report.bulkheadScorches.length} scorches).`
      ]);
      setIsAiRunning(false);
      setDecoratorCompleted(true);

      // 6. Propagate decorations to MapMaker canvas/stage if callback provided
      if (onApplyDecorations) {
        onApplyDecorations(report.placedEntities, report.atmosphere, report.lights, report.doors);
      }
    }, 450);
  };

  // --------------------------------------------------------------------------
  // MASTER DEPLOY TO BATTLEMAP CANVAS
  // --------------------------------------------------------------------------

  const handleDeployToCanvas = () => deployPcgSector({
    activeMapType, plGridResult, stageWidth, stageHeight, plScatterDensity, seed, plRenderMode,
    onCommitPcgSector, onDeployToCanvas, onApplyPcgTerrain, plPaletteKey,
    tacticalGrid, widthCells, heightCells, cellSizePx, replaceExisting, layerFlags,
    useMarchingSquares, ssHullArmor, ssTheme, caLiquidType, dwRailTracks, opPerimeterWall,
    opBlastDoors, storyNodes, storyEdges, setAiLogs
  });

  // --------------------------------------------------------------------------
  // LIVE SECTOR METRICS
  // --------------------------------------------------------------------------

  const metrics = React.useMemo(() => {
    if (activeMapType === 'planetary') {
      const res = plResolution;
      return {
        totalCells: res * Math.floor((res * 3) / 4),
        walkablePct: 100 - plOceanLevel,
        doors: 0,
        lights: 0,
        scatters: plScatterDensity
      };
    }
    if (tacticalGrid.length === 0) {
      return { totalCells: widthCells * heightCells, walkablePct: 0, doors: 0, lights: 0, scatters: 0 };
    }

    let floorCount = 0;
    let doorCount = 0;
    let lightCount = 0;
    let propCount = 0;

    for (const row of tacticalGrid) {
      for (const cell of row) {
        if (cell.isFloor) floorCount++;
        if (cell.isDoor) doorCount++;
        if (cell.isLight) lightCount++;
        if (cell.isProp) propCount++;
      }
    }

    const total = tacticalGrid.length * (tacticalGrid[0]?.length ?? 0);
    return {
      totalCells: total,
      walkablePct: total > 0 ? Math.round((floorCount / total) * 100) : 0,
      doors: doorCount,
      lights: lightCount,
      scatters: propCount
    };
  }, [activeMapType, plResolution, plOceanLevel, plScatterDensity, tacticalGrid, widthCells, heightCells]);

  return (
    <div className={`flex flex-col h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden ${isModal ? 'p-4' : 'p-6'}`}>
      <PcgHeaderBar
        isModal={isModal}
        onCloseModal={onCloseModal}
        activeMapType={activeMapType}
        setActiveMapType={setActiveMapType}
      />
      <Split
        sizes={splitSizes}
        minSize={[320, 360]}
        gutterSize={8}
        direction="horizontal"
        onDragEnd={handleSplitDragEnd}
        className="flex-1 flex overflow-hidden split-horizontal py-2 min-h-0 w-full"
      >
        {/* Left Column: Granular Controls & Preset Parameters */}
        <div className="h-full flex flex-col gap-4 overflow-y-auto pr-2 min-w-0">

          <PcgUniversalAndPresetsBar
            activeMapType={activeMapType}
            seed={seed} setSeed={setSeed} handleRandomizeSeed={handleRandomizeSeed}
            widthCells={widthCells} heightCells={heightCells} updateGridDims={updateGridDims}
            cellSizePx={cellSizePx} setCellSizePx={setCellSizePx}
            setPlAlgorithm={setPlAlgorithm} setPlOceanLevel={setPlOceanLevel} setPlScale={setPlScale}
            setPlOctaves={setPlOctaves} setPlRoughness={setPlRoughness} setPlClimateBias={setPlClimateBias}
            setPlScatterDensity={setPlScatterDensity} setPlResolution={setPlResolution}
            setPlErosionPasses={setPlErosionPasses} setPlEnableFalloff={setPlEnableFalloff}
            setPlEnableRivers={setPlEnableRivers} setPlPaletteKey={setPlPaletteKey}
            setSsDepth={setSsDepth} setSsSymmetry={setSsSymmetry} setSsCorridorWidth={setSsCorridorWidth}
            setSsHullArmor={setSsHullArmor} setSsAirlockCount={setSsAirlockCount} setSsTheme={setSsTheme}
            setCaFillProb={setCaFillProb} setCaSmoothIters={setCaSmoothIters} setCaLiquidRatio={setCaLiquidRatio}
            setCaLiquidType={setCaLiquidType} setCaScatterDensity={setCaScatterDensity}
            setDwFloorRatio={setDwFloorRatio} setDwStraightBias={setDwStraightBias}
            setDwBranches={setDwBranches} setDwChambers={setDwChambers} setDwRailTracks={setDwRailTracks}
            setOpModuleSize={setOpModuleSize} setOpOpenRatio={setOpOpenRatio}
            setOpPerimeterWall={setOpPerimeterWall} setOpBlastDoors={setOpBlastDoors}
            setAiPrompt={setAiPrompt}
          />
          {/* Granular Generator Controls per Map Type */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4 shadow-lg">
            
            <PlanetaryGeneratorPanel
              activeMapType={activeMapType}
              plRenderMode={plRenderMode} setPlRenderMode={setPlRenderMode}
              plAlgorithm={plAlgorithm} setPlAlgorithm={setPlAlgorithm}
              plPaletteKey={plPaletteKey} setPlPaletteKey={setPlPaletteKey}
              plOceanLevel={plOceanLevel} setPlOceanLevel={setPlOceanLevel}
              plScale={plScale} setPlScale={setPlScale}
              plOctaves={plOctaves} setPlOctaves={setPlOctaves}
              plRoughness={plRoughness} setPlRoughness={setPlRoughness}
              plClimateBias={plClimateBias} setPlClimateBias={setPlClimateBias}
              plScatterDensity={plScatterDensity} setPlScatterDensity={setPlScatterDensity}
              plResolution={plResolution} setPlResolution={setPlResolution}
              plErosionPasses={plErosionPasses} setPlErosionPasses={setPlErosionPasses}
              plEnableFalloff={plEnableFalloff} setPlEnableFalloff={setPlEnableFalloff}
              plEnableRivers={plEnableRivers} setPlEnableRivers={setPlEnableRivers}
              plEnableDomainWarp={plEnableDomainWarp} setPlEnableDomainWarp={setPlEnableDomainWarp}
            />
            <StarshipBspPanel
              activeMapType={activeMapType}
              ssDepth={ssDepth} setSsDepth={setSsDepth}
              ssSymmetry={ssSymmetry} setSsSymmetry={setSsSymmetry}
              ssCorridorWidth={ssCorridorWidth} setSsCorridorWidth={setSsCorridorWidth}
              ssHullArmor={ssHullArmor} setSsHullArmor={setSsHullArmor}
              ssAirlockCount={ssAirlockCount} setSsAirlockCount={setSsAirlockCount}
              ssTheme={ssTheme} setSsTheme={setSsTheme}
            />
            <CavernsAndMiningPanel
              activeMapType={activeMapType}
              caFillProb={caFillProb} setCaFillProb={setCaFillProb}
              caSmoothIters={caSmoothIters} setCaSmoothIters={setCaSmoothIters}
              caConnectPockets={caConnectPockets} setCaConnectPockets={setCaConnectPockets}
              caLiquidRatio={caLiquidRatio} setCaLiquidRatio={setCaLiquidRatio}
              caLiquidType={caLiquidType} setCaLiquidType={setCaLiquidType}
              caScatterDensity={caScatterDensity} setCaScatterDensity={setCaScatterDensity}
              dwFloorRatio={dwFloorRatio} setDwFloorRatio={setDwFloorRatio}
              dwStraightBias={dwStraightBias} setDwStraightBias={setDwStraightBias}
              dwBranches={dwBranches} setDwBranches={setDwBranches}
              dwChambers={dwChambers} setDwChambers={setDwChambers}
              dwRailTracks={dwRailTracks} setDwRailTracks={setDwRailTracks}
            />
            <OutpostAndStoryGraphPanel
              activeMapType={activeMapType}
              opModuleSize={opModuleSize} setOpModuleSize={setOpModuleSize}
              opOpenRatio={opOpenRatio} setOpOpenRatio={setOpOpenRatio}
              opPerimeterWall={opPerimeterWall} setOpPerimeterWall={setOpPerimeterWall}
              opBlastDoors={opBlastDoors} setOpBlastDoors={setOpBlastDoors}
              storyNodes={storyNodes} setStoryNodes={setStoryNodes}
              storyEdges={storyEdges} setStoryEdges={setStoryEdges}
              newNodeName={newNodeName} setNewNodeName={setNewNodeName}
            />
            <SpatialDecoratorPanel
              activeMapType={activeMapType}
              aiPrompt={aiPrompt} setAiPrompt={setAiPrompt}
              isAiRunning={isAiRunning}
              aiLogs={aiLogs}
              decoratorCompleted={decoratorCompleted}
              onDeployToCanvas={onDeployToCanvas}
              handleRunSpatialDecorator={handleRunSpatialDecorator}
            />
            {/* Regenerate Button */}
            <button
              type="button"
              onClick={handleGenerateSector}
              className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-cyan-900 border border-slate-700 hover:border-cyan-500 text-cyan-300 font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Re-Synthesize Procedural Map ({activeMapType.toUpperCase()})</span>
            </button>
          </div>

          <PcgBrushToolbar
            activeMapType={activeMapType}
            undoStack={undoStack}
            handleUndo={handleUndo}
            activeBrush={activeBrush}
            setActiveBrush={setActiveBrush}
            brushSize={brushSize}
            setBrushSize={setBrushSize}
            handlePassSmoothing={handlePassSmoothing}
            handlePassBreach={handlePassBreach}
            handlePassAutoDoors={handlePassAutoDoors}
            handlePassAutoLights={handlePassAutoLights}
            handlePassTacticalScatter={handlePassTacticalScatter}
          />
        </div>
        <PcgPreviewColumn
          activeMapType={activeMapType}
          plResolution={plResolution}
          widthCells={widthCells}
          heightCells={heightCells}
          zoomLevel={zoomLevel}
          setZoomLevel={setZoomLevel}
          showGridOverlay={showGridOverlay}
          setShowGridOverlay={setShowGridOverlay}
          canvasRef={canvasRef}
          activeBrush={activeBrush}
          handleCanvasPaint={handleCanvasPaint}
          setIsMouseDown={setIsMouseDown}
          isMouseDown={isMouseDown}
          metrics={metrics}
          replaceExisting={replaceExisting}
          setReplaceExisting={setReplaceExisting}
          layerFlags={layerFlags}
          setLayerFlags={setLayerFlags}
          handleDeployToCanvas={handleDeployToCanvas}
          brushSize={brushSize}
          brushUndoSavedRef={brushUndoSavedRef}
          useMarchingSquares={useMarchingSquares}
          setUseMarchingSquares={setUseMarchingSquares}
          splitSizes={splitSizes}
          handleSplitDragEnd={handleSplitDragEnd}
        />

      </Split>
    </div>
  );
};

export default PcgAiStudioTab;
