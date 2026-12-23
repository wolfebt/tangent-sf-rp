import React from 'react';
import { Plus, Edit3, Trash2, Check, Lock, Search, Star, ArrowUpDown } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';
import SkillChoiceSelector from '../../shared/SkillChoiceSelector';
import { showToast } from '../../../../context/ToastContext';
import { checkPrerequisite, fulfillItemPrerequisites } from '../../../../utils/prerequisiteEvaluator';
import { enrichItemWithModifiers } from '../../../../engines/tangentModifierEngine';
import { DEFAULT_FEATURES, getEnrichedFeatureData } from '../../../../data/featuresData';
import { getPillarFeatureRecommendations, PillarMarkerDots, PillarRecommendationLegend } from '../../../../utils/pillarRecommendations.jsx';

export const FeaturesStandardPanel = ({ catalogCategories, catalogCategoryData, catalogCategoryTab, catalogSortOption, characterData, featuresSearchQuery, featuresViewMode, filteredCatalogFeatures, filteredMyFeatures, filteredRecommendedFeatures, getAcquiredFeature, getAcquisitionBadgeConfig, getTypeBadgeStyle, handleAddItem, handleOpenFeatureDataset, handleRemoveFeature, handleUpdateFeatureRank, isAdmin, myFeaturesCategories, myFeaturesCategoryCounts, myFeaturesCategoryTab, myFeaturesSearchQuery, myFeaturesSortOption, onOpenAssetModal, pillarFeatureSets, recommendedCategories, recommendedCategoryCounts, recommendedCategoryTab, recommendedFeatures, recommendedSearchQuery, recommendedSortOption, setCatalogCategoryTab, setCatalogSortOption, setFeaturesSearchQuery, setFeaturesViewMode, setMyFeaturesCategoryTab, setMyFeaturesSearchQuery, setMyFeaturesSortOption, setRecommendedCategoryTab, setRecommendedSearchQuery, setRecommendedSortOption, standardFeatures, updateField }) => (
  <div className="space-y-5">
          {/* MODE A: MY FEATURES (ACQUIRED) */}
          {featuresViewMode === 'my-features' && (
            <div className="space-y-4">
              {standardFeatures.length === 0 ? (
                <div className="p-8 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 text-center space-y-3">
                  <p className="text-xs text-slate-400">
                    No standard features acquired yet on this persona.
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('recommended')}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-amber-950/80 hover:bg-amber-900 border border-amber-500/60 text-amber-200 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      <span>View Pillar Recommended (-1 CP Discount)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('catalog')}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-all cursor-pointer"
                    >
                      Browse Complete Catalog
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Filter & Sort Controls for My Features */}
                  <div className="space-y-2.5">
                    {/* Category Filter Pills - all options visible, wrapped, no sliders */}
                    <div className="flex flex-wrap items-center gap-1.5 w-full">
                      {myFeaturesCategories.map((cat) => {
                        const activeCat = myFeaturesCategoryTab || myFeaturesCategories[0] || 'ALL';
                        const isActive = activeCat === cat;
                        const count = myFeaturesCategoryCounts[cat] || 0;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setMyFeaturesCategoryTab(cat)}
                            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                              isActive
                                ? 'bg-cyan-950 border border-cyan-400 text-cyan-200'
                                : 'bg-slate-950/80 border border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <span>{cat}</span>
                            <span className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                              isActive ? 'bg-cyan-500/30 text-cyan-200' : 'bg-slate-900 text-slate-500'
                            }`}>
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Row down: Sort, View Switcher & Search Controls */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-0.5">
                      {/* Sort Selector */}
                      <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 shrink-0">
                        <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                        <select
                          value={myFeaturesSortOption}
                          onChange={(e) => setMyFeaturesSortOption(e.target.value)}
                          className="bg-transparent text-xs text-slate-300 outline-none cursor-pointer pr-1 font-mono font-medium"
                        >
                          <option value="az" className="bg-slate-950 text-slate-200">Name (A → Z)</option>
                          <option value="za" className="bg-slate-950 text-slate-200">Name (Z → A)</option>
                          <option value="cost_desc" className="bg-slate-950 text-slate-200">CP (High → Low)</option>
                          <option value="cost_asc" className="bg-slate-950 text-slate-200">CP (Low → High)</option>
                          <option value="category" className="bg-slate-950 text-slate-200">Category</option>
                        </select>
                      </div>

                      {/* Segmented Mode Switcher */}
                      <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono shrink-0">
                        <button
                          type="button"
                          onClick={() => setFeaturesViewMode('my-features')}
                          className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                            featuresViewMode === 'my-features'
                              ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/60 shadow-sm'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          My Features ({standardFeatures.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setFeaturesViewMode('recommended')}
                          className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                            featuresViewMode === 'recommended'
                              ? 'bg-amber-950 text-amber-200 border border-amber-500/60 shadow-sm'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Star className="w-3 h-3 text-amber-400" />
                          <span>Recommended ({recommendedFeatures.length})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setFeaturesViewMode('catalog')}
                          className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                            featuresViewMode === 'catalog'
                              ? 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          Complete Catalog ({DEFAULT_FEATURES.length})
                        </button>
                      </div>

                      {/* Search Input */}
                      <div className="relative w-full sm:w-64">
                        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="text"
                          value={myFeaturesSearchQuery}
                          onChange={(e) => setMyFeaturesSearchQuery(e.target.value)}
                          placeholder="Search my features..."
                          className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-lg pl-8 pr-7 py-1 text-xs text-slate-200 placeholder-slate-500 outline-none"
                        />
                        {myFeaturesSearchQuery && (
                          <button
                            type="button"
                            onClick={() => setMyFeaturesSearchQuery('')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                          >
                            &times;
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {filteredMyFeatures.length === 0 ? (
                    <div className="p-8 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 text-center text-xs text-slate-400">
                      No acquired features match your current filter and search criteria.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {filteredMyFeatures.map((rawItem) => {
                        const item = enrichItemWithModifiers(rawItem);
                        const name = typeof item === 'object' ? (item.name || item.title) : item;
                        const featPillars = getPillarFeatureRecommendations(item, pillarFeatureSets, characterData);
                        const cpCost = typeof item === 'object' && item.cp !== undefined ? item.cp : 3;
                        const desc = typeof item === 'object' ? (item.description || item.mechanic || item.summary || '') : '';
                        const featMechanic = typeof item === 'object' ? (item.mechanic || item.mechanics || '') : '';
                        const featModifiers = Array.isArray(item?.modifiers) ? item.modifiers : [];
                        const prereqResult = checkPrerequisite(item, characterData, 'features');
                        const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;
                        const featCategory = typeof item === 'object' ? (item.category || item.type || 'General') : 'General';

                        return (
                          <div
                            key={`${item.sourceList}_${item.sourceIndex}`}
                            data-context-zone="folio"
                            data-context-category="features"
                            data-context-subcategory={featCategory.toLowerCase()}
                            data-context-entity-id={item.id || `feat_${item.sourceIndex}`}
                            data-context-entity-type="feature"
                            data-context-entity-title={name}
                            data-context-entity-data={JSON.stringify(getEnrichedFeatureData(item))}
                            className={`border rounded-lg p-2.5 shadow-sm flex flex-col justify-between gap-1.5 transition-all group relative ${
                              isPrereqUnmet
                                ? 'bg-slate-950/70 border-dashed border-rose-900/60 opacity-75'
                                : 'bg-slate-950/80 border-slate-800 hover:border-cyan-700/60'
                            }`}
                          >
                            {/* Line 1: Complete Name + Pillar Dots + Tooltip Info */}
                            <div className="flex items-center justify-between gap-2 min-w-0">
                              <FolioTooltip
                                title={name}
                                badge={featCategory}
                                badgeColor="cyan"
                                description={desc || 'Persona feature.'}
                                formula={featMechanic || undefined}
                                modifiers={featModifiers}
                                prerequisites={item.prerequisites || undefined}
                                prerequisiteMet={!isPrereqUnmet}
                                prerequisiteUnmetReasons={prereqResult.unmetReasons}
                                cost={`${cpCost * (item.rank || 1)} CP`}
                                rules={item.rules || item.special_rules}
                                notes={item.notes}
                                tags={[
                                  featCategory, 
                                  getAcquisitionBadgeConfig(item)?.label ? `Model: ${getAcquisitionBadgeConfig(item).label}` : null,
                                  item.is_ranked ? `Rank ${item.rank || 1}/${item.max_rank || 5}` : null,
                                  item.modifier_options?.enabled ? `Skill Choice: ${item.modifier_options.mode === 'pair' ? 'Pair' : 'Single'}` : null
                                ].filter(Boolean)}
                                adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenFeatureDataset(item, item.sourceIndex) } : null}
                                showInfoIcon={true}
                              >
                                <div className="flex items-center gap-1.5 min-w-0">
                                  <h4 className="font-bold text-xs text-slate-100 group-hover:text-cyan-300 transition-colors">
                                    {name}
                                  </h4>
                                  <PillarMarkerDots recommendations={featPillars} />
                                </div>
                              </FolioTooltip>

                              {item.is_ranked && (
                                <div className="flex items-center gap-1 bg-slate-900 border border-cyan-800/60 rounded px-1.5 py-0.5 shrink-0" title="Ranked Feature">
                                  <span className="text-[9px] font-mono text-slate-400 font-bold">RK</span>
                                  <span className="text-[10px] font-mono font-bold text-cyan-300">{item.rank || 1}</span>
                                  <div className="flex items-center ml-0.5 border-l border-slate-700 pl-1">
                                    <button
                                      type="button"
                                      disabled={(item.rank || 1) <= 1}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleUpdateFeatureRank(item, (item.rank || 1) - 1);
                                      }}
                                      className="px-0.5 text-[10px] text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                                      title="Decrease rank"
                                    >
                                      -
                                    </button>
                                    <span className="text-slate-600 text-[10px] mx-0.5">/</span>
                                    <button
                                      type="button"
                                      disabled={(item.rank || 1) >= (item.max_rank || 5)}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleUpdateFeatureRank(item, (item.rank || 1) + 1);
                                      }}
                                      className="px-0.5 text-[10px] text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                                      title="Increase rank"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Operator Skill Option Selector Row (When modifier_options enabled or group choice modifier exists) */}
                            <SkillChoiceSelector item={item} itemType="feature" compact />

                            {/* Proactive 1-Click Prerequisite Resolution */}
                            {isPrereqUnmet && (
                              <div className="flex flex-wrap items-center justify-between gap-1.5 px-2 py-1 rounded bg-rose-950/40 border border-rose-800/50 text-[10px] font-mono">
                                <span
                                  className="text-rose-300 flex items-center gap-1 min-w-0 truncate"
                                  title={(prereqResult.unmetReasons || []).join('; ')}
                                >
                                  <Lock className="w-3 h-3 shrink-0 text-rose-400" />
                                  <span className="truncate">Missing Prereq</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const ok = fulfillItemPrerequisites(item, characterData, updateField, handleAddItem);
                                    showToast?.({
                                      type: ok ? 'success' : 'warn',
                                      title: ok ? 'Prerequisites Fulfilled' : 'Manual Prerequisite Needed',
                                      text: ok
                                        ? `Applied required attributes/skills for ${name}.`
                                        : `Could not auto-fulfill all prerequisites for ${name}. Review: ${(prereqResult.unmetReasons || []).join(', ')}`
                                    });
                                  }}
                                  className="px-1.5 py-0.5 rounded bg-amber-950/80 hover:bg-amber-900 border border-amber-500/50 text-amber-200 font-bold flex items-center gap-1 cursor-pointer shrink-0"
                                >
                                  <span>⚡ Auto-Fulfill</span>
                                </button>
                              </div>
                            )}

                            {/* Line 2: Notes / Category & Controls */}
                            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                              <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                                <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase rounded border shrink-0 ${getTypeBadgeStyle(featCategory)}`}>
                                  {featCategory}
                                </span>
                                {(() => {
                                  const acqCfg = getAcquisitionBadgeConfig(item);
                                  return (
                                    <span 
                                      className={`px-1.5 py-0.5 text-[9px] font-mono uppercase rounded border shrink-0 ${acqCfg.badgeClass}`}
                                      title={acqCfg.title}
                                    >
                                      {acqCfg.label}
                                    </span>
                                  );
                                })()}
                                {item.notes && (
                                  <span className="text-[10.5px] font-sans text-slate-400 italic truncate" title={item.notes}>
                                    {item.notes}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-cyan-950 border border-cyan-800 text-cyan-300">
                                  {cpCost * (item.rank || 1)} CP
                                </span>

                                {(isAdmin || onOpenAssetModal) && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleOpenFeatureDataset(item, item.sourceIndex);
                                    }}
                                    className="text-slate-400 hover:text-cyan-300 text-xs p-1 rounded hover:bg-slate-900 border border-transparent hover:border-cyan-500/50 transition-colors cursor-pointer"
                                    title={`View / Edit ${name} Dataset (Matrix Studio)`}
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveFeature(item)}
                                  className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                                  title="Remove feature"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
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
          )}

          {/* MODE B: PILLAR RECOMMENDED FEATURES (-1 CP DISCOUNT) */}
          {featuresViewMode === 'recommended' && (
            <div className="space-y-4">
              <div className="bg-amber-950/20 border border-amber-500/40 rounded-xl p-3.5 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400 shrink-0" />
                  <p className="text-amber-200">
                    Showing <strong>{recommendedFeatures.length} features</strong> recommended by your persona's chosen Species, Occupation, Origin, Faction, or Archetype. Each discounted by <strong>-1 CP</strong> (3 CP &rarr; 2 CP).
                  </p>
                </div>
                <PillarRecommendationLegend />
              </div>

              {/* Filter & Sort Controls for Recommended Features */}
              <div className="space-y-2.5">
                {/* Category Filter Pills - all options visible, wrapped, no sliders */}
                <div className="flex flex-wrap items-center gap-1.5 w-full">
                  {recommendedCategories.map((cat) => {
                    const activeCat = recommendedCategoryTab || recommendedCategories[0] || 'ALL';
                    const isActive = activeCat === cat;
                    const count = recommendedCategoryCounts[cat] || 0;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setRecommendedCategoryTab(cat)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                          isActive
                            ? 'bg-amber-950 border border-amber-400 text-amber-200'
                            : 'bg-slate-950/80 border border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span>{cat}</span>
                        <span className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                          isActive ? 'bg-amber-500/30 text-amber-200' : 'bg-slate-900 text-slate-500'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Row down: Sort, View Switcher & Search Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-0.5">
                  {/* Sort Selector */}
                  <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 shrink-0">
                    <ArrowUpDown className="w-3.5 h-3.5 text-amber-400" />
                    <select
                      value={recommendedSortOption}
                      onChange={(e) => setRecommendedSortOption(e.target.value)}
                      className="bg-transparent text-xs text-slate-300 outline-none cursor-pointer pr-1 font-mono font-medium"
                    >
                      <option value="recommended" className="bg-slate-950 text-slate-200">Recommended Match</option>
                      <option value="discount" className="bg-slate-950 text-slate-200">Discounted First</option>
                      <option value="az" className="bg-slate-950 text-slate-200">Name (A → Z)</option>
                      <option value="za" className="bg-slate-950 text-slate-200">Name (Z → A)</option>
                      <option value="cost_desc" className="bg-slate-950 text-slate-200">CP (High → Low)</option>
                      <option value="cost_asc" className="bg-slate-950 text-slate-200">CP (Low → High)</option>
                    </select>
                  </div>

                  {/* Segmented Mode Switcher */}
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono shrink-0">
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('my-features')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        featuresViewMode === 'my-features'
                          ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/60 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      My Features ({standardFeatures.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('recommended')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        featuresViewMode === 'recommended'
                          ? 'bg-amber-950 text-amber-200 border border-amber-500/60 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Star className="w-3 h-3 text-amber-400" />
                      <span>Recommended ({recommendedFeatures.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('catalog')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        featuresViewMode === 'catalog'
                          ? 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Complete Catalog ({DEFAULT_FEATURES.length})
                    </button>
                  </div>

                  {/* Search Input */}
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={recommendedSearchQuery}
                      onChange={(e) => setRecommendedSearchQuery(e.target.value)}
                      placeholder="Search recommended..."
                      className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-lg pl-8 pr-7 py-1 text-xs text-slate-200 placeholder-slate-500 outline-none"
                    />
                    {recommendedSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setRecommendedSearchQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                      >
                        &times;
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {filteredRecommendedFeatures.length === 0 ? (
                <div className="p-8 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 text-center text-xs text-slate-400">
                  No recommended features match your current filter and search criteria.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredRecommendedFeatures.map((feat) => {
                  const acquired = feat.isAcquired;
                  const discountInfo = feat.discountInfo;
                  const recs = feat.recommendingPillars;
                  const featCategory = feat.category || feat.type || 'General';
                  const prereqResult = checkPrerequisite(feat, characterData, 'features');
                  const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

                  return (
                    <div
                      key={feat.id}
                      data-context-zone="folio"
                      data-context-category="features"
                      data-context-subcategory={featCategory.toLowerCase()}
                      data-context-entity-id={feat.id}
                      data-context-entity-type="feature"
                      data-context-entity-title={feat.name}
                      data-context-entity-data={JSON.stringify(getEnrichedFeatureData(feat))}
                      className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between gap-1.5 transition-all group ${
                        acquired
                          ? 'bg-cyan-950/20 border-cyan-500/40 shadow-sm'
                          : isPrereqUnmet
                          ? 'bg-slate-950/40 border-slate-800/80 opacity-50 grayscale contrast-75 cursor-not-allowed'
                          : 'bg-slate-950/80 border-amber-900/40 hover:border-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.08)]'
                      }`}
                    >
                      {/* Line 1: Complete Name + Pillar Dots + Tooltip Info */}
                      <div className="flex items-center justify-between gap-2 min-w-0">
                        <FolioTooltip
                          title={feat.name}
                          badge={featCategory}
                          badgeColor="amber"
                          description={feat.description || 'Pillar recommended feature.'}
                          formula={feat.mechanic || undefined}
                          modifiers={Array.isArray(feat.modifiers) ? feat.modifiers : []}
                          prerequisites={prereqResult.prerequisiteText}
                          prerequisiteMet={!isPrereqUnmet}
                          prerequisiteUnmetReasons={prereqResult.unmetReasons}
                          cost={`${discountInfo.finalCost} CP (Base: ${discountInfo.baseCost || 3} CP, -${discountInfo.totalDiscount || 1} CP Discount)`}
                          rules={feat.rules || feat.special_rules}
                          notes={feat.notes}
                          tags={[
                            featCategory, 
                            getAcquisitionBadgeConfig(feat)?.label ? `Model: ${getAcquisitionBadgeConfig(feat).label}` : null,
                            (feat.modifier_options?.enabled || (Array.isArray(feat.modifiers) && feat.modifiers.some(m => m.mode === 'group_choice')))
                              ? (feat.modifier_options?.mode === 'group_pool' || feat.modifiers?.some(m => m.mode === 'group_choice')
                                  ? `Skill Pool: ${feat.modifier_options?.group_label || feat.modifiers?.find(m => m.mode === 'group_choice')?.target || 'Group'} (Pick up to ${feat.modifier_options?.max_skills || feat.modifiers?.find(m => m.mode === 'group_choice')?.max_choices || 2} at +${feat.modifier_options?.value || feat.modifiers?.find(m => m.mode === 'group_choice')?.value || 2})`
                                  : `Skill Choice: ${feat.modifier_options?.mode === 'pair' ? 'Pairs' : 'Single'} (${(feat.modifier_options?.options || []).length} Options)`)
                              : null,
                            ...recs.map(p => `${p.name}: ${p.detail}`)
                          ].filter(Boolean)}
                          adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenFeatureDataset(feat) } : null}
                          showInfoIcon={true}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <h5 className="font-bold text-xs text-slate-100 group-hover:text-amber-300 transition-colors">
                              {feat.name}
                            </h5>
                            <PillarMarkerDots recommendations={recs} />
                          </div>
                        </FolioTooltip>
                      </div>

                      {acquired && <SkillChoiceSelector item={feat} itemType="feature" compact />}

                      {/* Line 2: Category / Notes & Controls */}
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                        <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                          <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase rounded border shrink-0 ${getTypeBadgeStyle(featCategory)}`}>
                            {featCategory}
                          </span>
                          {(() => {
                            const acqCfg = getAcquisitionBadgeConfig(feat);
                            return (
                              <span 
                                className={`px-1.5 py-0.5 text-[9px] font-mono uppercase rounded border shrink-0 ${acqCfg.badgeClass}`}
                                title={acqCfg.title}
                              >
                                {acqCfg.label}
                              </span>
                            );
                          })()}
                          {(feat.modifier_options?.enabled || (Array.isArray(feat.modifiers) && feat.modifiers.some(m => m.mode === 'group_choice'))) && (
                            <span 
                              className="px-1.5 py-0.5 text-[9px] font-mono uppercase rounded border border-amber-600/70 bg-amber-950/60 text-amber-300 shrink-0"
                              title={
                                feat.modifier_options?.mode === 'group_pool' || feat.modifiers?.some(m => m.mode === 'group_choice')
                                  ? `Skill Check Modifier: Operator chooses up to ${feat.modifier_options?.max_skills || feat.modifiers?.find(m => m.mode === 'group_choice')?.max_choices || 2} skills (+${feat.modifier_options?.value || feat.modifiers?.find(m => m.mode === 'group_choice')?.value || 2} each)`
                                  : `Skill Check Modifier: Operator chooses between ${(feat.modifier_options?.options || []).length} ${feat.modifier_options?.mode === 'pair' ? 'skill pairs' : 'skills'}`
                              }
                            >
                              Choice: {feat.modifier_options?.mode === 'group_pool' || feat.modifiers?.some(m => m.mode === 'group_choice') ? 'Skill Group' : (feat.modifier_options?.mode === 'pair' ? 'Pair' : 'Skill')}
                            </span>
                          )}
                          {feat.notes ? (
                            <span className="text-[10.5px] font-sans text-slate-400 italic truncate" title={feat.notes}>
                              {feat.notes}
                            </span>
                          ) : recs.length > 0 ? (
                            <span className="text-[10px] font-mono text-amber-400/80 truncate">
                              {recs.map(r => r.name).join(' • ')}
                            </span>
                          ) : null}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="flex items-center gap-1 font-mono">
                            <span className="text-[9px] line-through text-slate-500">
                              {discountInfo.baseCost || 3} CP
                            </span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-950 border border-amber-500 text-amber-300">
                              {discountInfo.finalCost} CP
                            </span>
                          </div>

                          {isAdmin && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenFeatureDataset(feat);
                              }}
                              className="p-1 rounded text-slate-400 hover:text-amber-300 hover:bg-slate-900 border border-transparent hover:border-amber-500/50 transition-colors cursor-pointer"
                              title={`View / Edit ${feat.name} Dataset (Matrix Studio)`}
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {!acquired ? (
                            isPrereqUnmet ? (
                              <button
                                type="button"
                                onClick={() => fulfillItemPrerequisites(feat, characterData, updateField, handleAddItem)}
                                className="px-2 py-0.5 rounded text-[10px] font-mono text-rose-300 bg-rose-950/40 hover:bg-amber-950/70 hover:text-amber-200 border border-rose-800/60 hover:border-amber-500/60 flex items-center gap-1 cursor-pointer transition-colors"
                                title={`Prerequisite unmet: ${prereqResult.unmetReasons?.join(', ')} — Click to Auto-Fulfill Prerequisites`}
                              >
                                <Lock className="w-3 h-3 text-rose-400" />
                                <span>Auto-Fulfill</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleAddItem('features', {
                                  id: feat.id || `feat_${Date.now()}`,
                                  name: feat.name,
                                  category: featCategory,
                                  type: (feat.type || featCategory || 'general').toLowerCase(),
                                  cp: discountInfo.finalCost,
                                  baseCp: discountInfo.baseCost,
                                  isDiscounted: true,
                                  is_ranked: !!feat.is_ranked,
                                  rank: 1,
                                  max_rank: feat.max_rank || (feat.is_ranked ? 5 : undefined),
                                  is_multiple: !!feat.is_multiple,
                                  multi: !!feat.multi,
                                  staged: !!feat.staged,
                                  acquisition_type: feat.acquisition_type || (feat.is_multiple ? 'Multiple' : feat.is_ranked ? 'Staged' : 'Basic'),
                                  modifier_options: feat.modifier_options || { enabled: false, mode: 'single', value: 2, options: [] },
                                  selected_option_id: feat.selected_option_id || '',
                                  selected_skills: Array.isArray(feat.selected_skills) ? feat.selected_skills : [],
                                  prerequisites: feat.prerequisites || '',
                                  modifiers: Array.isArray(feat.modifiers) ? feat.modifiers : [],
                                  costs: {
                                    bp: discountInfo.finalCost,
                                    credits: 0,
                                    nodes: 0,
                                    sockets: 0,
                                    strain: 0,
                                    focus: 0,
                                    ap: 0
                                  },
                                  description: feat.description || '',
                                  mechanic: feat.mechanic || feat.mechanics || '',
                                  rules: feat.rules || feat.special_rules || '',
                                  special_rules: feat.special_rules || feat.rules || '',
                                  notes: feat.notes || '',
                                  notesList: Array.isArray(feat.notesList) ? feat.notesList : []
                                })}
                                className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-950 hover:bg-amber-900 border border-amber-500 text-amber-200 transition-all flex items-center gap-1 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                                <span>+ Add</span>
                              </button>
                            )
                          ) : (
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] font-mono text-cyan-400 font-bold flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/60">
                                <Check className="w-3 h-3" />
                                <span>In Folio{feat.acquiredCount > 1 ? ` (${feat.acquiredCount})` : ''}</span>
                              </span>
                              {(feat.is_multiple || feat.acquisition_type === 'Multiple' || feat.acquisition_type === 'Multi/Staged') && (
                                <button
                                  type="button"
                                  onClick={() => handleAddItem('features', {
                                    id: `feat_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
                                    name: feat.name,
                                    category: featCategory,
                                    type: (feat.type || featCategory || 'general').toLowerCase(),
                                    cp: discountInfo.finalCost,
                                    baseCp: discountInfo.baseCost,
                                    isDiscounted: true,
                                    is_ranked: !!feat.is_ranked,
                                    rank: 1,
                                    max_rank: feat.max_rank || (feat.is_ranked ? 5 : undefined),
                                    is_multiple: true,
                                    multi: true,
                                    staged: !!feat.staged,
                                    acquisition_type: feat.acquisition_type || 'Multiple',
                                    modifier_options: feat.modifier_options || { enabled: false, mode: 'single', value: 2, options: [] },
                                    selected_option_id: '',
                                    selected_skills: [],
                                    prerequisites: feat.prerequisites || '',
                                    modifiers: Array.isArray(feat.modifiers) ? feat.modifiers : [],
                                    costs: {
                                      bp: discountInfo.finalCost,
                                      credits: 0,
                                      nodes: 0,
                                      sockets: 0,
                                      strain: 0,
                                      focus: 0,
                                      ap: 0
                                    },
                                    description: feat.description || '',
                                    mechanic: feat.mechanic || feat.mechanics || '',
                                    rules: feat.rules || feat.special_rules || '',
                                    special_rules: feat.special_rules || feat.rules || '',
                                    notes: feat.notes || '',
                                    notesList: Array.isArray(feat.notesList) ? feat.notesList : []
                                  })}
                                  className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-blue-950 hover:bg-blue-900 border border-blue-600 text-blue-200 transition-all flex items-center gap-0.5 cursor-pointer"
                                  title="Add another copy of this multiple-acquisition feature for a different asset or purpose"
                                >
                                  <Plus className="w-2.5 h-2.5" />
                                  <span>Another</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  const acq = getAcquiredFeature(feat.name || feat.title || feat.id);
                                  if (acq) handleRemoveFeature(acq);
                                }}
                                className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors cursor-pointer"
                                title="Remove feature"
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

          {/* MODE C: COMPLETE FEATURES CATALOG BROWSER */}
          {featuresViewMode === 'catalog' && (
            <div className="space-y-4">
              {/* Filter controls */}
              <div className="space-y-2.5">
                {/* Category Filter Pills - all options visible, wrapped, no sliders */}
                <div className="flex flex-wrap items-center gap-1.5 w-full">
                  {catalogCategories.map((cat) => {
                    const activeCat = catalogCategoryTab || catalogCategories[0] || 'ALL';
                    const isActive = activeCat === cat;
                    const count = catalogCategoryData.counts[cat] || 0;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCatalogCategoryTab(cat)}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                          isActive
                            ? 'bg-cyan-950 border border-cyan-400 text-cyan-200'
                            : 'bg-slate-950/80 border border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span>{cat}</span>
                        <span className={`text-[10px] px-1 py-0.2 rounded font-mono ${
                          isActive ? 'bg-cyan-500/30 text-cyan-200' : 'bg-slate-900 text-slate-500'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Row down: Sort, View Switcher & Search Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-0.5">
                  {/* Sort Selector */}
                  <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 shrink-0">
                    <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
                    <select
                      value={catalogSortOption}
                      onChange={(e) => setCatalogSortOption(e.target.value)}
                      className="bg-transparent text-xs text-slate-300 outline-none cursor-pointer pr-1 font-mono font-medium"
                    >
                      <option value="recommended" className="bg-slate-950 text-slate-200">Recommended Sort</option>
                      <option value="prereq" className="bg-slate-950 text-slate-200">Prerequisites Met First</option>
                      <option value="az" className="bg-slate-950 text-slate-200">Name (A → Z)</option>
                      <option value="za" className="bg-slate-950 text-slate-200">Name (Z → A)</option>
                      <option value="cost_desc" className="bg-slate-950 text-slate-200">CP (High → Low)</option>
                      <option value="cost_asc" className="bg-slate-950 text-slate-200">CP (Low → High)</option>
                    </select>
                  </div>

                  {/* Segmented Mode Switcher */}
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono shrink-0">
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('my-features')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        featuresViewMode === 'my-features'
                          ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/60 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      My Features ({standardFeatures.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('recommended')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        featuresViewMode === 'recommended'
                          ? 'bg-amber-950 text-amber-200 border border-amber-500/60 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Star className="w-3 h-3 text-amber-400" />
                      <span>Recommended ({recommendedFeatures.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeaturesViewMode('catalog')}
                      className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                        featuresViewMode === 'catalog'
                          ? 'bg-slate-800 text-white border border-slate-700 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Complete Catalog ({DEFAULT_FEATURES.length})
                    </button>
                  </div>

                  {/* Search Input */}
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={featuresSearchQuery}
                      onChange={(e) => setFeaturesSearchQuery(e.target.value)}
                      placeholder="Search all features..."
                      className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-lg pl-8 pr-7 py-1 text-xs text-slate-200 placeholder-slate-500 outline-none"
                    />
                    {featuresSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setFeaturesSearchQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs"
                      >
                        &times;
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredCatalogFeatures.map((feat) => {
                  const acquired = feat.isAcquired;
                  const discountInfo = feat.discountInfo;
                  const recs = feat.recommendingPillars;
                  const featCategory = feat.category || feat.type || 'General';
                  const prereqResult = checkPrerequisite(feat, characterData, 'features');
                  const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;
                  const isSpeciesFeature = featCategory === 'Species' || (feat.type || '').toLowerCase() === 'species' || feat.source === 'species';
                  const isPurchasable = isSpeciesFeature
                    ? Boolean(feat.isPurchasable || feat.purchasable || feat.purchasableByCharacter || feat.is_purchasable)
                    : true;

                  return (
                    <div
                      key={feat.id}
                      data-context-zone="folio"
                      data-context-category="features"
                      data-context-subcategory={featCategory.toLowerCase()}
                      data-context-entity-id={feat.id}
                      data-context-entity-type="feature"
                      data-context-entity-title={feat.name}
                      data-context-entity-data={JSON.stringify(getEnrichedFeatureData(feat))}
                      className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between gap-1.5 transition-all group ${
                        acquired
                          ? 'bg-cyan-950/20 border-cyan-500/40 shadow-sm'
                          : isPrereqUnmet
                          ? 'bg-slate-950/40 border-slate-800/80 opacity-50 grayscale contrast-75 cursor-not-allowed'
                          : discountInfo.isDiscounted
                          ? 'bg-amber-950/15 border-amber-500/40 hover:border-amber-400/60'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {/* Line 1: Complete Name + Pillar Dots + Tooltip Info */}
                      <div className="flex items-center justify-between gap-2 min-w-0">
                        <FolioTooltip
                          title={feat.name}
                          badge={featCategory}
                          badgeColor={discountInfo.isDiscounted ? 'amber' : 'cyan'}
                          description={feat.description || 'Persona feature.'}
                          formula={feat.mechanic || undefined}
                          modifiers={Array.isArray(feat.modifiers) ? feat.modifiers : []}
                          prerequisites={prereqResult.prerequisiteText}
                          prerequisiteMet={!isPrereqUnmet}
                          prerequisiteUnmetReasons={prereqResult.unmetReasons}
                          cost={discountInfo.isDiscounted ? `${discountInfo.finalCost} CP (Discounted from 3 CP)` : '3 CP'}
                          rules={feat.rules || feat.special_rules}
                          notes={feat.notes}
                          tags={[
                            featCategory, 
                            getAcquisitionBadgeConfig(feat)?.label ? `Model: ${getAcquisitionBadgeConfig(feat).label}` : null,
                            (feat.modifier_options?.enabled || (Array.isArray(feat.modifiers) && feat.modifiers.some(m => m.mode === 'group_choice')))
                              ? (feat.modifier_options?.mode === 'group_pool' || feat.modifiers?.some(m => m.mode === 'group_choice')
                                  ? `Skill Pool: ${feat.modifier_options?.group_label || feat.modifiers?.find(m => m.mode === 'group_choice')?.target || 'Group'} (Pick up to ${feat.modifier_options?.max_skills || feat.modifiers?.find(m => m.mode === 'group_choice')?.max_choices || 2} at +${feat.modifier_options?.value || feat.modifiers?.find(m => m.mode === 'group_choice')?.value || 2})`
                                  : `Skill Choice: ${feat.modifier_options?.mode === 'pair' ? 'Pairs' : 'Single'} (${(feat.modifier_options?.options || []).length} Options)`)
                              : null,
                            ...recs.map(r => r.name)
                          ].filter(Boolean)}
                          adminAction={isAdmin ? { label: 'View / Edit Dataset', onClick: () => handleOpenFeatureDataset(feat) } : null}
                          showInfoIcon={true}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <h5 className="font-bold text-xs text-slate-100 group-hover:text-cyan-300 transition-colors">
                              {feat.name}
                            </h5>
                            <PillarMarkerDots recommendations={recs} />
                          </div>
                        </FolioTooltip>
                      </div>

                      {acquired && <SkillChoiceSelector item={feat} itemType="feature" compact />}

                      {/* Line 2: Category / Notes & Controls */}
                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                        <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                          <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase rounded border shrink-0 ${getTypeBadgeStyle(featCategory)}`}>
                            {featCategory}
                          </span>
                          {(() => {
                            const acqCfg = getAcquisitionBadgeConfig(feat);
                            return (
                              <span 
                                className={`px-1.5 py-0.5 text-[9px] font-mono uppercase rounded border shrink-0 ${acqCfg.badgeClass}`}
                                title={acqCfg.title}
                              >
                                {acqCfg.label}
                              </span>
                            );
                          })()}
                          {(feat.modifier_options?.enabled || (Array.isArray(feat.modifiers) && feat.modifiers.some(m => m.mode === 'group_choice'))) && (
                            <span 
                              className="px-1.5 py-0.5 text-[9px] font-mono uppercase rounded border border-cyan-700/60 bg-cyan-950/50 text-cyan-300 shrink-0"
                              title={
                                feat.modifier_options?.mode === 'group_pool' || feat.modifiers?.some(m => m.mode === 'group_choice')
                                  ? `Skill Check Modifier: Operator chooses up to ${feat.modifier_options?.max_skills || feat.modifiers?.find(m => m.mode === 'group_choice')?.max_choices || 2} skills (+${feat.modifier_options?.value || feat.modifiers?.find(m => m.mode === 'group_choice')?.value || 2} each)`
                                  : `Skill Check Modifier: Operator chooses between ${(feat.modifier_options?.options || []).length} ${feat.modifier_options?.mode === 'pair' ? 'skill pairs' : 'skills'}`
                              }
                            >
                              Choice: {feat.modifier_options?.mode === 'group_pool' || feat.modifiers?.some(m => m.mode === 'group_choice') ? 'Skill Group' : (feat.modifier_options?.mode === 'pair' ? 'Pair' : 'Skill')}
                            </span>
                          )}
                          {feat.notes && (
                            <span className="text-[10.5px] font-sans text-slate-400 italic truncate" title={feat.notes}>
                              {feat.notes}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="flex items-center gap-1 font-mono">
                            {discountInfo.isDiscounted && (
                              <span className="text-[9px] line-through text-slate-500">3 CP</span>
                            )}
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              discountInfo.isDiscounted
                                ? 'bg-amber-950 border border-amber-500 text-amber-300'
                                : 'bg-slate-900 border border-slate-800 text-cyan-300'
                            }`}>
                              {discountInfo.finalCost} CP
                            </span>
                          </div>

                          {isAdmin && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenFeatureDataset(feat);
                              }}
                              className="p-1 rounded text-slate-400 hover:text-cyan-300 hover:bg-slate-900 border border-transparent hover:border-cyan-500/50 transition-colors cursor-pointer"
                              title={`View / Edit ${feat.name} Dataset (Matrix Studio)`}
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          {!acquired ? (
                            !isPurchasable ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-500 bg-slate-900 border border-slate-800" title="Species feature baseline is not directly purchasable by persona.">
                                Baseline
                              </span>
                            ) : isPrereqUnmet ? (
                              <button
                                type="button"
                                onClick={() => fulfillItemPrerequisites(feat, characterData, updateField, handleAddItem)}
                                className="px-2 py-0.5 rounded text-[10px] font-mono text-rose-300 bg-rose-950/40 hover:bg-amber-950/70 hover:text-amber-200 border border-rose-800/60 hover:border-amber-500/60 flex items-center gap-1 cursor-pointer transition-colors"
                                title={`Prerequisite unmet: ${prereqResult.unmetReasons?.join(', ')} — Click to Auto-Fulfill Prerequisites`}
                              >
                                <Lock className="w-3 h-3 text-rose-400" />
                                <span>Auto-Fulfill</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleAddItem('features', {
                                  id: feat.id || `feat_${Date.now()}`,
                                  name: feat.name,
                                  category: featCategory,
                                  type: (feat.type || featCategory || 'general').toLowerCase(),
                                  cp: discountInfo.finalCost,
                                  baseCp: discountInfo.baseCost,
                                  isDiscounted: discountInfo.isDiscounted,
                                  is_ranked: !!feat.is_ranked,
                                  rank: 1,
                                  max_rank: feat.max_rank || (feat.is_ranked ? 5 : undefined),
                                  is_multiple: !!feat.is_multiple,
                                  multi: !!feat.multi,
                                  staged: !!feat.staged,
                                  acquisition_type: feat.acquisition_type || (feat.is_multiple ? 'Multiple' : feat.is_ranked ? 'Staged' : 'Basic'),
                                  modifier_options: feat.modifier_options || { enabled: false, mode: 'single', value: 2, options: [] },
                                  selected_option_id: feat.selected_option_id || '',
                                  selected_skills: Array.isArray(feat.selected_skills) ? feat.selected_skills : [],
                                  prerequisites: feat.prerequisites || '',
                                  modifiers: Array.isArray(feat.modifiers) ? feat.modifiers : [],
                                  costs: {
                                    bp: discountInfo.finalCost,
                                    credits: 0,
                                    nodes: 0,
                                    sockets: 0,
                                    strain: 0,
                                    focus: 0,
                                    ap: 0
                                  },
                                  description: feat.description || '',
                                  mechanic: feat.mechanic || feat.mechanics || '',
                                  rules: feat.rules || feat.special_rules || '',
                                  special_rules: feat.special_rules || feat.rules || '',
                                  notes: feat.notes || '',
                                  notesList: Array.isArray(feat.notesList) ? feat.notesList : []
                                })}
                                className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-950 hover:bg-cyan-900 border border-cyan-600 text-cyan-200 transition-all flex items-center gap-1 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                                <span>+ Add</span>
                              </button>
                            )
                          ) : (
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] font-mono text-cyan-400 font-bold flex items-center gap-1 px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/60">
                                <Check className="w-3 h-3" />
                                <span>In Folio{feat.acquiredCount > 1 ? ` (${feat.acquiredCount})` : ''}</span>
                              </span>
                              {(feat.is_multiple || feat.acquisition_type === 'Multiple' || feat.acquisition_type === 'Multi/Staged') && (
                                <button
                                  type="button"
                                  onClick={() => handleAddItem('features', {
                                    id: `feat_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
                                    name: feat.name,
                                    category: featCategory,
                                    type: (feat.type || featCategory || 'general').toLowerCase(),
                                    cp: discountInfo.finalCost,
                                    baseCp: discountInfo.baseCost,
                                    isDiscounted: discountInfo.isDiscounted,
                                    is_ranked: !!feat.is_ranked,
                                    rank: 1,
                                    max_rank: feat.max_rank || (feat.is_ranked ? 5 : undefined),
                                    is_multiple: true,
                                    multi: true,
                                    staged: !!feat.staged,
                                    acquisition_type: feat.acquisition_type || 'Multiple',
                                    modifier_options: feat.modifier_options || { enabled: false, mode: 'single', value: 2, options: [] },
                                    selected_option_id: '',
                                    selected_skills: [],
                                    prerequisites: feat.prerequisites || '',
                                    modifiers: Array.isArray(feat.modifiers) ? feat.modifiers : [],
                                    costs: {
                                      bp: discountInfo.finalCost,
                                      credits: 0,
                                      nodes: 0,
                                      sockets: 0,
                                      strain: 0,
                                      focus: 0,
                                      ap: 0
                                    },
                                    description: feat.description || '',
                                    mechanic: feat.mechanic || feat.mechanics || '',
                                    rules: feat.rules || feat.special_rules || '',
                                    special_rules: feat.special_rules || feat.rules || '',
                                    notes: feat.notes || '',
                                    notesList: Array.isArray(feat.notesList) ? feat.notesList : []
                                  })}
                                  className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-blue-950 hover:bg-blue-900 border border-blue-600 text-blue-200 transition-all flex items-center gap-0.5 cursor-pointer"
                                  title="Add another copy of this multiple-acquisition feature for a different asset or purpose"
                                >
                                  <Plus className="w-2.5 h-2.5" />
                                  <span>Another</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  const acq = getAcquiredFeature(feat.name || feat.title || feat.id);
                                  if (acq) handleRemoveFeature(acq);
                                }}
                                className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-slate-900 transition-colors cursor-pointer"
                                title="Remove feature"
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
            </div>
          )}
        </div>
);

export default FeaturesStandardPanel;
