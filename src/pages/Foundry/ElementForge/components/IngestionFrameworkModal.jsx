/**
 * @file IngestionFrameworkModal.jsx
 * @description Interactive ADE Element Ingestion Framework Reference & Template Studio.
 * Displays purpose, boundaries, field specifications, formatting rules, and ready-to-ingest
 * Markdown / Portable AIME JSON templates for all 17 canonical ELEMENT_TYPES.
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  FileCode2,
  Copy,
  Download,
  Search,
  Check,
  X,
  BookOpen,
  Layers,
  Info
} from 'lucide-react';
import {
  ELEMENT_TYPES,
  getTypePillStyle,
  normalizeElementType
} from '../elementSchemas';
import {
  getElementFramework,
  generateElementMarkdownTemplate,
  generateElementAimeJsonTemplate,
  generateCompleteFrameworkMarkdown,
  downloadElementTemplateMarkdown,
  downloadElementTemplateJson,
  downloadCompleteFrameworkMarkdown
} from '../../../../services/elementIngestionFramework';
import { AudioService } from '../../../../services/audioService';
import { showToast } from '../../../../context/ToastContext';

export const IngestionFrameworkModal = ({ isOpen, onClose, initialType = 'Persona' }) => {
  const [selectedType, setSelectedType] = useState(() => normalizeElementType(initialType) || 'Persona');
  const [activeTab, setActiveTab] = useState('fields'); // 'fields' | 'markdown' | 'json'
  const [fieldSearch, setFieldSearch] = useState('');
  const [showSharedFields, setShowSharedFields] = useState(true);
  const [includeSampleValues, setIncludeSampleValues] = useState(true);
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    if (isOpen && initialType) {
      const normalized = normalizeElementType(initialType);
      setSelectedType(ELEMENT_TYPES.includes(normalized) ? normalized : 'Persona');
    }
  }, [isOpen, initialType]);

  const framework = useMemo(() => getElementFramework(selectedType), [selectedType]);

  useEffect(() => {
    if (framework.subcategories.length > 0) {
      setSelectedSubcategory(framework.subcategories[0].id);
    } else {
      setSelectedSubcategory('');
    }
  }, [framework]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const displayedFields = useMemo(() => {
    const base = showSharedFields ? framework.fields : framework.typeSpecificFields;
    const q = fieldSearch.trim().toLowerCase();
    if (!q) return base;
    return base.filter((f) =>
      [f.label, f.key, f.tab, f.formatRule, f.purpose, ...(f.aliasKeys || [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [framework, showSharedFields, fieldSearch]);

  const fieldsByTab = useMemo(() => {
    const groups = new Map();
    for (const f of displayedFields) {
      if (!groups.has(f.tab)) groups.set(f.tab, []);
      groups.get(f.tab).push(f);
    }
    return Array.from(groups.entries());
  }, [displayedFields]);

  const markdownPreview = useMemo(
    () =>
      generateElementMarkdownTemplate(selectedType, {
        subcategory: selectedSubcategory,
        includeSampleValues,
        includeSharedLorebook: true,
        includeGuidanceJson: true
      }),
    [selectedType, selectedSubcategory, includeSampleValues]
  );

  const jsonPreview = useMemo(
    () =>
      JSON.stringify(
        generateElementAimeJsonTemplate(selectedType, {
          subcategory: selectedSubcategory,
          includeSampleValues
        }),
        null,
        2
      ),
    [selectedType, selectedSubcategory, includeSampleValues]
  );

  const handleCopy = async (text, badgeId, label) => {
    try {
      await navigator.clipboard.writeText(text);
      AudioService.playTerminalBeep(1240, 0.03);
      setCopiedId(badgeId);
      setTimeout(() => setCopiedId((prev) => (prev === badgeId ? '' : prev)), 1800);
      showToast?.({ type: 'success', text: `Copied ${label} to clipboard!` });
    } catch {
      showToast?.({ type: 'warning', text: 'Clipboard access unavailable in this context.' });
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[210] flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 md:p-6 select-none font-sans animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0d1117] border border-cyan-500/45 rounded-2xl shadow-2xl shadow-black/90 w-full max-w-6xl h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="p-3.5 sm:p-4 bg-slate-950/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-cyan-950 border border-cyan-500/50 flex items-center justify-center text-cyan-300 shrink-0">
              <BookOpen size={18} />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                ADE Ingestion Specification • 17 Canonical Types
              </div>
              <h2 className="text-sm sm:text-base font-extrabold text-white uppercase font-mono truncate">
                Element Ingestion Format &amp; Templates
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleCopy(generateCompleteFrameworkMarkdown(), 'full_md', 'Complete 17-Type Framework (.md)')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-200 text-xs font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer"
              title="Copy the full 17-type Markdown specification"
            >
              {copiedId === 'full_md' ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} className="text-cyan-400" />}
              <span className="hidden sm:inline">Copy Complete Guide (.md)</span>
              <span className="sm:hidden">Copy Guide</span>
            </button>

            <button
              type="button"
              onClick={() => {
                AudioService.playTerminalBeep(1180, 0.03);
                downloadCompleteFrameworkMarkdown();
                showToast?.({ type: 'success', text: 'Downloaded ADE_ELEMENT_INGESTION_FRAMEWORK.md!' });
              }}
              className="px-3 py-1.5 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Download Full Framework (.md)</span>
              <span className="sm:hidden">Download</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Ingestion Framework"
              className="p-1.5 px-2.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl text-xs font-mono font-bold uppercase border border-slate-700 flex items-center gap-1 cursor-pointer"
            >
              <X size={14} />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </header>

        {/* Mobile Type Selector */}
        <div className="md:hidden p-2.5 bg-[#090d16] border-b border-slate-800 flex items-center gap-2 shrink-0">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 shrink-0">Type:</span>
          <select
            value={selectedType}
            onChange={(e) => {
              AudioService.playTerminalBeep(1080, 0.02);
              setSelectedType(e.target.value);
            }}
            className="flex-1 bg-slate-950 border border-slate-700 text-amber-300 rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold outline-none"
          >
            {ELEMENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* 2-Pane Body */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {/* Left Rail: All 17 Canonical Types */}
          <aside className="hidden md:flex md:w-60 lg:w-64 bg-[#090d16] border-r border-slate-800 flex-col shrink-0">
            <div className="px-3.5 py-2.5 border-b border-slate-800/80 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
              Canonical Types ({ELEMENT_TYPES.length})
            </div>
            <nav className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
              {ELEMENT_TYPES.map((t) => {
                const active = selectedType === t;
                const fw = getElementFramework(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      AudioService.playTerminalBeep(1100, 0.02);
                      setSelectedType(t);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-all flex items-center justify-between gap-2 cursor-pointer border ${
                      active
                        ? `${getTypePillStyle(t)} shadow-sm font-bold`
                        : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-slate-900/70'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0 truncate">
                      <span>{fw.icon}</span>
                      <span className="truncate">{t}</span>
                    </span>
                    <span className="text-[9px] text-slate-500 shrink-0">{fw.fields.length}f</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Pane */}
          <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#0a0e17]">
            {/* Selected Type Header & Sub-Tabs */}
            <div className="p-3.5 sm:p-4 border-b border-slate-800/80 bg-slate-950/50 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xl">{framework.icon}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm sm:text-base font-extrabold text-white font-mono uppercase">
                      {framework.type}
                    </h3>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${getTypePillStyle(framework.type)}`}>
                      {framework.fileExtension}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                      {framework.familyLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 font-mono">
                {[
                  { id: 'fields', label: 'Purpose & Fields', icon: Layers },
                  { id: 'markdown', label: 'Markdown Template', icon: FileText },
                  { id: 'json', label: 'AIME JSON', icon: FileCode2 }
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        AudioService.playTerminalBeep(1120, 0.02);
                        setActiveTab(tab.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase flex items-center gap-1.5 cursor-pointer transition-all ${
                        active
                          ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/50'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon size={12} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 custom-scrollbar select-text">
              {activeTab === 'fields' && (
                <>
                  {/* Purpose & Boundaries */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    <div className="lg:col-span-3 rounded-xl border border-cyan-500/30 bg-cyan-950/15 p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300">
                        <Info size={13} />
                        <span>Element Purpose</span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">{framework.purpose}</p>
                    </div>

                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/10 p-3 space-y-1">
                      <div className="text-[10px] font-mono font-bold uppercase text-emerald-300">When to Use</div>
                      <p className="text-xs text-slate-300 leading-relaxed">{framework.whenToUse}</p>
                    </div>

                    <div className="rounded-xl border border-amber-500/30 bg-amber-950/10 p-3 space-y-1">
                      <div className="text-[10px] font-mono font-bold uppercase text-amber-300">When Not to Use</div>
                      <p className="text-xs text-slate-300 leading-relaxed">{framework.whenNotToUse}</p>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-1.5 text-xs">
                      <div className="text-[10px] font-mono font-bold uppercase text-purple-300">System Routing</div>
                      <div className="text-[11px] text-slate-300">
                        <strong className="text-slate-200">Cortex:</strong>{' '}
                        {framework.cortexCollections.length > 0 ? framework.cortexCollections.join(', ') : 'Campaign-local'}
                      </div>
                      <div className="text-[11px] text-slate-300">
                        <strong className="text-slate-200">Aliases:</strong>{' '}
                        {framework.aliases.length > 0 ? framework.aliases.join(', ') : 'Exact name only'}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        <strong className="text-slate-200">Integrations:</strong> {framework.integrations.join(' · ')}
                      </div>
                    </div>
                  </div>

                  {/* Subcategories */}
                  {framework.subcategories.length > 0 && (
                    <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3 space-y-2">
                      <div className="text-[10px] font-mono font-bold uppercase text-amber-300">
                        Required Subcategory Field (`{framework.subcategoryFieldKey}`)
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {framework.subcategories.map((sub) => (
                          <span
                            key={sub.id}
                            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-[11px] font-mono text-slate-200"
                          >
                            {sub.icon} <strong className="text-amber-300">{sub.id}</strong> — {sub.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Field Filter Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                    <div className="relative flex-1 min-w-[220px] max-w-md">
                      <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        value={fieldSearch}
                        onChange={(e) => setFieldSearch(e.target.value)}
                        placeholder={`Filter ${framework.type} fields by label, key, or format...`}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none font-mono"
                      />
                    </div>

                    <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showSharedFields}
                        onChange={(e) => setShowSharedFields(e.target.checked)}
                        className="accent-cyan-500"
                      />
                      <span>Include Shared Lorebook &amp; Guidance Fields (11)</span>
                    </label>
                  </div>

                  {/* Field Tables Grouped by Tab */}
                  <div className="space-y-4">
                    {fieldsByTab.map(([tabName, tabFields]) => (
                      <section key={tabName} className="rounded-xl border border-slate-800 bg-slate-950/70 overflow-hidden">
                        <div className="px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                          <span className="text-xs font-mono font-bold uppercase text-cyan-300">{tabName}</span>
                          <span className="text-[10px] font-mono text-slate-500">{tabFields.length} fields</span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-slate-800/80 text-[10px] font-mono uppercase text-slate-400 bg-slate-950/60">
                                <th className="py-2 px-3">Markdown Label</th>
                                <th className="py-2 px-3">Schema Key</th>
                                <th className="py-2 px-3">Format &amp; Allowed Values</th>
                                <th className="py-2 px-3">Purpose &amp; Example</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/60">
                              {tabFields.map((f) => (
                                <tr key={`${f.tab}-${f.key}`} className="hover:bg-slate-900/40 align-top">
                                  <td className="py-2.5 px-3 font-mono font-bold text-slate-100 whitespace-nowrap">
                                    * **{f.label}:**
                                  </td>
                                  <td className="py-2.5 px-3 font-mono text-amber-300 whitespace-nowrap">
                                    <div>{f.key}</div>
                                    {f.aliasKeys.length > 0 && (
                                      <div className="text-[10px] text-slate-500 mt-0.5">
                                        aliases: {f.aliasKeys.join(', ')}
                                      </div>
                                    )}
                                  </td>
                                  <td className="py-2.5 px-3 text-cyan-200/90 min-w-[200px]">
                                    {f.formatRule}
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-300 min-w-[240px]">
                                    <div>{f.purpose}</div>
                                    {f.example && (
                                      <div className="text-[11px] font-mono text-slate-400 mt-1 break-all">
                                        Ex: <span className="text-emerald-300/90">{f.example}</span>
                                      </div>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    ))}
                  </div>
                </>
              )}

              {(activeTab === 'markdown' || activeTab === 'json') && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/70 border border-slate-800 rounded-xl p-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {framework.subcategories.length > 0 && (
                        <div className="flex items-center gap-1.5 text-xs font-mono">
                          <span className="text-slate-400 uppercase text-[10px] font-bold">Subcategory:</span>
                          <select
                            value={selectedSubcategory}
                            onChange={(e) => setSelectedSubcategory(e.target.value)}
                            className="bg-slate-950 border border-slate-700 text-amber-300 rounded-lg px-2 py-1 text-xs outline-none"
                          >
                            {framework.subcategories.map((sub) => (
                              <option key={sub.id} value={sub.id}>
                                {sub.id} ({sub.label})
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={includeSampleValues}
                          onChange={(e) => setIncludeSampleValues(e.target.checked)}
                          className="accent-cyan-500"
                        />
                        <span>Populate Valid Sample Values</span>
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            activeTab === 'markdown' ? markdownPreview : jsonPreview,
                            `tpl_${activeTab}`,
                            `${framework.type} ${activeTab === 'markdown' ? 'Markdown' : 'AIME JSON'} Template`
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedId === `tpl_${activeTab}` ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} className="text-cyan-400" />}
                        <span>Copy</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          AudioService.playTerminalBeep(1200, 0.03);
                          if (activeTab === 'markdown') {
                            downloadElementTemplateMarkdown(selectedType, {
                              subcategory: selectedSubcategory,
                              includeSampleValues
                            });
                          } else {
                            downloadElementTemplateJson(selectedType, {
                              subcategory: selectedSubcategory,
                              includeSampleValues
                            });
                          }
                          showToast?.({ type: 'success', text: `Downloaded ${framework.type} template!` });
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-950 hover:bg-amber-900 border border-amber-500/60 text-amber-200 text-xs font-mono font-bold uppercase flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download size={12} />
                        <span>Download Template</span>
                      </button>
                    </div>
                  </div>

                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
                    {activeTab === 'markdown' ? markdownPreview : jsonPreview}
                  </pre>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default IngestionFrameworkModal;
