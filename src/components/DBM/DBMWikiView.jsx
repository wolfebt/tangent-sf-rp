import React, { useState, useMemo, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useItemInteractions } from '../../utils/interactionUtils';
import { useConfirm } from '../../context/ConfirmContext';
import { showToast } from '../../context/ToastContext';
import { 
  Users, 
  ChevronDown, 
  ChevronRight, 
  BookOpen, 
  Layers, 
  Search, 
  Sparkles, 
  Plus, 
  Edit, 
  Trash2, 
  Copy, 
  ExternalLink, 
  RefreshCw, 
  UserCheck, 
  ShieldAlert, 
  Cpu, 
  ArrowLeft, 
  ArrowRight, 
  Flag, 
  Globe, 
  Briefcase, 
  Tag, 
  GraduationCap, 
  Zap,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronsUpDown,
  ChevronsDownUp,
  ArrowDown10,
  ArrowDownAZ
} from 'lucide-react';
import { AudioService } from '../../services/audioService';
import { RingedPlanetLogo } from '../UI/RingedPlanetLogo';
import { USER_GUIDE_SECTIONS } from '../Guide/userGuideData';
import { UserGuideView } from '../Guide/UserGuideView';


import {
  stripDiscrepancyLedger,
  isIntroductionArticle,
  stripMechanicalAuthorityBlock,
  formatCompendiumArticleBody,
  preProcessWikiText,
  resolveCompendiumHref,
  OP_PARENT,
  ARCH_PARENT,
  GAZ_PARENT,
  GEAR_PARENT,
  COMPENDIUM_TABS,
  SECTION_THEMES,
  GAZETTEER_SUBSECTIONS,
  GEAR_SUBSECTIONS,
  resolveArticleSection,
  getSectionIcon,
  CANONICAL_SECTION_ALIASES,
  SUBSECTION_PARENT_MAP
} from './wiki/wikiArticleUtils.js';
import {
  MemoizedMarkdownBody,
  TreeArticleItem,
  HierarchicalArticleNode
} from './wiki/WikiTreeComponents.jsx';

export {
  stripDiscrepancyLedger,
  isIntroductionArticle,
  stripMechanicalAuthorityBlock,
  formatCompendiumArticleBody,
  resolveCompendiumHref,
  resolveArticleSection
};

const CollapsibleSectionNode = ({
  section,
  level = 0,
  expandedSections,
  toggleSection,
  activeArticle,
  onSelectArticle,
  onOpenEdit,
  isAdmin,
  childMap,
  isSearching
}) => {
  const isExpanded = isSearching || Boolean(expandedSections[section.id]);
  const secIcon = getSectionIcon(section.name);
  const hasSubsections = section.subsections && section.subsections.length > 0;
  const hasDirectItems = section.items && section.items.length > 0;

  const isRoot = level === 0;
  const isSub = level === 1;
  const isTruthSec = section.name?.toUpperCase().includes('SOURCE OF TRUTH') || section.name?.toUpperCase().includes('OPERATOR CORE') || section.name?.toUpperCase().includes('ARCHITECT & MODULAR');

  return (
    <div className={`overflow-hidden transition-all ${
      isTruthSec
        ? 'bg-sky-950/30 rounded-lg border border-sky-500/60 mb-2 shadow-[0_0_12px_rgba(56,189,248,0.15)]'
        : isRoot
        ? 'bg-slate-900/40 rounded-lg border border-slate-800/80 mb-1.5'
        : isSub
        ? 'ml-2 my-1 rounded-md border border-slate-800/70 bg-slate-950/70'
        : 'ml-2.5 my-1 rounded border border-slate-800/50 bg-slate-950/90'
    }`}>
      {/* Section Header Button */}
      <button
        type="button"
        onClick={() => toggleSection(section.id)}
        className={`w-full text-left transition-colors flex items-center justify-between border-b group cursor-pointer ${
          isTruthSec
            ? 'px-2.5 py-1.5 bg-sky-950/80 hover:bg-sky-900/80 border-sky-500/50'
            : isRoot
            ? 'px-2.5 py-1.5 bg-slate-900/90 hover:bg-slate-800/80 border-slate-800/60'
            : isSub
            ? 'px-2 py-1.5 bg-slate-950/90 hover:bg-slate-900 border-slate-800/50'
            : 'px-2 py-1 bg-slate-950 hover:bg-slate-900/90 border-slate-800/40'
        }`}
      >
        <div className="flex items-center gap-1.5 min-w-0 pr-1">
          <span className={`transition-colors ${
            isTruthSec ? 'text-sky-300 group-hover:text-white' : isRoot ? 'text-slate-400 group-hover:text-cyan-400' : 'text-slate-400 group-hover:text-amber-400'
          }`}>
            {isExpanded ? <ChevronDown size={isRoot ? 13 : 12} /> : <ChevronRight size={isRoot ? 13 : 12} />}
          </span>
          <span className={`${isRoot ? 'text-sm' : 'text-xs'} shrink-0`}>{secIcon}</span>
          <span className={`truncate font-mono font-bold uppercase tracking-wider ${
            isTruthSec
              ? 'text-xs text-sky-200 group-hover:text-white font-extrabold'
              : isRoot
              ? 'text-xs text-cyan-300 group-hover:text-cyan-200'
              : isSub
              ? 'text-[11px] text-amber-300/90 group-hover:text-amber-200'
              : 'text-[10px] text-slate-300 group-hover:text-slate-100'
          }`}>
            {section.name.replace(/\s*\(SOURCE OF TRUTH\)/gi, '')}
          </span>
        </div>

        <span
          className={`font-mono font-bold shrink-0 ${
            isTruthSec
              ? 'text-[10px] px-1.5 py-0.2 rounded bg-sky-900/90 text-sky-200 border border-sky-400/50'
              : isRoot
              ? 'text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 group-hover:text-cyan-300'
              : isSub
              ? 'text-[9px] px-1 py-0.2 rounded bg-amber-950/60 text-amber-300/90 border border-amber-500/30'
              : 'text-[8px] px-1 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800'
          }`}
          title={`${section.directCount} direct article${section.directCount === 1 ? '' : 's'}${hasSubsections ? `, ${section.totalCount} total in section` : ''}`}
        >
          {section.totalCount}
        </span>
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className={`p-1 space-y-0.5 ${!isRoot ? 'border-l-2 border-slate-800/80 ml-1.5' : ''}`}>
          {/* Direct Articles */}
          {hasDirectItems && section.items.map(item => {
            const isSelected = activeArticle?.id === item.id;
            const children = childMap[item.id] || childMap[item.name?.toLowerCase()] || [];

            return (
              <div key={item.id || item.name} className="flex flex-col">
                <TreeArticleItem
                  item={item}
                  isSelected={isSelected}
                  childrenCount={children.length}
                  prefix="• "
                  onSelect={() => onSelectArticle(item)}
                  onOpenEdit={() => isAdmin && onOpenEdit(item)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-950 border border-cyan-500/70 text-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.25)] font-bold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                />

                {/* Sub-articles */}
                {children.length > 0 && (
                  <div className="pl-3 my-0.5 flex flex-col gap-0.5 border-l-2 border-cyan-500/30 ml-3">
                    {children.map(child => {
                      const isChildSelected = activeArticle?.id === child.id;
                      return (
                        <TreeArticleItem
                          key={child.id || child.name}
                          item={child}
                          isSelected={isChildSelected}
                          childrenCount={0}
                          prefix="↳ "
                          onSelect={() => onSelectArticle(child)}
                          onOpenEdit={() => isAdmin && onOpenEdit(child)}
                          className={`w-full text-left px-2 py-1 rounded text-[11px] transition-colors cursor-pointer ${
                            isChildSelected
                              ? 'text-cyan-200 font-bold bg-cyan-900/50 border border-cyan-500/50'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Nested Subsections */}
          {hasSubsections && section.subsections.map(sub => (
            <CollapsibleSectionNode
              key={sub.id}
              section={sub}
              level={level + 1}
              expandedSections={expandedSections}
              toggleSection={toggleSection}
              activeArticle={activeArticle}
              onSelectArticle={onSelectArticle}
              onOpenEdit={onOpenEdit}
              isAdmin={isAdmin}
              childMap={childMap}
              isSearching={isSearching}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const DBMWikiView = ({
  currentConfig,
  handleCreateNew,
  currentItems,
  handleOpenItem,
  isAdmin = false,
  handleDeleteEntry,
  handleDuplicateEntry,
  urlArticleId = null,
  onArticleSelect = null,
  isLoading = false,
  loadError = '',
  onRetryLoad = null
}) => {
  const confirm = useConfirm();
  const [selectedArticleId, setSelectedArticleId] = useState(() => {
    if (typeof window === 'undefined') return null;
    try {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get('article') || urlParams.get('id') || null;
    } catch {
      return null;
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.innerWidth < 768 ? false : localStorage.getItem('compendium_rail_drawer_open') !== 'false';
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window === 'undefined') return 'operator';
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const tabParam = urlParams.get('tab');
      if (urlParams.get('guide') || tabParam === 'guide') {
        return 'guide';
      }
      if (tabParam && COMPENDIUM_TABS.includes(tabParam)) {
        return tabParam;
      }
      const saved = localStorage.getItem('compendium_active_tab');
      return (COMPENDIUM_TABS.includes(saved) || saved === 'guide') ? saved : 'operator';
    } catch {
      return 'operator';
    }
  });

  const [activeGuideSectionId, setActiveGuideSectionId] = useState(() => {
    if (typeof window === 'undefined') return 'intro';
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const gParam = urlParams.get('guide');
      if (gParam && USER_GUIDE_SECTIONS.some(s => s.id === gParam)) {
        return gParam;
      }
      return localStorage.getItem('compendium_active_guide_section') || 'intro';
    } catch {
      return 'intro';
    }
  });


  const sortMode = 'order';

  const [expandedSections, setExpandedSections] = useState({
    [OP_PARENT]: true,
    [ARCH_PARENT]: true,
    [GAZ_PARENT]: true,
    [GEAR_PARENT]: true
  });

  const [expandedSubsections, setExpandedSubsections] = useState(() => {
    const initial = { Catalogs: true };
    GAZETTEER_SUBSECTIONS.forEach(s => { initial[`gazetteer:${s.key}`] = true; });
    GEAR_SUBSECTIONS.forEach(s => { initial[`gear:${s.key}`] = true; });
    return initial;
  });

  const [expandedArticles, setExpandedArticles] = useState({});

  const toggleSubsection = useCallback((subKey) => {
    AudioService?.playTerminalBeep?.(1080, 0.015);
    setExpandedSubsections(prev => ({
      ...prev,
      [subKey]: !prev[subKey]
    }));
  }, []);

  const toggleDrawer = () => {
    AudioService?.playTerminalBeep?.(1050, 0.02);
    setIsDrawerOpen(prev => {
      const next = !prev;
      try {
        localStorage.setItem('compendium_rail_drawer_open', String(next));
      } catch {}
      return next;
    });
  };

  const toggleSection = (secId) => {
    setExpandedSections(prev => ({
      ...prev,
      [secId]: !prev[secId]
    }));
  };

  const toggleArticleExpand = useCallback((articleId) => {
    if (!articleId) return;
    AudioService?.playTerminalBeep?.(1080, 0.015);
    setExpandedArticles(prev => ({
      ...prev,
      [articleId]: !prev[articleId]
    }));
  }, []);

  // Build hierarchical Source of Truth section trees (Operator & Architect)
  const {
    sections,
    childMap,
    descendantCountMap,
    itemByIdMap,
    articleByDriveIdMap,
    allArticlesFlat,
    articleAncestorsMap,
    allSectionIds
  } = useMemo(() => {
    const rawItems = currentItems || [];

    // Keep canonical Operator, Architect, Gazetteer, and Gear articles (excluding legacy architect archetypes)
    const sourceOfTruthItems = rawItems
      .filter(item => {
        const id = (item.id || '').toLowerCase();
        const sub = (item.subfolder || item.relPath || '').toLowerCase();
        const persp = (item.perspective || '').toLowerCase();
        if (
          id.startsWith('doc-architect-99-archetypes') ||
          sub.startsWith('architect/archetypes') ||
          (id.startsWith('doc-architect-') && (item.name || '').toUpperCase().includes('ARCHETYPES'))
        ) {
          return false;
        }
        return (
          id.startsWith('doc-operator-') ||
          id.startsWith('doc-architect-') ||
          id.startsWith('doc-gazetteer-') ||
          id.startsWith('doc-gear-') ||
          COMPENDIUM_TABS.includes(persp)
        );
      })
      .map(item => {
        const sectionKey = resolveArticleSection(item);
        if (sectionKey === 'architect' && item.name) {
          const cleanName = item.name.replace(/^(?:02|99\.?|\d+(?:\.\d+)*\.?)\s*[-—:]?\s*/, '').trim();
          if (cleanName && cleanName !== item.name) {
            return { ...item, name: cleanName };
          }
        }
        return item;
      });

    const itemMap = new Map();
    const driveIdMap = new Map();
    sourceOfTruthItems.forEach(item => {
      if (item.id) {
        itemMap.set(item.id, item);
        itemMap.set(item.id.toLowerCase(), item);
      }
      if (item.name) itemMap.set(item.name.toLowerCase(), item);
      if (item.driveDocId) {
        driveIdMap.set(String(item.driveDocId).trim(), item);
      }
    });

    const children = {};
    const sectionMap = {
      [OP_PARENT]: [],
      [ARCH_PARENT]: [],
      [GAZ_PARENT]: [],
      [GEAR_PARENT]: []
    };
    const ROOT_PARENTS = new Set([OP_PARENT, ARCH_PARENT, GAZ_PARENT, GEAR_PARENT]);

    sourceOfTruthItems.forEach(item => {
      let p = (item.parent || '').trim();

      // Check if parent is an actual parent article in the compendium
      const parentArticle = !ROOT_PARENTS.has(p)
        ? (itemMap.get(p) || itemMap.get(p.toLowerCase()))
        : null;

      if (parentArticle && parentArticle.id !== item.id) {
        if (!children[parentArticle.id]) children[parentArticle.id] = [];
        children[parentArticle.id].push(item);
        return;
      }

      if (!ROOT_PARENTS.has(p)) {
        const secKey = resolveArticleSection(item);
        p = secKey === 'gazetteer'
          ? GAZ_PARENT
          : secKey === 'gear'
          ? GEAR_PARENT
          : secKey === 'architect'
          ? ARCH_PARENT
          : OP_PARENT;
      }

      if (!sectionMap[p]) sectionMap[p] = [];
      sectionMap[p].push(item);
    });

    // Compute recursive descendant count for each parent article
    const descCounts = {};
    const countDescendants = (artId, visited = new Set()) => {
      if (visited.has(artId)) return 0;
      visited.add(artId);
      const direct = children[artId] || [];
      let total = direct.length;
      for (const ch of direct) {
        total += countDescendants(ch.id, visited);
      }
      descCounts[artId] = total;
      return total;
    };
    sourceOfTruthItems.forEach(item => {
      if (item.id && children[item.id]) {
        countDescendants(item.id);
      }
    });

    const rootSections = [
      {
        id: OP_PARENT,
        name: OP_PARENT,
        isSection: true,
        items: sectionMap[OP_PARENT] || [],
        subsections: [],
        directCount: (sectionMap[OP_PARENT] || []).length,
        totalCount: sourceOfTruthItems.filter(i => resolveArticleSection(i) === 'operator').length,
        count: (sectionMap[OP_PARENT] || []).length
      },
      {
        id: ARCH_PARENT,
        name: ARCH_PARENT,
        isSection: true,
        items: sectionMap[ARCH_PARENT] || [],
        subsections: [],
        directCount: (sectionMap[ARCH_PARENT] || []).length,
        totalCount: sourceOfTruthItems.filter(i => resolveArticleSection(i) === 'architect').length,
        count: (sectionMap[ARCH_PARENT] || []).length
      },
      {
        id: GAZ_PARENT,
        name: GAZ_PARENT,
        isSection: true,
        items: sectionMap[GAZ_PARENT] || [],
        subsections: [],
        directCount: (sectionMap[GAZ_PARENT] || []).length,
        totalCount: sourceOfTruthItems.filter(i => resolveArticleSection(i) === 'gazetteer').length,
        count: (sectionMap[GAZ_PARENT] || []).length
      },
      {
        id: GEAR_PARENT,
        name: GEAR_PARENT,
        isSection: true,
        items: sectionMap[GEAR_PARENT] || [],
        subsections: [],
        directCount: (sectionMap[GEAR_PARENT] || []).length,
        totalCount: sourceOfTruthItems.filter(i => resolveArticleSection(i) === 'gear').length,
        count: (sectionMap[GEAR_PARENT] || []).length
      }
    ].filter(sec => sec.totalCount > 0);

    const ancestorsMap = {};
    const allSecIds = rootSections.map(s => s.id);
    sourceOfTruthItems.forEach(item => {
      const chain = [];
      let curr = item;
      const seen = new Set();
      while (curr && curr.parent && !seen.has(curr.parent)) {
        seen.add(curr.parent);
        const parentArt = itemMap.get(curr.parent) || itemMap.get(String(curr.parent).toLowerCase());
        if (parentArt && parentArt.id !== curr.id) {
          chain.unshift(parentArt.id);
          curr = parentArt;
        } else {
          break;
        }
      }
      ancestorsMap[item.id] = chain;
    });

    return {
      sections: rootSections,
      childMap: children,
      descendantCountMap: descCounts,
      itemByIdMap: itemMap,
      articleByDriveIdMap: driveIdMap,
      allArticlesFlat: sourceOfTruthItems,
      articleAncestorsMap: ancestorsMap,
      allSectionIds: allSecIds
    };
  }, [currentItems]);

  // Partition all articles cleanly across Operator, Architect, Gazetteer, and Gear
  const articlesByTab = useMemo(() => {
    const buckets = { operator: [], architect: [], gazetteer: [], gear: [] };
    (allArticlesFlat || []).forEach(item => {
      const secKey = resolveArticleSection(item);
      if (buckets[secKey]) {
        buckets[secKey].push(item);
      }
    });
    return buckets;
  }, [allArticlesFlat]);

  const mastersByTab = useMemo(() => {
    const rootSet = new Set([OP_PARENT, ARCH_PARENT, GAZ_PARENT, GEAR_PARENT]);
    const out = {};
    COMPENDIUM_TABS.forEach(tabKey => {
      out[tabKey] = (articlesByTab[tabKey] || []).filter(item => {
        const p = (item.parent || '').trim();
        return rootSet.has(p) || item.isMasterDoc || !itemByIdMap.has(p);
      });
    });
    return out;
  }, [articlesByTab, itemByIdMap]);

  const operatorArticles = articlesByTab.operator;
  const architectArticles = articlesByTab.architect;
  const gazetteerArticles = articlesByTab.gazetteer;
  const gearArticles = articlesByTab.gear;

  const operatorMasterArticles = mastersByTab.operator;
  const architectMasterArticles = mastersByTab.architect;
  const gazetteerMasterArticles = mastersByTab.gazetteer;
  const gearMasterArticles = mastersByTab.gear;

  const opCount = operatorArticles.length;
  const archCount = architectArticles.length;
  const gazCount = gazetteerArticles.length;
  const gearCount = gearArticles.length;

  // Sorting helper: Canonical numerical order vs Alphabetical A-Z
  const sortArticles = useCallback((items, mode) => {
    const list = [...(items || [])];
    if (mode === 'alpha') {
      list.sort((a, b) => {
        const titleA = (a.name || '').replace(/^[\d.]+\s*[-—:]?\s*/, '').trim().toLowerCase();
        const titleB = (b.name || '').replace(/^[\d.]+\s*[-—:]?\s*/, '').trim().toLowerCase();
        return titleA.localeCompare(titleB);
      });
    } else {
      list.sort((a, b) => {
        const orderA = Number(a.order);
        const orderB = Number(b.order);
        const hasOrderA = !isNaN(orderA) && a.order !== undefined && a.order !== null;
        const hasOrderB = !isNaN(orderB) && b.order !== undefined && b.order !== null;
        if (hasOrderA && hasOrderB && orderA !== orderB) {
          return orderA - orderB;
        }
        return (a.name || '').localeCompare(b.name || '', undefined, { numeric: true });
      });
    }
    return list;
  }, []);

  const desktopContentRef = useRef(null);

  const resetArticleScrollToTop = useCallback(() => {
    [desktopContentRef.current].forEach((el) => {
      if (!el) return;
      if (typeof el.scrollTo === 'function') {
        try {
          el.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        } catch {
          try {
            el.scrollTo(0, 0);
          } catch {}
        }
      }
      el.scrollTop = 0;
    });
  }, []);

  // Tab Switching Handler
  const handleTabClick = (tabKey) => {
    AudioService?.playTerminalBeep?.(1150, 0.02);
    setActiveTab(tabKey);
    try {
      localStorage.setItem('compendium_active_tab', tabKey);
    } catch {}

    // Ensure drawer is open when switching/clicking tabs
    if (!isDrawerOpen) {
      setIsDrawerOpen(true);
      try {
        localStorage.setItem('compendium_rail_drawer_open', 'true');
      } catch {}
    }

    if (tabKey === 'guide') {
      resetArticleScrollToTop();
      return;
    }

    // If currently selected article is not in the new tab, select the first master article of the new tab
    const targetArticles = articlesByTab[tabKey] || [];
    const targetMasters = mastersByTab[tabKey] || targetArticles;
    const isCurrentInTab = targetArticles.some(a => a.id === activeArticle?.id);
    if (!isCurrentInTab && targetArticles.length > 0) {
      const sorted = sortArticles(targetMasters.length > 0 ? targetMasters : targetArticles, sortMode);
      if (sorted.length > 0) {
        setSelectedArticleId(sorted[0].id);
      }
    }
    resetArticleScrollToTop();
  };

  // Filtered Guide sections when activeTab === 'guide'
  const filteredGuideSections = useMemo(() => {
    if (!searchQuery.trim()) return USER_GUIDE_SECTIONS;
    const q = searchQuery.toLowerCase().trim();
    return USER_GUIDE_SECTIONS.filter(sec => {
      const titleMatch = (sec.title || '').toLowerCase().includes(q) || (sec.fullTitle || '').toLowerCase().includes(q);
      const badgeMatch = (sec.badge || '').toLowerCase().includes(q);
      const leadMatch = (sec.lead || '').toLowerCase().includes(q);
      const sixWMatch = sec.sixW?.some(w => w.toLowerCase().includes(q));
      const sectionMatch = sec.sections?.some(s => s.heading?.toLowerCase().includes(q) || s.content?.toLowerCase().includes(q));
      return titleMatch || badgeMatch || leadMatch || sixWMatch || sectionMatch;
    });
  }, [searchQuery]);

  // Active articles for the selected tab
  const currentTabRawArticles = useMemo(() => {
    return articlesByTab[activeTab] || [];
  }, [activeTab, articlesByTab]);

  const currentTabMasterArticles = useMemo(() => {
    const rawMasters = mastersByTab[activeTab] || [];
    return sortArticles(rawMasters, sortMode);
  }, [activeTab, mastersByTab, sortMode, sortArticles]);

  const subsectionGroups = useMemo(() => {
    if (activeTab !== 'gazetteer' && activeTab !== 'gear') return [];
    const defs = activeTab === 'gazetteer' ? GAZETTEER_SUBSECTIONS : GEAR_SUBSECTIONS;
    const bySub = new Map();
    defs.forEach(d => bySub.set(d.key.toLowerCase(), []));
    const uncategorized = [];

    currentTabMasterArticles.forEach(item => {
      const subKey = String(item.subsection || '').trim().toLowerCase();
      if (subKey && bySub.has(subKey)) {
        bySub.get(subKey).push(item);
      } else {
        uncategorized.push(item);
      }
    });

    const groups = defs
      .map(d => ({
        ...d,
        stateKey: `${activeTab}:${d.key}`,
        items: sortArticles(bySub.get(d.key.toLowerCase()) || [], sortMode)
      }))
      .filter(g => g.items.length > 0);

    if (uncategorized.length > 0) {
      groups.push({
        key: 'Catalogs',
        stateKey: `${activeTab}:Catalogs`,
        title: 'Other Catalogs',
        subtitle: 'Additional Entries',
        icon: SECTION_THEMES[activeTab]?.icon || '📁',
        items: sortArticles(uncategorized, sortMode)
      });
    }
    return groups;
  }, [activeTab, currentTabMasterArticles, sortArticles, sortMode]);

  const sortedCurrentTabArticles = useMemo(() => {
    return sortArticles(currentTabRawArticles, sortMode);
  }, [currentTabRawArticles, sortMode, sortArticles]);

  const filteredTabArticles = useMemo(() => {
    if (!searchQuery.trim()) return sortedCurrentTabArticles;
    const q = searchQuery.toLowerCase().trim();
    return sortedCurrentTabArticles.filter(item => {
      const nameMatch = (item.name || '').toLowerCase().includes(q);
      const fileMatch = (item.fileName || '').toLowerCase().includes(q);
      const subMatch = (item.subsection || '').toLowerCase().includes(q);
      const descMatch = formatCompendiumArticleBody(item.description || item.body || '', item).toLowerCase().includes(q);
      const typeMatch = (item.entry_type || '').toLowerCase().includes(q);
      const noteMatch = (item.note || '').toLowerCase().includes(q);
      const tagMatch = Array.isArray(item.tags)
        ? item.tags.some(t => String(t).toLowerCase().includes(q))
        : typeof item.tags === 'string' && item.tags.toLowerCase().includes(q);
      return nameMatch || fileMatch || subMatch || descMatch || typeMatch || noteMatch || tagMatch;
    });
  }, [sortedCurrentTabArticles, searchQuery]);

  // Check if search matches items in any other Compendium tab
  const otherTabMatches = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return COMPENDIUM_TABS
      .filter(tabKey => tabKey !== activeTab)
      .map(tabKey => {
        const list = articlesByTab[tabKey] || [];
        const matches = list.filter(item => {
          const nameMatch = (item.name || '').toLowerCase().includes(q);
          const fileMatch = (item.fileName || '').toLowerCase().includes(q);
          const subMatch = (item.subsection || '').toLowerCase().includes(q);
          const descMatch = formatCompendiumArticleBody(item.description || item.body || '', item).toLowerCase().includes(q);
          const typeMatch = (item.entry_type || '').toLowerCase().includes(q);
          return nameMatch || fileMatch || subMatch || descMatch || typeMatch;
        });
        return { tabKey, theme: SECTION_THEMES[tabKey], matches };
      })
      .filter(group => group.matches.length > 0);
  }, [searchQuery, activeTab, articlesByTab]);

  // Handle article selection and auto-sync activeTab with the selected article
  const handleSelectArticle = (itemOrId) => {
    if (!itemOrId) return;
    const item = typeof itemOrId === 'string'
      ? (allArticlesFlat || []).find(a => a.id === itemOrId || a.name === itemOrId)
      : itemOrId;
    if (!item) return;

    setSelectedArticleId(item.id);
    onArticleSelect?.(item);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setIsDrawerOpen(false);
    }

    // Auto-expand ancestor folders for this article
    const ancestors = articleAncestorsMap[item.id] || [];
    if (ancestors.length > 0) {
      setExpandedArticles(prev => {
        const next = { ...prev };
        ancestors.forEach(ancId => {
          next[ancId] = true;
        });
        return next;
      });
    }

    // Auto-sync activeTab with the selected article
    const itemSection = resolveArticleSection(item);
    if (item.subsection) {
      const subStateKey = `${itemSection}:${item.subsection}`;
      setExpandedSubsections(prev => (prev[subStateKey] ? prev : { ...prev, [subStateKey]: true }));
    }

    if (activeTab !== itemSection) {
      setActiveTab(itemSection);
      try {
        localStorage.setItem('compendium_active_tab', itemSection);
      } catch {}
    }

    resetArticleScrollToTop();
  };

  // Resolve relative markdown links, Google Docs SSOT cross-links, and [[wiki:...]] links to Compendium articles
  const resolveMarkdownHrefToArticle = useCallback((href, linkText = '') => {
    return resolveCompendiumHref({
      href,
      linkText,
      articles: allArticlesFlat,
      articleByDriveIdMap,
    });
  }, [allArticlesFlat, articleByDriveIdMap]);

  const handleJumpToArticle = (targetName) => {
    const raw = (targetName || '').trim();
    const mdResolved = resolveMarkdownHrefToArticle(raw.startsWith('wiki:') ? raw : `wiki:${raw}`) || resolveMarkdownHrefToArticle(raw);
    if (mdResolved) {
      handleNavigateArticle(mdResolved);
      return;
    }
    const q = raw.toLowerCase();
    const targetItem = (allArticlesFlat || []).find(item => {
      const n = (item.name || '').toLowerCase();
      const fn = (item.fileName || '').toLowerCase();
      return n === q || fn === q || n.endsWith(` ${q}`) || n.includes(q);
    });
    if (targetItem) {
      handleNavigateArticle(targetItem);
    } else {
      showToast({
        type: 'info',
        title: 'Article Not Found',
        text: `Wiki article "${targetName}" does not exist yet.`
      });
    }
  };

  const handleCopyBracketLink = (article) => {
    if (!article) return;
    const bracketStr = `[[${article.name}]]`;
    navigator.clipboard?.writeText(bracketStr);
    AudioService?.playTerminalBeep?.(1350, 0.02);
    showToast({
      type: 'success',
      title: 'Bracket Hyperlink Copied',
      text: `Copied ${bracketStr} to clipboard.`
    });
  };

  // Sync active article when parent URL ?article= / ?id= changes or catalog finishes hydrating
  useEffect(() => {
    if (!urlArticleId || !allArticlesFlat || allArticlesFlat.length === 0) return;
    const rawTarget = String(urlArticleId).trim();
    const lowerTarget = rawTarget.toLowerCase();
    const trimmedTarget = rawTarget.replace(/-1$/, '');
    const matched = allArticlesFlat.find(
      a => a.id === rawTarget ||
           a.id === trimmedTarget ||
           a.name?.toLowerCase() === lowerTarget ||
           a.title?.toLowerCase() === lowerTarget
    );
    if (matched) {
      setSelectedArticleId(matched.id);
      const itemSection = resolveArticleSection(matched);
      if (itemSection && activeTab !== itemSection) {
        setActiveTab(itemSection);
      }
    }
  }, [urlArticleId, allArticlesFlat]);

  // Active selected article object
  const activeArticle = useMemo(() => {
    if (!allArticlesFlat || allArticlesFlat.length === 0) return null;
    if (selectedArticleId) {
      const found = allArticlesFlat.find(item => item.id === selectedArticleId || item.name === selectedArticleId);
      if (found) return found;
    }
    // Default to first article of active tab
    const tabArticles = mastersByTab[activeTab] || articlesByTab[activeTab] || [];
    if (tabArticles && tabArticles.length > 0) {
      const sorted = sortArticles(tabArticles, sortMode);
      return sorted[0] || tabArticles[0];
    }
    return allArticlesFlat[0];
  }, [allArticlesFlat, selectedArticleId, activeTab, mastersByTab, articlesByTab, sortMode, sortArticles]);

  // Keep activeTab and ancestor expansion in sync when activeArticle changes
  useEffect(() => {
    if (activeArticle && activeTab !== 'guide') {
      const itemSection = resolveArticleSection(activeArticle);
      if (activeTab !== itemSection) {
        setActiveTab(itemSection);
      }

      if (activeArticle.subsection) {
        const subStateKey = `${itemSection}:${activeArticle.subsection}`;
        setExpandedSubsections(prev => (prev[subStateKey] ? prev : { ...prev, [subStateKey]: true }));
      }

      const ancestors = articleAncestorsMap[activeArticle.id] || [];
      if (ancestors.length > 0) {
        setExpandedArticles(prev => {
          const needsUpdate = ancestors.some(id => !prev[id]);
          if (!needsUpdate) return prev;
          const next = { ...prev };
          ancestors.forEach(id => {
            next[id] = true;
          });
          return next;
        });
      }
    }
  }, [activeArticle?.id, activeArticle?.subsection, activeTab, articleAncestorsMap]);

  // Reset article reading pane to the top immediately whenever the article, tab, or guide section changes
  useLayoutEffect(() => {
    resetArticleScrollToTop();
    if (typeof requestAnimationFrame !== 'function') return undefined;
    const rafId = requestAnimationFrame(() => {
      resetArticleScrollToTop();
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeArticle?.id, activeTab, activeGuideSectionId, resetArticleScrollToTop]);

  // Expand All / Collapse All handler for the active tab's parent articles & subsections
  const expandableTabParentIds = useMemo(() => {
    return (currentTabRawArticles || [])
      .filter(a => (childMap[a.id] || []).length > 0)
      .map(a => a.id);
  }, [currentTabRawArticles, childMap]);

  const expandableSubsectionKeys = useMemo(() => {
    return subsectionGroups.map(g => g.stateKey);
  }, [subsectionGroups]);

  const hasExpandableGroups = expandableTabParentIds.length > 0 || expandableSubsectionKeys.length > 0;

  const areAllTabParentsExpanded = useMemo(() => {
    if (!hasExpandableGroups) return false;
    const parentsExpanded = expandableTabParentIds.every(id => Boolean(expandedArticles[id]));
    const subsectionsExpanded = expandableSubsectionKeys.every(k => Boolean(expandedSubsections[k]));
    return parentsExpanded && subsectionsExpanded;
  }, [hasExpandableGroups, expandableTabParentIds, expandableSubsectionKeys, expandedArticles, expandedSubsections]);

  const toggleExpandAllTabArticles = () => {
    AudioService?.playTerminalBeep?.(1080, 0.02);
    const shouldExpand = !areAllTabParentsExpanded;
    if (expandableTabParentIds.length > 0) {
      setExpandedArticles(prev => {
        const next = { ...prev };
        expandableTabParentIds.forEach(id => {
          next[id] = shouldExpand;
        });
        return next;
      });
    }
    if (expandableSubsectionKeys.length > 0) {
      setExpandedSubsections(prev => {
        const next = { ...prev };
        expandableSubsectionKeys.forEach(k => {
          next[k] = shouldExpand;
        });
        return next;
      });
    }
  };

  // Sequential reading order within the active tab
  const currentIndex = useMemo(() => {
    if (!activeArticle || !sortedCurrentTabArticles.length) return -1;
    return sortedCurrentTabArticles.findIndex(a => a.id === activeArticle.id);
  }, [activeArticle, sortedCurrentTabArticles]);

  const prevArticle = currentIndex > 0 ? sortedCurrentTabArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex >= 0 && currentIndex < sortedCurrentTabArticles.length - 1 ? sortedCurrentTabArticles[currentIndex + 1] : null;

  // Cross-tab continuous reading bridging (Operator <-> Architect <-> Gazetteer <-> Gear <-> Guide)
  const crossTabPrev = useMemo(() => {
    if (activeTab === 'guide') {
      const gIndex = USER_GUIDE_SECTIONS.findIndex(s => s.id === activeGuideSectionId);
      if (gIndex > 0) {
        return USER_GUIDE_SECTIONS[gIndex - 1];
      }
      for (let i = COMPENDIUM_TABS.length - 1; i >= 0; i--) {
        const list = articlesByTab[COMPENDIUM_TABS[i]] || [];
        if (list.length > 0) {
          const sorted = sortArticles(list, sortMode);
          return sorted[sorted.length - 1] || null;
        }
      }
      return null;
    }
    if (prevArticle) return prevArticle;
    if (!searchQuery.trim()) {
      const curTabIdx = COMPENDIUM_TABS.indexOf(activeTab);
      for (let i = curTabIdx - 1; i >= 0; i--) {
        const list = articlesByTab[COMPENDIUM_TABS[i]] || [];
        if (list.length > 0) {
          const sorted = sortArticles(list, sortMode);
          return sorted[sorted.length - 1] || null;
        }
      }
    }
    return null;
  }, [prevArticle, activeTab, articlesByTab, activeGuideSectionId, sortMode, sortArticles, searchQuery]);

  const crossTabNext = useMemo(() => {
    if (activeTab === 'guide') {
      const gIndex = USER_GUIDE_SECTIONS.findIndex(s => s.id === activeGuideSectionId);
      if (gIndex >= 0 && gIndex < USER_GUIDE_SECTIONS.length - 1) {
        return USER_GUIDE_SECTIONS[gIndex + 1];
      }
      return null;
    }
    if (nextArticle) return nextArticle;
    if (!searchQuery.trim()) {
      const curTabIdx = COMPENDIUM_TABS.indexOf(activeTab);
      for (let i = curTabIdx + 1; i < COMPENDIUM_TABS.length; i++) {
        const list = articlesByTab[COMPENDIUM_TABS[i]] || [];
        if (list.length > 0) {
          const sorted = sortArticles(list, sortMode);
          return sorted[0] || null;
        }
      }
      return USER_GUIDE_SECTIONS[0]; // Transition seamlessly to User Guide Intro!
    }
    return null;
  }, [nextArticle, activeTab, articlesByTab, sortMode, sortArticles, searchQuery, activeGuideSectionId]);

  const currentPrevArticle = activeTab === 'guide' ? crossTabPrev : (prevArticle || crossTabPrev);
  const currentNextArticle = activeTab === 'guide' ? crossTabNext : (nextArticle || crossTabNext);

  const handleNavigateArticle = (targetArticle) => {
    if (!targetArticle) return;
    if (targetArticle.id && USER_GUIDE_SECTIONS.some(s => s.id === targetArticle.id)) {
      setActiveTab('guide');
      setActiveGuideSectionId(targetArticle.id);
      if (typeof window !== 'undefined' && window.innerWidth < 768) setIsDrawerOpen(false);
      try {
        localStorage.setItem('compendium_active_tab', 'guide');
        localStorage.setItem('compendium_active_guide_section', targetArticle.id);
      } catch {}
      resetArticleScrollToTop();
      return;
    }
    handleSelectArticle(targetArticle);
    resetArticleScrollToTop();
  };

  // Keyboard navigation shortcuts (Alt+ArrowLeft / Alt+ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) {
        return;
      }
      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentPrevArticle) handleNavigateArticle(currentPrevArticle);
      } else if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        if (currentNextArticle) handleNavigateArticle(currentNextArticle);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPrevArticle, currentNextArticle]);

  const isFullRulebook = useMemo(() => {
    if (!activeArticle) return false;
    if (activeArticle.isMasterDoc !== undefined) {
      return Boolean(activeArticle.isMasterDoc);
    }
    return (
      activeArticle.parent === OP_PARENT ||
      activeArticle.parent === ARCH_PARENT ||
      activeArticle.parent === GAZ_PARENT ||
      activeArticle.parent === GEAR_PARENT
    );
  }, [activeArticle]);

  const activeAncestorDocs = useMemo(() => {
    if (!activeArticle) return [];
    const ids = articleAncestorsMap[activeArticle.id] || [];
    return ids.map(id => itemByIdMap.get(id)).filter(Boolean);
  }, [activeArticle, articleAncestorsMap, itemByIdMap]);

  const formatBreadcrumbSegment = useCallback((rawName = '', isLeafWithParent = false) => {
    let cleaned = String(rawName)
      .replace(/^\d+(?:\.\d+)*\.?\s*[-—:]?\s*/i, '')
      .replace(/\s*\(SOURCE OF TRUTH\)/gi, '')
      .replace(/\s*\(Lineage Overview\)/gi, '')
      .trim();
    if (isLeafWithParent && (cleaned.includes(': ') || cleaned.includes(' — '))) {
      const parts = cleaned.split(/\s*(?::|—)\s*/);
      cleaned = parts[parts.length - 1].trim() || cleaned;
    }
    return cleaned.toLowerCase();
  }, []);

  const matchingMasterDoc = useMemo(() => {
    if (!activeArticle || !allArticlesFlat || isFullRulebook) return null;

    if (activeArticle.masterDocId && activeArticle.masterDocId !== activeArticle.id) {
      const byMasterId = itemByIdMap.get(activeArticle.masterDocId);
      if (byMasterId) return byMasterId;
    }
    if (activeArticle.parent && activeArticle.parent !== activeArticle.id) {
      const byParentId = itemByIdMap.get(activeArticle.parent);
      if (byParentId) return byParentId;
    }

    const id = activeArticle.id || '';
    const parent = (activeArticle.parent || '').toLowerCase();

    let targetDocId = null;
    if (id.startsWith('3-') || parent.includes('combat')) targetDocId = 'doc-operator-3-00-combat';
    else if (id.startsWith('1-04') || parent.includes('faction')) targetDocId = 'doc-operator-1-04-factions';
    else if (id.startsWith('1-05') || parent.includes('origin')) targetDocId = 'doc-operator-1-05-origins';
    else if (id.startsWith('1-06') || parent.includes('occupation')) targetDocId = 'doc-operator-1-06-occupations';
    else if (id.startsWith('1-07') || parent.includes('skill')) targetDocId = 'doc-operator-1-07-skills';
    else if (id.startsWith('1-08') || parent.includes('feature')) targetDocId = 'doc-operator-1-08-features';
    else if (id.startsWith('1-09') || parent.includes('hindrance')) targetDocId = 'doc-operator-1-09-hindrances';
    else if (id.startsWith('1-10') || parent.includes('scaling')) targetDocId = 'doc-operator-1-10-scaling';
    else if (id.startsWith('2-') || parent.includes('economatrix') || parent.includes('wealth')) targetDocId = 'doc-operator-2-00-economatrix';
    else if (id.startsWith('4-') || parent.includes('metaphysic')) targetDocId = 'doc-operator-4-00-metaphysics';
    else if (id.startsWith('1-01') || parent.includes('character creation')) targetDocId = 'doc-operator-1-01-character-creation';
    else if (id.startsWith('1-02') || parent.includes('archetype')) targetDocId = 'doc-operator-1-02-archetypes';
    else if (id.startsWith('1-03') || parent.includes('species')) targetDocId = 'doc-operator-1-03-species';
    else if (id.startsWith('0-') || parent.includes('manual') || parent.includes('system')) targetDocId = 'doc-operator-1-00-introduction';
    else if (id.startsWith('5-') || parent.includes('architect') || parent.includes('worldbuilding')) targetDocId = 'doc-architect-99-technology';

    if (targetDocId && targetDocId !== activeArticle.id) {
      return itemByIdMap.get(targetDocId) || null;
    }
    return null;
  }, [activeArticle, allArticlesFlat, isFullRulebook, itemByIdMap]);

  const activeParentDoc = useMemo(() => {
    if (!activeArticle || !activeArticle.parent) return null;
    const pDoc = itemByIdMap.get(activeArticle.parent);
    if (pDoc && pDoc.id !== activeArticle.id && pDoc.id !== matchingMasterDoc?.id) {
      return pDoc;
    }
    return null;
  }, [activeArticle, itemByIdMap, matchingMasterDoc]);

  const activeDirectChildren = useMemo(() => {
    if (!activeArticle) return [];
    const list = childMap[activeArticle.id] || [];
    return sortArticles(list, sortMode);
  }, [activeArticle, childMap, sortArticles, sortMode]);

  const activeChapterRootDoc = useMemo(() => {
    if (!activeArticle) return null;
    return matchingMasterDoc || activeArticle;
  }, [activeArticle, matchingMasterDoc]);

  const activeChapterSubDocs = useMemo(() => {
    if (!activeChapterRootDoc) return [];
    const list = childMap[activeChapterRootDoc.id] || [];
    return sortArticles(list, sortMode);
  }, [activeChapterRootDoc, childMap, sortArticles, sortMode]);

  const [isChapterIndexOpen, setIsChapterIndexOpen] = useState(false);

  // Render Inter-Wiki Links for plain text notes / mechanics
  const renderWikiContent = (text) => {
    if (!text) return null;
    const parts = text.split(/(\[\[[^\]]+\]\])/g);

    return parts.map((part, i) => {
      if (part.startsWith('[[') && part.endsWith(']]')) {
        const inner = part.slice(2, -2).trim();
        const [labelPart, targetPart] = inner.includes('|') ? inner.split('|').map(s => s.trim()) : [inner, inner];
        const targetName = targetPart || labelPart;
        const displayLabel = labelPart || targetName;
        const targetItem = resolveMarkdownHrefToArticle(`wiki:${targetName}`);

        return (
          <button
            key={i}
            onClick={() => handleJumpToArticle(targetName)}
            className="text-cyan-400 hover:text-cyan-200 font-bold underline px-1 py-0.5 bg-cyan-950/40 rounded border border-cyan-500/30 transition-all cursor-pointer inline-block"
            title={targetItem ? `Jump to article "${targetItem.name}"` : `Jump to "${targetName}"`}
          >
            📖 {displayLabel}
          </button>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  const slugifyHeading = useCallback((raw = '') =>
    String(raw)
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$1')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/[*_`~]/g, '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, ''), []);

  const extractNodeText = useCallback((nodeChildren) => {
    if (nodeChildren == null) return '';
    if (typeof nodeChildren === 'string' || typeof nodeChildren === 'number') return String(nodeChildren);
    if (Array.isArray(nodeChildren)) return nodeChildren.map(extractNodeText).join('');
    if (nodeChildren.props && nodeChildren.props.children) return extractNodeText(nodeChildren.props.children);
    return '';
  }, []);

  const activeArticleSection = resolveArticleSection(activeArticle);
  const activeArticleTheme = SECTION_THEMES[activeArticleSection] || SECTION_THEMES.operator;
  const activeTabTheme = SECTION_THEMES[activeTab] || null;

  const processedArticleBody = useMemo(() => {
    if (!activeArticle) return '';
    return preProcessWikiText(activeArticle.description || activeArticle.body || '', activeArticle);
  }, [activeArticle]);

  const markdownHandlersRef = useRef({});
  markdownHandlersRef.current = {
    resolveMarkdownHrefToArticle,
    handleNavigateArticle,
    handleJumpToArticle
  };

  const pillPerspective = activeArticle
    ? activeArticleSection
    : (COMPENDIUM_TABS.includes(activeTab) ? activeTab : 'guide');

  const MarkdownComponents = useMemo(() => {
    const pillThemeClasses = SECTION_THEMES[pillPerspective]?.pillThemeClass ||
      'bg-cyan-950/80 text-cyan-300 border-cyan-500/40 shadow-[0_0_6px_rgba(34,211,238,0.18)]';

    return {
      a: ({ node, href, children, ...props }) => {
        const {
          resolveMarkdownHrefToArticle: resolveHref,
          handleNavigateArticle: navArticle,
          handleJumpToArticle: jumpArticle
        } = markdownHandlersRef.current;
        const targetArticle = resolveHref(href, extractNodeText(children));
        if (targetArticle) {
          return (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                navArticle(targetArticle);
              }}
              className="text-cyan-300 hover:text-white font-bold underline px-1.5 py-0.5 bg-cyan-950/60 hover:bg-cyan-900/80 rounded border border-cyan-500/40 transition-all cursor-pointer inline-flex items-center gap-1 shadow-sm"
              title={`Open Compendium Article: ${targetArticle.name}`}
            >
              <span>📖</span>
              <span>{children}</span>
            </button>
          );
        }
        if (href && href.startsWith('wiki:')) {
          const targetName = href.replace('wiki:', '').trim();
          return (
            <button
              type="button"
              onClick={() => jumpArticle(targetName)}
              className="text-cyan-400 hover:text-cyan-200 font-bold underline px-1.5 py-0.5 bg-cyan-950/60 rounded border border-cyan-500/40 transition-all cursor-pointer inline-block shadow-sm"
              title={`Jump to article "${targetName}"`}
            >
              📖 {children}
            </button>
          );
        }
        return <a href={href} className="text-cyan-400 hover:text-cyan-200 underline font-semibold transition-colors" target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
      },
      h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-white mt-6 mb-4 pb-2 border-b border-slate-700/80 uppercase tracking-wide font-sans" {...props} />,
      h2: ({node, children, ...props}) => {
        const slug = slugifyHeading(extractNodeText(children));
        return (
          <h2
            id={slug ? `sec-${slug}` : undefined}
            data-heading-slug={slug || undefined}
            className="text-xl font-bold text-cyan-300 mt-5 mb-3 uppercase tracking-wide scroll-mt-4"
            {...props}
          >
            {children}
          </h2>
        );
      },
      h3: ({node, children, ...props}) => {
        const slug = slugifyHeading(extractNodeText(children));
        return (
          <h3
            id={slug ? `sec-${slug}` : undefined}
            data-heading-slug={slug || undefined}
            className="text-lg font-bold text-amber-300 mt-4 mb-2 uppercase tracking-wider scroll-mt-4"
            {...props}
          >
            {children}
          </h3>
        );
      },
      h4: ({node, ...props}) => <h4 className="text-sm font-bold text-slate-200 mt-3 mb-1 uppercase tracking-wider" {...props} />,
      ul: ({node, ...props}) => <ul className="list-disc pl-5 my-3 space-y-1.5 text-slate-300" {...props} />,
      ol: ({node, ...props}) => <ol className="list-decimal pl-5 my-3 space-y-1.5 text-slate-300" {...props} />,
      li: ({node, ...props}) => <li className="leading-relaxed" {...props} />,
      p: ({node, ...props}) => <p className="my-3 leading-relaxed text-slate-300" {...props} />,
      blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-cyan-500/80 bg-cyan-950/30 pl-4 py-2 my-3 italic text-cyan-200 rounded-r" {...props} />,
      hr: ({node, ...props}) => <hr className="my-6 border-slate-800" {...props} />,
      table: ({node, ...props}) => (
        <div className="overflow-x-auto my-4 rounded-lg border border-cyan-900/60 shadow-md">
          <table className="w-full text-left border-collapse text-xs" {...props} />
        </div>
      ),
      thead: ({node, ...props}) => (
        <thead className="bg-slate-950 text-cyan-300 uppercase tracking-wider font-mono border-b border-cyan-800/60 text-[11px]" {...props} />
      ),
      th: ({node, ...props}) => (
        <th className="p-2.5 font-bold border-r border-slate-800 last:border-r-0 whitespace-nowrap" {...props} />
      ),
      tbody: ({node, ...props}) => (
        <tbody className="divide-y divide-slate-800/60 bg-slate-900/80" {...props} />
      ),
      tr: ({node, ...props}) => (
        <tr className="hover:bg-slate-800/50 transition-colors even:bg-slate-950/40" {...props} />
      ),
      td: ({node, ...props}) => (
        <td className="p-2.5 text-slate-300 border-r border-slate-800/40 last:border-r-0 font-sans leading-snug" {...props} />
      ),
      pre: ({ node, children, ...props }) => (
        <pre
          className="bg-slate-950 p-4 rounded-lg border border-cyan-900/50 overflow-x-auto text-xs my-4 font-mono text-amber-200 leading-relaxed shadow-inner"
          {...props}
        >
          {React.isValidElement(children) ? React.cloneElement(children, { 'data-block-code': 'true' }) : children}
        </pre>
      ),
      code: ({ node, inline, className, children, 'data-block-code': dataBlockCode, ...restProps }) => {
        const textContent = Array.isArray(children)
          ? children.join('')
          : (typeof children === 'string' ? children : '');
        const isBlock = dataBlockCode === 'true' || inline === false || Boolean(className) || textContent.includes('\n');
        if (isBlock) {
          return (
            <code className={className || 'font-mono text-xs text-amber-200'} {...restProps}>
              {children}
            </code>
          );
        }

        return (
          <code
            className={`inline-block px-2 py-0.5 mx-0.5 rounded-full font-mono text-[11px] sm:text-xs font-semibold border shadow-sm align-baseline transition-colors select-text max-w-full break-words ${pillThemeClasses}`}
            {...restProps}
          >
            {children}
          </code>
        );
      },
      strong: ({node, ...props}) => <strong className="font-bold text-white" {...props} />
    };
  }, [pillPerspective, extractNodeText, slugifyHeading]);

  const handleScrollToTop = useCallback(() => {
    AudioService?.playTerminalBeep?.(1250, 0.015);
    [desktopContentRef.current, mobileContentRef.current].forEach((el) => {
      if (!el) return;
      if (typeof el.scrollTo === 'function') {
        el.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        el.scrollTop = 0;
      }
    });
  }, []);

  const railTabButtons = [
    {
      key: 'operator',
      theme: SECTION_THEMES.operator,
      tooltip: `Operator Core Rules (${operatorMasterArticles.length} chapters, ${opCount} total articles)`
    },
    {
      key: 'architect',
      theme: SECTION_THEMES.architect,
      tooltip: `Architect & Modular Matrices (${architectMasterArticles.length} matrices, ${archCount} total articles)`
    },
    {
      key: 'gazetteer',
      theme: SECTION_THEMES.gazetteer,
      tooltip: `Gazetteer: Atlas & Bestiary (${gazCount} catalog${gazCount === 1 ? '' : 's'})`
    },
    {
      key: 'gear',
      theme: SECTION_THEMES.gear,
      tooltip: `Gear: Premade Equipment & Tech (${gearCount} catalog${gearCount === 1 ? '' : 's'})`
    }
  ];

  return (
    <div className="flex-1 flex bg-slate-900 border border-slate-800 rounded-xl overflow-hidden h-full relative shadow-xl">

      {/* DUAL-LAYER RAIL DRAWER */}
      {/* 1. Slim Guidance Rail (Always visible, w-13 sm:w-14) */}
      <aside className="w-13 sm:w-14 bg-slate-950 border-r border-slate-800/90 flex flex-col items-center py-2.5 px-1 select-none shrink-0 z-20 gap-2">
        {/* Drawer Open/Close Toggle Button */}
        <button
          type="button"
          onClick={toggleDrawer}
          className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
            isDrawerOpen 
              ? 'bg-slate-900 border-slate-700 text-cyan-400 hover:bg-slate-800' 
              : 'bg-cyan-950/70 border-cyan-500/50 text-cyan-300 hover:bg-cyan-900 shadow-[0_0_10px_rgba(34,211,238,0.25)]'
          }`}
          title={isDrawerOpen ? "Collapse Compendium Drawer" : "Expand Compendium Drawer"}
          aria-label={isDrawerOpen ? "Collapse Compendium Drawer" : "Expand Compendium Drawer"}
        >
          {isDrawerOpen ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}
        </button>

        <div className="w-8 h-[1px] bg-slate-800 my-0.5" />

        {/* 4 Canonical Compendium Rail Tabs: Operator (Silver), Architect (Gold), Gazetteer (Blue), Gear (Green) */}
        {railTabButtons.map(({ key, theme, tooltip }) => {
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleTabClick(key)}
              className={`group relative w-11 sm:w-12 py-2 px-1 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer select-none border min-h-[52px] ${
                isActive
                  ? theme.railActiveClass
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border-transparent hover:border-slate-800/80'
              }`}
              title={tooltip}
              aria-label={theme.ariaLabel}
            >
              {isActive && (
                <span className={`absolute -left-1 top-2 bottom-2 w-1 rounded-r-full ${theme.railBarClass}`} />
              )}

              <div className={`relative w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg flex items-center justify-center border transition-all ${
                isActive ? theme.railIconActiveClass : theme.railIconIdleClass
              }`}>
                <span className="text-sm leading-none">{theme.icon}</span>
              </div>

              <span className={`font-mono text-[9px] uppercase tracking-wider text-center mt-1 leading-tight select-none transition-colors ${
                isActive ? theme.railLabelActiveClass : theme.railLabelIdleClass
              }`}>
                {theme.railLabel}
              </span>
            </button>
          );
        })}

        <div className="flex-1" />

        {/* User Guide Rail Tab Button (Anchored at bottom of Guide Rail) */}
        <button
          type="button"
          onClick={() => handleTabClick('guide')}
          className={`group relative w-11 sm:w-12 py-2 px-1 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer select-none border min-h-[52px] ${
            activeTab === 'guide'
              ? 'bg-cyan-950/70 border-cyan-400/80 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
              : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/70 border-transparent hover:border-slate-800/80'
          }`}
          title={`Comprehensive User Guide (${USER_GUIDE_SECTIONS.length} sections)`}
          aria-label="Comprehensive User Guide"
        >
          {/* Active Left Indicator Bar */}
          {activeTab === 'guide' && (
            <span className="absolute -left-1 top-2 bottom-2 w-1 rounded-r-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
          )}

          {/* Icon Box with Ringed Planet Icon */}
          <div className={`relative w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg flex items-center justify-center border transition-all ${
            activeTab === 'guide'
              ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
              : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:border-cyan-400'
          }`}>
            <RingedPlanetLogo size={18} />
          </div>

          {/* Label */}
          <span className={`font-mono text-[9px] uppercase tracking-wider text-center mt-1 leading-tight select-none transition-colors ${
            activeTab === 'guide'
              ? 'text-cyan-300 font-extrabold [text-shadow:0_0_8px_rgba(6,182,212,0.7)]'
              : 'text-cyan-400/70 group-hover:text-cyan-200'
          }`}>
            GUIDE
          </span>
        </button>
      </aside>

      {/* 2. Expandable Directory Drawer (Filtered strictly to activeTab) */}
      <aside
        className={`transition-all duration-200 ease-in-out bg-slate-950 border-r border-slate-800 flex flex-col shrink-0 overflow-hidden ${
          isDrawerOpen
            ? 'w-full md:w-80 lg:w-88'
            : 'w-0 border-r-0 pointer-events-none'
        }`}
      >
        <div className="w-full md:w-80 lg:w-88 flex flex-col h-full shrink-0">
          {/* Drawer Top Header */}
          <div className="p-3 border-b border-slate-800 space-y-2.5 bg-slate-950/90 shrink-0">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base leading-none shrink-0">
                  {activeTabTheme ? activeTabTheme.icon : <RingedPlanetLogo size={18} />}
                </span>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-xs uppercase tracking-wider font-mono truncate ${
                      activeTabTheme ? activeTabTheme.titleColorClass : 'text-cyan-300 font-bold'
                    }`}>
                      {activeTabTheme ? activeTabTheme.drawerTitle : 'USER GUIDE'}
                    </span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold border shrink-0 ${
                      activeTabTheme ? activeTabTheme.badgeClass : 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50'
                    }`}>
                      {activeTab === 'guide' ? filteredGuideSections.length : currentTabRawArticles.length}
                    </span>
                  </div>
                  <span className="text-[9.5px] font-mono text-slate-400 truncate">
                    {activeTab === 'operator'
                      ? `1.00 Operator Core (${operatorMasterArticles.length} Chapters)`
                      : activeTab === 'architect'
                      ? `5.00 World & Modular (${architectMasterArticles.length} Matrices)`
                      : activeTab === 'gazetteer'
                      ? 'Atlas & Bestiary Catalogs'
                      : activeTab === 'gear'
                      ? 'Premade Equipment & Tech'
                      : 'Platform & System Manual'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {activeTab !== 'guide' && hasExpandableGroups && !searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={toggleExpandAllTabArticles}
                    className="p-1 rounded text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition-colors cursor-pointer"
                    title={areAllTabParentsExpanded ? 'Collapse All Sub-Sections' : 'Expand All Sub-Sections'}
                  >
                    {areAllTabParentsExpanded ? <ChevronsDownUp size={15} /> : <ChevronsUpDown size={15} />}
                  </button>
                )}
                {isAdmin && activeTab !== 'guide' && (
                  <button
                    onClick={handleCreateNew}
                    className="px-2 py-1 bg-amber-600 hover:bg-amber-500 text-white font-bold text-[10px] uppercase rounded shadow transition-colors flex items-center gap-1 cursor-pointer"
                    title="Create New Article"
                  >
                    <Plus size={11} />
                    <span>New</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleDrawer}
                  className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Collapse Drawer"
                >
                  <PanelLeftClose size={15} />
                </button>
              </div>
            </div>

            {/* Search Row: Search input + Sort Mode button */}
            <div className="flex items-center gap-1.5">
              <div className="relative flex-1 min-w-0">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  placeholder={
                    activeTab === 'guide'
                      ? `Search ${USER_GUIDE_SECTIONS.length} User Guide sections...`
                      : `Search ${currentTabRawArticles.length} ${activeTabTheme?.fullLabel || 'Compendium'} articles...`
                  }
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700/80 text-white pl-8 pr-7 py-1.5 rounded-lg text-xs outline-none focus:border-cyan-500 font-mono shadow-inner transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs px-1 cursor-pointer"
                    title="Clear Search"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Article / Section List Strictly for Active Tab */}
          <div className="flex-1 overflow-y-auto p-2 pb-6 space-y-1">
            {activeTab === 'guide' ? (
              filteredGuideSections.length === 0 ? (
                <div className="p-8 text-center text-slate-500 italic text-xs">
                  No User Guide sections match "{searchQuery}".
                </div>
              ) : (
                filteredGuideSections.map((sec) => {
                  const isSelected = activeGuideSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => {
                        AudioService?.playTerminalBeep?.(1100, 0.02);
                        setActiveGuideSectionId(sec.id);
                        if (typeof window !== 'undefined' && window.innerWidth < 768) setIsDrawerOpen(false);
                        try {
                          localStorage.setItem('compendium_active_guide_section', sec.id);
                        } catch {}
                        resetArticleScrollToTop();
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-between cursor-pointer border ${
                        isSelected
                          ? 'bg-cyan-950/85 border-cyan-500/80 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.3)] font-bold'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border-transparent hover:border-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {sec.id === 'intro' ? (
                          <RingedPlanetLogo size={14} className="shrink-0" />
                        ) : (
                          <span className="text-cyan-400 font-mono text-[10px] w-4 shrink-0 font-bold">
                            {sec.num}.
                          </span>
                        )}
                        <span className="truncate">{sec.title}</span>
                      </div>
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                        {sec.badge}
                      </span>
                    </button>
                  );
                })
              )
            ) : (!currentTabRawArticles || currentTabRawArticles.length === 0) ? (
              isLoading ? (
                <div className="p-8 text-center text-cyan-300 font-mono text-xs flex flex-col items-center gap-2">
                  <RefreshCw size={16} className="animate-spin text-cyan-400" />
                  <span>Loading canonical rules compendium...</span>
                </div>
              ) : loadError ? (
                <div className="p-6 text-center space-y-3 text-xs font-mono">
                  <div className="text-amber-300">{loadError}</div>
                  {onRetryLoad && (
                    <button
                      type="button"
                      onClick={onRetryLoad}
                      className="px-3 py-1.5 rounded-lg bg-sky-950 hover:bg-sky-900 border border-sky-500/60 text-sky-200 font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw size={12} />
                      <span>Retry</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="p-8 text-center text-slate-500 italic text-xs">
                  No articles found in {activeTabTheme?.drawerTitle || 'Compendium'}.
                </div>
              )
            ) : filteredTabArticles.length === 0 ? (
              <div className="p-6 text-center space-y-3">
                <div className="text-slate-500 italic text-xs">
                  No {activeTabTheme?.fullLabel || 'Compendium'} articles match "{searchQuery}".
                </div>
                {otherTabMatches.length > 0 && (
                  <div className="flex flex-col gap-2">
                    {otherTabMatches.map(({ tabKey, theme, matches }) => (
                      <button
                        key={tabKey}
                        type="button"
                        onClick={() => handleTabClick(tabKey)}
                        className={`px-3 py-2 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-2 mx-auto cursor-pointer shadow-md transition-all ${theme.switchBtnClass}`}
                      >
                        <span>Switch to {theme.fullLabel} ({matches.length} match{matches.length === 1 ? '' : 'es'})</span>
                        <ArrowRight size={13} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : searchQuery.trim() ? (
              filteredTabArticles.map((item) => {
                const isSelected = activeArticle?.id === item.id;
                const ancestors = (articleAncestorsMap[item.id] || [])
                  .map(ancId => itemByIdMap.get(ancId)?.name)
                  .filter(Boolean);
                const breadcrumbLabel = ancestors.length > 0
                  ? ancestors.join(' › ')
                  : item.subsection || null;

                return (
                  <TreeArticleItem
                    key={item.id || item.name}
                    item={item}
                    isSelected={isSelected}
                    childrenCount={descendantCountMap[item.id] || 0}
                    prefix={item.isMasterDoc ? `${activeTabTheme?.icon || '📘'} ` : '📄 '}
                    subtitle={breadcrumbLabel}
                    onSelect={() => handleSelectArticle(item)}
                    onOpenEdit={() => isAdmin && handleOpenItem(item, true)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-between cursor-pointer border ${
                      isSelected
                        ? (activeTabTheme?.selectedItemClass || SECTION_THEMES.operator.selectedItemClass)
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border-transparent hover:border-slate-800/80'
                    }`}
                  />
                );
              })
            ) : (activeTab === 'gazetteer' || activeTab === 'gear') && subsectionGroups.length > 0 ? (
              <div className="space-y-2">
                {subsectionGroups.map(group => {
                  const isSubExpanded = expandedSubsections[group.stateKey] !== false;
                  return (
                    <div
                      key={group.stateKey}
                      className={`rounded-lg border overflow-hidden ${activeTabTheme?.subsectionCardClass || 'bg-slate-900/50 border-slate-800'}`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSubsection(group.stateKey)}
                        className={`w-full text-left px-2.5 py-1.5 border-b flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          activeTabTheme?.subsectionHeaderClass || 'bg-slate-900 hover:bg-slate-800 border-slate-800'
                        }`}
                        aria-expanded={isSubExpanded}
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-slate-400 shrink-0">
                            {isSubExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                          </span>
                          <span className="text-xs shrink-0">{group.icon}</span>
                          <div className="flex flex-col min-w-0">
                            <span className={`text-xs uppercase tracking-wider font-mono truncate ${activeTabTheme?.subsectionTitleClass || 'text-white font-bold'}`}>
                              {group.title}
                            </span>
                            {group.subtitle && (
                              <span className="text-[9px] font-mono text-slate-400 truncate">
                                {group.subtitle}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold border shrink-0 ${activeTabTheme?.badgeClass || ''}`}>
                          {group.items.length}
                        </span>
                      </button>

                      {isSubExpanded && (
                        <div className="p-1 space-y-0.5">
                          {group.items.map(masterItem => (
                            <HierarchicalArticleNode
                              key={masterItem.id || masterItem.name}
                              item={masterItem}
                              depth={0}
                              activeTab={activeTab}
                              activeArticle={activeArticle}
                              childMap={childMap}
                              descendantCountMap={descendantCountMap}
                              expandedArticles={expandedArticles}
                              onToggleExpand={toggleArticleExpand}
                              onSelectArticle={handleSelectArticle}
                              onOpenEdit={(target) => handleOpenItem(target, true)}
                              isAdmin={isAdmin}
                              sortArticles={sortArticles}
                              sortMode={sortMode}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              currentTabMasterArticles.map((masterItem) => (
                <HierarchicalArticleNode
                  key={masterItem.id || masterItem.name}
                  item={masterItem}
                  depth={0}
                  activeTab={activeTab}
                  activeArticle={activeArticle}
                  childMap={childMap}
                  descendantCountMap={descendantCountMap}
                  expandedArticles={expandedArticles}
                  onToggleExpand={toggleArticleExpand}
                  onSelectArticle={handleSelectArticle}
                  onOpenEdit={(target) => handleOpenItem(target, true)}
                  isAdmin={isAdmin}
                  sortArticles={sortArticles}
                  sortMode={sortMode}
                />
              ))
            )}
          </div>

          {/* Sidebar Footer */}
          <div className="p-2 border-t border-slate-800/80 bg-slate-950 text-[10px] font-mono flex items-center justify-between shrink-0">
            <span className={activeTabTheme ? activeTabTheme.footerClass : 'text-cyan-400/90 font-bold'}>
              {activeTabTheme ? activeTabTheme.drawerTitle : 'USER GUIDE'}
            </span>
            <span className="text-slate-400">
              {activeTab === 'guide' ? 'TOPICS (0-10)' : sortMode === 'order' ? 'CANONICAL (1-9)' : 'ALPHABETICAL (A-Z)'}
            </span>
            <span className="text-cyan-400 font-bold">
              {activeTab === 'guide' ? `${filteredGuideSections.length} / ${USER_GUIDE_SECTIONS.length}` : `${filteredTabArticles.length} / ${currentTabRawArticles.length}`}
            </span>
          </div>
        </div>
      </aside>

      {/* RIGHT PANEL: Article Viewer / Content Display (Desktop Side-by-Side) */}
      <div className={`flex flex-col flex-1 ${isDrawerOpen ? 'max-md:hidden' : ''} relative h-full overflow-hidden`}>
        {activeTab === 'guide' ? (
          <UserGuideView
            activeSectionId={activeGuideSectionId}
            onSelectSection={(id) => {
              setActiveGuideSectionId(id);
              try {
                localStorage.setItem('compendium_active_guide_section', id);
              } catch {}
              resetArticleScrollToTop();
            }}
            onNavigate={handleNavigateArticle}
            prevItem={currentPrevArticle}
            nextItem={currentNextArticle}
            scrollRef={desktopContentRef}
          />
        ) : (
          <main ref={desktopContentRef} className="flex flex-col flex-1 overflow-y-auto p-3 sm:p-6 lg:p-8 pb-8 bg-transparent scroll-smooth">
          {activeArticle ? (
            <div className="w-full space-y-6">
              {/* Header & Controls */}
              <div className="flex justify-between items-start border-b border-slate-800 pb-4 gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap mb-1">
                    {!isDrawerOpen && (
                      <button
                        type="button"
                        onClick={toggleDrawer}
                        className="mr-1 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-mono font-bold shadow-sm"
                        title="Open Compendium Rail Drawer"
                      >
                        <PanelLeftOpen size={13} />
                        <span>DRAWER</span>
                      </button>
                    )}
                    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 flex-wrap text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => {
                          const firstOp = sortArticles(operatorMasterArticles, sortMode)[0];
                          if (firstOp) handleNavigateArticle(firstOp);
                        }}
                        className="text-cyan-400 hover:text-cyan-200 hover:underline cursor-pointer transition-colors"
                        title="Compendium Home"
                      >
                        {(currentConfig?.label || 'compendium').toLowerCase()}
                      </button>
                      <span className="text-slate-600">/</span>
                      <button
                        type="button"
                        onClick={() => {
                          const targetTab = activeArticleSection;
                          handleTabClick(targetTab);
                          const masterList = mastersByTab[targetTab] || articlesByTab[targetTab] || [];
                          const firstMaster = sortArticles(masterList, sortMode)[0];
                          if (firstMaster) handleNavigateArticle(firstMaster);
                        }}
                        className={`${activeArticleTheme.crumbClass} hover:underline cursor-pointer transition-colors`}
                        title={`View ${activeArticleTheme.fullLabel} Root`}
                      >
                        {activeArticleTheme.fullLabel.toLowerCase()}
                      </button>
                      {activeArticle.subsection && (
                        <>
                          <span className="text-slate-600">/</span>
                          <button
                            type="button"
                            onClick={() => {
                              const subStateKey = `${activeArticleSection}:${activeArticle.subsection}`;
                              setExpandedSubsections(prev => ({ ...prev, [subStateKey]: true }));
                              const matchSub = (articlesByTab[activeArticleSection] || []).find(
                                a => (a.subsection || '').toLowerCase() === activeArticle.subsection.toLowerCase()
                              );
                              if (matchSub) handleNavigateArticle(matchSub);
                            }}
                            className={`${activeArticleTheme.crumbClass} hover:underline cursor-pointer transition-colors`}
                            title={`Jump to ${activeArticle.subsection}`}
                          >
                            {activeArticle.subsection.toLowerCase()}
                          </button>
                        </>
                      )}
                      {activeAncestorDocs.map((anc, idx) => (
                        <React.Fragment key={anc.id}>
                          <span className="text-slate-600">/</span>
                          <button
                            type="button"
                            onClick={() => handleNavigateArticle(anc)}
                            className="text-amber-400 hover:text-amber-200 hover:underline cursor-pointer transition-colors"
                            title={`Jump to: ${anc.name}`}
                          >
                            {formatBreadcrumbSegment(anc.name, idx > 0)}
                          </button>
                        </React.Fragment>
                      ))}
                      <span className="text-slate-600">/</span>
                      <span className="text-slate-300 font-semibold">
                        {formatBreadcrumbSegment(activeArticle.name, activeAncestorDocs.length > 0)}
                      </span>
                    </nav>
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-wide uppercase font-sans">
                    {activeArticle.name}
                  </h1>
                </div>

                {isAdmin ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyBracketLink(activeArticle)}
                      className="px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                      title={`Copy Bracket Hyperlink [[${activeArticle.name}]]`}
                    >
                      <Copy size={12} />
                      <span>[[Link]]</span>
                    </button>
                    <button
                      onClick={() => handleOpenItem(activeArticle, true)}
                      className="px-3.5 py-1.5 bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 border border-amber-500/50 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                    >
                      <Edit size={13} />
                      <span>Edit Article</span>
                    </button>
                    {handleDuplicateEntry && (
                      <button
                        onClick={() => handleDuplicateEntry(activeArticle)}
                        className="px-3.5 py-1.5 bg-cyan-950/50 hover:bg-cyan-900/80 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer flex items-center gap-1.5"
                        title="Duplicate Article"
                      >
                        <Copy size={13} />
                        <span>Duplicate</span>
                      </button>
                    )}
                    {handleDeleteEntry && (
                      <button
                        onClick={() => handleDeleteEntry(activeArticle)}
                        className="px-3 py-1.5 bg-red-950/50 hover:bg-red-900/80 text-red-300 border border-red-500/40 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer flex items-center gap-1.5"
                        title="Delete Article"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyBracketLink(activeArticle)}
                      className="px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                      title={`Copy Bracket Hyperlink [[${activeArticle.name}]]`}
                    >
                      <Copy size={12} />
                      <span>[[Link]]</span>
                    </button>
                    <button
                      onClick={() => handleOpenItem(activeArticle, false)}
                      className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer"
                    >
                      👁️ View Details
                    </button>
                  </div>
                )}
              </div>

              {/* Main Content Body */}
              <div className="bg-slate-950 border border-slate-800/90 p-4 sm:p-6 lg:p-7 rounded-xl text-slate-200 text-sm leading-relaxed shadow-inner">
                <div className="text-slate-300 font-sans">
                  {processedArticleBody ? (
                    <MemoizedMarkdownBody content={processedArticleBody} components={MarkdownComponents} />
                  ) : (
                    <div className="p-8 text-center text-slate-500 italic">
                      No article body content available.
                    </div>
                  )}
                </div>
              </div>

              {/* Game Mechanics Box */}
              {activeArticle.mechanic && !activeArticle.mechanic.startsWith('See full canonical text') && (
                <div className="bg-slate-950 border border-amber-500/40 p-5 rounded-xl text-xs space-y-2 shadow-md">
                  <h4 className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2 text-sm">
                    <span>⚙️</span> Game Mechanics (BASTION Rules)
                  </h4>
                  <div className="text-amber-200 font-mono whitespace-pre-line bg-slate-900/90 p-4 rounded-lg border border-slate-800">
                    {renderWikiContent(activeArticle.mechanic)}
                  </div>
                </div>
              )}

              {/* Guide Box */}
              {activeArticle.guide && !activeArticle.guide.includes('in the game rules library for complete') && (
                <div className="bg-slate-950 border border-cyan-500/40 p-5 rounded-xl text-xs space-y-2 shadow-md">
                  <h4 className="font-bold text-cyan-400 uppercase tracking-wider text-sm flex items-center gap-2">
                    <span>📖</span> Gameplay Instructions
                  </h4>
                  <div className="text-cyan-200 whitespace-pre-line bg-slate-900/90 p-4 rounded-lg border border-slate-800">
                    {renderWikiContent(activeArticle.guide)}
                  </div>
                </div>
              )}

              {/* Notes Box */}
              {activeArticle.note && !activeArticle.note.includes('Complete, unabridged source of truth') && (
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs italic text-slate-400">
                  <span className="font-bold text-slate-300 not-italic uppercase block mb-1 font-mono text-[11px]">
                    Architect Notes:
                  </span>
                  {renderWikiContent(activeArticle.note)}
                </div>
              )}

              {/* Architect Guidance & AI Reference Directives */}
              {(Boolean(activeArticle.keywords) || 
                Boolean(activeArticle.negative_keywords) ||
                (Array.isArray(activeArticle.recommended_species) && activeArticle.recommended_species.length > 0) ||
                (Array.isArray(activeArticle.recommended_factions) && activeArticle.recommended_factions.length > 0) || 
                (Array.isArray(activeArticle.recommended_origins) && activeArticle.recommended_origins.length > 0) || 
                (Array.isArray(activeArticle.recommended_occupations) && activeArticle.recommended_occupations.length > 0) ||
                (Array.isArray(activeArticle.recommended_skills) && activeArticle.recommended_skills.length > 0) ||
                (Array.isArray(activeArticle.recommended_features) && activeArticle.recommended_features.length > 0)) && (
                <div className="bg-slate-950/90 border border-emerald-500/30 p-4 rounded-xl text-xs space-y-3 shadow-md">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold font-mono uppercase tracking-wider text-[11px]">
                    <Sparkles size={13} className="text-emerald-400" />
                    <span>Architect Guidance & AI Directives (Operator & BASTION Reference)</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                    {Array.isArray(activeArticle.recommended_species) && activeArticle.recommended_species.length > 0 && (
                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                        <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-sky-300 uppercase">
                          <Users size={11} className="text-sky-400" />
                          <span>Recommended Species</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {activeArticle.recommended_species.map(sp => (
                            <span key={sp} className="px-2 py-0.5 rounded bg-sky-950/70 border border-sky-500/30 text-sky-200 text-[10px] font-mono">
                              {sp}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {Array.isArray(activeArticle.recommended_factions) && activeArticle.recommended_factions.length > 0 && (
                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                        <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-sky-300 uppercase">
                          <Flag size={11} className="text-sky-400" />
                          <span>Recommended Factions</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {activeArticle.recommended_factions.map(f => (
                            <span key={f} className="px-2 py-0.5 rounded bg-sky-950/70 border border-sky-500/30 text-sky-200 text-[10px] font-mono">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {Array.isArray(activeArticle.recommended_origins) && activeArticle.recommended_origins.length > 0 && (
                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                        <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-300 uppercase">
                          <Globe size={11} className="text-emerald-400" />
                          <span>Recommended Origins</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {activeArticle.recommended_origins.map(o => (
                            <span key={o} className="px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/30 text-emerald-200 text-[10px] font-mono">
                              {o}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {Array.isArray(activeArticle.recommended_occupations) && activeArticle.recommended_occupations.length > 0 && (
                      <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                        <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-amber-300 uppercase">
                          <Briefcase size={11} className="text-amber-400" />
                          <span>Recommended Occupations</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {activeArticle.recommended_occupations.map(oc => (
                            <span key={oc} className="px-2 py-0.5 rounded bg-amber-950/70 border border-amber-500/30 text-amber-200 text-[10px] font-mono">
                              {oc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {((Array.isArray(activeArticle.recommended_skills) && activeArticle.recommended_skills.length > 0) || 
                    (Array.isArray(activeArticle.recommended_features) && activeArticle.recommended_features.length > 0)) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {Array.isArray(activeArticle.recommended_skills) && activeArticle.recommended_skills.length > 0 && (
                        <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-cyan-300 uppercase">
                            <GraduationCap size={11} className="text-cyan-400" />
                            <span>Recommended Skills</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {activeArticle.recommended_skills.map(sk => (
                              <span key={sk} className="px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/30 text-cyan-200 text-[10px] font-mono">
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {Array.isArray(activeArticle.recommended_features) && activeArticle.recommended_features.length > 0 && (
                        <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-violet-300 uppercase">
                            <Zap size={11} className="text-violet-400" />
                            <span>Recommended Features</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {activeArticle.recommended_features.map(feat => (
                              <span key={feat} className="px-2 py-0.5 rounded bg-violet-950/70 border border-violet-500/30 text-violet-200 text-[10px] font-mono">
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {(activeArticle.keywords || activeArticle.negative_keywords) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {activeArticle.keywords && (
                        <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1.5">
                          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-purple-300 uppercase">
                            <Tag size={11} className="text-purple-400" />
                            <span>Guidance Keywords (Directives)</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {String(activeArticle.keywords).split(/[,;\n]+/).map(k => k.trim()).filter(Boolean).map(kw => (
                              <span key={kw} className="px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/30 text-purple-200 text-[10px] font-mono">
                                #{kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeArticle.negative_keywords && (
                        <div className="p-2.5 rounded-lg bg-slate-900/80 border border-rose-900/40 space-y-1.5">
                          <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-rose-300 uppercase">
                            <ShieldAlert size={11} className="text-rose-400" />
                            <span>Negative Keywords (Railguards)</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {String(activeArticle.negative_keywords).split(/[,;\n]+/).map(k => k.trim()).filter(Boolean).map(kw => (
                              <span key={kw} className="px-2 py-0.5 rounded bg-rose-950/70 border border-rose-500/30 text-rose-200 text-[10px] font-mono">
                                ✕ #{kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 italic p-12">
              <p className="mb-4">Select an article from the directory tree on the left to view.</p>
            </div>
          )}
        </main>
        )}

        {/* Collapsible Bottom Chapter Index Drawer */}
        {activeTab !== 'guide' && isChapterIndexOpen && (activeChapterSubDocs.length > 0 || activeDirectChildren.length > 0) && (
          <div className="shrink-0 border-t border-cyan-500/50 bg-slate-950/98 px-4 py-3 max-h-60 overflow-y-auto shadow-[0_-8px_25px_rgba(0,0,0,0.85)] z-20 space-y-2.5">
            <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-800">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 truncate">
                  📂 Chapter Index: {activeChapterRootDoc?.name} ({activeChapterSubDocs.length})
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {matchingMasterDoc && activeArticle?.id !== matchingMasterDoc.id && (
                  <button
                    type="button"
                    onClick={() => handleNavigateArticle(matchingMasterDoc)}
                    className="px-2.5 py-0.5 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                  >
                    📘 Chapter Overview
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsChapterIndexOpen(false)}
                  className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer"
                  title="Collapse Chapter Index Drawer"
                >
                  ▾ Collapse
                </button>
              </div>
            </div>

            {activeDirectChildren.length > 0 && activeArticle?.id !== activeChapterRootDoc?.id && (
              <div className="space-y-1.5 pb-2 border-b border-slate-800/80">
                <div className="text-[10px] font-mono uppercase text-amber-300 font-bold">
                  ↳ Sub-Documents in {activeArticle.name} ({activeDirectChildren.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                  {activeDirectChildren.map(sub => (
                    <button
                      key={`direct-${sub.id}`}
                      type="button"
                      onClick={() => handleNavigateArticle(sub)}
                      className="text-left px-2.5 py-1.5 rounded-lg bg-amber-950/30 hover:bg-amber-900/40 border border-amber-500/40 hover:border-amber-400 transition-all cursor-pointer flex items-center justify-between gap-2 group"
                    >
                      <span className="text-xs font-semibold text-amber-200 group-hover:text-white truncate">
                        📄 {sub.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
              {activeChapterSubDocs.map(sub => {
                const subChildrenCount = descendantCountMap[sub.id] || 0;
                const isCurrent = sub.id === activeArticle?.id || sub.id === activeParentDoc?.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => handleNavigateArticle(sub)}
                    className={`text-left px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2 group ${
                      isCurrent
                        ? 'bg-cyan-950/70 border-cyan-400/80 text-cyan-200 shadow-sm'
                        : 'bg-slate-900/90 hover:bg-slate-800 border-slate-800 hover:border-cyan-500/50 text-slate-200'
                    }`}
                  >
                    <span className="text-xs font-semibold group-hover:text-cyan-300 truncate">
                      {subChildrenCount > 0 ? '📂 ' : '📄 '}
                      {sub.name}
                    </span>
                    {subChildrenCount > 0 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800 shrink-0">
                        {subChildrenCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Compact Anchored Footer: Prev/Next + Article Position + Chapter Index Drawer Toggle + Top */}
        {(activeTab === 'guide' || activeArticle) && (
          <footer className="shrink-0 border-t border-slate-800/90 bg-slate-950 px-3 py-1.5 z-20 relative flex items-center justify-between gap-2 min-h-[36px]">
            {currentPrevArticle ? (
              <button
                type="button"
                onClick={() => handleNavigateArticle(currentPrevArticle)}
                className="group flex items-center gap-2 px-2.5 py-1 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 hover:text-white border border-slate-800 hover:border-cyan-500/50 rounded-lg transition-all cursor-pointer text-left min-w-0 max-w-[34%]"
                title={`Previous: ${currentPrevArticle.title || currentPrevArticle.name} (Alt+Left)`}
              >
                <ArrowLeft size={13} className="text-cyan-400 shrink-0 group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-[10px] font-mono uppercase text-slate-400 shrink-0 hidden sm:inline">Prev:</span>
                <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-200 truncate">
                  {currentPrevArticle.title || currentPrevArticle.name}
                </span>
              </button>
            ) : (
              <div className="w-16" />
            )}

            <div className="flex items-center gap-2 shrink-0 flex-wrap justify-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider text-center">
                {activeTab === 'guide'
                  ? `Guide ${Math.max(1, USER_GUIDE_SECTIONS.findIndex(s => s.id === activeGuideSectionId) + 1)} of ${USER_GUIDE_SECTIONS.length}`
                  : currentIndex >= 0
                  ? `Article ${currentIndex + 1} of ${currentTabRawArticles.length} (${activeTabTheme?.fullLabel || 'Compendium'})`
                  : ''}
              </span>

              {activeTab !== 'guide' && (activeChapterSubDocs.length > 0 || activeDirectChildren.length > 0) && (
                <button
                  type="button"
                  onClick={() => setIsChapterIndexOpen(prev => !prev)}
                  className={`px-2.5 py-0.5 rounded border text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer flex items-center gap-1 ${
                    isChapterIndexOpen
                      ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                      : 'bg-cyan-950/70 hover:bg-cyan-900/90 border-cyan-500/50 hover:border-cyan-400 text-cyan-200'
                  }`}
                  title={isChapterIndexOpen ? 'Collapse Chapter Index Drawer' : `Open Chapter Index Drawer (${activeChapterRootDoc?.name})`}
                >
                  <span>📂 Chapter Index ({activeChapterSubDocs.length})</span>
                  <span>{isChapterIndexOpen ? '▾' : '▴'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleScrollToTop}
                className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 text-cyan-300 text-[10px] font-mono font-bold transition-colors cursor-pointer"
                title="Scroll to Top of Article"
              >
                ↑ TOP
              </button>
            </div>

            {currentNextArticle ? (
              <button
                type="button"
                onClick={() => handleNavigateArticle(currentNextArticle)}
                className="group flex items-center justify-end gap-2 px-2.5 py-1 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 hover:text-white border border-slate-800 hover:border-cyan-500/50 rounded-lg transition-all cursor-pointer text-right min-w-0 max-w-[34%]"
                title={`Next: ${currentNextArticle.title || currentNextArticle.name} (Alt+Right)`}
              >
                <span className="text-[10px] font-mono uppercase text-slate-400 shrink-0 hidden sm:inline">Next:</span>
                <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-200 truncate">
                  {currentNextArticle.title || currentNextArticle.name}
                </span>
                <ArrowRight size={13} className="text-cyan-400 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ) : (
              <div className="w-16" />
            )}
          </footer>
        )}
      </div>
    </div>
  );
};

export default DBMWikiView;
