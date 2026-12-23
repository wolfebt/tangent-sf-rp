import React from 'react';
import { BookOpen, Plus, Search, Copy, Wand2, Trash2, Edit3, Lock } from 'lucide-react';
import { METAPHYSICAL_DISCIPLINES } from '../../../../data/skillsData';
import { resolveMetaSkillForInvocation, isSpecialAbility, resolvePowerFoundation } from '../../../../utils/metaphysicsUtils';
import FolioTooltip from '../../shared/FolioTooltip';
import { checkPrerequisite } from '../../../../utils/prerequisiteEvaluator';

export const MetaphysicsCharacterCatalogTab = ({ activeTab, calculateInvocationScore, catalogDisciplineFilter, catalogSearch, catalogTypeFilter, charFaction, charOccupation, charOrigin, charSpecies, characterData, characterPowers, filteredCharacterPowers, handleCodifyToInvocation, handleOpenEditInvocation, handleOpenEditSpecialAbility, handleRemoveKnownInvocation, handleRemoveSpecialAbility, handleRepurposeToSpecialAbility, handleRollInvocation, handleUpdateInvocationRank, knownInvocations, openDiceRoller, setActiveTab, setBuildModalMode, setCatalogDisciplineFilter, setCatalogSearch, setCatalogTypeFilter, setCustomForm, setIsBuildModalOpen, specialAbilities, totalCharacterCP }) => (
  <>
        {(activeTab === 'character_catalog' || activeTab === 'invocations' || activeTab === 'special_abilities') && (
          <div className="space-y-4">
            
            {/* Header / Summary Status Banner */}
            <div className="bg-slate-950/70 border border-purple-900/50 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-inner">
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 flex items-center gap-2">
                  <span>📋</span> Persona Powers Catalog
                </h3>
                <p className="text-[11px] text-slate-400">
                  Comprehensive manifest of this persona's active reality invocations and inherent special traits.
                </p>
              </div>

              {/* Statistics & Quick Actions */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800 text-[11px] font-mono">
                  <span className="text-slate-400">Invocations:</span>
                  <span className="text-purple-300 font-bold">{knownInvocations.length}</span>
                  <span className="text-slate-600">({totalCharacterCP.invCP} CP)</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">Special Abilities:</span>
                  <span className="text-cyan-300 font-bold">{specialAbilities.length}</span>
                  <span className="text-slate-600">({totalCharacterCP.abilCP} CP)</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setCustomForm({
                      name: '',
                      discipline: 'Entropy',
                      subSkill: 'Chaos',
                      baseDC: 15,
                      time: '1 Action',
                      range: '30 ft',
                      area: 'Single Target',
                      duration: 'Instantaneous',
                      resistance: 'None',
                      damage: '',
                      description: '',
                      scaling: '',
                      rank: 1,
                      cp: 1,
                      isInherent: false,
                      recommended_species: [],
                      recommended_factions: [],
                      recommended_origins: [],
                      recommended_occupations: [],
                      keywords: '',
                      negative_keywords: ''
                    });
                    setBuildModalMode('create_invocation');
                    setIsBuildModalOpen(true);
                  }}
                  className="px-2.5 py-1 bg-purple-950 hover:bg-purple-900 text-purple-200 border border-purple-600/60 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={12} />
                  <span>+ Invocation</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCustomForm({
                      name: '',
                      discipline: 'Energy',
                      subSkill: 'Force',
                      baseDC: 15,
                      time: '1 Action',
                      range: 'Self',
                      area: 'Personal',
                      duration: 'Instantaneous',
                      resistance: 'None',
                      damage: '',
                      description: '',
                      scaling: '',
                      rank: 1,
                      cp: 5,
                      isInherent: true,
                      isSpecialAbility: true,
                      category: 'Special Ability',
                      recommended_species: [],
                      recommended_factions: [],
                      recommended_origins: [],
                      recommended_occupations: [],
                      keywords: '',
                      negative_keywords: ''
                    });
                    setBuildModalMode('create_special_ability');
                    setIsBuildModalOpen(true);
                  }}
                  className="px-2.5 py-1 bg-cyan-950 hover:bg-cyan-900 text-cyan-200 border border-cyan-600/60 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={12} />
                  <span>+ Special Ability</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('omnicortex_catalog')}
                  className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                  title="Browse Omnicortex Database to learn new powers"
                >
                  <BookOpen size={12} />
                  <span>Browse Catalog</span>
                </button>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
              {/* Type Filters */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCatalogTypeFilter('invocations')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    catalogTypeFilter === 'invocations'
                      ? 'bg-purple-950 text-purple-200 border border-purple-500/60 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>📜</span>
                  <span>Invocations ({knownInvocations.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogTypeFilter('special_abilities')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    catalogTypeFilter === 'special_abilities'
                      ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/60 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>⚡</span>
                  <span>Special Abilities ({specialAbilities.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogTypeFilter('all')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                    catalogTypeFilter === 'all'
                      ? 'bg-purple-950 text-purple-200 border border-purple-500/60 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All Powers ({characterPowers.length})
                </button>
              </div>

              {/* Discipline Selector & Search Box */}
              <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                <select
                  value={catalogDisciplineFilter}
                  onChange={(e) => setCatalogDisciplineFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-lg px-2.5 py-1 outline-none font-mono"
                >
                  {METAPHYSICAL_DISCIPLINES.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                  <option value="all">All Disciplines</option>
                </select>

                <div className="relative flex-1 sm:w-56">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Search persona's powers..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-purple-500/50"
                  />
                  {catalogSearch && (
                    <button
                      type="button"
                      onClick={() => setCatalogSearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
                    >
                      &times;
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Empty State */}
            {filteredCharacterPowers.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl space-y-3 bg-slate-950/40">
                <span className="text-3xl">🔮</span>
                <div className="text-sm text-slate-300 font-bold">
                  {catalogSearch || catalogTypeFilter !== 'all' || catalogDisciplineFilter !== 'all'
                    ? 'No Powers Match Filters'
                    : 'No Invocations or Special Abilities Added Yet'}
                </div>
                <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                  {catalogSearch || catalogTypeFilter !== 'all' || catalogDisciplineFilter !== 'all'
                    ? 'Try adjusting your search criteria or resetting filters.'
                    : 'This persona has not acquired any codified Invocations or inherent Special Abilities. Browse the Omnicortex Catalog to learn canonical powers or construct custom traits.'}
                </p>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('omnicortex_catalog')}
                    className="px-3 py-1.5 bg-purple-950 hover:bg-purple-900 text-purple-200 border border-purple-500/60 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <BookOpen size={13} />
                    <span>Browse Omnicortex Catalog</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Character Catalog Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredCharacterPowers.map((power) => {
                  const isSpecial = isSpecialAbility(power);
                  const isInv = !isSpecial;
                  const calc = calculateInvocationScore(power);
                  const prereqResult = checkPrerequisite(power, characterData, isInv ? 'invocations' : 'special_abilities');
                  const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                  return (
                    <div 
                      key={power.id || `${power.powerType}_${power.originalIndex}`}
                      className={`border rounded-xl p-4 space-y-3 flex flex-col justify-between transition-all shadow-sm ${
                        isPrereqUnmet
                          ? 'bg-slate-950/70 border-dashed border-rose-900/60 opacity-60 grayscale-[70%] hover:opacity-100 hover:grayscale-0'
                          : isInv 
                          ? 'bg-slate-950/80 border-purple-900/60 hover:border-purple-700/70' 
                          : 'bg-slate-950/80 border-cyan-900/60 hover:border-cyan-700/70'
                      }`}
                    >
                      <div className="space-y-2.5">
                        {/* Power Header */}
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${
                                isInv 
                                  ? 'bg-purple-950 text-purple-300 border-purple-800' 
                                  : 'bg-cyan-950 text-cyan-300 border-cyan-800 shadow-[0_0_8px_rgba(6,182,212,0.25)]'
                              }`}>
                                {isInv ? `📜 Invocation (Rank ${power.rank || 1})` : `⚡ Special Ability (Rank ${power.rank || 1})`}
                              </span>

                              {isSpecial ? (
                                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800/80">
                                  Foundation: {calc.foundationAttributeName}
                                </span>
                              ) : (
                                power.discipline && (
                                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                                    {power.discipline} {power.subSkill ? `(${power.subSkill})` : ''}
                                  </span>
                                )
                              )}

                              {isPrereqUnmet && (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[9px] font-mono uppercase tracking-wider bg-rose-950/80 border border-rose-800/80 text-rose-300" title={`Missing: ${prereqResult.unmetReasons.join(', ')}`}>
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>Prereq Missing</span>
                                </span>
                              )}
                            </div>

                            <FolioTooltip
                              title={power.name}
                              prerequisites={prereqResult.prerequisiteText}
                              prerequisiteMet={!isPrereqUnmet}
                              prerequisiteUnmetReasons={prereqResult.unmetReasons}
                              description={power.description}
                              tags={[power.discipline, power.subSkill].filter(Boolean)}
                            >
                              <h4 className={`font-bold text-sm cursor-pointer ${
                                isPrereqUnmet ? 'text-slate-400 hover:text-rose-300' : isInv ? 'text-purple-100 hover:text-purple-300' : 'text-cyan-100 hover:text-cyan-300'
                              }`}>
                                {power.name}
                              </h4>
                            </FolioTooltip>
                          </div>

                          {/* Quick Roll / Activation Action */}
                          <div className="flex items-center gap-1 shrink-0">
                            {/* Primary Check Roll Button */}
                            <button
                              type="button"
                              onClick={(e) => handleRollInvocation(power, e)}
                              className={`px-2.5 py-1 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1 shadow-sm cursor-pointer transition-all active:scale-95 ${
                                isSpecial ? 'bg-rose-600 hover:bg-rose-500' : 'bg-purple-600 hover:bg-purple-500'
                              }`}
                              title={`Check 2d10 + ${calc.totalScore} vs Base CR ${calc.baseDC}${isSpecial ? ` (${calc.foundationAttributeName} Foundation)` : ''}. Shift-click to quick-roll.`}
                            >
                              <span>🎲</span>
                              <span>+{calc.totalScore}</span>
                            </button>

                            {/* Secondary Damage Button if damage expression present */}
                            {power.damage && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  openDiceRoller({
                                    label: `${power.name} Damage / Activation`,
                                    expression: power.damage,
                                    baseModifier: 0,
                                    rollMode: 'normal',
                                    characterName: characterData['char-name'] || 'Persona',
                                    personaId: characterData['character-doc-id'] || characterData.id,
                                    autoRoll: e?.shiftKey || false
                                  });
                                }}
                                className="px-2 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1 shadow-sm cursor-pointer transition-all active:scale-95"
                                title="Roll ability damage expression"
                              >
                                <span>💥</span>
                                <span>{power.damage}</span>
                              </button>
                            )}

                            {/* Edit & Delete Controls */}
                            <button
                              type="button"
                              onClick={() => {
                                if (isInv) {
                                  handleOpenEditInvocation(power, power.originalIndex);
                                } else {
                                  handleOpenEditSpecialAbility(power, power.originalIndex);
                                }
                              }}
                              className="text-slate-400 hover:text-cyan-300 p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                              title="Edit Power Properties"
                            >
                              <Edit3 size={13} />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                if (isInv) {
                                  handleRemoveKnownInvocation(power.originalIndex);
                                } else {
                                  handleRemoveSpecialAbility(power.originalIndex);
                                }
                              }}
                              className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                              title="Remove Power"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        {/* Description */}
                        {power.description && (
                          <p className="text-[11.5px] text-slate-300 leading-relaxed line-clamp-3">
                            {power.description}
                          </p>
                        )}

                        {/* Potency & Foundation Strip */}
                        {isSpecial ? (
                          <div className="p-2 rounded bg-slate-900/90 border border-cyan-900/50 space-y-1 text-[10px] font-mono">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-300">
                                Foundation: <strong className="text-cyan-300">{calc.foundationAttributeName} (+{calc.governingAttrTotal})</strong> + Rank ({calc.invLevel})
                              </span>
                              <span className="font-bold text-amber-300" title="Operational Safety Default Potency (Take 10)">
                                Take 10: {calc.take10Score}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-400 pt-0.5 border-t border-slate-850">
                              <span className="text-cyan-400">Stand-Alone Trait (No Awakened Discipline or Meta Focus Skill required)</span>
                              <span>Target Save: <strong className="text-amber-300">DC {calc.targetSaveDC}</strong></span>
                            </div>
                          </div>
                        ) : (
                          <div className="p-2 rounded bg-slate-900/90 border border-slate-800 space-y-1 text-[10px] font-mono">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-400">
                                Attr (+{calc.governingAttrTotal}) + {calc.skillName} (+{calc.skillRank}) + Lvl ({calc.invLevel})
                              </span>
                              <span className="font-bold text-amber-300" title="Operational Safety Default Potency (Take 10)">
                                Take 10: {calc.take10Score}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-slate-400 pt-0.5 border-t border-slate-850">
                              <span>Cost: <strong className="text-purple-300">{calc.baseEssenceCost} Essence</strong> (Base CR {calc.baseDC})</span>
                              <span>Target Save: <strong className="text-amber-300">DC {calc.targetSaveDC}</strong></span>
                            </div>
                          </div>
                        )}

                        {/* Parameters Matrix Strip */}
                        <div className="grid grid-cols-2 gap-1 text-[10px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded-lg border border-slate-850">
                          <div>Time: <span className="text-slate-200">{power.time || '1 Action'}</span></div>
                          <div>Range: <span className="text-slate-200">{power.range || 'Touch'}</span></div>
                          <div>Duration: <span className="text-slate-200">{power.duration || 'Instant'}</span></div>
                          <div>Save: <span className="text-amber-300">{power.resistance || 'None'}</span></div>
                          {power.damage && <div className="col-span-2">Damage: <span className="text-emerald-300 font-bold">{power.damage}</span></div>}
                          {power.scaling && <div className="col-span-2 text-purple-300">Scaling: <span>{power.scaling}</span></div>}
                        </div>

                        {/* Cultural Synergies & Keywords */}
                        {((power.recommended_species?.length > 0) ||
                          (power.recommended_factions?.length > 0) ||
                          (power.recommended_origins?.length > 0) ||
                          (power.recommended_occupations?.length > 0) ||
                          power.keywords) && (
                          <div className="flex flex-wrap items-center gap-1 mt-2 pt-2 border-t border-slate-800/80">
                            {power.recommended_species?.map(sp => {
                              const isMatch = charSpecies && sp.toLowerCase().includes(charSpecies);
                              return (
                                <span key={sp} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                  {isMatch && '✓ '}Sp: {sp}
                                </span>
                              );
                            })}
                            {power.recommended_factions?.map(fac => {
                              const isMatch = charFaction && fac.toLowerCase().includes(charFaction);
                              return (
                                <span key={fac} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-blue-950/80 border-blue-500 text-blue-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                  {isMatch && '✓ '}Fac: {fac}
                                </span>
                              );
                            })}
                            {power.recommended_origins?.map(orig => {
                              const isMatch = charOrigin && orig.toLowerCase().includes(charOrigin);
                              return (
                                <span key={orig} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                  {isMatch && '✓ '}Orig: {orig}
                                </span>
                              );
                            })}
                            {power.recommended_occupations?.map(occ => {
                              const isMatch = charOccupation && occ.toLowerCase().includes(charOccupation);
                              return (
                                <span key={occ} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-amber-950/80 border-amber-500 text-amber-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                  {isMatch && '✓ '}Occ: {occ}
                                </span>
                              );
                            })}
                            {power.keywords && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-purple-950/60 border border-purple-800/60 text-purple-300" title={`Directives: ${power.keywords}`}>
                                ✨ {power.keywords}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-2 border-t border-slate-850 flex items-center justify-between text-xs">
                        {isInv ? (
                          <>
                            {/* Invocation Rank Stepper */}
                            <div className="flex items-center gap-1.5 font-mono text-xs">
                              <span className="text-[10px] text-slate-400">Level:</span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleUpdateInvocationRank(power.originalIndex, (power.rank || 1) - 1)}
                                  className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold text-xs cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="font-bold text-amber-300 px-1">
                                  {power.rank || 1}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateInvocationRank(power.originalIndex, (power.rank || 1) + 1)}
                                  className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold text-xs cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleRepurposeToSpecialAbility(power)}
                              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-200 text-[10px] font-bold rounded border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                              title="Repurpose as an inherent Special Ability"
                            >
                              <Copy size={11} />
                              <span>Make Inherent</span>
                            </button>
                          </>
                        ) : (
                          <>
                            <span className="text-[10px] font-mono text-slate-400">
                              Cost: <strong className="text-amber-300">{power.cp || 5} CP</strong>
                            </span>

                            <button
                              type="button"
                              onClick={() => handleCodifyToInvocation(power)}
                              className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-purple-200 text-[10px] font-bold rounded border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                              title="Codify into learned Invocation formula"
                            >
                              <Wand2 size={11} />
                              <span>Codify as Invocation</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
  </>
);

export default MetaphysicsCharacterCatalogTab;
