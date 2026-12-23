import React from 'react';
import { Zap, Footprints, Sparkles, Activity, AlertTriangle, BookOpen, Compass, Flame, Clock } from 'lucide-react';
import { CHALLENGE_RATINGS, ESSENCE_COST_SCALE, SITUATIONAL_PERCEPTION_MODIFIERS } from './coreStatsRulesData';

export const RulesPerceptionEssenceMovementPanels = ({ activeMovementMode, activeTab, alertPerception, alertnessMod, alertnessRank, attuneMod, attuneRank, basePerception, burrowBaseSpeed, burrowSpeed, climbBaseSpeed, climbSpeed, essenceTotal, flyBaseSpeed, flySpeed, fortitudeTotal, insightMod, insightRank, intellectTotal, metaPerception, metaSkillsTotal, primaryAttrs, primaryAttrsTotal, setActiveMovementMode, socialPerception, swimBaseSpeed, swimSpeed, techMod, techPerception, techRank, teleportSpeed, walkSpeed, wisdomTotal }) => (
  <>
        {activeTab === 'perception' && (
          <div className="space-y-6">
            {/* Live Hero Tracker */}
            <div className="bg-slate-950/80 border border-cyan-500/40 rounded-xl p-4 space-y-3 shadow-inner">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                  <Activity size={14} className="text-cyan-400" />
                  Hero Perception Live Telemetry
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-600/50 text-cyan-300 font-bold">
                  Formula: Base = Intellect ({intellectTotal}) + Wisdom ({wisdomTotal}) = {basePerception}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center font-mono">
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-700/80">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Base Perception</div>
                  <div className="text-lg font-black text-cyan-300">{basePerception}</div>
                  <div className="text-[9px] text-slate-500">INT + WIS</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-cyan-600/60 shadow-[0_0_10px_rgba(6,182,212,0.1)]">
                  <div className="text-[10px] uppercase font-bold text-cyan-300">Alertness (Default)</div>
                  <div className="text-lg font-black text-cyan-200">{alertPerception}</div>
                  <div className="text-[9px] text-cyan-400/80">Base + {alertnessRank + alertnessMod} Alert</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-amber-600/60 shadow-[0_0_10px_rgba(245,158,11,0.1)]">
                  <div className="text-[10px] uppercase font-bold text-amber-400">Meta (Attune)</div>
                  <div className="text-lg font-black text-amber-300">{metaPerception}</div>
                  <div className="text-[9px] text-amber-400/80">WIS ({wisdomTotal}) + {attuneRank + attuneMod} Attune</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-emerald-600/60 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                  <div className="text-[10px] uppercase font-bold text-emerald-400">Social (Insight)</div>
                  <div className="text-lg font-black text-emerald-300">{socialPerception}</div>
                  <div className="text-[9px] text-emerald-400/80">Base + {insightRank + insightMod} Insight</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-blue-600/60 shadow-[0_0_10px_rgba(59,130,246,0.1)] col-span-2 sm:col-span-1">
                  <div className="text-[10px] uppercase font-bold text-blue-400">Tech (Technology)</div>
                  <div className="text-lg font-black text-blue-300">{techPerception}</div>
                  <div className="text-[9px] text-blue-400/80">Base + {techRank + techMod} Tech</div>
                </div>
              </div>
            </div>

            {/* Perception Philosophy */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                <BookOpen size={16} className="text-cyan-400" />
                Perception Mechanics &amp; Philosophy
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                In Tangent Science Fantasy Roleplay, <strong className="text-cyan-300">Perception</strong> is not an isolated attribute rolled alone. 
                Instead, it represents a persona’s innate sensory acuity, mental clarity, and subconscious environmental processing derived from 
                <strong className="text-amber-300"> Intellect</strong> and <strong className="text-emerald-300">Wisdom</strong>.
              </p>
              <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-800/50 text-xs text-cyan-200">
                <strong className="text-cyan-100">Roll Formula:</strong> When a persona conducts a sensory detection check, they roll:
                <div className="font-mono font-bold text-cyan-300 mt-1 bg-slate-950/80 p-2 rounded border border-cyan-700/40">
                  Result = 2d10 + Perception Base + Relevant Skill Modifiers + Circumstance Modifiers
                </div>
              </div>
            </div>

            {/* The 4 Detection Modes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950/70 border border-cyan-600/40 rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                    <span>🎯</span> Alertness — Default Environmental Detection
                  </span>
                  <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-700/50">
                    Base + Alertness
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  General passive and active situational awareness. Spot visual/auditory anomalies, concealed tripwires, mechanical traps, camouflaged predators, ambush setups, and sudden peripheral movement.
                </p>
              </div>

              <div className="bg-slate-950/70 border border-amber-600/40 rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <span>🔮</span> Attune — Metaphysical &amp; Psionic Detection
                  </span>
                  <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-700/50">
                    Wisdom + Attune
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Sensing invisible metaphysical flows, psychic emanations, planar distortions, cloaked spirits, active spell signatures, and ancient eldritch relics. Functions as an ethereal sensory radar.
                </p>
              </div>

              <div className="bg-slate-950/70 border border-emerald-600/40 rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <span>💬</span> Insight — Social &amp; Psychological Deception
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-700/50">
                    Base + Insight
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Reading micro-expressions, tonal inflection, pupil dilation, and nervous body language to determine true intentions, spot fabricated lies, identify blackmail vulnerability, or predict combat feints.
                </p>
              </div>

              <div className="bg-slate-950/70 border border-blue-600/40 rounded-xl p-3.5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                    <span>⚙️</span> Technical — Hardware, Scans &amp; Diagnostics
                  </span>
                  <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-700/50">
                    Base + Tech
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Interpreting active sensor array telemetry, infrared thermography, micro-transmitter frequencies, structural weak points in bulkheads, electronic surveillance bugs, and sabotaged machinery.
                </p>
              </div>
            </div>

            {/* Modifiers & DCs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-300">
                  <AlertTriangle size={14} className="text-amber-400" />
                  Environmental &amp; Situational Modifiers
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400">
                        <th className="pb-1.5">Condition</th>
                        <th className="pb-1.5 text-center">Modifier</th>
                        <th className="pb-1.5 hidden sm:table-cell">Tactical Effect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {SITUATIONAL_PERCEPTION_MODIFIERS.map((m, i) => (
                        <tr key={i} className="hover:bg-slate-900/40">
                          <td className="py-1.5 font-medium text-slate-200">{m.condition}</td>
                          <td className="py-1.5 text-center font-mono font-bold text-amber-300">{m.mod}</td>
                          <td className="py-1.5 text-slate-400 text-[10px] hidden sm:table-cell">{m.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-300">
                  <Compass size={14} className="text-cyan-400" />
                  Perception Challenge Ratings (DCs)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400">
                        <th className="pb-1.5">DC</th>
                        <th className="pb-1.5">Tier</th>
                        <th className="pb-1.5">Sample Challenge</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {CHALLENGE_RATINGS.map((cr) => (
                        <tr key={cr.dc} className="hover:bg-slate-900/40">
                          <td className="py-1.5 font-mono font-bold text-cyan-300">DC {cr.dc}</td>
                          <td className="py-1.5 font-bold text-slate-300">{cr.label}</td>
                          <td className="py-1.5 text-slate-400 text-[10px]">{cr.perceptionExample}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'essence' && (
          <div className="space-y-6">
            {/* Live Hero Essence Tracker */}
            <div className="bg-slate-950/80 border border-purple-500/40 rounded-xl p-4 space-y-3 shadow-inner">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-purple-400" />
                  Hero Essence Reservoir Live Telemetry
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 border border-purple-600/50 text-purple-300 font-bold">
                  Total Essence Capacity: {essenceTotal}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center font-mono">
                <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700/80 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">1. Ability Substrate (Containment)</div>
                    <div className="text-2xl font-black text-purple-300 my-1">+{primaryAttrsTotal}</div>
                    <div className="text-[9px] text-slate-400">Sum of All 6 Primary Attributes</div>
                  </div>
                  <div className="grid grid-cols-3 gap-1 mt-2 text-[9px] text-slate-400 bg-slate-950 p-1.5 rounded">
                    {primaryAttrs.map(a => (
                      <span key={a.id}>{a.name.slice(0, 3)}: <strong className="text-cyan-300">{a.score}</strong></span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-700/60 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-amber-400">2. The Conduit (Attune Skill)</div>
                    <div className="text-2xl font-black text-amber-300 my-1">+{attuneRank + attuneMod}</div>
                    <div className="text-[9px] text-slate-400">Rank ({attuneRank}) + Mod ({attuneMod})</div>
                  </div>
                  <div className="text-[9px] text-amber-300/80 bg-slate-950 p-1.5 rounded mt-2">
                    Ensures precision in opening conduits to universal Code without blowback
                  </div>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-lg border border-cyan-700/60 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-cyan-400">3. The Breadth (Disciplines)</div>
                    <div className="text-2xl font-black text-cyan-300 my-1">+{metaSkillsTotal - (attuneRank + attuneMod)}</div>
                    <div className="text-[9px] text-slate-400">Sum of Ranks Across Known Disciplines</div>
                  </div>
                  <div className="text-[9px] text-cyan-300/80 bg-slate-950 p-1.5 rounded mt-2">
                    Total ranks in Dimension, Energy, Entropy, Illusion, Matter &amp; Mental
                  </div>
                </div>
              </div>

              <div className="p-2.5 rounded bg-purple-950/40 border border-purple-800/40 text-center font-mono text-xs text-purple-200">
                <strong>Formula:</strong> Essence Pool = Primary Attributes ({primaryAttrsTotal}) + Attune ({attuneRank + attuneMod}) + Discipline Breadth ({metaSkillsTotal - (attuneRank + attuneMod)}) = <strong className="text-purple-300 text-sm">{essenceTotal} Essence</strong>
              </div>
            </div>

            {/* Essence Cost Scale Table */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-2">
                  <Zap size={15} className="text-purple-400" />
                  Canonical Essence Cost Scale (Environmental DC vs Cost)
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">Source: 4.00 METAPHYSICS</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400 bg-slate-900/60">
                      <th className="py-2 px-3">Difficulty Tier</th>
                      <th className="py-2 px-2 text-center">Base CR</th>
                      <th className="py-2 px-2 text-center font-bold text-purple-300">Essence Cost</th>
                      <th className="py-2 px-3">Environmental Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850 font-sans">
                    {ESSENCE_COST_SCALE.map((tier, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                        <td className="py-2 px-3 font-bold text-slate-200">{tier.difficulty}</td>
                        <td className="py-2 px-2 text-center font-mono text-cyan-300 font-bold">DC {tier.dc}</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-purple-300">
                          {tier.essenceCost === 0 ? (
                            <span className="text-emerald-400">0 Essence</span>
                          ) : (
                            <span className="text-amber-300">+{tier.essenceCost} Essence</span>
                          )}
                        </td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">{tier.context}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Overchanneling & Rest Recovery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-rose-950/40 border border-rose-600/50 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-rose-300 font-bold uppercase text-xs">
                  <Flame size={16} className="text-rose-400" />
                  "The Burn" (Overchanneling Life Force)
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  If a persona’s Essence Pool is completely exhausted (0), they may elect to <strong className="text-rose-300">burn their own biological/synthetic life force</strong> to fuel invocations:
                </p>
                <div className="bg-slate-950/90 p-2.5 rounded border border-rose-800 text-rose-200 font-mono text-[11px] space-y-1">
                  <div><strong>Damage Rate:</strong> 2 Direct Health Damage per 1 Essence needed</div>
                  <div className="text-[10px] text-slate-400">Bypasses Armor DR and Stamina Toughness completely.</div>
                </div>
                <div className="text-[10.5px] text-rose-300/80">
                  <strong>Internalized Strain:</strong> If a free-cast invocation check fails, the Essence is still consumed and the caster takes <strong>1d6 Non-Lethal damage per 5 points of failure</strong>.
                </div>
              </div>

              <div className="bg-emerald-950/40 border border-emerald-600/50 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold uppercase text-xs">
                  <Clock size={16} className="text-emerald-400" />
                  Essence Restoration &amp; Pacing
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Essence is continuously recycled from ambient reality once a persona reaches equilibrium through restful downtime:
                </p>
                <div className="space-y-2 font-mono text-[11px]">
                  <div className="bg-slate-950/90 p-2 rounded border border-emerald-800 text-emerald-200">
                    <strong>Light Rest (1 Hour):</strong> Recovers Essence equal to persona's <strong>Key Ability Modifier</strong> (minimum 1 Essence/hr).
                  </div>
                  <div className="bg-slate-950/90 p-2 rounded border border-emerald-800 text-cyan-200">
                    <strong>Full Rest (6-8 Hours):</strong> Completely recharges the persona's Essence Pool to 100% maximum capacity.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'movement' && (
          <div className="space-y-6">
            {/* Live Hero Locomotion Tracker */}
            <div className="bg-slate-950/80 border border-amber-500/40 rounded-xl p-4 space-y-3 shadow-inner">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Footprints size={14} className="text-amber-400" />
                  Hero Locomotion &amp; Speed Telemetry
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-950 border border-amber-600/50 text-amber-300 font-bold">
                  Fatigue Save: Fortitude {fortitudeTotal >= 0 ? `+${fortitudeTotal}` : fortitudeTotal} (CR 15)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center font-mono">
                <div className={`p-2.5 rounded-lg border ${walkSpeed > 0 ? 'bg-slate-900/90 border-cyan-500/50 text-cyan-300' : 'bg-slate-950/50 border-slate-800 text-slate-500'}`}>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Ground Walk</div>
                  <div className="text-base font-black">{walkSpeed} ft</div>
                  <div className="text-[9px] text-slate-400">{Math.round(walkSpeed * 0.3)} m/turn</div>
                </div>

                <div className={`p-2.5 rounded-lg border ${flySpeed > 0 ? 'bg-slate-900/90 border-cyan-500/50 text-cyan-300' : 'bg-slate-950/50 border-slate-800 text-slate-500'}`}>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Flight</div>
                  <div className="text-base font-black">{flySpeed} ft</div>
                  <div className="text-[9px] text-slate-400">{Math.round(flySpeed * 0.3)} m/turn</div>
                </div>

                <div className={`p-2.5 rounded-lg border ${swimSpeed > 0 ? 'bg-slate-900/90 border-cyan-500/50 text-cyan-300' : 'bg-slate-950/50 border-slate-800 text-slate-500'}`}>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Swim</div>
                  <div className="text-base font-black">{swimSpeed} ft</div>
                  <div className="text-[9px] text-slate-400">{Math.round(swimSpeed * 0.3)} m/turn</div>
                </div>

                <div className={`p-2.5 rounded-lg border ${climbSpeed > 0 ? 'bg-slate-900/90 border-cyan-500/50 text-cyan-300' : 'bg-slate-950/50 border-slate-800 text-slate-500'}`}>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Climb</div>
                  <div className="text-base font-black">{climbSpeed} ft</div>
                  <div className="text-[9px] text-slate-400">{Math.round(climbSpeed * 0.3)} m/turn</div>
                </div>

                <div className={`p-2.5 rounded-lg border ${burrowSpeed > 0 ? 'bg-slate-900/90 border-cyan-500/50 text-cyan-300' : 'bg-slate-950/50 border-slate-800 text-slate-500'}`}>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Burrow</div>
                  <div className="text-base font-black">{burrowSpeed} ft</div>
                  <div className="text-[9px] text-slate-400">{Math.round(burrowSpeed * 0.3)} m/turn</div>
                </div>

                <div className={`p-2.5 rounded-lg border ${teleportSpeed > 0 ? 'bg-slate-900/90 border-purple-500/50 text-purple-300' : 'bg-slate-950/50 border-slate-800 text-slate-500'}`}>
                  <div className="text-[10px] uppercase font-bold text-slate-400">Teleport</div>
                  <div className="text-base font-black">{teleportSpeed} ft</div>
                  <div className="text-[9px] text-slate-400">{Math.round(teleportSpeed * 0.3)} m/turn</div>
                </div>
              </div>
            </div>

            {/* Mode Switcher Filter */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/90 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mr-1 hidden sm:inline">
                Mode Charts:
              </span>
              {[
                { id: 'all', label: 'All Modes', icon: '📋' },
                { id: 'ground', label: 'Ground', icon: '🚶' },
                { id: 'flying', label: 'Flying', icon: '🪽' },
                { id: 'swimming', label: 'Swimming', icon: '🏊' },
                { id: 'climbing', label: 'Climbing', icon: '🧗' },
                { id: 'burrowing', label: 'Burrowing', icon: '⛏️' }
              ].map(mode => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveMovementMode(mode.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeMovementMode === mode.id
                      ? 'bg-amber-950 text-amber-200 border border-amber-500/70 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <span>{mode.icon}</span>
                  <span>{mode.label}</span>
                </button>
              ))}
            </div>

            {/* 1. Ground Movement Paces */}
            {(activeMovementMode === 'all' || activeMovementMode === 'ground') && (
              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                    <span>🚶</span> Ground Movement Paces &amp; Tactical Modifiers
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Medium Canon: 30 ft/rd (6 kph) • Hero Base: <strong className="text-cyan-300">{walkSpeed} ft/rd</strong>
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400 bg-slate-900/60">
                        <th className="py-2 px-3">Pace</th>
                        <th className="py-2 px-2 text-center">Multiplier</th>
                        <th className="py-2 px-2 text-center font-bold text-amber-300">Hero Speed</th>
                        <th className="py-2 px-2 text-center">Action Mod</th>
                        <th className="py-2 px-3">Check &amp; Fatigue Rules</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 font-sans">
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-200">Walk</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">1.0x</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{walkSpeed} ft ({Math.round(walkSpeed * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center text-slate-400">Baseline (0)</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Normal combat maneuvering; no checks required</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-amber-300">Jog</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">2.0x</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{walkSpeed * 2} ft ({Math.round(walkSpeed * 2 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-2 Penalty</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Hurried pace; imposes -2 to fine motor/ranged actions</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-orange-400">Running</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">4.0x <span className="text-[10px] text-slate-500">(5x Runner)</span></td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">
                          {walkSpeed * 4} ft ({Math.round(walkSpeed * 4 * 0.3)}m)
                        </td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-4 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Requires <strong>Athletics CR 10+</strong> every minute of sustained exertion</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-rose-400">Sprinting</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">6.0x <span className="text-[10px] text-slate-500">(7x Runner)</span></td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">
                          {walkSpeed * 6} ft ({Math.round(walkSpeed * 6 * 0.3)}m)
                        </td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-8 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Maximum burst; <strong>Athletics CR 15+</strong>. Triggers Fatigue Save after 5 rounds!</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-300">Crawl</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">0.5x (1/2x)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{Math.round(walkSpeed * 0.5)} ft</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-emerald-400">+2 Stealth</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Prone posture; granting cover against ranged attacks</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-300">Slow Crawl</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">0.25x (1/4x)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{Math.round(walkSpeed * 0.25)} ft</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-emerald-400">+4 Stealth</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Ultra-silent infiltration through ducts or grass</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 2. Flying Movement Paces & Maneuvers */}
            {(activeMovementMode === 'all' || activeMovementMode === 'flying') && (
              <div className="bg-slate-950/70 border border-cyan-900/60 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                    <span>🪽</span> Flying Movement Paces &amp; Tactical Aerial Maneuvers
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Medium Canon: 60 ft/rd (2x Walk) • Hero Flight Base: <strong className="text-cyan-300">{flyBaseSpeed} ft/rd</strong> {flySpeed > 0 ? '(Native/Equipped)' : '(Standard 2x Walk)'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400 bg-slate-900/60">
                        <th className="py-2 px-3">Maneuver</th>
                        <th className="py-2 px-2 text-center">Multiplier</th>
                        <th className="py-2 px-2 text-center font-bold text-cyan-300">Hero Speed</th>
                        <th className="py-2 px-2 text-center">Subtlety Mod</th>
                        <th className="py-2 px-3">Check &amp; Tactical Rules</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 font-sans">
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-200">Flight</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">1.0x Fly (2x Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{flyBaseSpeed} ft ({Math.round(flyBaseSpeed * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center text-slate-400">Baseline (0)</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Standard cruising flight in 3D airspace; no checks required</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-amber-300">Sail</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">2.0x Fly (4x Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{flyBaseSpeed * 2} ft ({Math.round(flyBaseSpeed * 2 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-2 Penalty</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Hurried flight / wide wing-spread thermal cruising; -2 penalty to fine actions</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-orange-400">Surge / Soar</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">4.0x Fly (8x Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{flyBaseSpeed * 4} ft ({Math.round(flyBaseSpeed * 4 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-4 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Rapid pursuit &amp; intercept; <strong>Acrobatics CR 10+</strong> every min (5x with Soar trait)</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-rose-400">Diving</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">2.0x Current (Up to 8x Fly)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">Up to {flyBaseSpeed * 8} ft ({Math.round(flyBaseSpeed * 8 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-4 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Steep high-speed power dive; requires <strong>Acrobatics CR 15+</strong> (9x with Soar trait)</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-emerald-300">Gliding</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">Maintains Forward Speed</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{flyBaseSpeed} ft ({Math.round(flyBaseSpeed * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-emerald-400">+2 Bonus</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Controlled descent; drops 1 ft per 5 ft horizontal; <strong>Acrobatics CR 10+</strong></td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-300">Hover / Controlled Descent</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">1/2 Fly or Less (Static)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{Math.round(flyBaseSpeed * 0.5)} ft or 0 ft</td>
                        <td className="py-2 px-2 text-center text-slate-400">Baseline (0)</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Holding stationary altitude; <strong>Acrobatics CR 15+</strong> (unless possessing native hover)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Flying Combat Tactical Modifiers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-700/50 space-y-1">
                    <div className="font-bold text-cyan-300 flex items-center gap-1.5 text-[11px]">
                      <span>🎯</span> High Ground Tactical Advantage
                    </div>
                    <p className="text-[10.5px] text-slate-300 leading-relaxed">
                      Flyers maintaining altitude above ground targets gain <strong className="text-emerald-300">+2 to Strike</strong> and <strong className="text-emerald-300">+2 to Critical Range</strong>.
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-700/50 space-y-1">
                    <div className="font-bold text-rose-300 flex items-center gap-1.5 text-[11px]">
                      <span>💥</span> Aerial Rams (Kinetic Collisions)
                    </div>
                    <p className="text-[10.5px] text-slate-300 leading-relaxed">
                      Deliberate ramming deals <strong className="text-amber-300">+1d per Flight Stage + 1 Impact Damage per 10 ft of speed</strong> to all involved parties.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 3. Swimming Movement Paces */}
            {(activeMovementMode === 'all' || activeMovementMode === 'swimming') && (
              <div className="bg-slate-950/70 border border-blue-900/60 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center gap-2">
                    <span>🏊</span> Swimming Movement Paces &amp; Aquatic Operations
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Medium Canon: 15 ft/rd (1/2 Walk) [3 kph] • Hero Swim Base: <strong className="text-cyan-300">{swimBaseSpeed} ft/rd</strong> {swimSpeed > 0 ? '(Native/Equipped)' : '(1/2 Walk)'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400 bg-slate-900/60">
                        <th className="py-2 px-3">Pace</th>
                        <th className="py-2 px-2 text-center">Multiplier</th>
                        <th className="py-2 px-2 text-center font-bold text-blue-300">Hero Speed</th>
                        <th className="py-2 px-2 text-center">Subtlety Mod</th>
                        <th className="py-2 px-3">Check &amp; Fatigue Rules</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 font-sans">
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-200">Swimming</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">1.0x Swim (1/2 Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{swimBaseSpeed} ft ({Math.round(swimBaseSpeed * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center text-slate-400">Baseline (0)</td>
                        <td className="py-2 px-3 text-slate-400 text-[11px]">Standard calm swimming; no checks required under normal conditions</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-amber-300">Glide</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">2.0x Swim (1.0x Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{swimBaseSpeed * 2} ft ({Math.round(swimBaseSpeed * 2 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-2 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Hurried swimming pace; requires <strong>Athletics (Swimming) CR 10+</strong></td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-orange-400">Stroke</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">4.0x Swim (2.0x Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{swimBaseSpeed * 4} ft ({Math.round(swimBaseSpeed * 4 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-4 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Full power stroke exertion; requires <strong>Athletics (Swimming) CR 15+</strong></td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-emerald-300">Treading</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">1/2 Swim or Less</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{Math.round(swimBaseSpeed * 0.5 * 10) / 10} ft</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-emerald-400">+2 Bonus</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Maintaining surface position; +2 to actions; <strong>Athletics (Swimming) CR 5+</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-2.5 rounded-lg bg-blue-950/30 border border-blue-800/40 text-[10.5px] text-slate-300">
                  <strong className="text-blue-300">Aquatic Feature Trait:</strong> Personas with dedicated aquatic features (flippers, aquatic physiology, cyber-gills) increase swimming baseline to <strong>30 ft/rd</strong> (Glide 60 ft, Stroke 90 ft).
                </div>
              </div>
            )}

            {/* 4. Climbing Movement Paces & Surface Difficulties */}
            {(activeMovementMode === 'all' || activeMovementMode === 'climbing') && (
              <div className="bg-slate-950/70 border border-emerald-900/60 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                    <span>🧗</span> Climbing Movement Paces &amp; Surface Difficulties
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Medium Canon: 15 ft/rd (Easy) • Hero Base: <strong className="text-cyan-300">{climbBaseSpeed} ft/rd</strong> {climbSpeed > 0 ? '(Native)' : '(1/2 Walk)'}
                  </span>
                </div>

                {/* Surface Difficulties */}
                <div className="space-y-1.5">
                  <div className="text-[10.5px] uppercase font-bold text-slate-400 tracking-wider">
                    Terrain Surface Difficulty Benchmarks:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-emerald-300">Easy (CR 10+)</span>
                        <span className="font-mono text-cyan-300 font-bold">{Math.round(walkSpeed * 0.5)} ft/rd</span>
                      </div>
                      <div className="text-[9px] text-slate-500 font-mono mt-0.5">1/2 Walking Speed</div>
                      <p className="text-[10px] text-slate-400 mt-1">Ladders, steep inclines with handholds, knotted ropes, climbing pegs</p>
                    </div>

                    <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-amber-300">Moderate (CR 15+)</span>
                        <span className="font-mono text-cyan-300 font-bold">{Math.round(walkSpeed * 0.25)} ft/rd</span>
                      </div>
                      <div className="text-[9px] text-slate-500 font-mono mt-0.5">1/4 Walking Speed</div>
                      <p className="text-[10px] text-slate-400 mt-1">Brick masonry, textured natural rock, scaffolding, tree trunks</p>
                    </div>

                    <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-rose-300">Difficult (CR 20+)</span>
                        <span className="font-mono text-cyan-300 font-bold">{Math.max(1, Math.round(walkSpeed * 0.1))} ft/rd</span>
                      </div>
                      <div className="text-[9px] text-slate-500 font-mono mt-0.5">1/10 Walking Speed</div>
                      <p className="text-[10px] text-slate-400 mt-1">Sheer vertical rock, wet ice, polished metallic spaceship hulls</p>
                    </div>
                  </div>
                </div>

                {/* Active Climbing Paces Table */}
                <div className="overflow-x-auto pt-1">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400 bg-slate-900/60">
                        <th className="py-2 px-3">Climbing Pace</th>
                        <th className="py-2 px-2 text-center">Speed Ratio</th>
                        <th className="py-2 px-2 text-center font-bold text-emerald-300">Hero Speed</th>
                        <th className="py-2 px-2 text-center">Action Mod</th>
                        <th className="py-2 px-3">Check &amp; Fatigue Rules</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 font-sans">
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-200">Scaling</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">1.0x Walk</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{walkSpeed} ft ({Math.round(walkSpeed * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-2 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Ascending at full base speed; <strong>Athletics (Climb) at -5 check penalty</strong></td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-amber-300">Fast Ascent</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">2.0x Walk</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{walkSpeed * 2} ft ({Math.round(walkSpeed * 2 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-4 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Ascending at double speed; <strong>Athletics (Climb) at -10 check penalty</strong></td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-orange-400">Fast Descent</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">4.0x Walk</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{walkSpeed * 4} ft ({Math.round(walkSpeed * 4 * 0.3)}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-4 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Descending at quadruple speed; <strong>CR 20 Athletics (Climb)</strong> or <strong>-10 penalty</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-[10.5px] text-slate-300">
                  <strong className="text-emerald-300">Climbing Feature Trait:</strong> Personas with dedicated climbing adaptations scale at base <strong>30 ft/rd</strong> (Scaling 60 ft, Fast Ascent 90 ft, Fast Descent 180 ft).
                </div>
              </div>
            )}

            {/* 5. Burrowing Movement Paces */}
            {(activeMovementMode === 'all' || activeMovementMode === 'burrowing') && (
              <div className="bg-slate-950/70 border border-amber-900/60 rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <span>⛏️</span> Burrowing Movement Paces &amp; Subterranean Excavation
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Medium Canon: 7.5 ft/rd (1/4 Walk) • Hero Burrow Base: <strong className="text-cyan-300">{burrowBaseSpeed} ft/rd</strong> {burrowSpeed > 0 ? '(Native)' : '(1/4 Walk)'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 text-[10px] uppercase text-slate-400 bg-slate-900/60">
                        <th className="py-2 px-3">Pace</th>
                        <th className="py-2 px-2 text-center">Speed Ratio</th>
                        <th className="py-2 px-2 text-center font-bold text-amber-400">Hero Speed</th>
                        <th className="py-2 px-2 text-center">Action Mod</th>
                        <th className="py-2 px-3">Practical Application &amp; Geological Scope</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 font-sans">
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-200">Burrowing</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">1.0x Burrow (1/4 Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{burrowBaseSpeed} ft ({Math.round(burrowBaseSpeed * 0.3 * 10) / 10}m)</td>
                        <td className="py-2 px-2 text-center text-slate-400">Baseline (0)</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Standard displacement through loose soil, sand, soft sediment, or gravel</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-amber-300">Tunneling</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">2.0x Burrow (1/2 Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{burrowBaseSpeed * 2} ft ({Math.round(burrowBaseSpeed * 2 * 0.3 * 10) / 10}m)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-rose-400">-2 Penalty</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Rapid breaching and creating hasty, unreinforced tunnels prone to collapse</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-2 px-3 font-bold text-slate-300">Excavation</td>
                        <td className="py-2 px-2 text-center font-mono text-slate-400">0.5x Burrow (1/8 Walk)</td>
                        <td className="py-2 px-2 text-center font-mono font-bold text-cyan-300">{Math.round(burrowBaseSpeed * 0.5 * 10) / 10} ft</td>
                        <td className="py-2 px-2 text-center text-slate-400">Baseline (0)</td>
                        <td className="py-2 px-3 text-slate-300 text-[11px]">Carefully carving fortified underground chambers, pit traps, or structural foundations</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-2.5 rounded-lg bg-amber-950/30 border border-amber-800/40 text-[10.5px] text-slate-300">
                  <strong className="text-amber-300">Fossorial Species Note:</strong> Dedicated subterranean species (e.g. Kitin burrowers, earth elementals) baseline at <strong>20 ft/rd</strong>.
                </div>
              </div>
            )}

            {/* Fatigue System */}
            <div className="bg-rose-950/30 border border-rose-500/50 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-rose-300 font-bold uppercase text-xs">
                  <AlertTriangle size={16} className="text-rose-400" />
                  Movement Fatigue &amp; Exhaustion Mechanics
                </div>
                <span className="text-[10px] font-mono bg-rose-950 px-2 py-0.5 rounded text-rose-200 border border-rose-800">
                  CRITICAL SURVIVAL RULE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 p-3 rounded-lg border border-rose-900/60 space-y-1.5">
                  <div className="font-bold text-rose-300 font-mono text-[11px]">1. Fatigue Check Triggers</div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-300 text-[11px]">
                    <li><strong>Sprint Trigger:</strong> 5 consecutive combat rounds of sprinting forces an immediate <strong>Stamina Fortitude Check (CR 15)</strong>.</li>
                    <li><strong>Hurried Travel:</strong> 10 minutes of hurried travel forces an immediate <strong>Stamina Fortitude Check (CR 15)</strong>.</li>
                  </ul>
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-rose-900/60 space-y-1.5">
                  <div className="font-bold text-amber-300 font-mono text-[11px]">2. Failure Penalties &amp; Damage</div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-300 text-[11px]">
                    <li><strong>Vitality Damage:</strong> Failure inflicts <strong>5 points of Non-Lethal Vitality damage</strong> (+1 pt per 5 points missed below CR 15).</li>
                    <li><strong>Exhaustion Condition:</strong> When Vitality hits 0, takes <strong>2 Health damage</strong> and gains <strong>Exhausted</strong> (-2 to all active checks, 1/2 move speed) until taking a <strong>Light Rest (Nap)</strong>.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
  </>
);

export default RulesPerceptionEssenceMovementPanels;
