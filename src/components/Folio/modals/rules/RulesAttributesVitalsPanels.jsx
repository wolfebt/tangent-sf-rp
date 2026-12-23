import React from 'react';
import { Activity, Coffee } from 'lucide-react';
import { CHALLENGE_RATINGS, SKILL_SYNERGIES, LOCAL_DAMAGE_ROUTING_TIERS, LOCAL_MORTALITY_STAGES } from './coreStatsRulesData';

export const RulesAttributesVitalsPanels = ({ activeTab, activityTier, advanceCharacterDeathTurn, atDeathsDoor, checksList, confirm, curHealth, curVitality, deathClock, derivedStats, getAttrTotal, handleExecuteRest, handleResetDaily, initiativeMod, initiativeTotal, interruptions, isDead, isIncapacitated, isRestProcessing, isStabilized, isSynthetic, lightRestsToday, reflexTotal, restDegradation, restFeedback, restType, revivifyCharacter, setActivityTier, setInterruptions, setRestType, speciesProfile, stabilizeCharacter, structure, toughness }) => (
  <>
        {activeTab === 'attributes' && (
          <div className="space-y-6">
            {/* Live Hero Check Tracker */}
            <div className="bg-slate-950/80 border border-cyan-500/40 rounded-xl p-4 space-y-2.5">
              <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                <span className="flex items-center gap-1 text-cyan-300">
                  <Activity size={14} /> Hero Check Baseline Tracker
                </span>
                <span className="text-cyan-400 font-mono">Formula: Base = 2 + (Attr × 2)</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center font-mono">
                {checksList.map(check => {
                  const attrTotal = getAttrTotal(check.attributeId);
                  const checkTotal = getAttrTotal(check.id);
                  const calculatedBase = 2 + (attrTotal * 2);

                  return (
                    <div key={check.id} className="bg-slate-900/70 p-2 rounded-lg border border-slate-800 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-sans font-bold text-slate-300 uppercase truncate">
                          {check.name}
                        </div>
                        <div className="text-[9px] text-slate-500 font-sans">
                          {check.attributeCode} ({attrTotal >= 0 ? `+${attrTotal}` : attrTotal})
                        </div>
                      </div>
                      <div className="mt-1.5">
                        <div className="text-base font-bold text-cyan-300">
                          {checkTotal > 0 ? `+${checkTotal}` : checkTotal}
                        </div>
                        <div className="text-[8.5px] text-amber-400/80 font-sans">
                          Base: {calculatedBase}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Core Formulas & Economy */}
            <div className="bg-slate-900/50 border border-cyan-900/50 rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <span>📐</span> Core Formulas &amp; Persona Progression Economy
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950/70 p-3.5 rounded-lg border border-slate-800 space-y-2">
                  <div className="font-bold text-cyan-300 flex items-center justify-between">
                    <span>Base Score Formula</span>
                    <code className="text-amber-300 font-mono text-[11px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      Base = 2 + (Attribute × 2)
                    </code>
                  </div>
                  <p className="text-slate-300 text-[11.5px] leading-relaxed">
                    Whenever an Attribute increases, its corresponding sub-attribute check base score automatically shifts by twice that amount. A persona with an Attribute of 0 has a base check score of 2. An Attribute of +3 gives a base score of 8.
                  </p>
                  <div className="text-[11px] text-slate-400 border-t border-slate-800/80 pt-2 font-mono">
                    Roll Expression: <span className="text-emerald-300 font-bold">2d10 + Total Score + Circumstance Modifiers</span>
                  </div>
                </div>

                <div className="bg-slate-950/70 p-3.5 rounded-lg border border-slate-800 space-y-2">
                  <div className="font-bold text-cyan-300 flex items-center justify-between">
                    <span>Point Costs &amp; Paragon Limits</span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">5 CP / Attr • 1 CP / Check</span>
                  </div>
                  <p className="text-slate-300 text-[11.5px] leading-relaxed">
                    <strong>Primary Attributes</strong> cost <strong>5 Creation Points (CP)</strong> per +1 increase. <strong>Attribute Checks</strong> can also be increased independently at a cost of <strong>1 CP</strong> per +1 point.
                  </p>
                  <div className="text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
                    Personas start with an attribute maximum of <strong>+4</strong> before species traits. Paragon upper score is <strong>+5</strong> + species modifiers.
                  </div>
                </div>
              </div>

              {/* Challenge Types: Targeted vs Opposed */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-800/50 space-y-1">
                  <div className="font-bold text-emerald-300 text-xs flex items-center gap-1.5">
                    <span>🎯</span> Targeted Challenges (vs Static CR)
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Targeted challenges pit a persona's roll against a static Challenge Rating (CR) set by the Architect or scenario. Meeting or exceeding the CR achieves success.
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-800/50 space-y-1">
                  <div className="font-bold text-purple-300 text-xs flex items-center gap-1.5">
                    <span>⚔️</span> Opposed Challenges (Contest)
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Opposed challenges involve direct competition between two active participants (e.g. Might vs Might in an arm wrestle, or Reflex vs Reflex in a quick-draw contest). The highest total roll wins.
                  </p>
                </div>
              </div>

              {/* Challenge Rating Scale */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Standard Challenge Rating (CR) Scale
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 text-center font-mono">
                  {CHALLENGE_RATINGS.map(cr => (
                    <div key={cr.dc} className="bg-slate-950 p-2 rounded-lg border border-slate-800" title={cr.desc}>
                      <div className="text-sm font-bold text-cyan-300">CR {cr.dc}</div>
                      <div className="text-[10px] font-sans font-bold text-amber-400">{cr.label}</div>
                      <div className="text-[9px] text-slate-500 font-sans mt-0.5 line-clamp-2">{cr.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skill Synergies */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <span>🔗</span> Skill Synergies &amp; Circumstance Modifiers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {SKILL_SYNERGIES.map((syn, idx) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-1">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-cyan-300">{syn.check}</span>
                      <span className="text-[10px] font-mono text-amber-400">{syn.skills}</span>
                    </div>
                    <p className="text-slate-400 text-[11px]">{syn.bonusDesc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'vitals' && (
          <div className="space-y-6">
            {/* Live Hero Vitals Status Bar */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
              <div className="flex flex-wrap justify-between items-center text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                <span className="flex items-center gap-1 text-cyan-300"><Activity size={14} /> Hero Mortality Telemetry</span>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-mono">Toughness: +{toughness} (STA Soak)</span>
                  {isSynthetic && <span className="text-amber-400 font-mono">Structure: {structure} SP</span>}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
                <div className="bg-slate-900/70 p-2 rounded-lg border border-slate-800">
                  <div className="text-[10px] font-sans text-slate-400 font-bold uppercase">Health (Lethal)</div>
                  <div className={`text-lg font-bold ${curHealth <= 0 ? 'text-rose-400' : 'text-slate-100'}`}>
                    {curHealth}
                  </div>
                  <div className="text-[9px] font-sans text-slate-500">Physical Trauma</div>
                </div>

                <div className="bg-slate-900/70 p-2 rounded-lg border border-slate-800">
                  <div className="text-[10px] font-sans text-cyan-300 font-bold uppercase">Vitality (Buffer)</div>
                  <div className={`text-lg font-bold ${curVitality <= 0 ? 'text-rose-400' : 'text-cyan-300'}`}>
                    {curVitality}
                  </div>
                  <div className="text-[9px] font-sans text-slate-500">Non-Lethal Cushion</div>
                </div>

                <div className="bg-slate-900/70 p-2 rounded-lg border border-slate-800">
                  <div className="text-[10px] font-sans text-emerald-400 font-bold uppercase">Base Toughness</div>
                  <div className="text-lg font-bold text-emerald-300">+{toughness}</div>
                  <div className="text-[9px] font-sans text-slate-500">Wound Soak / Point</div>
                </div>

                <div className="bg-slate-900/70 p-2 rounded-lg border border-slate-800">
                  <div className="text-[10px] font-sans text-amber-400 font-bold uppercase">Condition Status</div>
                  <div className="text-xs font-bold font-sans mt-1">
                    {isDead ? (
                      <span className="text-red-400 uppercase">⚰️ Deceased</span>
                    ) : atDeathsDoor ? (
                      <span className="text-rose-400 uppercase">💀 Death's Door ({deathClock}r)</span>
                    ) : isIncapacitated ? (
                      <span className="text-amber-400 uppercase">🛌 Incapacitated</span>
                    ) : (
                      <span className="text-emerald-400 uppercase">✓ Combat Active</span>
                    )}
                  </div>
                  <div className="text-[9px] font-sans text-slate-500">
                    {isStabilized ? 'Stabilized' : 'Normal'}
                  </div>
                </div>
              </div>

              {/* Mortality Actions */}
              {(atDeathsDoor || isDead || isIncapacitated) && (
                <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="text-slate-300 text-[11px]">
                    {isDead && <span className="text-red-400">Hero is deceased. Revivification invokes The High Cost of Dying (-All Karma, -5 AP Debt).</span>}
                    {atDeathsDoor && <span className="text-rose-300">Hero is Comatose at Death's Door! Apply Medicine CR 15 check or healing tech.</span>}
                    {isIncapacitated && <span className="text-amber-300">Hero is unconscious at 0 Health, but buffered by remaining Vitality.</span>}
                  </div>

                  <div className="flex items-center gap-1.5 ml-auto">
                    {atDeathsDoor && !isStabilized && (
                      <>
                        <button
                          type="button"
                          onClick={() => stabilizeCharacter && stabilizeCharacter({ hasHealingEffect: true })}
                          className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-600 text-white rounded text-[10.5px] font-bold uppercase tracking-wider border border-emerald-400 transition-colors cursor-pointer"
                        >
                          🩹 Stabilize (CR 15)
                        </button>
                        <button
                          type="button"
                          onClick={() => advanceCharacterDeathTurn && advanceCharacterDeathTurn()}
                          className="px-2.5 py-1 bg-rose-900 hover:bg-rose-800 text-rose-200 rounded text-[10.5px] font-mono font-bold uppercase tracking-wider border border-rose-700 transition-colors cursor-pointer"
                        >
                          ⏳ -1 Round
                        </button>
                      </>
                    )}
                    {isDead && revivifyCharacter && (
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await confirm({
                            title: 'Perform Revivification',
                            message: 'Perform Revivification? Persona loses ALL Karma and suffers -5 AP Debt.',
                            danger: true,
                            confirmLabel: 'Revivify (-5 AP Debt)'
                          });
                          if (ok) {
                            revivifyCharacter();
                          }
                        }}
                        className="px-2.5 py-1 bg-red-900 hover:bg-red-800 text-red-100 rounded text-[10.5px] font-bold uppercase tracking-wider border border-red-500 transition-colors cursor-pointer"
                      >
                        ⚡ Revivify (-5 AP Debt)
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Combat Readiness & Defenses Section */}
            <div className="bg-slate-900/50 border border-cyan-900/50 rounded-xl p-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                <span>⚔️</span> Combat Readiness: Initiative &amp; Toughness Formulas
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {/* Initiative Rule */}
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="flex justify-between items-center font-bold">
                    <span className="text-amber-300">Initiative Turn Order</span>
                    <code className="text-[11px] font-mono text-cyan-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      Reflex Check + Modifiers
                    </code>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    Initiative establishes the hero's turn order in combat. Base Initiative equals the hero's <strong>Reflex Sub-Attribute Check</strong> (Agility) plus any situational, tactical gear, or trait modifiers.
                  </p>
                  <div className="text-[10px] text-slate-400 font-mono border-t border-slate-800/80 pt-1.5">
                    Formula: <span className="text-amber-300">Ref ({reflexTotal}) + Mod ({initiativeMod}) = <strong className="text-amber-400 font-bold">{initiativeTotal}</strong></span>
                  </div>
                </div>

                {/* Toughness Rule */}
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5">
                  <div className="flex justify-between items-center font-bold">
                    <span className="text-emerald-300">Stamina Natural DR (Toughness)</span>
                    <code className="text-[11px] font-mono text-emerald-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      Stamina Score
                    </code>
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    All persona Stamina is a natural damage reduction (DR / Base Toughness) and automatically reduces incoming damage penetrating Armor DR down to a minimum of 0.
                  </p>
                  <div className="text-[10px] text-slate-400 font-mono border-t border-slate-800/80 pt-1.5">
                    Natural DR: <strong className="text-emerald-300">+{toughness} DR (Min 0 penetrating damage)</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Damage Routing Tiers */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Canonical Damage Routing Tiers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {LOCAL_DAMAGE_ROUTING_TIERS.map((tier, idx) => (
                  <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-200 flex items-center gap-1.5">
                        <span>{tier.icon}</span> {tier.type}
                      </span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 text-amber-300 border border-slate-700 font-bold">
                        {tier.target}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-sans italic">{tier.summary}</div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">{tier.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mortality Stages */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">
                The 4 Mortality Stages &amp; Death's Door Mechanics
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
                {LOCAL_MORTALITY_STAGES.map((st, idx) => (
                  <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 font-bold text-slate-200">
                        <span>{st.icon}</span> <span>{st.stage}</span>
                      </div>
                      <div className="text-[10px] font-mono text-cyan-400 mt-1">{st.trigger}</div>
                      <div className="text-[10.5px] font-bold text-amber-300 mb-1">{st.status}</div>
                      <p className="text-slate-400 text-[10.5px] leading-relaxed">{st.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rest' && (
          <div className="space-y-6">
            {/* Live Hero Rest Telemetry */}
            <div className="bg-slate-950/80 border border-emerald-500/40 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <Coffee size={14} /> Hero Downtime &amp; Rest Telemetry
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-600/50 text-emerald-300 font-bold">
                  {speciesProfile?.badgeLabel || 'Standard Physiology'} • {lightRestsToday} / 4 Rests Today
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono">
                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Vitality Recovery</div>
                  <div className="text-lg font-black text-cyan-300">{curVitality}</div>
                  <div className="text-[9px] text-slate-500">Max: {derivedStats?.maxVitality || 30}</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Health State</div>
                  <div className="text-lg font-black text-emerald-300">{curHealth}</div>
                  <div className="text-[9px] text-slate-500">Max: {derivedStats?.maxHealth || 30}</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Light Rest Limit</div>
                  <div className="text-lg font-black text-amber-300">{4 - lightRestsToday} Left</div>
                  <div className="text-[9px] text-slate-500">{lightRestsToday} / 4 Taken</div>
                </div>

                <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Sleep Profile</div>
                  <div className="text-xs font-black text-purple-300 mt-1">{speciesProfile?.cycleDuration || '6-8 Hours'}</div>
                  <div className="text-[9px] text-slate-500">{speciesProfile?.category || 'Standard'}</div>
                </div>
              </div>
            </div>

            {/* Interactive Rest Execution Widget */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <span>⚡</span> Execute Downtime Rest Action
                </h3>
                {lightRestsToday >= 4 && (
                  <span className="text-[10px] font-mono text-rose-400 bg-rose-950 px-2 py-0.5 rounded border border-rose-800">
                    Daily Light Rest Cap Reached
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {/* Rest Type */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400">Rest Type</label>
                  <div className="grid grid-cols-2 gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setRestType('light')}
                      className={`py-1 px-2 rounded text-[11px] font-bold ${restType === 'light' ? 'bg-emerald-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      Light Rest
                    </button>
                    <button
                      type="button"
                      onClick={() => setRestType('full')}
                      className={`py-1 px-2 rounded text-[11px] font-bold ${restType === 'full' ? 'bg-cyan-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      Full Rest
                    </button>
                  </div>
                </div>

                {/* Activity Tier (Light Rest only) */}
                {restType === 'light' ? (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Activity Tier</label>
                    <select
                      value={activityTier}
                      onChange={(e) => setActivityTier(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-slate-200 outline-none"
                    >
                      <option value="nap">Nap (1h) - 50% Vitality</option>
                      <option value="lounging">Lounging (2h) - 40% Vitality</option>
                      <option value="light_duty">Light Duty (3h) - 30% Vitality</option>
                    </select>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Full Rest Duration</label>
                    <div className="bg-slate-950 border border-slate-800 p-1.5 rounded-lg text-[11px] text-cyan-300 font-mono">
                      {speciesProfile?.cycleDuration || '6-8 Hours Sleep'}
                    </div>
                  </div>
                )}

                {/* Strenuous Interruptions */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400">Interruptions: {interruptions}</label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setInterruptions(Math.max(0, interruptions - 1))}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 font-mono"
                    >
                      -
                    </button>
                    <span className="font-mono text-xs px-2 text-amber-300">{interruptions}</span>
                    <button
                      type="button"
                      onClick={() => setInterruptions(interruptions + 1)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded border border-slate-700 font-mono"
                    >
                      +
                    </button>
                    <span className="text-[10px] text-slate-500 ml-auto">
                      Tier: <strong className="text-amber-400">{restDegradation?.effectiveTierName || 'Normal'}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
                {restFeedback && (
                  <div className={`text-xs ${restFeedback.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {restFeedback.text}
                  </div>
                )}
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={handleResetDaily}
                    className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-700 rounded text-slate-300 border border-slate-700 transition-colors"
                  >
                    Reset Daily Counter
                  </button>
                  <button
                    type="button"
                    onClick={handleExecuteRest}
                    disabled={isRestProcessing}
                    className="px-3.5 py-1.5 text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg border border-emerald-500 shadow-sm transition-colors"
                  >
                    {isRestProcessing ? 'Resting...' : 'Take Rest Now'}
                  </button>
                </div>
              </div>
            </div>

            {/* Rest Rules Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                <div className="font-bold text-cyan-300">Light Rest (1-3 Hours)</div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Allows short recuperation during field operations. Limited to <strong>4 Light Rests per day</strong>. Recovers a percentage of missing Vitality (Nap 50%, Lounging 40%, Light Duty 30%). Minimal Rest species (Synthetics, Fae, Insects) treat Light Rest as Full Rest.
                </p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                <div className="font-bold text-emerald-300">Full Rest (6-8 Hours)</div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Requires complete, secure downtime. Restores <strong>100% of maximum Vitality</strong>, clears Exhaustion conditions, and completely replenishes the persona's Essence pool. Natural health recovery occurs over consecutive full rests.
                </p>
              </div>
            </div>
          </div>
        )}
  </>
);

export default RulesAttributesVitalsPanels;
