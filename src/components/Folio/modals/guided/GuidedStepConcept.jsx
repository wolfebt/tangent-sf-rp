import React from 'react';
import { Check, Search, Shield, User, Sparkles, BookOpen, Compass, Dna, Bot, RefreshCw, Wand2, ArrowRight } from 'lucide-react';
import { SortablePillarList, formatNonBaselineTierTags } from '../../shared/SortablePillarList';
import { formatHeightWithConversion, getHeightConversion, formatWeightWithConversion, getWeightConversion } from '../../../../engines/tangentMeasurementEngine';

export const GuidedStepConcept = ({ applyArchetypeChassis, archetypeSearchQuery, archetypeSphereFilter, bastionPrompt, bastionSynthesisReport, chassisApplied, dbData, draft, handleBastionAutoBuild, isSynthesizing, selectedArchetypeObj, setArchetypeSearchQuery, setArchetypeSphereFilter, setBastionPrompt, setChassisApplied, setCurrentStep, stagedArchetypeRecs, updateDraft }) => {
    const filteredArchetypes = (dbData.archetypes || [])
      .filter(a => {
        if (archetypeSphereFilter !== 'All') {
          if (!(a.sphere || '').toLowerCase().includes(archetypeSphereFilter.toLowerCase())) return false;
        }

        if (archetypeSearchQuery.trim()) {
          const q = archetypeSearchQuery.toLowerCase().trim();
          const name = (a.name || a.id || '').toLowerCase();
          const concept = (a.core_concept || a.concept || a.description || '').toLowerCase();
          const prim = (a.primary_attribute || '').toLowerCase();
          const sec = (a.secondary_attribute || '').toLowerCase();
          const role = (a.tactical_role || '').toLowerCase();
          const kw = (Array.isArray(a.keywords) ? a.keywords.join(' ') : String(a.keywords || '')).toLowerCase();
          const negKw = (Array.isArray(a.negative_keywords) ? a.negative_keywords.join(' ') : String(a.negative_keywords || '')).toLowerCase();
          return (
            name.includes(q) ||
            concept.includes(q) ||
            prim.includes(q) ||
            sec.includes(q) ||
            role.includes(q) ||
            kw.includes(q) ||
            negKw.includes(q)
          );
        }

        return true;
      })
      .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

    return (
      <div className="space-y-6 w-full">
        <div>
          <h3 className="text-xl font-bold text-cyan-400">Concept & Identity</h3>
          <p className="text-sm text-slate-400">Establish the baseline identity, physical profile, narrative foundation, and optional Archetype chassis of your persona.</p>
        </div>

        {/* BASTION 5-Pillar Auto-Synthesizer Panel */}
        <div className="p-4 sm:p-5 bg-gradient-to-br from-cyan-950/40 via-slate-900 to-indigo-950/30 border border-cyan-500/40 rounded-xl space-y-4 shadow-xl ring-1 ring-cyan-500/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-500/20 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Bot size={22} className="animate-pulse" />
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-blue-400 flex items-center gap-2">
                  BASTION 5-Pillar Auto-Synthesizer
                </h4>
                <p className="text-[11px] text-slate-400">
                  Strictly grounded in canonical database: Archetype → Species → Faction → Origin → Occupation.
                </p>
              </div>
            </div>
            <span className="self-start sm:self-auto text-[10px] uppercase font-mono px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-700/50 font-bold">
              Database Grounded • Zero Fabrications
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={bastionPrompt}
                onChange={e => setBastionPrompt(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleBastionAutoBuild();
                  }
                }}
                placeholder="Enter persona concept or trope (e.g. 'covert stealth sniper', 'void privateer', 'combat trauma medic')..."
                className="flex-1 bg-slate-950/90 border border-slate-700 focus:border-cyan-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none transition-all shadow-inner"
              />
              <button
                type="button"
                onClick={() => handleBastionAutoBuild()}
                disabled={isSynthesizing}
                className="px-4 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg text-xs flex items-center gap-2 transition-all shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 cursor-pointer shrink-0"
              >
                {isSynthesizing ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Synthesizing...</span>
                  </>
                ) : (
                  <>
                    <Wand2 size={14} />
                    <span>Auto-Build</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* BASTION Synthesis Result Card */}
          {bastionSynthesisReport && (
            <div className="p-3.5 bg-slate-950/90 border border-emerald-500/40 rounded-lg space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-400" />
                  BASTION 5-Pillar Synthesis Applied to Wizard Draft
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  10 Steps Populated
                </span>
              </div>

              {/* 5 Pillar Badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2.5 py-1 rounded bg-amber-950/60 border border-amber-500/40 text-amber-300 text-[11px] font-bold flex items-center gap-1">
                  <Compass size={12} className="text-amber-400" />
                  1. Archetype: {bastionSynthesisReport.pillars.archetype.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 text-[11px] font-bold flex items-center gap-1">
                  <Dna size={12} className="text-cyan-400" />
                  2. Species: {bastionSynthesisReport.pillars.species.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-purple-950/60 border border-purple-500/40 text-purple-300 text-[11px] font-bold flex items-center gap-1">
                  <Shield size={12} className="text-purple-400" />
                  3. Faction: {bastionSynthesisReport.pillars.faction.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold flex items-center gap-1">
                  <BookOpen size={12} className="text-emerald-400" />
                  4. Origin: {bastionSynthesisReport.pillars.origin.name}
                </span>
                <span className="px-2.5 py-1 rounded bg-sky-950/60 border border-sky-500/40 text-sky-300 text-[11px] font-bold flex items-center gap-1">
                  <User size={12} className="text-sky-400" />
                  5. Occupation: {bastionSynthesisReport.pillars.occupation.name}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                <span>
                  Allocated: {bastionSynthesisReport.allocationsReport.skillsCount} skills • {bastionSynthesisReport.allocationsReport.traitsCount} traits • {bastionSynthesisReport.allocationsReport.featuresCount} features • {bastionSynthesisReport.allocationsReport.weaponsCount} weapons • {bastionSynthesisReport.allocationsReport.armorCount} armor.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(9)}
                    className="px-2.5 py-1 bg-emerald-900/60 hover:bg-emerald-800 text-emerald-300 border border-emerald-600/40 rounded text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                  >
                    Jump to Review <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Persona Name / Callsign</label>
              <input 
                type="text" value={draft['char-name']} onChange={e => updateDraft('char-name', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all" 
                placeholder="e.g. Commander Xy'larra, Dash Rendar" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Persona Concept</label>
              <input 
                type="text" value={draft['char-concept']} onChange={e => updateDraft('char-concept', e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all" 
                placeholder="e.g. Cybernetic Infiltrator, Void Diplomat" 
              />
            </div>
          </div>

          {/* Archetype Chassis Selector (Optional) */}
          <div className="p-4 bg-slate-900/90 border border-cyan-500/30 rounded-xl space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass size={18} className="text-cyan-400" />
                <span className="text-sm font-bold text-white uppercase tracking-wider">Archetype Chassis (Optional 80-CP Blueprint)</span>
              </div>
              <span className="text-[11px] font-semibold text-slate-400">100 Tangent Archetypes</span>
            </div>

            {/* Search Input for Archetype */}
            <div className="relative">
              <input
                type="text"
                value={archetypeSearchQuery}
                onChange={e => setArchetypeSearchQuery(e.target.value)}
                placeholder="Search archetypes by name, concept, attributes, directives, or railguards..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-7 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
              />
              <Search size={13} className="absolute left-2.5 top-2.5 text-slate-500" />
              {archetypeSearchQuery && (
                <button
                  type="button"
                  onClick={() => setArchetypeSearchQuery('')}
                  className="absolute right-2 top-2 text-slate-500 hover:text-white text-xs cursor-pointer"
                >✕</button>
              )}
            </div>

            {/* Sphere Filter Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['Sentinels', 'Operatives', 'Visionaries', 'Savants', 'All'].map(sp => {
                const isSelected = archetypeSphereFilter === sp;
                const count = sp === 'All' ? (dbData.archetypes || []).length
                  : (dbData.archetypes || []).filter(a => (a.sphere || '').toLowerCase().includes(sp.toLowerCase())).length;

                return (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setArchetypeSphereFilter(sp)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all flex items-center gap-1 cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{sp}</span>
                    <span className="text-[10px] opacity-75 font-mono">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Archetype Sortable List */}
            {draft['char-archetype'] && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    updateDraft('char-archetype', '');
                    setSelectedArchetypeObj(null);
                    setChassisApplied(false);
                  }}
                  className="text-[11px] font-mono text-slate-400 hover:text-rose-400 underline cursor-pointer"
                >
                  Clear Archetype (Use Open Point-Buy)
                </button>
              </div>
            )}
            <SortablePillarList
              caption="Archetype Blueprints"
              items={filteredArchetypes}
              getRowKey={(a) => a.id || a.name}
              isRowSelected={(a) => draft['char-archetype'] === a.name}
              onSelectRow={(a) => {
                updateDraft('char-archetype', a.name);
                setChassisApplied(false);
              }}
              maxHeightClass="max-h-[260px]"
              accentTheme="cyan"
              emptyMessage="No matching archetypes found."
              columns={[
                {
                  key: 'name',
                  label: 'Archetype',
                  sortValue: (a) => a.name || '',
                  render: (a, isSelected) => (
                    <div className="flex flex-col">
                      <span className={isSelected ? 'text-cyan-300 font-bold' : 'text-slate-100'}>{a.name}</span>
                      {a.core_concept && (
                        <span className="text-[10px] text-slate-400 truncate max-w-[220px] font-normal">{a.core_concept}</span>
                      )}
                    </div>
                  )
                },
                {
                  key: 'sphere',
                  label: 'Sphere',
                  sortValue: (a) => a.sphere || '',
                  render: (a) => (
                    <span className="text-[10px] font-mono text-slate-300">{a.sphere?.split(' ')[0] || 'General'}</span>
                  )
                },
                {
                  key: 'attrs',
                  label: 'Key Attrs',
                  sortValue: (a) => `${a.primary_attribute || ''} ${a.secondary_attribute || ''}`,
                  render: (a) => (
                    <span className="text-[10px] font-mono text-cyan-300">
                      +3 {a.primary_attribute || '—'} / +2 {a.secondary_attribute || '—'}
                    </span>
                  )
                },
                {
                  key: 'tier',
                  label: 'Tier',
                  sortValue: (a) => {
                    const { tl, ml } = formatNonBaselineTierTags(a);
                    return `${tl ?? 3}-${ml ?? 3}`;
                  },
                  render: (a) => {
                    const { tags } = formatNonBaselineTierTags(a);
                    if (tags.length === 0) return <span className="text-[10px] text-slate-600 font-mono">—</span>;
                    return (
                      <div className="flex flex-wrap gap-1">
                        {tags.map(tag => (
                          <span
                            key={tag.axis}
                            className={`text-[9px] px-1.5 py-0.2 rounded font-mono font-bold border ${
                              tag.axis === 'TL'
                                ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40'
                                : 'bg-purple-950/80 text-purple-300 border-purple-500/40'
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
                  sortValue: (a) => {
                    const rec = (stagedArchetypeRecs || []).find(r =>
                      (r.archetype?.name || r.name || '').toLowerCase() === (a.name || '').toLowerCase()
                    );
                    return rec ? rec.score : 0;
                  },
                  render: (a) => {
                    const rec = (stagedArchetypeRecs || []).find(r =>
                      (r.archetype?.name || r.name || '').toLowerCase() === (a.name || '').toLowerCase()
                    );
                    return rec ? (
                      <span className="text-[10px] font-mono text-cyan-300 font-bold">{rec.score} pts</span>
                    ) : <span className="text-[10px] text-slate-600 font-mono">—</span>;
                  }
                }
              ]}
            />

            {/* Archetype Details Card */}
            {selectedArchetypeObj && (
              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div>
                    <span className="font-bold text-white text-sm">{selectedArchetypeObj.name}</span>
                    <span className="text-[10px] ml-2 px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                      {selectedArchetypeObj.sphere}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 font-bold">80 CP Chassis</span>
                </div>

                {selectedArchetypeObj.core_concept && (
                  <p className="text-slate-300 italic text-[11px]">
                    "{selectedArchetypeObj.core_concept}"
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-500 font-semibold block">Key Attributes:</span>
                    <span className="text-cyan-300 font-bold">+3 {selectedArchetypeObj.primary_attribute}</span>
                    <span className="text-slate-400">, </span>
                    <span className="text-amber-300 font-bold">+2 {selectedArchetypeObj.secondary_attribute}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold block">Tactical Role:</span>
                    <span className="text-slate-300">{selectedArchetypeObj.tactical_role || 'Specialist'}</span>
                  </div>
                </div>

                {selectedArchetypeObj.essential_skills?.length > 0 && (
                  <div className="text-[11px]">
                    <span className="text-slate-500 font-semibold block">Essential Skills:</span>
                    <span className="text-slate-300">{selectedArchetypeObj.essential_skills.join(', ')}</span>
                  </div>
                )}

                {(selectedArchetypeObj.signature_traits || selectedArchetypeObj.signature_features)?.length > 0 && (
                  <div className="text-[11px]">
                    <span className="text-slate-500 font-semibold block">Signature Traits (1 CP):</span>
                    <span className="text-slate-300">{(selectedArchetypeObj.signature_traits || selectedArchetypeObj.signature_features).join(', ')}</span>
                  </div>
                )}

                <div className="pt-2">
                  {!chassisApplied ? (
                    <button
                      type="button"
                      onClick={() => applyArchetypeChassis(selectedArchetypeObj)}
                      className="w-full py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 text-xs transition-all cursor-pointer"
                    >
                      <Sparkles size={14} />
                      Apply 80-CP Archetype Chassis (+3 Prim, +2 Sec, Skills & Signature Traits)
                    </button>
                  ) : (
                    <div className="p-2 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-xs text-emerald-300 flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Check size={14} className="text-emerald-400"/>
                        80-CP Chassis Applied (+3 {selectedArchetypeObj.primary_attribute}, +2 {selectedArchetypeObj.secondary_attribute}, Skills & Signature Traits).
                      </span>
                      <button 
                        type="button"
                        onClick={() => applyArchetypeChassis(selectedArchetypeObj)} 
                        className="text-xs underline text-emerald-400 hover:text-emerald-200 cursor-pointer"
                      >
                        Re-apply
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Age</label>
              <input type="text" value={draft['char-age']} onChange={e => updateDraft('char-age', e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs" placeholder="28" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Gender / Pronouns</label>
              <input type="text" value={draft['char-gender']} onChange={e => updateDraft('char-gender', e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs" placeholder="Female / They" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-300">Height</label>
                {(() => {
                  const val = draft['char-height'] || '';
                  const conv = getHeightConversion(val);
                  if (conv && !val.includes(`[${conv}]`)) {
                    return <span className="text-[10px] font-mono text-cyan-300">≈ [{conv}]</span>;
                  }
                  return null;
                })()}
              </div>
              <input
                type="text"
                value={draft['char-height']}
                onChange={e => updateDraft('char-height', e.target.value)}
                onBlur={e => {
                  const formatted = formatHeightWithConversion(e.target.value);
                  if (formatted !== e.target.value) {
                    updateDraft('char-height', formatted);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs focus:border-cyan-500 outline-none"
                placeholder="5'11&quot; or 1.80m"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-300">Weight</label>
                {(() => {
                  const val = draft['char-weight'] || '';
                  const conv = getWeightConversion(val);
                  if (conv && !val.includes(`[${conv}]`)) {
                    return <span className="text-[10px] font-mono text-cyan-300">≈ [{conv}]</span>;
                  }
                  return null;
                })()}
              </div>
              <input
                type="text"
                value={draft['char-weight']}
                onChange={e => updateDraft('char-weight', e.target.value)}
                onBlur={e => {
                  const formatted = formatWeightWithConversion(e.target.value);
                  if (formatted !== e.target.value) {
                    updateDraft('char-weight', formatted);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white text-xs focus:border-cyan-500 outline-none"
                placeholder="180 lbs or 82kg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Physical Style & Appearance</label>
            <input 
              type="text" value={draft['char-style']} onChange={e => updateDraft('char-style', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-xs focus:border-cyan-500 outline-none" 
              placeholder="e.g. Scuffed blast-vest, neon cyber-optics, rugged traveler coat" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Core Motivation / Driving Goal</label>
            <input 
              type="text" value={draft['char-motive']} onChange={e => updateDraft('char-motive', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-xs focus:border-cyan-500 outline-none" 
              placeholder="e.g. Pay off debt to the Syndicate, unlock ancient Progenitor ruins" 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Brief Backstory & Origins (Optional)</label>
            <textarea 
              rows={2}
              value={draft.backstory} onChange={e => updateDraft('backstory', e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-xs focus:border-cyan-500 outline-none resize-none" 
              placeholder="Brief notes on background, past missions, or defining events..." 
            />
          </div>
        </div>
      </div>
    );
  };

export default GuidedStepConcept;
