import { useEffect } from 'react';
import { MarchingSquaresAutoTiler } from '../../../../engine/canvas/MarchingSquaresAutoTiler';

export function usePcgCanvasPreview(params: any) {
  const {
    canvasRef, activeMapType, plGridResult, tacticalGrid, 
    showGridOverlay, useMarchingSquares, zoomLevel
  } = params;

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (activeMapType === 'planetary') {
      if (!plGridResult) return;
      const { width, height, grid, getBiome } = plGridResult;
      canvas.width = Math.max(400, width);
      canvas.height = Math.max(300, height);

      const cellW = canvas.width / width;
      const cellH = canvas.height / height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const val = grid[y * width + x];
          const biome = getBiome(val, x, y);
          ctx.fillStyle = biome.color;
          ctx.fillRect(x * cellW, y * cellH, cellW + 0.5, cellH + 0.5);
        }
      }
    } else {
      // Tactical Map Rendering (Starship, Cavern, Tunnels, Outposts, Node Graph)
      if (tacticalGrid.length === 0) return;
      const rows = tacticalGrid.length;
      const cols = tacticalGrid[0].length;

      const cellPx = Math.max(12, Math.floor(600 / Math.max(cols, rows))) * zoomLevel;
      canvas.width = cols * cellPx;
      canvas.height = rows * cellPx;

      ctx.fillStyle = '#030712'; // Deep void
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const floorBitmasks = useMarchingSquares
        ? MarchingSquaresAutoTiler.calculateGridBitmasks(
            cols,
            rows,
            (c, r) => (tacticalGrid[r]?.[c]?.isFloor ? (tacticalGrid[r][c].isLiquid ? `liquid_${tacticalGrid[r][c].liquidType || 'magma'}` : 'floor') : undefined)
          )
        : null;
      const floorBitmasks8 = useMarchingSquares
        ? MarchingSquaresAutoTiler.calculateGridBitmasks8Bit(
            cols,
            rows,
            (c, r) => (tacticalGrid[r]?.[c]?.isFloor ? (tacticalGrid[r][c].isLiquid ? `liquid_${tacticalGrid[r][c].liquidType || 'magma'}` : 'floor') : undefined)
          )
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
        for (let c = 0; c < cols; c++) {
          const cell = tacticalGrid[r][c];
          const x = c * cellPx;
          const y = r * cellPx;

          if (cell.isFloor) {
            // Floor background
            if (cell.isLiquid) {
              ctx.fillStyle = cell.liquidType === 'magma' 
                ? '#ea580c' 
                : cell.liquidType === 'acid' 
                  ? '#65a30d' 
                  : cell.liquidType === 'slime' 
                    ? '#9333ea' 
                    : '#0284c7';
            } else {
              ctx.fillStyle = activeMapType === 'caverns' 
                ? '#1e293b' 
                : activeMapType === 'mining' 
                  ? '#292524' 
                  : '#0f172a';
            }

            if (useMarchingSquares && floorBitmasks && floorBitmasks8) {
              const b4 = floorBitmasks[r]?.[c] ?? 0;
              const b8 = floorBitmasks8[r]?.[c] ?? 0;
              const pts = MarchingSquaresAutoTiler.getMarchingPolygonPoints(x, y, cellPx, cellPx, b4, b8, 0.5);
              if (pts.length >= 4) {
                ctx.beginPath();
                ctx.moveTo(pts[0] ?? 0, pts[1] ?? 0);
                for (let i = 2; i < pts.length; i += 2) {
                  ctx.lineTo(pts[i] ?? 0, pts[i + 1] ?? 0);
                }
                ctx.closePath();
                ctx.fill();

                // Floor Bevel / Tech Tile
                ctx.strokeStyle = '#1e293b';
                ctx.lineWidth = 1;
                ctx.stroke();
              } else {
                ctx.fillRect(x, y, cellPx, cellPx);
              }

              // Smooth Marching Squares boundary contour (Wall perimeter)
              if (sectorBitmasks && sectorBitmasks8) {
                const sb4 = sectorBitmasks[r]?.[c] ?? 0;
                const sb8 = sectorBitmasks8[r]?.[c] ?? 0;
                if (sb4 !== 15 || sb8 !== 255) {
                  const wallContours = MarchingSquaresAutoTiler.getMarchingContourLines(x, y, cellPx, cellPx, sb4, sb8, 0.5);
                  if (wallContours.length > 0) {
                    ctx.strokeStyle = activeMapType === 'starship' ? '#0284c7' : '#475569';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    for (const seg of wallContours) {
                      ctx.moveTo(seg[0] ?? 0, seg[1] ?? 0);
                      ctx.lineTo(seg[2] ?? 0, seg[3] ?? 0);
                    }
                    ctx.stroke();
                  }
                }
              }
            } else {
              ctx.fillRect(x, y, cellPx, cellPx);

              // Floor Bevel / Tech Tile
              ctx.strokeStyle = '#1e293b';
              ctx.lineWidth = 1;
              ctx.strokeRect(x + 0.5, y + 0.5, cellPx - 1, cellPx - 1);
            }

            // Door rendering
            if (cell.isDoor) {
              ctx.fillStyle = cell.doorType === 'airlock' ? '#38bdf8' : '#f59e0b';
              ctx.fillRect(x + 2, y + cellPx / 2 - 3, cellPx - 4, 6);

              // Barricaded blast door reinforcement indicator
              if (cell.isBarricaded) {
                ctx.strokeStyle = '#ef4444';
                ctx.lineWidth = 2;
                ctx.strokeRect(x + 1, y + cellPx / 2 - 5, cellPx - 2, 10);
                ctx.fillStyle = '#dc2626';
                ctx.fillRect(x + cellPx / 2 - 3, y + cellPx / 2 - 4, 6, 8);
              }
            }

            // Light rendering (Radial glow)
            if (cell.isLight) {
              const grad = ctx.createRadialGradient(
                x + cellPx / 2, y + cellPx / 2, 1,
                x + cellPx / 2, y + cellPx / 2, cellPx * 1.5
              );
              grad.addColorStop(0, cell.lightColor || '#fef08a');
              grad.addColorStop(1, 'rgba(0,0,0,0)');
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(x + cellPx / 2, y + cellPx / 2, cellPx * 1.5, 0, Math.PI * 2);
              ctx.fill();

              // Light Bulb core
              ctx.fillStyle = '#ffffff';
              ctx.beginPath();
              ctx.arc(x + cellPx / 2, y + cellPx / 2, Math.max(2, cellPx * 0.15), 0, Math.PI * 2);
              ctx.fill();
            }

            // Tactical Prop / Terminal / Cover
            if (cell.isProp) {
              const isCover = cell.propCategory === 'cover';
              ctx.fillStyle = isCover ? '#f59e0b' : '#06b6d4';
              ctx.fillRect(x + cellPx * 0.25, y + cellPx * 0.25, cellPx * 0.5, cellPx * 0.5);
              ctx.strokeStyle = isCover ? '#d97706' : '#22d3ee';
              ctx.lineWidth = 1.5;
              ctx.strokeRect(x + cellPx * 0.25, y + cellPx * 0.25, cellPx * 0.5, cellPx * 0.5);
            }

            // Breach / Carbon Scoring
            if (cell.isBreach || cell.isCarbonScoring) {
              ctx.fillStyle = cell.isCarbonScoring ? 'rgba(15, 23, 42, 0.7)' : 'rgba(220, 38, 38, 0.4)';
              ctx.fillRect(x, y, cellPx, cellPx);
              ctx.strokeStyle = '#334155';
              ctx.lineWidth = 1;
              ctx.strokeRect(x + 2, y + 2, cellPx - 4, cellPx - 4);
            }
          } else {
            // Wall / Hull Bulkhead
            ctx.fillStyle = '#0b1120';
            ctx.fillRect(x, y, cellPx, cellPx);

            // Carbon scoring on bulkheads
            if (cell.isCarbonScoring || cell.isBreach) {
              ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
              ctx.fillRect(x + 2, y + 2, cellPx - 4, cellPx - 4);
              ctx.strokeStyle = '#78350f';
              ctx.lineWidth = 1.5;
              ctx.strokeRect(x + 2, y + 2, cellPx - 4, cellPx - 4);
            }

            // Highlight border if adjacent to floor (only in classic non-marching mode)
            if (!useMarchingSquares) {
              const hasFloorNeighbor = (
                (r > 0 && tacticalGrid[r - 1][c]?.isFloor) ||
                (r < rows - 1 && tacticalGrid[r + 1][c]?.isFloor) ||
                (c > 0 && tacticalGrid[r][c - 1]?.isFloor) ||
                (c < cols - 1 && tacticalGrid[r][c + 1]?.isFloor)
              );

              if (hasFloorNeighbor) {
                ctx.strokeStyle = activeMapType === 'starship' ? '#0284c7' : '#475569';
                ctx.lineWidth = 2;
                ctx.strokeRect(x + 1, y + 1, cellPx - 2, cellPx - 2);
              }
            }
          }

          // Visual Frozen / Region-Lock indicator
          if (cell.isFrozen) {
            ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
            ctx.fillRect(x, y, cellPx, cellPx);
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x + 1, y + 1, cellPx - 2, cellPx - 2);
            ctx.fillStyle = '#22d3ee';
            ctx.fillRect(x + 2, y + 2, 4, 4);
          }

          // Optional Grid Overlay
          if (showGridOverlay) {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, cellPx, cellPx);
          }
        }
      }
    }
  }, [activeMapType, plGridResult, tacticalGrid, zoomLevel, showGridOverlay, useMarchingSquares]);

}
