import React from 'react';
import { Trash2 } from 'lucide-react';
import {
  CHUNK_CATEGORIES,
  CHUNK_CATEGORY_LABELS,
  type ChunkCategory
} from '../../../../schemas/mapChunkSchema';

export const ChunkPaletteRail: React.FC<any> = ({
  filteredCatalog,
  workingChunk,
  setWorkingChunk,
  categoryFilter,
  setCategoryFilter,
  searchQuery,
  setSearchQuery,
  handleSelectCatalogChunk,
  onDeleteChunk
}) => (
<>
        {/* LEFT COLUMN (3 cols): Blueprint Catalog + Blueprint Dimensions/Metadata */}
        <div className="col-span-3 border-r border-slate-800 bg-slate-900/60 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
                Chunk Blueprint Library ({filteredCatalog.length})
              </span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chunks or tags..."
              className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as any)}
              className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-slate-300 font-mono"
            >
              <option value="All">All Categories</option>
              {CHUNK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CHUNK_CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>

          {/* Scrollable Blueprint List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
            {filteredCatalog.map((item: any) => {
              const isSelected = item.chunkId === workingChunk.chunkId;
              return (
                <div
                  key={item.chunkId}
                  onClick={() => handleSelectCatalogChunk(item)}
                  className={`flex items-center justify-between p-2 rounded border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-950/60 border-cyan-400 text-white shadow-sm'
                      : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    {item.thumbnailUrl && (
                      <img
                        src={item.thumbnailUrl}
                        alt={item.name}
                        className="w-10 h-10 rounded border border-slate-700 object-contain bg-slate-950 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-semibold truncate">{item.name}</div>
                      <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-mono">
                        <span>
                          {item.widthCells}×{item.heightCells}
                        </span>
                        <span>•</span>
                        <span>{item.constructionPoints.length} CPs</span>
                        {item.isCustom && (
                          <span className="px-1 rounded bg-purple-950 text-purple-300 border border-purple-700/50">
                            Custom
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {item.isCustom && onDeleteChunk && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteChunk(item.chunkId);
                      }}
                      className="p-1 text-slate-500 hover:text-rose-400"
                      title="Delete custom chunk"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Blueprint Metadata & Dimensions */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/80 space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
              Blueprint Metadata & Footprint
            </div>
            <input
              type="text"
              value={workingChunk.name}
              onChange={(e) =>
                setWorkingChunk((prev: any) => ({ ...prev, name: e.target.value }))
              }
              className="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-white"
              placeholder="Blueprint Name"
            />
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-mono text-slate-400">Category</label>
                <select
                  value={workingChunk.category}
                  onChange={(e) =>
                    setWorkingChunk((prev: any) => ({
                      ...prev,
                      category: e.target.value as ChunkCategory
                    }))
                  }
                  className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-[11px] font-mono text-slate-200"
                >
                  {CHUNK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {CHUNK_CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400">W (Cells)</label>
                  <input
                    type="number"
                    min={2}
                    max={24}
                    value={workingChunk.widthCells}
                    onChange={(e) => {
                      const nextW = Math.max(2, Math.min(24, Number(e.target.value) || 6));
                      setWorkingChunk((prev: any) => ({
                        ...prev,
                        widthCells: nextW,
                        tiles: prev.tiles.filter((t: any) => t.col < nextW),
                        lights: prev.lights.filter((l: any) => l.col < nextW),
                        assets: prev.assets
                          .filter((a: any) => a.col < nextW)
                          .map((a: any) => ({ ...a, widthCells: Math.min(a.widthCells || 1, nextW - a.col) })),
                        constructionPoints: prev.constructionPoints.filter((cp: any) => (cp.col ?? 0) < nextW),
                        walls: prev.walls
                          .map((w: any) => ({
                            ...w,
                            p1: { x: Math.min(w.p1.x, nextW), y: w.p1.y },
                            p2: { x: Math.min(w.p2.x, nextW), y: w.p2.y }
                          }))
                          .filter((w: any) => w.p1.x !== w.p2.x || w.p1.y !== w.p2.y)
                      }));
                    }}
                    className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400">H (Cells)</label>
                  <input
                    type="number"
                    min={2}
                    max={24}
                    value={workingChunk.heightCells}
                    onChange={(e) => {
                      const nextH = Math.max(2, Math.min(24, Number(e.target.value) || 6));
                      setWorkingChunk((prev: any) => ({
                        ...prev,
                        heightCells: nextH,
                        tiles: prev.tiles.filter((t: any) => t.row < nextH),
                        lights: prev.lights.filter((l: any) => l.row < nextH),
                        assets: prev.assets
                          .filter((a: any) => a.row < nextH)
                          .map((a: any) => ({ ...a, heightCells: Math.min(a.heightCells || 1, nextH - a.row) })),
                        constructionPoints: prev.constructionPoints.filter((cp: any) => (cp.row ?? 0) < nextH),
                        walls: prev.walls
                          .map((w: any) => ({
                            ...w,
                            p1: { x: w.p1.x, y: Math.min(w.p1.y, nextH) },
                            p2: { x: w.p2.x, y: Math.min(w.p2.y, nextH) }
                          }))
                          .filter((w: any) => w.p1.x !== w.p2.x || w.p1.y !== w.p2.y)
                      }));
                    }}
                    className="w-full px-1.5 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-mono text-cyan-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
</>
);
