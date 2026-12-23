import React from 'react';
import { Heart, Activity, Cpu } from 'lucide-react';

export const TacticalVitalsTriageDeck = ({ applyToughnessSoak, atDeathsDoor, curHealth, curStructure, curVitality, damageInput, damageType, effectiveToughness, handleApplyDamageSubmit, handleApplyHealSubmit, handleFullRestore, healInput, healTarget, hpDamageTaken, isIncapacitated, isSynthetic, maxHealth, maxStructure, maxVitality, previewDamage, previewHeal, setApplyToughnessSoak, setDamageInput, setDamageType, setHealInput, setHealTarget, setTriageFeedback, structDamageTaken, triageFeedback, vitDamageTaken }) => (
  <div className="p-3 sm:p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3 shadow-md">
                    {/* Block Header */}
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        {isSynthetic ? (
                          <Cpu size={15} className="text-amber-400" />
                        ) : (
                          <Heart size={15} className="text-rose-400" />
                        )}
                        <h4 className="text-xs font-mono font-bold uppercase text-slate-200 tracking-wider">
                          {isSynthetic ? 'Chassis Integrity & Damage Triage' : 'Dual-Track Vitals & Damage Triage'}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-mono">
                        <span className="text-slate-400 hidden sm:inline">
                          {isSynthetic ? 'Synthetic Chassis System' : 'Tangent Trauma System'}
                        </span>
                        {atDeathsDoor && (
                          <span className="px-2 py-0.5 rounded bg-red-950 border border-red-500 text-red-300 font-bold uppercase animate-pulse">
                            ⚠️ Death's Door
                          </span>
                        )}
                        {isIncapacitated && !atDeathsDoor && (
                          <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-500 text-amber-300 font-bold uppercase">
                            ⚡ Incapacitated
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Vitals Gauges with Live Damage Indicators & Previews */}
                    {isSynthetic ? (
                      /* SYNTHETIC: CHASSIS STRUCTURE BAR */
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs font-mono">
                          <span className="text-amber-400 font-bold flex items-center gap-1.5 min-w-0 truncate mr-2">
                            <Cpu size={12} className="shrink-0 text-amber-400" />
                            <span className="truncate">CHASSIS STRUCTURE (SP):</span>
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0 font-bold">
                            <span className="text-amber-300">
                              {curStructure} / {maxStructure} SP
                            </span>
                            {structDamageTaken > 0 && (
                              <span className="text-[10px] text-amber-400/90 font-mono font-bold">
                                (-{structDamageTaken} DMG)
                              </span>
                            )}
                            {previewDamage.structLoss > 0 && (
                              <span className="text-[10px] text-red-400 font-mono font-bold animate-pulse">
                                (-{previewDamage.structLoss} incoming{previewDamage.remainingStruct <= 0 ? ' • 0 SP!' : ` → ${previewDamage.remainingStruct}`})
                              </span>
                            )}
                            {previewHeal.structGain > 0 && (
                              <span className="text-[10px] text-emerald-400 font-mono font-bold animate-pulse">
                                (+{previewHeal.structGain} repair → {previewHeal.resultingStruct} SP)
                              </span>
                            )}
                            {previewDamage.immune && (
                              <span className="text-[10px] text-emerald-400 font-mono font-bold">
                                IMMUNE (0 SP)
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="w-full h-4 sm:h-4.5 bg-slate-950 rounded-full overflow-hidden border border-amber-900/60 p-0.5 relative shadow-inner flex">
                          <div className="absolute inset-0 bg-amber-950/20 pointer-events-none" />
                          <div 
                            className="h-full bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-400 rounded-l-full transition-all duration-300 relative z-10"
                            style={{ width: `${Math.min(100, Math.max(0, ((previewDamage.remainingStruct ?? curStructure) / (maxStructure || 1)) * 100))}%` }}
                          />
                          {previewDamage.structLoss > 0 && (
                            <div 
                              className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-yellow-300 animate-pulse transition-all duration-300 relative z-10 border-l border-white/50"
                              style={{ width: `${Math.min(100, Math.max(0, (previewDamage.structLoss / (maxStructure || 1)) * 100))}%` }}
                              title={`-${previewDamage.structLoss} SP Incoming`}
                            />
                          )}
                          {previewHeal.structGain > 0 && (
                            <div 
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 animate-pulse transition-all duration-300 relative z-10 border-l border-white/50"
                              style={{ width: `${Math.min(100, Math.max(0, (previewHeal.structGain / (maxStructure || 1)) * 100))}%` }}
                              title={`+${previewHeal.structGain} SP Repaired`}
                            />
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 font-mono">
                          🤖 Synthetic entities absorb all damage directly into Chassis Structure. No flesh or biological fatigue.
                        </p>
                      </div>
                    ) : (
                      /* BIOLOGICAL: HEALTH & VITALITY DUAL TRACK WITH DAMAGE PREVIEW */
                      <div className="space-y-2.5">
                        {/* Health Bar (Rose) */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-rose-400 font-bold flex items-center gap-1.5 min-w-0 truncate mr-2">
                              <Heart size={12} className="shrink-0 text-rose-400" />
                              <span className="truncate">HEALTH <span className="text-[10px] text-rose-400/80 font-normal hidden sm:inline">(Meat / Trauma)</span>:</span>
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0 font-bold">
                              <span className="text-slate-200">
                                {curHealth} / {maxHealth} HP
                              </span>
                              {hpDamageTaken > 0 && (
                                <span className="text-[10px] text-rose-400/90 font-mono font-bold">
                                  (-{hpDamageTaken} DMG)
                                </span>
                              )}
                              {previewDamage.hpLoss > 0 && (
                                <span className="text-[10px] text-amber-300 font-mono font-bold animate-pulse">
                                  (-{previewDamage.hpLoss} incoming{previewDamage.remainingHp <= 0 ? ' • 0 HP!' : ` → ${previewDamage.remainingHp}`})
                                </span>
                              )}
                              {previewHeal.hpGain > 0 && (
                                <span className="text-[10px] text-emerald-400 font-mono font-bold animate-pulse">
                                  (+{previewHeal.hpGain} heal → {previewHeal.resultingHp} HP)
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="w-full h-4 sm:h-4.5 bg-slate-950 rounded-full overflow-hidden border border-rose-900/60 p-0.5 relative shadow-inner flex">
                            <div className="absolute inset-0 bg-rose-950/20 pointer-events-none" />
                            <div 
                              className="h-full bg-gradient-to-r from-rose-800 via-rose-600 to-rose-500 rounded-l-full transition-all duration-300 relative z-10"
                              style={{ width: `${Math.min(100, Math.max(0, ((previewDamage.remainingHp ?? curHealth) / (maxHealth || 1)) * 100))}%` }}
                            />
                            {previewDamage.hpLoss > 0 && (
                              <div 
                                className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-red-600 animate-pulse transition-all duration-300 relative z-10 border-l border-white/50"
                                style={{ width: `${Math.min(100, Math.max(0, (previewDamage.hpLoss / (maxHealth || 1)) * 100))}%` }}
                                title={`-${previewDamage.hpLoss} HP Incoming`}
                              />
                            )}
                            {previewHeal.hpGain > 0 && (
                              <div 
                                className="h-full bg-gradient-to-r from-emerald-500 to-green-400 animate-pulse transition-all duration-300 relative z-10 border-l border-white/50"
                                style={{ width: `${Math.min(100, Math.max(0, (previewHeal.hpGain / (maxHealth || 1)) * 100))}%` }}
                                title={`+${previewHeal.hpGain} HP Healed`}
                              />
                            )}
                          </div>
                        </div>

                        {/* Vitality Bar (Teal) */}
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-teal-400 font-bold flex items-center gap-1.5 min-w-0 truncate mr-2">
                              <Activity size={12} className="shrink-0 text-teal-400" />
                              <span className="truncate">VITALITY <span className="text-[10px] text-teal-400/80 font-normal hidden sm:inline">(Stamina / Energy)</span>:</span>
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0 font-bold">
                              <span className="text-slate-200">
                                {curVitality} / {maxVitality} VIT
                              </span>
                              {vitDamageTaken > 0 && (
                                <span className="text-[10px] text-teal-400/90 font-mono font-bold">
                                  (-{vitDamageTaken} DMG)
                                </span>
                              )}
                              {previewDamage.vitLoss > 0 && (
                                <span className="text-[10px] text-amber-300 font-mono font-bold animate-pulse">
                                  (-{previewDamage.vitLoss} incoming{previewDamage.remainingVit <= 0 ? ' • 0 VIT!' : ` → ${previewDamage.remainingVit}`})
                                </span>
                              )}
                              {previewHeal.vitGain > 0 && (
                                <span className="text-[10px] text-emerald-400 font-mono font-bold animate-pulse">
                                  (+{previewHeal.vitGain} heal → {previewHeal.resultingVit} VIT)
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="w-full h-4 sm:h-4.5 bg-slate-950 rounded-full overflow-hidden border border-teal-900/70 p-0.5 relative shadow-inner flex">
                            <div className="absolute inset-0 bg-teal-950/20 pointer-events-none" />
                            <div 
                              className="h-full bg-gradient-to-r from-[#0d5c63] via-teal-700 to-teal-500 rounded-l-full transition-all duration-300 relative z-10"
                              style={{ width: `${Math.min(100, Math.max(0, ((previewDamage.remainingVit ?? curVitality) / (maxVitality || 1)) * 100))}%` }}
                            />
                            {previewDamage.vitLoss > 0 && (
                              <div 
                                className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-teal-300 animate-pulse transition-all duration-300 relative z-10 border-l border-white/50"
                                style={{ width: `${Math.min(100, Math.max(0, (previewDamage.vitLoss / (maxVitality || 1)) * 100))}%` }}
                                title={`-${previewDamage.vitLoss} VIT Incoming`}
                              />
                            )}
                            {previewHeal.vitGain > 0 && (
                              <div 
                                className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 animate-pulse transition-all duration-300 relative z-10 border-l border-white/50"
                                style={{ width: `${Math.min(100, Math.max(0, (previewHeal.vitGain / (maxVitality || 1)) * 100))}%` }}
                                title={`+${previewHeal.vitGain} VIT Recovered`}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Dual Console: Damage Console + Field Recovery Console */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
                      {/* Left: Damage Console */}
                      <div className="bg-slate-900/80 border border-red-950/80 rounded-lg p-2.5 space-y-2 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between border-b border-red-950/60 pb-1">
                            <span className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-wider flex items-center gap-1">
                              <span>💥 Incoming Damage</span>
                            </span>
                            {damageInput && (
                              <button
                                type="button"
                                onClick={() => setDamageInput('')}
                                className="text-slate-500 hover:text-slate-300 text-[10px] font-mono cursor-pointer"
                              >
                                Clear
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase block mb-1">
                                Amount:
                              </label>
                              <input
                                type="number"
                                min="1"
                                placeholder="e.g. 5"
                                value={damageInput}
                                onChange={(e) => setDamageInput(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 focus:border-red-400 text-white font-mono font-bold text-sm px-2.5 py-1.5 rounded-md outline-none"
                              />
                            </div>
                            <div>
                              <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase block mb-1">
                                Type:
                              </label>
                              <select
                                value={damageType}
                                onChange={(e) => setDamageType(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 focus:border-red-400 text-white font-mono text-xs px-2 py-1.5 rounded-md outline-none"
                              >
                                {isSynthetic ? (
                                  <>
                                    <option value="kinetic">Kinetic (SP)</option>
                                    <option value="energy">Energy (SP)</option>
                                    <option value="nonlethal">Non-Lethal (IMMUNE)</option>
                                    <option value="crit">Critical (2× SP)</option>
                                  </>
                                ) : (
                                  <>
                                    <option value="kinetic">Kinetic (Vit → HP)</option>
                                    <option value="lethal">Lethal (HP → Vit)</option>
                                    <option value="direct_health">Direct Health</option>
                                    <option value="direct_vit">Direct Vitality</option>
                                    <option value="concussive">Concussive (50/50)</option>
                                    <option value="crit">Critical (2× Trauma)</option>
                                  </>
                                )}
                              </select>
                            </div>
                          </div>

                          {!isSynthetic && (
                            <label className="flex items-center gap-2 cursor-pointer text-[10.5px] font-mono text-slate-300 hover:text-slate-100 select-none pt-0.5">
                              <input
                                type="checkbox"
                                checked={applyToughnessSoak}
                                onChange={(e) => setApplyToughnessSoak(e.target.checked)}
                                className="rounded border-slate-700 bg-slate-950 text-red-500 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                              />
                              <span>
                                Apply Toughness Soak {effectiveToughness > 0 ? `(-${effectiveToughness} DR)` : '(0 DR)'}
                              </span>
                            </label>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleApplyDamageSubmit}
                          disabled={!damageInput || parseInt(damageInput, 10) <= 0}
                          className="w-full py-1.5 bg-red-950 hover:bg-red-800 disabled:opacity-40 border border-red-500/60 hover:border-red-400 text-red-200 rounded-md text-xs font-mono font-bold uppercase transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <span>💥 Apply Hit</span>
                          {previewDamage.netDamage > 0 && (
                            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/50 text-red-300 border border-red-500/30">
                              -{previewDamage.netDamage}
                            </span>
                          )}
                        </button>
                      </div>

                      {/* Right: Healing & Recovery Console */}
                      <div className="bg-slate-900/80 border border-emerald-950/80 rounded-lg p-2.5 space-y-2 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between border-b border-emerald-950/60 pb-1">
                            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                              <span>💚 Field Recovery &amp; Heal</span>
                            </span>
                            {healInput && (
                              <button
                                type="button"
                                onClick={() => setHealInput('')}
                                className="text-slate-500 hover:text-slate-300 text-[10px] font-mono cursor-pointer"
                              >
                                Clear
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase block mb-1">
                                Amount:
                              </label>
                              <input
                                type="number"
                                min="1"
                                placeholder="e.g. 5"
                                value={healInput}
                                onChange={(e) => setHealInput(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-400 text-white font-mono font-bold text-sm px-2.5 py-1.5 rounded-md outline-none"
                              />
                            </div>
                            <div>
                              <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase block mb-1">
                                Target:
                              </label>
                              <select
                                value={healTarget}
                                onChange={(e) => setHealTarget(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-400 text-white font-mono text-xs px-2 py-1.5 rounded-md outline-none"
                              >
                                {isSynthetic ? (
                                  <option value="structure">Structure (SP)</option>
                                ) : (
                                  <>
                                    <option value="smart">Smart (HP ➔ VIT)</option>
                                    <option value="health">Health Only (HP)</option>
                                    <option value="vitality">Vitality Only (VIT)</option>
                                  </>
                                )}
                              </select>
                            </div>
                          </div>

                          <div className="text-[10px] font-mono text-slate-400 truncate pt-0.5">
                            {isSynthetic 
                              ? '🤖 Repairs chassis plates and structure.' 
                              : healTarget === 'smart' 
                                ? '🩹 Smart triage: closes meat trauma before refilling stamina.' 
                                : healTarget === 'health' 
                                  ? '🩸 Direct wound suture and meat healing.' 
                                  : '⚡ Stim breather recovering stamina only.'}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 pt-1">
                          <button
                            type="button"
                            onClick={handleApplyHealSubmit}
                            disabled={!healInput || parseInt(healInput, 10) <= 0}
                            className="flex-1 py-1.5 bg-emerald-950 hover:bg-emerald-800 disabled:opacity-40 border border-emerald-500/60 hover:border-emerald-400 text-emerald-200 rounded-md text-xs font-mono font-bold uppercase transition-all shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <span>💚 Apply Heal</span>
                            {(previewHeal.hpGain + previewHeal.vitGain + previewHeal.structGain) > 0 && (
                              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/50 text-emerald-300 border border-emerald-500/30">
                                +{previewHeal.hpGain + previewHeal.vitGain + previewHeal.structGain}
                              </span>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={handleFullRestore}
                            className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-cyan-500/50 hover:border-cyan-400 text-cyan-300 hover:text-cyan-200 rounded-md text-xs font-mono font-bold uppercase transition-all shadow-md cursor-pointer shrink-0"
                            title={isSynthetic ? "Fully restore Chassis Structure to 100%" : "Fully restore both Health and Vitality to 100%"}
                          >
                            ✨ Full Restore
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Triage Feedback */}
                    {triageFeedback && (
                      <div className="p-2 rounded bg-cyan-950/40 border border-cyan-800/60 text-cyan-200 text-xs font-mono animate-in fade-in duration-200 flex items-center justify-between">
                        <span>{triageFeedback}</span>
                        <button
                          type="button"
                          onClick={() => setTriageFeedback('')}
                          className="text-cyan-400 hover:text-cyan-200 text-[10px] underline cursor-pointer ml-2"
                        >
                          Dismiss
                        </button>
                      </div>
                    )}
                  </div>
);

export default TacticalVitalsTriageDeck;
