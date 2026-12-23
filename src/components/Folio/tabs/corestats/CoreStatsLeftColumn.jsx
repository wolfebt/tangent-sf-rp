import React from 'react';
import { Dices, ChevronDown, ChevronRight } from 'lucide-react';
import { ATTRIBUTES } from './coreStatsConfig';
import FolioTooltip from '../../shared/FolioTooltip';

export const CoreStatsLeftColumn = ({ alertPerception, alertnessBonus, attuneBonus, awarenessBonus, basePerception, characterData, computedModifiers, derivedStats, essenceTotal, gainKarma, gainPlotPoint, getAttrMod, getAttrTotal, getGrantedPoolPts, getNum, getSubAttrBase, handlePrimaryChange, handleSubAttrChange, isEssenceExpanded, isMetaAwakened, isSheetLocked, isStatsLocked, metaPerception, metaSkillsTotal, openDiceRoller, primaryAttrsTotal, setIsEssenceExpanded, socialPerception, spendKarma, spendPlotPoint, techBonus, techPerception }) => (
  <>
        {/* Column 1: Core Attributes & Perception / Essence */}
        <div className="space-y-3">
          {/* Attributes & Checks Block */}
          <div className="bg-slate-900/60 border border-cyan-900/50 rounded-lg p-2.5 space-y-2">
            <div className="flex flex-wrap justify-between items-center border-b border-cyan-900/60 pb-1.5 gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Attributes &amp; Checks
                </h3>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-[9.5px] uppercase tracking-wider text-slate-400 bg-slate-950/40">
                    <th className="py-1 px-2 font-bold">Attribute / Check</th>
                    <th className="py-1 px-1.5 text-center font-bold">Base</th>
                    <th className="py-1 px-1.5 text-center font-bold">Mod</th>
                    <th className="py-1 px-1.5 text-center font-bold text-cyan-300">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40 font-mono">
                  {ATTRIBUTES.map((attr) => {
                    const isSub = attr.sub;
                    const calculatedSubBase = isSub ? getSubAttrBase(attr.id) : 0;
                    const unmodifiedSubBase = isSub && attr.primaryId ? ((getNum(attr.primaryId) * 2) + 2) : 2;
                    const explicitVal = isSub
                      ? (characterData[attr.id] !== undefined && characterData[attr.id] !== null && characterData[attr.id] !== ''
                          ? parseInt(characterData[attr.id], 10)
                          : (attr.aliasId && characterData[attr.aliasId] !== undefined && characterData[attr.aliasId] !== null && characterData[attr.aliasId] !== ''
                              ? parseInt(characterData[attr.aliasId], 10)
                              : null))
                      : null;
                    const purchasedSubBonus = (isSub && explicitVal !== null && !isNaN(explicitVal) && explicitVal > 0)
                      ? Math.max(0, explicitVal - unmodifiedSubBase)
                      : 0;
                    const rawBase = isSub 
                      ? (calculatedSubBase + purchasedSubBonus)
                      : Math.max(0, getNum(attr.id) - getGrantedPoolPts(attr.id));
                    const mod = getAttrMod(attr.id);
                    const total = getAttrTotal(attr.id);

                    // Calculate detailed breakdown sources for the tooltip: attribute modifier (source)
                    const attrSources = [];
                    if (isSub && attr.primaryId) {
                      const pMod = getAttrMod(attr.primaryId);
                      if (pMod !== 0) {
                        const primaryAttrConfig = ATTRIBUTES.find(a => a.id === attr.primaryId);
                        const primaryAttrName = primaryAttrConfig?.name || attr.primaryId.replace('attr-', '');
                        attrSources.push({
                          val: pMod * 2,
                          source: `${primaryAttrName} Modifier (${pMod > 0 ? `+${pMod}` : pMod} × 2)`,
                          name: `${primaryAttrName} Modifier (${pMod > 0 ? `+${pMod}` : pMod} × 2)`,
                          isSituational: false
                        });
                      }
                    }
                    const trackedSources = [
                      ...(computedModifiers?.attributeModSources?.[attr.id] || []),
                      ...(attr.aliasId ? (computedModifiers?.attributeModSources?.[attr.aliasId] || []) : [])
                    ];
                    trackedSources.forEach(src => {
                      attrSources.push(src);
                    });
                    const userMod = parseInt(characterData[`${attr.id}-mod`] || (attr.aliasId ? characterData[`${attr.aliasId}-mod`] : 0) || 0, 10);
                    if (userMod !== 0) {
                      attrSources.push({
                        val: userMod,
                        source: 'Direct Modifier Input',
                        name: 'Direct Modifier Input',
                        isSituational: false
                      });
                    }

                    const attrBreakdown = {
                      isSub,
                      base: rawBase,
                      purchased: !isSub ? rawBase : 0,
                      purchasedBonus: isSub ? Math.max(0, rawBase - calculatedSubBase) : 0,
                      governingBase: isSub ? calculatedSubBase : null,
                      mod,
                      total,
                      sources: attrSources
                    };

                    return (
                      <tr 
                        key={attr.id} 
                        className={`transition-colors ${isSub ? 'bg-slate-950/30 text-slate-300' : 'bg-slate-900/40 font-semibold text-slate-100 hover:bg-slate-850'}`}
                      >
                        <td className="py-0.5 px-2">
                          <FolioTooltip
                            title={attr.code ? `${attr.name} (${attr.code})` : attr.name}
                            badge={attr.badge}
                            badgeColor={attr.badgeColor}
                            description={attr.desc}
                            formula={attr.formula}
                            cost={attr.cost}
                            tags={attr.tags}
                            showInfoIcon={true}
                            attrBreakdown={attrBreakdown}
                          >
                            <div className="flex items-center gap-1.5 font-sans">
                              {isSub && <span className="text-slate-600 text-xs pl-1.5">↳</span>}
                              <span className={isSub ? 'text-slate-300 text-xs hover:text-cyan-300 transition-colors' : 'text-cyan-400 font-bold text-xs hover:text-cyan-200 transition-colors'}>
                                {attr.name}
                              </span>
                              {!isSub && rawBase > 4 && (
                                <span className="text-[8.5px] font-mono text-amber-400 font-bold" title="Exceeds standard creation cap (+4); requires species or augmentation modifiers">
                                  (+{rawBase} &gt; +4 Cap)
                                </span>
                              )}
                            </div>
                          </FolioTooltip>
                        </td>
                        <td className="py-0.5 px-1.5 text-center">
                          {isSheetLocked ? (
                            <span className="text-xs font-mono font-bold text-slate-200">
                              {isNaN(rawBase) ? 0 : rawBase}
                            </span>
                          ) : (
                            <input
                              type="number"
                              value={isNaN(rawBase) ? 0 : rawBase}
                              onChange={(e) => isSub ? handleSubAttrChange(attr.id, e.target.value) : handlePrimaryChange(attr.id, e.target.value)}
                              disabled={isStatsLocked}
                              title={isStatsLocked ? 'Attribute locked during active game session. Request Architect update.' : ''}
                              className={`w-10 text-center bg-slate-900 border rounded px-1 py-0.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-400 ${
                                isStatsLocked
                                  ? 'opacity-60 cursor-not-allowed border-slate-800 text-slate-400'
                                  : isSub ? 'border-slate-800 text-slate-300' : 'border-slate-700 font-bold'
                              }`}
                            />
                          )}
                        </td>
                        <td className="py-0.5 px-1.5 text-center">
                          <span className={`text-xs font-mono ${mod > 0 ? 'text-emerald-400' : mod < 0 ? 'text-rose-400' : 'text-slate-500'}`}>
                            {mod > 0 ? `+${mod}` : mod === 0 ? '0' : mod}
                          </span>
                        </td>
                        <td className="py-0.5 px-1.5 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <span className={`text-xs font-bold font-mono ${isSub ? 'text-amber-300' : 'text-cyan-300'}`}>
                              {total > 0 && !isSub ? `+${total}` : total}
                            </span>
                            {isSub ? (
                              <button
                                type="button"
                                onClick={(e) => openDiceRoller({
                                  label: `${attr.name} ${total >= 0 ? `+${total}` : total}`,
                                  baseModifier: total,
                                  expression: `2d10${total !== 0 ? (total > 0 ? `+${total}` : `${total}`) : ''}`,
                                  rollMode: 'normal',
                                  characterName: characterData['char-name'] || 'Persona',
                                  personaId: characterData['character-doc-id'] || characterData.id,
                                  autoRoll: e?.shiftKey || false
                                })}
                                className="px-1.5 py-0.5 rounded bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 hover:border-rose-400 text-rose-300 hover:text-white text-[9.5px] font-mono font-bold transition-all shadow-sm cursor-pointer flex items-center gap-0.5 shrink-0"
                                title={`Check ${attr.name} (2d10 + ${total}). Shift-click to quick-roll.`}
                              >
                                <Dices size={11} className="text-rose-400" />
                                <span>Check</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={(e) => openDiceRoller({
                                  label: `${attr.name} ${total >= 0 ? `+${total}` : total}`,
                                  baseModifier: total,
                                  expression: `2d10${total !== 0 ? (total > 0 ? `+${total}` : `${total}`) : ''}`,
                                  rollMode: 'normal',
                                  characterName: characterData['char-name'] || 'Persona',
                                  personaId: characterData['character-doc-id'] || characterData.id,
                                  autoRoll: e?.shiftKey || false
                                })}
                                className="p-0.5 rounded bg-slate-900/60 hover:bg-rose-950 border border-slate-800 hover:border-rose-500/50 text-slate-500 hover:text-rose-300 transition-colors cursor-pointer shrink-0"
                                title={`Check ${attr.name} (2d10 + ${total}). Shift-click to quick-roll.`}
                              >
                                <Dices size={10} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Perception Block */}
          <div className="bg-slate-900/60 border border-cyan-900/50 rounded-lg p-2.5 space-y-2">
            <div className="flex flex-wrap justify-between items-center border-b border-cyan-900/60 pb-1.5 gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <FolioTooltip
                  title="Perception Sub-Ability"
                  badge="Sensory Acuity"
                  badgeColor="cyan"
                  description="Reflects overall awareness and sensory discernment. Default, Social, and Tech derive from Intellect + Wisdom; Meta (Attune) uses Wisdom only (LAW-44)."
                  formula="Base Perception = Intellect + Wisdom (Meta = Wisdom only)"
                  tags={['Intellect', 'Wisdom', 'Detection', 'LAW-44']}
                  showInfoIcon={true}
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors">
                    Perception
                  </h3>
                </FolioTooltip>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
              <FolioTooltip
                title="Base Perception"
                badge="Innate Acuity"
                badgeColor="slate"
                description="The core sensory acuity and mental focus score derived from Intellect and Wisdom."
                formula="Base = Intellect + Wisdom"
                tags={['INT', 'WIS']}
              >
                <div className="flex flex-col justify-between bg-slate-800/50 p-1.5 rounded border border-slate-700 text-center w-full hover:border-cyan-500/50 transition-colors">
                  <div>
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 block leading-tight">Base</span>
                    <span className="text-sm font-bold font-mono text-cyan-300 block leading-tight">{basePerception}</span>
                    <span className="text-[8px] text-slate-500 font-mono block leading-tight">INT+WIS</span>
                  </div>
                  <span className="text-[8px] text-slate-600 font-mono py-0.5 mt-0.5 block opacity-0 select-none pointer-events-none">—</span>
                </div>
              </FolioTooltip>

              <FolioTooltip
                title="Default Detection Check"
                badge="General Detection"
                badgeColor="cyan"
                description="Noticing concealed objects, spotting ambushes, hearing approaching footsteps, and environmental awareness."
                formula="Detection = Base Perception + Alertness (Rank + Mod)"
                tags={['Alertness', 'Hazards', 'Stealth Contests']}
              >
                <div className="flex flex-col justify-between bg-slate-800/50 p-1.5 rounded border border-cyan-700/60 text-center w-full hover:border-cyan-400 transition-colors">
                  <div>
                    <span className="text-[9.5px] uppercase font-bold text-cyan-300 block leading-tight">Default</span>
                    <span className="text-sm font-bold font-mono text-cyan-200 block leading-tight">{alertPerception}</span>
                    <span className="text-[8px] text-cyan-400/80 font-mono block leading-tight">+{alertnessBonus} Alert</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDiceRoller({
                        label: `Perception ${alertPerception >= 0 ? `+${alertPerception}` : alertPerception}`,
                        baseModifier: alertPerception,
                        expression: `2d10${alertPerception !== 0 ? (alertPerception > 0 ? `+${alertPerception}` : `${alertPerception}`) : ''}`,
                        rollMode: 'normal',
                        characterName: characterData['char-name'] || 'Persona',
                        autoRoll: e?.shiftKey || false
                      });
                    }}
                    className="mt-0.5 py-0.5 px-1 bg-rose-950/90 hover:bg-rose-900 border border-rose-500/50 text-rose-300 rounded text-[8.5px] font-mono font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    title={`Check Default Perception (2d10 + ${alertPerception}). Shift-click to quick-roll.`}
                  >
                    <Dices size={9} /> Check
                  </button>
                </div>
              </FolioTooltip>

              {isMetaAwakened && (
                <FolioTooltip
                  title="Metaphysical Perception"
                  badge="Etheric Detection"
                  badgeColor="amber"
                  description="Sensing active psionic energy, spatial distortions, dimensional rifts, invisible spirits, and metaphysical resonance. Excludes Intellect (LAW-44)."
                  formula="Meta = Wisdom + Attune (Rank + Mod)"
                  tags={['Attune', 'Wisdom', 'Psionics', 'Magic']}
                >
                  <div className="flex flex-col justify-between bg-slate-800/50 p-1.5 rounded border border-amber-700/60 text-center w-full hover:border-amber-400 transition-colors">
                    <div>
                      <span className="text-[9.5px] uppercase font-bold text-amber-400 block leading-tight">Meta</span>
                      <span className="text-sm font-bold font-mono text-amber-300 block leading-tight">{metaPerception}</span>
                      <span className="text-[8px] text-amber-400/80 font-mono block leading-tight">+{attuneBonus} Attune</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openDiceRoller({
                          label: `Meta Perception ${metaPerception >= 0 ? `+${metaPerception}` : metaPerception}`,
                          baseModifier: metaPerception,
                          expression: `2d10${metaPerception !== 0 ? (metaPerception > 0 ? `+${metaPerception}` : `${metaPerception}`) : ''}`,
                          rollMode: 'normal',
                          characterName: characterData['char-name'] || 'Persona',
                          autoRoll: e?.shiftKey || false
                        });
                      }}
                      className="mt-0.5 py-0.5 px-1 bg-rose-950/90 hover:bg-rose-900 border border-rose-500/50 text-rose-300 rounded text-[8.5px] font-mono font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      title={`Check Metaphysical Perception (2d10 + ${metaPerception}). Shift-click to quick-roll.`}
                    >
                      <Dices size={9} /> Check
                    </button>
                  </div>
                </FolioTooltip>
              )}

              <FolioTooltip
                title="Social Perception"
                badge="Empathy & Motives"
                badgeColor="emerald"
                description="Reading body language, pupil dilation, vocal stress tremors, identifying lies, and discerning true intentions."
                formula="Social = Base Perception + Insight (Rank + Mod)"
                tags={['Insight', 'Deception', 'Empathy']}
              >
                <div className="flex flex-col justify-between bg-slate-800/50 p-1.5 rounded border border-emerald-700/60 text-center w-full hover:border-emerald-400 transition-colors">
                  <div>
                    <span className="text-[9.5px] uppercase font-bold text-emerald-400 block leading-tight">Social</span>
                    <span className="text-sm font-bold font-mono text-emerald-300 block leading-tight">{socialPerception}</span>
                    <span className="text-[8px] text-emerald-400/80 font-mono block leading-tight">+{awarenessBonus} Insight</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDiceRoller({
                        label: `Social Perception ${socialPerception >= 0 ? `+${socialPerception}` : socialPerception}`,
                        baseModifier: socialPerception,
                        expression: `2d10${socialPerception !== 0 ? (socialPerception > 0 ? `+${socialPerception}` : `${socialPerception}`) : ''}`,
                        rollMode: 'normal',
                        characterName: characterData['char-name'] || 'Persona',
                        autoRoll: e?.shiftKey || false
                      });
                    }}
                    className="mt-0.5 py-0.5 px-1 bg-emerald-950/90 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 rounded text-[8.5px] font-mono font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    title={`Check Social Perception (2d10 + ${socialPerception}). Shift-click to quick-roll.`}
                  >
                    <Dices size={9} /> Check
                  </button>
                </div>
              </FolioTooltip>

              <FolioTooltip
                title="Technical Perception"
                badge="Hardware & Scans"
                badgeColor="blue"
                description="Scanning sensor arrays, identifying electronic bugs, detecting electromagnetic interference, and deciphering telemetry."
                formula="Tech = Base Perception + Technology (Rank + Mod)"
                tags={['Technology', 'Sensors', 'Scanners']}
              >
                <div className="flex flex-col justify-between bg-slate-800/50 p-1.5 rounded border border-blue-700/60 text-center col-span-2 sm:col-span-1 w-full hover:border-blue-400 transition-colors">
                  <div>
                    <span className="text-[9.5px] uppercase font-bold text-blue-400 block leading-tight">Tech</span>
                    <span className="text-sm font-bold font-mono text-blue-300 block leading-tight">{techPerception}</span>
                    <span className="text-[8px] text-blue-400/80 font-mono block leading-tight">+{techBonus} Tech</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openDiceRoller({
                        label: `Tech Perception ${techPerception >= 0 ? `+${techPerception}` : techPerception}`,
                        baseModifier: techPerception,
                        expression: `2d10${techPerception !== 0 ? (techPerception > 0 ? `+${techPerception}` : `${techPerception}`) : ''}`,
                        rollMode: 'normal',
                        characterName: characterData['char-name'] || 'Persona',
                        autoRoll: e?.shiftKey || false
                      });
                    }}
                    className="mt-0.5 py-0.5 px-1 bg-blue-950/90 hover:bg-blue-900 border border-blue-500/50 text-blue-300 rounded text-[8.5px] font-mono font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    title={`Check Technical Perception (2d10 + ${techPerception}). Shift-click to quick-roll.`}
                  >
                    <Dices size={9} /> Check
                  </button>
                </div>
              </FolioTooltip>
            </div>
          </div>

          {/* Fate Block */}
          <div className="bg-slate-900/60 border border-cyan-900/50 rounded-lg p-2.5 space-y-2">
            <div className="flex flex-wrap justify-between items-center border-b border-cyan-900/60 pb-1.5 gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm">✨</span>
                <FolioTooltip
                  title="Fate Reserve (Karma & Plot Points)"
                  badge="Heroic Destiny"
                  badgeColor="cyan"
                  description="A hero's supernatural destiny pool used to seize tactical advantage, reroll failed checks, or alter narrative circumstances."
                  tags={['Karma', 'Plot Points', 'Advantage']}
                  showInfoIcon={true}
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors">
                    Fate
                  </h3>
                </FolioTooltip>
              </div>
            </div>

            {/* Fate Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-center font-mono">
              {/* Karma Pool Card */}
              {(() => {
                const currentKarma = getNum('karma', derivedStats?.maxKarma ?? 3);
                const maxKarma = derivedStats?.maxKarma ?? 3;
                const isDebt = currentKarma < 0;
                return (
                  <FolioTooltip
                    title="Karma Pool"
                    badge="Metaphysical Destiny"
                    badgeColor="cyan"
                    description="Spend 1 Karma to roll with Advantage, Reroll any 2d10 check, or survive fatal damage at 0 Health. Negative values indicate Karmic Debt."
                    formula={`Current: ${currentKarma} / Max: ${maxKarma}`}
                    tags={['Reroll', 'Advantage', 'Survival']}
                  >
                    <div className={`p-1.5 py-1 rounded border flex flex-col justify-between w-full ${
                      isDebt 
                        ? 'bg-rose-950/40 border-rose-500/60 text-rose-300' 
                        : 'bg-slate-800/50 border-cyan-700/60 text-cyan-300 hover:border-cyan-400 transition-colors'
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="text-[9.5px] uppercase font-bold text-slate-400">Karma Pool</span>
                        <span className="text-[8.5px] text-slate-500 font-mono">Max: {maxKarma}{isDebt ? ' (Debt)' : ''}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 my-0.5">
                        <div className="flex items-center gap-1.5">
                          {!isSheetLocked && (
                            <button
                              type="button"
                              onClick={() => spendKarma(1)}
                              className="w-5 h-5 flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 cursor-pointer"
                              title="Spend 1 Karma"
                            >
                              -
                            </button>
                          )}
                          <span className={`text-base font-black ${isDebt ? 'text-rose-400' : 'text-cyan-200'}`}>
                            {currentKarma}
                          </span>
                          {!isSheetLocked && (
                            <button
                              type="button"
                              onClick={() => gainKarma(1)}
                              className="w-5 h-5 flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 cursor-pointer"
                              title="Gain 1 Karma"
                            >
                              +
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </FolioTooltip>
                );
              })()}

              {/* Plot Points Card */}
              {(() => {
                const plotPoints = getNum('plot-points', 0);
                return (
                  <FolioTooltip
                    title="Plot Points"
                    badge="Narrative Influence"
                    badgeColor="purple"
                    description="Heroic tokens awarded for dramatic roleplay and persona milestones. Spend to introduce creative plot elements, serendipitous items, or ally interventions."
                    formula={`Tokens: ${plotPoints}`}
                    tags={['Narrative', 'Twists', 'Story']}
                  >
                    <div className="p-1.5 py-1 rounded border bg-slate-800/50 border-fuchsia-700/60 text-fuchsia-300 flex flex-col justify-between w-full hover:border-fuchsia-400 transition-colors">
                      <div className="flex justify-between items-center">
                        <span className="text-[9.5px] uppercase font-bold text-fuchsia-400">Plot Points</span>
                        <span className="text-[8.5px] text-fuchsia-400/70 font-mono">Tokens: {plotPoints}</span>
                      </div>
                      <div className="flex items-center justify-center gap-2 my-0.5">
                        <div className="flex items-center gap-1.5">
                          {!isSheetLocked && (
                            <button
                              type="button"
                              onClick={() => spendPlotPoint(1)}
                              className="w-5 h-5 flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 cursor-pointer"
                              title="Spend 1 Plot Point"
                            >
                              -
                            </button>
                          )}
                          <span className="text-base font-black text-fuchsia-200">{plotPoints}</span>
                          {!isSheetLocked && (
                            <button
                              type="button"
                              onClick={() => gainPlotPoint(1)}
                              className="w-5 h-5 flex items-center justify-center rounded bg-slate-900/80 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 cursor-pointer"
                              title="Gain 1 Plot Point"
                            >
                              +
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </FolioTooltip>
                );
              })()}
            </div>
          </div>

          {/* Essence Block (Auto-folds into a compact summary bar when Persona is Unawakened) */}
          <div className="bg-slate-900/60 border border-purple-900/50 rounded-lg p-2.5 space-y-2">
            <div className={`flex flex-wrap justify-between items-center gap-2 ${(isMetaAwakened || isEssenceExpanded) ? 'border-b border-purple-900/60 pb-1.5' : ''}`}>
              <div className="flex flex-wrap items-center gap-2">
                <FolioTooltip
                  title="Essence Capacity"
                  badge="Metaphysical Energy"
                  badgeColor="purple"
                  description="The total etheric energy a persona can safely channel without suffering LAW-54 Vitality Overchannel Burn (2 unmitigated Vitality per 1 Essence past 0)."
                  formula="Essence = STR + AGI + STA + INT + WIS + CHA + Permanent Attune Rank (+5 per 1 CP)"
                  tags={['Metaphysics', 'Mana', 'Energy']}
                  showInfoIcon={true}
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400 hover:text-purple-300 transition-colors">
                    Essence
                  </h3>
                </FolioTooltip>
                <div className="flex items-center gap-1.5 bg-slate-800 px-1.5 py-0.5 rounded border border-purple-500/40">
                  <span className="text-[9px] font-bold text-purple-300 uppercase">Capacity:</span>
                  <span className="text-xs font-mono font-bold text-purple-200">{essenceTotal}</span>
                </div>
                {!isMetaAwakened && (
                  <span className="text-[9.5px] font-mono text-slate-400">
                    (Dormant — Base Attrs +{primaryAttrsTotal})
                  </span>
                )}
              </div>

              {!isMetaAwakened && (
                <button
                  type="button"
                  onClick={() => setIsEssenceExpanded(prev => !prev)}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[9.5px] font-mono text-slate-300 transition-colors flex items-center gap-1 cursor-pointer ml-auto"
                >
                  <span>{isEssenceExpanded ? 'Hide Details' : 'Details'}</span>
                  {isEssenceExpanded ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
                </button>
              )}
            </div>

            {(isMetaAwakened || isEssenceExpanded) && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <FolioTooltip
                  title="Total Essence Capacity"
                  badge="Total Pool"
                  badgeColor="purple"
                  description="Total metaphysical energy reserve of the persona (v6.310 canonical: 6 Primary Attributes + Permanent Attune Rank + Purchased Essence)."
                  formula="Essence = 6 Primary Attrs + Permanent Attune Rank (+5 per 1 CP)"
                >
                  <div className="flex flex-col bg-slate-800/50 p-1.5 py-1 rounded border border-purple-700/60 text-center w-full hover:border-purple-400 transition-colors">
                    <span className="text-[9.5px] uppercase font-bold text-purple-300 leading-tight">Total Essence</span>
                    <span className="text-sm font-bold font-mono text-purple-200 leading-tight my-0.5">{essenceTotal}</span>
                    <span className="text-[8px] text-purple-400/80 font-mono leading-tight">Pool Capacity</span>
                  </div>
                </FolioTooltip>

                <FolioTooltip
                  title="Ability Substrate"
                  badge="Containment Vessel"
                  badgeColor="cyan"
                  description="The physiological and cognitive vessel housing metaphysical Code. Formed by the sum of all 6 core attributes."
                  formula="Substrate = STR + AGI + STA + INT + WIS + CHA"
                >
                  <div className="flex flex-col bg-slate-800/50 p-1.5 py-1 rounded border border-slate-700 text-center w-full hover:border-cyan-500/50 transition-colors">
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 leading-tight">Substrate</span>
                    <span className="text-sm font-bold font-mono text-cyan-300 leading-tight my-0.5">+{primaryAttrsTotal}</span>
                    <span className="text-[8px] text-slate-500 font-mono leading-tight">6 Primary Attrs</span>
                  </div>
                </FolioTooltip>

                <FolioTooltip
                  title="The Conduit (Attune)"
                  badge="Resonance Bandwidth"
                  badgeColor="amber"
                  description="Your operational resonance with the Void. Determines bandwidth for channeling metaphysical code safely."
                  formula="Conduit = Attune Rank + Attune Mod"
                >
                  <div className="flex flex-col bg-slate-800/50 p-1.5 py-1 rounded border border-amber-700/60 text-center w-full hover:border-amber-400 transition-colors">
                    <span className="text-[9.5px] uppercase font-bold text-amber-400 leading-tight">Conduit</span>
                    <span className="text-sm font-bold font-mono text-amber-300 leading-tight my-0.5">+{attuneBonus}</span>
                    <span className="text-[8px] text-amber-400/80 font-mono leading-tight">Attune Skill</span>
                  </div>
                </FolioTooltip>

                <FolioTooltip
                  title="Discipline Breadth (Info)"
                  badge="Not Added to Essence"
                  badgeColor="purple"
                  description="Informational sum of your Dimension, Energy, Entropy, Illusion, Matter, and Mental discipline skill ranks. Per v6.310 rules, only Permanent Attune Rank adds to Essence Capacity."
                  formula="Breadth = Sum of Discipline Skill Ranks (Info Only)"
                >
                  <div className="flex flex-col bg-slate-800/50 p-1.5 py-1 rounded border border-slate-700 text-center w-full hover:border-purple-400 transition-colors">
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 leading-tight">Disciplines (Info)</span>
                    <span className="text-sm font-bold font-mono text-cyan-300 leading-tight my-0.5">+{Math.max(0, metaSkillsTotal - attuneBonus)}</span>
                    <span className="text-[8px] text-slate-500 font-mono leading-tight">Not in Pool</span>
                  </div>
                </FolioTooltip>
              </div>
            )}
          </div>
        </div>

  </>
);

export default CoreStatsLeftColumn;
