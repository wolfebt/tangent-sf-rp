/**
 * @file ScenarioOutlinerTree.jsx
 * @description Outliner tree hierarchy and modal components for ADE Scenario Workspace.
 * Handles drag-and-drop hierarchy reordering, relative reordering, expansion toggling,
 * element creation modals, and breadcrumb path resolution.
 */

import React, { useState, useRef, useEffect, useMemo, useDeferredValue } from 'react';
import { 
  Plus, 
  Search, 
  Layers, 
  Box, 
  Undo2, 
  Redo2, 
  Upload, 
  GripVertical, 
  ChevronRight, 
  ChevronDown, 
  Eye, 
  EyeOff, 
  FolderTree, 
  List, 
  Link2, 
  Edit3, 
  Trash2 
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { getTypePillStyle, ELEMENT_TYPES, normalizeElementType } from '../ElementForge/elementSchemas';
import { useStoryActions, useCampaignStorage, useCampaignLayers } from '../../../context/CampaignContext';
import { showToast } from '../../../context/ToastContext';
import { confirmTypedDeletion } from '../../../utils/confirmationUtils';
import { batchIngestAimeFiles } from '../../../services/aimeAssetFileService';
import { AudioService } from '../../../services/audioService';
import { getBreadcrumbPath } from '../../../utils/scenarioTreeEngine.js';
import { buildActiveScenarioLinkIndex, isElementLinkedUsingIndex } from '../hooks/useUnifiedAdeCatalog';

const OUTLINER_ELEMENTS_BATCH = 40;

export { getBreadcrumbPath };

// ── OUTLINER TREE NODE ──
export const TreeNode = ({ 
  node, 
  activeId, 
  onSelect, 
  onDelete, 
  onMove, 
  onReorderRelative, 
  onAddChild, 
  onExport, 
  onExportMD, 
  onExportPDF, 
  isReadOnly = false,
  depth = 0,
  filterQuery = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [dropPosition, setDropPosition] = useState(null); // 'above' | 'inside' | 'below' | null
  const hasChildren = node.children && node.children.length > 0;
  
  // Filter matching
  const matchesSelf = !filterQuery || 
    (node.title || '').toLowerCase().includes(filterQuery.toLowerCase()) ||
    (node.type || '').toLowerCase().includes(filterQuery.toLowerCase());

  const checkHasMatchingDescendants = (n) => {
    if (!filterQuery) return true;
    if ((n.title || '').toLowerCase().includes(filterQuery.toLowerCase())) return true;
    if ((n.type || '').toLowerCase().includes(filterQuery.toLowerCase())) return true;
    if (n.children && n.children.length > 0) {
      return n.children.some(checkHasMatchingDescendants);
    }
    return false;
  };

  const hasMatchingDescendants = checkHasMatchingDescendants(node);

  if (!matchesSelf && !hasMatchingDescendants) return null;

  const handleDragStart = (e) => {
    if (isReadOnly) {
      e.preventDefault();
      return;
    }
    e.stopPropagation();
    e.dataTransfer.setData('text/plain', node.id);
    e.dataTransfer.setData('tangent-scenario-id', node.id);
    e.dataTransfer.setData('application/x-tangent-scenario', JSON.stringify({
      id: node.id,
      title: node.title,
      type: node.type,
      content: node.content
    }));
    e.dataTransfer.effectAllowed = 'copyMove';
  };

  const handleDragOver = (e) => {
    if (isReadOnly) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetY = e.clientY - rect.top;
    const ratio = offsetY / rect.height;

    if (ratio < 0.25) {
      setDropPosition('above');
    } else if (ratio > 0.75) {
      setDropPosition('below');
    } else {
      setDropPosition('inside');
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDropPosition(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDropPosition(null);
    if (isReadOnly) return;
    const pos = dropPosition;
    const draggedId = e.dataTransfer.getData('tangent-scenario-id') || e.dataTransfer.getData('text/plain');
    if (draggedId && draggedId !== node.id) {
      if (onReorderRelative && (pos === 'above' || pos === 'below')) {
        onReorderRelative(draggedId, node.id, pos);
      } else if (onMove) {
        onMove(draggedId, node.id);
      }
    }
  };

  return (
    <div className="flex flex-col min-w-max group select-none relative font-mono">
      <div 
        draggable={!isReadOnly}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex items-center py-1.5 px-2 cursor-pointer transition-all justify-between rounded-lg relative my-0.5 ${
          dropPosition === 'inside'
            ? 'bg-cyan-950/90 border-2 border-cyan-400 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.5)]' 
            : activeId === node.id 
            ? 'bg-cyan-950/80 border-l-2 border-cyan-400 text-white font-semibold shadow-sm' 
            : 'hover:bg-slate-800/60 border-l-2 border-transparent text-slate-300'
        }`}
        style={{ paddingLeft: `${depth * 0.85 + 0.5}rem` }}
        onClick={() => onSelect(node.id)}
      >
        {/* Drop Indicators */}
        {dropPosition === 'above' && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_8px_#22d3ee] z-10" />
        )}
        {dropPosition === 'below' && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_8px_#22d3ee] z-10" />
        )}

        <div className="flex items-start gap-1.5 min-w-0 flex-1 pr-2">
          <span 
            className={`w-3.5 text-center text-[11px] text-slate-400 shrink-0 ${hasChildren ? 'hover:text-cyan-300' : 'opacity-0'}`}
            onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
          >
            {isExpanded ? '▼' : '▶'}
          </span>
          <span className="text-slate-600 hover:text-cyan-400 text-[10px] cursor-grab active:cursor-grabbing shrink-0" title="Drag to reorder">
            ⣿
          </span>
          <div className="flex flex-col min-w-0 flex-1 items-start">
            <span className={`inline-block px-1.5 py-0.2 text-[8px] font-extrabold uppercase tracking-wider rounded border leading-tight mb-0.5 shadow-sm ${getTypePillStyle(node.type)}`}>
              {node.type || 'Element'}
            </span>
            <span className="text-xs font-medium break-words whitespace-normal leading-snug text-slate-200">
              {node.title || 'Untitled'}
            </span>
          </div>
        </div>

        {/* Tree Node Actions */}
        {!isReadOnly && (
          <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity ml-2 shrink-0">
            {onAddChild && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddChild(node.id);
                }}
                title="Add Sub-Element"
                className="p-1 text-[10px] bg-cyan-950/80 hover:bg-cyan-800 border border-cyan-500/50 text-cyan-300 rounded leading-none transition-colors"
              >
                +
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(node.id, node.title);
                }}
                title="Delete this element"
                className="p-1 text-[10px] bg-red-950/80 hover:bg-red-800 border border-red-500/60 text-red-300 rounded leading-none transition-colors"
              >
                🗑️
              </button>
            )}
          </div>
        )}
      </div>

      {isExpanded && hasChildren && (
        <div className="flex flex-col">
          {node.children.map(child => (
            <TreeNode 
              key={child.id} 
              node={child} 
              activeId={activeId} 
              onSelect={onSelect} 
              onDelete={onDelete} 
              onMove={onMove} 
              onReorderRelative={onReorderRelative} 
              onAddChild={onAddChild} 
              onExport={onExport} 
              onExportMD={onExportMD} 
              onExportPDF={onExportPDF} 
              isReadOnly={isReadOnly}
              depth={depth + 1} 
              filterQuery={filterQuery}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ── ADD ELEMENT MODAL ──
export const AddElementModal = ({ isOpen, onClose, onAdd, defaultParentId, onImport }) => {
  const [type, setType] = useState('Story Arc');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [customFields, setCustomFields] = useState([{ id: uuidv4(), label: '', value: '' }]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const validCustomFields = customFields
      .filter(f => f.label.trim() !== '')
      .map(f => ({ id: f.id || uuidv4(), label: f.label.trim(), value: f.value }));

    onAdd({ 
      type: normalizeElementType(type), 
      title, 
      content,
      imageUrl: '',
      fields: {},
      parentId: defaultParentId || null,
      customFields: validCustomFields
    });
    setTitle('');
    setContent('');
    setCustomFields([{ id: uuidv4(), label: '', value: '' }]);
    setType('Story Arc');
    onClose();
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto font-mono"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-5 w-full max-w-lg flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
          <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
            <Plus size={15} className="text-cyan-400" />
            Add Story Element
          </h3>
          {onImport && (
            <div>
              <input 
                type="file" 
                accept=".json" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={(e) => { onImport(e, defaultParentId); onClose(); }}
              />
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Import Element JSON"
                className="px-2.5 py-1 bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-300 text-xs font-bold rounded-lg uppercase transition-colors flex items-center gap-1 cursor-pointer"
              >
                📥 Import JSON
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Element Type
            </label>
            <select
              value={type}
              onChange={e => setType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl p-2.5 outline-none focus:border-cyan-400 font-mono font-bold cursor-pointer"
            >
              {[...ELEMENT_TYPES].sort((a, b) => a.localeCompare(b)).map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
              Element Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Infiltration of Sub-Level 4..."
              className="w-full bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl p-2.5 outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl uppercase tracking-wider transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
            >
              Create Element
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/// ── CANONICAL WIKI CATEGORIES ──
const WIKI_CATEGORIES = [
  { id: 'Persona', label: 'Personas & NPCs', icon: '👤', types: ['Persona'] },
  { id: 'Species', label: 'Species & Xenology', icon: '🌿', types: ['Species'] },
  { id: 'Faction', label: 'Factions & Orgs', icon: '⚔️', types: ['Faction'] },
  { id: 'Property', label: 'Property & Tech', icon: '🚀', types: ['Property'] },
  { id: 'Metaphysics', label: 'Metaphysics & Psionics', icon: '✨', types: ['Metaphysics'] },
  { id: 'Setting', label: 'Settings, Worlds & Maps', icon: '🏰', types: ['Setting', 'World', 'Map', 'Universe'] },
  { id: 'Lore', label: 'Philosophy, Clues & Handouts', icon: '📜', types: ['Philosophy', 'Clue', 'Handout'] },
  { id: 'Custom', label: 'Scenes, Arcs & Custom', icon: '🧩', types: ['Custom', 'Scene', 'Story Arc', 'Adventure', 'Encounter'] }
];

// ── ZONE 1: DUAL-MODE OUTLINER RAIL (Left Column: Scenarios & World Elements) ──
export const ScenarioOutlinerRail = ({
  isTreeExpanded,
  outlinerTab,
  setOutlinerTab,
  elementsCatalog = [],
  activeScenarioId,
  setActiveScenarioId,
  handleOpenAddModal,
  setEditingModalElement,
  setIsEditElementModalOpen,
  outlinerElementTypeFilter,
  setOutlinerElementTypeFilter,
  searchFilter,
  setSearchFilter,
  scenarios = [],
  handleDeleteElement,
  moveStory,
  reorderRelativeScenario,
  filteredOutlinerElements = [],
  activeNode,
  handleInsertMention,
  handleToggleLinkElement,
  onSwitchView,
  updateSavedElement: propUpdateSavedElement,
  addStory: propAddStory,
  isStoryReadOnly: propIsReadOnly,
  perspectiveMode = 'architect'
}) => {
  const {
    undoScenarioTree,
    redoScenarioTree,
    deleteSavedElement,
    updateSavedElement: contextUpdateSavedElement,
    batchUpdateSavedElements,
    addStory: contextAddStory
  } = useStoryActions();
  const { isStoryReadOnly: ctxReadOnly = false } = useCampaignStorage();
  const { layerStack = null } = useCampaignLayers();
  const isStoryReadOnly = propIsReadOnly ?? ctxReadOnly;
  const updateSavedElement = propUpdateSavedElement || contextUpdateSavedElement;
  const addStory = propAddStory || contextAddStory;
  const [layerFilter, setLayerFilter] = useState('all');

  const hasMountedLayers = useMemo(() => {
    if (!layerStack) return false;
    return (
      (layerStack.up?.length || 0) +
      (layerStack.side?.filter((s) => s?.active)?.length || 0) +
      (layerStack.down?.length || 0) >
      0
    );
  }, [layerStack]);

  const [elementsViewMode, setElementsViewMode] = useState(() => {
    try {
      return localStorage.getItem('tangent_ade_elements_view_mode') || 'wiki_tree';
    } catch (_) {
      return 'wiki_tree';
    }
  });

  const [expandedCategories, setExpandedCategories] = useState(() => ({}));

  const [previewElementId, setPreviewElementId] = useState(null);
  const [isDraggingFilesOverRail, setIsDraggingFilesOverRail] = useState(false);
  const [outlinerElementsLimit, setOutlinerElementsLimit] = useState(OUTLINER_ELEMENTS_BATCH);
  const fileInputRef = useRef(null);
  const deferredSearchFilter = useDeferredValue(searchFilter);

  useEffect(() => {
    setOutlinerElementsLimit(OUTLINER_ELEMENTS_BATCH);
  }, [deferredSearchFilter, outlinerElementTypeFilter, elementsViewMode]);

  const activeNodeLinkIndex = useMemo(
    () => buildActiveScenarioLinkIndex(activeNode),
    [activeNode]
  );

  // Order linked elements first and apply deferred search filtering for responsive Quick-Insert
  const orderedOutlinerElements = useMemo(() => {
    const q = String(deferredSearchFilter || '').trim().toLowerCase();
    const list = (filteredOutlinerElements || []).filter((el) => {
      if (!el) return false;
      if (hasMountedLayers && layerFilter !== 'all') {
        const dir = el.layerDirection || 'self';
        if (dir !== layerFilter) return false;
      }
      if (!q) return true;
      return (
        (el.title || '').toLowerCase().includes(q) ||
        (el.type || '').toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      const aLinked = isElementLinkedUsingIndex(a, activeNodeLinkIndex) ? 0 : 1;
      const bLinked = isElementLinkedUsingIndex(b, activeNodeLinkIndex) ? 0 : 1;
      if (aLinked !== bLinked) return aLinked - bLinked;
      return String(a.title || '').localeCompare(String(b.title || ''));
    });
  }, [filteredOutlinerElements, deferredSearchFilter, activeNodeLinkIndex, hasMountedLayers, layerFilter]);

  const visibleFlatOutlinerElements = useMemo(
    () =>
      orderedOutlinerElements.length > outlinerElementsLimit
        ? orderedOutlinerElements.slice(0, outlinerElementsLimit)
        : orderedOutlinerElements,
    [orderedOutlinerElements, outlinerElementsLimit]
  );

  const toggleCategory = (catId) => {
    setExpandedCategories(prev => {
      const isCurrentlyExpanded = Boolean(prev[catId] ?? (searchFilter && true));
      return {
        ...prev,
        [catId]: !isCurrentlyExpanded
      };
    });
  };

  const handleViewModeChange = (mode) => {
    setElementsViewMode(mode);
    try {
      localStorage.setItem('tangent_ade_elements_view_mode', mode);
    } catch (_) {}
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          redoScenarioTree?.();
        } else {
          e.preventDefault();
          undoScenarioTree?.();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redoScenarioTree?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undoScenarioTree, redoScenarioTree]);

  // File import processor for .aime, .json, .zip, .md files
  const processImportFiles = async (files) => {
    if (isStoryReadOnly) {
      showToast?.({ type: 'warning', text: 'Story is read-only; imports are disabled.' });
      return;
    }
    if (!files || files.length === 0) return;
    let elementCount = 0;
    let scenarioCount = 0;

    const results = await batchIngestAimeFiles(files);
    const elementsToSave = [];

    for (const res of results) {
      if (!res.success || !res.element) {
        console.warn('Direct file parse failed for', res.fileName, res.error);
        continue;
      }
      const parsed = res.element;
      if (!res.fromBundle && (parsed.type === 'Scenario' || parsed.type === 'Adventure')) {
        if (typeof addStory === 'function') {
          addStory(parsed);
          scenarioCount++;
        }
      } else {
        elementsToSave.push(parsed);
      }
    }

    if (elementsToSave.length > 0) {
      if (elementsToSave.length > 1 && typeof batchUpdateSavedElements === 'function') {
        const savedList = await batchUpdateSavedElements(elementsToSave);
        elementCount = Array.isArray(savedList) ? savedList.length : elementsToSave.length;
      } else if (typeof updateSavedElement === 'function') {
        for (const el of elementsToSave) {
          const saved = await updateSavedElement(el.id, el);
          if (saved !== false && saved !== null) elementCount++;
        }
      }
    }

    if (elementCount > 0 || scenarioCount > 0) {
      AudioService.playCriticalChime(true);
      showToast({
        type: 'success',
        text: `✓ Imported ${elementCount} element(s)${scenarioCount > 0 ? ` and ${scenarioCount} scenario(s)` : ''} into Story Module!`
      });
    } else {
      showToast({
        type: 'warning',
        text: 'No compatible elements or scenarios were found in the selected files.'
      });
    }
  };

  const handleRailDragOver = (e) => {
    if (isStoryReadOnly) return;
    if (e.dataTransfer.types.includes('Files')) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      setIsDraggingFilesOverRail(true);
    }
  };

  const handleRailDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDraggingFilesOverRail(false);
    }
  };

  const handleRailDrop = (e) => {
    if (e.dataTransfer.files?.length > 0) {
      e.preventDefault();
      setIsDraggingFilesOverRail(false);
      if (isStoryReadOnly) return;
      processImportFiles(e.dataTransfer.files);
    }
  };

  const handleElementDragStart = (e, elem) => {
    e.stopPropagation();
    const payload = {
      id: elem.id,
      title: elem.title || 'Untitled',
      type: elem.type || 'Custom',
      content: elem.content || '',
      fields: elem.fields || {},
      customFields: elem.customFields || [],
      tags: elem.tags || []
    };
    e.dataTransfer.setData('text/plain', `[[${elem.title || 'Element'}]]`);
    e.dataTransfer.setData('application/x-tangent-wiki-element', JSON.stringify(payload));
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
    e.dataTransfer.setData('text/html', `<span class="tangent-wiki-chip font-bold text-cyan-300" data-element-id="${elem.id}" data-element-type="${elem.type}">[[${elem.title || 'Element'}]]</span>`);
    e.dataTransfer.effectAllowed = 'copyMove';
  };

  // Reusable Element Card Renderer
  const renderElementCard = (elem) => {
    const isLinked = isElementLinkedUsingIndex(elem, activeNodeLinkIndex);
    const isPreviewing = previewElementId === elem.id;
    const isUnpinnedExternal = (elem.isCortexAsset || elem.isFolioPersona) && !elem.isPinnedToModule;
    const canDeleteElement = !isStoryReadOnly && !isUnpinnedExternal;
    const rawPreviewText = elem.fields?.description || elem.content || 'No description recorded.';
    const strippedPreviewText = (
      perspectiveMode === 'operator'
        ? String(rawPreviewText).replace(/<[^>]+class=["'][^"']*ade-gm-secret[^"']*["'][^>]*>[\s\S]*?<\/[a-z0-9]+>/gi, '')
        : String(rawPreviewText)
    )
      .replace(/<[^>]+>/g, ' ')
      .trim() || 'No description recorded.';

    return (
      <div
        key={elem.id}
        draggable
        onDragStart={(e) => handleElementDragStart(e, elem)}
        className={`p-2 rounded-xl border transition-all space-y-1.5 group select-none ${
          isLinked 
            ? 'bg-cyan-950/40 border-cyan-500/50 shadow-sm' 
            : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
        }`}
      >
        {/* Row 1: Drag handle + full wrapping element name */}
        <div className="flex items-start gap-1.5 min-w-0">
          <span className="text-slate-600 hover:text-cyan-400 cursor-grab active:cursor-grabbing text-xs shrink-0 mt-0.5" title="Drag onto Story Canvas to link">
            <GripVertical size={13} />
          </span>
          <span
            className="text-xs font-bold text-slate-200 break-words whitespace-normal leading-snug cursor-pointer hover:text-cyan-300 flex-1 min-w-0"
            title="Click to edit element details in-situ"
            onClick={() => {
              setEditingModalElement(elem);
              setIsEditElementModalOpen(true);
            }}
          >
            {elem.title || 'Untitled'}
          </span>
        </div>

        {/* Row 2: Type badge + layer provenance pill + action icons directly beneath title */}
        <div className="flex items-center justify-between gap-1.5 pl-4">
          <div className="flex items-center gap-1 min-w-0 flex-wrap">
            <span className={`text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.2 rounded border shrink-0 ${getTypePillStyle(elem.type)}`}>
              {elem.type || 'Custom'}
            </span>
            {['up', 'side', 'down'].includes(elem.layerDirection) && (
              <span
                data-testid={`layer-badge-${elem.layerDirection}`}
                title={`Inherited from ${elem.sourceLayerTitle || 'Mounted Layer'}${elem.sourceLayerScale ? ` [${elem.sourceLayerScale}]` : ''}`}
                className={`text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.2 rounded border shrink-0 ${
                  elem.layerDirection === 'up'
                    ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/50'
                    : elem.layerDirection === 'side'
                    ? 'bg-fuchsia-950/80 text-fuchsia-300 border-fuchsia-500/50'
                    : 'bg-sky-950/80 text-sky-300 border-sky-500/50'
                }`}
              >
                {elem.layerDirection.toUpperCase()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shrink-0">
            <button
              type="button"
              onClick={() => setPreviewElementId(prev => prev === elem.id ? null : elem.id)}
              className="p-1 text-[10px] text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
              title={isPreviewing ? "Hide preview" : "Quick peek preview"}
            >
              {isPreviewing ? <EyeOff size={11} /> : <Eye size={11} />}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingModalElement(elem);
                setIsEditElementModalOpen(true);
              }}
              className="p-1 text-[10px] text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              title="Edit Element In-Situ"
            >
              <Edit3 size={11} />
            </button>
            {canDeleteElement && (
              <button
                type="button"
                onClick={async () => {
                  if (!deleteSavedElement || isStoryReadOnly || isUnpinnedExternal) return;
                  const ok = await confirmTypedDeletion(elem.title || 'world element', 'world element');
                  if (ok) {
                    deleteSavedElement(elem.id);
                  }
                }}
                className="p-1 text-[10px] text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                title="Delete Element"
              >
                <Trash2 size={11} />
              </button>
            )}
          </div>
        </div>

        {/* Inline Quick Peek Preview */}
        {isPreviewing && (
          <div className="p-2 rounded-lg bg-slate-900 border border-slate-750 text-[10px] space-y-1 font-sans animate-in fade-in duration-150">
            {elem.fields?.oneLinePitch && (
              <p className="font-semibold text-cyan-300 italic">{elem.fields.oneLinePitch}</p>
            )}
            <p className="text-slate-300 line-clamp-4 leading-relaxed">
              {strippedPreviewText}
            </p>
            {elem.tags && elem.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {elem.tags.map(tag => (
                  <span key={tag} className="px-1 py-0.2 rounded bg-slate-800 text-slate-400 text-[8px] font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {!isPreviewing && (elem.fields?.oneLinePitch || elem.content) && (
          <p className="text-[10px] text-slate-400 line-clamp-2 leading-snug pl-4">
            {elem.fields?.oneLinePitch || elem.content.replace(/<[^>]+>/g, '')}
          </p>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-800/80 text-[10px] pl-4">
          <button
            type="button"
            onClick={() => handleInsertMention(elem)}
            className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors cursor-pointer text-[9px] flex items-center gap-1"
            title="Insert @Mention / [[Wiki Link]] into active scenario prose"
          >
            <Link2 size={10} />
            <span>@Mention</span>
          </button>

          <button
            type="button"
            onClick={() => handleToggleLinkElement(elem.id)}
            className={`font-bold transition-colors cursor-pointer text-[9px] ${
              isLinked ? 'text-amber-400 hover:text-amber-300' : 'text-slate-400 hover:text-white'
            }`}
            title={isLinked ? 'Unlink from active scenario node' : 'Link to active scenario node'}
          >
            {isLinked ? '✓ Linked' : '+ Link'}
          </button>
        </div>
      </div>
    );
  };

  if (!isTreeExpanded) return null;

  return (
    <div 
      onDragOver={handleRailDragOver}
      onDragLeave={handleRailDragLeave}
      onDrop={handleRailDrop}
      className="h-full flex flex-col bg-slate-900 border-r border-slate-800 transition-all duration-200 max-lg:absolute max-lg:inset-y-0 max-lg:left-0 max-lg:z-30 max-lg:shadow-[12px_0_40px_rgba(0,0,0,0.9)] z-10 shrink-0 w-64 sm:w-72 max-w-[85vw] relative overflow-hidden"
    >
      {/* Hidden File Input for Element & Scenario Imports */}
      <input
        type="file"
        ref={fileInputRef}
        multiple
        accept=".aime,.json,.zip,.world,.persona,.setting,.species,.tech,.philosophy,.scene,.faction,.item,.lore,.md,.txt"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            processImportFiles(e.target.files);
            e.target.value = '';
          }
        }}
      />

      {/* Drag & Drop File Hover Overlay */}
      {isDraggingFilesOverRail && (
        <div className="absolute inset-0 z-50 bg-cyan-950/95 border-2 border-dashed border-cyan-400 rounded-lg flex flex-col items-center justify-center p-4 text-center backdrop-blur-sm animate-in fade-in duration-150 select-none">
          <Upload size={32} className="text-cyan-400 mb-2 animate-bounce" />
          <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Drop Files to Import
          </span>
          <span className="text-[10px] text-cyan-300 mt-1 font-mono">
            .aime, .json, .zip, .md elements &amp; scenarios
          </span>
        </div>
      )}

      {/* Outliner Dual-Tab Header */}
      <div className="p-2 border-b border-slate-800 flex justify-between items-center bg-slate-950/90 shrink-0 gap-1.5 font-mono">
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1000, 0.02);
              setOutlinerTab('scenarios');
            }}
            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
              outlinerTab === 'scenarios'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Story Outliner: Acts, chapters, scenes, and narrative hierarchy"
          >
            <Layers size={11} />
            <span>Scenarios</span>
          </button>
          <button
            type="button"
            onClick={() => {
              AudioService.playTerminalBeep(1000, 0.02);
              setOutlinerTab('elements');
            }}
            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
              outlinerTab === 'elements'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="World Elements: Personas, factions, items, locations, tech, and lore"
          >
            <Box size={11} />
            <span>Elements</span>
          </button>
        </div>

        {/* Primary Add / New Action */}
        {outlinerTab === 'scenarios' ? (
          <button 
            type="button"
            disabled={isStoryReadOnly}
            onClick={() => !isStoryReadOnly && handleOpenAddModal(activeScenarioId)}
            className="px-2 py-1 bg-cyan-950 hover:bg-cyan-900 disabled:opacity-40 disabled:cursor-not-allowed border border-cyan-500/50 text-cyan-300 text-[10px] font-bold rounded-lg uppercase transition-colors flex items-center gap-1 cursor-pointer shrink-0 shadow-xs"
            title={isStoryReadOnly ? 'Read-only story' : 'Add Root or Sub-Scenario Node'}
          >
            <Plus size={11} />
            <span>Add</span>
          </button>
        ) : (
          <button 
            type="button"
            disabled={isStoryReadOnly}
            onClick={() => {
              if (isStoryReadOnly) return;
              setEditingModalElement({
                id: uuidv4(),
                type: outlinerElementTypeFilter !== 'All' ? outlinerElementTypeFilter : 'Persona',
                title: 'New World Element',
                fields: {},
                content: ''
              });
              setIsEditElementModalOpen(true);
            }}
            className="px-2 py-1 bg-emerald-950 hover:bg-emerald-900 disabled:opacity-40 disabled:cursor-not-allowed border border-emerald-500/50 text-emerald-300 text-[10px] font-bold rounded-lg uppercase transition-colors flex items-center gap-1 cursor-pointer shrink-0 shadow-xs"
            title={isStoryReadOnly ? 'Read-only story' : 'Create New World Element'}
          >
            <Plus size={11} />
            <span>New</span>
          </button>
        )}
      </div>

      {/* Filter & Quick Action Controls */}
      <div className="px-2 py-1.5 border-b border-slate-800 bg-slate-950/40 shrink-0 space-y-1.5 font-mono">
        <div className="flex items-center gap-1">
          <div className="flex-1 min-w-0 flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs">
            <Search size={12} className="text-slate-500 shrink-0" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder={outlinerTab === 'scenarios' ? "Filter scenarios..." : "Filter elements..."}
              className="bg-transparent text-xs text-slate-200 placeholder-slate-600 outline-none w-full font-mono min-w-0"
            />
            {searchFilter && (
              <button onClick={() => setSearchFilter('')} className="text-slate-500 hover:text-slate-300 text-[10px] cursor-pointer shrink-0">
                ✕
              </button>
            )}
          </div>

          {outlinerTab === 'scenarios' && (
            <>
              <button 
                type="button"
                disabled={isStoryReadOnly}
                onClick={() => !isStoryReadOnly && undoScenarioTree?.()}
                className="p-1.5 text-slate-400 hover:text-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
                title="Undo Scenario Hierarchy (Ctrl+Z)"
              >
                <Undo2 size={12} />
              </button>
              <button 
                type="button"
                disabled={isStoryReadOnly}
                onClick={() => !isStoryReadOnly && redoScenarioTree?.()}
                className="p-1.5 text-slate-400 hover:text-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
                title="Redo Scenario Hierarchy (Ctrl+Y)"
              >
                <Redo2 size={12} />
              </button>
            </>
          )}

          {/* Global Import Action */}
          <button
            type="button"
            disabled={isStoryReadOnly}
            onClick={() => !isStoryReadOnly && fileInputRef.current?.click()}
            className="p-1.5 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 rounded-lg transition-colors flex items-center justify-center cursor-pointer shrink-0"
            title={isStoryReadOnly ? 'Read-only story' : 'Import Elements or Scenarios (.aime, .json, .md files)'}
          >
            <Upload size={12} className="text-cyan-400" />
          </button>
        </div>

        {outlinerTab === 'elements' && (
          <div className="flex flex-col gap-1 pt-0.5">
            <div className="flex items-center justify-between gap-1">
              {/* Wiki Tree vs List Toggle */}
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-md p-0.5 text-[9px] font-bold">
                <button
                  type="button"
                  onClick={() => handleViewModeChange('wiki_tree')}
                  className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors flex items-center gap-1 ${
                    elementsViewMode === 'wiki_tree' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Wiki Category Folders View"
                >
                  <FolderTree size={10} />
                  <span>Wiki Tree</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleViewModeChange('flat_list')}
                  className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors flex items-center gap-1 ${
                    elementsViewMode === 'flat_list' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Filterable Flat List View"
                >
                  <List size={10} />
                  <span>List</span>
                </button>
              </div>
            </div>
            {hasMountedLayers && (
              <div
                data-testid="outliner-layer-filter"
                className="flex items-center gap-1 overflow-x-auto scrollbar-none"
              >
                {[
                  { id: 'all', label: 'All' },
                  { id: 'self', label: 'Self' },
                  { id: 'up', label: 'UP' },
                  { id: 'side', label: 'SIDE' },
                  { id: 'down', label: 'DOWN' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLayerFilter(opt.id)}
                    className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer border ${
                      layerFilter === opt.id
                        ? opt.id === 'up'
                          ? 'bg-indigo-950 text-indigo-300 border-indigo-500/60'
                          : opt.id === 'side'
                          ? 'bg-fuchsia-950 text-fuchsia-300 border-fuchsia-500/60'
                          : opt.id === 'down'
                          ? 'bg-sky-950 text-sky-300 border-sky-500/60'
                          : 'bg-cyan-950 text-cyan-300 border-cyan-500/60'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Flat List Filter Pills */}
        {outlinerTab === 'elements' && elementsViewMode === 'flat_list' && (
          <div className="flex gap-1 overflow-x-auto scrollbar-none pb-0.5">
            {['All', ...ELEMENT_TYPES].map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setOutlinerElementTypeFilter(t)}
                className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                  outlinerElementTypeFilter === t
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Outliner Body */}
      {outlinerTab === 'scenarios' ? (
        /* Scenario Tree Feed */
        <div className="flex-1 min-h-0 overflow-auto py-2 px-1.5 scrollbar-thin">
          {(!scenarios || scenarios.length === 0) ? (
            <div className="text-slate-500 text-xs text-center italic mt-10 p-4 font-mono">
              No scenarios yet.<br/>Click "+ Add" or "Import" to begin your campaign outline.
            </div>
          ) : (
            <>
              {scenarios.map(node => (
                <TreeNode 
                  key={node.id} 
                  node={node} 
                  activeId={activeScenarioId} 
                  onSelect={setActiveScenarioId} 
                  onDelete={handleDeleteElement}
                  onMove={moveStory}
                  onReorderRelative={reorderRelativeScenario}
                  onAddChild={handleOpenAddModal}
                  isReadOnly={isStoryReadOnly}
                  filterQuery={searchFilter}
                />
              ))}

              {/* Drop to Root Area */}
              {!isStoryReadOnly && (
                <div 
                  onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedId = e.dataTransfer.getData('tangent-scenario-id') || e.dataTransfer.getData('text/plain');
                    if (draggedId) moveStory(draggedId, null);
                  }}
                  className="mt-6 p-2.5 border border-dashed border-slate-800/80 hover:border-cyan-500/60 rounded-xl text-center text-[10px] text-slate-500 uppercase tracking-wider hover:text-cyan-400 transition-colors font-mono"
                >
                  📥 Drop here to move to Root
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        /* World Elements Feed (Wiki Categories Tree or Flat List) */
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden font-mono">
          <div
            data-testid="outliner-elements-scroll"
            className="flex-1 min-h-0 overflow-y-auto p-2 space-y-2 scrollbar-thin"
          >
            {orderedOutlinerElements.length === 0 ? (
              <div className="text-slate-500 text-xs text-center italic mt-10 p-4">
                No world elements found.<br/>Click "+ New" or "Import" to add elements.
              </div>
            ) : elementsViewMode === 'wiki_tree' ? (
              /* WIKI CATEGORIES TREE VIEW */
              WIKI_CATEGORIES.map(cat => {
                const catElements = orderedOutlinerElements.filter(elem => {
                  const canonicalType = normalizeElementType(elem.type || 'Custom');
                  return cat.types.some(t => t.toLowerCase() === canonicalType.toLowerCase());
                });

                if (catElements.length === 0 && deferredSearchFilter) return null;

                const isExpanded = Boolean(expandedCategories[cat.id] ?? (deferredSearchFilter && catElements.length > 0));
                const cappedCatElements = catElements.length > outlinerElementsLimit
                  ? catElements.slice(0, outlinerElementsLimit)
                  : catElements;

                return (
                  <div key={cat.id} className="shrink-0 border border-slate-800/80 rounded-xl overflow-hidden bg-slate-950/40">
                    {/* Category Header */}
                    <div 
                      onClick={() => toggleCategory(cat.id)}
                      className="px-2.5 py-1.5 flex items-center justify-between bg-slate-900/80 hover:bg-slate-850 cursor-pointer transition-colors text-xs select-none"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-slate-400 text-[10px]">
                          {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                        </span>
                        <span className="text-xs">{cat.icon}</span>
                        <span className="font-bold text-slate-200 text-[11px] truncate">{cat.label}</span>
                        {catElements.length > 0 && (
                          <span className="text-[9px] text-slate-500 font-mono">({catElements.length})</span>
                        )}
                      </div>
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isStoryReadOnly) return;
                          setEditingModalElement({
                            id: uuidv4(),
                            type: cat.types[0],
                            title: `New ${cat.label.split('&')[0].trim()}`,
                            fields: {},
                            content: ''
                          });
                          setIsEditElementModalOpen(true);
                        }}
                        className="p-1 text-slate-400 hover:text-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-800 rounded text-[10px] transition-colors"
                        title={`Add new ${cat.label.split('&')[0].trim()}`}
                      >
                        <Plus size={11} />
                      </button>
                    </div>

                    {/* Category Elements Body */}
                    {isExpanded && (
                      <div className="p-1.5 space-y-1.5 bg-slate-950/20">
                        {catElements.length === 0 ? (
                          <div className="text-[10px] text-slate-600 italic px-2 py-1">
                            No elements in this category.
                          </div>
                        ) : (
                          <>
                            {cappedCatElements.map(elem => renderElementCard(elem))}
                            {catElements.length > cappedCatElements.length && (
                              <button
                                type="button"
                                onClick={() => setOutlinerElementsLimit((prev) => prev + OUTLINER_ELEMENTS_BATCH)}
                                className="w-full py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-cyan-300 font-bold uppercase cursor-pointer"
                              >
                                Show More ({catElements.length - cappedCatElements.length} remaining)
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              /* FLAT LIST VIEW */
              <>
                {visibleFlatOutlinerElements.map(elem => renderElementCard(elem))}
                {orderedOutlinerElements.length > visibleFlatOutlinerElements.length && (
                  <button
                    type="button"
                    onClick={() => setOutlinerElementsLimit((prev) => prev + OUTLINER_ELEMENTS_BATCH)}
                    className="w-full py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-cyan-300 font-bold uppercase cursor-pointer"
                  >
                    Show More ({orderedOutlinerElements.length - visibleFlatOutlinerElements.length} remaining)
                  </button>
                )}
              </>
            )}
          </div>

          {/* Bottom Open Full Forge Launcher */}
          {onSwitchView && (
            <div className="p-2 border-t border-slate-800 bg-slate-950/80 shrink-0">
              <button
                type="button"
                onClick={() => {
                  AudioService.playTerminalBeep(1100, 0.02);
                  onSwitchView('elements');
                }}
                className="w-full py-1.5 px-2 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 hover:text-white text-[10px] font-bold rounded-xl uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                title="Open full Element Forge database studio workspace"
              >
                <Box size={12} />
                <span>Open Full Element Forge ↗</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
