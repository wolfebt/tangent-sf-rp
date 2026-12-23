import React, { useState, useMemo, useCallback } from 'react';
import {
  Cpu,
  Plus,
  Edit3,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Shield,
  Zap,
  Activity,
  Layers,
  Search,
  Filter,
  Coins
} from 'lucide-react';
import { useFolioIdentity } from '../../../context/folio/FolioIdentityContext';
import { useFolioStats } from '../../../context/folio/FolioStatsContext';
import { useAuth } from '../../../context/AuthContext';
import { calculateAugmentationV6Ledger } from '../../../engines/tangentComplexEngines';
import { getEnrichedAugmentationData } from '../../../data/augmentationsData';
import { resolveAugmentationTypeDisplayName, resolveBodyLocationShortName } from '../../../utils/omnicortexDisplayResolvers';
import FolioTooltip from '../shared/FolioTooltip';

// Lazy Loaded Augmentation Diagnostics Modal
const AugmentationDiagnosticsModal = React.lazy(() => import('../modals/AugmentationDiagnosticsModal'));

const BODY_SLOT_KEYS = [
  { id: 'Head', label: 'Head', max: 10, icon: Zap },
  { id: 'Torso', label: 'Torso', max: 50, icon: Shield },
  { id: 'LeftArm', label: 'Left Arm', max: 30, icon: Activity },
  { id: 'RightArm', label: 'Right Arm', max: 30, icon: Activity },
  { id: 'LeftLeg', label: 'Left Leg', max: 40, icon: Layers },
  { id: 'RightLeg', label: 'Right Leg', max: 40, icon: Layers }
];

export const AugmentationsManager = ({
  onOpenSelectorModal,
  onOpenAssetModal
}) => {
  const { characterData, updateField } = useFolioIdentity();
  const { derivedStats } = useFolioStats();
  const { isAdmin } = useAuth() || {};

  const handleOpenAugmentationDataset = useCallback((aug, itemIndex = null) => {
    const enriched = getEnrichedAugmentationData(aug);
    if (onOpenAssetModal) {
      onOpenAssetModal('augmentations', `${enriched?.name || 'Augmentation'} Matrix`, 'edit', itemIndex ?? aug.sourceIndex ?? null, enriched);
    } else {
      window.dispatchEvent(new CustomEvent('open-folio-asset', {
        detail: {
          key: 'augmentations',
          title: `${enriched?.name || 'Augmentation'} Matrix`,
          mode: 'edit',
          index: itemIndex ?? aug.sourceIndex ?? null,
          initialData: enriched
        }
      }));
    }
  }, [onOpenAssetModal]);

  const [activeSlotFilter, setActiveSlotFilter] = useState('all');
  const [activeClassFilter, setActiveClassFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);

  const campaignTL = useMemo(() => {
    return parseInt(characterData?.['tech-level'] ?? characterData?.['campaign-tl'] ?? characterData?.['char-tl'] ?? 3, 10) || 3;
  }, [characterData]);

  const wealthScore = useMemo(() => {
    return Number(derivedStats?.wealthScore ?? characterData?.['wealth-score'] ?? characterData?.wealthScore ?? 0) || 0;
  }, [derivedStats?.wealthScore, characterData]);

  // Canonical v6.310 Augmentation Ledger: Straight CP, 200-Node Chassis, Stigma, EUFT Hardware Cost
  const ledger = useMemo(() => calculateAugmentationV6Ledger(characterData || {}), [characterData]);
  const { items: augmentationsList, bodyBreakdown, stigma } = ledger;

  // Filtered augmentations
  const filteredAugmentations = useMemo(() => {
    return augmentationsList.filter(aug => {
      const matchesSlot = activeSlotFilter === 'all' || aug.resolvedLocation === activeSlotFilter;
      if (!matchesSlot) return false;
      const matchesClass =
        activeClassFilter === 'all' ||
        (activeClassFilter === 'Civilian' && aug.isCivilian) ||
        (activeClassFilter === 'Invasive' && !aug.isCivilian && !aug.isFBC) ||
        (activeClassFilter === 'FBC' && aug.isFBC);
      if (!matchesClass) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const name = (aug.name || aug.title || '').toLowerCase();
      const desc = (aug.description || aug.summary || '').toLowerCase();
      const rawType = aug.type || aug.augmentation_type || '';
      const type = `${rawType} ${resolveAugmentationTypeDisplayName(rawType)} ${aug.augmentation_type_detail || ''}`.toLowerCase();
      const locLabel = `${aug.resolvedLocation} ${resolveBodyLocationShortName(aug.location || aug.body_location || '')}`.toLowerCase();
      return name.includes(q) || desc.includes(q) || type.includes(q) || locLabel.includes(q);
    });
  }, [augmentationsList, activeSlotFilter, activeClassFilter, searchQuery]);

  // Handle location shift for an installed augmentation
  const handleUpdateLocation = useCallback((augIndex, newLocation) => {
    const rawList = Array.isArray(characterData?.augmentations) ? [...characterData.augmentations] : [];
    if (augIndex >= 0 && augIndex < rawList.length) {
      const current = rawList[augIndex];
      const updated = typeof current === 'object' && current !== null
        ? { ...current, location: newLocation, body_location: newLocation }
        : { name: String(current), location: newLocation, body_location: newLocation };
      rawList[augIndex] = updated;
      updateField('augmentations', rawList);
    }
  }, [characterData?.augmentations, updateField]);

  // Handle remove augmentation
  const handleRemoveAugmentation = useCallback((augIndex) => {
    const rawList = Array.isArray(characterData?.augmentations) ? [...characterData.augmentations] : [];
    if (augIndex >= 0 && augIndex < rawList.length) {
      const updated = rawList.filter((_, idx) => idx !== augIndex);
      updateField('augmentations', updated);
    }
  }, [characterData?.augmentations, updateField]);

  const exceedsWsAutoBuy = ledger.highestItemCR > 0 && wealthScore < ledger.highestItemCR;

  return (
    <div className="space-y-4">
      {/* Diagnostics Modal */}
      {isDiagnosticsOpen && (
        <React.Suspense fallback={null}>
          <AugmentationDiagnosticsModal
            isOpen={isDiagnosticsOpen}
            onClose={() => setIsDiagnosticsOpen(false)}
            characterData={characterData}
            ledger={ledger}
            bodyBreakdown={bodyBreakdown}
            campaignTL={campaignTL}
            wealthScore={wealthScore}
          />
        </React.Suspense>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* v6.310 4-CARD TELEMETRY HEADER                                     */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Card 1: Straight CP Cost */}
        <div className="bg-slate-900/90 border border-amber-800/60 rounded-xl p-3.5 space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <span>Straight CP Cost</span>
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold font-mono text-amber-300">{ledger.totalCP} CP</span>
            <span className="text-[10px] font-mono text-slate-400">Zero Bundle Credits</span>
          </div>
          <p className="text-[10px] font-mono text-slate-400">
            {ledger.civilianCount} Civilian (0 CP) &bull; {ledger.invasiveCount} Invasive{ledger.hasFBC ? ' &bull; FBC' : ''}
          </p>
        </div>

        {/* Card 2: Anatomical 200-Node Chassis */}
        <div className={`bg-slate-900/90 border rounded-xl p-3.5 space-y-1.5 ${
          bodyBreakdown.hasAnyOverCapacity || bodyBreakdown.isTotalOverCapacity
            ? 'border-rose-600/80 shadow-[0_0_12px_rgba(244,63,94,0.15)]'
            : 'border-cyan-900/60'
        }`}>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <span>Anatomical Node Chassis</span>
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className={`text-xl font-bold font-mono ${
              bodyBreakdown.isTotalOverCapacity ? 'text-rose-300' : 'text-cyan-300'
            }`}>
              {bodyBreakdown.totalUsedNodes} <span className="text-xs font-normal text-slate-400">/ {bodyBreakdown.totalMaxCapacity} Nodes</span>
            </span>
          </div>
          {/* Compact 6-slot mini bars */}
          <div className="grid grid-cols-6 gap-1 pt-0.5">
            {BODY_SLOT_KEYS.map(slot => {
              const s = bodyBreakdown.slots[slot.id] || { usedNodes: 0, maxNodes: slot.max, isOverCapacity: false };
              const pct = Math.min(100, Math.round((s.usedNodes / s.maxNodes) * 100));
              const isSelected = activeSlotFilter === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setActiveSlotFilter(prev => prev === slot.id ? 'all' : slot.id)}
                  title={`${slot.label}: ${s.usedNodes}/${s.maxNodes} Nodes (click to filter)`}
                  className={`flex flex-col gap-0.5 cursor-pointer rounded p-0.5 transition-colors ${isSelected ? 'bg-cyan-950 ring-1 ring-cyan-400' : 'hover:bg-slate-800'}`}
                >
                  <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden">
                    <div
                      className={`h-full ${s.isOverCapacity ? 'bg-rose-500' : 'bg-cyan-400'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[8px] font-mono text-slate-400 truncate text-center">
                    {slot.id === 'LeftArm' ? 'LA' : slot.id === 'RightArm' ? 'RA' : slot.id === 'LeftLeg' ? 'LL' : slot.id === 'RightLeg' ? 'RL' : slot.label.slice(0, 2).toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Card 3: Augmentation Stigma */}
        <div className={`bg-slate-900/90 border rounded-xl p-3.5 space-y-1 ${
          stigma.level === 'Severe'
            ? 'border-rose-700/80'
            : stigma.level === 'Moderate'
            ? 'border-amber-700/80'
            : stigma.level === 'Minor'
            ? 'border-cyan-700/60'
            : 'border-emerald-900/60'
        }`}>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <span>Augmentation Stigma</span>
            <AlertTriangle className={`w-3.5 h-3.5 ${
              stigma.level === 'Severe' ? 'text-rose-400' :
              stigma.level === 'Moderate' ? 'text-amber-400' :
              stigma.level === 'Minor' ? 'text-cyan-400' : 'text-emerald-400'
            }`} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-xl font-bold font-mono ${
              stigma.level === 'Severe' ? 'text-rose-300' :
              stigma.level === 'Moderate' ? 'text-amber-300' :
              stigma.level === 'Minor' ? 'text-cyan-300' : 'text-emerald-300'
            }`}>
              {stigma.level} ({stigma.penalty})
            </span>
          </div>
          <p className="text-[10px] font-mono text-slate-400 truncate" title={stigma.description}>
            1-3: -2 &bull; 4-6: -4 &bull; 7+/FBC: -6 Social
          </p>
        </div>

        {/* Card 4: Mandatory EUFT Hardware Cost (LAW-13) */}
        <div className={`bg-slate-900/90 border rounded-xl p-3.5 space-y-1 ${
          exceedsWsAutoBuy ? 'border-amber-600/70' : 'border-emerald-900/60'
        }`}>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
            <span>EUFT Hardware (LAW-13)</span>
            <Coins className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold font-mono text-emerald-300">
              {ledger.totalCredits.toLocaleString()} Ꞓ
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-slate-400">
              Peak CR: <strong className="text-slate-200">{ledger.highestItemCR || 0}</strong> / WS {wealthScore}
            </span>
            {ledger.highestItemCR > 0 && (
              <span className={`inline-flex items-center gap-0.5 font-bold ${exceedsWsAutoBuy ? 'text-amber-300' : 'text-emerald-400'}`}>
                {exceedsWsAutoBuy ? 'Gap/Debt' : <><CheckCircle2 className="w-3 h-3" /> Auto-Buy</>}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Over-capacity banner */}
      {(bodyBreakdown.hasAnyOverCapacity || bodyBreakdown.isTotalOverCapacity) && (
        <div className="p-3 bg-rose-950/70 border border-rose-600/80 rounded-xl flex items-center gap-2.5 text-xs text-rose-200">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>
            <strong>Anatomical Node Limit Exceeded:</strong> Reallocate hardware slots or reduce installed nodes to stay within the 200-Node humanoid chassis cap.
          </span>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* INSTALLED AUGMENTATIONS LIST & CONTROLS                            */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div className="bg-slate-900/90 border border-amber-900/50 rounded-xl p-5 shadow-xl space-y-4">
        {/* Controls Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-amber-950 pb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>Installed Augmentations ({filteredAugmentations.length})</span>
            </h3>
            {activeSlotFilter !== 'all' && (
              <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 text-[11px] font-mono">
                Slot: {activeSlotFilter}
              </span>
            )}
            {activeClassFilter !== 'all' && (
              <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300 text-[11px] font-mono">
                Class: {activeClassFilter}
              </span>
            )}
          </div>

          {/* Search & Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap sm:flex-nowrap">
            <button
              type="button"
              onClick={() => setIsDiagnosticsOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-cyan-950/90 hover:bg-cyan-900 border border-cyan-500/70 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(6,182,212,0.2)] hover:border-cyan-400 cursor-pointer shrink-0"
            >
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>Anatomy &amp; Diagnostics</span>
            </button>

            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search installed..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {onOpenSelectorModal && (
              <button
                type="button"
                onClick={() => onOpenSelectorModal('augmentations', 'Augmentations Catalog', 'augmentations')}
                className="px-3 py-1.5 rounded-lg bg-amber-950 hover:bg-amber-900 border border-amber-700 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-all shadow-[0_0_10px_rgba(245,158,11,0.2)] cursor-pointer shrink-0"
                title="Browse canonical augmentations catalog"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Augment</span>
              </button>
            )}
          </div>
        </div>

        {/* v6.310 Classification Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-mono uppercase text-slate-500 mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-400" /> Filter:
            </span>
            {[
              { id: 'all', label: 'All' },
              { id: 'Civilian', label: 'Civilian (0 CP)' },
              { id: 'Invasive', label: 'Invasive' },
              { id: 'FBC', label: 'FBC' }
            ].map(clsBtn => {
              const isSelected = activeClassFilter === clsBtn.id;
              return (
                <button
                  key={clsBtn.id}
                  type="button"
                  onClick={() => setActiveClassFilter(clsBtn.id)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    isSelected
                      ? clsBtn.id === 'Civilian'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500 ring-1 ring-emerald-400'
                        : clsBtn.id === 'Invasive'
                        ? 'bg-cyan-950 text-cyan-300 border border-cyan-500 ring-1 ring-cyan-400'
                        : clsBtn.id === 'FBC'
                        ? 'bg-rose-950 text-rose-300 border border-rose-500 ring-1 ring-rose-400'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500 ring-1 ring-amber-400'
                      : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {clsBtn.label}
                </button>
              );
            })}
          </div>

          {(activeSlotFilter !== 'all' || activeClassFilter !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => {
                setActiveSlotFilter('all');
                setActiveClassFilter('all');
                setSearchQuery('');
              }}
              className="text-[10px] font-mono text-amber-400 hover:text-amber-300 underline cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Augmentations Grid */}
        {filteredAugmentations.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-slate-800 rounded-xl space-y-2">
            <Cpu className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-xs text-slate-400">
              {augmentationsList.length === 0
                ? 'No cybernetic or biological augmentations installed.'
                : 'No augmentations match the current filter or search criteria.'}
            </p>
            {onOpenSelectorModal && (
              <button
                type="button"
                onClick={() => onOpenSelectorModal('augmentations', 'Augmentations Catalog', 'augmentations')}
                className="text-xs font-mono text-amber-400 hover:text-amber-300 underline cursor-pointer"
              >
                Browse Augmentations Catalog
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredAugmentations.map(aug => {
              const name = aug.name || aug.title || 'Augmentation';
              const desc = aug.description || aug.summary || '';
              const nodes = aug.nodes;
              const cp = aug.cpCost;
              const location = aug.resolvedLocation;
              const cls = aug.classification;
              const credits = aug.credits || 0;
              const itemCR = aug.itemCR || 0;

              return (
                <div
                  key={`aug_${aug.sourceIndex}`}
                  data-context-zone="folio"
                  data-context-category="augmentations"
                  data-context-subcategory="augmentations"
                  data-context-entity-id={aug.id || name}
                  data-context-entity-type="augmentation"
                  data-context-entity-title={name}
                  data-context-entity-data={JSON.stringify(getEnrichedAugmentationData(aug))}
                  className="bg-slate-950/80 border border-amber-900/40 hover:border-amber-700/70 rounded-xl p-3.5 flex flex-col justify-between transition-all group relative"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1.5 mb-1.5">
                      <FolioTooltip
                        title={name}
                        badge={location}
                        badgeColor="amber"
                        description={desc || 'Prosthetic hardware, neural cyberware, or biological graft.'}
                        cost={`${cp} CP | ${nodes} Nodes | ${credits.toLocaleString()} Ꞓ${itemCR ? ` (CR ${itemCR})` : ''}`}
                        tags={['Augmentation', location, cls, `TL ${aug.tl}`]}
                        showInfoIcon={true}
                        adminAction={isAdmin ? {
                          label: 'View / Edit Dataset',
                          onClick: () => handleOpenAugmentationDataset(aug, aug.sourceIndex)
                        } : null}
                      >
                        <h4 className="font-semibold text-xs text-slate-100 hover:text-amber-300 leading-snug cursor-help pr-1 transition-colors">
                          {name}
                        </h4>
                      </FolioTooltip>

                      <div className="flex items-center gap-1 shrink-0 flex-wrap justify-end">
                        <span className={`px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded border ${
                          cls === 'FBC'
                            ? 'bg-rose-950/80 border-rose-700/80 text-rose-300'
                            : cls === 'Invasive'
                            ? 'bg-cyan-950/80 border-cyan-700/80 text-cyan-300'
                            : 'bg-emerald-950/70 border-emerald-700/60 text-emerald-300'
                        }`}>
                          {cls}
                        </span>
                        <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-800/80 rounded">
                          {nodes} N
                        </span>
                        <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold text-amber-300 bg-amber-950/80 border border-amber-800/80 rounded">
                          {cp} CP
                        </span>
                      </div>
                    </div>

                    {/* Mandatory EUFT Cost Line */}
                    <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300/90 bg-slate-900/70 border border-slate-800/80 px-2 py-1 rounded mb-2">
                      <span>{credits > 0 ? `${credits.toLocaleString()} Ꞓ` : '0 Ꞓ (Unpriced)'}</span>
                      <span className="text-slate-400">
                        {itemCR > 0 ? `CR ${itemCR}` : `TL ${aug.tl}`}
                      </span>
                    </div>

                    {/* Location Selector */}
                    <div className="flex items-center gap-1.5 my-2">
                      <span className="text-[10px] text-slate-500 font-mono">Slot:</span>
                      <select
                        value={location}
                        onChange={e => handleUpdateLocation(aug.sourceIndex, e.target.value)}
                        className="bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-[11px] font-mono text-amber-300 focus:outline-none focus:border-amber-500 cursor-pointer"
                      >
                        {BODY_SLOT_KEYS.map(slot => (
                          <option key={slot.id} value={slot.id}>{slot.label}</option>
                        ))}
                      </select>
                    </div>

                    {desc && (
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-3 mb-2">
                        {desc}
                      </p>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-900 mt-auto">
                    {(isAdmin || Boolean(onOpenAssetModal)) && (
                      <button
                        type="button"
                        onClick={() => handleOpenAugmentationDataset(aug, aug.sourceIndex)}
                        className="text-slate-400 hover:text-amber-300 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                        title={isAdmin ? "View / Edit Augmentation Dataset (Admin)" : "Edit augmentation properties"}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemoveAugmentation(aug.sourceIndex)}
                      className="text-slate-500 hover:text-rose-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                      title="Uninstall augmentation"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(AugmentationsManager);
