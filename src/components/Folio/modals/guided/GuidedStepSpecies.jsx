import React from 'react';
import { Search, Dna, Sparkles } from 'lucide-react';
import { SPECIES_LINEAGES, resolveSpeciesLineageName, doesSpeciesMatchLineage } from '../../../../data/speciesData';
import { SortablePillarList, formatNonBaselineTierTags } from '../../shared/SortablePillarList';
import { formatSpeciesTrait, getInherentSpeciesTraits } from '../../../../utils/speciesDisplayUtils';
import { normalizeChipList, getResonantKeywords, getRailguardConflicts } from './guidedCreatorUtils';

export const GuidedStepSpecies = ({ dbData, draft, selectedSpeciesObj, setSpeciesLineageFilter, setSpeciesSearchQuery, speciesLineageFilter, speciesSearchQuery, stagedSpeciesRecs, updateDraft }) => {
    const activeLineages = Array.isArray(dbData?.species_lineage) && dbData.species_lineage.length > 0
      ? dbData.species_lineage
      : SPECIES_LINEAGES;
    const filteredSpecies = (dbData.species || []).filter(sp => {
      const resolvedParent = resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species || '';
      const parentName = resolvedParent.toLowerCase();
      const name = (sp.name || '').toLowerCase();
      const title = (sp.title || '').toLowerCase();
      const desc = (sp.description || '').toLowerCase();
      const homeworld = (sp.homeworld || '').toLowerCase();
      const kw = (sp.keywords || '').toLowerCase();
      const negKw = (sp.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(sp.recommended_tl) ? sp.recommended_tl.join(' ') : String(sp.recommended_tl || '');
      const recMl = Array.isArray(sp.recommended_ml) ? sp.recommended_ml.join(' ') : String(sp.recommended_ml || '');

      // Lineage filter
      if (speciesLineageFilter !== 'All') {
        if (!doesSpeciesMatchLineage(sp, speciesLineageFilter, activeLineages)) return false;
      }

      // Search query across name, description, lineage, homeworld, keywords, and railguards
      if (speciesSearchQuery.trim()) {
        const q = speciesSearchQuery.toLowerCase().trim();
        return (
          name.includes(q) ||
          title.includes(q) ||
          desc.includes(q) ||
          parentName.includes(q) ||
          homeworld.includes(q) ||
          kw.includes(q) ||
          negKw.includes(q) ||
          recTl.includes(q) ||
          recMl.includes(q)
        );
      }

      return true;
    });

    return (
      <div className="space-y-4 w-full h-full flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Dna className="text-cyan-400" size={22} />
              <span>Species &amp; Transhuman Lineages</span>
            </h3>
            <p className="text-sm text-slate-400">
              Select your persona's species to establish inherent traits, attribute modifiers, setting compatibility, and biology.
            </p>
          </div>

          {/* Search bar + AI Fast-Fill */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {Array.isArray(stagedSpeciesRecs) && stagedSpeciesRecs.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const top = stagedSpeciesRecs[0]?.item || stagedSpeciesRecs[0];
                  const topName = top?.name || top?.title || top?.id;
                  if (topName) updateDraft('char-species', topName);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
                title="Fast-fill with top BASTION-recommended species"
              >
                <Sparkles size={13} className="text-cyan-400" />
                <span>AI Fast-Fill Step</span>
              </button>
            )}
            <div className="relative flex-1 sm:w-72">
            <input
              type="text"
              value={speciesSearchQuery}
              onChange={e => setSpeciesSearchQuery(e.target.value)}
              placeholder="Search by name, TL/ML, keywords, or railguards..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
            />
            <Search size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
            {speciesSearchQuery && (
              <button
                onClick={() => setSpeciesSearchQuery('')}
                className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
              >✕</button>
            )}
            </div>
          </div>
        </div>

        {/* Lineage Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950/80 p-2 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setSpeciesLineageFilter('All')}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
              speciesLineageFilter === 'All'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All ({(dbData.species || []).length})
          </button>
          {activeLineages.map(lin => {
            const count = (dbData.species || []).filter(s => doesSpeciesMatchLineage(s, lin, activeLineages)).length;
            const pillLabel = lin.name;
            return (
              <button
                key={lin.id}
                type="button"
                onClick={() => setSpeciesLineageFilter(lin.name)}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  speciesLineageFilter === lin.name
                    ? 'bg-purple-600 text-white font-bold shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
                title={lin.description}
              >
                <span>{pillLabel}</span>
                {count > 0 && (
                  <span className="text-[10px] px-1 py-0.2 rounded font-mono bg-slate-800 text-slate-400">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sortable Species List */}
        <SortablePillarList
          caption="Species & Transhuman Lineages"
          items={filteredSpecies}
          getRowKey={(sp) => sp.id || sp.name}
          isRowSelected={(sp) => draft['char-species'] === sp.name || draft['char-species'] === sp.title || draft['char-species'] === sp.id}
          onSelectRow={(sp) => {
            updateDraft('char-species', sp.name || sp.title || sp.id);
          }}
          maxHeightClass="max-h-[300px]"
          accentTheme="cyan"
          emptyMessage="No matching species found."
          columns={[
            {
              key: 'name',
              label: 'Species',
              sortValue: (sp) => sp.name || sp.title || '',
              render: (sp, isSelected) => {
                const railguardConflicts = getRailguardConflicts(sp.negative_keywords, draft);
                return (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={isSelected ? 'text-cyan-300 font-bold' : 'text-white font-semibold'}>{sp.name}</span>
                    {railguardConflicts.length > 0 && (
                      <span className="text-[9px] px-1 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-500/50 font-mono">
                        ⚠️ Clash
                      </span>
                    )}
                  </div>
                );
              }
            },
            {
              key: 'lineage',
              label: 'Lineage',
              sortValue: (sp) => resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species || '',
              render: (sp) => (
                <span className="text-[10px] text-purple-300 font-mono">
                  {resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species || '—'}
                </span>
              )
            },
            {
              key: 'cp_cost',
              label: 'Cost',
              type: 'number',
              align: 'right',
              sortValue: (sp) => parseInt(sp.cp_cost ?? sp.cp ?? 10, 10) || 0,
              render: (sp) => (
                <span className="text-[11px] font-mono font-bold text-amber-400">
                  {parseInt(sp.cp_cost ?? sp.cp ?? 10, 10)} CP
                </span>
              )
            },
            {
              key: 'tier',
              label: 'Tier',
              sortValue: (sp) => {
                const { tl, ml } = formatNonBaselineTierTags(sp);
                return `${tl ?? 3}-${ml ?? 3}`;
              },
              render: (sp) => {
                const { tags } = formatNonBaselineTierTags(sp);
                if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                return (
                  <div className="flex flex-wrap gap-1">
                    {tags.map(tag => (
                      <span
                        key={tag.axis}
                        className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border ${
                          tag.axis === 'TL'
                            ? 'bg-cyan-950/90 text-cyan-300 border-cyan-500/40'
                            : 'bg-purple-950/90 text-purple-300 border-purple-500/40'
                        }`}
                      >
                        {tag.axis}{tag.value}
                      </span>
                    ))}
                  </div>
                );
              }
            },
            {
              key: 'modifiers',
              label: 'Inherent Attrs',
              sortable: false,
              render: (sp) => {
                const mods = Array.isArray(sp.inherent_attribute_modifiers) ? sp.inherent_attribute_modifiers : [];
                if (mods.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                return (
                  <div className="flex flex-wrap gap-1">
                    {mods.slice(0, 3).map((m, idx) => {
                      const aName = typeof m === 'object' ? (m.attribute || m.name) : String(m);
                      const aVal = typeof m === 'object' ? (m.bonus ?? m.value ?? 1) : 1;
                      return (
                        <span key={idx} className="text-[9px] px-1 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-mono">
                          {aName} {aVal >= 0 ? `+${aVal}` : aVal}
                        </span>
                      );
                    })}
                  </div>
                );
              }
            },
            {
              key: 'synergy',
              label: 'Synergy',
              type: 'number',
              align: 'right',
              sortValue: (sp) => {
                const rec = (stagedSpeciesRecs || []).find(r =>
                  (r.species?.name || r.species?.id || r.name || r.id || '').toLowerCase() === (sp.name || sp.id || '').toLowerCase()
                );
                return rec ? rec.score : 0;
              },
              render: (sp) => {
                const rec = (stagedSpeciesRecs || []).find(r =>
                  (r.species?.name || r.species?.id || r.name || r.id || '').toLowerCase() === (sp.name || sp.id || '').toLowerCase()
                );
                return rec ? (
                  <span className="text-[10px] font-mono text-cyan-300 font-bold">{rec.score} pts</span>
                ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
              }
            }
          ]}
        />

        {/* Compact Selected Species Inspector */}
        {selectedSpeciesObj && (() => {
          const sp = selectedSpeciesObj;
          const bpCost = parseInt(sp.cp_cost ?? sp.cp ?? 10, 10);
          const inherentMods = Array.isArray(sp.inherent_attribute_modifiers) ? sp.inherent_attribute_modifiers : [];
          const inherentFeats = getInherentSpeciesTraits(sp);
          const { tags: tierTags } = formatNonBaselineTierTags(sp);
          const resonantKeywords = getResonantKeywords(sp.keywords, draft);
          const railguardConflicts = getRailguardConflicts(sp.negative_keywords, draft);
          const allKeywords = normalizeChipList(sp.keywords);
          const allNegativeKeywords = normalizeChipList(sp.negative_keywords);
          return (
            <div className="p-3.5 rounded-xl border border-cyan-500/40 bg-slate-900/80 space-y-2 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-sm text-cyan-300">{sp.name}</span>
                  {sp.parent_species && (
                    <span className="text-[10px] text-purple-300 font-mono">
                      🧬 {resolveSpeciesLineageName(sp, activeLineages) || sp.parent_species}
                    </span>
                  )}
                  {tierTags.map(tag => (
                    <span key={tag.axis} className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-slate-950 text-cyan-300 border border-cyan-500/40">
                      {tag.axis}{tag.value}
                    </span>
                  ))}
                  {sp.homeworld && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-950/80 text-blue-300 border border-blue-500/30 font-mono">
                      🪐 {sp.homeworld.split('(')[0].trim()}
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono font-bold text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-amber-500/30">
                  {bpCost} CP
                </span>
              </div>
              <p className="text-xs text-slate-300">{sp.description || 'Canonical species baseline.'}</p>
              <div className="flex flex-wrap gap-1.5">
                {inherentMods.map((m, i) => {
                  const aName = typeof m === 'object' ? (m.attribute || m.name) : String(m);
                  const aVal = typeof m === 'object' ? (m.bonus ?? m.value ?? 1) : 1;
                  return (
                    <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 font-mono font-bold">
                      {aName} {aVal >= 0 ? `+${aVal}` : aVal}
                    </span>
                  );
                })}
                {sp.stigma && sp.stigma !== 'None' && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/30 font-mono">
                    ⚠️ {sp.stigma}
                  </span>
                )}
                {inherentFeats.slice(0, 4).map((f, i) => (
                  <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-700 font-mono">
                    {formatSpeciesTrait(f, sp).label}
                  </span>
                ))}
              </div>
              {(allKeywords.length > 0 || allNegativeKeywords.length > 0) && (
                <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-800/70">
                  {allKeywords.slice(0, 4).map((kw, i) => (
                    <span key={i} className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                      resonantKeywords.some(rk => rk.toLowerCase() === kw.toLowerCase())
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/60 font-bold'
                        : 'bg-slate-950 text-slate-400 border border-slate-800'
                    }`}>+{kw}</span>
                  ))}
                  {allNegativeKeywords.slice(0, 3).map((nk, i) => (
                    <span key={i} className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                      railguardConflicts.some(rc => rc.toLowerCase() === nk.toLowerCase())
                        ? 'bg-red-950 text-red-300 border border-red-500 font-bold'
                        : 'bg-slate-950 text-rose-400/80 border border-rose-900/40'
                    }`}>⚠️ {nk}</span>
                  ))}
                </div>
              )}
            </div>
          );
        })()}
      </div>
    );
  };

export default GuidedStepSpecies;
