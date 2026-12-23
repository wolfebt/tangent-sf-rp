import React from 'react';
import { Search, Copy, Lock } from 'lucide-react';
import { METAPHYSICAL_DISCIPLINES } from '../../../../data/skillsData';
import FolioTooltip from '../../shared/FolioTooltip';
import { checkPrerequisite } from '../../../../utils/prerequisiteEvaluator';
import { ALL_CATALOG_INVOCATIONS } from './metaphysicsCatalogData';
import { CANONICAL_SPECIAL_ABILITIES } from './metaphysicsCatalogData';

export const MetaphysicsOmnicortexTab = ({ activeTab, calculateInvocationScore, charFaction, charOccupation, charOrigin, charSpecies, characterData, combinedOmnicortexCatalog, filteredOmnicortexCatalog, handleAddSpecialAbility, handleLearnInvocation, handleRepurposeToSpecialAbility, knownInvocations, omnicortexDisciplineFilter, omnicortexSearch, omnicortexTypeFilter, setOmnicortexDisciplineFilter, setOmnicortexSearch, setOmnicortexTypeFilter, specialAbilities }) => (
  <>
        {activeTab === 'omnicortex_catalog' && (
          <div className="space-y-4">
            {/* Catalog Filter Controls */}
            <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/90 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOmnicortexTypeFilter('invocations')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    omnicortexTypeFilter === 'invocations'
                      ? 'bg-purple-950 text-purple-200 border border-purple-500/60'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>📜</span>
                  <span>Invocations ({ALL_CATALOG_INVOCATIONS.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOmnicortexTypeFilter('special_abilities')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    omnicortexTypeFilter === 'special_abilities'
                      ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/60'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>⚡</span>
                  <span>Special Abilities ({CANONICAL_SPECIAL_ABILITIES.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOmnicortexTypeFilter('all')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                    omnicortexTypeFilter === 'all'
                      ? 'bg-purple-950 text-purple-200 border border-purple-500/60'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All ({combinedOmnicortexCatalog.length})
                </button>
              </div>

              <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                <select
                  value={omnicortexDisciplineFilter}
                  onChange={(e) => setOmnicortexDisciplineFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded-lg px-2.5 py-1 outline-none font-mono"
                >
                  {METAPHYSICAL_DISCIPLINES.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                  <option value="all">All Disciplines</option>
                </select>

                <div className="relative flex-1 sm:w-60">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={omnicortexSearch}
                    onChange={(e) => setOmnicortexSearch(e.target.value)}
                    placeholder="Search Omnicortex library..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-purple-500/50"
                  />
                  {omnicortexSearch && (
                    <button
                      type="button"
                      onClick={() => setOmnicortexSearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
                    >
                      &times;
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredOmnicortexCatalog.map(item => {
                const isInv = item.powerType === 'invocation';
                const calc = isInv ? calculateInvocationScore(item) : null;
                const isKnown = isInv
                  ? knownInvocations.some(k => k.name.toLowerCase() === item.name.toLowerCase())
                  : specialAbilities.some(a => a.name.toLowerCase() === item.name.toLowerCase());

                const prereqResult = checkPrerequisite(item, characterData, isInv ? 'invocations' : 'special_abilities');
                const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                return (
                  <div 
                    key={item.id} 
                    className={`border rounded-xl p-3.5 space-y-2 flex flex-col justify-between transition-all shadow-sm ${
                      isPrereqUnmet
                        ? 'bg-slate-950/70 border-dashed border-rose-900/60 opacity-60 grayscale-[70%] hover:opacity-100 hover:grayscale-0'
                        : 'bg-slate-950/70 border-slate-800 hover:border-purple-800/60'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded border ${
                              isInv 
                                ? 'bg-purple-950 text-purple-400 border-purple-800' 
                                : 'bg-cyan-950 text-cyan-400 border-cyan-800'
                            }`}>
                              {isInv ? 'Invocation' : 'Special Ability'}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              {item.discipline} ({item.subSkill})
                            </span>
                            {isPrereqUnmet && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[9px] font-mono uppercase tracking-wider bg-rose-950/80 border border-rose-800/80 text-rose-300" title={`Missing: ${prereqResult.unmetReasons.join(', ')}`}>
                                <Lock className="w-2.5 h-2.5" />
                                <span>Prereq Missing</span>
                              </span>
                            )}
                          </div>
                          <FolioTooltip
                            title={item.name}
                            prerequisites={prereqResult.prerequisiteText}
                            prerequisiteMet={!isPrereqUnmet}
                            prerequisiteUnmetReasons={prereqResult.unmetReasons}
                            description={item.description}
                            tags={[item.discipline, item.subSkill].filter(Boolean)}
                          >
                            <h4 className={`font-bold text-xs cursor-pointer ${
                              isPrereqUnmet ? 'text-slate-400 hover:text-rose-300' : 'text-slate-100 hover:text-purple-300'
                            }`}>
                              {item.name}
                            </h4>
                          </FolioTooltip>
                        </div>

                        {isInv ? (
                          <div className="flex items-center gap-1.5 font-mono text-[10px]">
                            <span className="text-amber-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                              Take 10: {calc.take10Score}
                            </span>
                            <span className="text-cyan-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 font-bold">
                              +{calc.totalScore}
                            </span>
                          </div>
                        ) : (
                          item.damage && (
                            <span className="text-[10px] font-mono text-amber-300 bg-amber-950/70 px-1.5 py-0.5 rounded border border-amber-800">
                              {item.damage}
                            </span>
                          )
                        )}
                      </div>

                      <p className="text-[11px] text-slate-300 leading-relaxed mt-2 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="grid grid-cols-2 gap-1 text-[10px] font-mono text-slate-400 mt-2 bg-slate-900/60 p-1.5 rounded border border-slate-850">
                        <div>Time: <span className="text-slate-200">{item.time}</span></div>
                        <div>Range: <span className="text-slate-200">{item.range}</span></div>
                        <div>Duration: <span className="text-slate-200">{item.duration}</span></div>
                        <div>Save: <span className="text-amber-300">{item.resistance}</span></div>
                        {isInv && (
                          <div className="col-span-2">
                            Base CR {item.baseDC} ({calc.baseEssenceCost} Essence)
                          </div>
                        )}
                      </div>

                      {/* Cultural Synergies & Keywords */}
                      {((item.recommended_species?.length > 0) ||
                        (item.recommended_factions?.length > 0) ||
                        (item.recommended_origins?.length > 0) ||
                        (item.recommended_occupations?.length > 0) ||
                        item.keywords) && (
                        <div className="flex flex-wrap items-center gap-1 mt-2 pt-2 border-t border-slate-800/80">
                          {item.recommended_species?.map(sp => {
                            const isMatch = charSpecies && sp.toLowerCase().includes(charSpecies);
                            return (
                              <span key={sp} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                {isMatch && '✓ '}Sp: {sp}
                              </span>
                            );
                          })}
                          {item.recommended_factions?.map(fac => {
                            const isMatch = charFaction && fac.toLowerCase().includes(charFaction);
                            return (
                              <span key={fac} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-blue-950/80 border-blue-500 text-blue-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                {isMatch && '✓ '}Fac: {fac}
                              </span>
                            );
                          })}
                          {item.recommended_origins?.map(orig => {
                            const isMatch = charOrigin && orig.toLowerCase().includes(charOrigin);
                            return (
                              <span key={orig} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                {isMatch && '✓ '}Orig: {orig}
                              </span>
                            );
                          })}
                          {item.recommended_occupations?.map(occ => {
                            const isMatch = charOccupation && occ.toLowerCase().includes(charOccupation);
                            return (
                              <span key={occ} className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${isMatch ? 'bg-amber-950/80 border-amber-500 text-amber-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                                {isMatch && '✓ '}Occ: {occ}
                              </span>
                            );
                          })}
                          {item.keywords && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-purple-950/60 border border-purple-800/60 text-purple-300" title={`Directives: ${item.keywords}`}>
                              ✨ {item.keywords}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 mt-2 border-t border-slate-850 flex items-center justify-between">
                      {isInv ? (
                        <button
                          type="button"
                          onClick={() => handleRepurposeToSpecialAbility(item)}
                          className="text-[10px] font-bold text-slate-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                          title="Acquire as an inherent Special Ability"
                        >
                          <Copy size={11} />
                          <span>+ Add as Special Ability</span>
                        </button>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-400">
                          Cost: <strong className="text-amber-300">{item.cp || 5} CP</strong>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          if (isInv) {
                            handleLearnInvocation(item);
                          } else {
                            handleAddSpecialAbility(item);
                          }
                        }}
                        disabled={isKnown}
                        className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          isKnown
                            ? 'bg-slate-900 text-slate-500 border border-slate-800 cursor-default'
                            : isPrereqUnmet
                            ? 'bg-slate-900 text-rose-300 border border-rose-900/60 hover:bg-slate-850'
                            : isInv
                              ? 'bg-purple-950 hover:bg-purple-900 border border-purple-500/60 text-purple-300 shadow-sm'
                              : 'bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/60 text-cyan-300 shadow-sm'
                        }`}
                      >
                        {isKnown ? 'Learned' : isPrereqUnmet ? (isInv ? '+ Learn (Prereq Missing)' : '+ Acquire (Prereq Missing)') : isInv ? '+ Learn Power' : '+ Acquire Ability'}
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

export default MetaphysicsOmnicortexTab;
