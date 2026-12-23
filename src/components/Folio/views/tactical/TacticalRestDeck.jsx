import React from 'react';
import { Moon, Zap, Sparkles, BatteryCharging } from 'lucide-react';

export const TacticalRestDeck = ({ curKarma, handleExecuteRest, handleSecondWind, isMinimalRestSpecies, isSynthetic, keyAbilityMod, lightRestsToday, maxLightRests, speciesRestProfile }) => (
  <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 sm:p-4 space-y-3 backdrop-blur-sm shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 flex-wrap gap-1">
                    <span className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-300 tracking-wider">
                      {isSynthetic ? <BatteryCharging size={14} className="text-amber-400" /> : <Moon size={14} className="text-indigo-400" />}
                      <span>{isSynthetic ? 'Maintenance & Diagnostic Cycles' : 'Rest & Recovery Economy'}</span>
                    </span>
                    <span className={`text-[9.5px] font-mono px-2 py-0.5 rounded border font-bold ${
                      isMinimalRestSpecies 
                        ? 'bg-emerald-950 border-emerald-500/60 text-emerald-300' 
                        : 'bg-indigo-950 border-indigo-500/60 text-indigo-300'
                    }`}>
                      {speciesRestProfile.badgeLabel}
                    </span>
                  </div>

                  {/* 1. Light Rest / Diagnostic Cycle */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-slate-200 font-bold truncate">
                        {isSynthetic ? 'Diagnostic Cycle (10 min)' : 'Light Rest (10 min - 1 hr)'}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400">
                        {isMinimalRestSpecies 
                          ? '⚡ Minimal Rest: Brief cycle restores 100% Vitals without sleep' 
                          : `Recovers Vitality stamina & +${keyAbilityMod} Essence (Removes Exhaustion)`}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs text-amber-300 font-bold">
                        {lightRestsToday} / {maxLightRests}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleExecuteRest('light')}
                        disabled={lightRestsToday >= maxLightRests}
                        className="px-2.5 py-1 bg-cyan-950 hover:bg-cyan-800 disabled:opacity-40 border border-cyan-600/60 text-cyan-200 rounded font-mono font-bold text-xs cursor-pointer transition-colors shadow-sm"
                        title={isMinimalRestSpecies ? "Minimal Rest species: Light Rest provides Full Rest refresh benefits!" : "Perform Light Rest"}
                      >
                        {isSynthetic ? '⚡ Diagnostic' : '☕ Rest'}
                      </button>
                    </div>
                  </div>

                  {/* 2. Full Rest / Shipyard Overhaul */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-slate-200 font-bold truncate">
                        {isSynthetic ? 'Full Shipyard Overhaul (8 Hours)' : 'Full Rest (6–8 Hours Uninterrupted)'}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400">
                        Resets daily rest counters (0/4), restores 100% vitals &amp; essence, clears exhaustion
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleExecuteRest('full')}
                      className="px-2.5 py-1 bg-indigo-950 hover:bg-indigo-800 border border-indigo-600/60 text-indigo-200 rounded font-mono font-bold text-xs cursor-pointer transition-colors shrink-0 shadow-sm"
                    >
                      💤 Full Rest
                    </button>
                  </div>

                  {/* 3. Second Wind (Karma Economy Integration) */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/70 bg-amber-950/20 -mx-3 -mb-3 p-2.5 rounded-b-xl border-amber-900/30">
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-amber-300 font-bold flex items-center gap-1">
                        <Zap size={12} className="text-amber-400" />
                        <span>Second Wind (Karma Action)</span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 truncate">
                        1 min focus restores 50% vitals with 0 downtime (replaces Light Rest)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSecondWind}
                      disabled={curKarma < 1}
                      className="px-2.5 py-1 bg-amber-950 hover:bg-amber-900 disabled:opacity-40 border border-amber-500/70 text-amber-200 rounded font-mono font-bold text-xs cursor-pointer transition-colors shrink-0 shadow-md flex items-center gap-1"
                      title={curKarma < 1 ? "Requires at least 1 Karma Point" : "Spend 1 Karma for instant recovery"}
                    >
                      <Sparkles size={11} className="text-amber-400" />
                      <span>1 Karma</span>
                    </button>
                  </div>
                </div>
);

export default TacticalRestDeck;
