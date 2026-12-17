import React, { useMemo, useState, useId } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { parseSettingLevel } from '../../../engines/tangentIdentityEngine';

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

const ACCENT_THEME = {
  cyan: {
    selectedRow: 'bg-cyan-950/50 text-cyan-100 ring-1 ring-inset ring-cyan-500/50',
    headerText: 'text-cyan-300',
    activeHeader: 'text-cyan-300 bg-cyan-950/40',
    border: 'border-cyan-500/30',
    focusRing: 'focus-visible:outline-2 focus-visible:outline-cyan-400'
  },
  amber: {
    selectedRow: 'bg-amber-950/45 text-amber-100 ring-1 ring-inset ring-amber-500/50',
    headerText: 'text-amber-300',
    activeHeader: 'text-amber-300 bg-amber-950/40',
    border: 'border-amber-500/30',
    focusRing: 'focus-visible:outline-2 focus-visible:outline-amber-400'
  },
  emerald: {
    selectedRow: 'bg-emerald-950/45 text-emerald-100 ring-1 ring-inset ring-emerald-500/50',
    headerText: 'text-emerald-300',
    activeHeader: 'text-emerald-300 bg-emerald-950/40',
    border: 'border-emerald-500/30',
    focusRing: 'focus-visible:outline-2 focus-visible:outline-emerald-400'
  },
  purple: {
    selectedRow: 'bg-purple-950/45 text-purple-100 ring-1 ring-inset ring-purple-500/50',
    headerText: 'text-purple-300',
    activeHeader: 'text-purple-300 bg-purple-950/40',
    border: 'border-purple-500/30',
    focusRing: 'focus-visible:outline-2 focus-visible:outline-purple-400'
  },
  sky: {
    selectedRow: 'bg-sky-950/45 text-sky-100 ring-1 ring-inset ring-sky-500/50',
    headerText: 'text-sky-300',
    activeHeader: 'text-sky-300 bg-sky-950/40',
    border: 'border-sky-500/30',
    focusRing: 'focus-visible:outline-2 focus-visible:outline-sky-400'
  }
};

/**
 * Extracts explicit setting tier values for a pillar item and emits badge descriptors
 * ONLY for axes whose value differs from standard baseline TL3 / ML3.
 */
export const formatNonBaselineTierTags = (item) => {
  if (!item || typeof item !== 'object') {
    return { tl: null, ml: null, tags: [] };
  }
  const tl = parseSettingLevel(item.tech_level ?? item.techLevel, null);
  const ml = parseSettingLevel(item.meta_level ?? item.metaLevel, null);
  const tags = [];
  if (tl !== null && tl !== 3) {
    tags.push({ axis: 'TL', value: tl, isUpgrade: tl > 3 });
  }
  if (ml !== null && ml !== 3) {
    tags.push({ axis: 'ML', value: ml, isUpgrade: ml > 3 });
  }
  return { tl, ml, tags };
};

/**
 * Reusable accessible sortable list table for compact Persona Guided Creator pillar selection.
 */
export const SortablePillarList = ({
  caption,
  items = [],
  columns = [],
  getRowKey,
  isRowSelected,
  onSelectRow,
  defaultSortKey = 'name',
  defaultSortDir = 'ascending',
  maxHeightClass = 'max-h-[340px]',
  accentTheme = 'cyan',
  emptyMessage = 'No matching entries found.'
}) => {
  const captionId = useId();
  const [sortKey, setSortKey] = useState(defaultSortKey);
  const [sortDir, setSortDir] = useState(defaultSortDir);
  const [sortAnnouncement, setSortAnnouncement] = useState('');

  const theme = ACCENT_THEME[accentTheme] || ACCENT_THEME.cyan;

  const handleSort = (col) => {
    if (!col || col.sortable === false) return;
    const nextDir = sortKey === col.key
      ? (sortDir === 'ascending' ? 'descending' : 'ascending')
      : 'ascending';
    setSortKey(col.key);
    setSortDir(nextDir);
    setSortAnnouncement(`Sorted by ${col.label}, ${nextDir}, ${items.length} rows`);
  };

  const sortedItems = useMemo(() => {
    const activeCol = columns.find(c => c.key === sortKey);
    if (!activeCol) return items;
    const factor = sortDir === 'ascending' ? 1 : -1;

    return [...items].sort((a, b) => {
      const valA = activeCol.sortValue
        ? activeCol.sortValue(a)
        : (a?.[activeCol.key] ?? a?.name ?? a?.title ?? '');
      const valB = activeCol.sortValue
        ? activeCol.sortValue(b)
        : (b?.[activeCol.key] ?? b?.name ?? b?.title ?? '');

      if (activeCol.type === 'number') {
        const numA = Number.isFinite(Number(valA)) ? Number(valA) : 0;
        const numB = Number.isFinite(Number(valB)) ? Number(valB) : 0;
        if (numA !== numB) return factor * (numA - numB);
      } else {
        const cmp = collator.compare(String(valA ?? ''), String(valB ?? ''));
        if (cmp !== 0) return factor * cmp;
      }

      // Deterministic secondary tie-breaker by name
      const nameA = String(a?.name || a?.title || a?.id || '');
      const nameB = String(b?.name || b?.title || b?.id || '');
      return collator.compare(nameA, nameB);
    });
  }, [items, columns, sortKey, sortDir]);

  if (!items || items.length === 0) {
    return (
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/70 text-xs text-slate-400 italic text-center">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div role="status" className="sr-only">
        {sortAnnouncement}
      </div>
      <div
        role="region"
        aria-labelledby={captionId}
        tabIndex={0}
        className={`overflow-x-auto overflow-y-auto custom-scrollbar rounded-xl border border-slate-800 bg-slate-950/80 shadow-inner ${maxHeightClass}`}
      >
        <table className="w-full min-w-[420px] border-collapse text-left text-xs">
          <caption id={captionId} className="sr-only">
            {caption}
          </caption>
          <thead className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <tr>
              {columns.map((col) => {
                const isSortable = col.sortable !== false;
                const isActive = isSortable && sortKey === col.key;
                const alignClass = col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left';
                const justifyClass = col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : 'justify-start';
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={isActive ? sortDir : undefined}
                    className={`${isSortable ? 'p-0' : 'py-2 px-2.5'} ${alignClass} ${col.widthClass || ''} ${isActive ? theme.activeHeader : ''} select-none`}
                  >
                    {isSortable ? (
                      <button
                        type="button"
                        aria-description="Sortable"
                        onClick={() => handleSort(col)}
                        className={`w-full min-h-[28px] py-2 px-2.5 flex items-center gap-1 ${justifyClass} font-mono font-bold uppercase tracking-wider hover:text-white transition-colors cursor-pointer ${theme.focusRing}`}
                      >
                        <span>{col.label}</span>
                        <span aria-hidden="true" className="shrink-0 opacity-80">
                          {isActive ? (
                            sortDir === 'ascending' ? <ArrowUp size={11} /> : <ArrowDown size={11} />
                          ) : (
                            <ArrowUpDown size={10} className="opacity-50" />
                          )}
                        </span>
                      </button>
                    ) : (
                      <span>{col.label}</span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {sortedItems.map((item, idx) => {
              const rowKey = getRowKey ? getRowKey(item, idx) : (item.id || item.name || idx);
              const selected = isRowSelected ? isRowSelected(item) : false;
              return (
                <tr
                  key={rowKey}
                  onClick={() => onSelectRow?.(item)}
                  className={`cursor-pointer transition-colors ${
                    selected
                      ? theme.selectedRow
                      : 'hover:bg-slate-900/90 text-slate-300'
                  }`}
                >
                  {columns.map((col, colIdx) => {
                    const alignClass = col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left';
                    const rendered = col.render ? col.render(item, selected) : (item?.[col.key] ?? '—');
                    return (
                      <td key={col.key} className={`py-1.5 px-2.5 align-middle ${alignClass}`}>
                        {colIdx === 0 ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectRow?.(item);
                            }}
                            aria-pressed={selected}
                            className={`w-full text-left font-semibold cursor-pointer ${theme.focusRing}`}
                          >
                            {rendered}
                          </button>
                        ) : (
                          rendered
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SortablePillarList;
