import React from 'react';
import { AlertTriangle, Edit3, Trash2 } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';
import { getEnrichedHindranceData } from '../../../../data/speciesDisadvantagesData';

export const FeaturesHindrancesPanel = ({
  hindrancesList,
  totalHindrancesRefund,
  isAdmin,
  onOpenAssetModal,
  onOpenSelectorModal,
  handleOpenHindranceDataset,
  handleRemoveHindrance
}) => (
  <div className="bg-slate-900/80 border border-rose-900/50 rounded-xl p-5 shadow-lg space-y-5">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-rose-950 pb-3 gap-2">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-rose-400 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <span>Hindrances &amp; Disadvantages</span>
        </h3>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Persona handicaps, social debts, and physiological flaws that yield Creation Point (CP) refunds.
        </p>
      </div>
      <div className="flex items-center gap-2 font-mono text-xs">
        <span className="px-2.5 py-1 bg-rose-950/80 border border-rose-800 text-rose-300 font-bold rounded">
          {hindrancesList.length} Hindrances
        </span>
        <span className="px-2.5 py-1 bg-emerald-950/80 border border-emerald-800 text-emerald-300 font-bold rounded">
          -{totalHindrancesRefund} CP Refund
        </span>
      </div>
    </div>

    {hindrancesList.length === 0 ? (
      <div className="text-xs text-slate-500 italic py-6 text-center border border-dashed border-slate-800 rounded-lg">
        No hindrances selected. Taking hindrances grants bonus Creation Points (CP) to invest into attributes, skills, and features.
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {hindrancesList.map((item) => {
          const enrichedHindrance = getEnrichedHindranceData(item);
          const name = enrichedHindrance.name || (typeof item === 'object' ? (item.name || item.title) : item);
          const refundCp = enrichedHindrance.cp !== undefined ? enrichedHindrance.cp : (typeof item === 'object' && item.cp !== undefined ? item.cp : 3);
          const desc = enrichedHindrance.description || (typeof item === 'object' ? (item.description || item.summary || '') : '');
          const hindMechanic = enrichedHindrance.mechanics || enrichedHindrance.mechanic || (typeof item === 'object' ? (item.mechanic || item.mechanics || '') : '');
          const notes = enrichedHindrance.notes || (typeof item === 'object' ? (item.notes || item.note) : '');

          return (
            <div
              key={item.originalIndex}
              data-context-zone="folio"
              data-context-category="disadvantages"
              data-context-subcategory="hindrances"
              data-context-entity-id={enrichedHindrance.id || name}
              data-context-entity-type="hindrance"
              data-context-entity-title={name}
              data-context-entity-data={JSON.stringify(enrichedHindrance)}
              className="group relative flex flex-col justify-between gap-1.5 p-2.5 bg-slate-950/80 border border-slate-800 hover:border-rose-800/70 hover:bg-slate-900/90 rounded-xl transition-all shadow-sm"
            >
              {/* Line 1: Complete Name + Tooltip Info */}
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  <FolioTooltip
                    title={name}
                    badge={`Hindrance • -${refundCp} CP`}
                    badgeColor="rose"
                    description={desc || 'No description provided.'}
                    cost={`-${refundCp} CP Refund`}
                    modifiers={hindMechanic ? [{ label: 'Mechanic', value: hindMechanic }] : []}
                    rules={enrichedHindrance.rules || (typeof item === 'object' ? (item.rules || item.rule) : undefined)}
                    notes={notes}
                    showInfoIcon={true}
                    adminAction={(isAdmin || Boolean(onOpenAssetModal)) ? {
                      label: 'View / Edit Dataset',
                      onClick: () => handleOpenHindranceDataset(item, item.sourceIndex ?? item.originalIndex)
                    } : null}
                  >
                    <span className="text-xs font-semibold text-slate-100 hover:text-rose-300 transition-colors">
                      {name}
                    </span>
                  </FolioTooltip>
                </div>
              </div>

              {/* Line 2: Notes / Mechanic & Controls */}
              <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                  {hindMechanic ? (
                    <span className="text-[10px] font-mono text-rose-300/80 truncate" title={hindMechanic}>
                      {hindMechanic}
                    </span>
                  ) : notes ? (
                    <span className="text-[10.5px] font-sans text-slate-400 italic truncate" title={notes}>
                      {notes}
                    </span>
                  ) : (
                    <span className="text-[9.5px] font-mono text-slate-500 uppercase">
                      Hindrance
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold text-emerald-400 bg-slate-900 border border-slate-800 rounded">
                    -{refundCp} CP
                  </span>

                  {(isAdmin || Boolean(onOpenAssetModal)) && (
                    <button
                      type="button"
                      onClick={() => handleOpenHindranceDataset(item, item.sourceIndex ?? item.originalIndex)}
                      className="text-slate-400 hover:text-cyan-300 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                      title="View / Edit Hindrance Dataset"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveHindrance(item)}
                    className="text-slate-500 hover:text-red-400 text-xs p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
                    title="Remove hindrance"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    )}

    {onOpenSelectorModal && (
      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={() => onOpenSelectorModal('disadvantages', 'Hindrances Catalog', 'disadvantages')}
          className="py-2 px-6 bg-rose-950/80 hover:bg-rose-900 border border-rose-700/80 text-rose-300 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <span>+ Add Hindrance (Browse Catalog)</span>
        </button>
      </div>
    )}
  </div>
);

export default FeaturesHindrancesPanel;
