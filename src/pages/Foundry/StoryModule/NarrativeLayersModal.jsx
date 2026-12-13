import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Layers,
  ArrowUp,
  ArrowDown,
  GitBranch,
  Plus,
  Trash2,
  ExternalLink,
  Sparkles,
  Eye,
  EyeOff
} from 'lucide-react';
import {
  NARRATIVE_SCALE_TIERS,
  NARRATIVE_REALM_TYPES,
  normalizeStoryLayers,
  getNextChildScaleTier,
  canSetParentStory
} from '../../../utils/narrativeLayerGraph.js';

export default function NarrativeLayersModal({
  isOpen,
  onClose,
  universeState,
  layerStack,
  storyCatalog = [],
  publicStoryCatalog = [],
  allElementsCatalog = [],
  isStoryReadOnly = false,
  onUpdateStoryLayers,
  onSetParentStory,
  onMountParallelLayer,
  onUnmountParallelLayer,
  onToggleParallelLayerActive,
  onMountChildLayer,
  onUnmountChildLayer,
  onCreateChildStory,
  onOpenStory
}) {
  const layersConfig = useMemo(() => normalizeStoryLayers(universeState), [universeState]);
  const [axiomsDraft, setAxiomsDraft] = useState(layersConfig.layerAxioms || '');
  const [realmLabelDraft, setRealmLabelDraft] = useState(layersConfig.realmLabel || '');

  // Sideways mount form
  const [parallelStoryId, setParallelStoryId] = useState('');
  const [parallelRelation, setParallelRelation] = useState('dimension');
  const [parallelRealmType, setParallelRealmType] = useState('dream');
  const [parallelCondition, setParallelCondition] = useState('');

  // Downward sub-story form
  const [newChildTitle, setNewChildTitle] = useState('');
  const [newChildScale, setNewChildScale] = useState(() => getNextChildScaleTier(layersConfig.scaleTier));
  const [newChildRealm, setNewChildRealm] = useState(layersConfig.realmType || 'prime');
  const [mountExistingChildId, setMountExistingChildId] = useState('');

  useEffect(() => {
    if (isOpen) {
      setAxiomsDraft(layersConfig.layerAxioms || '');
      setRealmLabelDraft(layersConfig.realmLabel || '');
      setNewChildScale(getNextChildScaleTier(layersConfig.scaleTier));
      setNewChildRealm(layersConfig.realmType || 'prime');
    }
  }, [isOpen, layersConfig.layerAxioms, layersConfig.realmLabel, layersConfig.scaleTier, layersConfig.realmType]);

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

  const allStoriesPool = useMemo(() => {
    const byId = new Map();
    for (const s of storyCatalog || []) {
      if (s?.id) byId.set(s.id, s);
    }
    for (const s of publicStoryCatalog || []) {
      if (s?.id && !byId.has(s.id)) byId.set(s.id, s);
    }
    if (universeState?.id) byId.set(universeState.id, universeState);
    return Array.from(byId.values());
  }, [storyCatalog, publicStoryCatalog, universeState]);

  const elementCountByStory = useMemo(() => {
    const counts = new Map();
    for (const el of allElementsCatalog || []) {
      if (!el?.storyId) continue;
      counts.set(el.storyId, (counts.get(el.storyId) || 0) + 1);
    }
    return counts;
  }, [allElementsCatalog]);

  const eligibleParentStories = useMemo(() => {
    return allStoriesPool.filter(
      (s) => s?.id && s.id !== universeState?.id && canSetParentStory(allStoriesPool, universeState?.id, s.id)
    );
  }, [allStoriesPool, universeState?.id]);

  const mountedParallelIds = useMemo(
    () => new Set((layersConfig.parallelLayers || []).map((m) => m.storyId)),
    [layersConfig.parallelLayers]
  );

  const eligibleParallelStories = useMemo(() => {
    return allStoriesPool.filter(
      (s) => s?.id && s.id !== universeState?.id && !mountedParallelIds.has(s.id)
    );
  }, [allStoriesPool, universeState?.id, mountedParallelIds]);

  const mountedDownIds = useMemo(
    () => new Set((layerStack?.down || []).map((d) => d.storyId)),
    [layerStack?.down]
  );

  const ancestorIds = useMemo(
    () => new Set((layerStack?.up || []).map((u) => u.storyId)),
    [layerStack?.up]
  );

  const eligibleChildStories = useMemo(() => {
    return allStoriesPool.filter(
      (s) =>
        s?.id &&
        s.id !== universeState?.id &&
        !mountedDownIds.has(s.id) &&
        !ancestorIds.has(s.id)
    );
  }, [allStoriesPool, universeState?.id, mountedDownIds, ancestorIds]);

  if (!isOpen) return null;

  const activeTitle = universeState?.projectName || universeState?.title || 'Active Story';

  return (
    <div
      className="fixed inset-0 z-[290] flex items-start sm:items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto font-mono select-none"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Narrative Layers Manager"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0b1120] border border-cyan-500/50 rounded-2xl max-w-4xl w-full my-auto max-h-[90vh] flex flex-col overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.25)] text-slate-100"
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Layers size={18} className="text-cyan-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-200 truncate">
                Narrative Layers &amp; Parallel Realms
              </h2>
              <p className="text-[10px] text-slate-400 truncate">
                Compose Up (Universe/World ancestors), Side (Dimensional/Sibling mounts), and Down (Sub-Stories) for "{activeTitle}"
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
            aria-label="Close Narrative Layers Manager"
          >
            <X size={15} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* 1. Self Identity, Scale Tier, Realm & Axioms */}
          <section className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                <Sparkles size={13} />
                <span>Active Collection Scale &amp; Realm Identity</span>
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-200 font-bold">
                {elementCountByStory.get(universeState?.id) || 0} Own Elements
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Scale Tier</span>
                <select
                  aria-label="Active Story Scale Tier"
                  disabled={isStoryReadOnly}
                  value={layersConfig.scaleTier}
                  onChange={(e) => onUpdateStoryLayers?.({ scaleTier: e.target.value })}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 disabled:opacity-50"
                >
                  {NARRATIVE_SCALE_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Realm Type</span>
                <select
                  aria-label="Active Story Realm Type"
                  disabled={isStoryReadOnly}
                  value={layersConfig.realmType}
                  onChange={(e) => onUpdateStoryLayers?.({ realmType: e.target.value })}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 disabled:opacity-50"
                >
                  {NARRATIVE_REALM_TYPES.map((realm) => (
                    <option key={realm.id} value={realm.id}>
                      {realm.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Realm / Plane Tag</span>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    disabled={isStoryReadOnly}
                    value={realmLabelDraft}
                    onChange={(e) => setRealmLabelDraft(e.target.value)}
                    onBlur={() => {
                      if (realmLabelDraft !== (layersConfig.realmLabel || '')) {
                        onUpdateStoryLayers?.({ realmLabel: realmLabelDraft.trim() });
                      }
                    }}
                    placeholder="e.g. Somnium Veil, Mirror Alpha"
                    className="flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 placeholder-slate-500 disabled:opacity-50"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-1 text-xs">
              <span className="text-[10px] text-slate-400 uppercase font-bold">
                Inherited Layer Axioms (Physics, Metaphysics, Laws &amp; Atmosphere)
              </span>
              <textarea
                rows={2}
                disabled={isStoryReadOnly}
                value={axiomsDraft}
                onChange={(e) => setAxiomsDraft(e.target.value)}
                onBlur={() => {
                  if (axiomsDraft !== (layersConfig.layerAxioms || '')) {
                    onUpdateStoryLayers?.({ layerAxioms: axiomsDraft });
                  }
                }}
                placeholder="Universal/planetary/dimensional axioms inherited by child stories and injected into AIME prompts..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 placeholder-slate-500 font-sans text-xs disabled:opacity-50"
              />
            </label>
          </section>

          {/* 2. UP: Parent & Ancestor Inheritance Chain */}
          <section className="p-4 rounded-xl bg-slate-950/80 border border-sky-500/30 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                <ArrowUp size={13} />
                <span>Upward Layer (Parent &amp; Ancestor Chain)</span>
              </h3>
              <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={isStoryReadOnly}
                  checked={layersConfig.inheritAncestors !== false}
                  onChange={(e) => onUpdateStoryLayers?.({ inheritAncestors: e.target.checked })}
                />
                <span>Inherit Ancestor Elements &amp; Maps</span>
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-end text-xs">
              <label className="flex-1 flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Parent Collection</span>
                <select
                  aria-label="Parent Story Collection"
                  disabled={isStoryReadOnly}
                  value={layersConfig.parentStoryId || ''}
                  onChange={(e) => onSetParentStory?.(e.target.value || null)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 disabled:opacity-50"
                >
                  <option value="">None (Root Collection)</option>
                  {eligibleParentStories.map((s) => {
                    const cfg = normalizeStoryLayers(s);
                    return (
                      <option key={s.id} value={s.id}>
                        {s.projectName || s.title || s.id} [{cfg.scaleTier}]
                      </option>
                    );
                  })}
                </select>
              </label>
            </div>

            {layerStack?.up?.length > 0 ? (
              <div className="space-y-1.5">
                <div className="text-[10px] text-slate-400 uppercase font-bold">
                  Active Ancestor Chain (Root -&gt; Nearest Parent)
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[...layerStack.up].reverse().map((anc) => (
                    <button
                      key={anc.storyId}
                      type="button"
                      onClick={() => {
                        onOpenStory?.(anc.storyId);
                        onClose?.();
                      }}
                      className="px-2.5 py-1 rounded-lg bg-sky-950/60 hover:bg-sky-900/70 border border-sky-500/40 text-sky-200 text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors"
                      title={`Jump up to ${anc.title}`}
                    >
                      <span className="text-[9px] uppercase text-sky-400 font-bold">{anc.scaleTier}</span>
                      <span className="font-bold">{anc.title}</span>
                      <span className="text-[9px] text-slate-400">
                        ({elementCountByStory.get(anc.storyId) || 0})
                      </span>
                      <ExternalLink size={10} className="text-sky-400" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-slate-500">
                No parent layer linked. Link a larger-scale World, Star System, or Universe collection above to inherit its elements and maps.
              </p>
            )}
          </section>

          {/* 3. SIDE: Parallel & Dimensional Mounts */}
          <section className="p-4 rounded-xl bg-slate-950/80 border border-fuchsia-500/30 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-fuchsia-300 flex items-center gap-1.5">
                <GitBranch size={13} />
                <span>Sideways Layers (Parallel &amp; Dimensional Settings)</span>
              </h3>
              <span className="text-[10px] text-slate-400">
                {(layerStack?.side || []).filter((s) => s.active).length} / {(layerStack?.side || []).length} Active
              </span>
            </div>

            {layerStack?.side?.length > 0 && (
              <div className="space-y-1.5">
                {layerStack.side.map((mount) => (
                  <div
                    key={mount.storyId}
                    className={`p-2.5 rounded-lg border flex flex-wrap items-center justify-between gap-2 text-xs ${
                      mount.active
                        ? 'bg-fuchsia-950/30 border-fuchsia-500/40 text-slate-100'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 flex-wrap min-w-0">
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-fuchsia-950 border border-fuchsia-500/40 text-fuchsia-300 uppercase font-bold">
                        {mount.realmType || mount.relation || 'dimension'}
                      </span>
                      <span className="font-bold truncate">{mount.title}</span>
                      <span className="text-[10px] text-slate-400">
                        ({elementCountByStory.get(mount.storyId) || 0} elements)
                      </span>
                      {mount.activationCondition && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 text-amber-300">
                          if {mount.activationCondition}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={() => onToggleParallelLayerActive?.(mount.storyId, !mount.active)}
                        className={`px-2 py-1 rounded border text-[10px] font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50 ${
                          mount.active
                            ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
                            : 'bg-slate-900 border-slate-700 text-slate-400'
                        }`}
                        title={mount.active ? 'Mute parallel layer' : 'Activate parallel layer'}
                      >
                        {mount.active ? <Eye size={11} /> : <EyeOff size={11} />}
                        <span>{mount.active ? 'Active' : 'Muted'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenStory?.(mount.storyId);
                          onClose?.();
                        }}
                        className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 cursor-pointer"
                        title={`Open "${mount.title}"`}
                      >
                        <ExternalLink size={11} />
                      </button>
                      <button
                        type="button"
                        disabled={isStoryReadOnly}
                        onClick={() => onUnmountParallelLayer?.(mount.storyId)}
                        className="p-1.5 rounded bg-slate-900 hover:bg-red-950/60 border border-slate-700 hover:border-red-500/40 text-slate-400 hover:text-red-300 cursor-pointer disabled:opacity-50"
                        title="Unmount parallel layer"
                        aria-label={`Unmount ${mount.title}`}
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add Parallel Mount */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1 text-xs items-end">
              <label className="flex flex-col gap-1 sm:col-span-2">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Mount Parallel / Dimensional Collection</span>
                <select
                  aria-label="Select Parallel Story"
                  disabled={isStoryReadOnly}
                  value={parallelStoryId}
                  onChange={(e) => setParallelStoryId(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 disabled:opacity-50"
                >
                  <option value="">Choose a story collection...</option>
                  {eligibleParallelStories.map((s) => {
                    const cfg = normalizeStoryLayers(s);
                    return (
                      <option key={s.id} value={s.id}>
                        {s.projectName || s.title || s.id} [{cfg.scaleTier}/{cfg.realmType}]
                      </option>
                    );
                  })}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Realm / Relation</span>
                <div className="flex gap-1">
                  <select
                    aria-label="Parallel Realm Type"
                    disabled={isStoryReadOnly}
                    value={parallelRealmType}
                    onChange={(e) => setParallelRealmType(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1.5 text-slate-100 disabled:opacity-50"
                  >
                    {NARRATIVE_REALM_TYPES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Parallel Relation"
                    disabled={isStoryReadOnly}
                    value={parallelRelation}
                    onChange={(e) => setParallelRelation(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-1.5 py-1.5 text-slate-100 disabled:opacity-50"
                  >
                    <option value="dimension">Dimension</option>
                    <option value="sibling">Sibling</option>
                    <option value="faction_arc">Faction Arc</option>
                    <option value="timeline">Timeline</option>
                  </select>
                </div>
              </label>

              <div className="flex gap-1.5 items-end">
                <label className="flex-1 flex flex-col gap-1">
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Flag Gate (Opt.)</span>
                  <input
                    type="text"
                    disabled={isStoryReadOnly}
                    value={parallelCondition}
                    onChange={(e) => setParallelCondition(e.target.value)}
                    placeholder="in_dream == true"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 placeholder-slate-500 disabled:opacity-50"
                  />
                </label>
                <button
                  type="button"
                  disabled={isStoryReadOnly || !parallelStoryId}
                  onClick={() => {
                    if (!parallelStoryId) return;
                    onMountParallelLayer?.(parallelStoryId, {
                      relation: parallelRelation,
                      realmType: parallelRealmType,
                      activationCondition: parallelCondition.trim()
                    });
                    setParallelStoryId('');
                    setParallelCondition('');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-fuchsia-700 hover:bg-fuchsia-600 disabled:opacity-40 text-white font-bold uppercase text-[11px] flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Plus size={12} />
                  <span>Mount</span>
                </button>
              </div>
            </div>
          </section>

          {/* 4. DOWN: Sub-Stories & Child Collections */}
          <section className="p-4 rounded-xl bg-slate-950/80 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <ArrowDown size={13} />
                <span>Downward Layers (Nested Sub-Stories &amp; Locales)</span>
              </h3>
              <span className="text-[10px] text-slate-400">
                {layerStack?.down?.length || 0} Mounted
              </span>
            </div>

            {layerStack?.down?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {layerStack.down.map((child) => {
                  const isExplicitMount = (layersConfig.childLayers || []).some(
                    (m) => m.storyId === child.storyId
                  );
                  return (
                    <div
                      key={child.storyId}
                      className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/30 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-950 border border-amber-500/40 text-amber-300 uppercase font-bold">
                            {child.scaleTier}
                          </span>
                          <span className="font-bold text-slate-100 truncate">{child.title}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {elementCountByStory.get(child.storyId) || 0} elements · {child.realmType}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            onOpenStory?.(child.storyId);
                            onClose?.();
                          }}
                          className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                          title={`Open sub-story "${child.title}"`}
                        >
                          <span>Open</span>
                          <ExternalLink size={10} />
                        </button>
                        {isExplicitMount && (
                          <button
                            type="button"
                            disabled={isStoryReadOnly}
                            onClick={() => onUnmountChildLayer?.(child.storyId)}
                            className="p-1.5 rounded bg-slate-900 hover:bg-red-950/60 border border-slate-700 text-slate-400 hover:text-red-300 cursor-pointer disabled:opacity-50"
                            title="Unmount child layer"
                          >
                            <Trash2 size={11} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
              {/* Create New Nested Sub-Story */}
              <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 space-y-2">
                <div className="text-[10px] uppercase font-bold text-amber-300">
                  + Create Nested Sub-Story Under "{activeTitle}"
                </div>
                <div className="flex flex-col sm:flex-row gap-1.5">
                  <input
                    type="text"
                    aria-label="New Sub-Story Title"
                    disabled={isStoryReadOnly}
                    value={newChildTitle}
                    onChange={(e) => setNewChildTitle(e.target.value)}
                    placeholder="e.g. Citadel Lower Vaults"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 placeholder-slate-500 disabled:opacity-50"
                  />
                  <select
                    aria-label="New Sub-Story Scale"
                    disabled={isStoryReadOnly}
                    value={newChildScale}
                    onChange={(e) => setNewChildScale(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 disabled:opacity-50"
                  >
                    {NARRATIVE_SCALE_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <select
                    aria-label="New Sub-Story Realm"
                    disabled={isStoryReadOnly}
                    value={newChildRealm}
                    onChange={(e) => setNewChildRealm(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-slate-200 text-[11px] disabled:opacity-50"
                  >
                    {NARRATIVE_REALM_TYPES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={isStoryReadOnly || !newChildTitle.trim()}
                    onClick={() => {
                      if (!newChildTitle.trim()) return;
                      const created = onCreateChildStory?.(newChildTitle.trim(), {
                        scaleTier: newChildScale,
                        realmType: newChildRealm,
                        openImmediately: false
                      });
                      if (created) {
                        setNewChildTitle('');
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white font-bold uppercase text-[11px] flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={12} />
                    <span>Create Sub-Story</span>
                  </button>
                </div>
              </div>

              {/* Mount Existing Story Downward */}
              <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800 space-y-2 flex flex-col justify-between">
                <div className="text-[10px] uppercase font-bold text-slate-300">
                  Mount Existing Story as Downward Collection
                </div>
                <div className="flex gap-1.5">
                  <select
                    aria-label="Select Existing Child Story"
                    disabled={isStoryReadOnly}
                    value={mountExistingChildId}
                    onChange={(e) => setMountExistingChildId(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 disabled:opacity-50"
                  >
                    <option value="">Choose an existing story...</option>
                    {eligibleChildStories.map((s) => {
                      const cfg = normalizeStoryLayers(s);
                      return (
                        <option key={s.id} value={s.id}>
                          {s.projectName || s.title || s.id} [{cfg.scaleTier}]
                        </option>
                      );
                    })}
                  </select>
                  <button
                    type="button"
                    disabled={isStoryReadOnly || !mountExistingChildId}
                    onClick={() => {
                      if (!mountExistingChildId) return;
                      onMountChildLayer?.(mountExistingChildId);
                      setMountExistingChildId('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 border border-slate-600 text-amber-200 font-bold uppercase text-[11px] cursor-pointer"
                  >
                    Mount
                  </button>
                </div>
                <p className="text-[10px] text-slate-500">
                  Stories whose Parent Collection points here are also discovered downward automatically.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between gap-3 shrink-0">
          <span className="text-[10px] text-slate-400">
            Edits to inherited elements save non-destructively as local layer overrides in "{activeTitle}".
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
