import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Check, Plus, Minus, X, Search, Sparkles, Layers, Info, Shield, Dna, BookOpen, Filter, Lock, ArrowUpDown } from 'lucide-react';
import { ALL_CANONICAL_TRAITS } from '../../../../data/speciesTraitsData';
import { checkPrerequisite } from '../../../../utils/prerequisiteEvaluator';
import { enrichItemWithModifiers } from '../../../../engines/tangentModifierEngine';
import FolioTooltip from '../FolioTooltip';
import SkillChoiceSelector from '../SkillChoiceSelector';
import { showToast } from '../../../../context/ToastContext';
import { PoolMultiSelectDialog } from './PoolMultiSelectDialog';
import { identityCollator, normalizeTraitName, expandTraitGroupPatterns, THEME_STYLES } from './poolExpansionHelpers';

export const TraitMultiselectPulldown = ({
  title = 'Recommended Traits',
  categoryLabel = 'Origin Trait',
  maxSelectable = 2,
  selectedTraits = [],
  recommendedTraits = [],
  allTraits = ALL_CANONICAL_TRAITS,
  onToggleTrait,
  onRemoveTrait,
  colorTheme = 'emerald',
  subtitle = '',
  allowExtraWithCpCost = false,
  extraCpCost = 1,
  presentation = 'inline',
  hideCapacityCounter = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    return (recommendedTraits && recommendedTraits.length > 0) ? 'recommended' : 'all';
  });
  const [activeGroupFilter, setActiveGroupFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.emerald;
  const dropdownRef = useRef(null);

  const isDupText = (m, d) => {
    if (!m || typeof m !== 'string') return true;
    const cm = m.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
    if (!cm) return true;
    if (!d || typeof d !== 'string') return false;
    const cd = d.trim().replace(/^\[|\]$/g, '').replace(/\.$/, '').trim().toLowerCase();
    return cm === cd;
  };

  const traitCatalog = useMemo(() => {
    const map = new Map();
    ALL_CANONICAL_TRAITS.forEach(t => {
      const key = (t.id || t.name || '').toLowerCase();
      if (key) map.set(key, t);
    });
    if (Array.isArray(allTraits)) {
      [...allTraits].reverse().forEach(t => {
        const key = (t.id || t.name || '').toLowerCase();
        if (key) {
          const base = map.get(key);
          const desc = t.description || t.desc || base?.description || base?.desc || '';
          const incMech = t.mechanic || t.mechanics || '';
          const mechanic = base?.mechanic || base?.mechanics || (!isDupText(incMech, desc) ? incMech : '') || '';
          map.set(key, { ...(base || {}), ...t, description: desc, desc, mechanic, mechanics: mechanic });
        }
      });
    }
    return Array.from(map.values());
  }, [allTraits]);

  // Normalize selected traits
  const selectedNormSet = useMemo(() => {
    const set = new Set();
    selectedTraits.forEach(t => {
      const name = typeof t === 'object' ? (t.name || t.title || t.id || '') : String(t);
      if (name) {
        set.add(normalizeTraitName(name).toLowerCase());
        set.add(name.toLowerCase());
      }
    });
    return set;
  }, [selectedTraits]);

  const selectedCount = selectedTraits.length;
  const isAtCapacity = allowExtraWithCpCost ? false : selectedCount >= maxSelectable;

  // Expand group expressions into full candidate traits list
  const { items: recommendedItems, packageNotes, groupFilters } = useMemo(() => {
    return expandTraitGroupPatterns(recommendedTraits, traitCatalog);
  }, [recommendedTraits, traitCatalog]);

  // Lookup helper for resolving selected trait strings/objects against recommendedItems & traitCatalog
  const resolveTraitRecord = (rawTrait) => {
    const tName = typeof rawTrait === 'object' ? (rawTrait.name || rawTrait.title || rawTrait.id || '') : String(rawTrait || '');
    const clean = normalizeTraitName(tName).toLowerCase();
    const lower = tName.toLowerCase().trim();
    const match = recommendedItems.find(i =>
      (i.name || '').toLowerCase() === lower ||
      normalizeTraitName(i.name || '').toLowerCase() === clean ||
      (i.id || '').toLowerCase() === lower ||
      (i.id || '').toLowerCase() === `trait-${clean.replace(/\s+/g, '-')}`
    ) || traitCatalog.find(i =>
      (i.name || '').toLowerCase() === lower ||
      normalizeTraitName(i.name || '').toLowerCase() === clean ||
      (i.id || '').toLowerCase() === lower ||
      (i.id || '').toLowerCase() === `trait-${clean.replace(/\s+/g, '-')}`
    );
    if (typeof rawTrait === 'object' && rawTrait !== null) {
      const desc = rawTrait.description || rawTrait.desc || match?.description || match?.desc || '';
      const rawMech = rawTrait.mechanic || rawTrait.mechanics || '';
      const mechanic = match?.mechanic || match?.mechanics || (!isDupText(rawMech, desc) ? rawMech : '') || '';
      return { ...(match || {}), ...rawTrait, description: desc, mechanic, mechanics: mechanic };
    }
    return match || null;
  };

  // Derived Category Filter Chips
  const traitCategoryChips = useMemo(() => {
    const list = groupFilters.length > 1 ? groupFilters : ['All'];
    const chips = [...list.filter(g => g !== 'All')];
    return ['All', ...chips];
  }, [groupFilters]);

  // Filter items based on search query and group mode
  const displayedItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sourceList = viewMode === 'recommended' ? recommendedItems : traitCatalog;

    return sourceList.map(item => {
      const name = item.name || item.title || '';
      const cleanName = normalizeTraitName(name);
      const rawMech = (item.mechanic || item.mechanics || item.bonus || '').replace(/^\[|\]$/g, '').trim();
      const rawDesc = (item.description || item.desc || '').trim();
      const validMech = !isDupText(rawMech, rawDesc) ? rawMech : '';
      return {
        id: item.id || `trait_${name}`,
        name: cleanName || name,
        rawName: name,
        category: item.trait_type || item.category || categoryLabel,
        tier: item.trait_tier || 'Basic',
        classification: item.classification || item.type || 'General',
        description: rawDesc,
        mechanic: validMech,
        modifiers: item.modifiers,
        rules: item.rules || item.special_rules,
        notes: item.notes || item.note,
        groupLabel: item.groupLabel || item.classification || 'Trait',
        sourceTag: item.sourceTag || 'General',
        keywords: item.keywords || '',
        negative_keywords: item.negative_keywords || '',
        recommended_tl: item.recommended_tl,
        recommended_ml: item.recommended_ml,
        bp: item.bp !== undefined ? item.bp : 1
      };
    }).filter(item => {
      // Group filter check
      if (activeGroupFilter !== 'All') {
        const target = activeGroupFilter.toLowerCase();
        const matchesGroup = (item.classification && item.classification.toLowerCase().includes(target)) ||
          (item.tier && item.tier.toLowerCase() === target) ||
          (item.sourceTag && item.sourceTag.toLowerCase().includes(target));
        if (!matchesGroup) return false;
      }

      if (!query) return true;
      const name = item.name.toLowerCase();
      const desc = item.description.toLowerCase();
      const mech = (item.mechanic || '').toLowerCase();
      const cat = item.category.toLowerCase();
      const tier = (item.tier || '').toLowerCase();
      const kw = (item.keywords || '').toLowerCase();
      const negKw = (item.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(item.recommended_tl) ? item.recommended_tl.join(' ') : String(item.recommended_tl || '');
      const recMl = Array.isArray(item.recommended_ml) ? item.recommended_ml.join(' ') : String(item.recommended_ml || '');
      return (
        name.includes(query) ||
        desc.includes(query) ||
        mech.includes(query) ||
        cat.includes(query) ||
        tier.includes(query) ||
        kw.includes(query) ||
        negKw.includes(query) ||
        recTl.includes(query) ||
        recMl.includes(query)
      );
    }).sort((a, b) => {
      if (sortBy === 'name-desc') return identityCollator.compare(b.name, a.name);
      if (sortBy === 'category') {
        const cCmp = identityCollator.compare(a.classification || a.tier || '', b.classification || b.tier || '');
        if (cCmp !== 0) return cCmp;
      } else if (sortBy === 'selected') {
        const aSel = selectedNormSet.has(a.name.toLowerCase()) || selectedNormSet.has(a.rawName.toLowerCase()) ? 1 : 0;
        const bSel = selectedNormSet.has(b.name.toLowerCase()) || selectedNormSet.has(b.rawName.toLowerCase()) ? 1 : 0;
        if (aSel !== bSel) return bSel - aSel;
      }
      return identityCollator.compare(a.name, b.name);
    });
  }, [viewMode, recommendedItems, traitCatalog, searchQuery, activeGroupFilter, categoryLabel, sortBy, selectedNormSet]);

  const sortedSelectedTraitsWithCostFlag = useMemo(() => {
    return selectedTraits
      .map((trait, idx) => ({
        trait,
        isExtraPaid: allowExtraWithCpCost && idx >= maxSelectable,
        sortKey: normalizeTraitName(typeof trait === 'object' ? (trait.name || trait.title || trait.id) : trait)
      }))
      .sort((a, b) => identityCollator.compare(a.sortKey, b.sortKey));
  }, [selectedTraits, allowExtraWithCpCost, maxSelectable]);

  // Click outside to close inline tray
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
  if ((!maxSelectable || maxSelectable <= 0) && (!selectedTraits || selectedTraits.length === 0)) {
    return null;
  }
  const hasTraitOptions = (recommendedTraits && (!Array.isArray(recommendedTraits) || recommendedTraits.length > 0));
  if (!hasTraitOptions && (!selectedTraits || selectedTraits.length === 0) && maxSelectable < 50) {
    return null;
  }

  const shouldHideCounter = Boolean(hideCapacityCounter || maxSelectable >= 99);

  const capacityBadge = (
    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
      allowExtraWithCpCost
        ? selectedCount >= maxSelectable
          ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
          : 'bg-slate-900 border-slate-700 text-amber-300'
        : selectedCount === maxSelectable
          ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
          : selectedCount > maxSelectable
            ? 'bg-red-950/80 border-red-500/50 text-red-300'
            : 'bg-slate-900 border-slate-700 text-amber-300'
    }`}>
      {allowExtraWithCpCost
        ? selectedCount <= maxSelectable
          ? `${selectedCount} / ${maxSelectable} Free Selected`
          : `${maxSelectable} Free + ${selectedCount - maxSelectable} Purchased (${extraCpCost} CP each)`
        : `${selectedCount} / ${maxSelectable} Selected`
      }
    </span>
  );

  const selectionTrayBody = (
    <>
      {packageNotes.length > 0 && (
        <div className="p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40 flex items-start gap-2 text-xs text-emerald-200">
          <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-[10px] uppercase tracking-wider text-emerald-300 block">
              Trait Group Package:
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
            placeholder={viewMode === 'recommended' ? `Search ${recommendedItems.length} candidate traits...` : `Search all ${traitCatalog.length} traits...`}
            className="w-full bg-slate-900 border border-slate-700 rounded px-7 py-1.5 text-xs text-white placeholder-slate-500 focus:border-emerald-400 outline-none font-mono"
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
            aria-label="Sort traits"
            className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[10px] text-slate-200 font-mono outline-none"
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="category">Classification</option>
            <option value="selected">Selected First</option>
          </select>
        </label>

        {/* Mode Switcher */}
        <div className="flex border border-slate-800 rounded bg-slate-900 p-0.5 shrink-0 text-[10px] font-mono">
          <button
            type="button"
            onClick={() => { setViewMode('recommended'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'recommended' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Recommended ({recommendedItems.length})
          </button>
          <button
            type="button"
            onClick={() => { setViewMode('all'); setActiveGroupFilter('All'); }}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              viewMode === 'all' ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            All Catalog ({traitCatalog.length})
          </button>
        </div>
      </div>

      {/* Group Classification Filter Badges */}
      {traitCategoryChips.length > 1 && (
        <div className="flex flex-wrap gap-1 shrink-0 pb-1 border-b border-slate-800">
          {traitCategoryChips.map(gf => (
            <button
              key={gf}
              type="button"
              onClick={() => setActiveGroupFilter(gf)}
              className={`px-2 py-0.5 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                activeGroupFilter === gf
                  ? 'bg-emerald-700/80 border-emerald-400 text-white font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {gf}
            </button>
          ))}
        </div>
      )}

      {/* Trait Selection List */}
      <div className="space-y-1.5 divide-y divide-slate-800/40">
        {displayedItems.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 italic">
            No matching traits found for &quot;{searchQuery}&quot;.
          </div>
        ) : (
          displayedItems.map(trait => {
            const isSelected = selectedNormSet.has(trait.name.toLowerCase()) || selectedNormSet.has(trait.rawName.toLowerCase());
            const tierColor = trait.tier === 'Elite'
              ? 'bg-purple-950 text-purple-300 border-purple-800'
              : trait.tier === 'Advanced'
                ? 'bg-sky-950 text-sky-300 border-sky-800'
                : 'bg-slate-900 text-slate-400 border-slate-800';
            const traitMods = Array.isArray(trait?.modifiers) ? trait.modifiers : [];

            return (
              <div
                key={trait.id || trait.name}
                onClick={() => {
                  if (isSelected) {
                    onRemoveTrait && onRemoveTrait(trait.name);
                  } else {
                    if (isAtCapacity && !allowExtraWithCpCost) {
                      showToast({
                        type: 'warn',
                        title: 'Capacity Reached',
                        text: `You have already selected the maximum of ${maxSelectable} traits in this pool. Remove one first to swap.`
                      });
                      return;
                    }
                    onToggleTrait && onToggleTrait(trait.name, trait, maxSelectable);
                  }
                }}
                className={`px-2.5 py-2 rounded-lg border text-xs cursor-pointer transition-all flex items-start justify-between gap-2 ${
                  isSelected
                    ? 'bg-emerald-950/60 border-emerald-400/80 text-emerald-100 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                    : isAtCapacity && !allowExtraWithCpCost
                      ? 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`font-bold ${isSelected ? 'text-emerald-200' : 'text-slate-100'}`}>
                      {trait.name}
                    </span>
                    <FolioTooltip
                      title={trait.name}
                      badge={trait.tier || trait.classification || 'Trait'}
                      badgeColor={trait.tier === 'Elite' ? 'purple' : trait.tier === 'Advanced' ? 'sky' : 'emerald'}
                      description={trait.description || 'No description provided.'}
                      formula={trait.mechanic ? `[${trait.mechanic}]` : undefined}
                      modifiers={traitMods}
                      rules={trait.rules || trait.rule}
                      notes={trait.notes || trait.note}
                      asWrapper={false}
                    />

                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono border shrink-0 ${tierColor}`}>
                      {trait.tier}
                    </span>

                    {trait.classification && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-slate-950 border border-slate-800 text-slate-400 shrink-0 hidden sm:inline-block">
                        {trait.classification}
                      </span>
                    )}

                    {allowExtraWithCpCost && !isSelected && selectedCount >= maxSelectable && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-amber-950/80 border border-amber-500/60 text-amber-300 font-bold shrink-0">
                        +{extraCpCost} CP
                      </span>
                    )}
                  </div>

                  {trait.description && (
                    <p className="text-[11px] text-slate-300 leading-snug">
                      {trait.description}
                    </p>
                  )}
                  {trait.mechanic && (
                    <p className="text-[10px] font-mono text-emerald-400/90 leading-snug">
                      [{trait.mechanic}]
                    </p>
                  )}
                </div>

                <div className="shrink-0 flex items-center pt-0.5">
                  <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    isSelected
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950'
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
            <span>{presentation === 'modal' ? 'Select Traits' : (isOpen ? 'Close' : 'Choose')}</span>
            {presentation === 'modal' ? <Plus size={11} /> : (isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
          </button>
        </div>
      </div>

      {/* Selected Traits Cards */}
      <div className="space-y-1.5 min-h-[26px]">
        {sortedSelectedTraitsWithCostFlag.length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5 block">
            {allowExtraWithCpCost
              ? `No traits selected in this pool yet (Choose ${maxSelectable} free, +${extraCpCost} CP each for extra).`
              : shouldHideCounter
                ? 'No additional traits selected yet.'
                : `No traits selected in this pool yet (Choose up to ${maxSelectable}).`}
          </span>
        ) : (
          sortedSelectedTraitsWithCostFlag.map(({ trait, isExtraPaid }) => {
            const tName = typeof trait === 'object' ? (trait.name || trait.title || trait.id) : String(trait);
            const resolved = resolveTraitRecord(trait);
            const cleanTitle = normalizeTraitName(resolved?.name || tName);
            const desc = resolved?.description || resolved?.desc || '';
            const rawMech = (resolved?.mechanic || resolved?.mechanics || resolved?.bonus || '').replace(/^\[|\]$/g, '').trim();
            const mech = !isDupText(rawMech, desc) ? rawMech : '';
            const tier = resolved?.trait_tier || resolved?.tier;
            const cat = resolved?.classification;
            const traitMods = Array.isArray(resolved?.modifiers) ? resolved.modifiers : [];
            return (
              <div
                key={cleanTitle || tName}
                className={`p-2 rounded-lg border text-xs flex flex-col gap-0.5 ${
                  isExtraPaid ? 'bg-amber-950/30 border-amber-500/50 text-amber-100' : 'bg-slate-900/80 border-slate-700/80 text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Sparkles size={11} className={`shrink-0 ${isExtraPaid ? 'text-amber-400' : 'text-emerald-400'}`} />
                    <FolioTooltip
                      title={cleanTitle}
                      badge={isExtraPaid ? `+${extraCpCost} CP Paid Trait` : (tier || cat || 'Trait')}
                      badgeColor={isExtraPaid ? 'amber' : (tier === 'Elite' ? 'purple' : tier === 'Advanced' ? 'sky' : 'emerald')}
                      description={desc || 'No description provided.'}
                      formula={mech ? `[${mech}]` : undefined}
                      modifiers={traitMods}
                      rules={resolved?.rules || resolved?.special_rules}
                      notes={resolved?.notes || resolved?.note}
                      showInfoIcon={true}
                    >
                      <span className={`font-bold font-mono text-[11px] cursor-help ${isExtraPaid ? 'text-amber-200' : 'text-emerald-200'}`}>
                        {cleanTitle} {isExtraPaid ? `(+${extraCpCost} CP)` : ''}
                      </span>
                    </FolioTooltip>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveTrait && onRemoveTrait(tName)}
                    className="text-slate-400 hover:text-red-400 font-bold ml-1 shrink-0 p-0.5 cursor-pointer"
                    title="Remove trait"
                  >
                    <X size={11} />
                  </button>
                </div>
                {desc && (
                  <p className="text-[11px] text-slate-300 leading-snug pl-4">
                    {desc}
                  </p>
                )}
                {mech && (
                  <p className="text-[10px] font-mono text-emerald-400/90 leading-snug pl-4">
                    [{mech}]
                  </p>
                )}
                <div className="pl-4">
                  <SkillChoiceSelector item={resolved || trait} itemType="trait" compact />
                </div>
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
          subtitle={subtitle || (shouldHideCounter ? `Select additional ${categoryLabel.toLowerCase()}s (open CP budget)` : `Choose ${allowExtraWithCpCost ? `${maxSelectable} free (+${extraCpCost} CP extra)` : `up to ${maxSelectable}`}`)}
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


export default TraitMultiselectPulldown;
