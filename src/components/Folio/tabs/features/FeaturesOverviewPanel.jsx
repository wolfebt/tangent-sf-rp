import React from 'react';
import { Sparkles, AlertTriangle, Cpu, Zap, Edit3, Trash2, Search, Award, Layers } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';
import SkillChoiceSelector from '../../shared/SkillChoiceSelector';
import { getEnrichedFeatureData } from '../../../../data/featuresData';
import { getEnrichedTraitData } from '../../../../data/speciesTraitsData';
import { getPillarFeatureRecommendations, PillarMarkerDots } from '../../../../utils/pillarRecommendations.jsx';

export const FeaturesOverviewPanel = ({ augmentationsList, awakenedList, characterData, characterPowers, characterTraits, getAcquisitionBadgeConfig, getTypeBadgeStyle, handleNavigateToSubsystem, handleOpenFeatureDataset, handleOpenTraitDataset, handleRemoveAugmentation, handleRemoveFeature, handleRemoveHindrance, handleRemoveMetaItem, handleRemoveTrait, hindrancesList, isAdmin, isDupMechText, overviewManifestFilter, overviewSearchQuery, pillarFeatureSets, setOverviewManifestFilter, setOverviewSearchQuery, standardFeatures, totalAugmentationsCP, totalHindrancesRefund, totalMetaphysicsCP, totalStandardFeaturesCP, totalTraitsCP }) => {
        const totalAllCount = (
          characterTraits.length + 
          standardFeatures.length + 
          awakenedList.length + 
          characterPowers.length + 
          augmentationsList.length + 
          hindrancesList.length
        );

        const filterQuery = (overviewSearchQuery || '').toLowerCase().trim();

        const filteredTraits = characterTraits.filter(t => {
          if (!filterQuery) return true;
          const name = (t.name || t.title || '').toLowerCase();
          const desc = (t.description || '').toLowerCase();
          return name.includes(filterQuery) || desc.includes(filterQuery);
        });

        const filteredFeatures = standardFeatures.filter(f => {
          if (!filterQuery) return true;
          const name = (f.name || f.title || '').toLowerCase();
          const desc = (f.description || '').toLowerCase();
          const cat = (f.category || f.type || '').toLowerCase();
          return name.includes(filterQuery) || desc.includes(filterQuery) || cat.includes(filterQuery);
        });

        const allMetaItems = [
          ...awakenedList.map(a => ({ ...a, metaSubtype: 'Discipline' })),
          ...characterPowers.map(p => ({ ...p, metaSubtype: p.powerType === 'invocation' ? 'Invocation' : 'Special Ability' }))
        ];

        const filteredMetaItems = allMetaItems.filter(m => {
          if (!filterQuery) return true;
          const name = (m.name || m.title || '').toLowerCase();
          const desc = (m.description || m.body || '').toLowerCase();
          const disc = (m.discipline || '').toLowerCase();
          return name.includes(filterQuery) || desc.includes(filterQuery) || disc.includes(filterQuery);
        });

        const filteredAugs = augmentationsList.filter(a => {
          if (!filterQuery) return true;
          const name = (a.name || a.title || '').toLowerCase();
          const desc = (a.description || a.benefit || '').toLowerCase();
          const loc = (a.location || a.body_location || '').toLowerCase();
          return name.includes(filterQuery) || desc.includes(filterQuery) || loc.includes(filterQuery);
        });

        const filteredHindrances = hindrancesList.filter(h => {
          if (!filterQuery) return true;
          const name = (h.name || h.title || '').toLowerCase();
          const desc = (h.description || '').toLowerCase();
          const type = (h.type || h.category || '').toLowerCase();
          return name.includes(filterQuery) || desc.includes(filterQuery) || type.includes(filterQuery);
        });

        const showTraits = overviewManifestFilter === 'all' || overviewManifestFilter === 'traits';
        const showFeatures = overviewManifestFilter === 'all' || overviewManifestFilter === 'features';
        const showMeta = overviewManifestFilter === 'metaphysics' || (overviewManifestFilter === 'all' && allMetaItems.length > 0);
        const showAugs = overviewManifestFilter === 'augmentations' || (overviewManifestFilter === 'all' && augmentationsList.length > 0);
        const showHindrances = overviewManifestFilter === 'hindrances' || (overviewManifestFilter === 'all' && hindrancesList.length > 0);

        const unspentTraitPools = [];
        if (characterData?.['char-origin'] && (characterData?.originAllocations?.traits || []).length < 2) {
          unspentTraitPools.push(`Origin (${2 - (characterData?.originAllocations?.traits || []).length} Trait)`);
        }
        if (characterData?.['char-occu'] && (characterData?.occuAllocations?.traits || []).length < 2) {
          unspentTraitPools.push(`Occupation (${2 - (characterData?.occuAllocations?.traits || []).length} Trait)`);
        }

        return (
          <div className="space-y-4">
            {unspentTraitPools.length > 0 && (
              <div className="px-3 py-2 rounded-lg bg-amber-950/30 border border-amber-500/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-amber-200 font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Unallocated Identity Trait Pools: <strong>{unspentTraitPools.join(' • ')}</strong></span>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigateToSubsystem('traits', 'features-traits')}
                  className="px-2.5 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 font-mono font-bold text-[10px] uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Allocate Traits &rarr;
                </button>
              </div>
            )}
            {/* Acquired Capabilities Manifest & Filtering Bar */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                    Acquired Capabilities Manifest
                  </h3>
                </div>

                {/* Quick Search */}
                <div className="relative w-full md:w-72">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={overviewSearchQuery}
                    onChange={(e) => setOverviewSearchQuery(e.target.value)}
                    placeholder="Search all persona abilities..."
                    className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-lg pl-9 pr-8 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none"
                  />
                  {overviewSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setOverviewSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                    >
                      &times;
                    </button>
                  )}
                </div>
              </div>

              {/* Subsystem Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setOverviewManifestFilter('all')}
                  className={`px-2.5 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                    overviewManifestFilter === 'all'
                      ? 'bg-cyan-950 border-cyan-500/80 text-cyan-200 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All Aspects ({totalAllCount})
                </button>
                <button
                  type="button"
                  onClick={() => setOverviewManifestFilter('traits')}
                  className={`px-2.5 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                    overviewManifestFilter === 'traits'
                      ? 'bg-emerald-950 border-emerald-500/80 text-emerald-200 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Traits ({characterTraits.length})
                </button>
                <button
                  type="button"
                  onClick={() => setOverviewManifestFilter('features')}
                  className={`px-2.5 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                    overviewManifestFilter === 'features'
                      ? 'bg-cyan-950 border-cyan-500/80 text-cyan-200 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Features ({standardFeatures.length})
                </button>
                <button
                  type="button"
                  onClick={() => setOverviewManifestFilter('metaphysics')}
                  className={`px-2.5 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                    overviewManifestFilter === 'metaphysics'
                      ? 'bg-purple-950 border-purple-500/80 text-purple-200 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Metaphysics ({allMetaItems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setOverviewManifestFilter('augmentations')}
                  className={`px-2.5 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                    overviewManifestFilter === 'augmentations'
                      ? 'bg-amber-950 border-amber-500/80 text-amber-200 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Augmentations ({augmentationsList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setOverviewManifestFilter('hindrances')}
                  className={`px-2.5 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                    overviewManifestFilter === 'hindrances'
                      ? 'bg-rose-950 border-rose-500/80 text-rose-200 shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Hindrances ({hindrancesList.length})
                </button>
              </div>

              {/* Manifest Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
                {/* 1. Column Heritage Traits */}
                {showTraits && (
                  <div className={`bg-slate-900/80 border border-emerald-900/50 rounded-xl p-4 space-y-3 ${overviewManifestFilter === 'traits' ? 'lg:col-span-2' : ''}`}>
                    <div className="flex items-center justify-between border-b border-emerald-950 pb-2">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-emerald-400" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                          Column Heritage Traits ({filteredTraits.length}{filterQuery ? ` of ${characterTraits.length}` : ''})
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400 font-bold">
                        {totalTraitsCP} CP Total
                      </span>
                    </div>

                    {filteredTraits.length === 0 ? (
                      <div className="text-center py-7 px-4 text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg space-y-2">
                        <p>
                          {characterTraits.length === 0
                            ? 'No column traits acquired yet. Browse the Traits tab to select traits from your Species, Origin, Occupation, and Faction columns.'
                            : 'No column traits match your search filter.'}
                        </p>
                        {characterTraits.length === 0 && (
                          <button
                            type="button"
                            onClick={() => handleNavigateToSubsystem('traits', 'features-traits')}
                            className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/70 text-emerald-200 transition-all cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <Award className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Browse Column Traits</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {filteredTraits.map((trait, tIdx) => {
                          const name = trait.name || trait.title || 'Trait';
                          const tier = trait.trait_tier || 'Basic';
                          const costDisplay = trait.cp === 0 ? 'Inherent (0 CP)' : `${trait.cp || 1} CP`;
                          const col = trait.columnCategory || trait.columnSource || 'Heritage';
                          const colColor = col === 'Species' ? 'cyan' : col === 'Origin' ? 'emerald' : col === 'Occupation' ? 'sky' : 'purple';
                          return (
                            <div
                              key={tIdx}
                              data-context-zone="folio"
                              data-context-category="traits"
                              data-context-subcategory="traits"
                              data-context-entity-id={trait.id || trait.name}
                              data-context-entity-type="trait"
                              data-context-entity-title={name}
                              data-context-entity-data={JSON.stringify(getEnrichedTraitData(trait))}
                              className="bg-slate-950/80 border border-slate-800 hover:border-emerald-700/60 rounded-lg p-2.5 flex items-center justify-between gap-3 text-xs transition-colors group"
                            >
                              <div className="space-y-0.5 flex-1 min-w-0">
                                <FolioTooltip
                                  title={name}
                                  badge={`${col} Trait`}
                                  badgeColor={colColor}
                                  description={trait.description || 'Acquired column heritage trait.'}
                                  formula={trait.mechanic ? `[${trait.mechanic.replace(/^\[|\]$/g, '')}]` : undefined}
                                  modifiers={Array.isArray(trait.modifiers) ? trait.modifiers : []}
                                  cost={costDisplay}
                                  tags={[tier, col].filter(Boolean)}
                                  adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenTraitDataset(trait) } : null}
                                  showInfoIcon={true}
                                >
                                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span className="font-bold text-slate-100 hover:text-emerald-300 transition-colors truncate">{name}</span>
                                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800">
                                      {col} &bull; {tier}
                                    </span>
                                  </div>
                                </FolioTooltip>
                                {trait.description && (
                                  <p className="text-[11px] text-slate-300 leading-snug">
                                    {trait.description}
                                  </p>
                                )}
                                {trait.mechanic && !isDupMechText(trait.mechanic, trait.description) && (
                                  <p className="text-[10px] font-mono text-emerald-400/90 leading-snug">
                                    [{trait.mechanic.replace(/^\[|\]$/g, '')}]
                                  </p>
                                )}
                                <SkillChoiceSelector item={trait} itemType="trait" compact />
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-emerald-300 font-bold">
                                  {costDisplay}
                                </span>
                                {isAdmin && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenTraitDataset(trait);
                                    }}
                                    className="text-slate-400 hover:text-emerald-300 text-xs p-1 rounded hover:bg-slate-900 border border-transparent hover:border-emerald-500/50 transition-colors cursor-pointer"
                                    title={`View / Edit ${name} Dataset (Matrix Studio)`}
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveTrait(trait)}
                                  className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                                  title="Remove trait"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 2. Standard Features */}
                {showFeatures && (
                  <div className={`bg-slate-900/80 border border-cyan-900/50 rounded-xl p-4 space-y-3 ${overviewManifestFilter === 'features' ? 'lg:col-span-2' : ''}`}>
                    <div className="flex items-center justify-between border-b border-cyan-950 pb-2">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                          Standard Features ({filteredFeatures.length}{filterQuery ? ` of ${standardFeatures.length}` : ''})
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-cyan-400 font-bold">
                        {totalStandardFeaturesCP} CP Total
                      </span>
                    </div>

                    {filteredFeatures.length === 0 ? (
                      <div className="text-center py-7 px-4 text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg space-y-2">
                        <p>
                          {standardFeatures.length === 0
                            ? 'No standard features acquired yet. Explore the Features tab to view Pillar recommendations and the complete catalog.'
                            : 'No standard features match your search filter.'}
                        </p>
                        {standardFeatures.length === 0 && (
                          <button
                            type="button"
                            onClick={() => handleNavigateToSubsystem('features', 'features-standard')}
                            className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-600/70 text-cyan-200 transition-all cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                            <span>Browse Features Catalog</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {filteredFeatures.map((feat, fIdx) => {
                          const name = feat.name || feat.title || 'Feature';
                          const cat = feat.category || feat.type || 'General';
                          const cp = feat.cp !== undefined ? feat.cp : 3;
                          const featPillars = getPillarFeatureRecommendations(feat, pillarFeatureSets, characterData);
                          return (
                            <div
                              key={fIdx}
                              data-context-zone="folio"
                              data-context-category="features"
                              data-context-subcategory={cat.toLowerCase()}
                              data-context-entity-id={feat.id || feat.name}
                              data-context-entity-type="feature"
                              data-context-entity-title={name}
                              data-context-entity-data={JSON.stringify(getEnrichedFeatureData(feat))}
                              className="bg-slate-950/80 border border-slate-800 hover:border-cyan-700/60 rounded-lg p-2.5 flex items-center justify-between gap-3 text-xs transition-colors group"
                            >
                              <div className="space-y-0.5 flex-1 min-w-0">
                                <FolioTooltip
                                  title={name}
                                  badge={cat}
                                  badgeColor="cyan"
                                  description={feat.description || 'Standard persona feature.'}
                                  formula={feat.mechanic || undefined}
                                  modifiers={Array.isArray(feat.modifiers) ? feat.modifiers : []}
                                  prerequisites={feat.prerequisites || undefined}
                                  cost={`${cp} CP`}
                                  rules={feat.rules || feat.special_rules}
                                  notes={feat.notes}
                                  tags={[
                                    cat, 
                                    getAcquisitionBadgeConfig(feat)?.label ? `Model: ${getAcquisitionBadgeConfig(feat).label}` : null,
                                    feat.is_ranked ? `Rank ${feat.rank || 1}` : null
                                  ].filter(Boolean)}
                                  adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenFeatureDataset(feat) } : null}
                                  showInfoIcon={true}
                                >
                                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span className="font-bold text-slate-100 hover:text-cyan-300 transition-colors truncate">{name}</span>
                                    <PillarMarkerDots recommendations={featPillars} />
                                    <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono uppercase border ${getTypeBadgeStyle(cat)}`}>
                                      {cat}
                                    </span>
                                    {(() => {
                                      const acqCfg = getAcquisitionBadgeConfig(feat);
                                      return (
                                        <span 
                                          className={`px-1.5 py-0.2 rounded text-[9px] font-mono uppercase border shrink-0 ${acqCfg.badgeClass}`}
                                          title={acqCfg.title}
                                        >
                                          {acqCfg.label}
                                        </span>
                                      );
                                    })()}
                                  </div>
                                </FolioTooltip>
                                <SkillChoiceSelector item={feat} itemType="feature" compact />
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-300 font-bold">
                                  {cp} CP
                                </span>
                                {isAdmin && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenFeatureDataset(feat);
                                    }}
                                    className="text-slate-400 hover:text-cyan-300 text-xs p-1 rounded hover:bg-slate-900 border border-transparent hover:border-cyan-500/50 transition-colors cursor-pointer"
                                    title={`View / Edit ${name} Dataset (Matrix Studio)`}
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveFeature(feat)}
                                  className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                                  title="Remove feature"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Metaphysics / Awakened Manifest */}
                {showMeta && (
                  <div className={`bg-slate-900/80 border border-purple-900/50 rounded-xl p-4 space-y-3 ${overviewManifestFilter === 'metaphysics' ? 'lg:col-span-2' : ''}`}>
                    <div className="flex items-center justify-between border-b border-purple-950 pb-2">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-purple-400" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                          Metaphysics &amp; Awakened ({filteredMetaItems.length}{filterQuery ? ` of ${allMetaItems.length}` : ''})
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-purple-400 font-bold">
                        {totalMetaphysicsCP} CP Total
                      </span>
                    </div>

                    {filteredMetaItems.length === 0 ? (
                      <div className="text-center py-7 px-4 text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg space-y-2">
                        <p>
                          {allMetaItems.length === 0
                            ? 'No awakened disciplines or metaphysics invocations acquired yet.'
                            : 'No metaphysics items match your search filter.'}
                        </p>
                        {allMetaItems.length === 0 && (
                          <button
                            type="button"
                            onClick={() => handleNavigateToSubsystem('metaphysics', 'features-metaphysics')}
                            className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-purple-950/80 hover:bg-purple-900 border border-purple-600/70 text-purple-200 transition-all cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <Zap className="w-3.5 h-3.5 text-purple-400" />
                            <span>Manage Metaphysics</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {filteredMetaItems.map((meta, mIdx) => {
                          const name = meta.name || meta.title || 'Power';
                          const cp = meta.cp !== undefined ? meta.cp : (meta.metaSubtype === 'Discipline' ? 3 : 1);
                          const disc = meta.discipline || meta.category || meta.metaSubtype || 'Metaphysics';
                          const isInv = meta.powerType === 'invocation';
                          const rank = meta.rank ? `Lvl ${meta.rank}` : null;
                          return (
                            <div
                              key={mIdx}
                              className="bg-slate-950/80 border border-slate-800 hover:border-purple-700/60 rounded-lg p-2.5 flex items-center justify-between gap-3 text-xs transition-colors group"
                            >
                              <div className="space-y-0.5 flex-1 min-w-0">
                                <FolioTooltip
                                  title={name}
                                  badge={meta.metaSubtype || 'Metaphysics'}
                                  badgeColor="purple"
                                  description={meta.description || meta.body || 'Awakened metaphysical discipline or power.'}
                                  cost={`${cp} CP`}
                                  tags={[disc, rank].filter(Boolean)}
                                  showInfoIcon={true}
                                >
                                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span className="font-bold text-slate-100 hover:text-purple-300 transition-colors truncate">{name}</span>
                                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-purple-950 text-purple-300 border border-purple-800">
                                      {disc} {rank ? `• ${rank}` : ''}
                                    </span>
                                  </div>
                                </FolioTooltip>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-purple-300 font-bold">
                                  {isInv && rank ? rank : `${cp} CP`}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveMetaItem(meta)}
                                  className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                                  title="Remove power"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 4. Augmentations Manifest */}
                {showAugs && (
                  <div className={`bg-slate-900/80 border border-amber-900/50 rounded-xl p-4 space-y-3 ${overviewManifestFilter === 'augmentations' ? 'lg:col-span-2' : ''}`}>
                    <div className="flex items-center justify-between border-b border-amber-950 pb-2">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-4 h-4 text-amber-400" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                          Installed Augmentations ({filteredAugs.length}{filterQuery ? ` of ${augmentationsList.length}` : ''})
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-amber-400 font-bold">
                        {totalAugmentationsCP} CP Total
                      </span>
                    </div>

                    {filteredAugs.length === 0 ? (
                      <div className="text-center py-7 px-4 text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg space-y-2">
                        <p>
                          {augmentationsList.length === 0
                            ? 'No cybernetic, bionic or physical augmentations installed yet.'
                            : 'No augmentations match your search filter.'}
                        </p>
                        {augmentationsList.length === 0 && (
                          <button
                            type="button"
                            onClick={() => handleNavigateToSubsystem('augmentations', 'features-augmentations')}
                            className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-amber-950/80 hover:bg-amber-900 border border-amber-600/70 text-amber-200 transition-all cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <Cpu className="w-3.5 h-3.5 text-amber-400" />
                            <span>Manage Augmentations</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {filteredAugs.map((aug, aIdx) => {
                          const name = aug.name || aug.title || 'Augmentation';
                          const cp = aug.cp !== undefined ? aug.cp : 2;
                          const loc = aug.location || aug.body_location || 'Internal';
                          return (
                            <div
                              key={aIdx}
                              className="bg-slate-950/80 border border-slate-800 hover:border-amber-700/60 rounded-lg p-2.5 flex items-center justify-between gap-3 text-xs transition-colors group"
                            >
                              <div className="space-y-0.5 flex-1 min-w-0">
                                <FolioTooltip
                                  title={name}
                                  badge="Augmentation"
                                  badgeColor="amber"
                                  description={aug.description || aug.benefit || 'Cybernetic or biological alteration.'}
                                  cost={`${cp} CP`}
                                  tags={[loc].filter(Boolean)}
                                  showInfoIcon={true}
                                >
                                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span className="font-bold text-slate-100 hover:text-amber-300 transition-colors truncate">{name}</span>
                                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-amber-950 text-amber-300 border border-amber-800">
                                      {loc}
                                    </span>
                                  </div>
                                </FolioTooltip>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-bold">
                                  {cp} CP
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveAugmentation(aug)}
                                  className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                                  title="Remove augmentation"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Hindrances & Flaws Manifest */}
                {showHindrances && (
                  <div className={`bg-slate-900/80 border border-rose-900/50 rounded-xl p-4 space-y-3 ${overviewManifestFilter === 'hindrances' ? 'lg:col-span-2' : ''}`}>
                    <div className="flex items-center justify-between border-b border-rose-950 pb-2">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-400" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300">
                          Hindrances &amp; Flaws ({filteredHindrances.length}{filterQuery ? ` of ${hindrancesList.length}` : ''})
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-400 font-bold">
                        {totalHindrancesRefund > 0 ? `-${totalHindrancesRefund} CP Refund` : '0 CP'}
                      </span>
                    </div>

                    {filteredHindrances.length === 0 ? (
                      <div className="text-center py-7 px-4 text-xs text-slate-500 border border-dashed border-slate-800 rounded-lg space-y-2">
                        <p>
                          {hindrancesList.length === 0
                            ? 'No hindrances or physiological flaws acquired on this persona.'
                            : 'No hindrances match your search filter.'}
                        </p>
                        {hindrancesList.length === 0 && (
                          <button
                            type="button"
                            onClick={() => handleNavigateToSubsystem('hindrances', 'features-hindrances')}
                            className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-rose-950/80 hover:bg-rose-900 border border-rose-600/70 text-rose-200 transition-all cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                            <span>Manage Hindrances</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {filteredHindrances.map((hind, hIdx) => {
                          const name = hind.name || hind.title || 'Hindrance';
                          const cp = hind.cp !== undefined ? hind.cp : 3;
                          const cat = hind.type || hind.category || 'Flaw';
                          return (
                            <div
                              key={hIdx}
                              className="bg-slate-950/80 border border-slate-800 hover:border-rose-700/60 rounded-lg p-2.5 flex items-center justify-between gap-3 text-xs transition-colors group"
                            >
                              <div className="space-y-0.5 flex-1 min-w-0">
                                <FolioTooltip
                                  title={name}
                                  badge={cat}
                                  badgeColor="rose"
                                  description={hind.description || 'Persona flaw, handicap or obligation.'}
                                  cost={`-${cp} CP`}
                                  tags={[cat].filter(Boolean)}
                                  showInfoIcon={true}
                                >
                                  <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                    <span className="font-bold text-slate-100 hover:text-rose-300 transition-colors truncate">{name}</span>
                                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-rose-950 text-rose-300 border border-rose-800">
                                      {cat}
                                    </span>
                                  </div>
                                </FolioTooltip>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-300 font-bold">
                                  -{cp} CP
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveHindrance(hind)}
                                  className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                                  title="Remove hindrance"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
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
          </div>
        );
      };

export default FeaturesOverviewPanel;
