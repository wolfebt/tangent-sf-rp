/**
 * @file AdeCortexSearchFilterBar.jsx
 * @description Shared OmniCortex DBM-style collapsible Search & Filters drawer,
 * dynamic multi-select Filters popover, and Active Filter Gems bar for ADE catalogs.
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Filter,
  Tag,
  X
} from 'lucide-react';

const ACCENT_TOGGLE_STYLES = {
  cyan: {
    active: 'bg-cyan-950/90 text-cyan-300 border-cyan-500/70 shadow-[0_0_10px_rgba(34,211,238,0.2)]',
    idle: 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
  },
  amber: {
    active: 'bg-amber-950/90 text-amber-300 border-amber-500/70 shadow-[0_0_10px_rgba(245,158,11,0.2)]',
    idle: 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
  },
  purple: {
    active: 'bg-purple-950/90 text-purple-300 border-purple-500/70 shadow-[0_0_10px_rgba(168,85,247,0.2)]',
    idle: 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
  },
  emerald: {
    active: 'bg-emerald-950/90 text-emerald-300 border-emerald-500/70 shadow-[0_0_10px_rgba(16,185,129,0.2)]',
    idle: 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
  }
};

const TONE_CLASSES = {
  cyan: {
    header: 'text-cyan-400',
    pillActive: 'bg-cyan-950 text-cyan-300 border-cyan-500/70 shadow-sm',
    rowActive: 'bg-cyan-950/60 text-cyan-300 border border-cyan-500/40',
    checkbox: 'text-cyan-500 accent-cyan-500',
    gem: 'bg-cyan-950/90 text-cyan-300 border border-cyan-500/60'
  },
  amber: {
    header: 'text-amber-400',
    pillActive: 'bg-amber-950 text-amber-300 border-amber-500/70 shadow-sm',
    rowActive: 'bg-amber-950/60 text-amber-300 border border-amber-500/40',
    checkbox: 'text-amber-500 accent-amber-500',
    gem: 'bg-amber-950/90 text-amber-300 border border-amber-500/60'
  },
  purple: {
    header: 'text-purple-400',
    pillActive: 'bg-purple-950 text-purple-300 border-purple-500/70 shadow-sm',
    rowActive: 'bg-purple-950/70 text-purple-200 border border-purple-500/50',
    checkbox: 'text-purple-500 accent-purple-500',
    gem: 'bg-purple-950/90 text-purple-200 border border-purple-500/60'
  },
  emerald: {
    header: 'text-emerald-400',
    pillActive: 'bg-emerald-950 text-emerald-300 border-emerald-500/70 shadow-sm',
    rowActive: 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/40',
    checkbox: 'text-emerald-500 accent-emerald-500',
    gem: 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/60'
  },
  rose: {
    header: 'text-rose-400',
    pillActive: 'bg-rose-950 text-rose-300 border-rose-500/70 shadow-sm',
    rowActive: 'bg-rose-950/60 text-rose-300 border border-rose-500/40',
    checkbox: 'text-rose-500 accent-rose-500',
    gem: 'bg-rose-950/90 text-rose-300 border border-rose-500/60'
  },
  slate: {
    header: 'text-slate-300',
    pillActive: 'bg-slate-800 text-slate-100 border-slate-500/70 shadow-sm',
    rowActive: 'bg-slate-800/80 text-slate-200 border border-slate-500/40',
    checkbox: 'text-slate-400 accent-slate-400',
    gem: 'bg-slate-900 text-cyan-300 border border-cyan-500/50 shadow-[0_0_8px_rgba(34,211,238,0.2)]'
  }
};

export function AdeCortexSearchToggleButton({
  isOpen,
  onToggle,
  activeFilterCount = 0,
  accent = 'cyan',
  controlsId,
  label = 'Search & Filters',
  compact = false,
  className = ''
}) {
  const palette = ACCENT_TOGGLE_STYLES[accent] || ACCENT_TOGGLE_STYLES.cyan;
  const isActiveState = isOpen || activeFilterCount > 0;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      className={`${compact ? 'px-2.5 py-1 text-[11px] rounded-lg' : 'px-3 py-1.5 text-xs rounded-xl'} font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
        isActiveState ? palette.active : palette.idle
      } ${className}`}
      title="Toggle Search & Filters drawer"
    >
      <Search size={compact ? 12 : 13} aria-hidden="true" />
      <span>{label}</span>
      {activeFilterCount > 0 && (
        <span className="px-1.5 py-0.2 bg-amber-900/80 text-amber-200 border border-amber-500/50 rounded-full text-[10px] font-mono font-bold">
          {activeFilterCount}
        </span>
      )}
      <ChevronDown
        size={compact ? 11 : 12}
        aria-hidden="true"
        className={`transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
      />
    </button>
  );
}

export function AdeCortexSearchFilterDrawer({
  id,
  isOpen,
  onClose,
  searchTerm = '',
  onSearchChange,
  searchPlaceholder = 'Search elements...',
  searchAriaLabel,
  clearSearchAriaLabel = 'Clear search',
  facetSections = [],
  activePopoverFilterCount = 0,
  onClearAllFilters,
  onResetAll,
  hasAnyActiveFilter = false,
  sortBy,
  onSortChange,
  sortOptions = [],
  sortAriaLabel = 'Sort elements',
  compact = false,
  accent = 'cyan',
  className = '',
  extraRightControls = null
}) {
  const [isFiltersPopoverOpen, setIsFiltersPopoverOpen] = useState(false);
  const [filterPopoverSearch, setFilterPopoverSearch] = useState('');
  const filtersDropdownRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setIsFiltersPopoverOpen(false);
      return undefined;
    }
    const handlePointerDown = (e) => {
      if (filtersDropdownRef.current && !filtersDropdownRef.current.contains(e.target)) {
        setIsFiltersPopoverOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFiltersPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const visibleFacetSections = (facetSections || []).filter((sec) => {
    if (!sec) return false;
    if (sec.emptyHidden !== false && (!sec.options || sec.options.length === 0)) return false;
    return true;
  });

  const normalizedPopoverSearch = filterPopoverSearch.trim().toLowerCase();
  const focusBorderClass =
    accent === 'purple'
      ? 'focus:border-purple-500'
      : accent === 'amber'
        ? 'focus:border-amber-500'
        : accent === 'emerald'
          ? 'focus:border-emerald-500'
          : 'focus:border-cyan-500';

  return (
    <div
      id={id}
      className={`${compact ? 'px-3 py-2 gap-2' : 'px-4 py-2.5 gap-2.5'} bg-slate-950/95 border-b border-slate-800 flex flex-wrap items-center justify-between relative z-30 shrink-0 shadow-lg ${className}`}
    >
      <div className={`flex flex-wrap items-center ${compact ? 'gap-1.5' : 'gap-2'} flex-1 min-w-0`}>
        {/* Search Input */}
        <div className={`relative ${compact ? 'flex-1 min-w-[160px]' : 'w-full sm:w-64'}`}>
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchAriaLabel || searchPlaceholder}
            className={`bg-slate-900 border border-slate-700 text-white pl-8 pr-7 py-1.5 rounded-lg text-xs outline-none ${focusBorderClass} w-full shadow-inner font-mono placeholder-slate-500`}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange?.('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs px-1 cursor-pointer"
              title={clearSearchAriaLabel}
              aria-label={clearSearchAriaLabel}
            >
              ✕
            </button>
          )}
        </div>

        {/* Dynamic Multi-Select Filters Pulldown */}
        {visibleFacetSections.length > 0 && (
          <div className="relative" ref={filtersDropdownRef}>
            <button
              type="button"
              onClick={() => setIsFiltersPopoverOpen((prev) => !prev)}
              aria-expanded={isFiltersPopoverOpen}
              className={`${compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-1.5 text-xs'} rounded-lg font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5 cursor-pointer ${
                activePopoverFilterCount > 0
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500/70 shadow-[0_0_10px_rgba(245,158,11,0.25)]'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
              title="Open dynamic multi-select filter options"
            >
              <SlidersHorizontal size={12} aria-hidden="true" />
              <span>Filters</span>
              {activePopoverFilterCount > 0 && (
                <span className="px-1.5 py-0.2 bg-amber-900/80 text-amber-200 border border-amber-500/50 rounded-full text-[10px] font-mono font-bold">
                  {activePopoverFilterCount}
                </span>
              )}
              <ChevronDown
                size={11}
                aria-hidden="true"
                className={`transition-transform duration-150 ${isFiltersPopoverOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isFiltersPopoverOpen && (
              <div className="max-sm:fixed max-sm:inset-x-3 max-sm:top-36 max-sm:w-auto sm:absolute sm:left-0 mt-2 w-72 sm:w-84 bg-slate-900 border-2 border-amber-500/60 rounded-xl shadow-2xl z-50 p-3 flex flex-col gap-3 backdrop-blur-xl">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Filter size={12} aria-hidden="true" />
                    <span>Dynamic Filter Options</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsFiltersPopoverOpen(false)}
                    className="text-slate-400 hover:text-white text-xs px-1 cursor-pointer"
                    aria-label="Close filter options"
                  >
                    ✕
                  </button>
                </div>

                {/* Search within filter options */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search filter options..."
                    aria-label="Search filter options"
                    value={filterPopoverSearch}
                    onChange={(e) => setFilterPopoverSearch(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 text-white px-2.5 pr-7 py-1.5 rounded-lg text-xs outline-none focus:border-amber-500 font-mono"
                  />
                  {filterPopoverSearch && (
                    <button
                      type="button"
                      onClick={() => setFilterPopoverSearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs px-1 cursor-pointer"
                      aria-label="Clear filter options search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
                  {visibleFacetSections.map((sec) => {
                    const tone = TONE_CLASSES[sec.tone] || TONE_CLASSES.cyan;
                    const selectedSet = new Set(sec.selected || []);
                    const filteredOptions = normalizedPopoverSearch
                      ? sec.options.filter((opt) =>
                          String(opt.label || opt.id || '')
                            .toLowerCase()
                            .includes(normalizedPopoverSearch)
                        )
                      : sec.options;

                    if (normalizedPopoverSearch && filteredOptions.length === 0) {
                      return null;
                    }

                    return (
                      <div key={sec.id}>
                        <div className={`text-[10px] font-bold ${tone.header} uppercase tracking-wider mb-1.5 flex justify-between items-center`}>
                          <span className="flex items-center gap-1">
                            {sec.icon === 'tag' && <Tag size={10} aria-hidden="true" />}
                            <span>{sec.label}</span>
                          </span>
                          {selectedSet.size > 0 && typeof sec.onClear === 'function' && (
                            <button
                              type="button"
                              onClick={sec.onClear}
                              className="text-[10px] text-slate-500 hover:text-slate-300 lowercase cursor-pointer"
                            >
                              clear
                            </button>
                          )}
                        </div>

                        {sec.type === 'pills' ? (
                          <div className="flex flex-wrap gap-1.5">
                            {filteredOptions.map((opt) => {
                              const isSelected = selectedSet.has(opt.id);
                              const buttonLabel = opt.pillLabel || `${opt.label} (${opt.count})`;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => sec.onToggle?.(opt.id)}
                                  className={`px-2 py-0.5 rounded text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                    isSelected
                                      ? tone.pillActive
                                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                                  }`}
                                >
                                  {buttonLabel}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="space-y-1">
                            {filteredOptions.map((opt) => {
                              const checked = selectedSet.has(opt.id);
                              return (
                                <label
                                  key={opt.id}
                                  className={`flex items-center justify-between px-2 py-1 rounded text-xs cursor-pointer select-none transition-colors ${
                                    checked
                                      ? tone.rowActive
                                      : 'bg-slate-950/40 text-slate-300 hover:bg-slate-800'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 truncate">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => sec.onToggle?.(opt.id)}
                                      className={`rounded border-slate-700 focus:ring-0 cursor-pointer ${tone.checkbox}`}
                                    />
                                    <span
                                      className={`truncate ${
                                        String(opt.label || '').startsWith('@') ? 'font-mono text-cyan-400' : ''
                                      }`}
                                    >
                                      {opt.label}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono ml-2">({opt.count})</span>
                                </label>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Popover Footer */}
                <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={() => onClearAllFilters?.()}
                    className="text-xs font-bold text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                  >
                    ✕ Clear All
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFiltersPopoverOpen(false)}
                    className="px-3.5 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sort Selector */}
        {Array.isArray(sortOptions) && sortOptions.length > 0 && (
          <select
            aria-label={sortAriaLabel}
            value={sortBy}
            onChange={(e) => onSortChange?.(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-mono outline-none focus:border-cyan-500 cursor-pointer shrink-0"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-slate-950 text-slate-200">
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {extraRightControls}
      </div>

      {(hasAnyActiveFilter || typeof onClose === 'function') && (
        <div className="flex items-center gap-2 ml-auto shrink-0">
          {hasAnyActiveFilter && typeof onResetAll === 'function' && (
            <button
              type="button"
              onClick={onResetAll}
              className="px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-rose-950/70 hover:bg-rose-900 text-rose-300 border border-rose-500/40 transition-colors cursor-pointer"
              title="Clear search and all active filters"
            >
              ✕ Reset
            </button>
          )}
          {typeof onClose === 'function' && (
            <button
              type="button"
              onClick={() => {
                setIsFiltersPopoverOpen(false);
                onClose();
              }}
              className="p-1 text-slate-400 hover:text-white text-xs cursor-pointer"
              title="Collapse Search & Filters Drawer"
              aria-label="Collapse Search & Filters Drawer"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function AdeCortexActiveFilterGems({
  gems = [],
  filteredCount,
  totalCount,
  itemLabel = 'elements',
  onClearAll,
  clearAllLabel = 'Clear All Filters',
  testId,
  className = ''
}) {
  if (!gems || gems.length === 0) return null;

  return (
    <div
      data-testid={testId}
      className={`flex flex-wrap items-center gap-1.5 px-4 py-1.5 bg-slate-950/85 border-b border-slate-800/90 shrink-0 shadow-inner ${className}`}
    >
      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mr-1 font-mono">
        ACTIVE GEMS:
      </span>

      {gems.map((gem) => {
        const tone = TONE_CLASSES[gem.tone] || TONE_CLASSES.cyan;
        return (
          <span
            key={gem.key}
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium ${tone.gem}`}
          >
            <span>{gem.label}</span>
            <button
              type="button"
              onClick={gem.onRemove}
              className="hover:text-white ml-0.5 text-[11px] font-bold cursor-pointer"
              aria-label={gem.removeAriaLabel}
            >
              ✕
            </button>
          </span>
        );
      })}

      {typeof onClearAll === 'function' && (
        <button
          type="button"
          onClick={onClearAll}
          className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-950/80 text-rose-300 border border-rose-500/50 hover:bg-rose-900 transition-colors ml-1 cursor-pointer"
        >
          {clearAllLabel}
        </button>
      )}

      {typeof filteredCount === 'number' && typeof totalCount === 'number' && (
        <span className="text-[10px] font-mono text-slate-400 ml-auto">
          Showing {filteredCount} of {totalCount} {itemLabel}
        </span>
      )}
    </div>
  );
}
