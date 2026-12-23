import React from 'react';
import { Plus, ExternalLink, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

export function CatalogStoriesTab({
  activeTab,
  processedStories,
  handleCreateNewStoryClick,
  viewMode,
  universeState,
  handleOpenStory,
  handleDeleteStory,
  assignments,
  handleFolderAssignment,
  folders,
  sortBy,
  handleMoveOrder
}) {
  return (
    <>
        {activeTab === 'stories' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 text-[11px] font-mono text-slate-400">
              <span>{processedStories.length} Story Projects</span>
              <button
                onClick={handleCreateNewStoryClick}
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-bold cursor-pointer"
              >
                <Plus size={12} /> + New Story
              </button>
            </div>

            {processedStories.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No story projects found.
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-slate-800/70 rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                {processedStories.map((story) => {
                  const isActive = universeState?.id === story.id;
                  return (
                    <div
                      key={story.id}
                      onClick={() => handleOpenStory(story.id)}
                      className={`px-3 py-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        isActive ? 'bg-cyan-950/30 hover:bg-cyan-950/50' : 'hover:bg-slate-900/80'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-200 break-words leading-snug">
                          {story.projectName || 'Untitled Story'}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] font-mono text-slate-500">
                          {isActive && (
                            <span className="px-1.5 py-0.2 rounded bg-cyan-400/20 border border-cyan-400/40 text-[9px] text-cyan-300 font-bold uppercase">
                              Active
                            </span>
                          )}
                          <span>{story.scenarios?.length || 0} scenarios</span>
                          <span>•</span>
                          <span>{story.maps?.length || 0} maps</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => handleOpenStory(story.id)}
                          className="px-2 py-1 bg-purple-950/70 hover:bg-purple-900 text-purple-300 border border-purple-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open Story in ADE Editor"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteStory(e, story)}
                          className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                          title="Delete Story Module"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              processedStories.map((story, index) => {
                const isActive = universeState?.id === story.id;

                return (
                  <div
                    key={story.id}
                    className={`group bg-slate-900/60 hover:bg-slate-900 border rounded-xl p-3 transition-all relative space-y-2 ${
                      isActive 
                        ? 'border-cyan-500/80 bg-gradient-to-r from-cyan-950/40 to-slate-900 shadow-[0_0_15px_rgba(34,211,238,0.15)]' 
                        : 'border-slate-800 hover:border-purple-500/50'
                    }`}
                  >
                    <div 
                      onClick={() => handleOpenStory(story.id)}
                      className="cursor-pointer space-y-1.5"
                    >
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-purple-300 transition-colors break-words leading-snug">
                        {story.projectName || 'Untitled Story'}
                      </h4>

                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                        {isActive && (
                          <span className="px-1.5 py-0.2 rounded bg-cyan-400/20 border border-cyan-400/40 text-[9px] font-mono text-cyan-300 font-bold uppercase">
                            Active
                          </span>
                        )}
                        <span>{story.scenarios?.length || 0} scenarios</span>
                        <span>•</span>
                        <span>{story.maps?.length || 0} maps</span>
                        {story.updatedAt && (
                          <>
                            <span>•</span>
                            <span>{new Date(story.updatedAt).toLocaleDateString()}</span>
                          </>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-1">
                        {story.description || `${story.scenarios?.length || 0} scenarios • ${story.maps?.length || 0} maps`}
                      </p>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-800/70">
                      <select
                        value={assignments[story.id] || ''}
                        onChange={(e) => handleFolderAssignment(story.id, e.target.value || null)}
                        className="bg-slate-950 border border-slate-800 text-[9px] font-mono text-slate-400 hover:text-cyan-300 rounded px-1.5 py-0.5 focus:outline-none focus:border-cyan-400 max-w-[115px] truncate cursor-pointer"
                        title="Change Folder"
                      >
                        <option value="">(Unfiled)</option>
                        {folders.map(f => (
                          <option key={f.id} value={f.id}>
                            📁 {f.name}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1 shrink-0">
                        {sortBy === 'custom' && (
                          <div className="flex items-center gap-0.5 mr-1">
                            <button
                              onClick={() => handleMoveOrder(story.id, 'up', processedStories)}
                              disabled={index === 0}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Up"
                            >
                              <ArrowUp size={11} />
                            </button>
                            <button
                              onClick={() => handleMoveOrder(story.id, 'down', processedStories)}
                              disabled={index === processedStories.length - 1}
                              className="p-0.5 text-slate-500 hover:text-cyan-300 disabled:opacity-20 cursor-pointer"
                              title="Move Down"
                            >
                              <ArrowDown size={11} />
                            </button>
                          </div>
                        )}
                        <button
                          onClick={() => handleOpenStory(story.id)}
                          className="px-2 py-1 bg-purple-950/70 hover:bg-purple-900 text-purple-300 border border-purple-500/40 rounded-lg text-[10px] font-mono font-bold uppercase flex items-center gap-1 transition-colors cursor-pointer"
                          title="Open Story in ADE Editor"
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                        <button
                          onClick={(e) => handleDeleteStory(e, story)}
                          className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded border border-transparent hover:border-red-500/40 transition-colors cursor-pointer"
                          title="Delete Story Module"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
    </>
  );
}

export default CatalogStoriesTab;
