/**
 * @file DrunkardsWalkTunnel.ts
 * @description Drunkard's Walk (random walk) algorithm for carving natural mine shafts and winding tunnels.
 */

export interface DrunkardConfig {
  width: number;
  height: number;
  targetFloorRatio?: number; // 0.1 to 0.5 (default 0.3)
  startCol?: number;
  startRow?: number;
  straightBias?: number;     // 0.0 to 1.0 (preference to keep moving forward)
}

export class DrunkardsWalkTunnel {
  /**
   * Generates a tunnel network where true = floor, false = solid rock wall.
   */
  public static generateTunnel(config: DrunkardConfig, randomFn: () => number = Math.random): boolean[][] {
    const { width, height, targetFloorRatio = 0.3, straightBias = 0.4 } = config;

    // Initialize solid rock
    const grid: boolean[][] = Array.from({ length: height }, () => Array(width).fill(false));

    let col = config.startCol !== undefined ? config.startCol : Math.floor(width / 2);
    let row = config.startRow !== undefined ? config.startRow : Math.floor(height / 2);

    col = Math.max(1, Math.min(width - 2, col));
    row = Math.max(1, Math.min(height - 2, row));

    // Carve initial tile
    const initRow = grid[row];
    if (initRow) initRow[col] = true;
    let floorCount = 1;
    const targetFloorCount = Math.floor(width * height * targetFloorRatio);

    const directions = [
      { dc: 0, dr: -1 }, // North
      { dc: 1, dr: 0 },  // East
      { dc: 0, dr: 1 },  // South
      { dc: -1, dr: 0 }  // West
    ] as const;

    const pickDir = () => directions[Math.floor(randomFn() * directions.length)] ?? directions[0];
    let currentDir: { readonly dc: number; readonly dr: number } = pickDir();
    let steps = 0;
    const maxSteps = targetFloorCount * 10;

    while (floorCount < targetFloorCount && steps < maxSteps) {
      steps++;

      // Change direction with probability
      if (randomFn() > straightBias) {
        currentDir = pickDir();
      }

      const nextCol = col + currentDir.dc;
      const nextRow = row + currentDir.dr;

      // Keep inside border walls
      if (nextCol >= 1 && nextCol < width - 1 && nextRow >= 1 && nextRow < height - 1) {
        col = nextCol;
        row = nextRow;

        const targetRow = grid[row];
        if (targetRow && !targetRow[col]) {
          targetRow[col] = true;
          floorCount++;
        }
      } else {
        // Hit edge, force pick new direction
        currentDir = pickDir();
      }
    }

    return grid;
  }
}
