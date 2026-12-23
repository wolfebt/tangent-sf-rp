import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { StoryFlowNode } from '../../../../engine/pcg/NodeGraphLayoutSolver';

export const OutpostAndStoryGraphPanel: React.FC<any> = ({
  activeMapType, opModuleSize, setOpModuleSize, opOpenRatio, setOpOpenRatio, opBlastDoors, setOpBlastDoors, storyNodes, setStoryNodes, setStoryEdges, newNodeName, setNewNodeName
}) => (
<>
            {/* 5. MODULAR OUTPOST CONTROLS */}
            {activeMapType === 'outpost' && (
              <div className="space-y-4 font-mono text-xs">
                <span className="font-bold text-cyan-400 uppercase">
                  Modular Outpost Parameters
                </span>

                <div className="space-y-3">
                  <div>
                    <label className="text-slate-300 block mb-1">Module Grid Size:</label>
                    <div className="relative">
                      <select
                        value={opModuleSize}
                        onChange={e => setOpModuleSize(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        <option value={4}>4 × 4 Cells - Compact Micro-Hab Module</option>
                        <option value={6}>6 × 6 Cells - Standard Station Bay (Default)</option>
                        <option value={8}>8 × 8 Cells - Large Laboratory &amp; Habitat</option>
                        <option value={10}>10 × 10 Cells - Heavy Industrial Command Module</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 block mb-1">Module Density / Open Ratio:</label>
                    <div className="relative">
                      <select
                        value={opOpenRatio}
                        onChange={e => setOpOpenRatio(Number(e.target.value))}
                        className="w-full appearance-none bg-slate-950 border border-slate-700 hover:border-cyan-500 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400 cursor-pointer pr-8"
                      >
                        {[0.25, 0.35, 0.45, 0.60, 0.75].some(v => Math.abs(v - opOpenRatio) < 0.03) ? null : (
                          <option value={opOpenRatio}>{Math.round(opOpenRatio * 100)}% (Current Custom)</option>
                        )}
                        <option value={0.25}>25% - Fortified Heavy Bulkheads / Few Openings</option>
                        <option value={0.35}>35% - Segmented Station Modules</option>
                        <option value={0.45}>45% - Balanced Outpost Interior (Default)</option>
                        <option value={0.60}>60% - Open-Plan Research Facility</option>
                        <option value={0.75}>75% - Sprawling Multi-Bay Complex</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-cyan-400 absolute right-2.5 top-2.5 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={opBlastDoors} onChange={e => setOpBlastDoors(e.target.checked)} className="accent-cyan-400" />
                      <span>Blast Doors at Exits</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* 6. STORY FLOWCHART CONTROLS */}
            {activeMapType === 'nodegraph' && (
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-cyan-400 uppercase">
                    Narrative Room Flowchart
                  </span>
                  <span className="text-slate-500">{storyNodes.length} Rooms</span>
                </div>

                <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                  {storyNodes.map((node: any, i: any) => (
                    <div key={node.id} className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="text-cyan-500 font-bold">{i + 1}.</span>
                        <span className="text-slate-200">{node.name}</span>
                        <span className="text-[10px] text-slate-500">({node.widthCells}×{node.heightCells})</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setStoryNodes((prev: any) => prev.filter((n: any) => n.id !== node.id));
                          setStoryEdges((prev: any) => prev.filter((e: any) => e.fromNodeId !== node.id && e.toNodeId !== node.id));
                        }}
                        className="text-red-400 hover:text-red-300 text-xs px-1"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add Room input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newNodeName}
                    onChange={e => setNewNodeName(e.target.value)}
                    placeholder="New Room (e.g. Cryo Bay)..."
                    className="flex-1 bg-slate-950 border border-slate-700 rounded px-2.5 py-1 text-xs text-cyan-300 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newNodeName.trim()) return;
                      const newId = `room_${Date.now()}`;
                      const newNode: StoryFlowNode = { id: newId, name: newNodeName.trim(), widthCells: 5, heightCells: 5 };
                      setStoryNodes((prev: any) => [...prev, newNode]);
                      if (storyNodes.length > 0) {
                        const lastNode = storyNodes[storyNodes.length - 1];
                        setStoryEdges((prev: any) => [...prev, { fromNodeId: lastNode.id, toNodeId: newId }]);
                      }
                      setNewNodeName('');
                    }}
                    className="px-3 py-1 bg-cyan-900 hover:bg-cyan-800 text-cyan-200 font-bold rounded"
                  >
                    + Add
                  </button>
                </div>
              </div>
            )}

</>
);
