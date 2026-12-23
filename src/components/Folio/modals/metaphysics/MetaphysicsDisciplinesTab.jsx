import React from 'react';
import { Sparkles } from 'lucide-react';
import { METAPHYSICAL_DISCIPLINES } from '../../../../data/skillsData';

export const MetaphysicsDisciplinesTab = ({ activeTab, awakenedList, getNum, handleToggleAwakened, isDisciplineAwakened, updateField }) => (
  <>
        {activeTab === 'disciplines' && (
          <div className="space-y-3.5">
            <div className="bg-slate-900/60 border border-purple-900/40 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <strong className="text-purple-300">Awakened Feature Mechanics:</strong> Awakening a discipline costs 3 CP, unlocking the discipline and its 2 paired focus skills. The Attune conduit skill applies to all awakened reality manipulation.
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 rounded bg-purple-950/80 border border-purple-700/60 text-purple-300 font-mono text-[11px] font-bold">
                  {awakenedList.length} of 6 Awakened
                </span>
              </div>
            </div>

            {/* Consolidated List-Type Layout */}
            <div className="space-y-2.5">
              {METAPHYSICAL_DISCIPLINES.map(disc => {
                const isAwakened = isDisciplineAwakened(disc.name);

                return (
                  <div 
                    key={disc.id}
                    className={`rounded-xl p-3 sm:p-4 border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 ${
                      isAwakened
                        ? 'bg-purple-950/30 border-purple-500/60 shadow-[0_0_16px_rgba(168,85,247,0.12)] ring-1 ring-purple-500/30'
                        : 'bg-slate-950/60 border-slate-800/90 hover:border-slate-700/80'
                    }`}
                  >
                    {/* Left: Discipline Identity & Tagline */}
                    <div className="flex items-start gap-3 min-w-[260px] lg:max-w-xs xl:max-w-sm">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl border shrink-0 ${
                        isAwakened 
                          ? 'bg-purple-950/90 border-purple-500/50 text-purple-200 shadow-inner' 
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}>
                        {disc.icon}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-100 tracking-wide">{disc.name}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                            isAwakened 
                              ? 'bg-emerald-950/90 border border-emerald-500/60 text-emerald-300 shadow-sm' 
                              : 'bg-slate-900 border border-slate-800 text-slate-500'
                          }`}>
                            {isAwakened ? 'Awakened' : 'Dormant'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                          {disc.description}
                        </p>
                      </div>
                    </div>

                    {/* Middle: Associated Skills with Steppers */}
                    <div className="flex-1 flex flex-wrap sm:flex-nowrap items-center gap-2 bg-slate-900/80 p-2 sm:p-2.5 rounded-xl border border-slate-800/90">
                      {disc.skills.map(skill => {
                        const rank = getNum(`skill-${skill.id}-rank`, 0);
                        const mod = getNum(`skill-${skill.id}-mod`, 0);

                        return (
                          <div 
                            key={skill.id} 
                            className={`flex-1 min-w-[135px] flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${
                              isAwakened
                                ? 'bg-slate-950/80 border-slate-800/90'
                                : 'bg-slate-950/40 border-slate-900 text-slate-500'
                            }`}
                          >
                            <div className="flex flex-col">
                              <span className={`font-semibold text-xs ${isAwakened ? 'text-slate-200' : 'text-slate-500'}`}>
                                {skill.name}
                              </span>
                              <span className="text-[9px] font-mono text-slate-500">
                                Max 20 Ranks
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 font-mono">
                              {isAwakened && (
                                <button
                                  type="button"
                                  onClick={() => updateField(`skill-${skill.id}-rank`, Math.max(0, rank - 1))}
                                  className="w-5 h-5 flex items-center justify-center rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer transition-colors active:scale-95"
                                  title="Decrease Rank"
                                >
                                  -
                                </button>
                              )}
                              <span className={`w-6 text-center font-bold text-xs ${
                                isAwakened ? 'text-cyan-300' : 'text-slate-600'
                              }`}>
                                {rank}
                              </span>
                              {isAwakened && (
                                <button
                                  type="button"
                                  onClick={() => updateField(`skill-${skill.id}-rank`, Math.min(20, rank + 1))}
                                  className="w-5 h-5 flex items-center justify-center rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer transition-colors active:scale-95"
                                  title="Increase Rank"
                                >
                                  +
                                </button>
                              )}
                              {mod !== 0 && (
                                <span className="text-[10px] text-amber-400 font-bold ml-0.5">
                                  {mod > 0 ? `+${mod}` : mod}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Right: Cost & Awaken Toggle Action */}
                    <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-850">
                      <span className="text-[11px] font-mono text-slate-400">
                        Cost: <strong className="text-amber-300">3 CP</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleAwakened(disc)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm ${
                          isAwakened
                            ? 'bg-rose-950/80 hover:bg-rose-900 border border-rose-700/60 text-rose-300 hover:text-white'
                            : 'bg-purple-950 hover:bg-purple-900 border border-purple-500/60 text-purple-200 hover:text-white shadow-[0_0_12px_rgba(168,85,247,0.2)]'
                        }`}
                      >
                        {isAwakened ? (
                          <>
                            <span>&times;</span>
                            <span>Remove Awakened</span>
                          </>
                        ) : (
                          <>
                            <Sparkles size={12} className="text-purple-400" />
                            <span>Awaken (3 CP)</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
  </>
);

export default MetaphysicsDisciplinesTab;
