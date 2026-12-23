import React from 'react';
import { Dices } from 'lucide-react';
import FolioInput from '../../shared/FolioInput';
import FolioTooltip from '../../shared/FolioTooltip';

export const CoreStatsCombatVitalsBlock = ({ activeMoveModes, advanceCharacterDeathTurn, allPossibleMoveModes, characterData, confirm, derivedStats, getAttrTotal, getNum, handleStatChange, initiativeMod, initiativeTotal, isSheetLocked, openDiceRoller, openRulesModal, reflexTotal, revivifyCharacter, stabilizeCharacter, updateField }) => (
  <>

          {/* Initiative & Status Block */}

          <div className="bg-slate-900/60 border border-cyan-900/50 rounded-lg p-2.5 space-y-2">
            <div className="flex flex-wrap justify-between items-center border-b border-cyan-900/60 pb-1.5 gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Combat &amp; Vitals Status
                </h3>
                <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-bold hidden sm:inline" title="Toughness reduces incoming wound damage point-for-point">
                  🛡️ Toughness: {derivedStats?.toughness ?? 0}
                </span>
                {derivedStats?.isSynthetic && (
                  <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-500/40 text-amber-300 font-bold hidden sm:inline" title="Non-standard physiology: Vitality and Health combined into Structure">
                    ⚙️ Structure: {derivedStats?.structure ?? 60} SP
                  </span>
                )}
              </div>
            </div>

            {/* Row 1: Combat Readiness & Vitals (2 Columns: Initiative/Toughness and Vitality/Health) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Left Column: Initiative over Toughness */}
              <div className="space-y-1.5">
                <FolioTooltip
                  title="Initiative"
                  badge="Turn Priority"
                  badgeColor="amber"
                  description="Determines combat reaction speed and positioning in tactical combat rounds. Uses Reflex Check + modifiers."
                  formula={`Initiative = Reflex (${reflexTotal}) + Mod (${initiativeMod}) = ${initiativeTotal}`}
                  tags={['Reflex', 'Combat Round', 'Turn Order']}
                  className="w-full block"
                >
                  <div className="flex items-center justify-between bg-slate-800/60 px-2.5 py-1 rounded border border-cyan-900/40 w-full hover:border-cyan-400 transition-colors gap-2 min-h-[34px]">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 shrink-0">
                      Initiative
                    </label>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-base font-bold text-amber-400 font-mono px-1">{initiativeTotal}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openDiceRoller({
                            label: `Initiative ${initiativeTotal >= 0 ? `+${initiativeTotal}` : initiativeTotal}`,
                            baseModifier: initiativeTotal,
                            expression: `2d10${initiativeTotal !== 0 ? (initiativeTotal > 0 ? `+${initiativeTotal}` : `${initiativeTotal}`) : ''}`,
                            rollMode: 'normal',
                            characterName: characterData['char-name'] || 'Persona',
                            autoRoll: e?.shiftKey || false
                          });
                        }}
                        className="px-2 py-0.5 rounded bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 hover:border-rose-400 text-rose-300 hover:text-white text-[9.5px] font-mono font-bold transition-all shadow-sm cursor-pointer flex items-center gap-1 shrink-0"
                        title={`Check Initiative (2d10 + ${initiativeTotal}). Shift-click to quick-roll.`}
                      >
                        <Dices size={10} className="text-rose-400" />
                        <span>Check</span>
                      </button>
                    </div>
                  </div>
                </FolioTooltip>

                <FolioTooltip
                  title="Natural DR (Toughness)"
                  badge="Stamina DR"
                  badgeColor="emerald"
                  description="All persona Stamina is a natural damage reduction (DR / Base Toughness) and automatically reduces incoming damage penetrating Armor DR down to a minimum of 0."
                  formula={`Natural DR = Stamina Total (${derivedStats?.stamina ?? derivedStats?.toughness ?? 0})`}
                  tags={['Stamina', 'Natural DR', 'Min 0 Damage']}
                  className="w-full block"
                >
                  <div className="flex items-center justify-between bg-slate-800/60 px-2.5 py-1 rounded border border-emerald-900/40 w-full hover:border-emerald-400 transition-colors gap-2 min-h-[34px]" title="All persona Stamina is a natural damage reduction (DR / Base Toughness) and reduces penetrating damage down to a minimum of 0.">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 shrink-0">
                      Natural DR (STA)
                    </label>
                    <span className="text-base font-bold text-emerald-300 font-mono shrink-0 px-1">+{derivedStats?.stamina ?? derivedStats?.toughness ?? 0}</span>
                  </div>
                </FolioTooltip>
              </div>

              {/* Right Column: Physiology-Driven Vitals (Synthetic Structure OR Biological Vitality & Health) */}
              <div className="space-y-1.5">
                {derivedStats?.isSynthetic ? (
                  <FolioTooltip
                    title="Structure Points (Synthetic Physiology)"
                    badge="Chassis Integrity"
                    badgeColor="amber"
                    description="Synthetic and construct physiology uses Structure Points instead of separate Vitality and Health. Starting pool is 60 SP (320 SP for FBC). Additional points cost 1 CP per +5 SP (Suggested Starting Max: 120 SP; zero Stamina pool scaling). Synthetics are immune to non-lethal damage, fatigue, and biological hazards."
                    formula={`Base: 60 + Purchased: ${derivedStats?.purchasedStructure || 0} (Suggested Max: 120 SP)`}
                    cost="1 CP = +5 Structure (Base: 60 SP, Suggested Max: 120 SP)"
                    tags={['Synthetic', 'Structure 60 SP', '1 CP / 5 pts']}
                    className="w-full block"
                  >
                    <div className="p-2.5 rounded bg-amber-950/40 border border-amber-500/40 flex flex-col justify-between gap-2 text-xs font-mono min-h-[74px]">
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm">⚙️</span>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                            Synthetic Structure
                          </div>
                        </div>
                        <span className="text-[9px] font-mono text-amber-400/90">(60 SP Base)</span>
                      </div>
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-[9.5px] text-slate-400 uppercase font-sans">Chassis Integrity:</span>
                        {isSheetLocked ? (
                          <span className="text-xs font-bold text-amber-200 bg-amber-900/60 px-2 py-0.5 rounded border border-amber-600/40">
                            {derivedStats.structure} SP
                          </span>
                        ) : (
                          <div className="flex items-center gap-1">
                            <input
                              id="structure"
                              type="number"
                              min="60"
                              value={getNum('structure', derivedStats?.structure || 60)}
                              onChange={(e) => handleStatChange('structure', e.target.value)}
                              className="w-16 bg-slate-950 border border-amber-600/50 focus:border-amber-400 rounded px-1.5 py-0.5 text-xs font-mono text-center font-bold text-amber-200 outline-none"
                            />
                            <span className="text-[9.5px] text-amber-300 font-bold">SP</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </FolioTooltip>
                ) : (
                  <>
                    <FolioTooltip
                      title="Vitality (Non-Lethal)"
                      badge="Non-Lethal Capacity"
                      badgeColor="cyan"
                      description="Combat poise, dodging stamina, and non-lethal stress buffer. Absorbs non-lethal damage, exhaustion, and LAW-54 Overchannel Burn. Overflows into Health only at 0 Vitality. Starting pool is 30 points; additional points cost 1 CP per +5 points (Suggested Starting Max: 60; zero Stamina pool scaling)."
                      formula={`Base: 30 + Purchased: ${derivedStats?.purchasedVitality || 0} (Suggested Max: 60)`}
                      cost="1 CP = +5 Vitality (Base: 30, Suggested Max: 60)"
                      tags={['Non-Lethal', 'Vitality Buffer', 'Base 30', '1 CP / 5 pts']}
                      className="w-full block"
                    >
                      <div className="flex flex-col relative group w-full">
                        <FolioInput
                          id="vitality"
                          label="Vitality (Non-Lethal)"
                          type="number"
                          value={getNum('vitality', derivedStats?.vitality || 30)}
                          onChange={handleStatChange}
                          labelColor="text-slate-300"
                          labelSize="text-[10.5px]"
                          inputClassName={`px-2 py-0.5 text-xs font-mono border ${derivedStats?.purchasedVitality > 0 ? 'bg-indigo-950 border-indigo-500/50' : 'bg-slate-900 border-slate-700'}`}
                        />
                        {derivedStats?.purchasedVitality > 0 && (
                          <div className="absolute top-0 right-0 text-[8px] font-bold text-indigo-300 bg-indigo-900/80 px-1 py-0.2 rounded-bl">
                            +{derivedStats.purchasedVitality}
                          </div>
                        )}
                      </div>
                    </FolioTooltip>

                    <FolioTooltip
                      title="Health (Lethal)"
                      badge="Physical Integrity"
                      badgeColor="rose"
                      description="Core bodily tissue and organ integrity. Depleted directly by lethal strikes or when non-lethal damage overflows depleted Vitality. Falling to 0 triggers Mortality State (Stability Points = STA + 5). Starting pool is 30 points; additional points cost 1 CP per +5 points (Suggested Starting Max: 60; zero Stamina pool scaling)."
                      formula={`Base: 30 + Purchased: ${derivedStats?.purchasedHealth || 0} (Suggested Max: 60)`}
                      cost="1 CP = +5 Health (Base: 30, Suggested Max: 60)"
                      tags={['Lethal', 'Physical Integrity', 'Base 30', '1 CP / 5 pts']}
                      className="w-full block"
                    >
                      <div className="flex flex-col relative group w-full">
                        <FolioInput
                          id="health"
                          label="Health (Lethal)"
                          type="number"
                          value={getNum('health', derivedStats?.health || 30)}
                          onChange={handleStatChange}
                          labelColor="text-slate-300"
                          labelSize="text-[10.5px]"
                          inputClassName={`px-2 py-0.5 text-xs font-mono border ${derivedStats?.purchasedHealth > 0 ? 'bg-indigo-950 border-indigo-500/50' : 'bg-slate-900 border-slate-700'}`}
                        />
                        {derivedStats?.purchasedHealth > 0 && (
                          <div className="absolute top-0 right-0 text-[8px] font-bold text-indigo-300 bg-indigo-900/80 px-1 py-0.2 rounded-bl">
                            +{derivedStats.purchasedHealth}
                          </div>
                        )}
                      </div>
                    </FolioTooltip>
                  </>
                )}
              </div>
            </div>

            {/* Death & Dying / Mortality Status Banner */}
            {(() => {
              const curH = getNum('health', 30);
              const curV = getNum('vitality', 30);
              const isDead = characterData?.is_dead || false;
              const atDeathsDoor = !isDead && (characterData?.is_at_deaths_door || (curH <= 0 && curV <= 0));
              const isIncapacitated = !isDead && !atDeathsDoor && curH <= 0;
              const isStabilized = characterData?.is_stabilized || false;
              const deathClock = characterData?.stability_points ?? characterData?.death_clock ?? (derivedStats?.stabilityMax ?? Math.max(1, (getAttrTotal('attr-stamina') || 0) + 5));

              if (isDead) {
                return (
                  <div className="p-2 rounded bg-slate-950/95 border border-red-800 shadow-[0_0_15px_rgba(239,68,68,0.2)] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-lg">⚰️</span>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-red-400">
                          Status: Permanently Deceased
                        </div>
                        <div className="text-[9px] text-slate-400">
                          Persona has succumbed to death. May be revived via high-level Metaphysics or TL5 Tech.
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await confirm({
                          title: 'Perform Revivification',
                          message: "Perform Revivification? 'The High Cost of Dying' applies: Persona loses ALL remaining Karma Points and suffers a -5 Award Points (AP) Debt.",
                          danger: true,
                          confirmLabel: 'Revivify (-5 AP Debt)'
                        });
                        if (ok) {
                          revivifyCharacter();
                        }
                      }}
                      className="px-2.5 py-1 bg-red-900 hover:bg-red-800 text-red-100 border border-red-500 rounded text-[10px] font-bold tracking-wide uppercase transition-colors shadow flex items-center gap-1 cursor-pointer"
                      title="Revivify persona (High Cost of Dying: -All Karma, -5 Award Points [AP] Debt)"
                    >
                      <span>⚡</span> Revivify (-5 AP Debt)
                    </button>
                  </div>
                );
              }

              if (atDeathsDoor) {
                return (
                  <div className="p-2 rounded bg-rose-950/90 border border-rose-600 shadow-[0_0_15px_rgba(244,63,94,0.25)] flex flex-wrap items-center justify-between gap-2 animate-pulse">
                    <div className="flex items-center gap-1.5">
                      <span className="text-lg">💀</span>
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-rose-200 flex items-center gap-2">
                          <span>DEATH'S DOOR</span>
                          <span className="text-[9.5px] font-mono font-black px-1.5 py-0.5 rounded bg-rose-900 border border-rose-500 text-rose-100">
                            {isStabilized ? 'STABILIZED' : `Clock: ${deathClock} Round${deathClock === 1 ? '' : 's'}`}
                          </span>
                        </div>
                        <div className="text-[9px] text-rose-300/80">
                          {isStabilized
                            ? 'Persona is unconscious and severely wounded, but no longer actively dying.'
                            : 'Persona is Comatose. Medical aid (Medicine CR 15) must be applied before clock expires!'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {!isStabilized && (
                        <>
                          <button
                            type="button"
                            onClick={() => stabilizeCharacter({ hasHealingEffect: true })}
                            className="px-2 py-0.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded text-[10px] font-bold uppercase tracking-wider border border-emerald-400 shadow-sm transition-colors cursor-pointer"
                            title="Apply Medicine (CR 15) or healing to stop the death clock"
                          >
                            🩹 Stabilize
                          </button>
                          <button
                            type="button"
                            onClick={() => advanceCharacterDeathTurn()}
                            className="px-2 py-0.5 bg-rose-900 hover:bg-rose-800 text-rose-200 rounded text-[10px] font-mono font-bold uppercase tracking-wider border border-rose-700 transition-colors cursor-pointer"
                            title="Advance combat round without medical aid (-1 round from death clock)"
                          >
                            ⏳ -1 Rnd
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              }

              if (isIncapacitated) {
                return (
                  <div className="p-2 rounded bg-amber-950/80 border border-amber-600/70 flex items-center justify-between text-xs text-amber-200">
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">🛌</span>
                      <div>
                        <strong className="uppercase tracking-wide font-bold text-[11px]">Incapacitated (0 Health):</strong>
                        <span className="text-slate-300 text-[10px] ml-1.5">Unconscious and Prone. Drops held items. ({curV} Vit left).</span>
                      </div>
                    </div>
                  </div>
                );
              }

              return null;
            })()}

            {/* Rest & Recovery Bar */}
            <div className="bg-slate-950/60 border border-cyan-900/50 rounded px-2 py-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-sm">☕</span>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Rest &amp; Recovery
                </span>
              </div>

              <button
                type="button"
                onClick={() => openRulesModal('rest')}
                className="px-2 py-0.5 rounded bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-[9.5px] font-bold text-cyan-300 transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
                title="Open Rest & Recovery Manager (Full Rest & Light Rest Tiers)"
              >
                <span>☕</span> Take Rest / Rules
              </button>
            </div>

          </div>

          {/* Movement Block (Displays only enabled modes) */}
          <div className="bg-slate-900/60 border border-cyan-900/50 rounded-lg p-2.5 space-y-2">
            <div className="flex items-center justify-between border-b border-cyan-900/60 pb-1.5 gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Movement Modes
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {activeMoveModes.map((mode) => {
                const config = allPossibleMoveModes.find(m => m.id === mode) || { id: mode, label: mode, defaultSpeed: 30 };
                const speedVal = getNum(`move-${mode}`, config.defaultSpeed);

                const moveDescriptions = {
                  walk: {
                    title: 'Walk / Ground Speed',
                    badge: 'Overland Speed',
                    badgeColor: 'cyan',
                    desc: 'Standard tactical overland ground movement speed (1 combat round = 6 seconds).',
                    formula: `Current: ${speedVal} ft (${Math.round(speedVal * 0.3)} m/turn)`
                  },
                  swim: {
                    title: 'Swim Speed',
                    badge: 'Aquatic Speed',
                    badgeColor: 'blue',
                    desc: 'Aquatic travel speed without requiring Athletics checks in calm water.',
                    formula: `Current: ${speedVal} ft (${Math.round(speedVal * 0.3)} m/turn)`
                  },
                  climb: {
                    title: 'Climb Speed',
                    badge: 'Vertical Speed',
                    badgeColor: 'emerald',
                    desc: 'Vertical scaling speed across walls, ladders, scaffolding, and mountainous cliffs.',
                    formula: `Current: ${speedVal} ft (${Math.round(speedVal * 0.3)} m/turn)`
                  },
                  fly: {
                    title: 'Flight Speed',
                    badge: 'Aerial Speed',
                    badgeColor: 'purple',
                    desc: '3D aerial flight mobility across atmospheric and zero-g zones via thrusters, wings, or metaphysics.',
                    formula: `Current: ${speedVal} ft (${Math.round(speedVal * 0.3)} m/turn)`
                  },
                  burrow: {
                    title: 'Burrow Speed',
                    badge: 'Subterranean Speed',
                    badgeColor: 'amber',
                    desc: 'Subterranean excavation and traversal speed through loose earth, sand, or soft stone.',
                    formula: `Current: ${speedVal} ft (${Math.round(speedVal * 0.3)} m/turn)`
                  },
                  teleport: {
                    title: 'Teleport Range',
                    badge: 'Spatial Blink',
                    badgeColor: 'purple',
                    desc: 'Instantaneous spatial relocation distance without provoking opportunity attacks.',
                    formula: `Current: ${speedVal} ft (${Math.round(speedVal * 0.3)} m/turn)`
                  }
                };

                const toolData = moveDescriptions[mode] || {
                  title: `${config.label} Speed`,
                  badge: 'Movement Mode',
                  badgeColor: 'cyan',
                  desc: `Movement speed for ${config.label} operations.`,
                  formula: `${speedVal} ft/turn`
                };

                return (
                  <FolioTooltip
                    key={mode}
                    title={toolData.title}
                    badge={toolData.badge}
                    badgeColor={toolData.badgeColor}
                    description={toolData.desc}
                    formula={toolData.formula}
                    tags={['Movement', config.label]}
                  >
                    <div className="flex items-center justify-between bg-slate-800/40 px-2 py-1 rounded border border-slate-700/80 relative group w-full hover:border-cyan-500/50 transition-colors gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <label htmlFor={`move-${mode}`} className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 truncate cursor-pointer leading-tight">
                          {config.label}
                        </label>
                        <span className="text-[8.5px] font-mono text-slate-500 shrink-0 leading-none">
                          {Math.round(speedVal * 0.3)}m
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {isSheetLocked ? (
                          <span className="text-xs font-mono font-bold text-cyan-200 px-1.5 py-0.5 bg-slate-900 rounded border border-slate-800 text-center min-w-[3rem]">
                            {speedVal} ft
                          </span>
                        ) : (
                          <div className="relative flex items-center">
                            <input
                              id={`move-${mode}`}
                              type="number"
                              min="0"
                              value={speedVal}
                              onChange={(e) => updateField(`move-${mode}`, Math.max(0, parseInt(e.target.value, 10) || 0))}
                              className="w-16 h-6 bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-1.5 pr-4 text-xs font-mono text-center font-bold text-slate-100 outline-none transition-colors"
                            />
                            <span className="absolute right-1 text-[8.5px] font-mono text-slate-500 pointer-events-none">ft</span>
                          </div>
                        )}

                        {mode !== 'walk' && !isSheetLocked && (
                          <button
                            type="button"
                            onClick={() => updateField(`move-${mode}`, 0)}
                            className="text-slate-500 hover:text-red-400 text-[10px] transition-colors cursor-pointer leading-none p-0.5"
                            title="Disable movement mode"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                  </FolioTooltip>
                );
              })}
            </div>
          </div>

          {/* Tech & Meta Level Block */}
          <div className="bg-slate-900/60 border border-cyan-900/50 rounded-lg p-2 space-y-1.5">
            <div className="flex items-center justify-between border-b border-cyan-900/60 pb-1 gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-xs shrink-0">⚙️</span>
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 shrink-0">
                  Tech Level &amp; Meta Level
                </h3>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono shrink-0 ml-auto">
                {(() => {
                  const curTL = Math.min(5, Math.max(0, getNum('tech-level', 3)));
                  const tlCP = (curTL - 3) * 10;
                  const curML = Math.min(5, Math.max(0, getNum('magic-level', getNum('meta-level', 3))));
                  const mlCP = (curML - 3) * 10;
                  const totalLevelCP = tlCP + mlCP;
                  return (
                    <span className={`px-1.5 py-0.5 rounded font-bold border text-[9px] whitespace-nowrap ${totalLevelCP > 0 ? 'bg-amber-950/60 border-amber-500/50 text-amber-300' : totalLevelCP < 0 ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-300'}`}>
                      Level CP: {totalLevelCP > 0 ? `+${totalLevelCP} Cost` : totalLevelCP < 0 ? `+${Math.abs(totalLevelCP)} Awarded` : '0 CP (Baseline)'}
                    </span>
                  );
                })()}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {/* Tech Level (0-5) */}
              {(() => {
                const curTL = Math.min(5, Math.max(0, getNum('tech-level', 3)));
                const baseTL = Math.min(5, Math.max(0, getNum('base-tech-level', 3)));
                const tlCP = (curTL - 3) * 10;
                const purchasedTL = Math.max(0, curTL - baseTL);
                return (
                  <FolioTooltip
                    title="Technology Level (TL 0–5)"
                    badge="Setting Tier"
                    badgeColor="cyan"
                    description="Standard galactic spacefaring baseline is TL3 (0 CP). Higher tech costs 10 CP per level (+10 CP at TL4, +20 CP at TL5). Lower tech grants +10 CP per level difference (+10 CP at TL2, +20 CP at TL1, +30 CP at TL0). Lowered scores may be increased during creation or advancement at 10 CP per level. Species and faction levels do not stack (highest is taken)."
                    formula={`TL ${curTL}: ${(curTL - 3)} level difference × 10 CP = ${tlCP >= 0 ? `+${tlCP}` : tlCP} CP (Base TL: ${baseTL}${purchasedTL > 0 ? `, +${purchasedTL} Upgraded` : ''})`}
                    cost={tlCP === 0 ? '0 CP (Baseline)' : (tlCP > 0 ? `+${tlCP} CP Cost` : `+${Math.abs(tlCP)} CP Awarded`)}
                    tags={['TL 0-5', '10 CP / Level diff', 'Pillars Base']}
                  >
                    <div className="flex items-center justify-between bg-slate-800/40 px-2 py-1 rounded border border-slate-700/80 gap-2 hover:border-cyan-500/40 transition-colors">
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5">
                          <label htmlFor="tech-level" className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 cursor-pointer shrink-0 leading-tight">
                            Tech Level
                          </label>
                          <span className="text-[8.5px] text-slate-400 font-mono hidden sm:inline">(0–5)</span>
                        </div>
                        <span className={`text-[8.5px] font-mono leading-none ${tlCP > 0 ? 'text-amber-400' : tlCP < 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                          {tlCP === 0 ? '0 CP (TL3 Base)' : (tlCP > 0 ? `+${tlCP} CP` : `+${Math.abs(tlCP)} CP Award`)}
                          {purchasedTL > 0 ? ` • +${purchasedTL} Upgraded` : (baseTL < 3 ? ` (Base TL${baseTL})` : '')}
                        </span>
                      </div>
                      {isSheetLocked ? (
                        <span className="text-xs font-mono font-bold text-cyan-200 px-1 py-0.5">
                          {curTL}
                        </span>
                      ) : (
                        <input
                          id="tech-level"
                          type="number"
                          min="0"
                          max="5"
                          value={curTL}
                          onChange={(e) => updateField('tech-level', Math.min(5, Math.max(0, parseInt(e.target.value, 10) || 0)))}
                          className="w-10 h-6 bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded px-1 py-0.5 text-xs font-mono text-center font-bold text-slate-100 outline-none transition-colors shrink-0"
                        />
                      )}
                    </div>
                  </FolioTooltip>
                );
              })()}

              {/* Meta Level (0-5) */}
              {(() => {
                const curML = Math.min(5, Math.max(0, getNum('magic-level', getNum('meta-level', 3))));
                const baseML = Math.min(5, Math.max(0, getNum('base-meta-level', 3)));
                const mlCP = (curML - 3) * 10;
                const purchasedML = Math.max(0, curML - baseML);
                return (
                  <FolioTooltip
                    title="Meta Level (ML 0–5)"
                    badge="Metaphysics Tier"
                    badgeColor="purple"
                    description="Standard metaphysics baseline is ML3 (0 CP). Higher metaphysics costs 10 CP per level (+10 CP at ML4, +20 CP at ML5). Lower metaphysics grants +10 CP per level difference (+10 CP at ML2, +20 CP at ML1, +30 CP at ML0). Lowered scores may be increased during creation or advancement at 10 CP per level. Species and faction levels do not stack (highest is taken)."
                    formula={`ML ${curML}: ${(curML - 3)} level difference × 10 CP = ${mlCP >= 0 ? `+${mlCP}` : mlCP} CP (Base ML: ${baseML}${purchasedML > 0 ? `, +${purchasedML} Upgraded` : ''})`}
                    cost={mlCP === 0 ? '0 CP (Baseline)' : (mlCP > 0 ? `+${mlCP} CP Cost` : `+${Math.abs(mlCP)} CP Awarded`)}
                    tags={['ML 0-5', '10 CP / Level diff', 'Pillars Base']}
                  >
                    <div className="flex items-center justify-between bg-slate-800/40 px-2 py-1 rounded border border-slate-700/80 gap-2 hover:border-purple-500/40 transition-colors">
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5">
                          <label htmlFor="magic-level" className="text-[11px] font-bold uppercase tracking-wider text-purple-300 cursor-pointer shrink-0 leading-tight">
                            Meta Level
                          </label>
                          <span className="text-[8.5px] text-slate-400 font-mono hidden sm:inline">(0–5)</span>
                        </div>
                        <span className={`text-[8.5px] font-mono leading-none ${mlCP > 0 ? 'text-amber-400' : mlCP < 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                          {mlCP === 0 ? '0 CP (ML3 Base)' : (mlCP > 0 ? `+${mlCP} CP` : `+${Math.abs(mlCP)} CP Award`)}
                          {purchasedML > 0 ? ` • +${purchasedML} Upgraded` : (baseML < 3 ? ` (Base ML${baseML})` : '')}
                        </span>
                      </div>
                      {isSheetLocked ? (
                        <span className="text-xs font-mono font-bold text-purple-200 px-1 py-0.5">
                          {curML}
                        </span>
                      ) : (
                        <input
                          id="magic-level"
                          type="number"
                          min="0"
                          max="5"
                          value={curML}
                          onChange={(e) => updateField('magic-level', Math.min(5, Math.max(0, parseInt(e.target.value, 10) || 0)))}
                          className="w-10 h-6 bg-slate-950 border border-slate-700 focus:border-purple-400 rounded px-1 py-0.5 text-xs font-mono text-center font-bold text-slate-100 outline-none transition-colors shrink-0"
                        />
                      )}
                    </div>
                  </FolioTooltip>
                );
              })()}
            </div>
          </div>

  </>
);

export default CoreStatsCombatVitalsBlock;
