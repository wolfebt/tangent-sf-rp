import React from 'react';
import FolioTooltip from '../../shared/FolioTooltip';
import { Shield, ShieldAlert, ShieldCheck, Swords, Dices, Sword, Zap } from 'lucide-react';

export const TacticalOffenseDefenseDeck = ({ attackCategoryFilter, attackCounts, attrAgi, baseDefenseCheckMod, baseDefenseScore, blockBonus, blockScore, curKarma, defRank, dodgeBonus, dodgeScore, energyShield, filteredAttacks, handleExecuteTacticalRoll, handleRollCheck, handleRollWeaponDamage, latestDamageResult, maxKarma, parryBonus, parryScore, physicalArmor, reactionSaves, setAttackCategoryFilter, shieldBonus, sizeDefenseMod, weaponsList }) => (
  <>
                      <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                        <Shield size={12} />
                        <span>Reaction Saves &amp; Defenses</span>
                      </span>
                      <span className="text-[9px] font-mono text-slate-500">2d10 + Modifier • Opposed Checks</span>
                    </div>

                    {/* Passive Baseline Defenses Metrics */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <FolioTooltip
                        title="Base Defense Score"
                        badge="Canonical Defense"
                        badgeColor="cyan"
                        description={`Base passive defense rating against incoming combat attacks.\nFormula: 10 + Agility (${attrAgi}) + Defense Skill Rank (${defRank})${sizeDefenseMod !== 0 ? ` + Size Mod (${sizeDefenseMod > 0 ? '+' : ''}${sizeDefenseMod})` : ''} = ${baseDefenseScore} DEF.`}
                        rules="Attacker must meet or exceed this score with their attack roll (2d10 + Attack Mod) to land a hit. In opposed active rolls, defender wins all ties."
                      >
                        <div className="p-2 rounded-lg bg-slate-950 border border-cyan-500/40 hover:border-cyan-400 text-center cursor-pointer transition-colors shadow-sm">
                          <span className="text-[9px] font-mono font-bold text-cyan-400/90 uppercase block">Base Defense</span>
                          <span className="text-sm font-mono font-bold text-cyan-300">{baseDefenseScore} DEF</span>
                        </div>
                      </FolioTooltip>

                      <div className="p-2 rounded-lg bg-slate-950 border border-yellow-500/30 text-center">
                        <span className="text-[9px] font-mono font-bold text-yellow-500/80 uppercase block">Physical Armor</span>
                        <span className="text-sm font-mono font-bold text-yellow-400">{physicalArmor} DR</span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-950 border border-purple-500/30 text-center">
                        <span className="text-[9px] font-mono font-bold text-purple-400 uppercase block">Energy Shield</span>
                        <span className="text-sm font-mono font-bold text-purple-300">{energyShield} SHD</span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-center">
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block">Karma Points</span>
                        <span className="text-sm font-mono font-bold text-emerald-300">{curKarma} / {maxKarma}</span>
                      </div>
                    </div>

                    {/* Dedicated Reaction Defense Slots: Dodge, Parry, Block */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                          <ShieldCheck size={12} className="text-emerald-400" />
                          <span>Dedicated Reaction Slots (Active Defenses)</span>
                        </span>
                        <span className="text-[9px] font-mono text-amber-400/90 font-semibold">
                          ⚡ Defender Wins All Ties
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {/* 1. Dodge Slot */}
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 hover:border-cyan-500/50 transition-all flex flex-col justify-between gap-1.5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs">🏃</span>
                              <span className="text-[11px] font-mono font-bold text-slate-200">Dodge</span>
                            </div>
                            <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300">
                              {dodgeScore} DEF
                            </span>
                          </div>
                          <div className="text-[9px] font-mono text-slate-400 flex items-center justify-between">
                            <span>Acrobatics Synergy:</span>
                            <span className="text-slate-300 font-semibold">{dodgeBonus >= 0 ? `+${dodgeBonus}` : dodgeBonus} Check</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleExecuteTacticalRoll('Active Dodge Reaction', dodgeBonus)}
                            className="w-full py-1 bg-rose-950/70 hover:bg-rose-900 border border-rose-700/60 hover:border-rose-400 text-rose-200 rounded font-mono font-bold text-[10px] cursor-pointer transition-colors shadow flex items-center justify-center gap-1"
                            title="Roll Active Dodge: 2d10 + Agility + Defense Rank + Acrobatics Synergy"
                          >
                            <Zap size={10} className="text-rose-400" />
                            <span>Roll Dodge (2d10{dodgeBonus >= 0 ? `+${dodgeBonus}` : dodgeBonus})</span>
                          </button>
                        </div>

                        {/* 2. Parry Slot */}
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 hover:border-amber-500/50 transition-all flex flex-col justify-between gap-1.5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <Swords size={12} className="text-amber-400" />
                              <span className="text-[11px] font-mono font-bold text-slate-200">Parry</span>
                            </div>
                            <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300">
                              {parryScore} DEF
                            </span>
                          </div>
                          <div className="text-[9px] font-mono text-slate-400 flex items-center justify-between">
                            <span>Melee Synergy:</span>
                            <span className="text-slate-300 font-semibold">{parryBonus >= 0 ? `+${parryBonus}` : parryBonus} Check</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleExecuteTacticalRoll('Active Parry Reaction', parryBonus)}
                            className="w-full py-1 bg-rose-950/70 hover:bg-rose-900 border border-rose-700/60 hover:border-rose-400 text-rose-200 rounded font-mono font-bold text-[10px] cursor-pointer transition-colors shadow flex items-center justify-center gap-1"
                            title="Roll Active Parry: 2d10 + Agility/Strength + Defense Rank + Melee Synergy"
                          >
                            <Zap size={10} className="text-rose-400" />
                            <span>Roll Parry (2d10{parryBonus >= 0 ? `+${parryBonus}` : parryBonus})</span>
                          </button>
                        </div>

                        {/* 3. Block Slot */}
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 hover:border-emerald-500/50 transition-all flex flex-col justify-between gap-1.5 shadow-sm">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <ShieldAlert size={12} className="text-emerald-400" />
                              <span className="text-[11px] font-mono font-bold text-slate-200">Block</span>
                            </div>
                            <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300">
                              {blockScore} DEF
                            </span>
                          </div>
                          <div className="text-[9px] font-mono text-slate-400 flex items-center justify-between">
                            <span>Shield Bonus:</span>
                            <span className="text-slate-300 font-semibold">+{shieldBonus} ({blockBonus >= 0 ? `+${blockBonus}` : blockBonus} Check)</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleExecuteTacticalRoll('Active Shield Block Reaction', blockBonus)}
                            className="w-full py-1 bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-700/60 hover:border-emerald-400 text-emerald-200 rounded font-mono font-bold text-[10px] cursor-pointer transition-colors shadow flex items-center justify-center gap-1"
                            title="Roll Active Block: 2d10 + Agility + Defense Rank + Shield Item Bonus"
                          >
                            <Zap size={10} className="text-emerald-400" />
                            <span>Roll Block (2d10{blockBonus >= 0 ? `+${blockBonus}` : blockBonus})</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Opposed Defense Check Quick Roll */}
                    <div className="flex items-center justify-between gap-2 p-1.5 bg-slate-950/70 border border-slate-800/80 rounded-lg">
                      <div className="flex items-center gap-1.5">
                        <Shield size={12} className="text-cyan-400 shrink-0" />
                        <span className="text-[10px] font-mono text-slate-300">
                          Base Opposed Defense Check: <strong className="text-cyan-300">2d10{baseDefenseCheckMod >= 0 ? `+${baseDefenseCheckMod}` : baseDefenseCheckMod}</strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleExecuteTacticalRoll('Base Opposed Defense Check', baseDefenseCheckMod)}
                        className="px-2 py-0.5 rounded bg-slate-900 hover:bg-rose-950 border border-slate-700 hover:border-rose-500 text-rose-200 font-mono font-bold text-[10px] cursor-pointer transition-colors shadow flex items-center gap-1 shrink-0"
                      >
                        <Zap size={10} className="text-rose-400" />
                        <span>Roll Base Defense</span>
                      </button>
                    </div>

                    {/* 1-Click Reaction Save Buttons (Reflex, Fortitude, Willpower) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {reactionSaves.map(save => (
                        <button
                          key={save.name}
                          type="button"
                          onClick={() => handleRollCheck(save.name, save.bonus)}
                          className="p-2 rounded-lg bg-slate-950/80 hover:bg-rose-950/60 border border-slate-800 hover:border-rose-500/60 transition-all flex flex-col justify-between text-left cursor-pointer group shadow-sm"
                          title={save.desc}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className="text-xs font-mono font-bold text-slate-200 group-hover:text-rose-300">
                              {save.name}
                            </span>
                            <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-rose-950 border border-rose-800 text-rose-300">
                              {save.bonus >= 0 ? `+${save.bonus}` : save.bonus}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-slate-500 mt-1 line-clamp-1">
                            {save.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Tactical Arsenal & Strikes */}
                  <div className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-slate-800 pt-2">
                      <h4 className="text-[10.5px] font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Sword size={12} />
                        <span>Tactical Arsenal &amp; Strikes ({weaponsList.length})</span>
                      </h4>

                      {/* Filter Pills */}
                      <div className="flex items-center gap-1 flex-wrap">
                        <button
                          type="button"
                          onClick={() => setAttackCategoryFilter('all')}
                          className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                            attackCategoryFilter === 'all'
                              ? 'bg-cyan-950 border border-cyan-500 text-cyan-300'
                              : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          All ({attackCounts.all})
                        </button>
                        {attackCounts.weapon > 0 && (
                          <button
                            type="button"
                            onClick={() => setAttackCategoryFilter('weapon')}
                            className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 ${
                              attackCategoryFilter === 'weapon'
                                ? 'bg-amber-950 border border-amber-500 text-amber-300'
                                : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <span>⚔️ Weapons ({attackCounts.weapon})</span>
                          </button>
                        )}
                        {attackCounts.natural > 0 && (
                          <button
                            type="button"
                            onClick={() => setAttackCategoryFilter('natural')}
                            className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 ${
                              attackCategoryFilter === 'natural'
                                ? 'bg-emerald-950 border border-emerald-500 text-emerald-300'
                                : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <span>🐾 Natural ({attackCounts.natural})</span>
                          </button>
                        )}
                        {attackCounts.metaphysics > 0 && (
                          <button
                            type="button"
                            onClick={() => setAttackCategoryFilter('metaphysics')}
                            className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 ${
                              attackCategoryFilter === 'metaphysics'
                                ? 'bg-purple-950 border border-purple-500 text-purple-300'
                                : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <span>🔮 Meta ({attackCounts.metaphysics})</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Attacks List - NO SCROLLBAR */}
                    <div className="space-y-2">
                      {filteredAttacks.length === 0 ? (
                        <div className="p-3 text-center text-xs font-mono text-slate-500 bg-slate-950/40 rounded-lg border border-slate-800/50">
                          No offensive capabilities in the selected category.
                        </div>
                      ) : (
                        filteredAttacks.map(weapon => {
                          const isMeta = weapon.category === 'metaphysics';
                          const isNat = weapon.category === 'natural';

                          return (
                            <div
                              key={weapon.uid}
                              className={`p-2.5 rounded-lg border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 transition-colors ${
                                isMeta
                                  ? 'bg-purple-950/20 border-purple-900/60 hover:border-purple-500/50'
                                  : isNat
                                  ? 'bg-emerald-950/20 border-emerald-900/60 hover:border-emerald-500/50'
                                  : 'bg-slate-950/90 border-slate-800/90 hover:border-cyan-800/60'
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-mono font-bold text-slate-200">
                                    {weapon.name}
                                  </span>

                                  {isMeta ? (
                                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-purple-950 border border-purple-700/60 text-purple-300 uppercase flex items-center gap-1">
                                      <Zap size={10} className="text-purple-400" />
                                      <span>METAPHYSICS{weapon.discipline ? ` • ${weapon.discipline}` : ''}</span>
                                    </span>
                                  ) : isNat ? (
                                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950 border border-emerald-700/60 text-emerald-300 uppercase flex items-center gap-1">
                                      <span>🐾 NATURAL</span>
                                    </span>
                                  ) : (
                                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-800 border border-slate-700 text-slate-400 uppercase">
                                      {weapon.type || 'WEAPON'}
                                    </span>
                                  )}

                                  {weapon.range && (
                                    <span className="text-[9px] font-mono text-cyan-400">
                                      {weapon.range}
                                    </span>
                                  )}

                                  {weapon.baseDC && (
                                    <span className="text-[9px] font-mono text-amber-400 bg-amber-950/40 px-1 rounded border border-amber-800/50">
                                      Target CR {weapon.baseCR || weapon.baseDC}
                                    </span>
                                  )}
                                </div>

                                <div className="text-[10px] font-mono text-slate-400 mt-0.5 flex items-center gap-2 flex-wrap">
                                  <span>Base Damage: <strong className={isMeta ? 'text-purple-300' : isNat ? 'text-emerald-300' : 'text-amber-300'}>{weapon.damage}</strong></span>
                                  {weapon.notes && (
                                    <span className="text-slate-500 font-sans text-[10px] truncate max-w-xs sm:max-w-md" title={weapon.notes}>
                                      • {weapon.notes}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                                {isMeta ? (
                                  <button
                                    type="button"
                                    onClick={() => handleRollCheck(`${weapon.name} Invocation Check`, weapon.attackMod)}
                                    className="px-2.5 py-1 bg-purple-950 hover:bg-purple-900 border border-purple-500/60 text-purple-200 rounded font-mono font-bold text-xs cursor-pointer transition-colors shadow flex items-center gap-1"
                                    title={`Roll 2d10 + Meta Check (${weapon.attackMod >= 0 ? `+${weapon.attackMod}` : weapon.attackMod}) vs CR ${weapon.baseDC || 14}`}
                                  >
                                    <Zap size={12} className="text-purple-400" />
                                    <span>Cast ({weapon.attackMod >= 0 ? `+${weapon.attackMod}` : weapon.attackMod})</span>
                                  </button>
                                ) : isNat ? (
                                  <button
                                    type="button"
                                    onClick={() => handleRollCheck(`${weapon.name} Strike`, weapon.attackMod)}
                                    className="px-2.5 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/60 text-emerald-200 rounded font-mono font-bold text-xs cursor-pointer transition-colors shadow flex items-center gap-1"
                                    title="Roll 2d10 + Natural Strike Modifier"
                                  >
                                    <Dices size={12} className="text-emerald-400" />
                                    <span>Strike ({weapon.attackMod >= 0 ? `+${weapon.attackMod}` : weapon.attackMod})</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleRollCheck(`${weapon.name} Attack`, weapon.attackMod)}
                                    className="px-2.5 py-1 bg-rose-950 hover:bg-rose-800 border border-rose-600/60 text-rose-200 rounded font-mono font-bold text-xs cursor-pointer transition-colors shadow flex items-center gap-1"
                                    title="Roll 2d10 + Attack Modifier"
                                  >
                                    <Dices size={12} />
                                    <span>Hit ({weapon.attackMod >= 0 ? `+${weapon.attackMod}` : weapon.attackMod})</span>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => handleRollWeaponDamage(weapon)}
                                  className="px-2.5 py-1 bg-rose-950 hover:bg-rose-800 border border-rose-600/60 text-rose-200 rounded font-mono font-bold text-xs cursor-pointer transition-colors shadow flex items-center gap-1"
                                  title={`Roll damage expression (${weapon.damage})`}
                                >
                                  <span>💥 Damage</span>
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}

                      {latestDamageResult && (
                        <div className="p-2 rounded-lg bg-rose-950/50 border border-rose-800/80 text-rose-200 text-xs font-mono flex items-center justify-between animate-in fade-in">
                          <span>
                            <strong>{latestDamageResult.weaponName}</strong> rolled: <span className="text-white font-bold">{latestDamageResult.expression}</span> = <strong className="text-amber-300 text-sm">{latestDamageResult.total} Damage</strong>
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            (Rolls: {JSON.stringify(latestDamageResult.rolls)})
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                    </>
);

export default TacticalOffenseDefenseDeck;
