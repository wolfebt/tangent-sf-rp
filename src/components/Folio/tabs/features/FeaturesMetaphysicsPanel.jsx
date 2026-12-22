import React from 'react';
import { Zap, Check, Plus, Search, Sparkles, Edit3, Trash2 } from 'lucide-react';
import FolioTooltip from '../../shared/FolioTooltip';
import { METAPHYSICAL_DISCIPLINES } from '../../../../data/skillsData';
import { getEnrichedInvocationData } from '../../../../data/invocationsData';

export const FeaturesMetaphysicsPanel = ({
  disciplines = METAPHYSICAL_DISCIPLINES,
  metaInnerTab,
  setMetaInnerTab,
  awakenedList,
  characterPowers,
  isDisciplineAwakened,
  invocationsByDiscipline,
  handleToggleAwakenedDiscipline,
  metaTypeFilter,
  setMetaTypeFilter,
  learnedInvocations,
  characterSpecialAbilities,
  metaSearchQuery,
  setMetaSearchQuery,
  onOpenSelectorModal,
  onOpenMetaphysicsModal,
  filteredCharacterPowers,
  isAdmin,
  handleOpenInvocationDataset,
  handleOpenFeatureDataset,
  handleUpdateInvocationRank,
  handleDeleteItem
}) => (
  <div className="bg-slate-900/80 border border-purple-900/60 rounded-xl p-5 shadow-lg space-y-5">
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-purple-950 pb-3 gap-2">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-purple-400 flex items-center gap-2">
          <Zap className="w-4 h-4 text-purple-400" />
          <span>Metaphysics &amp; Awakened Disciplines</span>
        </h3>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Awakening a discipline costs 3 CP, unlocking the discipline and its paired skills. Attune is unlocked with your first awakening.
        </p>
      </div>
    </div>

    {/* Inner Tabs: Disciplines vs Invocations */}
    <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 p-1.5 rounded-xl border border-purple-950/80">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setMetaInnerTab('disciplines')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
            metaInnerTab === 'disciplines'
              ? 'bg-purple-950 text-purple-200 border border-purple-500/70 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <span>🔮</span>
          <span>Awakened Disciplines ({awakenedList.length}/6)</span>
        </button>

        <button
          type="button"
          onClick={() => setMetaInnerTab('invocations')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
            metaInnerTab === 'invocations'
              ? 'bg-purple-950 text-purple-200 border border-purple-500/70 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <span>📜</span>
          <span>Invocations &amp; Special Abilities ({characterPowers.length})</span>
        </button>
      </div>
    </div>

    {/* TAB 1: Disciplines */}
    {metaInnerTab === 'disciplines' && (
      <div className="space-y-2.5">
        {disciplines.map((disc) => {
          const isAwakened = isDisciplineAwakened(disc.name);
          const pairedSkillNames = disc.skills.map(s => s.name).join(', ');
          const cardInvocations = invocationsByDiscipline[disc.name.toLowerCase()] || [];

          return (
            <div
              key={disc.id}
              className={`rounded-xl p-3 sm:p-4 border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 ${
                isAwakened
                  ? 'bg-purple-950/30 border-purple-500/60 shadow-sm ring-1 ring-purple-500/30'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3 min-w-[260px] lg:max-w-xs xl:max-w-sm">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl border shrink-0 ${
                  isAwakened ? 'bg-purple-950/90 border-purple-500/50 text-purple-200 shadow-inner' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}>
                  {disc.icon}
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-xs text-slate-100 uppercase tracking-wide">
                      {disc.name}
                    </h4>
                    <span className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase ${
                      isAwakened ? 'bg-purple-900 border border-purple-400 text-purple-100' : 'bg-slate-900 border border-slate-800 text-slate-500'
                    }`}>
                      {isAwakened ? '✨ Awakened' : '🔒 Dormant'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
                    {disc.description}
                  </p>
                </div>
              </div>

              <div className="flex-1 flex flex-wrap sm:flex-nowrap items-center gap-2 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                <div className="flex-1 min-w-[130px] p-1.5 rounded-lg bg-slate-950/70 text-[10.5px] font-mono">
                  <span className="text-slate-400 block text-[9.5px] uppercase font-bold text-cyan-400/90 mb-0.5">
                    Paired Skills:
                  </span>
                  <span className={isAwakened ? 'text-purple-200 font-bold' : 'text-slate-400'}>
                    {pairedSkillNames}
                  </span>
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/70 border border-slate-800">
                  <span className="text-[10.5px] font-mono text-slate-400">
                    Invocations: <strong className="text-purple-300">{cardInvocations.length}</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-2 lg:pt-0">
                <span className="text-[11px] font-mono text-slate-400">
                  Cost: <strong className="text-amber-300">3 CP</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleAwakenedDiscipline(disc)}
                  className={`py-1.5 px-3.5 rounded-lg text-xs font-mono font-bold uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                    isAwakened
                      ? 'bg-purple-900/80 hover:bg-red-950 border border-purple-500 hover:border-red-600 text-purple-100 hover:text-red-200'
                      : 'bg-purple-950 hover:bg-purple-900 border border-purple-700 text-purple-300'
                  }`}
                >
                  {isAwakened ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Awakened (3 CP)</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 text-purple-400" />
                      <span>Awaken (3 CP)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    )}

    {/* TAB 2: Invocations & Powers */}
    {metaInnerTab === 'invocations' && (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMetaTypeFilter('all')}
              className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                metaTypeFilter === 'all' ? 'bg-purple-950 text-purple-200 border border-purple-500/60' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Powers ({characterPowers.length})
            </button>
            <button
              type="button"
              onClick={() => setMetaTypeFilter('invocations')}
              className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                metaTypeFilter === 'invocations' ? 'bg-purple-950 text-purple-200 border border-purple-500/60' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Invocations ({learnedInvocations.length})
            </button>
            <button
              type="button"
              onClick={() => setMetaTypeFilter('special_abilities')}
              className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                metaTypeFilter === 'special_abilities' ? 'bg-cyan-950 text-cyan-200 border border-cyan-500/60' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Special Abilities ({characterSpecialAbilities.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-40 sm:w-48">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={metaSearchQuery}
                onChange={(e) => setMetaSearchQuery(e.target.value)}
                placeholder="Search powers..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-200 placeholder-slate-500 outline-none"
              />
            </div>

            {onOpenSelectorModal && (
              <>
                <button
                  type="button"
                  onClick={() => onOpenSelectorModal('invocations', 'Omnicortex Invocations Catalog', 'invocations')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-purple-950/90 hover:bg-purple-900 border border-purple-600/80 text-purple-200 flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
                  title="Browse and learn Invocations from the Omnicortex database"
                >
                  <Plus className="w-3.5 h-3.5 text-purple-300" />
                  <span>Select Invocations</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSelectorModal('special_abilities', 'Special Abilities Catalog', 'special_abilities')}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-cyan-950/90 hover:bg-cyan-900 border border-cyan-600/80 text-cyan-200 flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
                  title="Browse and add Special Abilities from the database"
                >
                  <Plus className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Select Abilities</span>
                </button>
              </>
            )}

            {onOpenMetaphysicsModal && (
              <button
                type="button"
                onClick={() => onOpenMetaphysicsModal()}
                className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-amber-950/90 hover:bg-amber-900 border border-amber-600/80 text-amber-200 flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
                title="Build custom Invocations or Special Abilities with the Metaphysics Manage Modal"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Manage / Build Power</span>
              </button>
            )}
          </div>
        </div>

        {filteredCharacterPowers.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-slate-800 rounded-xl text-xs text-slate-500">
            No invocations or special abilities match the active filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCharacterPowers.map((power, pIdx) => {
              const isInv = power.powerType === 'invocation';
              const invRank = Math.min(10, Math.max(1, parseInt(power.rank || 1, 10)));
              const discName = power.discipline || 'Metaphysics';
              const powerName = power.name || (isInv ? 'Invocation' : 'Special Ability');

              return (
                <div
                  key={power.id || `${power.powerType}_${pIdx}`}
                  data-context-zone="folio"
                  data-context-category={isInv ? 'invocations' : 'features'}
                  data-context-subcategory={isInv ? 'invocations' : (power.discipline || 'metaphysics')}
                  data-context-entity-id={power.id || power.name}
                  data-context-entity-type={isInv ? 'invocation' : 'feature'}
                  data-context-entity-title={powerName}
                  data-context-entity-data={JSON.stringify(isInv ? getEnrichedInvocationData(power) : power)}
                  className="group relative flex flex-col justify-between gap-1.5 p-2.5 rounded-xl bg-slate-950/80 border border-purple-900/40 hover:border-purple-600/70 hover:bg-slate-900/90 transition-all shadow-sm"
                >
                  {/* Line 1: Complete Name + Tooltip Info */}
                  <div className="flex items-center justify-between gap-2 min-w-0">
                    <FolioTooltip
                      title={powerName}
                      badge={isInv ? `Invocation • Lvl ${invRank}` : 'Metaphysics Ability'}
                      badgeColor={isInv ? 'purple' : 'cyan'}
                      description={power.description || power.body || 'No description provided.'}
                      cost={isInv ? '1 CP (Skill Spec)' : `${power.cp || 5} CP`}
                      modifiers={discName ? [{ label: 'Discipline', value: discName }] : []}
                      rules={power.rules || power.rule}
                      notes={power.notes || power.effect}
                      showInfoIcon={true}
                      adminAction={isAdmin ? {
                        label: isInv ? 'View / Edit Invocation Dataset' : 'View / Edit Dataset',
                        onClick: () => {
                          if (isInv) {
                            handleOpenInvocationDataset(power, power.sourceIndex);
                          } else {
                            handleOpenFeatureDataset(power, power.sourceIndex);
                          }
                        }
                      } : null}
                    >
                      <h4 className="font-bold text-xs text-slate-100 group-hover:text-purple-300 transition-colors">
                        {powerName}
                      </h4>
                    </FolioTooltip>
                  </div>

                  {/* Line 2: Discipline / Notes & Controls */}
                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-900 text-xs">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1 overflow-hidden">
                      <span className={`shrink-0 px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded border ${
                        isInv ? 'bg-purple-950 text-purple-300 border-purple-800' : 'bg-cyan-950 text-cyan-300 border-cyan-800'
                      }`}>
                        {isInv ? `Lvl ${invRank}` : 'Ability'}
                      </span>
                      <span className="shrink-0 text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800">
                        {discName}
                      </span>
                      {power.notes && (
                        <span className="text-[10.5px] font-sans text-slate-400 italic truncate" title={power.notes}>
                          {power.notes}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isInv ? (
                        <div className="flex items-center gap-1 font-mono text-xs bg-slate-900/80 border border-slate-800 rounded px-1.5 py-0.5">
                          <span className="text-[9px] text-slate-400 mr-0.5">Lvl</span>
                          <button
                            type="button"
                            onClick={() => handleUpdateInvocationRank(power.sourceIndex, invRank - 1)}
                            className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-bold text-amber-300 px-1 text-xs">{invRank}</span>
                          <button
                            type="button"
                            onClick={() => handleUpdateInvocationRank(power.sourceIndex, invRank + 1)}
                            className="w-4 h-4 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 font-bold">
                          {power.cp || 5} CP
                        </span>
                      )}

                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => {
                            if (isInv) handleOpenInvocationDataset(power, power.sourceIndex);
                            else handleOpenFeatureDataset(power, power.sourceIndex);
                          }}
                          className="p-1 text-slate-400 hover:text-cyan-300 rounded transition-colors cursor-pointer"
                          title={isInv ? 'View / Edit Invocation Dataset' : 'View / Edit Dataset'}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          if (isInv) handleDeleteItem('invocations', power.sourceIndex);
                          else handleDeleteItem('special_abilities', power.sourceIndex);
                        }}
                        className="p-1 text-slate-500 hover:text-red-400 rounded transition-colors cursor-pointer"
                        title="Remove power"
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
      </div>
    )}
  </div>
);

export default FeaturesMetaphysicsPanel;
