/**
 * @file AdeSourceGroupSection.jsx
 * @description Shared Source / Collection grouping toggle button and collapsible section wrapper
 * for ADE element catalogs (ElementForge, Weaver ElementsTab, DashboardCatalogPanel, StoryElementsDrawer).
 */

import React from 'react';
import {
  ChevronDown,
  FolderOpen,
  Layers,
  Database,
  UserCheck,
  Globe,
  Sparkles
} from 'lucide-react';

const TOGGLE_ACCENTS = {
  cyan: {
    active: 'bg-cyan-950/90 text-cyan-300 border-cyan-500/70 shadow-[0_0_10px_rgba(34,211,238,0.2)]',
    idle: 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700'
  },
  amber: {
    active: 'bg-amber-950/90 text-amber-300 border-amber-500/70 shadow-[0_0_10px_rgba(245,158,11,0.2)]',
    idle: 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700'
  },
  teal: {
    active: 'bg-teal-950/90 text-teal-300 border-teal-500/70 shadow-[0_0_10px_rgba(20,184,166,0.2)]',
    idle: 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700'
  }
};

const GROUP_TONE_STYLES = {
  amber: {
    container: 'border-amber-500/35 bg-amber-950/15',
    headerHover: 'hover:bg-amber-950/30',
    title: 'text-amber-300',
    badge: 'bg-amber-950/90 text-amber-200 border-amber-500/50',
    chevron: 'text-amber-400',
    kindLabel: 'Collection'
  },
  cyan: {
    container: 'border-cyan-500/30 bg-cyan-950/10',
    headerHover: 'hover:bg-cyan-950/25',
    title: 'text-cyan-300',
    badge: 'bg-cyan-950/90 text-cyan-200 border-cyan-500/40',
    chevron: 'text-cyan-400',
    kindLabel: 'Canon DBM'
  },
  purple: {
    container: 'border-purple-500/30 bg-purple-950/10',
    headerHover: 'hover:bg-purple-950/25',
    title: 'text-purple-300',
    badge: 'bg-purple-950/90 text-purple-200 border-purple-500/40',
    chevron: 'text-purple-400',
    kindLabel: 'Folio'
  },
  sky: {
    container: 'border-sky-500/30 bg-sky-950/10',
    headerHover: 'hover:bg-sky-950/25',
    title: 'text-sky-300',
    badge: 'bg-sky-950/90 text-sky-200 border-sky-500/40',
    chevron: 'text-sky-400',
    kindLabel: 'Mounted Layer'
  },
  emerald: {
    container: 'border-emerald-500/30 bg-emerald-950/10',
    headerHover: 'hover:bg-emerald-950/25',
    title: 'text-emerald-300',
    badge: 'bg-emerald-950/90 text-emerald-200 border-emerald-500/40',
    chevron: 'text-emerald-400',
    kindLabel: 'Shared'
  },
  slate: {
    container: 'border-slate-700/80 bg-slate-900/40',
    headerHover: 'hover:bg-slate-800/40',
    title: 'text-slate-200',
    badge: 'bg-slate-900 text-slate-300 border-slate-700',
    chevron: 'text-slate-400',
    kindLabel: 'Module'
  }
};

function renderGroupIcon(group, size = 14) {
  switch (group?.kind) {
    case 'collection':
      return <FolderOpen size={size} className="shrink-0 text-amber-400" aria-hidden="true" />;
    case 'cortex':
      return <Database size={size} className="shrink-0 text-cyan-400" aria-hidden="true" />;
    case 'folio':
      return <UserCheck size={size} className="shrink-0 text-purple-400" aria-hidden="true" />;
    case 'public':
      return <Globe size={size} className="shrink-0 text-emerald-400" aria-hidden="true" />;
    case 'layer':
      return <Layers size={size} className="shrink-0 text-sky-400" aria-hidden="true" />;
    default:
      return <Sparkles size={size} className="shrink-0 text-slate-300" aria-hidden="true" />;
  }
}

export function AdeGroupBySourceToggleButton({
  isGrouped,
  onToggle,
  accent = 'cyan',
  compact = false,
  className = ''
}) {
  const palette = TOGGLE_ACCENTS[accent] || TOGGLE_ACCENTS.cyan;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={Boolean(isGrouped)}
      title="Group elements by Source / Collection"
      className={`${
        compact ? 'px-2 py-1 text-[10px] rounded-lg' : 'px-2.5 py-1.5 text-[11px] rounded-xl'
      } font-mono font-bold uppercase tracking-wider border transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
        isGrouped ? palette.active : palette.idle
      } ${className}`}
    >
      <Layers size={compact ? 11 : 13} aria-hidden="true" />
      <span>Group by Source</span>
    </button>
  );
}

export function AdeSourceGroupSection({
  group,
  isCollapsed = false,
  onToggleCollapse,
  compact = false,
  rightSlot = null,
  children
}) {
  const tone = GROUP_TONE_STYLES[group?.tone] || GROUP_TONE_STYLES.slate;
  const itemCount = Array.isArray(group?.items) ? group.items.length : 0;
  const kindBadge =
    group?.kind === 'layer' && group?.layerDirection
      ? `${group.layerDirection.toUpperCase()} LAYER`
      : tone.kindLabel;

  return (
    <section
      data-testid={`source-group-${group?.id || 'unknown'}`}
      className={`rounded-2xl border ${tone.container} overflow-hidden transition-colors`}
    >
      <div className={`flex items-center justify-between gap-2 ${compact ? 'px-2.5 py-1.5' : 'px-3.5 py-2.5'} border-b ${isCollapsed ? 'border-transparent' : 'border-slate-800/70'} ${tone.headerHover} transition-colors`}>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-expanded={!isCollapsed}
          className="flex-1 flex items-center justify-between gap-2 text-left min-w-0 cursor-pointer"
        >
          <div className="flex items-center gap-2 min-w-0">
            <ChevronDown
              size={compact ? 13 : 15}
              aria-hidden="true"
              className={`${tone.chevron} transition-transform duration-150 shrink-0 ${isCollapsed ? '-rotate-90' : ''}`}
            />
            {renderGroupIcon(group, compact ? 13 : 15)}
            <span className={`${compact ? 'text-[11px]' : 'text-xs'} font-mono font-bold uppercase tracking-wider ${tone.title} break-words`}>
              {group?.label || 'Source Group'}
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-950/80 border border-slate-800 text-slate-400 uppercase shrink-0">
              {kindBadge}
            </span>
          </div>
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shrink-0 ${tone.badge}`}>
            {itemCount}
          </span>
        </button>
        {rightSlot && (
          <div className="shrink-0 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {rightSlot}
          </div>
        )}
      </div>

      {!isCollapsed && (
        <div className={compact ? 'p-2' : 'p-3 sm:p-4'}>
          {children}
        </div>
      )}
    </section>
  );
}

export default AdeSourceGroupSection;
