import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Check, Plus, Minus, X, Search, Sparkles, Layers, Info, Shield, Dna, BookOpen, Filter, Lock, ArrowUpDown } from 'lucide-react';
import { ALL_CANONICAL_SKILLS, buildNormalizedSkillsCatalog, resolveAllCortexSkillsFromSpec } from '../../../../data/skillsData';
import { enrichItemWithModifiers } from '../../../../engines/tangentModifierEngine';
import FolioTooltip from '../FolioTooltip';
import { showToast } from '../../../../context/ToastContext';
import { PoolMultiSelectDialog } from './PoolMultiSelectDialog';
import { identityCollator, normalizeSkillRecord, expandSkillGroupPatterns, THEME_STYLES } from './poolExpansionHelpers';

export const SkillPoolRankPulldown = ({
  title = 'Skill Point Pool',
  categoryLabel = 'Society Skills',
  maxSP = 20,
  allocatedSkills = {}, // { [skillName]: rank }
  recommendedSkills = [],
  allSkills = ALL_CANONICAL_SKILLS,
  onUpdateRank,
  onRemoveSkill,
  colorTheme = 'emerald',
  subtitle = '',
  presentation = 'inline'
}) => {
  // Start collapsed for modal presentation; inline expands automatically when SP remains
  const [isOpen, setIsOpen] = useState(() => {
    if (presentation === 'modal') return false;
    const initialSpent = Object.values(allocatedSkills || {}).reduce((acc, rank) => acc + (parseInt(rank, 10) || 0), 0);
    return initialSpent < maxSP;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState(() => {
    return (recommendedSkills && recommendedSkills.length > 0) ? 'recommended' : 'all';
  });
  const [activeGroupFilter, setActiveGroupFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name-asc');
  const theme = THEME_STYLES[colorTheme] || THEME_STYLES.emerald;
  const dropdownRef = useRef(null);

  const skillCatalog = useMemo(() => {
    const raw = allSkills?.length > 0 ? allSkills : ALL_CANONICAL_SKILLS;
    return buildNormalizedSkillsCatalog(raw, { includeSkillGroups: false }).map(normalizeSkillRecord);
  }, [allSkills]);

  // Calculate total spent SP
  const spentSP = useMemo(() => {
    return Object.values(allocatedSkills).reduce((acc, rank) => acc + (parseInt(rank, 10) || 0), 0);
  }, [allocatedSkills]);

  const spRemaining = Math.max(0, maxSP - spentSP);

  // Expand group expressions (e.g. "Vocations", "Any Social Skills", "Disciplines", "Stealth and one Social or Vocation Skill")
  const { items: recommendedItems, packageNotes, groupFilters } = useMemo(() => {
    return expandSkillGroupPatterns(recommendedSkills, skillCatalog);
  }, [recommendedSkills, skillCatalog]);

  // Derived Category Filter Chips
  const skillCategoryChips = useMemo(() => {
    const list = (viewMode === 'recommended' && recommendedItems.length > 0 && groupFilters.length > 1) ? groupFilters : ['All'];
    const chips = [...list.filter(g => g !== 'All')];
    return ['All', ...chips];
  }, [viewMode, recommendedItems, groupFilters]);

  // Displayed items in pulldown tray
  const displayedItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sourceList = (viewMode === 'recommended' && recommendedItems.length > 0) ? recommendedItems : skillCatalog;

    return sourceList.filter(item => {
      const name = (item.name || item.title || '').toLowerCase();
      const group = (item.group || '').toLowerCase();
      const sub = (item.subcategory || item.groupLabel || '').toLowerCase();
      const sourceTag = (item.sourceTag || '').toLowerCase();

      // Group filter check
      if (activeGroupFilter !== 'All') {
        const target = activeGroupFilter.toLowerCase();
        const targetSingular = target.endsWith('s') ? target.slice(0, -1) : target;
        const matchesGroup = (
          group.includes(target) || group.includes(targetSingular) ||
          sub.includes(target) || sub.includes(targetSingular) ||
          sourceTag.includes(target) || sourceTag.includes(targetSingular)
        );
        if (!matchesGroup) return false;
      }

      if (!query) return true;
      const kw = (item.keywords || '').toLowerCase();
      const negKw = (item.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(item.recommended_tl) ? item.recommended_tl.join(' ') : String(item.recommended_tl || '');
      const recMl = Array.isArray(item.recommended_ml) ? item.recommended_ml.join(' ') : String(item.recommended_ml || '');
      return (
        name.includes(query) ||
        group.includes(query) ||
        sub.includes(query) ||
        sourceTag.includes(query) ||
        kw.includes(query) ||
        negKw.includes(query) ||
        recTl.includes(query) ||
        recMl.includes(query) ||
        (item.description && item.description.toLowerCase().includes(query))
      );
    }).sort((a, b) => {
      const aName = a.name || a.title || '';
      const bName = b.name || b.title || '';
      if (sortBy === 'name-desc') return identityCollator.compare(bName, aName);
      if (sortBy === 'group') {
        const gCmp = identityCollator.compare(a.groupLabel || a.group || '', b.groupLabel || b.group || '');
        if (gCmp !== 0) return gCmp;
      } else if (sortBy === 'allocated') {
        const aRank = parseInt(allocatedSkills[aName], 10) || 0;
        const bRank = parseInt(allocatedSkills[bName], 10) || 0;
        if (aRank !== bRank) return bRank - aRank;
      }
      return identityCollator.compare(aName, bName);
    });
  }, [viewMode, recommendedItems, skillCatalog, searchQuery, activeGroupFilter, sortBy, allocatedSkills]);

  const sortedAllocatedEntries = useMemo(() => {
    return Object.entries(allocatedSkills || {})
      .filter(([_, rank]) => (parseInt(rank, 10) || 0) > 0)
      .sort(([aName], [bName]) => identityCollator.compare(aName, bName));
  }, [allocatedSkills]);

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

  // If maxSP is 0 or nil and nothing is allocated, do not render
  if ((!maxSP || maxSP <= 0) && (!allocatedSkills || Object.keys(allocatedSkills).length === 0)) {
    return null;
  }

  const spBadge = (
    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
      spRemaining === 0
        ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
        : 'bg-slate-900 border-slate-700 text-cyan-300'
    }`}>
      {spentSP} / {maxSP} SP Spent ({spRemaining} SP Left)
    </span>
  );

  const skillTrayBody = (
    <>
      {packageNotes.length > 0 && (
        <div className="p-2 rounded-lg bg-sky-950/40 border border-sky-500/40 flex items-start gap-2 text-xs text-sky-200">
          <Layers className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-bold text-[10px] uppercase tracking-wider text-sky-300 block">
              Package Group Requirements:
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
            placeholder={viewMode === 'recommended' ? `Search ${recommendedItems.length} candidate skills...` : 'Search all skills...'}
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
            aria-label="Sort skills"
            className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[10px] text-slate-200 font-mono outline-none"
          >
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="group">Category</option>
            <option value="allocated">Allocated First</option>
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
            All Skills ({skillCatalog.length})
          </button>
        </div>
      </div>

      {/* Group Filter Chips */}
      {skillCategoryChips.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[10px] font-mono no-scrollbar shrink-0">
          <Filter size={11} className="text-slate-500 shrink-0" />
          {skillCategoryChips.map(grp => (
            <button
              key={grp}
              type="button"
              onClick={() => setActiveGroupFilter(grp)}
              className={`px-2 py-0.5 rounded-full border transition-all shrink-0 cursor-pointer ${
                activeGroupFilter === grp
                  ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 font-bold shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      )}

      {/* Skill Items List */}
      <div className="space-y-1.5 flex-1">
        {displayedItems.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 font-mono">
            No matching skills found.
          </div>
        ) : (
          displayedItems.map((sk) => {
            const sName = sk.name || sk.title;
            const allocatedRank = parseInt(allocatedSkills[sName], 10) || 0;
            const canAdd = spRemaining > 0 && allocatedRank < 11;
            const canSub = allocatedRank > 0;
            const grpBadge = sk.groupLabel || sk.subcategory || sk.group;

            return (
              <div
                key={sName}
                className={`p-2 rounded-lg border text-xs transition-all flex items-center justify-between gap-2 ${
                  allocatedRank > 0
                    ? 'bg-emerald-950/60 border-emerald-400/80 text-emerald-100 shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-start gap-2 flex-1 min-w-0">
                  {presentation === 'modal' && (
                    <button
                      type="button"
                      onClick={() => {
                        if (allocatedRank > 0) {
                          onRemoveSkill && onRemoveSkill(sName);
                        } else if (spRemaining > 0) {
                          onUpdateRank && onUpdateRank(sName, 1, 1);
                        }
                      }}
                      disabled={allocatedRank === 0 && spRemaining <= 0}
                      aria-label={allocatedRank > 0 ? `Remove ${sName}` : `Select ${sName}`}
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors cursor-pointer disabled:opacity-40 ${
                        allocatedRank > 0
                          ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                          : 'bg-slate-950 border-slate-700 text-transparent hover:border-emerald-500/60'
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </button>
                  )}

                  <div className="space-y-0.5 flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`font-bold truncate ${allocatedRank > 0 ? 'text-emerald-200' : 'text-slate-200'}`}>
                        {sName}
                      </span>
                      {grpBadge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-slate-950 border border-slate-800 text-slate-400">
                          {grpBadge}
                        </span>
                      )}
                      {allocatedRank > 6 && (
                        <span
                          className="text-[9px] px-1 py-0.2 rounded bg-amber-950/70 border border-amber-500/50 text-amber-300 font-mono"
                          title="Recommended creation limit is Rank 6 (Trained/Professional). Rank 7-11 allowed for specialized persona concept."
                        >
                          Specialized (R{allocatedRank})
                        </span>
                      )}
                    </div>
                    {sk.description && (
                      <p className="text-[10px] text-slate-400 line-clamp-1 leading-relaxed">
                        {sk.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Rank Stepper Controls */}
                <div className="flex items-center gap-1 shrink-0">
                  {spRemaining >= 5 && (allocatedRank + 5 <= 11) && (
                    <button
                      type="button"
                      onClick={() => onUpdateRank && onUpdateRank(sName, allocatedRank + 5, 5)}
                      className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-emerald-700 text-[9px] font-mono text-emerald-300 font-bold border border-slate-700 transition-colors cursor-pointer"
                      title="Allocate +5 SP"
                    >
                      +5
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={!canSub}
                    onClick={() => {
                      if (allocatedRank > 1) {
                        onUpdateRank && onUpdateRank(sName, allocatedRank - 1, -1);
                      } else {
                        onRemoveSkill && onRemoveSkill(sName);
                      }
                    }}
                    className="w-5 h-5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                    title="Reduce 1 rank"
                  >
                    <Minus size={10} />
                  </button>

                  <span className="w-6 text-center font-mono font-bold text-xs text-emerald-300">
                    {allocatedRank > 0 ? `+${allocatedRank}` : '0'}
                  </span>

                  <button
                    type="button"
                    disabled={!canAdd}
                    onClick={() => onUpdateRank && onUpdateRank(sName, allocatedRank + 1, 1)}
                    className={`w-5 h-5 rounded disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold text-xs cursor-pointer ${
                      canAdd ? theme.btn : 'bg-slate-800 text-slate-500'
                    }`}
                    title={allocatedRank >= 11 ? "Creation Cap reached (Max Rank 11)" : "Add 1 rank"}
                  >
                    <Plus size={10} />
                  </button>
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
          <BookOpen size={12} className={theme.text} />
          <span>{title}</span>
          {subtitle && <span className="text-slate-500 font-normal">({subtitle})</span>}
        </span>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {spBadge}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-bold border transition-all flex items-center gap-1 cursor-pointer ${
              isOpen && presentation !== 'modal'
                ? 'bg-slate-800 border-slate-600 text-white'
                : `${theme.bg} ${theme.border} ${theme.text} hover:text-white`
            }`}
          >
            <span>{presentation === 'modal' ? 'Allocate Skills' : (isOpen ? 'Close' : 'Allocate')}</span>
            {presentation === 'modal' ? <Plus size={11} /> : (isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
          </button>
        </div>
      </div>

      {/* Allocated Skills Display */}
      <div className="flex flex-wrap gap-1.5 min-h-[26px]">
        {sortedAllocatedEntries.length === 0 ? (
          <span className="text-[10px] text-slate-500 italic py-0.5">
            No skill ranks allocated yet ({maxSP} SP pool available).
          </span>
        ) : (
          sortedAllocatedEntries.map(([sName, rank]) => {
            const numRank = parseInt(rank, 10) || 0;
            return (
              <div
                key={sName}
                className={`px-2 py-0.5 rounded text-[10px] font-mono border font-bold flex items-center gap-1.5 ${theme.tag}`}
              >
                <span className="text-slate-200">{sName}</span>
                <span className={`font-bold ${theme.text}`}>+{numRank}</span>
                <div className="flex items-center gap-0.5 ml-1 border-l border-slate-700 pl-1">
                  <button
                    type="button"
                    disabled={spRemaining < 1 || numRank >= 11}
                    onClick={() => onUpdateRank && onUpdateRank(sName, numRank + 1, 1)}
                    className="text-cyan-400 hover:text-cyan-200 disabled:opacity-30 disabled:cursor-not-allowed font-bold px-0.5 cursor-pointer"
                    title={numRank >= 11 ? "Creation cap reached (Rank 11)" : "Add 1 rank"}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (numRank > 1) {
                        onUpdateRank && onUpdateRank(sName, numRank - 1, -1);
                      } else {
                        onRemoveSkill && onRemoveSkill(sName);
                      }
                    }}
                    className="text-red-400 hover:text-red-200 font-bold px-0.5 cursor-pointer"
                    title="Reduce 1 rank"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSkill && onRemoveSkill(sName)}
                    className="text-slate-500 hover:text-red-400 font-bold ml-0.5 cursor-pointer"
                    title="Remove skill"
                  >
                    <X size={10} />
                  </button>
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
          subtitle={subtitle || `${maxSP} SP pool available • Rank 11 creation cap`}
          badgeContent={spBadge}
          theme={theme}
        >
          {skillTrayBody}
        </PoolMultiSelectDialog>
      ) : (
        isOpen && (
          <div className="p-3 bg-slate-950 border border-slate-700 rounded-lg space-y-2.5 shadow-2xl animate-in fade-in-50 duration-100 mt-1 flex flex-col">
            {skillTrayBody}
          </div>
        )
      )}
    </div>
  );
};

export default SkillPoolRankPulldown;
