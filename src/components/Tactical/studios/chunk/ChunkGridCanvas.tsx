import React from 'react';
import {
  Paintbrush,
  Shield,
  Box,
  Plug,
  Cpu,
  Sun,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  Compass,
  Sparkles,
  RefreshCw,
  Undo2,
  Check
} from 'lucide-react';
import {
  SOCKET_TYPES,
  INTERNAL_SLOT_CATEGORIES
} from '../../../../schemas/mapChunkSchema';

type WorkbenchTool = 'tile' | 'wall' | 'asset' | 'socket' | 'slot' | 'light';

export const ChunkGridCanvas: React.FC<any> = ({
  activeTool,
  setActiveTool,
  allTileBrushes,
  selectedTileBrush,
  setSelectedTileBrush,
  eraseTileMode,
  setEraseTileMode,
  handleFillFloorTiles,
  isChunkTileSynthOpen,
  setIsChunkTileSynthOpen,
  chunkSynthPrompt,
  setChunkSynthPrompt,
  isChunkSynthLoading,
  handleChunkPromptSynth,
  handleSynthesizeChunkTileBrush,
  HIFI_CHROMA_TILE_PRESETS,
  selectedWallType,
  setSelectedWallType,
  wallEdgeMode,
  setWallEdgeMode,
  allAssetPresets,
  selectedAssetPreset,
  setSelectedAssetPreset,
  selectedSocketType,
  setSelectedSocketType,
  selectedSocketSpan,
  setSelectedSocketSpan,
  selectedSlotCategory,
  setSelectedSlotCategory,
  previewRotationDeg,
  setPreviewRotationDeg,
  previewFlipX,
  setPreviewFlipX,
  previewFlipY,
  setPreviewFlipY,
  isPreviewTransformed,
  handleBakeTransformIntoBlueprint,
  transformedPreview,
  cellPx,
  gridWidthPx,
  gridHeightPx,
  isCellDraggingRef,
  handleCellClick,
  selectedPointId,
  setSelectedPointId,
  selectedAssetId,
  setSelectedAssetId,
  chunkUndoStack,
  handleChunkUndo,
  pushChunkUndo
}) => (
<>
        {/* CENTER COLUMN (6 cols): Workbench Tool Ribbon + D4 Rotation/Flip Sandbox + Interactive Grid */}
        <div className="col-span-6 flex flex-col bg-[#070b12] overflow-hidden">
          {/* Workbench Tool Ribbon */}
          <div className="p-2.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-1">
              {[
                { id: 'tile', label: '1. Floor Tiles', icon: Paintbrush },
                { id: 'wall', label: '2. Walls/Doors', icon: Shield },
                { id: 'asset', label: '3. Fixed Assets', icon: Box },
                { id: 'socket', label: '4. Snap Sockets', icon: Plug },
                { id: 'slot', label: '5. Hardpoint Slots', icon: Cpu },
                { id: 'light', label: '6. Lights', icon: Sun }
              ].map((t) => {
                const Icon = t.icon;
                const active = activeTool === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTool(t.id as WorkbenchTool)}
                    className={`flex items-center space-x-1 px-2.5 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                      active
                        ? 'bg-cyan-600 text-white font-bold shadow-sm'
                        : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sub-tool options bar */}
            <div className="flex items-center space-x-2 text-xs font-mono">
              {activeTool === 'tile' && (
                <>
                  <select
                    value={selectedTileBrush.id}
                    onChange={(e) => {
                      const found = allTileBrushes.find((p: any) => p.id === e.target.value);
                      if (found) setSelectedTileBrush(found as any);
                    }}
                    className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-slate-200"
                  >
                    {allTileBrushes.map((p: any) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setEraseTileMode((v: any) => !v)}
                    className={`px-2 py-1 rounded border text-[11px] cursor-pointer ${
                      eraseTileMode
                        ? 'bg-rose-900 border-rose-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    {eraseTileMode ? 'Eraser ON' : 'Paint Mode'}
                  </button>
                  <button
                    type="button"
                    onClick={handleFillFloorTiles}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[11px] text-cyan-300 cursor-pointer"
                  >
                    Fill All
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsChunkTileSynthOpen((v: any) => !v)}
                    className="flex items-center space-x-1 px-2 py-1 rounded bg-purple-900/80 hover:bg-purple-800 border border-purple-600 text-[11px] text-purple-200 font-semibold cursor-pointer"
                    title="Synthesize a custom HI-FI INK seamless tile brush for this chunk"
                  >
                    <Sparkles className="w-3 h-3 text-purple-300" />
                    <span>+ Synth Tile</span>
                  </button>
                </>
              )}

              {activeTool === 'wall' && (
                <div className="flex items-center space-x-1.5">
                  <select
                    value={selectedWallType}
                    onChange={(e) => setSelectedWallType(e.target.value as any)}
                    className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-amber-300"
                  >
                    <option value="solid">Solid Bulkhead Wall</option>
                    <option value="door">Interactive Door / Airlock</option>
                    <option value="window">Armored Viewport Window</option>
                    <option value="one_way">One-Way Smart Partition</option>
                  </select>
                  <div className="flex items-center bg-slate-950 border border-slate-700 rounded overflow-hidden text-[10px]">
                    {(['auto', 'north', 'south', 'east', 'west'] as const).map((edgeOpt) => (
                      <button
                        key={edgeOpt}
                        type="button"
                        onClick={() => setWallEdgeMode(edgeOpt)}
                        className={`px-1.5 py-1 uppercase font-bold cursor-pointer transition-colors ${
                          wallEdgeMode === edgeOpt
                            ? 'bg-amber-600 text-white'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                        title={`Place wall on ${edgeOpt} edge of clicked cell`}
                      >
                        {edgeOpt === 'auto' ? 'Auto' : (edgeOpt[0] ?? '').toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTool === 'asset' && (
                <select
                  value={selectedAssetPreset.type}
                  onChange={(e) => {
                    const found = allAssetPresets.find((p: any) => p.type === e.target.value);
                    if (found) setSelectedAssetPreset(found);
                  }}
                  className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-cyan-300"
                >
                  {allAssetPresets.map((p: any) => (
                    <option key={p.type} value={p.type}>
                      {p.label} ({p.w}×{p.h})
                    </option>
                  ))}
                </select>
              )}

              {activeTool === 'socket' && (
                <>
                  <select
                    value={selectedSocketType}
                    onChange={(e) => setSelectedSocketType(e.target.value as any)}
                    className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-emerald-300"
                  >
                    {SOCKET_TYPES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <select
                    value={selectedSocketSpan}
                    onChange={(e) => setSelectedSocketSpan(Number(e.target.value))}
                    className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-emerald-300"
                  >
                    <option value={1}>Span: 1 Cell</option>
                    <option value={2}>Span: 2 Cells</option>
                  </select>
                </>
              )}

              {activeTool === 'slot' && (
                <select
                  value={selectedSlotCategory}
                  onChange={(e) => setSelectedSlotCategory(e.target.value as any)}
                  className="px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-cyan-300"
                >
                  {INTERNAL_SLOT_CATEGORIES.map((sc) => (
                    <option key={sc} value={sc}>
                      {sc}
                    </option>
                  ))}
                </select>
              )}

              {chunkUndoStack.length > 0 && (
                <button
                  type="button"
                  onClick={handleChunkUndo}
                  className="flex items-center space-x-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs cursor-pointer"
                  title="Undo Chunk Edit (Ctrl+Z)"
                >
                  <Undo2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Undo ({chunkUndoStack.length})</span>
                </button>
              )}
            </div>
          </div>

          {/* Inline HI-FI INK Chunk Tile Synthesizer Bar */}
          {isChunkTileSynthOpen && (
            <div className="px-3 py-2.5 bg-slate-950 border-b border-purple-800/70 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-2 flex-1 min-w-[260px]">
                <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                <input
                  type="text"
                  value={chunkSynthPrompt}
                  onChange={(e) => setChunkSynthPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleChunkPromptSynth(false);
                    }
                  }}
                  placeholder="Describe chunk tile (e.g. 'rusted starship grate over glowing green acid', 'cryo frost deck')..."
                  className="flex-1 bg-slate-900 border border-purple-700/60 rounded px-2.5 py-1 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
                />
                <button
                  type="button"
                  onClick={() => handleChunkPromptSynth(false)}
                  disabled={isChunkSynthLoading || !chunkSynthPrompt.trim()}
                  className="px-2.5 py-1 rounded bg-purple-700 hover:bg-purple-600 disabled:opacity-40 text-white font-semibold"
                >
                  {isChunkSynthLoading ? '...' : 'Add Brush'}
                </button>
                <button
                  type="button"
                  onClick={() => handleChunkPromptSynth(true)}
                  disabled={isChunkSynthLoading || !chunkSynthPrompt.trim()}
                  className="px-2.5 py-1 rounded bg-cyan-700 hover:bg-cyan-600 disabled:opacity-40 text-white font-semibold"
                >
                  Synth & Fill All
                </button>
              </div>
              <div className="flex items-center gap-2">
                <select
                  defaultValue=""
                  onChange={(e) => {
                    const preset = HIFI_CHROMA_TILE_PRESETS.find((p: any) => p.id === e.target.value);
                    if (preset) {
                      handleSynthesizeChunkTileBrush(preset, false);
                      e.target.value = '';
                    }
                  }}
                  className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-cyan-300"
                >
                  <option value="" disabled>
                    Or Pick HI-FI INK Preset...
                  </option>
                  {HIFI_CHROMA_TILE_PRESETS.map((preset: any) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.catalogCode ? `[${preset.catalogCode}] ` : ''}{preset.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setIsChunkTileSynthOpen(false)}
                  className="text-slate-400 hover:text-white px-1"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Live D4 Orientation & Flip Verification Bar */}
          <div className="px-3 py-2 bg-slate-950 border-b border-cyan-950 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono font-bold text-slate-200">
                Orientation & Symmetry Sandbox:
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-950/90 border border-amber-500/50 text-amber-300 text-xs font-mono font-bold">
                North Side: {transformedPreview.northSide}{' '}
                {transformedPreview.northSide === 'N'
                  ? '▲ (Top)'
                  : transformedPreview.northSide === 'E'
                  ? '▶ (Right)'
                  : transformedPreview.northSide === 'S'
                  ? '▼ (Bottom)'
                  : '◀ (Left)'}
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Footprint: {transformedPreview.widthCells}×{transformedPreview.heightCells}
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                onClick={() =>
                  setPreviewRotationDeg(
                    ((previewRotationDeg + 90) % 360) as 0 | 90 | 180 | 270
                  )
                }
                className="flex items-center space-x-1 px-2.5 py-1 rounded bg-amber-600/20 hover:bg-amber-600/40 border border-amber-500/50 text-amber-300 text-xs font-mono font-semibold cursor-pointer"
                title="Rotate 90° Clockwise (North -> East -> South -> West)"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Rotate 90° CW ({previewRotationDeg}°)</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewFlipX((v: any) => !v)}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded border text-xs font-mono cursor-pointer ${
                  previewFlipX
                    ? 'bg-cyan-600 text-white border-cyan-400 font-bold'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
                title="Flip Chunk Horizontally (Mirror East <-> West)"
              >
                <FlipHorizontal className="w-3.5 h-3.5" />
                <span>Flip H</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewFlipY((v: any) => !v)}
                className={`flex items-center space-x-1 px-2.5 py-1 rounded border text-xs font-mono cursor-pointer ${
                  previewFlipY
                    ? 'bg-cyan-600 text-white border-cyan-400 font-bold'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
                title="Flip Chunk Vertically (Mirror North <-> South)"
              >
                <FlipVertical className="w-3.5 h-3.5" />
                <span>Flip V</span>
              </button>

              {isPreviewTransformed && (
                <>
                  <button
                    type="button"
                    onClick={handleBakeTransformIntoBlueprint}
                    className="flex items-center space-x-1 px-2 py-1 rounded bg-emerald-900/70 hover:bg-emerald-800 border border-emerald-500/60 text-emerald-200 text-[11px] font-mono cursor-pointer"
                    title="Permanently commit this rotated/flipped geometry into the blueprint"
                  >
                    <Check className="w-3 h-3" />
                    <span>Bake</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewRotationDeg(0);
                      setPreviewFlipX(false);
                      setPreviewFlipY(false);
                    }}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700 cursor-pointer"
                    title="Reset Sandbox Transform"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Interactive SVG Grid Canvas */}
          <div className="flex-1 flex items-center justify-center p-6 overflow-auto relative">
            <div className="relative p-6 rounded-xl bg-slate-900/60 border border-slate-800 shadow-2xl">
              {/* North-Side Reference Compass Indicator Badge on whichever edge is currently North */}
              <div
                className={`absolute flex items-center justify-center pointer-events-none font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 shadow-lg ${
                  transformedPreview.northSide === 'N'
                    ? '-top-3 left-1/2 -translate-x-1/2'
                    : transformedPreview.northSide === 'S'
                    ? '-bottom-3 left-1/2 -translate-x-1/2'
                    : transformedPreview.northSide === 'E'
                    ? '-right-3 top-1/2 -translate-y-1/2'
                    : '-left-3 top-1/2 -translate-y-1/2'
                }`}
              >
                NORTH ({transformedPreview.northSide})
              </div>

              <svg
                width={gridWidthPx + 24}
                height={gridHeightPx + 24}
                viewBox={`-12 -12 ${gridWidthPx + 24} ${gridHeightPx + 24}`}
                className="overflow-visible"
              >
                {/* Base Grid Cells */}
                {Array.from({ length: transformedPreview.heightCells }).map((_, r) =>
                  Array.from({ length: transformedPreview.widthCells }).map((__, c) => {
                    const tile = transformedPreview.tiles.find(
                      (t: any) => t.col === c && t.row === r
                    );
                    return (
                      <g
                        key={`cell_${c}_${r}`}
                        onMouseDown={(e) => {
                          if (activeTool === 'tile') {
                            isCellDraggingRef.current = true;
                            pushChunkUndo();
                            handleCellClick(c, r, e);
                          }
                        }}
                        onMouseEnter={(e) => {
                          if (activeTool === 'tile' && isCellDraggingRef.current) {
                            handleCellClick(c, r, e);
                          }
                        }}
                        onClick={(e) => {
                          if (activeTool !== 'tile') {
                            handleCellClick(c, r, e);
                          }
                        }}
                        className="cursor-pointer group"
                      >
                        <rect
                          x={c * cellPx}
                          y={r * cellPx}
                          width={cellPx}
                          height={cellPx}
                          fill={tile ? tile.color : '#090d16'}
                          stroke="#1e293b"
                          strokeWidth={1}
                          className="group-hover:stroke-cyan-400 transition-colors"
                        />
                        {tile?.textureUrl && (
                          <image
                            href={tile.textureUrl}
                            x={c * cellPx}
                            y={r * cellPx}
                            width={cellPx}
                            height={cellPx}
                            preserveAspectRatio="none"
                            className="pointer-events-none"
                          />
                        )}
                        {tile?.isLiquid && (
                          <circle
                            cx={(c + 0.5) * cellPx}
                            cy={(r + 0.5) * cellPx}
                            r={cellPx * 0.18}
                            fill="#ffffff"
                            fillOpacity={0.25}
                          />
                        )}
                      </g>
                    );
                  })
                )}

                {/* Dynamic Light Emitter Radii */}
                {transformedPreview.lights.map((l: any) => {
                  const lx = (l.col + (l.offsetX ?? 0.5)) * cellPx;
                  const ly = (l.row + (l.offsetY ?? 0.5)) * cellPx;
                  return (
                    <g key={l.id} className="pointer-events-none">
                      <circle
                        cx={lx}
                        cy={ly}
                        r={Math.min(gridWidthPx, (l.radiusCells || 3) * cellPx * 0.45)}
                        fill={l.color || '#38bdf8'}
                        fillOpacity={0.14}
                        stroke={l.color || '#38bdf8'}
                        strokeDasharray="3,3"
                        strokeWidth={1}
                      />
                      <circle
                        cx={lx}
                        cy={ly}
                        r={5}
                        fill={l.color || '#38bdf8'}
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    </g>
                  );
                })}

                {/* Placed Multi-Cell Assets */}
                {transformedPreview.assets.map((asset: any) => {
                  const ax = asset.col * cellPx + 3;
                  const ay = asset.row * cellPx + 3;
                  const aw = (asset.widthCells || 1) * cellPx - 6;
                  const ah = (asset.heightCells || 1) * cellPx - 6;
                  const cx = (asset.col + (asset.widthCells || 1) / 2) * cellPx;
                  const cy = (asset.row + (asset.heightCells || 1) / 2) * cellPx;
                  const isSel = selectedAssetId === asset.id;

                  return (
                    <g
                      key={asset.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAssetId(asset.id);
                        setSelectedPointId(null);
                      }}
                      className="cursor-pointer"
                    >
                      <rect
                        x={ax}
                        y={ay}
                        width={aw}
                        height={ah}
                        rx={asset.shape === 'circle' ? Math.min(aw, ah) / 2 : 5}
                        fill={asset.color || '#38bdf8'}
                        fillOpacity={0.85}
                        stroke={isSel ? '#facc15' : '#0f172a'}
                        strokeWidth={isSel ? 2.5 : 1.5}
                      />
                      <text
                        x={cx}
                        y={cy + 3}
                        textAnchor="middle"
                        fill="#0f172a"
                        fontSize={9}
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {(asset.label || '').slice(0, 10)}
                      </text>
                    </g>
                  );
                })}

                {/* Internal Construction Point Slots */}
                {transformedPreview.constructionPoints
                  .filter((cp: any) => cp.kind === 'internal_slot')
                  .map((cp: any) => {
                    const [fw, fh] = cp.footprintCells || [1, 1];
                    const cx = ((cp.col || 0) + fw / 2) * cellPx;
                    const cy = ((cp.row || 0) + fh / 2) * cellPx;
                    const r = Math.min(fw, fh) * cellPx * 0.36;
                    const isSel = selectedPointId === cp.id;

                    // Facing indicator line
                    const angleRad = (((cp.arcFacingDeg ?? cp.rotationDeg ?? 0) - 90) * Math.PI) / 180;
                    const fx = cx + Math.cos(angleRad) * (r + 8);
                    const fy = cy + Math.sin(angleRad) * (r + 8);

                    return (
                      <g
                        key={cp.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPointId(cp.id);
                          setSelectedAssetId(null);
                        }}
                        className="cursor-pointer"
                      >
                        <polygon
                          points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
                          fill={cp.defaultColor || '#22d3ee'}
                          fillOpacity={0.9}
                          stroke={isSel ? '#facc15' : '#ffffff'}
                          strokeWidth={isSel ? 2.5 : 1.5}
                        />
                        <line
                          x1={cx}
                          y1={cy}
                          x2={fx}
                          y2={fy}
                          stroke="#facc15"
                          strokeWidth={2}
                        />
                        <text
                          x={cx}
                          y={cy + 3}
                          textAnchor="middle"
                          fill="#020617"
                          fontSize={8}
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          CP
                        </text>
                      </g>
                    );
                  })}

                {/* Walls, Doors, Windows, and One-Way Normal Arrows */}
                {transformedPreview.walls.map((w: any) => {
                  const x1 = w.p1.x * cellPx;
                  const y1 = w.p1.y * cellPx;
                  const x2 = w.p2.x * cellPx;
                  const y2 = w.p2.y * cellPx;
                  const stroke =
                    w.type === 'door'
                      ? '#f59e0b'
                      : w.type === 'window'
                      ? '#38bdf8'
                      : w.type === 'one_way'
                      ? '#a855f7'
                      : '#e2e8f0';
                  const mx = (x1 + x2) / 2;
                  const my = (y1 + y2) / 2;
                  const dx = x2 - x1;
                  const dy = y2 - y1;
                  const len = Math.hypot(dx, dy) || 1;
                  // Normal vector for one_way wall
                  const nx = (-dy / len) * 8;
                  const ny = (dx / len) * 8;

                  return (
                    <g key={w.id} className="pointer-events-none">
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={stroke}
                        strokeWidth={w.type === 'door' ? 5 : 4}
                        strokeDasharray={
                          w.type === 'door'
                            ? '6,3'
                            : w.type === 'window'
                            ? '3,3'
                            : undefined
                        }
                        strokeLinecap="round"
                      />
                      {w.type === 'one_way' && (
                        <line
                          x1={mx}
                          y1={my}
                          x2={mx + nx}
                          y2={my + ny}
                          stroke="#a855f7"
                          strokeWidth={2}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Perimeter Snap Sockets */}
                {transformedPreview.constructionPoints
                  .filter((cp: any) => cp.kind === 'perimeter_socket' && cp.edge)
                  .map((cp: any) => {
                    const offset = cp.cellOffset || 0;
                    const span = cp.spanCells || 1;
                    const W = transformedPreview.widthCells;
                    const H = transformedPreview.heightCells;
                    let sx = 0;
                    let sy = 0;
                    let sw = 12;
                    let sh = 12;

                    if (cp.edge === 'north') {
                      sx = offset * cellPx + 4;
                      sy = -6;
                      sw = span * cellPx - 8;
                      sh = 12;
                    } else if (cp.edge === 'south') {
                      sx = offset * cellPx + 4;
                      sy = H * cellPx - 6;
                      sw = span * cellPx - 8;
                      sh = 12;
                    } else if (cp.edge === 'east') {
                      sx = W * cellPx - 6;
                      sy = offset * cellPx + 4;
                      sw = 12;
                      sh = span * cellPx - 8;
                    } else {
                      sx = -6;
                      sy = offset * cellPx + 4;
                      sw = 12;
                      sh = span * cellPx - 8;
                    }

                    const isSel = selectedPointId === cp.id;
                    return (
                      <g
                        key={cp.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPointId(cp.id);
                          setSelectedAssetId(null);
                        }}
                        className="cursor-pointer"
                      >
                        <rect
                          x={sx}
                          y={sy}
                          width={Math.max(10, sw)}
                          height={Math.max(10, sh)}
                          rx={3}
                          fill="#10b981"
                          stroke={isSel ? '#facc15' : '#052e16'}
                          strokeWidth={isSel ? 2.5 : 1.5}
                        />
                      </g>
                    );
                  })}
              </svg>
            </div>
          </div>
        </div>
</>
);
