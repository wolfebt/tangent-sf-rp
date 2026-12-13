import React, { useState } from 'react';
import {
  Database,
  Sliders,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  Clock,
  Layers,
  Code
} from 'lucide-react';

const SCOPE_STYLES = {
  global: 'bg-sky-950/70 text-sky-300 border-sky-500/40',
  scene: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40',
  entity: 'bg-purple-950/70 text-purple-300 border-purple-500/40'
};

const TRIGGER_MODE_STYLES = {
  global: 'bg-sky-900/50 text-sky-200 border-sky-400/40',
  regex: 'bg-amber-950/70 text-amber-300 border-amber-500/40',
  keyword: 'bg-cyan-950/70 text-cyan-300 border-cyan-500/40',
  scene: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40',
  sticky: 'bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-500/40'
};

const LAYER_BADGE_STYLES = {
  up: 'bg-sky-950/70 text-sky-300 border-sky-500/40',
  side: 'bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-500/40',
  down: 'bg-amber-950/70 text-amber-300 border-amber-500/40'
};

export default function WorkingContextDrawer({
  isOpen = true,
  onToggle,
  workingContext = null,
  workingCopies = [],
  onUpdateWorkingCopy,
  sceneMeters = [],
  onUpdateSceneMeter,
  onAddSceneMeter,
  onRemoveSceneMeter,
  onImportMetersJson,
  layerStack = null,
  layerFilters = { up: true, side: true, down: true },
  onToggleLayerFilter
}) {
  const [expandedElementId, setExpandedElementId] = useState(null);
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);
  const [rawJsonDraft, setRawJsonDraft] = useState('');
  const [rawJsonError, setRawJsonError] = useState('');
  const [newMeterLabel, setNewMeterLabel] = useState('');
  const [newMeterMax, setNewMeterMax] = useState(6);

  if (!isOpen) {
    return (
      <aside
        aria-label="Working Context Drawer Collapsed"
        className="w-10 shrink-0 h-full bg-[#090d16] border-l border-slate-800 flex flex-col items-center py-3 gap-3 font-mono"
      >
        <button
          type="button"
          onClick={onToggle}
          className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 cursor-pointer"
          title="Open Working Context Drawer"
          aria-label="Open Working Context Drawer"
        >
          <Layers size={15} />
        </button>
        <span className="text-[9px] text-slate-500 uppercase tracking-widest [writing-mode:vertical-rl] rotate-180">
          WORKING CONTEXT
        </span>
      </aside>
    );
  }

  const budget = workingContext?.tokenBudget || {
    activeContextBudgetTokens: 4000,
    maxLoreTokens: 1000,
    loreTokensUsed: 0,
    loreBudgetPercent: 0
  };
  const budgetRatio =
    budget.maxLoreTokens > 0
      ? Math.min(100, Math.round((budget.loreTokensUsed / budget.maxLoreTokens) * 100))
      : 0;

  const activeElements = workingContext?.activeElements || [];
  const canAddMeter = sceneMeters.length < 15;
  const canRemoveMeter = sceneMeters.length > 5;

  const handleToggleJson = () => {
    if (!showRawJson) {
      setRawJsonDraft(JSON.stringify(sceneMeters, null, 2));
      setRawJsonError('');
    }
    setShowRawJson((prev) => !prev);
  };

  const handleApplyRawJson = () => {
    try {
      const parsed = JSON.parse(rawJsonDraft);
      if (!Array.isArray(parsed)) {
        setRawJsonError('Meters JSON must be an array of meter objects.');
        return;
      }
      setRawJsonError('');
      onImportMetersJson?.(parsed);
      setShowRawJson(false);
    } catch (err) {
      setRawJsonError(err?.message || 'Invalid JSON syntax.');
    }
  };

  const handleAddMeterSubmit = (e) => {
    e.preventDefault();
    const label = newMeterLabel.trim();
    if (!label || !canAddMeter) return;
    onAddSceneMeter?.({
      label,
      max: Math.max(1, Number(newMeterMax) || 6)
    });
    setNewMeterLabel('');
  };

  return (
    <aside
      aria-label="Working Context Drawer"
      data-testid="working-context-drawer"
      className="w-80 xl:w-96 shrink-0 h-full bg-[#090d16] border-l border-slate-800/90 flex flex-col overflow-hidden font-mono text-slate-200 select-none"
    >
      {/* Header */}
      <div className="px-3 py-2.5 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Layers size={15} className="text-purple-400 shrink-0" />
          <div className="min-w-0">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white truncate">
              Working Context
            </h2>
            <div className="flex items-center gap-1 text-[9px] text-emerald-300">
              <ShieldCheck size={10} />
              <span>STANDALONE WORKING COPY</span>
            </div>
          </div>
        </div>
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            className="p-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
            title="Collapse Working Context Drawer"
            aria-label="Collapse Working Context Drawer"
          >
            <ChevronRight size={14} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* 25% Lore Token Budget Meter */}
        <section className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="uppercase font-bold text-cyan-300">
              Lore Token Cap (25% Max)
            </span>
            <span
              data-testid="lore-budget-readout"
              className="font-bold text-slate-200"
            >
              {budget.loreTokensUsed} / {budget.maxLoreTokens} ({budget.loreBudgetPercent}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                budgetRatio >= 90
                  ? 'bg-amber-400'
                  : 'bg-gradient-to-r from-cyan-500 to-purple-500'
              }`}
              style={{ width: `${budgetRatio}%` }}
            />
          </div>
          <p className="text-[9px] text-slate-400">
            Active context ceiling: {budget.activeContextBudgetTokens} tokens. Injected lore capped at 25 percent.
          </p>
        </section>

        {/* Mounted Narrative Layers Summary & Quick Filters */}
        {(layerStack?.up?.length > 0 || layerStack?.side?.length > 0 || layerStack?.down?.length > 0) && (
          <section className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
                Mounted Layers
              </span>
              {onToggleLayerFilter && (
                <div className="flex items-center gap-1">
                  {[
                    { dir: 'up', label: `UP (${layerStack?.up?.length || 0})` },
                    { dir: 'side', label: `SIDE (${(layerStack?.side || []).filter((s) => s.active).length})` },
                    { dir: 'down', label: `DOWN (${layerStack?.down?.length || 0})` }
                  ].map((item) => {
                    const enabled = layerFilters?.[item.dir] !== false;
                    return (
                      <button
                        key={item.dir}
                        type="button"
                        onClick={() => onToggleLayerFilter(item.dir)}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold border cursor-pointer transition-colors ${
                          enabled
                            ? LAYER_BADGE_STYLES[item.dir]
                            : 'bg-slate-900 text-slate-500 border-slate-800 opacity-60'
                        }`}
                        title={`Toggle ${item.dir.toUpperCase()} layer elements`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            {layerStack?.breadcrumbChain?.length > 1 && (
              <p className="text-[9px] text-slate-400 truncate" title={layerStack.breadcrumbChain.map((n) => n.title).join(' > ')}>
                {layerStack.breadcrumbChain.map((n) => n.title).join(' > ')}
              </p>
            )}
          </section>
        )}

        {/* Active Elements & Sticky Countdowns */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <Database size={12} />
              <span>Active Elements ({activeElements.length})</span>
            </h3>
            <button
              type="button"
              onClick={() => setShowAllCatalog((prev) => !prev)}
              className="text-[10px] text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
            >
              {showAllCatalog ? 'Active Only' : `All Copies (${workingCopies.length})`}
            </button>
          </div>

          {activeElements.length === 0 && !showAllCatalog ? (
            <div className="p-2.5 rounded-xl bg-slate-950/50 border border-slate-800/80 text-[10px] text-slate-400">
              No triggered or sticky elements yet. Mention an Element title, keyword, or regex trigger in play to activate it.
            </div>
          ) : (
            <div className="space-y-1.5">
              {(showAllCatalog ? workingCopies : activeElements).map((entry) => {
                const isCatalogRow = showAllCatalog;
                const copyId = isCatalogRow
                  ? entry.id
                  : workingCopies.find(
                      (wc) =>
                        wc.id === entry.assetId || wc.sourceElementId === entry.assetId
                    )?.id || entry.assetId;
                const workingCopy = workingCopies.find((wc) => wc.id === copyId) || entry;
                const activeMatch = activeElements.find(
                  (ae) =>
                    ae.assetId === (workingCopy.sourceElementId || workingCopy.id)
                );
                const title = workingCopy.title || entry.title || 'Element';
                const assetType = workingCopy.type || entry.assetType || 'Element';
                const scope = workingCopy.scope || entry.scope || 'entity';
                const stickyRem = activeMatch?.stickyTurnsRemaining ?? 0;
                const triggerMode = activeMatch?.triggerMode || null;
                const isExpanded = expandedElementId === copyId;

                return (
                  <div
                    key={copyId}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 p-2 space-y-1.5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedElementId(isExpanded ? null : copyId)
                      }
                      className="w-full text-left flex items-start justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-bold text-white truncate">
                            {title}
                          </span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-900 border border-slate-700 text-slate-300">
                            {assetType}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 mt-1 flex-wrap">
                          <span
                            className={`text-[9px] px-1.5 py-0.2 rounded border uppercase ${
                              SCOPE_STYLES[scope] || SCOPE_STYLES.entity
                            }`}
                          >
                            {scope}
                          </span>
                          {(workingCopy.layerDirection || entry.layerDirection) &&
                            (workingCopy.layerDirection || entry.layerDirection) !== 'self' && (
                              <span
                                className={`text-[9px] px-1.5 py-0.2 rounded border uppercase ${
                                  LAYER_BADGE_STYLES[workingCopy.layerDirection || entry.layerDirection] ||
                                  'bg-slate-900 text-slate-300 border-slate-700'
                                }`}
                                title={`Inherited from ${workingCopy.sourceLayerTitle || entry.sourceLayerTitle || 'mounted layer'}`}
                              >
                                {workingCopy.layerDirection || entry.layerDirection}
                                {(workingCopy.sourceLayerRealm || entry.sourceLayerRealm) &&
                                (workingCopy.sourceLayerRealm || entry.sourceLayerRealm) !== 'prime'
                                  ? ` · ${workingCopy.sourceLayerRealm || entry.sourceLayerRealm}`
                                  : ''}
                              </span>
                            )}
                          {workingCopy.layerSyncStatus === 'local_override' && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded border bg-emerald-950/70 border-emerald-500/40 text-emerald-300 uppercase">
                              OVERRIDE
                            </span>
                          )}
                          {triggerMode && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded border uppercase ${
                                TRIGGER_MODE_STYLES[triggerMode] ||
                                TRIGGER_MODE_STYLES.keyword
                              }`}
                            >
                              {triggerMode}
                            </span>
                          )}
                          {activeMatch && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-fuchsia-950/70 border border-fuchsia-500/40 text-fuchsia-200 flex items-center gap-0.5">
                              <Clock size={9} />
                              <span>sticky {stickyRem}</span>
                            </span>
                          )}
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronDown size={13} className="text-slate-400 shrink-0 mt-0.5" />
                      ) : (
                        <ChevronRight size={13} className="text-slate-400 shrink-0 mt-0.5" />
                      )}
                    </button>

                    {activeMatch?.snippet && (
                      <p className="text-[10px] text-slate-400 font-sans leading-snug line-clamp-2">
                        {activeMatch.snippet}
                      </p>
                    )}

                    {isExpanded && onUpdateWorkingCopy && (
                      <div className="pt-2 border-t border-slate-800/80 space-y-2 text-[10px]">
                        <div className="grid grid-cols-2 gap-1.5">
                          <label className="flex flex-col gap-0.5">
                            <span className="text-slate-400">Scope</span>
                            <select
                              value={scope}
                              onChange={(e) =>
                                onUpdateWorkingCopy(copyId, {
                                  scope: e.target.value
                                })
                              }
                              className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-slate-200"
                            >
                              <option value="global">global</option>
                              <option value="scene">scene</option>
                              <option value="entity">entity</option>
                            </select>
                          </label>
                          <label className="flex flex-col gap-0.5">
                            <span className="text-slate-400">Priority</span>
                            <input
                              type="number"
                              value={workingCopy.priority ?? 50}
                              onChange={(e) =>
                                onUpdateWorkingCopy(copyId, {
                                  priority: Number(e.target.value) || 0
                                })
                              }
                              className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-slate-200"
                            />
                          </label>
                          <label className="flex flex-col gap-0.5">
                            <span className="text-slate-400">Sticky Turns</span>
                            <input
                              type="number"
                              min={0}
                              max={20}
                              value={workingCopy.stickyTurns ?? 4}
                              onChange={(e) =>
                                onUpdateWorkingCopy(copyId, {
                                  stickyTurns: Math.max(0, Number(e.target.value) || 0)
                                })
                              }
                              className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-slate-200"
                            />
                          </label>
                          <label className="flex flex-col gap-0.5">
                            <span className="text-slate-400">Cooldown</span>
                            <input
                              type="number"
                              min={0}
                              max={20}
                              value={workingCopy.cooldown ?? 0}
                              onChange={(e) =>
                                onUpdateWorkingCopy(copyId, {
                                  cooldown: Math.max(0, Number(e.target.value) || 0)
                                })
                              }
                              className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-slate-200"
                            />
                          </label>
                        </div>
                        <label className="flex flex-col gap-0.5">
                          <span className="text-slate-400">Triggers (comma-separated)</span>
                          <input
                            type="text"
                            value={
                              Array.isArray(workingCopy.triggers)
                                ? workingCopy.triggers.join(', ')
                                : String(workingCopy.triggers || '')
                            }
                            onChange={(e) =>
                              onUpdateWorkingCopy(copyId, {
                                triggers: e.target.value
                                  .split(',')
                                  .map((t) => t.trim())
                                  .filter(Boolean)
                              })
                            }
                            className="bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-slate-200"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Live Scene Meters (5 to 15) */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Sliders size={12} />
              <span>Scene Meters ({sceneMeters.length}/15)</span>
            </h3>
            <button
              type="button"
              onClick={handleToggleJson}
              className="px-1.5 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[9px] text-slate-300 flex items-center gap-1 cursor-pointer"
              title="Inspect or edit raw Scene Meters JSON"
            >
              <Code size={10} />
              <span>{showRawJson ? 'Cards' : 'JSON'}</span>
            </button>
          </div>

          {showRawJson ? (
            <div className="space-y-2">
              <textarea
                aria-label="Scene Meters JSON"
                rows={10}
                value={rawJsonDraft}
                onChange={(e) => setRawJsonDraft(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-[10px] text-cyan-200 font-mono"
              />
              {rawJsonError && (
                <div className="text-[10px] text-rose-400">{rawJsonError}</div>
              )}
              <button
                type="button"
                onClick={handleApplyRawJson}
                className="w-full py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-[10px] font-bold uppercase cursor-pointer"
              >
                Apply JSON Overrides
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              {sceneMeters.map((meter) => {
                const isTextMeter = Boolean(meter.valueText !== undefined);
                const minVal = typeof meter.min === 'number' ? meter.min : 0;
                const maxVal = typeof meter.max === 'number' ? meter.max : 10;

                return (
                  <div
                    key={meter.id}
                    data-testid={`scene-meter-${meter.id}`}
                    className="p-2 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-slate-200 truncate">
                        {meter.label}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {!isTextMeter && (
                          <>
                            <button
                              type="button"
                              aria-label={`Decrease ${meter.label}`}
                              onClick={() =>
                                onUpdateSceneMeter?.(meter.id, {
                                  current: Math.max(minVal, meter.current - 1)
                                })
                              }
                              className="p-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 cursor-pointer"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-[11px] font-bold text-amber-300 min-w-[36px] text-center">
                              {meter.current}
                              {meter.max !== undefined ? `/${meter.max}` : ''}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${meter.label}`}
                              onClick={() =>
                                onUpdateSceneMeter?.(meter.id, {
                                  current: Math.min(maxVal, meter.current + 1)
                                })
                              }
                              className="p-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 cursor-pointer"
                            >
                              <Plus size={10} />
                            </button>
                          </>
                        )}
                        {canRemoveMeter && (
                          <button
                            type="button"
                            aria-label={`Remove ${meter.label}`}
                            onClick={() => onRemoveSceneMeter?.(meter.id)}
                            className="p-0.5 rounded bg-slate-900 hover:bg-rose-950 border border-slate-800 hover:border-rose-500/40 text-slate-500 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 size={10} />
                          </button>
                        )}
                      </div>
                    </div>

                    {isTextMeter ? (
                      <input
                        type="text"
                        aria-label={meter.label}
                        value={meter.valueText || ''}
                        onChange={(e) =>
                          onUpdateSceneMeter?.(meter.id, {
                            valueText: e.target.value
                          })
                        }
                        className="w-full bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[10px] text-slate-200"
                      />
                    ) : (
                      <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
                        <div
                          className="h-full bg-amber-400/80 transition-all"
                          style={{
                            width: `${Math.max(
                              0,
                              Math.min(
                                100,
                                maxVal > minVal
                                  ? ((meter.current - minVal) / (maxVal - minVal)) * 100
                                  : 0
                              )
                            )}%`
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}

              {canAddMeter && onAddSceneMeter && (
                <form
                  onSubmit={handleAddMeterSubmit}
                  className="pt-1 flex items-center gap-1"
                >
                  <input
                    type="text"
                    value={newMeterLabel}
                    onChange={(e) => setNewMeterLabel(e.target.value)}
                    placeholder="Add meter label..."
                    className="flex-1 min-w-0 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[10px] text-slate-200 placeholder-slate-500"
                  />
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={newMeterMax}
                    onChange={(e) => setNewMeterMax(Number(e.target.value) || 6)}
                    className="w-12 bg-slate-950 border border-slate-800 rounded-lg px-1.5 py-1 text-[10px] text-slate-200"
                    title="Max meter value"
                  />
                  <button
                    type="submit"
                    className="px-2 py-1 rounded-lg bg-amber-950/70 hover:bg-amber-900 border border-amber-500/40 text-amber-200 text-[10px] font-bold cursor-pointer"
                  >
                    +
                  </button>
                </form>
              )}
            </div>
          )}
        </section>
      </div>
    </aside>
  );
}
