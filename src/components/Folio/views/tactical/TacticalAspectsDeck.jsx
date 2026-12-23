import React from 'react';
import FolioTooltip from '../../shared/FolioTooltip';
import { Zap, Sparkles, Flame, Cpu, Search, Edit3 } from 'lucide-react';
import { getEnrichedFeatureData } from '../../../../data/featuresData';
import { getEnrichedTraitData } from '../../../../data/speciesTraitsData';
import { getEnrichedInvocationData } from '../../../../data/invocationsData';
import { getEnrichedAugmentationData } from '../../../../data/augmentationsData';

export const TacticalAspectsDeck = ({ aspectCounts, aspectFilter, aspectSearchQuery, augmentationsList, awakenedDisciplines, filteredAspects, handleExecuteTacticalRoll, handleOpenAugmentationDataset, handleOpenFeatureDataset, handleOpenInvocationDataset, handleOpenTraitDataset, invocationsList, isAdmin, pillarTraitsData, setAspectFilter, setAspectSearchQuery }) => (
  <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3 sm:p-4 space-y-3 backdrop-blur-sm shadow-lg">
                  {/* Aspects Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <Sparkles size={15} className="text-amber-400" />
                      <h3 className="text-xs font-mono font-bold uppercase text-slate-200 tracking-wider">
                        Aspects
                      </h3>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-amber-300 font-bold">
                        {aspectCounts.all}
                      </span>
                    </div>

                    <div className="relative w-full sm:w-44">
                      <Search size={11} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        placeholder="Filter aspects..."
                        value={aspectSearchQuery}
                        onChange={(e) => setAspectSearchQuery(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 text-xs pl-7 pr-6 py-1 rounded text-slate-200 outline-none focus:border-cyan-500 font-mono"
                      />
                      {aspectSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setAspectSearchQuery('')}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs cursor-pointer"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Subfeature Filter Pills (Traits, Metaphysics, Augmentations) */}
                  <div className="flex items-center gap-1 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setAspectFilter('all')}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        aspectFilter === 'all'
                          ? 'bg-cyan-950 border border-cyan-500 text-cyan-300'
                          : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      All ({aspectCounts.all})
                    </button>
                    {aspectCounts.traits > 0 && (
                      <button
                        type="button"
                        onClick={() => setAspectFilter('traits')}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 ${
                          aspectFilter === 'traits'
                            ? 'bg-amber-950 border border-amber-500 text-amber-300'
                            : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Sparkles size={10} className="text-amber-400" />
                        <span>Traits ({aspectCounts.traits})</span>
                      </button>
                    )}
                    {aspectCounts.metaphysics > 0 && (
                      <button
                        type="button"
                        onClick={() => setAspectFilter('metaphysics')}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 ${
                          aspectFilter === 'metaphysics'
                            ? 'bg-purple-950 border border-purple-500 text-purple-300'
                            : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Flame size={10} className="text-purple-400" />
                        <span>Metaphysics ({aspectCounts.metaphysics})</span>
                      </button>
                    )}
                    {aspectCounts.augmentations > 0 && (
                      <button
                        type="button"
                        onClick={() => setAspectFilter('augmentations')}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1 ${
                          aspectFilter === 'augmentations'
                            ? 'bg-cyan-950 border border-cyan-500 text-cyan-300'
                            : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Zap size={10} className="text-cyan-400" />
                        <span>Augmentations ({aspectCounts.augmentations})</span>
                      </button>
                    )}
                  </div>

                  {/* Aspects List - Categorized by 4 Identity Pillars, Metaphysics, and Augmentations (No scrollbar) */}
                  {filteredAspects.length === 0 ? (
                    <div className="p-4 text-center text-xs font-mono text-slate-500 bg-slate-950/40 rounded-lg border border-slate-800/50">
                      {aspectSearchQuery ? `No aspects matching "${aspectSearchQuery}".` : 'No aspects recorded in this category.'}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* 1. Identity Pillar Traits (Species, Occupation, Origin, Faction) */}
                      {(aspectFilter === 'all' || aspectFilter === 'traits') && pillarTraitsData.pillars.map(pillar => {
                        const matchingTraits = pillar.traits.filter(t => {
                          if (!aspectSearchQuery) return true;
                          const q = aspectSearchQuery.toLowerCase();
                          return t.name.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q) || (t.source || '').toLowerCase().includes(q);
                        });

                        if (matchingTraits.length === 0) return null;

                        const grantedCount = matchingTraits.filter(t => t.isGranted).length;
                        const chosenCount = matchingTraits.filter(t => !t.isGranted).length;

                        return (
                          <div key={pillar.id} className="space-y-1.5">
                            {/* Pillar Header (Only displayed if pillar exists and has traits) */}
                            <div className="flex items-center justify-between px-2.5 py-1 bg-slate-950 border border-slate-800/80 rounded-lg">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs">{pillar.icon}</span>
                                <span className="text-[11px] font-mono font-bold text-slate-200 uppercase tracking-wide">
                                  {pillar.title}: <span className="text-amber-400 normal-case">{pillar.pillarName}</span>
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[9px] font-mono">
                                {grantedCount > 0 && (
                                  <span className="text-emerald-400 font-semibold">{grantedCount} Granted</span>
                                )}
                                {grantedCount > 0 && chosenCount > 0 && (
                                  <span className="text-slate-600">•</span>
                                )}
                                {chosenCount > 0 && (
                                  <span className="text-amber-400 font-semibold">{chosenCount} Chosen</span>
                                )}
                              </div>
                            </div>

                            {/* Traits inside this Pillar */}
                            <div className="space-y-1 pl-1">
                              {matchingTraits.map((trait) => {
                                const enrichedTrait = getEnrichedTraitData(trait);
                                return (
                                  <div
                                    key={`${pillar.id}_${trait.id || trait.name}`}
                                    data-context-zone="folio"
                                    data-context-category="traits"
                                    data-context-subcategory="traits"
                                    data-context-entity-id={enrichedTrait.id || trait.name}
                                    data-context-entity-type="trait"
                                    data-context-entity-title={trait.name}
                                    data-context-entity-data={JSON.stringify(enrichedTrait)}
                                    className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-amber-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shadow-sm"
                                  >
                                    <div className="flex items-center gap-2 min-w-0 flex-1">
                                      <FolioTooltip
                                        title={trait.name}
                                        badge={`${pillar.title} • ${trait.isGranted ? 'Granted Innate (0 CP)' : 'Chosen Trait (1 CP)'}`}
                                        badgeColor={trait.isGranted ? 'emerald' : 'amber'}
                                        description={trait.description || 'No description recorded.'}
                                        modifiers={trait.modifiers}
                                        rules={trait.rules}
                                        showInfoIcon={true}
                                        adminAction={isAdmin ? {
                                          label: 'View / Edit Dataset',
                                          onClick: () => handleOpenTraitDataset(trait)
                                        } : null}
                                      >
                                        <div className="flex items-center gap-1.5 min-w-0 cursor-pointer">
                                          <Sparkles size={12} className={trait.isGranted ? 'text-emerald-400 shrink-0' : 'text-amber-400 shrink-0'} />
                                          <span className={`text-xs font-mono font-bold truncate ${
                                            trait.isGranted ? 'text-emerald-200 hover:text-emerald-100' : 'text-amber-200 hover:text-amber-100'
                                          }`}>
                                            {trait.name}
                                          </span>
                                        </div>
                                      </FolioTooltip>
                                    </div>

                                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto flex-wrap">
                                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase border ${
                                      trait.isGranted
                                        ? 'bg-emerald-950/80 border-emerald-700/60 text-emerald-300'
                                        : 'bg-amber-950/80 border-amber-700/60 text-amber-300'
                                    }`}>
                                      {trait.isGranted ? '[Granted]' : '[Chosen]'}
                                    </span>
                                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 uppercase">
                                      {trait.cp === 0 ? '0 CP' : '1 CP'}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                            </div>
                          </div>
                        );
                      })}

                      {/* General Features */}
                      {(aspectFilter === 'all' || aspectFilter === 'traits') && (() => {
                        const matchingGeneral = pillarTraitsData.generalList.filter(t => {
                          if (!aspectSearchQuery) return true;
                          const q = aspectSearchQuery.toLowerCase();
                          return t.name.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q) || (t.source || '').toLowerCase().includes(q);
                        });

                        if (matchingGeneral.length === 0) return null;

                        return (
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between px-2.5 py-1 bg-slate-950 border border-slate-800/80 rounded-lg">
                              <span className="text-[11px] font-mono font-bold text-slate-200 uppercase tracking-wide">
                                ⭐ General Features &amp; Perks ({matchingGeneral.length})
                              </span>
                            </div>
                            <div className="space-y-1 pl-1">
                              {matchingGeneral.map(feat => {
                                const enrichedFeat = getEnrichedFeatureData(feat);
                                return (
                                  <div
                                    key={feat.id || feat.name}
                                    data-context-zone="folio"
                                    data-context-category="features"
                                    data-context-subcategory="features"
                                    data-context-entity-id={enrichedFeat.id || feat.name}
                                    data-context-entity-type="feature"
                                    data-context-entity-title={feat.name}
                                    data-context-entity-data={JSON.stringify(enrichedFeat)}
                                    className="p-2 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-amber-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shadow-sm"
                                  >
                                    <div className="flex items-center gap-2 min-w-0 flex-1">
                                      <FolioTooltip
                                        title={feat.name}
                                        badge={`${feat.category} • ${feat.source}`}
                                        badgeColor="amber"
                                        description={feat.description || 'No description recorded.'}
                                        modifiers={feat.modifiers}
                                        rules={feat.rules}
                                        showInfoIcon={true}
                                        adminAction={isAdmin ? {
                                          label: 'View / Edit Dataset',
                                          onClick: () => handleOpenFeatureDataset(feat)
                                        } : null}
                                      >
                                        <div className="flex items-center gap-1.5 min-w-0 cursor-pointer">
                                          <Sparkles size={12} className="text-amber-400 shrink-0" />
                                          <span className="text-xs font-mono font-bold truncate text-amber-200 hover:text-amber-100">
                                            {feat.name}
                                          </span>
                                        </div>
                                      </FolioTooltip>
                                    </div>
                                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto flex-wrap">
                                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 uppercase">
                                      {feat.source}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                            </div>
                          </div>
                        );
                      })()}

                      {/* 2. Metaphysics Subfeature (Disciplines & Invocations) */}
                      {(aspectFilter === 'all' || aspectFilter === 'metaphysics') && (awakenedDisciplines.length > 0 || invocationsList.length > 0) && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between px-2.5 py-1 bg-purple-950/50 border border-purple-800/60 rounded-lg">
                            <div className="flex items-center gap-1.5">
                              <Flame size={12} className="text-purple-400" />
                              <span className="text-[11px] font-mono font-bold text-purple-200 uppercase tracking-wide">
                                Metaphysics: Awakened Disciplines &amp; Invocations
                              </span>
                            </div>
                            <span className="text-[9px] font-mono text-purple-300">
                              {awakenedDisciplines.length + invocationsList.length} Total
                            </span>
                          </div>

                          <div className="space-y-1 pl-1">
                            {/* Awakened Disciplines */}
                            {awakenedDisciplines
                              .filter(awk => {
                                if (!aspectSearchQuery) return true;
                                const q = aspectSearchQuery.toLowerCase();
                                return (awk.name || '').toLowerCase().includes(q) || (awk.description || '').toLowerCase().includes(q);
                              })
                              .map((awk, idx) => (
                                <div
                                  key={`awk_${idx}`}
                                  className="p-2 rounded-lg bg-purple-950/20 border border-purple-900/60 hover:border-purple-500/50 transition-all flex items-center justify-between gap-2 shadow-sm"
                                >
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <Flame size={12} className="text-purple-400 shrink-0" />
                                    <span className="text-xs font-mono font-bold text-purple-200 truncate">
                                      {awk.name}
                                    </span>
                                  </div>
                                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-purple-950 border border-purple-800/60 text-purple-400 uppercase">
                                    Awakened Domain
                                  </span>
                                </div>
                              ))}

                            {/* Learned Invocations */}
                            {invocationsList
                              .filter(inv => {
                                if (!aspectSearchQuery) return true;
                                const q = aspectSearchQuery.toLowerCase();
                                return inv.name.toLowerCase().includes(q) || (inv.desc || '').toLowerCase().includes(q) || inv.discipline.toLowerCase().includes(q);
                              })
                              .map((inv) => (
                                <div
                                  key={inv.id}
                                  data-context-zone="folio"
                                  data-context-category="invocations"
                                  data-context-subcategory="invocations"
                                  data-context-entity-id={inv.id}
                                  data-context-entity-type="invocation"
                                  data-context-entity-title={inv.name}
                                  data-context-entity-data={JSON.stringify(getEnrichedInvocationData(inv))}
                                  className="p-2 rounded-lg bg-purple-950/20 border border-purple-900/60 hover:border-purple-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shadow-sm"
                                >
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <FolioTooltip
                                      title={inv.name}
                                      badge={`${inv.discipline} • Rank ${inv.rank}`}
                                      badgeColor="purple"
                                      description={inv.desc || `Rank ${inv.rank} invocation. Base target DC ${inv.baseDC}.`}
                                      showInfoIcon={true}
                                      adminAction={isAdmin ? {
                                        label: 'View / Edit Dataset',
                                        onClick: () => handleOpenInvocationDataset(inv)
                                      } : null}
                                    >
                                      <div className="flex items-center gap-1.5 min-w-0 cursor-pointer">
                                        <Flame size={12} className="text-purple-400 shrink-0" />
                                        <span className="text-xs font-mono font-bold text-purple-200 hover:text-purple-100 truncate">
                                          {inv.name}
                                        </span>
                                      </div>
                                    </FolioTooltip>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
                                    <span className="text-[9px] font-mono text-purple-300 bg-purple-950/60 px-1.5 py-0.5 rounded border border-purple-800/40">
                                      DC {inv.baseDC}
                                    </span>
                                    {isAdmin && (
                                      <button
                                        type="button"
                                        onClick={() => handleOpenInvocationDataset(inv)}
                                        className="p-1 rounded bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-purple-300 hover:text-white transition-colors cursor-pointer"
                                        title="View / Edit Invocation Dataset"
                                      >
                                        <Edit3 size={11} />
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => handleExecuteTacticalRoll(`${inv.name} Invocation`, inv.total)}
                                      className="px-2 py-0.5 rounded bg-purple-950 hover:bg-purple-900 border border-purple-600/70 text-purple-200 font-mono font-bold text-[10px] cursor-pointer transition-colors shadow flex items-center gap-1"
                                      title={`Roll Invocation Check: 2d10 + ${inv.total}`}
                                    >
                                      <Zap size={10} className="text-purple-400" />
                                      <span>Cast (+{inv.total})</span>
                                    </button>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}

                      {/* 3. Augmentations Subfeature */}
                      {(aspectFilter === 'all' || aspectFilter === 'augmentations') && augmentationsList.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between px-2.5 py-1 bg-cyan-950/50 border border-cyan-800/60 rounded-lg">
                            <div className="flex items-center gap-1.5">
                              <Cpu size={12} className="text-cyan-400" />
                              <span className="text-[11px] font-mono font-bold text-cyan-200 uppercase tracking-wide">
                                Augmentations &amp; Cyberware
                              </span>
                            </div>
                            <span className="text-[9px] font-mono text-cyan-300">
                              {augmentationsList.length} Installed
                            </span>
                          </div>

                          <div className="space-y-1 pl-1">
                            {augmentationsList
                              .filter(aug => {
                                if (!aspectSearchQuery) return true;
                                const q = aspectSearchQuery.toLowerCase();
                                return (aug.name || '').toLowerCase().includes(q) || (aug.description || aug.desc || '').toLowerCase().includes(q);
                              })
                              .map((aug, idx) => {
                                const enrichedAug = getEnrichedAugmentationData(aug);
                                const augName = enrichedAug.name || aug.name || 'Augmentation';
                                return (
                                <div
                                  key={aug.id || `aug_${idx}`}
                                  data-context-zone="folio"
                                  data-context-category="augmentations"
                                  data-context-subcategory="augmentations"
                                  data-context-entity-id={enrichedAug.id || aug.id || augName}
                                  data-context-entity-type="augmentation"
                                  data-context-entity-title={augName}
                                  data-context-entity-data={JSON.stringify(enrichedAug)}
                                  className="p-2 rounded-lg bg-cyan-950/20 border border-cyan-900/60 hover:border-cyan-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shadow-sm"
                                >
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <FolioTooltip
                                      title={augName}
                                      badge={enrichedAug.augmentation_type || aug.type || 'Chassis Cyberware'}
                                      badgeColor="cyan"
                                      description={enrichedAug.description || aug.description || aug.desc || aug.summary || 'Cybernetic / synthetic enhancement installed.'}
                                      showInfoIcon={true}
                                      adminAction={isAdmin ? {
                                        label: 'View / Edit Dataset',
                                        onClick: () => handleOpenAugmentationDataset(enrichedAug)
                                      } : null}
                                    >
                                      <div className="flex items-center gap-1.5 min-w-0 cursor-pointer">
                                        <Cpu size={12} className="text-cyan-400 shrink-0" />
                                        <span className="text-xs font-mono font-bold text-cyan-200 hover:text-cyan-100 truncate">
                                          {augName}
                                        </span>
                                      </div>
                                    </FolioTooltip>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
                                    {isAdmin && (
                                      <button
                                        type="button"
                                        onClick={() => handleOpenAugmentationDataset(enrichedAug)}
                                        className="p-1 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-700/60 text-cyan-300 hover:text-white transition-colors cursor-pointer"
                                        title="View / Edit Augmentation Dataset (Admin)"
                                      >
                                        <Edit3 size={11} />
                                      </button>
                                    )}
                                    {(enrichedAug.tech_level !== undefined || aug.tl !== undefined) && (
                                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-800/50 text-cyan-300">
                                        TL {enrichedAug.tech_level ?? aug.tl}
                                      </span>
                                    )}
                                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 uppercase">
                                      {enrichedAug.stage || enrichedAug.augmentation_type || aug.type || 'Installed'}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
);

export default TacticalAspectsDeck;
