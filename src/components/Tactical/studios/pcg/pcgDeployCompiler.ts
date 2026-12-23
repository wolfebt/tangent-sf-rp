import { convertGridToMapElements } from '../../constants/landmassGenerator';
import { MarchingSquaresAutoTiler } from '../../../../engine/canvas/MarchingSquaresAutoTiler';
import { UniversalVttPackager, type RawWallSegment } from '../../../../engine/compilers/UniversalVttPackager';
import { createWallSegment, WALL_TYPES, DOOR_STATES } from '../../../../schemas/vttWallSchema';
import { resolveStarshipThemeStyle } from '../pcgGridHelpers';

export function deployPcgSector(params: any) {
  const {
    activeMapType, plGridResult, stageWidth, stageHeight, plScatterDensity, seed, plRenderMode,
    onCommitPcgSector, onDeployToCanvas, onApplyPcgTerrain, plPaletteKey,
    tacticalGrid, cellSizePx, replaceExisting, layerFlags,
    useMarchingSquares, 
    setAiLogs
  } = params;

  const enforcePayloadBudget = <T extends { terrains: any[]; objects: any[]; lines?: any[]; lights?: any[]; walls?: any[]; replaceExisting: boolean }>(
    payload: T,
    maxBytes = 850000
  ): { payload: T; compacted: boolean } => {
    if (JSON.stringify(payload).length <= maxBytes) {
      return { payload, compacted: false };
    }
    let nextObjects = (payload.objects || []).slice(0, 200);
    let nextTerrains = (payload.terrains || []).map(({ edgeLines: _el, textureUrl: _tx, ...rest }) => rest);
    let candidate = { ...payload, objects: nextObjects, terrains: nextTerrains } as T;
    if (JSON.stringify(candidate).length <= maxBytes) {
      return { payload: candidate, compacted: true };
    }
    nextObjects = nextObjects.slice(0, 60);
    candidate = { ...candidate, objects: nextObjects } as T;
    if (JSON.stringify(candidate).length <= maxBytes) {
      return { payload: candidate, compacted: true };
    }
    const stride = Math.max(2, Math.ceil(nextTerrains.length / 1800));
    nextTerrains = nextTerrains.filter((_, idx) => idx % stride === 0);
    return {
      payload: { ...candidate, terrains: nextTerrains } as T,
      compacted: true
    };
  };

  const handleDeployToCanvas = () => {
    if (activeMapType === 'planetary') {
      if (!plGridResult) return;
      const { terrains, objects } = convertGridToMapElements(plGridResult, {
        stageWidth,
        stageHeight,
        scatterDensity: plScatterDensity,
        seed,
        renderMode: plRenderMode
      });

      if (onCommitPcgSector) {
        const { payload, compacted } = enforcePayloadBudget({
          terrains,
          objects,
          replaceExisting
        });
        if (compacted) {
          setAiLogs((prev: any) => [...prev, 'ℹ Planetary sector compacted prior to commit to respect Firestore document size limits.']);
        }
        onCommitPcgSector(payload);
      } else if (onApplyPcgTerrain) {
        // fallback
        onApplyPcgTerrain(plGridResult.grid, plPaletteKey, replaceExisting);
      }
    } else {
      // Deploy Tactical Sector (Starship, Cavern, Tunnels, Outposts, Node Graph)
      if (tacticalGrid.length === 0) return;
      const rows = tacticalGrid.length;
      const cols = tacticalGrid[0].length;

      const generatedTerrains: any[] = [];
      const generatedObjects: any[] = [];
      const generatedLines: any[] = [];
      const generatedLights: any[] = [];
      const generatedWalls: any[] = [];
      const rawWallSegments: RawWallSegment[] = [];

      const biomeTheme = activeMapType === 'caverns' 
        ? 'rock_cavern' 
        : activeMapType === 'mining' 
          ? 'dirt_subterranean' 
          : 'metalDecking';

      const getFloorMat = (c: number, r: number) => {
        const cell = tacticalGrid[r]?.[c];
        if (!cell || !cell.isFloor) return undefined;
        return cell.isLiquid ? `liquid_${cell.liquidType || 'magma'}` : 'floor';
      };

      const floorBitmasks = MarchingSquaresAutoTiler.calculateGridBitmasks(cols, rows, getFloorMat);
      const floorBitmasks8 = useMarchingSquares
        ? MarchingSquaresAutoTiler.calculateGridBitmasks8Bit(cols, rows, getFloorMat)
        : null;

      const sectorBitmasks = useMarchingSquares
        ? MarchingSquaresAutoTiler.calculateGridBitmasks(
            cols,
            rows,
            (c, r) => (tacticalGrid[r]?.[c]?.isFloor ? 'walkable' : undefined)
          )
        : null;
      const sectorBitmasks8 = useMarchingSquares
        ? MarchingSquaresAutoTiler.calculateGridBitmasks8Bit(
            cols,
            rows,
            (c, r) => (tacticalGrid[r]?.[c]?.isFloor ? 'walkable' : undefined)
          )
        : null;

      for (let r = 0; r < rows; r++) {
        const gridRow = tacticalGrid[r];
        if (!gridRow) continue;
        for (let c = 0; c < cols; c++) {
          const cell = gridRow[c];
          if (!cell) continue;
          const x = c * cellSizePx;
          const y = r * cellSizePx;

          if (cell.isFloor && layerFlags.terrains) {
            const bitmask = floorBitmasks[r]?.[c] ?? 0;
            const bitmask8 = floorBitmasks8?.[r]?.[c] ?? 0;

            if (useMarchingSquares) {
              const polyPoints = MarchingSquaresAutoTiler.getMarchingPolygonPoints(
                x,
                y,
                cellSizePx,
                cellSizePx,
                bitmask,
                bitmask8,
                0.5
              );
              const edgeLines = MarchingSquaresAutoTiler.getMarchingContourLines(
                x,
                y,
                cellSizePx,
                cellSizePx,
                bitmask,
                bitmask8,
                0.5
              );

              generatedTerrains.push({
                id: `pcg-floor-${Date.now()}-${r}-${c}`,
                x,
                y,
                width: cellSizePx,
                height: cellSizePx,
                renderType: 'polygon',
                closed: true,
                points: polyPoints,
                tension: 0.15,
                bitmask4Bit: bitmask,
                bitmask8Bit: bitmask8,
                edgeLines,
                isLiquid: cell.isLiquid,
                biomeType: cell.isLiquid
                  ? (cell.liquidType === 'magma' ? 'volcanicLava' : 'toxicSludge')
                  : (cell.deckTheme ? resolveStarshipThemeStyle(cell.deckTheme).biomeType : biomeTheme),
                color: cell.isLiquid 
                  ? (cell.liquidType === 'magma' ? '#ea580c' : cell.liquidType === 'acid' ? '#65a30d' : '#0284c7') 
                  : cell.deckTheme
                    ? resolveStarshipThemeStyle(cell.deckTheme).floorColor
                    : (activeMapType === 'caverns' ? '#1e293b' : activeMapType === 'mining' ? '#292524' : '#1e293b')
              });
            } else {
              const edgeLines = MarchingSquaresAutoTiler.getEdgeLines(x, y, cellSizePx, cellSizePx, bitmask);
              generatedTerrains.push({
                id: `pcg-floor-${Date.now()}-${r}-${c}`,
                x,
                y,
                width: cellSizePx,
                height: cellSizePx,
                renderType: 'rect',
                bitmask4Bit: bitmask,
                edgeLines,
                isLiquid: cell.isLiquid,
                biomeType: cell.isLiquid
                  ? (cell.liquidType === 'magma' ? 'volcanicLava' : 'toxicSludge')
                  : (cell.deckTheme ? resolveStarshipThemeStyle(cell.deckTheme).biomeType : biomeTheme),
                color: cell.isLiquid 
                  ? (cell.liquidType === 'magma' ? '#ea580c' : cell.liquidType === 'acid' ? '#65a30d' : '#0284c7') 
                  : cell.deckTheme
                    ? resolveStarshipThemeStyle(cell.deckTheme).floorColor
                    : (activeMapType === 'caverns' ? '#1e293b' : activeMapType === 'mining' ? '#292524' : '#1e293b')
              });
            }
          }

          // Doors (orient leaf perpendicularly across corridor axis)
          if (cell.isDoor && layerFlags.doors) {
            const isBarricaded = Boolean(cell.isBarricaded);
            const doorName = isBarricaded 
              ? 'Barricaded Blast Door' 
              : (cell.doorType === 'airlock' ? 'Airlock Blast Door' : 'Security Bulkhead');

            const floorLeft = c > 0 && Boolean(tacticalGrid[r]?.[c - 1]?.isFloor);
            const floorRight = c < cols - 1 && Boolean(tacticalGrid[r]?.[c + 1]?.isFloor);
            const floorUp = r > 0 && Boolean(tacticalGrid[r - 1]?.[c]?.isFloor);
            const floorDown = r < rows - 1 && Boolean(tacticalGrid[r + 1]?.[c]?.isFloor);
            const isVerticalDoor = (floorLeft || floorRight) && !(floorUp && floorDown);

            const doorStart = isVerticalDoor
              ? { x: x + cellSizePx / 2, y }
              : { x, y: y + cellSizePx / 2 };
            const doorEnd = isVerticalDoor
              ? { x: x + cellSizePx / 2, y: y + cellSizePx }
              : { x: x + cellSizePx, y: y + cellSizePx / 2 };

            // Interactive VTT Door Segment (single canonical wall entity — avoids object+wall duplication)
            generatedWalls.push(createWallSegment(
              doorStart,
              doorEnd,
              WALL_TYPES.DOOR,
              {
                id: `pcg-door-wall-${Date.now()}-${r}-${c}`,
                label: doorName,
                orientation: isVerticalDoor ? 'vertical' : 'horizontal',
                doorState: isBarricaded ? DOOR_STATES.LOCKED : DOOR_STATES.CLOSED,
                breachHp: isBarricaded ? 80 : 40,
                athleticsDc: isBarricaded ? 22 : 16,
                hackDc: isBarricaded ? 18 : 14,
                color: isBarricaded ? '#ef4444' : (cell.doorType === 'airlock' ? '#38bdf8' : '#f59e0b')
              }
            ));
          }

          // Lights
          if (cell.isLight && layerFlags.lights) {
            const anim = cell.lightAnimation || 'steady';
            const lightName = anim === 'flicker'
              ? 'Flickering Luminary'
              : (anim === 'pulse' ? 'Warning Beacon' : 'Tactical Luminary');

            generatedLights.push({
              id: `pcg-light-${Date.now()}-${r}-${c}`,
              name: lightName,
              x: x + cellSizePx / 2,
              y: y + cellSizePx / 2,
              radius: cellSizePx * 3.5,
              color: cell.lightColor || '#38bdf8',
              intensity: 0.85,
              animation: anim
            });
          }

          // Doodads / Props / Hazards
          if (cell.isProp && layerFlags.scatters) {
            generatedObjects.push({
              id: `pcg-prop-${Date.now()}-${r}-${c}`,
              name: cell.propName || 'Tactical Barricade',
              label: cell.propName || 'Cover',
              x,
              y,
              width: cellSizePx,
              height: cellSizePx,
              category: cell.propCategory || 'cover',
              type: 'prop',
              color: '#06b6d4'
            });
          }

          // Carbon Scoring & Blast Decals
          if ((cell.isCarbonScoring || cell.isBreach) && layerFlags.scatters) {
            generatedObjects.push({
              id: `pcg-decal-${Date.now()}-${r}-${c}`,
              name: cell.isCarbonScoring ? 'Bulkhead Carbon Scoring' : 'Structural Blast Breach',
              label: cell.isCarbonScoring ? 'Carbon Scoring' : 'Blast Breach',
              x,
              y,
              width: cellSizePx,
              height: cellSizePx,
              category: 'decal',
              type: 'decal',
              color: cell.isCarbonScoring ? '#334155' : '#ea580c',
              isDecal: true,
              decalType: cell.isCarbonScoring ? 'carbon_scoring' : 'breach'
            });
          }

          // Collect Wall Boundary Segments for collinear merging & VTT LoS compilation
          if (layerFlags.walls) {
            if (useMarchingSquares) {
              if (cell.isFloor && sectorBitmasks && sectorBitmasks8) {
                const sb4 = sectorBitmasks[r]?.[c] ?? 0;
                const sb8 = sectorBitmasks8[r]?.[c] ?? 0;
                if (sb4 !== 15 || sb8 !== 255) {
                  const contourSegments = MarchingSquaresAutoTiler.getMarchingContourLines(
                    x,
                    y,
                    cellSizePx,
                    cellSizePx,
                    sb4,
                    sb8,
                    0.5
                  );
                  contourSegments.forEach((seg) => {
                    rawWallSegments.push({
                      p1: [seg[0] ?? 0, seg[1] ?? 0],
                      p2: [seg[2] ?? 0, seg[3] ?? 0],
                      blocksLight: true
                    });
                  });
                }
              }
            } else if (!cell.isFloor) {
              if (r > 0 && tacticalGrid[r - 1]?.[c]?.isFloor) {
                rawWallSegments.push({ p1: [x, y], p2: [x + cellSizePx, y], blocksLight: true });
              }
              if (r < rows - 1 && tacticalGrid[r + 1]?.[c]?.isFloor) {
                rawWallSegments.push({ p1: [x, y + cellSizePx], p2: [x + cellSizePx, y + cellSizePx], blocksLight: true });
              }
              if (c > 0 && tacticalGrid[r][c - 1]?.isFloor) {
                rawWallSegments.push({ p1: [x, y], p2: [x, y + cellSizePx], blocksLight: true });
              }
              if (c < cols - 1 && tacticalGrid[r][c + 1]?.isFloor) {
                rawWallSegments.push({ p1: [x + cellSizePx, y], p2: [x + cellSizePx, y + cellSizePx], blocksLight: true });
              }
            }
          }
        }
      }

      if (layerFlags.walls && rawWallSegments.length > 0) {
        const simplifiedWallSegments = UniversalVttPackager.reduceCollinearSegments(rawWallSegments);
        const wallStroke = activeMapType === 'starship' ? '#0284c7' : '#475569';
        simplifiedWallSegments.forEach((seg, idx) => {
          const p1 = {
            x: Math.round(seg.p1[0] * 100) / 100,
            y: Math.round(seg.p1[1] * 100) / 100
          };
          const p2 = {
            x: Math.round(seg.p2[0] * 100) / 100,
            y: Math.round(seg.p2[1] * 100) / 100
          };
          generatedWalls.push(
            createWallSegment(p1, p2, WALL_TYPES.SOLID, {
              id: `pcg-wall-${Date.now()}-${idx}`,
              color: wallStroke,
              blocksLight: seg.blocksLight ?? true
            })
          );
        });
      }

      if (onCommitPcgSector) {
        const { payload, compacted } = enforcePayloadBudget({
          terrains: generatedTerrains,
          objects: generatedObjects,
          lines: generatedLines,
          lights: generatedLights,
          walls: generatedWalls,
          replaceExisting
        });
        if (compacted) {
          setAiLogs((prev: any) => [...prev, 'ℹ Tactical sector compacted prior to commit to stay within Firestore document budget.']);
        }
        onCommitPcgSector(payload);
      }
    }

    if (onDeployToCanvas) {
      onDeployToCanvas();
    }
  };


  handleDeployToCanvas();
}
