import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Check, Plus, Minus, X, Search, Sparkles, Layers, Info, Shield, Dna, BookOpen, Filter, Lock, ArrowUpDown } from 'lucide-react';
import { DEFAULT_FEATURES, FEATURE_CATEGORIES } from '../../../../data/featuresData';
import { checkPrerequisite } from '../../../../utils/prerequisiteEvaluator';
import { enrichItemWithModifiers } from '../../../../engines/tangentModifierEngine';
import { extractPillarFeatureSets, getPillarFeatureRecommendations, PillarMarkerDots } from '../../../../utils/pillarRecommendations.jsx';
import FolioTooltip from '../FolioTooltip';
import SkillChoiceSelector from '../SkillChoiceSelector';
import { showToast } from '../../../../context/ToastContext';
import { PoolMultiSelectDialog } from './PoolMultiSelectDialog';
import { identityCollator, normalizeTraitName, expandFeatureGroupPatterns, THEME_STYLES } from './poolExpansionHelpers';

export const FeatureMultiselectPulldown = ({
  title = 'Recommended Features',
  categoryLabel = 'Feature',
  maxSelectable = 2,
  selectedFeatures = [],
  recommendedFeatures = [],
  allFeatures = DEFAULT_FEATURES,
  onToggleFeature,
  onRemoveFeature,
  colorTheme = 'amber',
  subtitle = '',
  characterData = null,
  presentation = 'inline',
  hideCapacityCounter = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    return (recommendedFeatures && recommendedFeatures.length > 0) ? 'recommended' : 'all';
  });
  const [activeGroupFilter, setActiveGroupFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.amber;
  const dropdownRef = useRef(null);

  const featCatalog = allFeatures?.length > 0 ? allFeatures : DEFAULT_FEATURES;

  // Normalized selected set
  const selectedNormSet = useMemo(() => {
    const set = new Set();
    selectedFeatures.forEach(f => {
      const name = typeof f === 'object' ? (f.name || f.title || f.id || '') : String(f);
      if (name) {
        set.add(normalizeTraitName(name).toLowerCase());
        set.add(name.toLowerCase());
      }
    });
    return set;
  }, [selectedFeatures]);

  const selectedCount = selectedFeatures.length;
  const isAtCapacity = selectedCount >= maxSelectable;

  // Expand group expressions into full candidate feature list
  const { items: recommendedItems, packageNotes, groupFilters } = useMemo(() => {
    return expandFeatureGroupPatterns(recommendedFeatures, featCatalog);
  }, [recommendedFeatures, featCatalog]);

  // 5-Pillar Feature Sets
  const pillarFeatureSets = useMemo(() => {
    if (!characterData) return null;
    return extractPillarFeatureSets(characterData);
  }, [characterData]);

  // Derived Category Filter Chips
  const featureCategoryChips = useMemo(() => {
    const list = (viewMode === 'recommended' && groupFilters.length > 1) ? groupFilters : ['All'];
    const chips = [...list.filter(g => g !== 'All')];
    return ['All', ...chips];
  }, [viewMode, groupFilters]);

  // Displayed items in pulldown tray
  const displayedItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sourceList = viewMode === 'recommended' ? recommendedItems : featCatalog;

    return sourceList.filter(item => {
      const name = (item.name || item.title || '').toLowerCase();
      const desc = (item.description || item.mechanic || '').toLowerCase();
      const cat = (item.category || item.groupLabel || '').toLowerCase();
      const sourceTag = (item.sourceTag || '').toLowerCase();

      // Group filter check
      if (activeGroupFilter !== 'All') {
        const target = activeGroupFilter.toLowerCase();
        const matchesGroup = cat.includes(target) || sourceTag.includes(target) || (item.category && item.category.toLowerCase() === target);
        if (!matchesGroup) return false;
      }

      if (!query) return true;
      const kw = (item.keywords || '').toLowerCase();
      const negKw = (item.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(item.recommended_tl) ? item.recommended_tl.join(' ') : String(item.recommended_tl || '');
      const recMl = Array.isArray(item.recommended_ml) ? item.recommended_ml.join(' ') : String(item.recommended_ml || '');
      return (
        name.includes(query) ||
        desc.includes(query) ||
        cat.includes(query) ||
        kw.includes(query) ||
        negKw.includes(query) ||
        recTl.includes(query) ||
        recMl.includes(query)
      );
    }).sort((a, b) => {
      const aName = normalizeTraitName(a.name || a.title || a.id);
      const bName = normalizeTraitName(b.name || b.title || b.id);
      if (sortBy === 'name-desc') return identityCollator.compare(bName, aName);
      if (sortBy === 'category') {
        const cCmp = identityCollator.compare(a.category || a.groupLabel || '', b.category || b.groupLabel || '');
        if (cCmp !== 0) return cCmp;
      } else if (sortBy === 'selected') {
        const aSel = selectedNormSet.has(aName.toLowerCase()) || selectedNormSet.has(String(a.name || '').toLowerCase()) ? 1 : 0;
        const bSel = selectedNormSet.has(bName.toLowerCase()) || selectedNormSet.has(String(b.name || '').toLowerCase()) ? 1 : 0;
        if (aSel !== bSel) return bSel - aSel;
      }
      return identityCollator.compare(aName, bName);
    });
  }, [viewMode, recommendedItems, featCatalog, searchQuery, activeGroupFilter, sortBy, selectedNormSet]);

  const sortedSelectedFeatures = useMemo(() => {
    return [...selectedFeatures].sort((a, b) => {
      const aName = normalizeTraitName(typeof a === 'object' ? (a.name || a.title || a.id) : a);
      const bName = normalizeTraitName(typeof b === 'object' ? (b.name || b.title || b.id) : b);
      return identityCollator.compare(aName, bName);
    });
  }, [selectedFeatures]);

  // Click outside to close inline popover tray
  useEffect(() => {
    if (presentation === 'modal') return undefined;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, presentation]);

  // If maxSelectable is 0 or nil and nothing is selected, do not render
  if ((!maxSelectable || maxSelectable <= 0) && (!selectedFeatures || selectedFeatures.length === 0)) {
    return null;
  }
  // If recommended options are explicitly empty/nil and nothing is selected, do not render
  const hasFeatureOptions = (recommendedFeatures && (!Array.isArray(recommendedFeatures) || recommendedFeatures.length > 0));
  if (!hasFeatureOptions && (!selectedFeatures || selectedFeatures.length === 0) && maxSelectable < 50) {
    return null;
  }

  const shouldHideCounter = Boolean(hideCapacityCounter || maxSelectable >= 99);

  const capacityBadge = (
    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
      selectedCount === maxSelectable
        ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
        : selectedCount > maxSelectable
          ? 'bg-red-950/80 border-red-500/50 text-red-300'
          : 'bg-slate-900 border-slate-700 text-amber-300'
    }`}>
      {selectedCount} / {maxSelectable} Selected
    </span>
  );

  const selectionTrayBody = (
    <>
      {packageNotes.length > 0 && (
        <div className="p-2 rounded-lg bg-amber-950/40 border border-amber-500/40 flex items-start gap-2 text-xs text-amber-200">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-[10px] uppercase tracking-wider text-amber-300 block">
              Package Group Selection:
            </span>
            <p className="text-[11px] text-slate-300">
              {packageNotes.join(' • ')}
            </p>
          </div>
        </div>
      )}

      {/* Header Controls: Search, Mode Switch, Sort */}
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <div className="relative flex-1 min-w-[180px]">
          <input
            type="text"
            autoFocus={presentation === 'modal'}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={viewMode === 'recommended' ? `Search ${recommendedItems.length} candidate features...` : 'Search all features...'}
            className="w-full bg-slate-900 border border-slate-700 rounded px-7 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 outline-none font-mono"
          />
          <Search size={12} className="absolute left-2.5 top-2.5 text-slate-500" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
            >✕</button>
          )}
        </div>

        <label className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
          <ArrowUpDown size={11} className="text-slate-500" />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            aria-label="Sort features"
            className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[10px] text-slate-200 font-mono outline-none"
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="category">Category</option>
            <option value="selected">Selected First</option>
          </select>
        </label>

        {/* Mode Switcher */}
        <div className="flex border border-slate-800 rounded bg-slate-900 p-0.5 shrink-0 text-[10px] font-mono">
          <button
            type="button"
            onClick={() => { setViewMode('recommended'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'recommended' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Recommended ({recommendedItems.length})
          </button>
          <button
            type="button"
            onClick={() => { setViewMode('all'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'all' ? 'bg-amber-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({featCatalog.length})
          </button>
        </div>
      </div>

      {/* Group Filter Chips */}
      {featureCategoryChips.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono no-scrollbar shrink-0">
          <Filter size={11} className="text-slate-500 shrink-0" />
          {featureCategoryChips.map(grp => {
            const grpPillars = pillarFeatureSets ? getPillarFeatureRecommendations(grp, pillarFeatureSets, characterData) : [];
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setActiveGroupFilter(grp)}
                className={`px-2 py-0.5 rounded-full border transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                  activeGroupFilter === grp
                    ? 'bg-amber-500/30 border-amber-400 text-amber-200 font-bold shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <span>{grp}</span>
                {grpPillars.length > 0 && <PillarMarkerDots recommendations={grpPillars} />}
              </button>
            );
          })}
        </div>
      )}

      {/* Feature List */}
      <div className="space-y-1.5 flex-1">
        {displayedItems.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 font-mono">
            No matching features found.
          </div>
        ) : (
          displayedItems.map((rawFeat) => {
            const feat = enrichItemWithModifiers(rawFeat);
            const fName = typeof feat === 'object' ? (feat.name || feat.title || feat.id) : String(feat);
            const cleanTitle = normalizeTraitName(fName);
            const isSelected = selectedNormSet.has(cleanTitle.toLowerCase()) || selectedNormSet.has(fName.toLowerCase());
            const desc = typeof feat === 'object' ? (feat.description || feat.mechanic || '') : '';
            const cat = typeof feat === 'object' ? (feat.category || feat.groupLabel || categoryLabel) : categoryLabel;
            const featMods = Array.isArray(feat?.modifiers) ? feat.modifiers : [];
            const featPillars = pillarFeatureSets ? getPillarFeatureRecommendations(feat, pillarFeatureSets, characterData) : [];

            const prereqResult = checkPrerequisite(feat, characterData, 'features');
            const isPrereqUnmet = prereqResult.hasPrerequisite && !prereqResult.isPossessed;

            return (
              <div
                key={cleanTitle || fName}
                onClick={() => {
                  if (isSelected) {
                    onRemoveFeature && onRemoveFeature(fName);
                  } else {
                    if (isAtCapacity) {
                      showToast({
                        type: 'warn',
                        title: 'Capacity Reached',
                        text: `You have already selected the maximum of ${maxSelectable} features in this pool. Remove one first to swap.`
                      });
                      return;
                    }
                    onToggleFeature && onToggleFeature(cleanTitle, feat);
                  }
                }}
                className={`px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer transition-all flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-amber-950/60 border-amber-400/80 text-amber-100 shadow-[0_0_10px_rgba(245,158,11,0.15)]'
                    : isPrereqUnmet
                      ? 'bg-slate-950/70 border-dashed border-rose-900/60 opacity-60 grayscale-[70%] text-slate-400 hover:opacity-100 hover:grayscale-0'
                      : isAtCapacity
                      ? 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-1.5 flex-1 min-w-0">
                  <span className={`font-bold truncate ${isSelected ? 'text-amber-200' : isPrereqUnmet ? 'text-slate-400' : 'text-slate-200'}`}>
                    {cleanTitle}
                  </span>
                  <FolioTooltip
                    title={cleanTitle}
                    badge={cat || 'Feature'}
                    badgeColor="amber"
                    description={desc || 'No description provided.'}
                    cost={typeof feat === 'object' && feat.cp !== undefined ? `${feat.cp} CP` : undefined}
                    modifiers={featMods}
                    prerequisites={typeof feat === 'object' ? feat.prerequisite : undefined}
                    prerequisiteMet={!isPrereqUnmet}
                    prerequisiteUnmetReasons={prereqResult?.unmetReasons}
                    rules={typeof feat === 'object' ? (feat.rules || feat.rule) : undefined}
                    notes={typeof feat === 'object' ? (feat.notes || feat.note) : undefined}
                    asWrapper={false}
                  />

                  <PillarMarkerDots recommendations={featPillars} />

                  {cat && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-slate-950 border border-slate-800 text-slate-400 shrink-0 hidden sm:inline-block">
                      {cat}
                    </span>
                  )}

                  {isPrereqUnmet && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[8.5px] font-mono uppercase bg-rose-950/90 border border-rose-800 text-rose-300 shrink-0">
                      <Lock className="w-2.5 h-2.5" />
                      <span>Prereq</span>
                    </span>
                  )}
                </div>

                <div className="shrink-0 flex items-center">
                  <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    isSelected
                      ? 'bg-amber-500 border-amber-400 text-slate-950'
                      : 'bg-slate-950 border-slate-700 text-transparent'
                  }`}>
                    <Check size={12} strokeWidth={3} />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </>
  );

  return (
    <div className="space-y-1.5 min-w-0" ref={dropdownRef}>
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles size={12} className={theme.text} />
          <span>{title}</span>
          {subtitle && <span className="text-slate-500 font-normal">({subtitle})</span>}
        </span>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {!shouldHideCounter && capacityBadge}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold border transition-all flex items-center gap-1 cursor-pointer ${
              isOpen && presentation !== 'modal'
                ? 'bg-slate-800 border-slate-600 text-white'
                : `${theme.bg} ${theme.border} ${theme.text} hover:text-white`
            }`}
          >
            <span>{presentation === 'modal' ? 'Select Features' : (isOpen ? 'Close' : 'Choose')}</span>
            {presentation === 'modal' ? <Plus size={11} /> : (isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
          </button>
        </div>
      </div>

      {/* Selected Features Chips */}
      <div className="flex flex-wrap gap-1.5 min-h-[26px]">
        {sortedSelectedFeatures.length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5">
            {shouldHideCounter
              ? 'No additional features selected yet.'
              : `No features selected in this pool yet (Choose up to ${maxSelectable}).`}
          </span>
        ) : (
          sortedSelectedFeatures.map((feat) => {
            const fName = typeof feat === 'object' ? (feat.name || feat.title || feat.id) : String(feat);
            const enrichedFeat = enrichItemWithModifiers(feat) || feat;
            const cleanTitle = normalizeTraitName(enrichedFeat?.name || fName);
            const desc = enrichedFeat?.description || enrichedFeat?.mechanic || '';
            const featPillars = pillarFeatureSets ? getPillarFeatureRecommendations(enrichedFeat, pillarFeatureSets, characterData) : [];
            const cat = enrichedFeat?.category || enrichedFeat?.groupLabel || categoryLabel;
            const featMods = Array.isArray(enrichedFeat?.modifiers) ? enrichedFeat.modifiers : [];
            return (
              <div key={cleanTitle || fName} className="w-full space-y-1">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono border font-bold inline-flex items-center gap-1.5 ${theme.tag}`}
                >
                  {featPillars.length > 0 ? (
                    <PillarMarkerDots recommendations={featPillars} />
                  ) : (
                    <Sparkles size={10} className="shrink-0 text-amber-400" />
                  )}
                  <FolioTooltip
                    title={cleanTitle}
                    badge={cat || 'Feature'}
                    badgeColor="amber"
                    description={desc || 'No description provided.'}
                    cost={typeof enrichedFeat === 'object' && enrichedFeat.cp !== undefined ? `${enrichedFeat.cp} CP` : undefined}
                    modifiers={featMods}
                    prerequisites={typeof enrichedFeat === 'object' ? enrichedFeat.prerequisite : undefined}
                    rules={typeof enrichedFeat === 'object' ? (enrichedFeat.rules || enrichedFeat.rule) : undefined}
                    notes={typeof enrichedFeat === 'object' ? (enrichedFeat.notes || enrichedFeat.note) : undefined}
                    showInfoIcon={false}
                  >
                    <span className="truncate max-w-[200px] cursor-help">{cleanTitle}</span>
                  </FolioTooltip>
                  <button
                    type="button"
                    onClick={() => onRemoveFeature && onRemoveFeature(fName)}
                    className="text-slate-400 hover:text-red-400 font-bold ml-0.5 shrink-0 cursor-pointer"
                    title="Remove feature"
                  >
                    <X size={10} />
                  </button>
                </span>
                <SkillChoiceSelector item={enrichedFeat} itemType="feature" compact />
              </div>
            );
          })
        )}
      </div>

      {presentation === 'modal' ? (
        <PoolMultiSelectDialog
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={title}
          subtitle={subtitle || (shouldHideCounter ? `Select additional ${categoryLabel.toLowerCase()}s (open CP budget)` : `Select up to ${maxSelectable} ${categoryLabel.toLowerCase()}s`)}
          badgeContent={shouldHideCounter ? null : capacityBadge}
          theme={theme}
        >
          {selectionTrayBody}
        </PoolMultiSelectDialog>
      ) : (
        isOpen && (
          <div className="p-3 bg-slate-950 border border-slate-700 rounded-lg space-y-2.5 shadow-2xl animate-in fade-in-50 duration-100 mt-1 flex flex-col">
            {selectionTrayBody}
          </div>
        )
      )}
    </div>
  );
};


export default FeatureMultiselectPulldown;
