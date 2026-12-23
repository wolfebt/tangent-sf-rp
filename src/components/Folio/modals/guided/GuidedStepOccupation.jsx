import React from 'react';
import { Search, Briefcase, Sparkles } from 'lucide-react';
import { SortablePillarList, formatNonBaselineTierTags } from '../../shared/SortablePillarList';
import { getRailguardConflicts, extractNameList } from './guidedCreatorUtils';

export const GuidedStepOccupation = ({ dbData, draft, occupationSearchQuery, selectedOccupationObj, setOccupationSearchQuery, stagedOccupationRecs, updateDraft }) => {
    const filteredOccupations = (dbData.occupations || []).filter(occ => {
      if (!occupationSearchQuery.trim()) return true;
      const q = occupationSearchQuery.toLowerCase().trim();
      const name = (occ.name || occ.title || occ.id || '').toLowerCase();
      const desc = (occ.description || '').toLowerCase();
      const skills = extractNameList(occ.professional_skills || occ.skills).join(' ').toLowerCase();
      const traits = extractNameList(occ.traits || occ.trait).join(' ').toLowerCase();
      const kw = (occ.keywords || '').toLowerCase();
      const negKw = (occ.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(occ.recommended_tl) ? occ.recommended_tl.join(' ') : String(occ.recommended_tl || '');
      const recMl = Array.isArray(occ.recommended_ml) ? occ.recommended_ml.join(' ') : String(occ.recommended_ml || '');
      return (
        name.includes(q) ||
        desc.includes(q) ||
        skills.includes(q) ||
        traits.includes(q) ||
        kw.includes(q) ||
        negKw.includes(q) ||
        recTl.includes(q) ||
        recMl.includes(q)
      );
    });

    return (
      <div className="space-y-4 w-full h-full flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <Briefcase className="text-cyan-400" size={22} />
              <span>Occupation &amp; Professional Career</span>
            </h3>
            <p className="text-sm text-slate-400">
              Select your career archetype to establish your professional 20 SP skill package, career perks, and operational training.
            </p>
          </div>

          {/* Search bar + AI Fast-Fill */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {Array.isArray(stagedOccupationRecs) && stagedOccupationRecs.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const top = stagedOccupationRecs[0]?.item || stagedOccupationRecs[0];
                  const topName = top?.name || top?.title || top?.id;
                  if (topName) updateDraft('char-occu', topName);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
                title="Fast-fill with top BASTION-recommended occupation"
              >
                <Sparkles size={13} className="text-cyan-400" />
                <span>AI Fast-Fill Step</span>
              </button>
            )}
            <div className="relative flex-1 sm:w-80">
            <input
              type="text"
              value={occupationSearchQuery}
              onChange={e => setOccupationSearchQuery(e.target.value)}
              placeholder="Search careers by name, skills, or TL/ML..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
            />
            <Search size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
            {occupationSearchQuery && (
              <button
                onClick={() => setOccupationSearchQuery('')}
                className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
              >✕</button>
            )}
            </div>
          </div>
        </div>

        {/* Sortable Occupations List */}
        <SortablePillarList
          caption="Occupations & Professional Careers"
          items={filteredOccupations}
          getRowKey={(occ) => occ.id || occ.name || occ.title}
          isRowSelected={(occ) => draft['char-occu'] === (occ.name || occ.title || occ.id)}
          onSelectRow={(occ) => updateDraft('char-occu', occ.name || occ.title || occ.id)}
          maxHeightClass="max-h-[300px]"
          accentTheme="sky"
          emptyMessage="No matching careers found."
          columns={[
            {
              key: 'name',
              label: 'Occupation',
              sortValue: (occ) => occ.name || occ.title || '',
              render: (occ, isSelected) => {
                const name = occ.name || occ.title || occ.id;
                const railguardConflicts = getRailguardConflicts(occ.negative_keywords, draft);
                return (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={isSelected ? 'text-sky-300 font-bold' : 'text-slate-100 font-semibold'}>
                      {name}
                    </span>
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
              key: 'skills',
              label: 'Core Skills',
              sortValue: (occ) => extractNameList(occ.professional_skills || occ.skills).join(', '),
              render: (occ) => {
                const skillsList = extractNameList(occ.professional_skills || occ.skills);
                return (
                  <span className="text-[11px] text-slate-300">
                    {skillsList.slice(0, 4).join(', ')}
                    {skillsList.length > 4 ? ` +${skillsList.length - 4}` : ''}
                  </span>
                );
              }
            },
            {
              key: 'tier',
              label: 'Tier',
              sortValue: (occ) => {
                const { tl, ml } = formatNonBaselineTierTags(occ);
                return `${tl ?? 3}-${ml ?? 3}`;
              },
              render: (occ) => {
                const { tags } = formatNonBaselineTierTags(occ);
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
              key: 'synergy',
              label: 'Synergy',
              type: 'number',
              align: 'right',
              sortValue: (occ) => {
                const name = (occ.name || occ.title || occ.id || '').toLowerCase();
                const rec = (stagedOccupationRecs || []).find(r =>
                  (r.occupation?.name || r.occupation?.id || r.name || r.id || '').toLowerCase() === name
                );
                return rec ? rec.score : 0;
              },
              render: (occ) => {
                const name = (occ.name || occ.title || occ.id || '').toLowerCase();
                const rec = (stagedOccupationRecs || []).find(r =>
                  (r.occupation?.name || r.occupation?.id || r.name || r.id || '').toLowerCase() === name
                );
                return rec ? (
                  <span className="text-[10px] font-mono text-sky-300 font-bold">{rec.score} pts</span>
                ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
              }
            }
          ]}
        />

        {/* Selected Occupation Inspector */}
        {selectedOccupationObj && (() => {
          const occ = selectedOccupationObj;
          const skillsList = extractNameList(occ.professional_skills || occ.skills);
          const traitsList = extractNameList(occ.traits || occ.trait);
          const { tags: tierTags } = formatNonBaselineTierTags(occ);
          return (
            <div className="p-3.5 rounded-xl border border-sky-500/40 bg-slate-900/80 space-y-2 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Briefcase size={15} className="text-sky-400" />
                  <span className="font-bold text-sm text-sky-300">{occ.name || occ.title}</span>
                  {tierTags.map(tag => (
                    <span key={tag.axis} className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold bg-slate-950 text-sky-300 border border-sky-500/40">
                      {tag.axis}{tag.value}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-mono font-bold text-sky-400">20 SP • 2 Traits</span>
              </div>
              {occ.description && <p className="text-xs text-slate-300">{occ.description}</p>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="text-slate-300">
                  <span className="text-slate-500 uppercase text-[10px]">Skills: </span>
                  {skillsList.join(', ') || '—'}
                </div>
                <div className="text-slate-300">
                  <span className="text-slate-500 uppercase text-[10px]">Traits: </span>
                  {traitsList.join(', ') || '—'}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Optional Background Occupation (via Background Trait) */}
        <div className="bg-slate-900/60 border border-sky-900/50 p-3.5 rounded-xl space-y-2 shrink-0">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs font-bold text-sky-300 block uppercase tracking-wider">
                Optional Background Occupation (via Background Trait)
              </span>
              <span className="text-[10px] text-slate-400">
                The Background trait enables selecting training from another profession, expanding trait options from that background.
              </span>
            </div>
            {draft['char-secondary-occu'] && (
              <button
                type="button"
                onClick={() => updateDraft('char-secondary-occu', '')}
                className="text-[10px] text-slate-400 hover:text-red-400 uppercase font-mono cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <select
            value={draft['char-secondary-occu'] || ''}
            onChange={e => updateDraft('char-secondary-occu', e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 focus:border-sky-400 rounded-lg p-2 text-xs text-slate-200 outline-none font-mono"
          >
            <option value="">-- No Background Occupation --</option>
            {dbData.occupations
              .filter(oc => (oc.name || oc.title || oc.id) !== draft['char-occu'])
              .map(oc => {
                const name = oc.name || oc.title || oc.id;
                return (
                  <option key={oc.id || name} value={name}>
                    + {name}
                  </option>
                );
              })}
          </select>
        </div>
      </div>
    );
  };

export default GuidedStepOccupation;
