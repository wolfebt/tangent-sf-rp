import React from 'react';
import { Sparkles, Layers, Loader2, Target } from 'lucide-react';
import ChatParser from '../../../../../components/UI/ChatParser';

export function WeaverOutlineBeatsPane({
  weaverTab,
  isStoryReadOnly,
  handleOpenIdeationModal,
  handleGenerateOutline,
  isGeneratingOutline,
  outline,
  setOutline,
  activeNode,
  updateStory,
  handleGenerateBeats,
  isGeneratingBeats,
  sceneBeats,
  setSceneBeats
}) {
  return (
    <>
      {weaverTab === 'outline' && (
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#0a0e17] space-y-6 scrollbar-thin">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Architect Ideation Studio (Preserving Human Intentionality) */}
            <div className="bg-gradient-to-r from-purple-950/40 via-slate-900/90 to-indigo-950/40 border border-purple-500/40 rounded-2xl p-4 md:p-5 space-y-3 shadow-xl backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/20 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-purple-500/20 border border-purple-400/40 text-purple-300">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide flex items-center gap-2">
                      Architect Ideation Studio
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-900/70 border border-purple-400/40 text-purple-300 uppercase font-bold">
                        Human Authority
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 max-w-xl">
                      Preserve creative control: Author pivotal narrative nodes with stepped human ideation. Restricts AI from unsolicited generation; calls AIME solely as a responsive flavor layer reacting to Folio vitals and atmospheric weather.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      handleOpenIdeationModal('Climax');
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                    title="Human-guided Climax node ideation"
                  >
                    <span>⚡</span>
                    <span>Ideate Climax</span>
                  </button>
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      handleOpenIdeationModal('Resolution');
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                    title="Human-guided Resolution node ideation"
                  >
                    <span>🎯</span>
                    <span>Ideate Resolution</span>
                  </button>
                  <button
                    type="button"
                    disabled={isStoryReadOnly}
                    onClick={() => {
                      if (isStoryReadOnly) return;
                      handleOpenIdeationModal('Tactical Crisis');
                    }}
                    className="px-3 py-1.5 bg-purple-900/80 hover:bg-purple-800 border border-purple-500/50 text-purple-200 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                    title="Human-guided Crisis / Beat ideation"
                  >
                    <span>🛡️</span>
                    <span>Ideate Crisis Beat</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Story Outline Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-5 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers size={16} className="text-purple-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                    Scenario Plot Outline
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateOutline}
                  disabled={isGeneratingOutline || isStoryReadOnly}
                  className="px-3 py-1 bg-purple-950 hover:bg-purple-900 border border-purple-500/50 text-purple-200 text-xs font-bold rounded-lg uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingOutline ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                  <span>{outline ? 'Regenerate Outline' : 'Generate Outline'}</span>
                </button>
              </div>

              <textarea
                value={outline}
                readOnly={isStoryReadOnly}
                onChange={e => {
                  if (isStoryReadOnly) return;
                  setOutline(e.target.value);
                  if (activeNode?.id) {
                    updateStory(activeNode.id, {
                      fields: { ...(activeNode.fields || {}), storyOutline: e.target.value }
                    });
                  }
                }}
                rows={8}
                placeholder="Author or generate structured 3-act plot outline..."
                className="w-full bg-slate-950/90 border border-slate-800 focus:border-purple-500/60 text-slate-100 p-3 rounded-xl text-xs leading-relaxed outline-none select-text"
              />
            </div>

            {/* Scene Beats Progression Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 md:p-5 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target size={16} className="text-cyan-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    Tactical Scene Beats Progression
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateBeats}
                  disabled={isGeneratingBeats || isStoryReadOnly}
                  className="px-3 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold rounded-lg uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingBeats ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                  <span>{sceneBeats ? 'Suggest Next Beats' : 'Generate Scene Beats'}</span>
                </button>
              </div>

              <textarea
                value={sceneBeats}
                readOnly={isStoryReadOnly}
                onChange={e => {
                  if (isStoryReadOnly) return;
                  setSceneBeats(e.target.value);
                  if (activeNode?.id) {
                    updateStory(activeNode.id, {
                      fields: { ...(activeNode.fields || {}), sceneBeats: e.target.value }
                    });
                  }
                }}
                rows={8}
                placeholder="Define chronological scene-by-scene beats and tactical milestones... Use [Entity] to link to Sections, Codex, or Catalog."
                className="w-full bg-slate-950/90 border border-slate-800 focus:border-cyan-500/60 text-slate-100 p-3 rounded-xl text-xs leading-relaxed outline-none select-text"
              />
              {sceneBeats && /\[[^\]\r\n]+\]/.test(sceneBeats) && (
                <div className="p-2 rounded-xl bg-slate-950/90 border border-cyan-900/40 text-xs text-slate-400 flex items-center gap-2 mt-2 overflow-x-auto no-scrollbar">
                  <span className="font-mono text-cyan-400 font-bold uppercase text-[9px] shrink-0">Active Links:</span>
                  <div className="flex-1">
                    <ChatParser text={sceneBeats} inline />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default WeaverOutlineBeatsPane;
