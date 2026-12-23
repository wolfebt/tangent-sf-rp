import React from 'react';
import { Search, Shield, BookOpen, Sparkles } from 'lucide-react';
import { SortablePillarList, formatNonBaselineTierTags } from '../../shared/SortablePillarList';
import { extractNameList } from './guidedCreatorUtils';

export const GuidedStepOriginFaction = ({ dbData, draft, factionSearchQuery, originSearchQuery, selectedFactionObj, selectedOriginObj, setFactionSearchQuery, setOriginSearchQuery, stagedFactionRecs, stagedOriginRecs, updateDraft }) => {
    // Filter Origins by search query
    const filteredOrigins = (dbData.origins || []).filter(org => {
      if (!originSearchQuery.trim()) return true;
      const q = originSearchQuery.toLowerCase().trim();
      const name = (org.name || org.title || org.id || '').toLowerCase();
      const desc = (org.description || '').toLowerCase();
      const skills = extractNameList(org.society_skills).join(' ').toLowerCase();
      const traits = extractNameList(org.traits || org.trait).join(' ').toLowerCase();
      const kw = (org.keywords || '').toLowerCase();
      const negKw = (org.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(org.recommended_tl) ? org.recommended_tl.join(' ') : String(org.recommended_tl || '');
      const recMl = Array.isArray(org.recommended_ml) ? org.recommended_ml.join(' ') : String(org.recommended_ml || '');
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

    // Filter Factions by search query
    const filteredFactions = (dbData.factions || []).filter(fac => {
      if (!factionSearchQuery.trim()) return true;
      const q = factionSearchQuery.toLowerCase().trim();
      const name = (fac.name || fac.title || fac.id || '').toLowerCase();
      const desc = (fac.description || '').toLowerCase();
      const skills = extractNameList(fac.skill_package || fac.skills).join(' ').toLowerCase();
      const feats = extractNameList(fac.features || fac.bonus_features || fac.benefits).join(' ').toLowerCase();
      const kw = (fac.keywords || '').toLowerCase();
      const negKw = (fac.negative_keywords || '').toLowerCase();
      const recTl = Array.isArray(fac.recommended_tl) ? fac.recommended_tl.join(' ') : String(fac.recommended_tl || '');
      const recMl = Array.isArray(fac.recommended_ml) ? fac.recommended_ml.join(' ') : String(fac.recommended_ml || '');
      return (
        name.includes(q) ||
        desc.includes(q) ||
        skills.includes(q) ||
        feats.includes(q) ||
        kw.includes(q) ||
        negKw.includes(q) ||
        recTl.includes(q) ||
        recMl.includes(q)
      );
    });

    return (
      <div className="space-y-5 w-full h-full flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-cyan-400">Origin &amp; Faction</h3>
            <p className="text-sm text-slate-400">
              Choose your homeworld origin and faction allegiance. Your chosen origin grants 20 SP for society skills and 2 bonus features/traits reflecting your upbringing environment, while your faction grants a 20 SP skill package and 2 organizational benefits.
            </p>
          </div>
          {((Array.isArray(stagedOriginRecs) && stagedOriginRecs.length > 0) ||
            (Array.isArray(stagedFactionRecs) && stagedFactionRecs.length > 0)) && (
            <button
              type="button"
              onClick={() => {
                const topOrigin = stagedOriginRecs?.[0]?.item || stagedOriginRecs?.[0];
                const topFaction = stagedFactionRecs?.[0]?.item || stagedFactionRecs?.[0];
                const oName = topOrigin?.name || topOrigin?.title || topOrigin?.id;
                const fName = topFaction?.name || topFaction?.title || topFaction?.id;
                if (oName) updateDraft('char-origin', oName);
                if (fName) updateDraft('char-faction', fName);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-200 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors shrink-0"
              title="Fast-fill with top BASTION-recommended origin and faction"
            >
              <Sparkles size={13} className="text-cyan-400" />
              <span>AI Fast-Fill Step</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          {/* Origin Column */}
          <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div>
                <h4 className="font-bold text-amber-400 uppercase tracking-widest text-sm flex items-center gap-2">
                  <BookOpen size={16} /> Origin Homeworld (Primary)
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Defines your upbringing environment (20 SP &amp; 2 traits).</p>
              </div>
              <div className="relative w-full sm:w-56">
                <input
                  type="text"
                  value={originSearchQuery}
                  onChange={e => setOriginSearchQuery(e.target.value)}
                  placeholder="Search origins..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-2 py-1 text-xs text-white placeholder-slate-500 focus:border-amber-400 outline-none"
                />
                <Search size={12} className="absolute left-2 top-2 text-slate-500" />
                {originSearchQuery && (
                  <button
                    onClick={() => setOriginSearchQuery('')}
                    className="absolute right-2 top-1 text-slate-500 hover:text-white text-xs cursor-pointer"
                  >✕</button>
                )}
              </div>
            </div>

            {dbData.origins.length === 0 ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-500 italic">No origin presets found. Enter custom origin:</p>
                <input 
                  type="text" 
                  value={draft['char-origin']} 
                  onChange={e => updateDraft('char-origin', e.target.value)}
                  placeholder="e.g. Core World, Outer Fringe, Orbital Station"
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-xs text-white"
                />
              </div>
            ) : (
              <div className="space-y-2.5 flex-1">
                <SortablePillarList
                  caption="Origin Homeworlds"
                  items={filteredOrigins}
                  getRowKey={(org) => org.id || org.name || org.title}
                  isRowSelected={(org) => draft['char-origin'] === (org.name || org.title || org.id)}
                  onSelectRow={(org) => updateDraft('char-origin', org.name || org.title || org.id)}
                  maxHeightClass="max-h-[260px]"
                  accentTheme="amber"
                  emptyMessage="No matching origins found."
                  columns={[
                    {
                      key: 'name',
                      label: 'Origin',
                      sortValue: (org) => org.name || org.title || '',
                      render: (org, isSelected) => (
                        <span className={isSelected ? 'text-amber-300 font-bold' : 'text-slate-200'}>
                          {org.name || org.title || org.id}
                        </span>
                      )
                    },
                    {
                      key: 'tier',
                      label: 'Tier',
                      sortValue: (org) => {
                        const { tl, ml } = formatNonBaselineTierTags(org);
                        return `${tl ?? 3}-${ml ?? 3}`;
                      },
                      render: (org) => {
                        const { tags } = formatNonBaselineTierTags(org);
                        if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                        return (
                          <div className="flex flex-wrap gap-1">
                            {tags.map(tag => (
                              <span
                                key={tag.axis}
                                className={`text-[9px] px-1 py-0.2 rounded font-mono font-bold border ${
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
                      key: 'skills',
                      label: 'Society Skills',
                      sortable: false,
                      render: (org) => {
                        const sk = extractNameList(org.society_skills);
                        return <span className="text-[10px] text-slate-400">{sk.slice(0, 3).join(', ') || '—'}</span>;
                      }
                    },
                    {
                      key: 'synergy',
                      label: 'Synergy',
                      type: 'number',
                      align: 'right',
                      sortValue: (org) => {
                        const oName = (org.name || org.title || org.id || '').toLowerCase();
                        const rec = (stagedOriginRecs || []).find(r =>
                          (r.origin?.name || r.origin?.id || r.name || r.id || '').toLowerCase() === oName
                        );
                        return rec ? rec.score : 0;
                      },
                      render: (org) => {
                        const oName = (org.name || org.title || org.id || '').toLowerCase();
                        const rec = (stagedOriginRecs || []).find(r =>
                          (r.origin?.name || r.origin?.id || r.name || r.id || '').toLowerCase() === oName
                        );
                        return rec ? (
                          <span className="text-[10px] font-mono text-amber-300 font-bold">{rec.score} pts</span>
                        ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
                      }
                    }
                  ]}
                />

                {selectedOriginObj && (
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-amber-500/30 text-[11px] space-y-1">
                    <div className="font-bold text-amber-300">{selectedOriginObj.name}</div>
                    {selectedOriginObj.description && (
                      <p className="text-slate-300 line-clamp-2">{selectedOriginObj.description}</p>
                    )}
                    <div className="text-[10px] text-slate-400 font-mono">
                      Traits: {extractNameList(selectedOriginObj.traits || selectedOriginObj.trait).join(', ') || 'Choice'}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Optional Secondary Origin */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-amber-300/90 block uppercase tracking-wide">
                    Optional Secondary Origin
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Expands available skill &amp; trait options without gaining extra points.
                  </span>
                </div>
                {draft['char-secondary-origin'] && (
                  <button
                    type="button"
                    onClick={() => updateDraft('char-secondary-origin', '')}
                    className="text-[10px] text-slate-400 hover:text-red-400 uppercase font-mono cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <select
                value={draft['char-secondary-origin'] || ''}
                onChange={e => updateDraft('char-secondary-origin', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-lg p-2 text-xs text-slate-200 outline-none font-mono"
              >
                <option value="">-- No Secondary Origin --</option>
                {dbData.origins
                  .filter(o => (o.name || o.title || o.id) !== draft['char-origin'])
                  .map(org => {
                    const name = org.name || org.title || org.id;
                    return (
                      <option key={org.id || name} value={name}>
                        + {name}
                      </option>
                    );
                  })}
              </select>
            </div>
          </div>

          {/* Faction Column */}
          <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <div>
                <h4 className="font-bold text-emerald-400 uppercase tracking-widest text-sm flex items-center gap-2">
                  <Shield size={16} /> Faction Allegiance
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Organizational benefits (20 SP &amp; 2 perks).</p>
              </div>
              <div className="relative w-full sm:w-56">
                <input
                  type="text"
                  value={factionSearchQuery}
                  onChange={e => setFactionSearchQuery(e.target.value)}
                  placeholder="Search factions..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-2 py-1 text-xs text-white placeholder-slate-500 focus:border-emerald-400 outline-none"
                />
                <Search size={12} className="absolute left-2 top-2 text-slate-500" />
                {factionSearchQuery && (
                  <button
                    onClick={() => setFactionSearchQuery('')}
                    className="absolute right-2 top-1 text-slate-500 hover:text-white text-xs cursor-pointer"
                  >✕</button>
                )}
              </div>
            </div>

            {dbData.factions.length === 0 ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-500 italic">No faction presets found. Enter custom faction:</p>
                <input 
                  type="text" 
                  value={draft['char-faction']} 
                  onChange={e => updateDraft('char-faction', e.target.value)}
                  placeholder="e.g. Sol Alliance, Syndicate Guild, Independent"
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-xs text-white"
                />
              </div>
            ) : (
              <div className="space-y-2.5 flex-1">
                <SortablePillarList
                  caption="Faction Allegiances"
                  items={filteredFactions}
                  getRowKey={(fac) => fac.id || fac.name || fac.title}
                  isRowSelected={(fac) => draft['char-faction'] === (fac.name || fac.title || fac.id)}
                  onSelectRow={(fac) => updateDraft('char-faction', fac.name || fac.title || fac.id)}
                  maxHeightClass="max-h-[260px]"
                  accentTheme="emerald"
                  emptyMessage="No matching factions found."
                  columns={[
                    {
                      key: 'name',
                      label: 'Faction',
                      sortValue: (fac) => fac.name || fac.title || '',
                      render: (fac, isSelected) => (
                        <span className={isSelected ? 'text-emerald-300 font-bold' : 'text-slate-200'}>
                          {fac.name || fac.title || fac.id}
                        </span>
                      )
                    },
                    {
                      key: 'tier',
                      label: 'Tier',
                      sortValue: (fac) => {
                        const { tl, ml } = formatNonBaselineTierTags(fac);
                        return `${tl ?? 3}-${ml ?? 3}`;
                      },
                      render: (fac) => {
                        const { tags } = formatNonBaselineTierTags(fac);
                        if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                        return (
                          <div className="flex flex-wrap gap-1">
                            {tags.map(tag => (
                              <span
                                key={tag.axis}
                                className={`text-[9px] px-1 py-0.2 rounded font-mono font-bold border ${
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
                      key: 'package',
                      label: 'Skill Package',
                      sortable: false,
                      render: (fac) => {
                        const sk = extractNameList(fac.skill_package || fac.skills);
                        return <span className="text-[10px] text-slate-400">{sk.slice(0, 3).join(', ') || '—'}</span>;
                      }
                    },
                    {
                      key: 'synergy',
                      label: 'Synergy',
                      type: 'number',
                      align: 'right',
                      sortValue: (fac) => {
                        const fName = (fac.name || fac.title || fac.id || '').toLowerCase();
                        const rec = (stagedFactionRecs || []).find(r =>
                          (r.faction?.name || r.faction?.id || r.name || r.id || '').toLowerCase() === fName
                        );
                        return rec ? rec.score : 0;
                      },
                      render: (fac) => {
                        const fName = (fac.name || fac.title || fac.id || '').toLowerCase();
                        const rec = (stagedFactionRecs || []).find(r =>
                          (r.faction?.name || r.faction?.id || r.name || r.id || '').toLowerCase() === fName
                        );
                        return rec ? (
                          <span className="text-[10px] font-mono text-emerald-300 font-bold">{rec.score} pts</span>
                        ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
                      }
                    }
                  ]}
                />

                {selectedFactionObj && (
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-emerald-500/30 text-[11px] space-y-1">
                    <div className="font-bold text-emerald-300">{selectedFactionObj.name}</div>
                    {selectedFactionObj.description && (
                      <p className="text-slate-300 line-clamp-2">{selectedFactionObj.description}</p>
                    )}
                    <div className="text-[10px] text-slate-400 font-mono">
                      Benefits: {extractNameList(selectedFactionObj.bonus_features || selectedFactionObj.benefits || selectedFactionObj.features).join(', ') || 'Organizational'}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

export default GuidedStepOriginFaction;
