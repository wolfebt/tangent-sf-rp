import React from 'react';
import { Plus, Edit3, Trash2, Check, Lock } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';
import SkillChoiceSelector from '../../shared/SkillChoiceSelector';
import { showToast } from '../../../../context/ToastContext';
import { checkPrerequisite, fulfillItemPrerequisites } from '../../../../utils/prerequisiteEvaluator';
import { getEnrichedTraitData } from '../../../../data/speciesTraitsData';
import { getCanonicalTraitCost, formatGrantedCost } from '../../../../engines/tangentEntityEngines';

export const FeaturesTraitsPanel = ({ characterData, characterTraits, columnAvailableTraits, columnsData, handleAddItem, handleOpenTraitDataset, handleRemoveTrait, isAdmin, isDupMechText, isTraitAcquired, onNavigate, setTraitsColumnTab, totalTraitsCP, traitsColumnTab, updateField }) => (
  <div className="space-y-5">
          {/* Acquired Column Heritage Traits Bar */}
          {characterTraits.length > 0 && (
            <div className="bg-slate-900/80 border border-emerald-900/50 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between border-b border-emerald-950 pb-1.5">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Acquired Heritage Traits ({characterTraits.length})</span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">
                  {totalTraitsCP} CP Total
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {characterTraits.map((t, tIdx) => {
                  const tName = t.name || t.title || 'Trait';
                  const tierCost = getCanonicalTraitCost(t);
                  const tCost = (t.isInherent || t.cp === 0) ? formatGrantedCost(0, tierCost, 'CP') : `${t.cp || tierCost} CP`;
                  const tCol = t.columnCategory || t.columnSource || 'Heritage';
                  const tColor = tCol === 'Species' ? 'cyan' : tCol === 'Origin' ? 'emerald' : tCol === 'Occupation' ? 'sky' : tCol === 'Archetype' ? 'amber' : 'purple';
                  return (
                    <div
                      key={`acq_t_${tIdx}`}
                      data-context-zone="folio"
                      data-context-category="traits"
                      data-context-subcategory="traits"
                      data-context-entity-id={t.id || t.name}
                      data-context-entity-type="trait"
                      data-context-entity-title={tName}
                      data-context-entity-data={JSON.stringify(getEnrichedTraitData(t))}
                      className="p-2 rounded-lg border border-emerald-900/40 bg-slate-950/80 flex flex-col justify-between gap-1.5 text-xs hover:border-emerald-700/60 transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          <FolioTooltip
                            title={tName}
                            badge={`${tCol} Trait`}
                            badgeColor={tColor}
                            description={t.description || 'Acquired column heritage trait.'}
                            formula={t.mechanic ? `[${t.mechanic.replace(/^\[|\]$/g, '')}]` : undefined}
                            modifiers={Array.isArray(t.modifiers) ? t.modifiers : []}
                            cost={tCost}
                            tags={[t.trait_tier || 'Basic', tCol].filter(Boolean)}
                            adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenTraitDataset(t, t.sourceIndex ?? tIdx) } : null}
                            showInfoIcon={true}
                          >
                            <h5 className="font-bold text-xs text-slate-100 truncate hover:text-emerald-300 transition-colors">
                              {tName}
                            </h5>
                          </FolioTooltip>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[9.5px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                            {tCost}
                          </span>
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenTraitDataset(t, t.sourceIndex ?? tIdx);
                              }}
                              className="text-slate-400 hover:text-emerald-300 text-xs p-1 rounded hover:bg-slate-900 border border-transparent hover:border-emerald-500/50 transition-colors cursor-pointer"
                              title={`View / Edit ${tName} Dataset (Matrix Studio)`}
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveTrait(t)}
                            className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                            title="Remove trait"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {t.description && (
                        <p className="text-[11px] text-slate-300 leading-snug">
                          {t.description}
                        </p>
                      )}
                      {t.mechanic && !isDupMechText(t.mechanic, t.description) && (
                        <p className="text-[10px] font-mono text-emerald-400/90 leading-snug">
                          [{t.mechanic.replace(/^\[|\]$/g, '')}]
                        </p>
                      )}

                      <SkillChoiceSelector item={t} itemType="trait" compact />

                      {t.package_traits && t.package_traits.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-900">
                          {t.package_traits.map((sub, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-emerald-900/50 text-[8.5px] font-mono text-emerald-300/90"
                              title={sub.mechanic || sub.name}
                            >
                              {sub.name} <span className="text-emerald-500/70">[{sub.cp || sub.bp} CP]</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Column Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'species', label: `Species: ${columnsData.species.name || 'Not Chosen'}` },
              { id: 'archetype', label: `Archetype: ${columnsData.archetype?.name || 'Not Chosen'}` },
              { id: 'origin', label: `Origin: ${columnsData.origin.name || 'Not Chosen'}` },
              { id: 'occupation', label: `Occupation: ${columnsData.occupation.name || 'Not Chosen'}` },
              { id: 'faction', label: `Faction: ${columnsData.faction.name || 'Not Chosen'}` },
              { id: 'ALL', label: 'All Columns' }
            ].map(col => (
              <button
                key={col.id}
                type="button"
                onClick={() => setTraitsColumnTab(col.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap transition-all cursor-pointer ${
                  traitsColumnTab === col.id
                    ? 'bg-emerald-950 border border-emerald-400 text-emerald-200 shadow-sm'
                    : 'bg-slate-950/80 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {col.label}
              </button>
            ))}
          </div>

          {/* 4 Column Panels */}
          <div className="space-y-6">
            
            {/* 1. SPECIES COLUMN */}
            {(traitsColumnTab === 'ALL' || traitsColumnTab === 'species') && (
              <div className="bg-slate-900/70 border border-cyan-900/60 rounded-xl p-4 space-y-3.5">
                <div className="flex items-center justify-between border-b border-cyan-950 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      Species Column: {columnsData.species.name || 'No Species Selected'}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {columnAvailableTraits.species.length} Available Choices
                  </span>
                </div>

                {!columnsData.species.name ? (
                  <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg flex items-center justify-between gap-2">
                    <span>No Species selected in Identity. Choose a Species to unlock its specific traits.</span>
                    {onNavigate && (
                      <button type="button" onClick={() => onNavigate('identity')} className="px-2 py-1 rounded bg-cyan-950 border border-cyan-600 text-cyan-300 font-bold hover:text-white cursor-pointer">
                        Go to Identity
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {columnAvailableTraits.species.map((trait, idx) => {
                      const acquired = isTraitAcquired(trait.name || trait.id);
                      const rawTierCost = getCanonicalTraitCost(trait);
                      const traitCp = trait.isInherent ? 0 : rawTierCost;
                      const costDisplay = trait.isInherent ? formatGrantedCost(0, rawTierCost, 'CP') : `${traitCp} CP`;
                      const prereqResult = checkPrerequisite(trait, characterData, 'features');
                      const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                      return (
                        <div
                          key={`${trait.id || trait.name}_${idx}`}
                          data-context-zone="folio"
                          data-context-category="traits"
                          data-context-subcategory="traits"
                          data-context-entity-id={trait.id || trait.name}
                          data-context-entity-type="trait"
                          data-context-entity-title={trait.name}
                          data-context-entity-data={JSON.stringify(getEnrichedTraitData(trait))}
                          className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between gap-1.5 transition-all group ${
                            acquired
                              ? 'bg-cyan-950/20 border-cyan-500/50 shadow-sm'
                              : isPrereqUnmet
                              ? 'bg-slate-950/40 border-slate-800/80 opacity-50 grayscale contrast-75 cursor-not-allowed'
                              : 'bg-slate-950/80 border-slate-800 hover:border-cyan-700/60'
                          }`}
                        >
                          {/* Line 1: Complete Name + Tooltip Info */}
                          <div className="flex items-center justify-between gap-2 min-w-0">
                            <FolioTooltip
                              title={trait.name}
                              badge={trait.trait_type || 'Species Trait'}
                              badgeColor="cyan"
                              description={trait.description || 'Species heritage trait.'}
                              formula={trait.mechanic ? `[${trait.mechanic.replace(/^\[|\]$/g, '')}]` : undefined}
                              modifiers={Array.isArray(trait.modifiers) ? trait.modifiers : []}
                              prerequisites={prereqResult.prerequisiteText}
                              prerequisiteMet={!isPrereqUnmet}
                              prerequisiteUnmetReasons={prereqResult.unmetReasons}
                              cost={costDisplay}
                              tags={[trait.trait_tier || 'Basic', trait.sourceDetail || 'Species Trait'].filter(Boolean)}
                              adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenTraitDataset(trait) } : null}
                              showInfoIcon={true}
                            >
                              <h5 className="font-bold text-slate-100 text-xs group-hover:text-cyan-300 transition-colors">
                                {trait.name}
                              </h5>
                            </FolioTooltip>
                          </div>

                          {trait.description && (
                            <p className="text-[11px] text-slate-300 leading-snug">
                              {trait.description}
                            </p>
                          )}
                          {trait.mechanic && !isDupMechText(trait.mechanic, trait.description) && (
                            <p className="text-[10px] font-mono text-cyan-300/90 leading-snug">
                              [{trait.mechanic.replace(/^\[|\]$/g, '')}]
                            </p>
                          )}

                          {acquired && <SkillChoiceSelector item={trait} itemType="trait" compact />}

                          {/* Packaged Sublist Pills */}
                          {trait.package_traits && trait.package_traits.length > 0 && (
                            <div className="flex flex-wrap gap-1 py-0.5">
                              {trait.package_traits.map((sub, sIdx) => (
                                <span
                                  key={sIdx}
                                  className="px-1.5 py-0.5 rounded bg-slate-900/90 border border-cyan-900/50 text-[8.5px] font-mono text-cyan-300 flex items-center gap-1"
                                  title={sub.mechanic || sub.name}
                                >
                                  <span>{sub.name}</span>
                                  <span className="text-[8px] text-cyan-400/70">[{sub.cp || sub.bp} CP]</span>
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Line 2: Tier / Notes & Controls */}
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                            <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                              <span className="text-[9px] font-mono text-slate-400 uppercase shrink-0">
                                {trait.trait_tier || 'Basic'}
                              </span>
                              {trait.sourceDetail && (
                                <span className="text-[10px] font-sans text-slate-500 italic truncate" title={trait.sourceDetail}>
                                  {trait.sourceDetail}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {trait.isInherent ? (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-950/90 border border-cyan-500/40 text-cyan-300 font-mono font-bold uppercase shrink-0">
                                  Inherent
                                </span>
                              ) : (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-950/90 border border-purple-500/40 text-purple-300 font-mono font-bold uppercase shrink-0">
                                  Recommended
                                </span>
                              )}
                              <span className="px-1.5 py-0.5 rounded text-[9.5px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold shrink-0">
                                {costDisplay}
                              </span>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenTraitDataset(trait);
                                  }}
                                  className="p-1 rounded text-slate-400 hover:text-cyan-300 hover:bg-slate-900 border border-transparent hover:border-cyan-500/50 transition-colors cursor-pointer"
                                  title={`View / Edit ${trait.name} Dataset (Matrix Studio)`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {!acquired ? (
                                isPrereqUnmet ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const ok = fulfillItemPrerequisites(trait, characterData, updateField, handleAddItem);
                                      showToast?.({
                                        type: ok ? 'success' : 'warn',
                                        title: ok ? 'Prerequisites Fulfilled' : 'Manual Prerequisite Needed',
                                        text: ok
                                          ? `Applied required attributes/skills for ${trait.name}.`
                                          : `Review unmet prerequisites: ${(prereqResult.unmetReasons || []).join(', ')}`
                                      });
                                    }}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono text-rose-300 bg-rose-950/40 hover:bg-amber-950/70 hover:text-amber-200 border border-rose-800/60 hover:border-amber-500/60 flex items-center gap-1 cursor-pointer transition-colors"
                                    title={`Prerequisite unmet: ${prereqResult.unmetReasons?.join(', ')} — Click to Auto-Fulfill`}
                                  >
                                    <Lock className="w-3 h-3 text-rose-400" />
                                    <span>Auto-Fulfill</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleAddItem('traits', {
                                      id: trait.id || `trait_${Date.now()}`,
                                      name: trait.name,
                                      category: trait.isInherent ? 'Species Inherent' : 'Species Recommended Trait',
                                      trait_type: trait.trait_type || 'Species Trait',
                                      trait_tier: trait.trait_tier || 'Basic',
                                      source: 'species',
                                      columnSource: 'Species',
                                      sourceDetail: trait.sourceDetail || (trait.isInherent ? 'Inherent Species Trait' : 'Recommended Species Trait'),
                                      isInherent: Boolean(trait.isInherent),
                                      cp: trait.isInherent ? 0 : traitCp,
                                      description: trait.description,
                                      mechanic: trait.mechanic,
                                      modifiers: Array.isArray(trait.modifiers) ? trait.modifiers : []
                                    })}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 hover:bg-cyan-900 border border-cyan-600 text-cyan-200 transition-all cursor-pointer flex items-center gap-1"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>+ Add {trait.isInherent ? `(${costDisplay})` : `(${traitCp} CP)`}</span>
                                  </button>
                                )
                              ) : (
                                <div className="flex items-center gap-1">
                                  <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60">
                                    <Check className="w-3 h-3" />
                                    <span>In Folio</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveTrait(trait)}
                                    className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors cursor-pointer"
                                    title="Remove trait"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 2. ORIGIN COLUMN (Primary + Secondary) */}
            {(traitsColumnTab === 'ALL' || traitsColumnTab === 'origin') && (
              <div className="bg-slate-900/70 border border-emerald-900/60 rounded-xl p-4 space-y-3.5">
                <div className="flex items-center justify-between border-b border-emerald-950 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Origin Column: {columnsData.origin.name || 'No Origin Selected'}
                      {columnsData.origin.secName && (
                        <span className="text-slate-400 font-normal lowercase ml-1">
                          (+ secondary: {columnsData.origin.secName})
                        </span>
                      )}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {columnAvailableTraits.origin.length} Available Choices
                  </span>
                </div>

                {!columnsData.origin.name ? (
                  <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg flex items-center justify-between gap-2">
                    <span>No Origin selected in Identity. Choose an Origin to unlock its specific traits.</span>
                    {onNavigate && (
                      <button type="button" onClick={() => onNavigate('identity')} className="px-2 py-1 rounded bg-emerald-950 border border-emerald-600 text-emerald-300 font-bold hover:text-white cursor-pointer">
                        Go to Identity
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {columnAvailableTraits.origin.map((trait, idx) => {
                      const acquired = isTraitAcquired(trait.name || trait.id);
                      const traitCp = getCanonicalTraitCost(trait);
                      const costDisplay = `${traitCp} CP`;
                      const prereqResult = checkPrerequisite(trait, characterData, 'features');
                      const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                      return (
                        <div
                          key={`${trait.id || trait.name}_${idx}`}
                          data-context-zone="folio"
                          data-context-category="traits"
                          data-context-subcategory="traits"
                          data-context-entity-id={trait.id || trait.name}
                          data-context-entity-type="trait"
                          data-context-entity-title={trait.name}
                          data-context-entity-data={JSON.stringify(getEnrichedTraitData(trait))}
                          className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between gap-1.5 transition-all group ${
                            acquired
                              ? 'bg-emerald-950/20 border-emerald-500/50 shadow-sm'
                              : isPrereqUnmet
                              ? 'bg-slate-950/40 border-slate-800/80 opacity-50 grayscale contrast-75 cursor-not-allowed'
                              : 'bg-slate-950/80 border-slate-800 hover:border-emerald-700/60'
                          }`}
                        >
                          {/* Line 1: Complete Name + Tooltip Info */}
                          <div className="flex items-center justify-between gap-2 min-w-0">
                            <FolioTooltip
                              title={trait.name}
                              badge="Origin Trait"
                              badgeColor="emerald"
                              description={trait.description || 'Origin heritage trait.'}
                              formula={trait.mechanic ? `[${trait.mechanic.replace(/^\[|\]$/g, '')}]` : undefined}
                              modifiers={Array.isArray(trait.modifiers) ? trait.modifiers : []}
                              prerequisites={prereqResult.prerequisiteText}
                              prerequisiteMet={!isPrereqUnmet}
                              prerequisiteUnmetReasons={prereqResult.unmetReasons}
                              cost={costDisplay}
                              tags={[trait.trait_tier || 'Basic', trait.sourceDetail || 'Origin Trait'].filter(Boolean)}
                              adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenTraitDataset(trait) } : null}
                              showInfoIcon={true}
                            >
                              <h5 className="font-bold text-slate-100 text-xs group-hover:text-emerald-300 transition-colors">
                                {trait.name}
                              </h5>
                            </FolioTooltip>
                          </div>

                          {trait.description && (
                            <p className="text-[11px] text-slate-300 leading-snug">
                              {trait.description}
                            </p>
                          )}
                          {trait.mechanic && (
                            <p className="text-[10px] font-mono text-emerald-400/90 leading-snug">
                              [{trait.mechanic.replace(/^\[|\]$/g, '')}]
                            </p>
                          )}

                          {acquired && <SkillChoiceSelector item={trait} itemType="trait" compact />}

                          {/* Line 2: Tier / Notes & Controls */}
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                            <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                              <span className="text-[9px] font-mono text-slate-400 uppercase shrink-0">
                                {trait.trait_tier || 'Basic'}
                              </span>
                              {trait.sourceDetail && (
                                <span className="text-[10px] font-sans text-slate-500 italic truncate" title={trait.sourceDetail}>
                                  {trait.sourceDetail}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className="px-1.5 py-0.5 rounded text-[9.5px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold shrink-0">
                                {costDisplay}
                              </span>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenTraitDataset(trait);
                                  }}
                                  className="p-1 rounded text-slate-400 hover:text-emerald-300 hover:bg-slate-900 border border-transparent hover:border-emerald-500/50 transition-colors cursor-pointer"
                                  title={`View / Edit ${trait.name} Dataset (Matrix Studio)`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {!acquired ? (
                                isPrereqUnmet ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const ok = fulfillItemPrerequisites(trait, characterData, updateField, handleAddItem);
                                      showToast?.({
                                        type: ok ? 'success' : 'warn',
                                        title: ok ? 'Prerequisites Fulfilled' : 'Manual Prerequisite Needed',
                                        text: ok
                                          ? `Applied required attributes/skills for ${trait.name}.`
                                          : `Review unmet prerequisites: ${(prereqResult.unmetReasons || []).join(', ')}`
                                      });
                                    }}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono text-rose-300 bg-rose-950/40 hover:bg-amber-950/70 hover:text-amber-200 border border-rose-800/60 hover:border-amber-500/60 flex items-center gap-1 cursor-pointer transition-colors"
                                    title={`Prerequisite unmet: ${prereqResult.unmetReasons?.join(', ')} — Click to Auto-Fulfill`}
                                  >
                                    <Lock className="w-3 h-3 text-rose-400" />
                                    <span>Auto-Fulfill</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleAddItem('traits', {
                                      id: trait.id || `trait_${Date.now()}`,
                                      name: trait.name,
                                      category: 'traits',
                                      trait_type: 'Origin Trait',
                                      trait_tier: trait.trait_tier || 'Basic',
                                      source: 'origin',
                                      columnSource: 'Origin',
                                      sourceDetail: trait.sourceDetail || 'Origin Trait',
                                      cp: traitCp,
                                      description: trait.description,
                                      mechanic: trait.mechanic,
                                      modifiers: Array.isArray(trait.modifiers) ? trait.modifiers : []
                                    })}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-950 hover:bg-emerald-900 border border-emerald-600 text-emerald-200 transition-all cursor-pointer flex items-center gap-1"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>+ Add ({traitCp} CP)</span>
                                  </button>
                                )
                              ) : (
                                <div className="flex items-center gap-1">
                                  <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60">
                                    <Check className="w-3 h-3" />
                                    <span>In Folio</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveTrait(trait)}
                                    className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors cursor-pointer"
                                    title="Remove trait"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 3. OCCUPATION COLUMN (Primary + Secondary) */}
            {(traitsColumnTab === 'ALL' || traitsColumnTab === 'occupation') && (
              <div className="bg-slate-900/70 border border-sky-900/60 rounded-xl p-4 space-y-3.5">
                <div className="flex items-center justify-between border-b border-sky-950 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                      Occupation Column: {columnsData.occupation.name || 'No Occupation Selected'}
                      {columnsData.occupation.secName && (
                        <span className="text-slate-400 font-normal lowercase ml-1">
                          (+ secondary: {columnsData.occupation.secName})
                        </span>
                      )}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {columnAvailableTraits.occupation.length} Available Choices
                  </span>
                </div>

                {!columnsData.occupation.name ? (
                  <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg flex items-center justify-between gap-2">
                    <span>No Occupation selected in Identity. Choose an Occupation to unlock its specific traits.</span>
                    {onNavigate && (
                      <button type="button" onClick={() => onNavigate('identity')} className="px-2 py-1 rounded bg-sky-950 border border-sky-600 text-sky-300 font-bold hover:text-white cursor-pointer">
                        Go to Identity
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {columnAvailableTraits.occupation.map((trait, idx) => {
                      const acquired = isTraitAcquired(trait.name || trait.id);
                      const traitCp = getCanonicalTraitCost(trait);
                      const costDisplay = `${traitCp} CP`;
                      const prereqResult = checkPrerequisite(trait, characterData, 'features');
                      const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                      return (
                        <div
                          key={`${trait.id || trait.name}_${idx}`}
                          data-context-zone="folio"
                          data-context-category="traits"
                          data-context-subcategory="traits"
                          data-context-entity-id={trait.id || trait.name}
                          data-context-entity-type="trait"
                          data-context-entity-title={trait.name}
                          data-context-entity-data={JSON.stringify(getEnrichedTraitData(trait))}
                          className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between gap-1.5 transition-all group ${
                            acquired
                              ? 'bg-sky-950/20 border-sky-500/50 shadow-sm'
                              : isPrereqUnmet
                              ? 'bg-slate-950/40 border-slate-800/80 opacity-50 grayscale contrast-75 cursor-not-allowed'
                              : 'bg-slate-950/80 border-slate-800 hover:border-sky-700/60'
                          }`}
                        >
                          {/* Line 1: Complete Name + Tooltip Info */}
                          <div className="flex items-center justify-between gap-2 min-w-0">
                            <FolioTooltip
                              title={trait.name}
                              badge="Occupation Trait"
                              badgeColor="sky"
                              description={trait.description || 'Occupation heritage trait.'}
                              formula={trait.mechanic ? `[${trait.mechanic.replace(/^\[|\]$/g, '')}]` : undefined}
                              modifiers={Array.isArray(trait.modifiers) ? trait.modifiers : []}
                              prerequisites={prereqResult.prerequisiteText}
                              prerequisiteMet={!isPrereqUnmet}
                              prerequisiteUnmetReasons={prereqResult.unmetReasons}
                              cost={costDisplay}
                              tags={[trait.trait_tier || 'Basic', trait.sourceDetail || 'Occupation Trait'].filter(Boolean)}
                              adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenTraitDataset(trait) } : null}
                              showInfoIcon={true}
                            >
                              <h5 className="font-bold text-slate-100 text-xs group-hover:text-sky-300 transition-colors">
                                {trait.name}
                              </h5>
                            </FolioTooltip>
                          </div>

                          {trait.description && (
                            <p className="text-[11px] text-slate-300 leading-snug">
                              {trait.description}
                            </p>
                          )}
                          {trait.mechanic && !isDupMechText(trait.mechanic, trait.description) && (
                            <p className="text-[10px] font-mono text-sky-300/90 leading-snug">
                              [{trait.mechanic.replace(/^\[|\]$/g, '')}]
                            </p>
                          )}

                          {acquired && <SkillChoiceSelector item={trait} itemType="trait" compact />}

                          {/* Line 2: Tier / Notes & Controls */}
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                            <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                              <span className="text-[9px] font-mono text-slate-400 uppercase shrink-0">
                                {trait.trait_tier || 'Basic'}
                              </span>
                              {trait.sourceDetail && (
                                <span className="text-[10px] font-sans text-slate-500 italic truncate" title={trait.sourceDetail}>
                                  {trait.sourceDetail}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className="px-1.5 py-0.5 rounded text-[9.5px] font-mono bg-sky-950 text-sky-300 border border-sky-800 font-bold shrink-0">
                                {costDisplay}
                              </span>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenTraitDataset(trait);
                                  }}
                                  className="p-1 rounded text-slate-400 hover:text-sky-300 hover:bg-slate-900 border border-transparent hover:border-sky-500/50 transition-colors cursor-pointer"
                                  title={`View / Edit ${trait.name} Dataset (Matrix Studio)`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {!acquired ? (
                                isPrereqUnmet ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const ok = fulfillItemPrerequisites(trait, characterData, updateField, handleAddItem);
                                      showToast?.({
                                        type: ok ? 'success' : 'warn',
                                        title: ok ? 'Prerequisites Fulfilled' : 'Manual Prerequisite Needed',
                                        text: ok
                                          ? `Applied required attributes/skills for ${trait.name}.`
                                          : `Review unmet prerequisites: ${(prereqResult.unmetReasons || []).join(', ')}`
                                      });
                                    }}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono text-rose-300 bg-rose-950/40 hover:bg-amber-950/70 hover:text-amber-200 border border-rose-800/60 hover:border-amber-500/60 flex items-center gap-1 cursor-pointer transition-colors"
                                    title={`Prerequisite unmet: ${prereqResult.unmetReasons?.join(', ')} — Click to Auto-Fulfill`}
                                  >
                                    <Lock className="w-3 h-3 text-rose-400" />
                                    <span>Auto-Fulfill</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleAddItem('traits', {
                                      id: trait.id || `trait_${Date.now()}`,
                                      name: trait.name,
                                      category: 'traits',
                                      trait_type: 'Occupational Trait',
                                      trait_tier: trait.trait_tier || 'Basic',
                                      source: 'occupation',
                                      columnSource: 'Occupation',
                                      sourceDetail: trait.sourceDetail || 'Occupation Trait',
                                      cp: traitCp,
                                      description: trait.description,
                                      mechanic: trait.mechanic,
                                      modifiers: Array.isArray(trait.modifiers) ? trait.modifiers : []
                                    })}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-sky-950 hover:bg-sky-900 border border-sky-600 text-sky-200 transition-all cursor-pointer flex items-center gap-1"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>+ Add ({traitCp} CP)</span>
                                  </button>
                                )
                              ) : (
                                <div className="flex items-center gap-1">
                                  <span className="text-[10px] font-mono text-sky-400 font-bold flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-950/60 border border-sky-800/60">
                                    <Check className="w-3 h-3" />
                                    <span>In Folio</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveTrait(trait)}
                                    className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors cursor-pointer"
                                    title="Remove trait"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 4. FACTION COLUMN (Primary + Secondary) */}
            {(traitsColumnTab === 'ALL' || traitsColumnTab === 'faction') && (
              <div className="bg-slate-900/70 border border-purple-900/60 rounded-xl p-4 space-y-3.5">
                <div className="flex items-center justify-between border-b border-purple-950 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                      Faction Column: {columnsData.faction.name || 'No Faction Selected'}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {columnAvailableTraits.faction.length} Available Choices
                  </span>
                </div>

                {!columnsData.faction.name ? (
                  <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg flex items-center justify-between gap-2">
                    <span>No Faction selected in Identity. Choose a Faction to unlock its specific traits.</span>
                    {onNavigate && (
                      <button type="button" onClick={() => onNavigate('identity')} className="px-2 py-1 rounded bg-purple-950 border border-purple-600 text-purple-300 font-bold hover:text-white cursor-pointer">
                        Go to Identity
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {columnAvailableTraits.faction.length === 0 ? (
                      <p className="text-xs text-slate-500 col-span-full py-4 text-center italic">
                        No specific traits registered for this faction.
                      </p>
                    ) : (
                      columnAvailableTraits.faction.map((trait, idx) => {
                        const acquired = isTraitAcquired(trait.name || trait.id);
                        const traitCp = getCanonicalTraitCost(trait);
                        const costDisplay = `${traitCp} CP`;
                        const prereqResult = checkPrerequisite(trait, characterData, 'features');
                        const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                        return (
                          <div
                            key={`${trait.id || trait.name}_${idx}`}
                            data-context-zone="folio"
                            data-context-category="traits"
                            data-context-subcategory="traits"
                            data-context-entity-id={trait.id || trait.name}
                            data-context-entity-type="trait"
                            data-context-entity-title={trait.name}
                            data-context-entity-data={JSON.stringify(getEnrichedTraitData(trait))}
                            className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between gap-1.5 transition-all group ${
                              acquired
                                ? 'bg-purple-950/20 border-purple-500/50 shadow-sm'
                                : isPrereqUnmet
                                ? 'bg-slate-950/40 border-slate-800/80 opacity-50 grayscale contrast-75 cursor-not-allowed'
                                : 'bg-slate-950/80 border-slate-800 hover:border-purple-700/60'
                            }`}
                          >
                            {/* Line 1: Complete Name + Tooltip Info */}
                            <div className="flex items-center justify-between gap-2 min-w-0">
                              <FolioTooltip
                                title={trait.name}
                                badge="Faction Trait"
                                badgeColor="purple"
                                description={trait.description || 'Faction heritage trait.'}
                                formula={trait.mechanic ? `[${trait.mechanic.replace(/^\[|\]$/g, '')}]` : undefined}
                                modifiers={Array.isArray(trait.modifiers) ? trait.modifiers : []}
                                prerequisites={prereqResult.prerequisiteText}
                                prerequisiteMet={!isPrereqUnmet}
                                prerequisiteUnmetReasons={prereqResult.unmetReasons}
                                cost={costDisplay}
                                tags={[trait.trait_tier || 'Basic', trait.sourceDetail || 'Faction Trait'].filter(Boolean)}
                                adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenTraitDataset(trait) } : null}
                                showInfoIcon={true}
                              >
                                <h5 className="font-bold text-slate-100 text-xs group-hover:text-purple-300 transition-colors">
                                  {trait.name}
                                </h5>
                              </FolioTooltip>
                            </div>

                            {trait.description && (
                              <p className="text-[11px] text-slate-300 leading-snug">
                                {trait.description}
                              </p>
                            )}
                            {trait.mechanic && !isDupMechText(trait.mechanic, trait.description) && (
                              <p className="text-[10px] font-mono text-purple-300/90 leading-snug">
                                [{trait.mechanic.replace(/^\[|\]$/g, '')}]
                              </p>
                            )}

                            {acquired && <SkillChoiceSelector item={trait} itemType="trait" compact />}

                            {/* Line 2: Tier / Notes & Controls */}
                            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                              <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                                <span className="text-[9px] font-mono text-slate-400 uppercase shrink-0">
                                  {trait.trait_tier || 'Basic'}
                                </span>
                                {trait.sourceDetail && (
                                  <span className="text-[10px] font-sans text-slate-500 italic truncate" title={trait.sourceDetail}>
                                    {trait.sourceDetail}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span className="px-1.5 py-0.5 rounded text-[9.5px] font-mono bg-purple-950 text-purple-300 border border-purple-800 font-bold shrink-0">
                                  {costDisplay}
                                </span>
                                {isAdmin && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenTraitDataset(trait);
                                    }}
                                    className="p-1 rounded text-slate-400 hover:text-purple-300 hover:bg-slate-900 border border-transparent hover:border-purple-500/50 transition-colors cursor-pointer"
                                    title={`View / Edit ${trait.name} Dataset (Matrix Studio)`}
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                {!acquired ? (
                                  isPrereqUnmet ? (
                                    <button
                                      type="button"
                                      disabled
                                      className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-500 bg-slate-900/60 border border-slate-800 flex items-center gap-1 cursor-not-allowed"
                                      title={`Prerequisite unmet: ${prereqResult.unmetReasons?.join(', ')}`}
                                    >
                                      <Lock className="w-3 h-3 text-rose-400" />
                                      <span>Locked</span>
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => handleAddItem('traits', {
                                        id: trait.id || `trait_${Date.now()}`,
                                        name: trait.name,
                                        category: 'traits',
                                        trait_type: 'Faction Trait',
                                        trait_tier: trait.trait_tier || 'Basic',
                                        source: 'faction',
                                        columnSource: 'Faction',
                                        sourceDetail: trait.sourceDetail || 'Faction Trait',
                                        cp: traitCp,
                                        description: trait.description,
                                        mechanic: trait.mechanic,
                                        modifiers: Array.isArray(trait.modifiers) ? trait.modifiers : []
                                      })}
                                      className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-950 hover:bg-purple-900 border border-purple-600 text-purple-200 transition-all cursor-pointer flex items-center gap-1"
                                    >
                                      <Plus className="w-3 h-3" />
                                      <span>+ Add ({traitCp} CP)</span>
                                    </button>
                                  )
                                ) : (
                                  <div className="flex items-center gap-1">
                                    <span className="text-[10px] font-mono text-purple-400 font-bold flex items-center gap-1 px-1.5 py-0.5 rounded bg-purple-950/60 border border-purple-800/60">
                                      <Check className="w-3 h-3" />
                                      <span>In Folio</span>
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveTrait(trait)}
                                      className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors cursor-pointer"
                                      title="Remove trait"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 5. ARCHETYPE COLUMN (1 CP) */}
            {(traitsColumnTab === 'ALL' || traitsColumnTab === 'archetype') && (
              <div className="bg-slate-900/70 border border-amber-900/60 rounded-xl p-4 space-y-3.5">
                <div className="flex items-center justify-between border-b border-amber-950 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Archetype Column: {columnsData.archetype?.name || 'No Archetype Selected'}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {columnAvailableTraits.archetype?.length || 0} Available Choices
                  </span>
                </div>

                {!columnsData.archetype?.name ? (
                  <div className="p-4 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg flex items-center justify-between gap-2">
                    <span>No Archetype selected in Identity. Choose an Archetype to unlock its specific traits.</span>
                    {onNavigate && (
                      <button type="button" onClick={() => onNavigate('identity')} className="px-2 py-1 rounded bg-amber-950 border border-amber-600 text-amber-300 font-bold hover:text-white cursor-pointer">
                        Go to Identity
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {columnAvailableTraits.archetype.map((trait, idx) => {
                      const acquired = isTraitAcquired(trait.name || trait.id);
                      const traitCp = 1;
                      const costDisplay = `1 CP`;
                      const prereqResult = checkPrerequisite(trait, characterData, 'features');
                      const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                      return (
                        <div
                          key={`${trait.id || trait.name}_arch_${idx}`}
                          data-context-zone="folio"
                          data-context-category="traits"
                          data-context-subcategory="traits"
                          data-context-entity-id={trait.id || trait.name}
                          data-context-entity-type="trait"
                          data-context-entity-title={trait.name}
                          data-context-entity-data={JSON.stringify(getEnrichedTraitData(trait))}
                          className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between gap-1.5 transition-all group ${
                            acquired
                              ? 'bg-amber-950/20 border-amber-500/50 shadow-sm'
                              : isPrereqUnmet
                              ? 'bg-slate-950/40 border-slate-800/80 opacity-50 grayscale contrast-75 cursor-not-allowed'
                              : 'bg-slate-950/80 border-slate-800 hover:border-amber-700/60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 min-w-0">
                            <FolioTooltip
                              title={trait.name}
                              badge="Archetype Trait"
                              badgeColor="amber"
                              description={trait.description || 'Archetype trait.'}
                              formula={trait.mechanic ? `[${trait.mechanic.replace(/^\[|\]$/g, '')}]` : undefined}
                              modifiers={Array.isArray(trait.modifiers) ? trait.modifiers : []}
                              prerequisites={prereqResult.prerequisiteText}
                              prerequisiteMet={!isPrereqUnmet}
                              prerequisiteUnmetReasons={prereqResult.unmetReasons}
                              cost={costDisplay}
                              tags={[trait.trait_tier || 'Basic', trait.sourceDetail || 'Archetype Trait'].filter(Boolean)}
                              adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenTraitDataset(trait) } : null}
                              showInfoIcon={true}
                            >
                              <h5 className="font-bold text-slate-100 text-xs group-hover:text-amber-300 transition-colors">
                                {trait.name}
                              </h5>
                            </FolioTooltip>
                          </div>

                          {trait.description && (
                            <p className="text-[11px] text-slate-300 leading-snug">
                              {trait.description}
                            </p>
                          )}
                          {trait.mechanic && !isDupMechText(trait.mechanic, trait.description) && (
                            <p className="text-[10px] font-mono text-amber-300/90 leading-snug">
                              [{trait.mechanic.replace(/^\[|\]$/g, '')}]
                            </p>
                          )}

                          {acquired && <SkillChoiceSelector item={trait} itemType="trait" compact />}

                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                            <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                              <span className="text-[9px] font-mono text-slate-400 uppercase shrink-0">
                                {trait.trait_tier || 'Basic'}
                              </span>
                              {trait.sourceDetail && (
                                <span className="text-[10px] font-sans text-slate-500 italic truncate" title={trait.sourceDetail}>
                                  {trait.sourceDetail}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className="px-1.5 py-0.5 rounded text-[9.5px] font-mono bg-amber-950 text-amber-300 border border-amber-800 font-bold shrink-0">
                                {costDisplay}
                              </span>
                              {isAdmin && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenTraitDataset(trait);
                                  }}
                                  className="p-1 rounded text-slate-400 hover:text-amber-300 hover:bg-slate-900 border border-transparent hover:border-amber-500/50 transition-colors cursor-pointer"
                                  title={`View / Edit ${trait.name} Dataset (Matrix Studio)`}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              {!acquired ? (
                                isPrereqUnmet ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const ok = fulfillItemPrerequisites(trait, characterData, updateField, handleAddItem);
                                      showToast?.({
                                        type: ok ? 'success' : 'warn',
                                        title: ok ? 'Prerequisites Fulfilled' : 'Manual Prerequisite Needed',
                                        text: ok
                                          ? `Applied required attributes/skills for ${trait.name}.`
                                          : `Review unmet prerequisites: ${(prereqResult.unmetReasons || []).join(', ')}`
                                      });
                                    }}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono text-rose-300 bg-rose-950/40 hover:bg-amber-950/70 hover:text-amber-200 border border-rose-800/60 hover:border-amber-500/60 flex items-center gap-1 cursor-pointer transition-colors"
                                    title={`Prerequisite unmet: ${prereqResult.unmetReasons?.join(', ')} — Click to Auto-Fulfill`}
                                  >
                                    <Lock className="w-3 h-3 text-rose-400" />
                                    <span>Auto-Fulfill</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleAddItem('traits', {
                                      id: trait.id || `trait_${Date.now()}`,
                                      name: trait.name,
                                      category: 'traits',
                                      trait_type: 'Archetype Trait',
                                      trait_tier: trait.trait_tier || 'Basic',
                                      source: 'archetype',
                                      columnSource: 'Archetype',
                                      sourceDetail: trait.sourceDetail || 'Archetype Trait',
                                      cp: traitCp,
                                      bp: traitCp,
                                      description: trait.description,
                                      mechanic: trait.mechanic,
                                      modifiers: Array.isArray(trait.modifiers) ? trait.modifiers : []
                                    })}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-950 hover:bg-amber-900 border border-amber-600 text-amber-200 transition-all cursor-pointer flex items-center gap-1"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>+ Add (1 CP)</span>
                                  </button>
                                )
                              ) : (
                                <div className="flex items-center gap-1">
                                  <span className="text-[10px] font-mono text-amber-400 font-bold flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-950/60 border border-amber-800/60">
                                    <Check className="w-3 h-3" />
                                    <span>In Folio</span>
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveTrait(trait)}
                                    className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors cursor-pointer"
                                    title="Remove trait"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
);

export default FeaturesTraitsPanel;
