/**
 * @file SourceCollectionAssignModal.jsx
 * @description Bulk Source / Collection assignment modal for editable Story Module elements.
 * Allows grouping asset packs (e.g., "Amara Collection") onto multiple elements in one batch.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { FolderOpen, Search, X, Check, Layers } from 'lucide-react';
import { normalizeElementType } from '../elementSchemas';
import { getElementSourceCollection } from '../../Weaver/tabs/elementsCatalogFilters';

export const SourceCollectionAssignModal = ({
  isOpen,
  onClose,
  elementsCatalog = [],
  activeType = 'All',
  availableCollections = [],
  isStoryReadOnly = false,
  onApplyCollection
}) => {
  const [collectionInput, setCollectionInput] = useState('');
  const [clearMode, setClearMode] = useState(false);
  const [scopeMode, setScopeMode] = useState('category'); // 'category' | 'all'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [isApplying, setIsApplying] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSearchTerm('');
    setSelectedIds(new Set());
    setClearMode(false);
    setScopeMode(activeType && activeType !== 'All' ? 'category' : 'all');
  }, [isOpen, activeType]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const editableElements = useMemo(() => {
    return (elementsCatalog || []).filter((el) => {
      if (!el || !el.id) return false;
      if (el.isInheritedReadOnly) return false;
      if (el.layerDirection && el.layerDirection !== 'self') return false;
      return true;
    });
  }, [elementsCatalog]);

  const scopedElements = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return editableElements.filter((el) => {
      if (scopeMode === 'category' && activeType && activeType !== 'All') {
        if (normalizeElementType(el.type) !== normalizeElementType(activeType)) {
          return false;
        }
      }
      if (!q) return true;
      const title = String(el.title || el.name || '').toLowerCase();
      const type = String(el.type || '').toLowerCase();
      const col = getElementSourceCollection(el).toLowerCase();
      return title.includes(q) || type.includes(q) || col.includes(q);
    });
  }, [editableElements, scopeMode, activeType, searchTerm]);

  if (!isOpen) return null;

  const toggleItem = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectVisible = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const el of scopedElements) {
        next.add(el.id);
      }
      return next;
    });
  };

  const handleDeselectAll = () => {
    setSelectedIds(new Set());
  };

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    if (isStoryReadOnly || isApplying) return;
    const targetCollection = clearMode ? '' : collectionInput.trim();
    if (!clearMode && !targetCollection) return;

    const selectedElements = editableElements.filter((el) => selectedIds.has(el.id));
    if (selectedElements.length === 0) return;

    setIsApplying(true);
    try {
      await onApplyCollection?.(selectedElements, targetCollection);
      onClose?.();
    } finally {
      setIsApplying(false);
    }
  };

  const canSubmit =
    !isStoryReadOnly &&
    !isApplying &&
    selectedIds.size > 0 &&
    (clearMode || Boolean(collectionInput.trim()));

  return (
    <div
      className="fixed inset-0 z-[260] flex items-start sm:items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 pt-10 pb-10 overflow-y-auto font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Assign Source Collection"
        className="bg-[#0d131f] border-2 border-amber-500/70 rounded-2xl w-full max-w-2xl shadow-[0_0_40px_rgba(245,158,11,0.25)] text-slate-100 flex flex-col max-h-[88vh] overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0">
              <FolderOpen size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-mono font-bold uppercase tracking-wider text-amber-300 truncate">
                Assign Source / Collection
              </h2>
              <p className="text-[11px] text-slate-400 truncate">
                Group Story Module elements by their source pack (e.g. Amara Collection)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Source Collection modal"
            className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="p-4 bg-slate-900/60 border-b border-slate-800 space-y-3 shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="bulk-source-collection-input"
                className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300"
              >
                Target Source / Collection Name
              </label>
              <button
                type="button"
                onClick={() => setClearMode((prev) => !prev)}
                aria-pressed={clearMode}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase border cursor-pointer transition-colors ${
                  clearMode
                    ? 'bg-rose-950/80 border-rose-500/60 text-rose-300'
                    : 'bg-slate-950 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                {clearMode ? 'Clearing Collection Tag' : 'Clear Collection Mode'}
              </button>
            </div>

            {!clearMode && (
              <input
                id="bulk-source-collection-input"
                type="text"
                value={collectionInput}
                onChange={(e) => setCollectionInput(e.target.value)}
                placeholder="e.g., Amara Collection, Void Crash Pack..."
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-xl px-3 py-2 text-xs font-mono text-white placeholder-slate-500 outline-none"
              />
            )}

            {availableCollections.length > 0 && !clearMode && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono text-slate-400 uppercase mr-1">Existing:</span>
                {availableCollections.map((col) => {
                  const label = typeof col === 'string' ? col : col.label || col.id;
                  const active = collectionInput.trim().toLowerCase() === label.toLowerCase();
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setCollectionInput(label)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold border cursor-pointer transition-colors ${
                        active
                          ? 'bg-amber-950 border-amber-400 text-amber-200'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-500/40'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Element Scope & Search */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="relative flex-1 min-w-[180px]">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter module elements..."
                  aria-label="Filter module elements"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-400 rounded-lg pl-8 pr-7 py-1.5 text-xs font-mono text-white placeholder-slate-500 outline-none"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear filter"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              {activeType && activeType !== 'All' && (
                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[10px] font-mono">
                  <button
                    type="button"
                    onClick={() => setScopeMode('category')}
                    className={`px-2 py-1 rounded font-bold uppercase cursor-pointer ${
                      scopeMode === 'category' ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {activeType}
                  </button>
                  <button
                    type="button"
                    onClick={() => setScopeMode('all')}
                    className={`px-2 py-1 rounded font-bold uppercase cursor-pointer ${
                      scopeMode === 'all' ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    All Module ({editableElements.length})
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSelectVisible}
                  disabled={scopedElements.length === 0}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-cyan-300 border border-slate-700 font-bold uppercase cursor-pointer"
                >
                  Select Filtered ({scopedElements.length})
                </button>
                <button
                  type="button"
                  onClick={handleDeselectAll}
                  disabled={selectedIds.size === 0}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-slate-300 border border-slate-800 font-bold uppercase cursor-pointer"
                >
                  Deselect All
                </button>
              </div>
              <span className="text-amber-300 font-bold">
                {selectedIds.size} selected
              </span>
            </div>
          </div>

          {/* Checklist */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1.5 min-h-[160px]">
            {scopedElements.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500 font-mono">
                <Layers size={24} className="mx-auto mb-2 opacity-40" />
                No editable Story Module elements match this filter.
              </div>
            ) : (
              scopedElements.map((el) => {
                const checked = selectedIds.has(el.id);
                const existingCol = getElementSourceCollection(el);
                return (
                  <label
                    key={el.id}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-amber-950/35 border-amber-500/60 text-white'
                        : 'bg-slate-900/50 border-slate-800/80 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(el.id)}
                        className="accent-amber-500 rounded cursor-pointer shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold break-words leading-snug">
                          {el.title || el.name || 'Untitled Element'}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] font-mono text-slate-400">
                          <span className="uppercase">{normalizeElementType(el.type)}</span>
                          {existingCol && (
                            <span className="px-1.5 py-0.2 rounded bg-amber-950/80 border border-amber-500/40 text-amber-300">
                              {existingCol}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {checked && <Check size={14} className="text-amber-400 shrink-0" />}
                  </label>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-slate-300 uppercase cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="px-4 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-mono font-bold uppercase tracking-wider cursor-pointer shadow-md transition-colors"
            >
              {isApplying
                ? 'Saving...'
                : clearMode
                  ? `Clear Collection (${selectedIds.size})`
                  : `Assign "${collectionInput.trim() || 'Collection'}" (${selectedIds.size})`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SourceCollectionAssignModal;
