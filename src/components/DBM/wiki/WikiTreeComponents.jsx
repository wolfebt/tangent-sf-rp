import React, { useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ChevronDown,
  ChevronRight,
  Edit,
  Trash2,
  Copy,
  BookOpen,
  Layers,
  Sparkles,
  UserCheck,
  ShieldAlert,
  Cpu,
  Flag,
  Globe,
  Briefcase,
  Tag,
  GraduationCap,
  Zap
} from 'lucide-react';
import { useItemInteractions } from '../../../utils/interactionUtils';
import {
  SECTION_THEMES,
  resolveArticleSection,
  getSectionIcon
} from './wikiArticleUtils.js';

export const MemoizedMarkdownBody = React.memo(({ content, components }) => (
  <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
    {content}
  </ReactMarkdown>
));

export const TreeArticleItem = ({
  item,
  isSelected,
  childrenCount,
  isExpanded,
  onToggleExpand,
  onSelect,
  onOpenEdit,
  className,
  prefix = '📜 ',
  subtitle = null,
  showChevronSlot = false
}) => {
  const interactions = useItemInteractions({
    onSelect,
    onOpenEdit,
    delay: 1500
  });

  const isPrimaryFaction = item.entry_type?.toLowerCase().includes('primary');
  const isGenericTemplate = item.entry_type?.toLowerCase().includes('generic');
  const hasChildren = childrenCount > 0;

  return (
    <div className="flex items-center gap-0.5 w-full min-w-0">
      {hasChildren && onToggleExpand ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleExpand(item.id);
          }}
          className="w-[21px] h-6 flex items-center justify-center rounded hover:bg-slate-800 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer shrink-0"
          title={isExpanded ? 'Collapse Sub-Articles' : `Expand ${childrenCount} Sub-Articles`}
          aria-label={isExpanded ? 'Collapse Sub-Articles' : 'Expand Sub-Articles'}
        >
          {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
        </button>
      ) : showChevronSlot ? (
        <span
          onClick={onSelect}
          className="w-[21px] h-6 shrink-0 cursor-pointer"
          aria-hidden="true"
        />
      ) : null}
      <button
        {...interactions}
        className={className}
        title="Single-click to view article. Double-click (or long press 1.5s+ on mobile) to edit."
      >
        <div className="flex flex-col min-w-0 flex-1 pr-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="shrink-0 text-slate-400">{prefix}</span>
            <span className="truncate">{item.name}</span>
          </div>
          {subtitle && (
            <span className="text-[9.5px] font-mono text-slate-400/90 truncate pl-4 mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {isPrimaryFaction && (
            <span className="text-[8px] px-1 py-0.2 bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 rounded font-mono font-bold tracking-tight">
              PRIMARY
            </span>
          )}
          {isGenericTemplate && (
            <span className="text-[8px] px-1 py-0.2 bg-amber-950/80 text-amber-300 border border-amber-500/40 rounded font-mono font-bold tracking-tight">
              GENERIC
            </span>
          )}

        </div>
      </button>
    </div>
  );
};

export const HierarchicalArticleNode = ({
  item,
  depth = 0,
  activeTab,
  activeArticle,
  childMap,
  descendantCountMap,
  expandedArticles,
  onToggleExpand,
  onSelectArticle,
  onOpenEdit,
  isAdmin,
  sortArticles,
  sortMode
}) => {
  const isSelected = activeArticle?.id === item.id;
  const rawChildren = childMap[item.id] || [];
  const children = useMemo(() => sortArticles(rawChildren, sortMode), [rawChildren, sortArticles, sortMode]);
  const totalDescendants = descendantCountMap[item.id] || children.length;
  const isExpanded = Boolean(expandedArticles[item.id]);

  const activeTheme = SECTION_THEMES[activeTab] || SECTION_THEMES.operator;
  const prefix = depth === 0
    ? `${activeTheme.icon} `
    : children.length > 0
    ? '📂 '
    : '↳ ';

  return (
    <div className="flex flex-col">
      <TreeArticleItem
        item={item}
        isSelected={isSelected}
        childrenCount={totalDescendants}
        isExpanded={isExpanded}
        onToggleExpand={children.length > 0 ? onToggleExpand : null}
        showChevronSlot={true}
        prefix={prefix}
        onSelect={() => {
          onSelectArticle(item);
          if (children.length > 0 && !expandedArticles[item.id]) {
            onToggleExpand(item.id);
          }
        }}
        onOpenEdit={() => isAdmin && onOpenEdit(item)}
        className={`flex-1 min-w-0 text-left px-2 py-1.5 rounded-lg transition-all flex items-center justify-between cursor-pointer border ${
          depth === 0 ? 'text-xs font-semibold' : 'text-[11px] font-medium'
        } ${
          isSelected
            ? activeTheme.selectedItemClass
            : depth === 0
            ? 'text-slate-200 hover:text-white hover:bg-slate-800/60 border-transparent hover:border-slate-800/80'
            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border-transparent'
        }`}
      />

      {children.length > 0 && isExpanded && (
        <div
          className={`pl-2.5 my-0.5 flex flex-col gap-0.5 border-l-2 ml-3 ${activeTheme.treeBorderClass}`}
        >
          {children.map(child => (
            <HierarchicalArticleNode
              key={child.id || child.name}
              item={child}
              depth={depth + 1}
              activeTab={activeTab}
              activeArticle={activeArticle}
              childMap={childMap}
              descendantCountMap={descendantCountMap}
              expandedArticles={expandedArticles}
              onToggleExpand={onToggleExpand}
              onSelectArticle={onSelectArticle}
              onOpenEdit={onOpenEdit}
              isAdmin={isAdmin}
              sortArticles={sortArticles}
              sortMode={sortMode}
            />
          ))}
        </div>
      )}
    </div>
  );
};
