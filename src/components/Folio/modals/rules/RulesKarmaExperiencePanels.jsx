import React from 'react';
import { Sparkles, Award } from 'lucide-react';
import { FINANCIAL_STATUS_TABLE, TOOL_TIERS } from '../../../../engines/tangentConstants';
import { calculateMaterialCost, formatCraftingDuration, calculateLiquidityGap } from '../../../../engines/tangentEconEngine';
import { KARMA_ACTIONS, ADVANCEMENT_COSTS } from './coreStatsRulesData';

export const RulesKarmaExperiencePanels = ({ activeTab, availableAP, characterData, characterWS, charismaScore, craftCheck, craftTargetCredits, craftToolTier, craftWorkers, currentKarma, earnedAP, experienceDebt, karmicDebtLimit, maxKarma, payExperienceDebt, plotPoints, setCraftCheck, setCraftTargetCredits, setCraftToolTier, setCraftWorkers, setSimCustomWS, setSimItemDC, simCustomWS, simItemDC, wealthAutoBuyCr, wealthBreakdown, wealthStatus }) => (
  <>
        {activeTab === 'karma' && (
          <div className="space-y-6">
            {/* Live Hero Karma Telemetry */}
            <div className="bg-slate-950/80 border border-purple-500/40 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <Sparkles size={14} /> Hero Karma &amp; Fate Telemetry
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 border border-purple-600/50 text-purple-300 font-bold">
                  Karma Pool: {currentKarma} / {maxKarma} • Plot Points: {plotPoints}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono">
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Current Karma</div>
                  <div className={`text-lg font-black ${currentKarma < 0 ? 'text-rose-400' : 'text-cyan-300'}`}>
                    {currentKarma}
                  </div>
                  <div className="text-[9px] text-slate-500">Max: {maxKarma}</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Plot Points</div>
                  <div className="text-lg font-black text-fuchsia-300">{plotPoints}</div>
                  <div className="text-[9px] text-slate-500">Narrative Tokens</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Charisma Mod</div>
                  <div className="text-lg font-black text-amber-300">+{charismaScore}</div>
                  <div className="text-[9px] text-slate-500">Social Aptitude</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Karmic Debt Limit</div>
                  <div className="text-lg font-black text-rose-400">-{karmicDebtLimit}</div>
                  <div className="text-[9px] text-slate-500">CHA + 1</div>
                </div>
              </div>
            </div>

            {/* The 6 Universal Karma Actions */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                The 6 Universal Karma Point Actions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {KARMA_ACTIONS.map(action => (
                  <div key={action.id} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-200">{action.name}</span>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 font-bold">
                          {action.cost}
                        </span>
                      </div>
                      <div className="text-[10px] text-amber-400 font-mono mt-0.5">{action.timing}</div>
                      <p className="text-slate-300 text-[11px] leading-relaxed mt-1">{action.description}</p>
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-850">
                      Scope: {action.scope}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Karmic Debt & Plot Points Rules */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-rose-950/30 p-3.5 rounded-xl border border-rose-900/50 space-y-1.5">
                <div className="font-bold text-rose-300">Karmic Debt &amp; "The Dark Turn"</div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Personas may spend into negative Karma up to <strong className="text-rose-200">Charisma + 1</strong>. When in debt, the Architect may invoke "The Dark Turn" on any dramatic check, forcing Disadvantage or triggering environmental complications.
                </p>
              </div>

              <div className="bg-fuchsia-950/30 p-3.5 rounded-xl border border-fuchsia-900/50 space-y-1.5">
                <div className="font-bold text-fuchsia-300">Plot Points (Narrative Influence)</div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Awarded for extraordinary roleplay, creative solutions, or suffering major story setbacks. Can be spent to introduce minor narrative conveniences (e.g. finding a convenient access vent, discovering an old contact).
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-6">
            {/* Live Hero Advancement Telemetry */}
            <div className="bg-slate-950/80 border border-amber-500/40 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Award size={14} /> Hero Advancement &amp; Progression Telemetry
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-950 border border-amber-600/50 text-amber-300 font-bold">
                  1 AP = 1 CP • Increment Rule: Max +1 per Event
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center font-mono">
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Total Earned AP</div>
                  <div className="text-lg font-black text-amber-300">+{earnedAP}</div>
                  <div className="text-[9px] text-slate-500">Campaign Lifetime</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Available AP</div>
                  <div className="text-lg font-black text-emerald-300">{availableAP} AP</div>
                  <div className="text-[9px] text-slate-500">Unspent Downtime Budget</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 col-span-2 sm:col-span-1">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Active AP Debt</div>
                  <div className={`text-lg font-black ${experienceDebt > 0 ? 'text-rose-400' : 'text-slate-400'}`}>
                    {experienceDebt > 0 ? `-${experienceDebt} AP` : '0 AP'}
                  </div>
                  <div className="text-[9px] text-slate-500">Revivification Trauma</div>
                </div>
              </div>

              {experienceDebt > 0 && availableAP > 0 && payExperienceDebt && (
                <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-rose-300">Persona has active trauma debt. Settle debt using available AP.</span>
                  <button
                    type="button"
                    onClick={() => payExperienceDebt(characterData['character-doc-id'] || characterData.id || 'active', Math.min(experienceDebt, availableAP))}
                    className="px-3 py-1 bg-amber-700 hover:bg-amber-600 text-white rounded font-bold uppercase tracking-wider text-[11px]"
                  >
                    Repay Debt ({Math.min(experienceDebt, availableAP)} AP)
                  </button>
                </div>
              )}
            </div>

            {/* The Increment Rule */}
            <div className="bg-amber-950/40 border border-amber-500/50 rounded-xl p-4 space-y-1.5">
              <h4 className="text-amber-300 font-bold uppercase text-xs font-mono tracking-wider flex items-center gap-1.5">
                <span>⚠️</span> The Increment Rule (CRITICAL CANON RULE)
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Abilities, skills, or other traits may <strong className="text-amber-200">ONLY HAVE A 1 POINT INCREMENT OF ANY SCORE PER EXPERIENCE AWARD EVENT</strong>. 
                A player cannot dump multiple points into a single skill or stat at once. Persona development reflects balanced, authentic progression over downtime.
              </p>
            </div>

            {/* Advancement Costs Table */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Advancement Point Costs (1 AP = 1 CP)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {ADVANCEMENT_COSTS.map((cat, idx) => (
                  <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
                    <div className="font-bold text-cyan-300 border-b border-slate-800 pb-1">{cat.category}</div>
                    <div className="space-y-2">
                      {cat.items.map((item, i) => (
                        <div key={i} className="flex justify-between items-start text-[11px]">
                          <div>
                            <span className="font-bold text-slate-200">{item.name}</span>
                            <div className="text-[10px] text-slate-400">{item.desc}</div>
                          </div>
                          <div className="text-right shrink-0 ml-2 font-mono">
                            <span className="text-amber-300 font-bold">{item.cost}</span>
                            <div className="text-[9px] text-slate-500">{item.increment}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wealth' && (
          <div className="space-y-6">
            {/* Live Hero Economic Telemetry Banner */}
            <div className="bg-slate-950/80 border border-amber-500/40 rounded-xl p-4 space-y-4 shadow-inner">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-amber-900/60 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-base">💎</span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
                      Hero Financial Status &amp; Wealth Breakdown
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Live persona wealth evaluation based on Occupation, Origin, Faction, Tech Level &amp; Vocation Skill Ranks
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-amber-950/80 border border-amber-500/50 text-xs font-mono font-bold text-amber-300 shadow-sm">
                    WS {characterWS} ({wealthStatus?.name || 'Middle Class'})
                  </span>
                  <span className="px-2.5 py-1 rounded bg-cyan-950/80 border border-cyan-500/50 text-xs font-mono font-bold text-cyan-300 shadow-sm">
                    {wealthAutoBuyCr.toLocaleString()} Cr Auto-Buy
                  </span>
                </div>
              </div>

              {/* Formula Component Breakdown Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">1. Occupation Base</span>
                  <div className="text-base font-bold text-amber-300 my-0.5">WS {wealthBreakdown.occupationBase ?? 2}</div>
                  <span className="text-[9.5px] text-slate-400 truncate">{wealthBreakdown.occupation || 'Citizen'}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">2. Origin Mod</span>
                  <div className="text-base font-bold text-cyan-300 my-0.5">
                    {(wealthBreakdown.originMod ?? 0) >= 0 ? `+${wealthBreakdown.originMod ?? 0}` : wealthBreakdown.originMod}
                  </div>
                  <span className="text-[9.5px] text-slate-400 truncate">{wealthBreakdown.origin || 'Standard'}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">3. Faction Mod</span>
                  <div className="text-base font-bold text-purple-300 my-0.5">
                    {(wealthBreakdown.factionMod ?? 0) >= 0 ? `+${wealthBreakdown.factionMod ?? 0}` : wealthBreakdown.factionMod}
                  </div>
                  <span className="text-[9.5px] text-slate-400 truncate">{wealthBreakdown.faction || 'Coalition'}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">4. Tech Level</span>
                  <div className="text-base font-bold text-emerald-300 my-0.5">
                    {(wealthBreakdown.tlMod ?? 0) >= 0 ? `+${wealthBreakdown.tlMod ?? 0}` : wealthBreakdown.tlMod}
                  </div>
                  <span className="text-[9.5px] text-slate-400 truncate">TL {wealthBreakdown.techLevel ?? 3} Baseline</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">5. Vocation Bonus</span>
                  <div className="text-base font-bold text-sky-300 my-0.5">
                    {(wealthBreakdown.skillBonus ?? 0) >= 0 ? `+${wealthBreakdown.skillBonus ?? 0}` : wealthBreakdown.skillBonus}
                  </div>
                  <span className="text-[9.5px] text-slate-400 truncate" title={wealthBreakdown.qualifyingSkill || 'None'}>
                    {wealthBreakdown.skillStage || 'None'} {wealthBreakdown.highestSkillRank ? `(R${wealthBreakdown.highestSkillRank})` : ''}
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex flex-col justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">6. Traits / Mod</span>
                  <div className="text-base font-bold text-yellow-300 my-0.5">
                    {((wealthBreakdown.traitFeatureMod ?? 0) + (wealthBreakdown.customMod ?? 0)) >= 0
                      ? `+${(wealthBreakdown.traitFeatureMod ?? 0) + (wealthBreakdown.customMod ?? 0)}`
                      : (wealthBreakdown.traitFeatureMod ?? 0) + (wealthBreakdown.customMod ?? 0)}
                  </div>
                  <span className="text-[9.5px] text-slate-400 truncate" title={wealthBreakdown.traitFeatureSources?.map(s => `${s.name} (${s.mod >= 0 ? '+' : ''}${s.mod})`).join(', ') || 'Situational / Architect'}>
                    {wealthBreakdown.traitFeatureSources?.length > 0 ? wealthBreakdown.traitFeatureSources.map(s => s.name).join(', ') : 'Situational / Architect'}
                  </span>
                </div>
              </div>
            </div>

            {/* 12-Tier Financial Status Hierarchy Table */}
            <div className="space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <span>🏛️</span> Financial Status Hierarchy (12 Tiers)
                </h4>
                <span className="text-[11px] font-mono text-slate-400">
                  Current Status: <strong className="text-amber-300">{wealthStatus?.name}</strong> (Lifestyle: {wealthStatus?.lifestyle})
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800 shadow">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 border-b border-slate-800 text-[10.5px] font-mono uppercase text-slate-400">
                      <th className="py-2.5 px-3">Status Rank</th>
                      <th className="py-2.5 px-3">Wealth Score</th>
                      <th className="py-2.5 px-3">Auto-Buy Threshold</th>
                      <th className="py-2.5 px-3">Net Worth Benchmark</th>
                      <th className="py-2.5 px-3">Lifestyle &amp; Living Conditions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {FINANCIAL_STATUS_TABLE.map((tier) => {
                      const isHeroTier = characterWS >= tier.wsMin && characterWS <= tier.wsMax;
                      return (
                        <tr
                          key={tier.name}
                          className={`transition-colors ${
                            isHeroTier
                              ? 'bg-cyan-950/70 border-l-4 border-cyan-400 text-cyan-100 font-bold'
                              : 'hover:bg-slate-800/40 text-slate-300'
                          }`}
                        >
                          <td className="py-2 px-3 font-sans flex items-center gap-2">
                            <span>{tier.name}</span>
                            {isHeroTier && (
                              <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 text-[9px] border border-cyan-400/60 uppercase font-mono">
                                ★ Hero Tier
                              </span>
                            )}
                          </td>
                          <td className="py-2 px-3 text-amber-300">
                            {tier.wsMin === tier.wsMax ? tier.wsMin : `${tier.wsMin}–${tier.wsMax >= 999 ? '80+' : tier.wsMax}`}
                          </td>
                          <td className="py-2 px-3 text-cyan-300">
                            {tier.autoBuyRange || (tier.autoBuyCr > 0 ? `${tier.autoBuyCr.toLocaleString()} Cr` : '0 Cr')}
                          </td>
                          <td className="py-2 px-3 text-slate-300">{tier.netWorth}</td>
                          <td className="py-2 px-3 font-sans text-slate-400 text-[11px]">{tier.lifestyle}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* The Golden Rule & Master Valuation Curve (EUFT) */}
            <div className="bg-slate-950/60 border border-cyan-900/60 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 border-b border-cyan-900/60 pb-2">
                <span className="text-base">⚖️</span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                    The Golden Rule of Tangent Wealth &amp; EUFT Parity
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    <strong>Crafting DC = Purchase DC:</strong> An item&apos;s intrinsic value, market price, and fabrication difficulty exist in absolute parity: <code className="text-cyan-300 font-mono">Value (Cr) = 10 × 4^(DC / 5)</code>.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center font-mono">
                {[
                  { dc: 0, val: 10, mat: 5, label: 'DC 0 (Rations)' },
                  { dc: 5, val: 40, mat: 20, label: 'DC 5 (Survival Pack)' },
                  { dc: 10, val: 160, mat: 80, label: 'DC 10 (Kinetic Rifle)' },
                  { dc: 15, val: 640, mat: 320, label: 'DC 15 (Plasma Pistol)' },
                  { dc: 20, val: 2560, mat: 1280, label: 'DC 20 (Combat Armor)' },
                  { dc: 25, val: 10240, mat: 5120, label: 'DC 25 (Hovercraft)' },
                  { dc: 30, val: 40960, mat: 20480, label: 'DC 30 (Armored APC)' },
                  { dc: 40, val: 655360, mat: 327680, label: 'DC 40 (Scout Ship)' },
                  { dc: 50, val: 10485760, mat: 5242880, label: 'DC 50 (Dreadnought)' },
                  { dc: 60, val: 167772160, mat: 83886080, label: 'DC 60 (Battleship)' },
                  { dc: 70, val: 2684354560, mat: 1342177280, label: 'DC 70 (Star Cluster)' },
                  { dc: 80, val: 42949672960, mat: 21474836480, label: 'DC 80 (Orbital Ring)' }
                ].map((item) => (
                  <div key={item.dc} className="bg-slate-900/80 border border-slate-700/80 rounded-lg p-2 text-xs">
                    <div className="text-[10px] text-slate-400 font-bold uppercase truncate">{item.label}</div>
                    <div className="text-cyan-300 font-bold text-sm my-0.5">
                      {item.val >= 1000000 ? `${(item.val / 1000000).toFixed(1)}M Cr` : item.val >= 1000 ? `${(item.val / 1000).toFixed(1)}k Cr` : `${item.val} Cr`}
                    </div>
                    <div className="text-[9.5px] text-slate-400">Mat: {item.mat >= 1000000 ? `${(item.mat / 1000000).toFixed(1)}M` : item.mat >= 1000 ? `${(item.mat / 1000).toFixed(1)}k` : item.mat} Cr</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Calculators Section (Liquidity Gap & Crafting Productivity) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              
              {/* Calculator 1: Liquidity Gap & Auto-Buy Simulator */}
              <div className="bg-slate-950/90 border border-amber-500/50 rounded-xl p-4 space-y-3.5 shadow-md">
                <div className="flex items-center gap-2 border-b border-amber-900/60 pb-2">
                  <span className="text-base">💳</span>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Interactive Liquidity Gap &amp; Auto-Buy Simulator
                    </h4>
                    <p className="text-[10.5px] text-slate-400">
                      Determine if an item is Auto-Bought or calculate the credit shortfall
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block mb-1">
                      Item Crafting DC: <strong className="text-cyan-300">{simItemDC}</strong>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="60"
                      step="1"
                      value={simItemDC}
                      onChange={(e) => setSimItemDC(parseInt(e.target.value, 10) || 0)}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] font-mono text-slate-400">
                      <span>DC 0 (10 Cr)</span>
                      <span>DC 30 (41k)</span>
                      <span>DC 60 (167M)</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block mb-1">
                      Hero Wealth Score: <strong className="text-amber-300">{simCustomWS}</strong>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="60"
                      step="1"
                      value={simCustomWS}
                      onChange={(e) => setSimCustomWS(parseInt(e.target.value, 10) || 0)}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] font-mono text-slate-400">
                      <span>WS 0 (0 Cr)</span>
                      <span>WS 14 (600 Cr)</span>
                      <span>WS 30 (650k)</span>
                    </div>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] text-slate-400 font-mono py-0.5">Presets:</span>
                  {[
                    { label: 'Sidearm (DC 15)', dc: 15 },
                    { label: 'Power Armor (DC 20)', dc: 20 },
                    { label: 'Speeder (DC 25)', dc: 25 },
                    { label: 'APC (DC 30)', dc: 30 },
                    { label: 'Scout Ship (DC 40)', dc: 40 }
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setSimItemDC(p.dc)}
                      className={`px-2 py-0.5 text-[9.5px] font-mono rounded border transition-colors cursor-pointer ${
                        simItemDC === p.dc
                          ? 'bg-cyan-900 border-cyan-400 text-cyan-200'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSimCustomWS(characterWS)}
                    className="ml-auto px-2 py-0.5 text-[9.5px] font-mono rounded bg-amber-950/80 border border-amber-600/50 text-amber-300 hover:bg-amber-900 transition-colors cursor-pointer"
                  >
                    Reset to Hero WS ({characterWS})
                  </button>
                </div>

                {/* Simulation Result Box */}
                {(() => {
                  const simResult = calculateLiquidityGap(simItemDC, simCustomWS);
                  const isAuto = simResult.isAutoBuy;
                  return (
                    <div
                      className={`p-3 rounded-xl border text-xs font-mono transition-all ${
                        isAuto
                          ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200'
                          : 'bg-rose-950/60 border-rose-500/60 text-rose-200'
                      }`}
                    >
                      <div className="flex justify-between items-center font-bold">
                        <span className="flex items-center gap-1.5 uppercase text-[11px]">
                          {isAuto ? '✅ Auto-Buy Permitted' : '⚠️ Liquidity Gap Required'}
                        </span>
                        <span className="text-sm">
                          Item: {simResult.itemValue.toLocaleString()} Cr | Auto Limit: {simResult.playerWSValue.toLocaleString()} Cr
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-sans text-slate-300">
                        {isAuto
                          ? `The item cost is at or below the persona's single-purchase threshold. It is acquired automatically without financial tests, bookkeeping, or debt.`
                          : `The item exceeds the persona's auto-buy capacity by ${simResult.liquidGapCost.toLocaleString()} Cr. On a successful Wealth Check (2d10 + WS vs DC ${simItemDC}), the persona can purchase the item and incurs a ${simResult.liquidGapCost.toLocaleString()} Cr cycle debt to be paid off when wealth rolls over next cycle (or may pay ${simResult.liquidGapCost.toLocaleString()} Cr directly from liquid credits).`}
                      </p>
                    </div>
                  );
                })()}
              </div>

              {/* Calculator 2: Crafting Productivity Engine Simulator */}
              <div className="bg-slate-950/90 border border-cyan-500/50 rounded-xl p-4 space-y-3.5 shadow-md">
                <div className="flex items-center gap-2 border-b border-cyan-900/60 pb-2">
                  <span className="text-base">🔨</span>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      Crafting Productivity Engine
                    </h4>
                    <p className="text-[10.5px] text-slate-400">
                      Formula: <code className="text-cyan-300 font-mono">Daily PP = (Check - 10) × Tool Multiplier × Workers</code>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block mb-1">
                      Crafter Check: <strong className="text-amber-300">{craftCheck}</strong>
                    </label>
                    <input
                      type="number"
                      min="11"
                      max="60"
                      value={craftCheck}
                      onChange={(e) => setCraftCheck(Math.max(11, parseInt(e.target.value, 10) || 11))}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-slate-100"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block mb-1">
                      Tool Tier:
                    </label>
                    <select
                      value={craftToolTier}
                      onChange={(e) => setCraftToolTier(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-slate-100"
                    >
                      {TOOL_TIERS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} (×{t.multiplier})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block mb-1">
                      Co-op Workers: <strong className="text-cyan-300">{craftWorkers}</strong>
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="10000"
                      value={craftWorkers}
                      onChange={(e) => setCraftWorkers(Math.max(1, parseInt(e.target.value, 10) || 1))}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-slate-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-slate-400 uppercase font-bold block mb-1">
                    Target Item Market Value (Cr / PP): <strong className="text-cyan-300">{craftTargetCredits.toLocaleString()} Cr</strong>
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100000"
                    step="10"
                    value={Math.min(100000, craftTargetCredits)}
                    onChange={(e) => setCraftTargetCredits(parseInt(e.target.value, 10) || 10)}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-slate-400">
                    <span>10 Cr (DC 0)</span>
                    <span>2,560 Cr (DC 20)</span>
                    <span>10,240 Cr (DC 25)</span>
                    <span>100k Cr</span>
                  </div>
                </div>

                {/* Crafting Calculation Output */}
                {(() => {
                  const selectedTier = TOOL_TIERS.find((t) => t.id === craftToolTier) || TOOL_TIERS[1];
                  const dailyPPSingle = Math.max(1, (craftCheck - 10) * selectedTier.multiplier);
                  const totalDailyPP = dailyPPSingle * craftWorkers;
                  const daysReq = craftTargetCredits / totalDailyPP;
                  const materialCost = calculateMaterialCost(craftTargetCredits);
                  const formattedDays = formatCraftingDuration(daysReq);

                  return (
                    <div className="p-3 rounded-xl bg-slate-900 border border-cyan-500/40 text-xs font-mono space-y-1.5">
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-cyan-300">⏱️ Time: {formattedDays} ({Math.round(daysReq * 100) / 100} Workdays)</span>
                        <span className="text-amber-300">Daily PP: {totalDailyPP.toLocaleString()} PP/day</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-300 text-[11px]">
                        <span>50% Material Fabrication Cost: <strong className="text-white">{materialCost.toLocaleString()} Cr</strong></span>
                        <span>Single Worker Output: {dailyPPSingle.toLocaleString()} PP</span>
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>

          </div>
        )}
  </>
);

export default RulesKarmaExperiencePanels;
